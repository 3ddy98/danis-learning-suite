import { useEffect, useMemo, useRef, useState } from 'react'
import type { Lang, TutorContext, TutorNote } from '../types'
import { api } from '../api'
import { HOVER_NOTE, LOCATE_NOTE, askTutor, openTutorNote } from '../nav'
import { findHighlightMatch, normalizeHighlightText, parseAnchor, serializeAnchor } from '../highlightLogic'
import Icon from './Icon'

const EXCLUDE_SEL = '.tutor, .sel-ask, input, textarea, select, button, a, nav'
const WALK_SKIP_SEL = 'script, style, noscript, textarea, input, select, button, nav, .sel-ask, .tutor, [aria-hidden="true"], mjx-assistive-mml'
const BLOCK_TAGS = new Set(['P', 'DIV', 'LI', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'TD', 'TH', 'DT', 'DD', 'BLOCKQUOTE', 'SECTION', 'ARTICLE', 'PRE', 'FIGCAPTION'])

interface TextPos {
  node: Text
  start: number
  end: number
}

interface TextSegments {
  text: string
  positions: TextPos[]
}

interface ActiveRange {
  noteId: number
  range: Range
}

interface Pop {
  text: string
  anchor: string
  x: number
  y: number
}

interface CssHighlightApi {
  registry: Map<string, unknown>
  Ctor: new (...ranges: AbstractRange[]) => unknown
}

function getCssHighlightApi(): CssHighlightApi | null {
  const registry = (globalThis.CSS as { highlights?: Map<string, unknown> } | undefined)?.highlights
  const Ctor = (globalThis as { Highlight?: new (...ranges: AbstractRange[]) => unknown }).Highlight
  return registry && Ctor ? { registry, Ctor } : null
}

function blockOwner(node: Node, root: HTMLElement): Element | null {
  let cur: Element | null = node.parentElement
  while (cur && cur !== root) {
    if (BLOCK_TAGS.has(cur.tagName)) return cur
    cur = cur.parentElement
  }
  return root
}

function collectTextSegments(root: HTMLElement): TextSegments {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement
      if (!parent || parent.closest(WALK_SKIP_SEL)) return NodeFilter.FILTER_REJECT
      return node.nodeValue ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
    },
  })

  const chars: string[] = []
  const positions: TextPos[] = []
  let lastBlock: Element | null = null
  let prevPos: TextPos | null = null

  let current: Node | null = walker.nextNode()
  while (current) {
    const textNode = current as Text
    const raw = textNode.nodeValue || ''
    const block = blockOwner(textNode, root)
    if (lastBlock && block !== lastBlock && chars.length > 0 && chars[chars.length - 1] !== ' ' && prevPos) {
      chars.push(' ')
      positions.push({ node: prevPos.node, start: prevPos.end, end: prevPos.end })
    }
    lastBlock = block

    for (let i = 0; i < raw.length; i++) {
      const ch = raw[i]
      if (/\s/.test(ch)) {
        if (chars.length > 0 && chars[chars.length - 1] !== ' ') {
          chars.push(' ')
          const pos = { node: textNode, start: i, end: i + 1 }
          positions.push(pos)
          prevPos = pos
        }
      } else {
        chars.push(ch)
        const pos = { node: textNode, start: i, end: i + 1 }
        positions.push(pos)
        prevPos = pos
      }
    }
    current = walker.nextNode()
  }

  while (chars.length > 0 && chars[chars.length - 1] === ' ') {
    chars.pop()
    positions.pop()
  }
  return { text: chars.join(''), positions }
}

function captureAnchor(root: HTMLElement, range: Range, selectedText: string): string {
  const seg = collectTextSegments(root)
  let firstIdx = -1
  let lastIdx = -1
  for (let i = 0; i < seg.positions.length; i++) {
    const pos = seg.positions[i]
    if (pos.end <= pos.start) continue
    try {
      if (range.comparePoint(pos.node, pos.start) === 0 && range.comparePoint(pos.node, pos.end) === 0) {
        if (firstIdx === -1) firstIdx = i
        lastIdx = i
      }
    } catch {
      /* ignore detached node */
    }
  }
  if (firstIdx === -1 || lastIdx < firstIdx) return serializeAnchor({})
  const prefix = seg.text.slice(Math.max(0, firstIdx - 36), firstIdx)
  const suffix = seg.text.slice(lastIdx + 1, lastIdx + 37)
  const domSlice = normalizeHighlightText(seg.text.slice(firstIdx, lastIdx + 1))
  const exact = domSlice && domSlice !== selectedText ? domSlice : undefined
  return serializeAnchor({ prefix, suffix, exact })
}

function pointHitsRange(range: Range, x: number, y: number): boolean {
  const rects = range.getClientRects()
  for (let i = 0; i < rects.length; i++) {
    const r = rects[i]
    if (x >= r.left - 2 && x <= r.right + 2 && y >= r.top - 2 && y <= r.bottom + 2) return true
  }
  return false
}

/**
 * Floating "Ask tutor" + "Save note" toolbar for selections in main content,
 * plus persistent CSS Custom Highlights for saved lesson highlight notes.
 */
export default function SelectionAsk({
  lang,
  context,
  notes,
  selectionEnabled = true,
  showHighlights = true,
  onNoteAdded,
}: {
  lang: Lang
  context: TutorContext
  notes: TutorNote[]
  selectionEnabled?: boolean
  showHighlights?: boolean
  onNoteAdded: (note: TutorNote) => void
}) {
  const [pop, setPop] = useState<Pop | null>(null)
  const [saving, setSaving] = useState(false)
  const [activeNoteId, setActiveNoteId] = useState<number | null>(null)
  const activeNoteIdRef = useRef<number | null>(null)
  const activeRangesRef = useRef<ActiveRange[]>([])
  const flashTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const es = lang === 'es'
  const pageLessonId = context.lessonId || ''

  // Filter saved notes that are persistent highlights on the current lesson/page.
  const pageHighlights = useMemo(
    () => (showHighlights ? notes.filter(n => n.source === 'highlight' && n.lessonId === pageLessonId) : []),
    [notes, pageLessonId, showHighlights],
  )

  // Paint & auto-sync persistent highlights onto `main.main` without mutating React DOM nodes.
  useEffect(() => {
    const main = document.querySelector<HTMLElement>('main.main')
    const hlApi = getCssHighlightApi()
    if (!main) return

    let rafId = 0
    const sync = () => {
      rafId = 0
      const matched: ActiveRange[] = []
      if (pageHighlights.length > 0) {
        const seg = collectTextSegments(main)
        if (seg.text) {
          for (const note of pageHighlights) {
            const hit = findHighlightMatch(seg.text, note.content, parseAnchor(note.anchor))
            if (!hit || hit.end <= hit.start) continue
            const startPos = seg.positions[hit.start]
            const endPos = seg.positions[hit.end - 1]
            if (!startPos || !endPos) continue
            try {
              const range = document.createRange()
              range.setStart(startPos.node, startPos.start)
              range.setEnd(endPos.node, endPos.end)
              matched.push({ noteId: note.id, range })
            } catch {
              /* skip if DOM changed mid-pass */
            }
          }
        }
      }
      activeRangesRef.current = matched
      if (!hlApi) return
      if (matched.length > 0) {
        hlApi.registry.set('dls-note-hl', new hlApi.Ctor(...matched.map(m => m.range)))
      } else {
        hlApi.registry.delete('dls-note-hl')
      }
      const curActive = activeNoteIdRef.current
      const focused = curActive !== null ? matched.filter(m => m.noteId === curActive) : []
      if (focused.length > 0) {
        hlApi.registry.set('dls-note-hl-active', new hlApi.Ctor(...focused.map(m => m.range)))
      } else {
        hlApi.registry.delete('dls-note-hl-active')
      }
    }

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(sync)
    }

    sync()
    const obs = new MutationObserver(schedule)
    obs.observe(main, { childList: true, subtree: true, characterData: true })

    return () => {
      obs.disconnect()
      if (rafId) cancelAnimationFrame(rafId)
      if (hlApi) {
        hlApi.registry.delete('dls-note-hl')
        hlApi.registry.delete('dls-note-hl-active')
      }
      main.classList.remove('hl-hover')
      activeRangesRef.current = []
    }
  }, [pageHighlights])

  // Update the active/hovered highlight layer in O(1) without re-walking the DOM.
  useEffect(() => {
    activeNoteIdRef.current = activeNoteId
    const hlApi = getCssHighlightApi()
    if (!hlApi) return
    const focused = activeNoteId !== null ? activeRangesRef.current.filter(m => m.noteId === activeNoteId) : []
    if (focused.length > 0) {
      hlApi.registry.set('dls-note-hl-active', new hlApi.Ctor(...focused.map(m => m.range)))
    } else {
      hlApi.registry.delete('dls-note-hl-active')
    }
  }, [activeNoteId])

  // Interactive click & hover on highlighted passages in `main.main`.
  useEffect(() => {
    const main = document.querySelector<HTMLElement>('main.main')
    if (!main) return

    const onClick = (e: MouseEvent) => {
      if (activeRangesRef.current.length === 0) return
      const sel = window.getSelection()
      if (sel && !sel.isCollapsed) return
      const el = e.target instanceof Element ? e.target : null
      if (el?.closest('button, a, input, textarea, select, .sel-ask')) return
      const hit = activeRangesRef.current.find(item => pointHitsRange(item.range, e.clientX, e.clientY))
      if (!hit) return
      openTutorNote(hit.noteId)
      setActiveNoteId(hit.noteId)
      if (flashTimerRef.current) clearTimeout(flashTimerRef.current)
      flashTimerRef.current = setTimeout(() => setActiveNoteId(cur => (cur === hit.noteId ? null : cur)), 2000)
    }

    let moveRaf = 0
    const onMove = (e: MouseEvent) => {
      if (activeRangesRef.current.length === 0) {
        main.classList.remove('hl-hover')
        return
      }
      if (moveRaf) return
      const { clientX, clientY } = e
      moveRaf = requestAnimationFrame(() => {
        moveRaf = 0
        const hit = activeRangesRef.current.some(item => pointHitsRange(item.range, clientX, clientY))
        main.classList.toggle('hl-hover', hit)
      })
    }

    const onLeave = () => main.classList.remove('hl-hover')

    main.addEventListener('click', onClick)
    main.addEventListener('mousemove', onMove, { passive: true })
    main.addEventListener('mouseleave', onLeave)
    return () => {
      if (moveRaf) cancelAnimationFrame(moveRaf)
      main.classList.remove('hl-hover')
      main.removeEventListener('click', onClick)
      main.removeEventListener('mousemove', onMove)
      main.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  // Cross-panel hover & locate requests from Notes & Threads.
  useEffect(() => {
    const onHover = (e: Event) => {
      const id = (e as CustomEvent<number | null>).detail
      setActiveNoteId(id)
    }
    const onLocate = (e: Event) => {
      const id = (e as CustomEvent<number>).detail
      const match = activeRangesRef.current.find(item => item.noteId === id)
      if (match) {
        match.range.startContainer.parentElement?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
      setActiveNoteId(id)
      if (flashTimerRef.current) clearTimeout(flashTimerRef.current)
      flashTimerRef.current = setTimeout(() => setActiveNoteId(cur => (cur === id ? null : cur)), 2000)
    }
    addEventListener(HOVER_NOTE, onHover)
    addEventListener(LOCATE_NOTE, onLocate)
    return () => {
      removeEventListener(HOVER_NOTE, onHover)
      removeEventListener(LOCATE_NOTE, onLocate)
      if (flashTimerRef.current) clearTimeout(flashTimerRef.current)
    }
  }, [])

  // Floating selection toolbar detection anywhere inside `main.main`.
  useEffect(() => {
    if (!selectionEnabled) return
    const check = () => {
      const sel = window.getSelection()
      if (!sel || sel.isCollapsed || !sel.rangeCount) { setPop(null); return }
      const text = normalizeHighlightText(sel.toString())
      if (text.length < 4 || text.length > 1500) { setPop(null); return }
      const anchorEl = sel.anchorNode instanceof Element ? sel.anchorNode : sel.anchorNode?.parentElement
      const focusEl = sel.focusNode instanceof Element ? sel.focusNode : sel.focusNode?.parentElement
      const main = anchorEl?.closest<HTMLElement>('main.main')
      if (!main || !focusEl || !main.contains(focusEl)) { setPop(null); return }
      if (anchorEl?.closest(EXCLUDE_SEL) || focusEl.closest(EXCLUDE_SEL)) { setPop(null); return }
      const range = sel.getRangeAt(0)
      const rect = range.getBoundingClientRect()
      if (rect.width === 0 && rect.height === 0) { setPop(null); return }
      const anchor = captureAnchor(main, range, text)
      const x = Math.min(window.innerWidth - 135, Math.max(135, rect.left + rect.width / 2))
      const y = Math.max(70, rect.top - 10)
      setPop({ text, anchor, x, y })
    }
    const clear = () => setPop(null)
    document.addEventListener('mouseup', check)
    document.addEventListener('keyup', check)
    window.addEventListener('scroll', clear, { passive: true })
    return () => {
      document.removeEventListener('mouseup', check)
      document.removeEventListener('keyup', check)
      window.removeEventListener('scroll', clear)
    }
  }, [selectionEnabled])

  if (!pop || !selectionEnabled) return null

  const existing = pageHighlights.find(n => n.content === pop.text && (n.anchor || '') === pop.anchor)

  const saveHighlightNote = async () => {
    if (saving) return
    if (existing) {
      openTutorNote(existing.id)
      window.getSelection()?.removeAllRanges()
      setPop(null)
      return
    }
    setSaving(true)
    try {
      const title = context.lessonTitle || pageLessonId || ''
      const res = await api.addTutorNote({
        lessonId: pageLessonId,
        topicId: context.topicId || '',
        title,
        content: pop.text,
        source: 'highlight',
        anchor: pop.anchor,
      })
      onNoteAdded(res.note)
      setActiveNoteId(res.note.id)
      if (flashTimerRef.current) clearTimeout(flashTimerRef.current)
      flashTimerRef.current = setTimeout(() => setActiveNoteId(cur => (cur === res.note.id ? null : cur)), 1400)
    } catch {
      /* offline */
    } finally {
      setSaving(false)
      window.getSelection()?.removeAllRanges()
      setPop(null)
    }
  }

  return (
    <div
      className="sel-ask"
      role="toolbar"
      aria-label={es ? 'Acciones de texto seleccionado' : 'Selected text actions'}
      style={{ left: `${pop.x}px`, top: `${pop.y}px` }}
      onMouseDown={e => e.preventDefault()}
    >
      <button
        type="button"
        className="sel-ask-btn"
        onClick={() => {
          askTutor({ quote: pop.text, send: false })
          window.getSelection()?.removeAllRanges()
          setPop(null)
        }}
      >
        <Icon name="sparkles" size={14} /> {es ? 'Preguntar' : 'Ask tutor'}
      </button>
      <span className="sel-ask-sep" aria-hidden="true" />
      <button
        type="button"
        className="sel-ask-btn hl"
        disabled={saving}
        onClick={saveHighlightNote}
      >
        <Icon name={existing ? 'check' : 'highlighter'} size={14} />
        {existing ? (es ? 'En notas' : 'View note') : (es ? 'Guardar nota' : 'Save note')}
      </button>
    </div>
  )
}
