import { useEffect, useRef, useState } from 'react'
import type { Lang, LText, TutorContext } from '../types'
import { L } from '../types'
import { t } from '../i18n'
import { api } from '../api'
import { ASK_TUTOR } from '../nav'
import { findUnit } from '../data/topics'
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

type Msg = { role: 'user' | 'assistant'; content: string }

// Below this width the panel is an overlay drawer; App reserves --tutor-w for it at 1100px and up.
const DRAWER = '(max-width: 1099.98px)'

const STEPS = ['teach', 'examples', 'interact', 'quiz']

const CHIPS: Record<string, LText[]> = {
  teach: [L('Explain this idea another way', 'Explícame esta idea de otra forma'), L('Give me a real-life example', 'Dame un ejemplo de la vida real')],
  examples: [L('Why does this step work?', '¿Por qué funciona este paso?'), L('Show me a similar example', 'Muéstrame un ejemplo parecido')],
  interact: [L('Give me a hint, not the answer', 'Dame una pista, no la respuesta'), L('What should I notice here?', '¿En qué debería fijarme aquí?')],
  quiz: [L('Remind me of the key idea', 'Recuérdame la idea clave')],
  test: [L('Remind me of a key idea from this unit', 'Recuérdame una idea clave de esta unidad'), L('How can I check an answer on my own?', '¿Cómo puedo comprobar una respuesta por mi cuenta?')],
  general: [L('What is a variable?', '¿Qué es una variable?'), L('How should I study with this course?', '¿Cómo debería estudiar con este curso?')],
}

function suggestions(context: TutorContext): LText[] {
  const step = context.step || ''
  const quiz = step === 'quiz' || step === 'review'
  if (quiz && context.lastAnswer) return [L('Why is my answer wrong?', '¿Por qué mi respuesta es incorrecta?'), ...CHIPS.quiz]
  if (quiz) return CHIPS.quiz
  if (step.startsWith('test')) return CHIPS.test
  return CHIPS[step] || CHIPS.general
}

function where(lang: Lang, context: TutorContext): string {
  const es = lang === 'es'
  if (context.lessonId) {
    const step = context.step && STEPS.includes(context.step) ? ` · ${t(lang, context.step)}` : ''
    return `${context.step === 'review' ? (es ? 'Repaso · ' : 'Review · ') : ''}${es ? 'Lección' : 'Lesson'} ${context.lessonId}${step}`
  }
  const unit = context.unitId && findUnit(context.unitId)
  if (unit) return `${t(lang, 'unitTest')} · ${unit.unit.title[lang]}`
  return es ? 'Preguntas generales' : 'General questions'
}

export default function TutorPanel({ lang, context, open, setOpen }: { lang: Lang; context: TutorContext; open: boolean; setOpen: (o: boolean) => void }) {
  const es = lang === 'es'
  const lessonId = context.lessonId || ''
  const [msgs, setMsgs] = useState<Msg[]>([])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [failure, setFailure] = useState<'setup' | 'service' | null>(null)
  // Which lesson's thread is on screen, so a late reply or history load never lands in another lesson's thread.
  const thread = useRef(lessonId)
  const panel = useRef<HTMLElement>(null)
  const log = useRef<HTMLDivElement>(null)
  const box = useRef<HTMLTextAreaElement>(null)
  const opener = useRef<HTMLElement | null>(null)

  // A different lesson starts from a clean slate; its saved thread loads below.
  const [shownFor, setShownFor] = useState(lessonId)
  if (shownFor !== lessonId) { setShownFor(lessonId); setMsgs([]); setFailure(null); setBusy(false) }
  useEffect(() => {
    thread.current = lessonId
    let live = true
    api.tutorHistory(lessonId)
      .then(r => { if (live) setMsgs(cur => [...r.messages.map(({ role, content }) => ({ role, content })), ...cur]) })
      .catch(() => { /* offline: start with an empty thread */ })
    return () => { live = false }
  }, [lessonId])

  const send = async (text: string, before: Msg[] = msgs) => {
    const content = text.trim()
    if (!content || busy) return
    const key = lessonId
    const next: Msg[] = [...before, { role: 'user', content }]
    setMsgs(next); setBusy(true); setFailure(null)
    try {
      const r = await api.tutor({ lang, messages: next, context })
      if (thread.current === key) setMsgs([...next, { role: 'assistant', content: r.reply }])
    } catch (e) {
      if (thread.current === key) setFailure((e as { status?: number }).status === 503 ? 'setup' : 'service')
    } finally {
      if (thread.current === key) setBusy(false)
    }
  }
  const submit = () => { if (busy || !input.trim()) return; send(input); setInput('') }
  const retry = () => send(msgs[msgs.length - 1].content, msgs.slice(0, -1))

  // Re-subscribed every render so the handler always sees the current thread and context.
  useEffect(() => {
    const f = (e: Event) => { setOpen(true); const text = (e as CustomEvent<string>).detail; if (busy) setInput(text); else send(text) }
    addEventListener(ASK_TUTOR, f)
    return () => removeEventListener(ASK_TUTOR, f)
  })

  useEffect(() => {
    if (open) { opener.current = document.activeElement as HTMLElement | null; box.current?.focus() }
    else opener.current?.focus()
  }, [open])

  useEffect(() => {
    if (!open) return
    const f = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && (matchMedia(DRAWER).matches || panel.current?.contains(document.activeElement))) setOpen(false)
    }
    addEventListener('keydown', f)
    return () => removeEventListener('keydown', f)
  }, [open, setOpen])

  useEffect(() => { if (log.current) log.current.scrollTop = log.current.scrollHeight }, [msgs, busy, failure, open])

  useEffect(() => {
    const el = box.current
    if (el) { el.style.height = 'auto'; el.style.height = `${el.scrollHeight + el.offsetHeight - el.clientHeight}px` }
  }, [input, open])

  if (!open) return null
  return <>
    <div className="tutor-backdrop" onClick={() => setOpen(false)} aria-hidden="true" />
    <aside className="tutor" aria-label={t(lang, 'tutor')} ref={panel}>
      <header className="tutor-head">
        <Icon name="chat" size={20} />
        <div className="tutor-title">
          <h2>{t(lang, 'tutor')}</h2>
          <p>{where(lang, context)}</p>
        </div>
        <button className="tutor-close" onClick={() => setOpen(false)} aria-label={es ? 'Cerrar tutor' : 'Close tutor'} title={es ? 'Cerrar' : 'Close'}>
          <Icon name="x" size={18} />
        </button>
      </header>

      <div className="tutor-log" ref={log} role="log" aria-live="polite">
        {msgs.length === 0 && !busy && <div className="tutor-empty">
          <p>{t(lang, 'tutorHint')}</p>
          <div className="tutor-chips">
            {suggestions(context).map(c => <button key={c.en} className="tutor-chip" onClick={() => send(c[lang])}>{c[lang]}</button>)}
          </div>
        </div>}
        {msgs.map((m, i) => <div key={i} className={`bubble ${m.role}`}>{m.role === 'user' ? m.content : <ChatMessage content={m.content} />}</div>)}
        {busy && <div className="tutor-thinking"><span className="dots" aria-hidden="true"><i /><i /><i /></span>{t(lang, 'thinking')}</div>}
        {failure && <div className="tutor-fail" role="alert">
          <Icon name="alert" size={18} />
          <div>
            <p>{failure === 'setup'
              ? (es ? 'El tutor todavía no está configurado en este dispositivo. El resto de la aplicación funciona con normalidad.' : 'The tutor isn’t set up on this device yet. Everything else in the app works as usual.')
              : (es ? 'El tutor no pudo responder ahora mismo. Inténtalo de nuevo en un momento.' : 'The tutor couldn’t answer just now. Please try again in a moment.')}</p>
            <button className="btn small" onClick={retry}><Icon name="refresh" size={16} /> {es ? 'Reintentar' : 'Try again'}</button>
          </div>
        </div>}
      </div>

      <form className="tutor-compose" onSubmit={e => { e.preventDefault(); submit() }}>
        <textarea
          ref={box}
          rows={1}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); submit() } }}
          placeholder={t(lang, 'ask')}
          aria-label={t(lang, 'ask')}
        />
        <button className="tutor-send" disabled={busy || !input.trim()} aria-label={t(lang, 'send')} title={t(lang, 'send')}>
          <Icon name="arrow-right" size={18} />
        </button>
      </form>
    </aside>
  </>
}
