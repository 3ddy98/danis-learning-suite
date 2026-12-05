import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from 'react'
import type { Lang, TutorContext, TutorMessage, TutorMode, TutorNote, TutorThread } from '../types'
import type { UserPreferences } from '../settingsLogic'
import { t } from '../i18n'
import { api } from '../api'
import { ASK_TUTOR, OPEN_NOTE, TUTOR_CLEARED, hoverLessonHighlight, locateLessonHighlight, type AskTutorPayload } from '../nav'
import {
  TUTOR_DEFAULT_W,
  TUTOR_MODE_KEY,
  TUTOR_MODES,
  TUTOR_WIDE_W,
  TUTOR_WIDTH_KEY,
  clampTutorWidth,
  cleanPreview,
  effectiveTutorMode,
  isExamLocked,
  mergeHistoryMessages,
  relativeTime,
  resolveThreadTarget,
  tutorFollowUpChips,
  tutorLocationLabel,
  tutorStarterChips,
} from '../tutorLogic'
import Icon from './Icon'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { MathJax } from 'better-react-mathjax'

// Tutor chat renders GitHub-flavored Markdown (headings, lists, tables, code)
// and LaTeX ($...$, $$...$$, \(...\), \[...\]) via the app's MathJax bundle.
export function ChatMessage({ content }: { content: string }) {
  return <div className="md"><MathJax dynamic><ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown></MathJax></div>
}

export type { TutorContext } from '../types'

// Below this width the panel is an overlay drawer; App reserves --tutor-w for it at 1100px and up.
const DRAWER = '(max-width: 1099.98px)'

function readSavedWidth(): number {
  try {
    const raw = localStorage.getItem(TUTOR_WIDTH_KEY)
    return raw ? clampTutorWidth(Number(raw)) : TUTOR_DEFAULT_W
  } catch { return TUTOR_DEFAULT_W }
}

function readSavedMode(): TutorMode {
  try {
    const raw = localStorage.getItem(TUTOR_MODE_KEY)
    return raw === 'explain' || raw === 'quiz' ? raw : 'coach'
  } catch { return 'coach' }
}

export default function TutorPanel({
  lang,
  context,
  open,
  setOpen,
  notes,
  setNotes,
  prefs,
}: {
  lang: Lang
  context: TutorContext
  open: boolean
  setOpen: (o: boolean) => void
  notes: TutorNote[]
  setNotes: Dispatch<SetStateAction<TutorNote[]>>
  prefs: UserPreferences
}) {
  const es = lang === 'es'
  const tr = (en: string, sp: string) => (es ? sp : en)
  const pageLessonId = context.lessonId || ''

  const [tab, setTab] = useState<'chat' | 'saved'>('chat')
  const [viewLessonId, setViewLessonId] = useState<string | null>(null)
  const activeLessonId = viewLessonId ?? pageLessonId

  const [msgs, setMsgs] = useState<TutorMessage[]>([])
  const [streamingText, setStreamingText] = useState('')
  const [input, setInput] = useState('')
  const [quote, setQuote] = useState('')
  const [mode, setMode] = useState<TutorMode>(() => prefs.tutorDefaultMode || readSavedMode())
  const [width, setWidth] = useState<number>(() =>
    prefs.tutorWidthPref === 'compact' ? TUTOR_DEFAULT_W : prefs.tutorWidthPref === 'wide' ? TUTOR_WIDE_W : readSavedWidth(),
  )
  const [prevDefaultMode, setPrevDefaultMode] = useState(prefs.tutorDefaultMode)
  if (prevDefaultMode !== prefs.tutorDefaultMode) {
    setPrevDefaultMode(prefs.tutorDefaultMode)
    setMode(prefs.tutorDefaultMode)
  }
  const [prevWidthPref, setPrevWidthPref] = useState(prefs.tutorWidthPref)
  if (prevWidthPref !== prefs.tutorWidthPref) {
    setPrevWidthPref(prefs.tutorWidthPref)
    if (prefs.tutorWidthPref === 'compact') setWidth(TUTOR_DEFAULT_W)
    else if (prefs.tutorWidthPref === 'wide') setWidth(TUTOR_WIDE_W)
  }
  const [busy, setBusy] = useState(false)
  const [failure, setFailure] = useState<'setup' | 'service' | null>(null)
  const [confirmClear, setConfirmClear] = useState(false)
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null)
  const [focusedNoteId, setFocusedNoteId] = useState<number | null>(null)
  const [threads, setThreads] = useState<TutorThread[]>([])
  const [atBottom, setAtBottom] = useState(true)

  const pinnedSet = new Set(notes.filter(n => n.source !== 'highlight').map(n => n.content))

  const thread = useRef(activeLessonId)
  const abortRef = useRef<AbortController | null>(null)
  const inFlightThread = useRef<string | null>(null)
  const stoppedRef = useRef(false)
  const lastQuoteRef = useRef('')
  const pendingAsk = useRef<AskTutorPayload | null>(null)
  const focusTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const panel = useRef<HTMLElement>(null)
  const log = useRef<HTMLDivElement>(null)
  const box = useRef<HTMLTextAreaElement>(null)
  const opener = useRef<HTMLElement | null>(null)

  const examLocked = isExamLocked(context) && viewLessonId === null
  const activeMode = effectiveTutorMode(mode, examLocked ? context : { ...context, step: 'teach' })
  const isWide = width >= 480

  // Sync sidebar width CSS custom property so the main shell smoothly reflows beside the panel.
  useEffect(() => {
    document.documentElement.style.setProperty('--tutor-w', `${width}px`)
    try { localStorage.setItem(TUTOR_WIDTH_KEY, String(width)) } catch { /* ignore */ }
  }, [width])

  useEffect(() => {
    try { localStorage.setItem(TUTOR_MODE_KEY, mode) } catch { /* ignore */ }
  }, [mode])

  // Navigating to a new lesson resets any manually-inspected past thread back to the current page's thread.
  const [prevPageLesson, setPrevPageLesson] = useState(pageLessonId)
  if (prevPageLesson !== pageLessonId) {
    setPrevPageLesson(pageLessonId)
    setViewLessonId(null)
    setConfirmClear(false)
  }

  // Switching the active thread resets the visible log and cancels any in-flight stream cleanly.
  const [shownFor, setShownFor] = useState(activeLessonId)
  if (shownFor !== activeLessonId) {
    setShownFor(activeLessonId)
    setMsgs([])
    setStreamingText('')
    setFailure(null)
    setBusy(false)
    setConfirmClear(false)
  }

  useEffect(() => {
    if (inFlightThread.current !== activeLessonId) {
      abortRef.current?.abort()
      abortRef.current = null
      inFlightThread.current = null
    }
    thread.current = activeLessonId
    let live = true
    api.tutorHistory(activeLessonId)
      .then(r => { if (live) setMsgs(cur => mergeHistoryMessages(r.messages, cur)) })
      .catch(() => { /* offline: start with empty thread */ })
    return () => { live = false }
  }, [activeLessonId])

  const loadSaved = () => {
    api.tutorNotes().then(r => setNotes(r.notes)).catch(() => { /* offline */ })
    api.tutorThreads().then(r => setThreads(r.threads)).catch(() => { /* offline */ })
  }

  useEffect(() => {
    if (open) loadSaved()
  }, [open, tab])

  const send = async (text: string, opts: { before?: TutorMessage[]; quoteOverride?: string } = {}) => {
    const content = text.trim()
    if (!content || busy) return
    const key = activeLessonId
    const usedQuote = opts.quoteOverride ?? quote
    lastQuoteRef.current = usedQuote
    const before = opts.before ?? msgs
    const next: TutorMessage[] = [...before, { role: 'user', content, created_at: new Date().toISOString().slice(0, 19).replace('T', ' ') }]
    setTab('chat')
    setMsgs(next)
    setStreamingText('')
    setQuote('')
    setBusy(true)
    setFailure(null)
    setAtBottom(true)

    const ac = new AbortController()
    abortRef.current = ac
    inFlightThread.current = key
    stoppedRef.current = false
    const reqContext: TutorContext = viewLessonId !== null
      ? { lessonId: viewLessonId, lessonTitle: resolveThreadTarget(lang, viewLessonId).label, step: 'teach' }
      : context

    let acc = ''
    try {
      const done = await api.tutorStream(
        {
          lang,
          mode: activeMode,
          quote: usedQuote || undefined,
          messages: next.map(({ role, content: c }) => ({ role, content: c })),
          context: reqContext,
        },
        {
          signal: ac.signal,
          onDelta: delta => {
            if (thread.current !== key) return
            acc += delta
            setStreamingText(acc)
          },
        },
      )
      if (thread.current === key) {
        const finalReply = (done.reply || acc).trim()
        if (finalReply) {
          setMsgs(cur => [...cur, {
            id: done.messageId,
            role: 'assistant',
            content: done.reply || acc,
            aborted: done.aborted,
            created_at: new Date().toISOString().slice(0, 19).replace('T', ' '),
          }])
        } else if (!done.aborted && !stoppedRef.current) {
          setFailure('service')
        }
        setStreamingText('')
      }
    } catch (e) {
      if ((e as { name?: string })?.name === 'AbortError') {
        if (thread.current === key && acc.trim()) {
          setMsgs(cur => [...cur, { role: 'assistant', content: acc, aborted: true }])
        }
        setStreamingText('')
      } else if (thread.current === key) {
        setStreamingText('')
        setFailure((e as { status?: number }).status === 503 ? 'setup' : 'service')
      }
    } finally {
      if (abortRef.current === ac) { abortRef.current = null; inFlightThread.current = null }
      if (thread.current === key) setBusy(false)
    }
  }

  const stop = () => {
    stoppedRef.current = true
    abortRef.current?.abort()
    abortRef.current = null
    inFlightThread.current = null
    setBusy(false)
  }

  const submit = () => {
    if (busy || !input.trim()) return
    const text = input
    setInput('')
    send(text)
  }

  const retry = () => {
    const last = msgs[msgs.length - 1]
    if (last?.role === 'user') send(last.content, { before: msgs.slice(0, -1), quoteOverride: lastQuoteRef.current || undefined })
  }

  const clearThread = async () => {
    if (!confirmClear) { setConfirmClear(true); return }
    setConfirmClear(false)
    try {
      await api.clearTutorHistory(activeLessonId)
      setMsgs([])
      setStreamingText('')
      setFailure(null)
      loadSaved()
    } catch { /* ignore */ }
  }

  const copyMsg = async (content: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(content)
      setCopiedIdx(idx)
      setTimeout(() => setCopiedIdx(c => (c === idx ? null : c)), 1600)
    } catch { /* clipboard unavailable */ }
  }

  const pinMsg = async (content: string) => {
    if (pinnedSet.has(content)) return
    const title = viewLessonId !== null ? resolveThreadTarget(lang, viewLessonId).label : tutorLocationLabel(lang, context)
    try {
      const r = await api.addTutorNote({ lessonId: activeLessonId, topicId: context.topicId || '', title, content, source: 'chat' })
      setNotes(n => [r.note, ...n])
    } catch { /* offline */ }
  }

  const removeNote = async (id: number) => {
    try {
      await api.deleteTutorNote(id)
      hoverLessonHighlight(null)
      setNotes(n => n.filter(x => x.id !== id))
    } catch { /* offline */ }
  }

  const injectNoteToChat = (note: TutorNote) => {
    hoverLessonHighlight(null)
    setQuote(note.content)
    setTab('chat')
    if (viewLessonId !== null && note.lessonId === pageLessonId) {
      setViewLessonId(null)
    }
    requestAnimationFrame(() => box.current?.focus())
  }

  // Listen for askTutor(...) from any page or from SelectionAsk highlight pill.
  useEffect(() => {
    const dispatchAsk = (detail: AskTutorPayload) => {
      if (typeof detail === 'string') {
        if (busy) setInput(detail)
        else send(detail)
      } else if (detail) {
        if (detail.quote) setQuote(detail.quote)
        if (detail.text && detail.send !== false) {
          if (busy) setInput(detail.text)
          else send(detail.text, { quoteOverride: detail.quote })
        } else {
          if (detail.text) setInput(detail.text)
          requestAnimationFrame(() => box.current?.focus())
        }
      }
    }
    const f = (e: Event) => {
      const detail = (e as CustomEvent<AskTutorPayload>).detail
      setOpen(true)
      setTab('chat')
      // If learner was browsing a past thread, switch back to the current page first so the thread-change effect doesn't abort this ask.
      if (viewLessonId !== null) {
        pendingAsk.current = detail
        setViewLessonId(null)
        return
      }
      dispatchAsk(detail)
    }
    addEventListener(ASK_TUTOR, f)
    return () => removeEventListener(ASK_TUTOR, f)
  })

  useEffect(() => {
    if (viewLessonId === null && pendingAsk.current !== null) {
      const detail = pendingAsk.current
      pendingAsk.current = null
      if (typeof detail === 'string') {
        send(detail)
      } else if (detail) {
        if (detail.quote) setQuote(detail.quote)
        if (detail.text && detail.send !== false) send(detail.text, { quoteOverride: detail.quote })
        else {
          if (detail.text) setInput(detail.text)
          requestAnimationFrame(() => box.current?.focus())
        }
      }
    }
  })

  // Clicking a highlighted passage in the lesson opens Notes & Threads directly to that saved note.
  useEffect(() => {
    const onOpenNote = (e: Event) => {
      const noteId = (e as CustomEvent<number>).detail
      setOpen(true)
      setTab('saved')
      setFocusedNoteId(noteId)
      if (focusTimerRef.current) clearTimeout(focusTimerRef.current)
      focusTimerRef.current = setTimeout(() => setFocusedNoteId(cur => (cur === noteId ? null : cur)), 2400)
    }
    addEventListener(OPEN_NOTE, onOpenNote)
    return () => {
      removeEventListener(OPEN_NOTE, onOpenNote)
      if (focusTimerRef.current) clearTimeout(focusTimerRef.current)
    }
  }, [setOpen])

  useEffect(() => {
    if (!open || tab !== 'saved' || focusedNoteId === null) return
    requestAnimationFrame(() => {
      const card = panel.current?.querySelector(`[data-note-id="${focusedNoteId}"]`)
      card?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    })
  }, [open, tab, focusedNoteId])

  // Clear visible chat & thread list immediately when the learner wipes chat history from Settings.
  useEffect(() => {
    const onCleared = () => {
      abortRef.current?.abort()
      abortRef.current = null
      inFlightThread.current = null
      setMsgs([])
      setThreads([])
      setStreamingText('')
      setFailure(null)
      setBusy(false)
      setViewLessonId(null)
    }
    addEventListener(TUTOR_CLEARED, onCleared)
    return () => removeEventListener(TUTOR_CLEARED, onCleared)
  }, [])

  // Focus restoration on open/close.
  useEffect(() => {
    if (open) { opener.current = document.activeElement as HTMLElement | null; box.current?.focus() }
    else opener.current?.focus()
  }, [open])

  // Escape closes drawer or focused panel; Ctrl/Cmd + / toggles sidebar from anywhere.
  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === '/') {
        e.preventDefault()
        setOpen(!open)
        return
      }
      if (open && e.key === 'Escape' && (matchMedia(DRAWER).matches || panel.current?.contains(document.activeElement))) {
        setOpen(false)
      }
    }
    addEventListener('keydown', f)
    return () => removeEventListener('keydown', f)
  }, [open, setOpen])

  // Keep scrolled to bottom while streaming unless learner intentionally scrolled up.
  useEffect(() => {
    if (atBottom && log.current) log.current.scrollTop = log.current.scrollHeight
  }, [msgs, streamingText, busy, failure, open, atBottom])

  useEffect(() => {
    const el = box.current
    if (el) { el.style.height = 'auto'; el.style.height = `${el.scrollHeight + el.offsetHeight - el.clientHeight}px` }
  }, [input, open, tab])

  const startResize = (e: React.PointerEvent) => {
    e.preventDefault()
    const startX = e.clientX
    const startW = width
    document.body.style.userSelect = 'none'
    const onMove = (ev: PointerEvent) => setWidth(clampTutorWidth(startW + (startX - ev.clientX)))
    const onUp = () => {
      document.body.style.userSelect = ''
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
  }

  const onLogScroll = () => {
    const el = log.current
    if (!el) return
    setAtBottom(el.scrollHeight - el.scrollTop - el.clientHeight < 48)
  }

  const scrollToLatest = () => {
    if (!log.current) return
    log.current.scrollTop = log.current.scrollHeight
    setAtBottom(true)
  }

  if (!open) return null

  const subtitle = viewLessonId !== null
    ? resolveThreadTarget(lang, viewLessonId).label
    : tutorLocationLabel(lang, context)
  const starters = tutorStarterChips(viewLessonId !== null ? { lessonId: viewLessonId, step: 'teach' } : context)
  const followUps = tutorFollowUpChips(examLocked ? context : { ...context, step: 'teach' })
  const currentNotes = notes.filter(n => n.lessonId === activeLessonId)
  const otherNotes = notes.filter(n => n.lessonId !== activeLessonId)

  return <>
    <div className="tutor-backdrop" onClick={() => setOpen(false)} aria-hidden="true" />
    <aside className="tutor" aria-label={t(lang, 'tutor')} ref={panel}>
      <div
        className="tutor-resizer"
        role="separator"
        aria-orientation="vertical"
        aria-label={tr('Resize tutor sidebar', 'Cambiar ancho del tutor')}
        tabIndex={0}
        onPointerDown={startResize}
        onKeyDown={e => {
          if (e.key === 'ArrowLeft') setWidth(w => clampTutorWidth(w + 24))
          else if (e.key === 'ArrowRight') setWidth(w => clampTutorWidth(w - 24))
        }}
      />

      <header className="tutor-head">
        <Icon name="sparkles" size={19} />
        <div className="tutor-title">
          <h2>{t(lang, 'tutor')}</h2>
          <p title={subtitle}>{subtitle}</p>
        </div>
        <div className="tutor-head-acts">
          <button
            type="button"
            className="tutor-ibtn tutor-widebtn"
            onClick={() => setWidth(isWide ? TUTOR_DEFAULT_W : TUTOR_WIDE_W)}
            aria-label={isWide ? tr('Compact sidebar', 'Reducir barra') : tr('Expand sidebar', 'Ampliar barra')}
            title={isWide ? tr('Compact width', 'Ancho normal') : tr('Expand width', 'Ampliar ancho')}
          >
            <Icon name={isWide ? 'minimize' : 'maximize'} size={15} />
          </button>
          {tab === 'chat' && msgs.length > 0 && (
            <button
              type="button"
              className={`tutor-ibtn${confirmClear ? ' danger' : ''}`}
              onClick={clearThread}
              onBlur={() => setConfirmClear(false)}
              aria-label={confirmClear ? tr('Confirm clear chat', 'Confirmar borrar chat') : tr('Clear chat', 'Borrar chat')}
              title={confirmClear ? tr('Click again to clear', 'Pulsa de nuevo para borrar') : tr('Clear chat', 'Borrar chat')}
            >
              {confirmClear ? <span className="tutor-confirm">{tr('Clear?', '¿Borrar?')}</span> : <Icon name="trash" size={15} />}
            </button>
          )}
          <button type="button" className="tutor-ibtn" onClick={() => setOpen(false)} aria-label={tr('Close tutor', 'Cerrar tutor')} title={tr('Close (Esc)', 'Cerrar (Esc)')}>
            <Icon name="x" size={17} />
          </button>
        </div>
      </header>

      <div className="tutor-tabs" role="tablist" aria-label={tr('Tutor views', 'Vistas del tutor')}>
        <button type="button" role="tab" aria-selected={tab === 'chat'} className={`tutor-tab${tab === 'chat' ? ' on' : ''}`} onClick={() => setTab('chat')}>
          <Icon name="chat" size={14} /> {tr('Chat', 'Chat')}
        </button>
        <button type="button" role="tab" aria-selected={tab === 'saved'} className={`tutor-tab${tab === 'saved' ? ' on' : ''}`} onClick={() => setTab('saved')}>
          <Icon name="pin" size={14} /> {tr('Notes & Threads', 'Notas e historial')}
          {notes.length > 0 && <span className="tutor-tbadge">{notes.length}</span>}
        </button>
      </div>

      {tab === 'chat' ? <>
        {viewLessonId !== null && (
          <div className="tutor-banner">
            <span>{tr('Viewing past thread', 'Viendo conversación anterior')}</span>
            <button type="button" className="tutor-linkbtn" onClick={() => setViewLessonId(null)}>
              {tr('Back to current page', 'Volver a esta página')}
            </button>
          </div>
        )}

        <div className="tutor-modebar" role="group" aria-label={tr('Tutoring style', 'Modo del tutor')}>
          {TUTOR_MODES.map(m => {
            const on = activeMode === m.id
            const disabled = examLocked && m.id !== 'coach'
            return (
              <button
                key={m.id}
                type="button"
                className={`tutor-mode${on ? ' on' : ''}`}
                disabled={disabled}
                aria-pressed={on}
                title={disabled ? tr('Locked to Coach during active exams', 'Bloqueado en Guía durante exámenes') : m.desc[lang]}
                onClick={() => setMode(m.id)}
              >
                {m.label[lang]}
              </button>
            )
          })}
        </div>

        {examLocked && (
          <div className="tutor-guard" role="note">
            <Icon name="lock" size={13} />
            <span>{tr('Exam mode — conceptual hints & rules only, no direct answers.', 'Modo examen: solo pistas y reglas, sin respuestas directas.')}</span>
          </div>
        )}

        <div className="tutor-log" ref={log} role="log" aria-live="polite" onScroll={onLogScroll}>
          {msgs.length === 0 && !busy && <div className="tutor-empty">
            <p>{t(lang, 'tutorHint')}</p>
            <div className="tutor-chips">
              {starters.map(c => (
                <button key={c.en} type="button" className="tutor-chip" onClick={() => send(c[lang])}>{c[lang]}</button>
              ))}
            </div>
            <p className="tutor-shortcut-tip">
              {tr('Tip: highlight text in any lesson to ask about it or save it as a highlighted note, or press Ctrl/Cmd + / anytime.', 'Consejo: selecciona texto en cualquier lección para preguntar o guardarlo como nota resaltada, o pulsa Ctrl/Cmd + /.')}
            </p>
          </div>}

          {msgs.map((m, i) => {
            const isLastAssistant = m.role === 'assistant' && i === msgs.length - 1 && !busy
            const pinned = m.role === 'assistant' && pinnedSet.has(m.content)
            const stamp = relativeTime(m.created_at, lang)
            return <div key={m.id ?? `${m.role}-${i}`} className={`tutor-msg ${m.role}`}>
              <div className={`bubble ${m.role}`}>
                {m.role === 'user' ? m.content : <ChatMessage content={m.content} />}
                {m.aborted && <p className="tutor-stopped">{tr('Stopped early', 'Detenido')}</p>}
              </div>
              <div className="tutor-mmeta">
                {stamp && <span className="tutor-time">{stamp}</span>}
                {m.role === 'assistant' && <span className="tutor-macts">
                  <button type="button" className="tutor-mact" onClick={() => copyMsg(m.content, i)}>
                    <Icon name={copiedIdx === i ? 'check' : 'copy'} size={13} />
                    {copiedIdx === i ? tr('Copied', 'Copiado') : tr('Copy', 'Copiar')}
                  </button>
                  <button type="button" className={`tutor-mact${pinned ? ' pinned' : ''}`} disabled={pinned} onClick={() => pinMsg(m.content)}>
                    <Icon name="pin" size={13} />
                    {pinned ? tr('Saved', 'Guardada') : tr('Pin note', 'Guardar')}
                  </button>
                </span>}
              </div>
              {isLastAssistant && <div className="tutor-followups">
                {followUps.map(c => (
                  <button key={c.en} type="button" className="tutor-chip sm" onClick={() => send(c[lang])}>{c[lang]}</button>
                ))}
              </div>}
            </div>
          })}

          {busy && (streamingText ? (
            <div className="tutor-msg assistant">
              <div className="bubble assistant streaming">
                <ChatMessage content={streamingText} />
                <span className="tutor-cursor" aria-hidden="true" />
              </div>
            </div>
          ) : (
            <div className="tutor-thinking"><span className="dots" aria-hidden="true"><i /><i /><i /></span>{t(lang, 'thinking')}</div>
          ))}

          {failure && <div className="tutor-fail" role="alert">
            <Icon name="alert" size={18} />
            <div>
              <p>{failure === 'setup'
                ? tr('The tutor isn’t set up on this device yet. Everything else in the app works as usual.', 'El tutor todavía no está configurado en este dispositivo. El resto de la aplicación funciona con normalidad.')
                : tr('The tutor couldn’t answer just now. Please try again in a moment.', 'El tutor no pudo responder ahora mismo. Inténtalo de nuevo en un momento.')}</p>
              <button type="button" className="btn small" onClick={retry}><Icon name="refresh" size={16} /> {tr('Try again', 'Reintentar')}</button>
            </div>
          </div>}
        </div>

        {!atBottom && msgs.length > 2 && (
          <button type="button" className="tutor-jump" onClick={scrollToLatest}>
            <Icon name="chevron-down" size={15} /> {tr('Latest', 'Último')}
          </button>
        )}

        <div className="tutor-foot">
          <form className={`tutor-compose${quote ? ' has-quote' : ''}`} onSubmit={e => { e.preventDefault(); submit() }}>
            {quote && (
              <div className="tutor-quote">
                <div className="tutor-quote-body">
                  <span className="tutor-quote-lbl">{tr('Selected excerpt', 'Fragmento seleccionado')}</span>
                  <p>“{quote}”</p>
                </div>
                <div className="tutor-quote-acts">
                  <button type="button" className="tutor-linkbtn" onClick={() => send(tr('Explain this excerpt clearly', 'Explica este fragmento con claridad'))}>
                    {tr('Explain this', 'Explicar')}
                  </button>
                  <button type="button" className="tutor-ibtn sm" onClick={() => setQuote('')} aria-label={tr('Remove excerpt', 'Quitar fragmento')}>
                    <Icon name="x" size={14} />
                  </button>
                </div>
              </div>
            )}
            <div className="tutor-compose-row">
              <textarea
                ref={box}
                rows={1}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); submit() } }}
                placeholder={quote ? tr('Ask about this excerpt…', 'Pregunta sobre este fragmento…') : t(lang, 'ask')}
                aria-label={t(lang, 'ask')}
              />
              {busy ? (
                <button type="button" className="tutor-send stop" onClick={stop} aria-label={tr('Stop generating', 'Detener respuesta')} title={tr('Stop', 'Detener')}>
                  <Icon name="stop" size={13} />
                </button>
              ) : (
                <button type="submit" className="tutor-send" disabled={!input.trim()} aria-label={t(lang, 'send')} title={t(lang, 'send')}>
                  <Icon name="arrow-up" size={17} />
                </button>
              )}
            </div>
          </form>
          <p className="tutor-compose-hint">{tr('Enter to send · Shift+Enter for new line', 'Enter para enviar · Shift+Enter nueva línea')}</p>
        </div>
      </> : (
        <div className="tutor-saved">
          <section className="tutor-saved-sec">
            <h3>{tr('Saved Notes & Highlights', 'Notas y resaltados')} <span className="tutor-tbadge">{notes.length}</span></h3>
            {notes.length === 0 ? (
              <p className="tutor-saved-empty">{tr('Highlight text in any lesson to save a note (it stays highlighted on the page), or pin any helpful tutor reply.', 'Resalta texto en cualquier lección para guardarlo como nota (permanece resaltado en la página) o fija una respuesta del tutor.')}</p>
            ) : <>
              {currentNotes.length > 0 && <p className="tutor-subkicker">{tr('This page', 'Esta página')}</p>}
              {[...currentNotes, ...(otherNotes.length && currentNotes.length ? [{ id: -1, lessonId: '', topicId: '', title: '__DIV__', content: '', createdAt: '' }] : []), ...otherNotes].map(n => {
                if (n.id === -1) return <p key="div" className="tutor-subkicker">{tr('Other lessons', 'Otras lecciones')}</p>
                const target = resolveThreadTarget(lang, n.lessonId, n.title)
                const isHighlight = n.source === 'highlight'
                const onThisPage = isHighlight && n.lessonId === pageLessonId
                const isFocused = focusedNoteId === n.id
                return <article
                  key={n.id}
                  data-note-id={n.id}
                  className={`tutor-notecard${isHighlight ? ' is-highlight' : ''}${isFocused ? ' is-focused' : ''}`}
                  onMouseEnter={onThisPage ? () => hoverLessonHighlight(n.id) : undefined}
                  onMouseLeave={onThisPage ? () => hoverLessonHighlight(null) : undefined}
                >
                  <div className="tutor-notehead">
                    <div className="tutor-notehead-l">
                      {isHighlight && (
                        <span className="tutor-notebadge">
                          <Icon name="highlighter" size={11} /> {tr('Highlight', 'Resaltado')}
                        </span>
                      )}
                      {target.href
                        ? <a className="tutor-notelink" href={target.href}>{target.label}</a>
                        : <span className="tutor-notetitle">{target.label}</span>}
                    </div>
                    <button type="button" className="tutor-ibtn sm" onClick={() => removeNote(n.id)} aria-label={tr('Delete note', 'Eliminar nota')}>
                      <Icon name="trash" size={13} />
                    </button>
                  </div>
                  <div className="tutor-notebody"><ChatMessage content={n.content} /></div>
                  <div className="tutor-noteacts">
                    <button type="button" className="tutor-noteact primary" onClick={() => injectNoteToChat(n)}>
                      <Icon name="sparkles" size={12} /> {tr('Ask in chat', 'Hablar en chat')}
                    </button>
                    {onThisPage && (
                      <button type="button" className="tutor-noteact" onClick={() => locateLessonHighlight(n.id)}>
                        <Icon name="target" size={12} /> {tr('Show in lesson', 'Ver en lección')}
                      </button>
                    )}
                  </div>
                </article>
              })}
            </>}
          </section>

          <section className="tutor-saved-sec">
            <h3>{tr('Recent Conversations', 'Conversaciones recientes')} <span className="tutor-tbadge">{threads.length}</span></h3>
            {threads.length === 0 ? (
              <p className="tutor-saved-empty">{tr('Your lesson and radio study chats will appear here automatically.', 'Tus chats de lecciones y radio aparecerán aquí automáticamente.')}</p>
            ) : <ul className="tutor-threadlist">
              {threads.map(th => {
                const target = resolveThreadTarget(lang, th.lessonId)
                const isCurrent = th.lessonId === activeLessonId
                return <li key={th.lessonId || '__general'}>
                  <button
                    type="button"
                    className={`tutor-threadbtn${isCurrent ? ' on' : ''}`}
                    onClick={() => {
                      setViewLessonId(th.lessonId === pageLessonId ? null : th.lessonId)
                      setTab('chat')
                    }}
                  >
                    <span className="tutor-threadtop">
                      <strong>{target.label}</strong>
                      <span className="tutor-time">{relativeTime(th.updatedAt, lang)}</span>
                    </span>
                    <span className="tutor-threadprev">{cleanPreview(th.preview)}</span>
                    <span className="tutor-threadmeta">{th.count} {tr('messages', 'mensajes')}</span>
                  </button>
                </li>
              })}
            </ul>}
          </section>
        </div>
      )}
    </aside>
  </>
}
