import { useRef, useState, type PointerEvent, type ReactNode } from 'react'
import type { Lang, LText } from '../../../types'
import type { Fb } from '../Feedback'
import type { Move } from '../../ops/Ladder'

/* The state every Tile Lab, Bar Model and Phrase Builder game keeps: its move log with a snapshot per move, the
   feedback line, what the announcer says, and the drag from a tray. */

export type Step = Move & { do: LText }
export interface Entry<S> { move: Step; state: S }

export function useLab<S>(first: S, lang: Lang, onRewind?: (n: number, state: S) => void) {
  const es = lang === 'es'
  const [log, setLog] = useState<Entry<S>[]>([])
  const [fb, setFb] = useState<Fb>(null)
  const [said, setSaid] = useState('')
  const [shake, setShake] = useState<string | null>(null)
  const [checked, setChecked] = useState(false)
  const state = log.length ? log[log.length - 1].state : first
  return {
    state, log, fb, said, shake, checked,
    /** Append moves (usually one); `said` is announced, `fb` shown. */
    commit(entries: Entry<S>[], text: string, f: Fb = null) {
      setLog([...log, ...entries]); setFb(f); setShake(null)
      setSaid(`${entries.map(e => e.move.do[lang]).join('. ')}. ${es ? 'Ahora' : 'Now'}: ${entries[entries.length - 1].move.math}.${text ? ' ' + text : ''}`)
    },
    /** A wrong move: nothing changes; the reason is shown and said, and `id` shakes. */
    refuse(text: string, id?: string) {
      setFb({ tone: 'bad', text }); setSaid(text)
      if (id) { setShake(id); setTimeout(() => setShake(null), 400) }
    },
    /** Feedback for an action that is not a move (placing a tile, choosing a layout). */
    note(f: Fb, text = '') { setFb(f); setSaid(text || (f && typeof f.text === 'string' ? f.text : '')) },
    rewind(n: number) {
      setLog(log.slice(0, n)); setChecked(false); setFb(null)
      setSaid(`${es ? 'De vuelta a' : 'Back to'} ${n ? log[n - 1].move.math : es ? 'el principio' : 'the start'}.`)
      onRewind?.(n, n ? log[n - 1].state : first)
    },
    check(text: string) { setChecked(true); setFb({ tone: 'good', text }); setSaid(text) },
  }
}
export type Lab<S> = ReturnType<typeof useLab<S>>

/** Drag a tray item onto any element marked `data-drop`; a plain tap still clicks. `over` is the zone under the pointer. */
export function useDrag(onDrop: (item: string, zone: string) => void) {
  const [ghost, setGhost] = useState<{ x: number; y: number; label: ReactNode } | null>(null)
  const [over, setOver] = useState<string | null>(null)
  const from = useRef<{ x: number; y: number; moved: boolean } | null>(null)
  const dragged = useRef(false)
  const zoneAt = (x: number, y: number) => document.elementFromPoint(x, y)?.closest('[data-drop]')?.getAttribute('data-drop') ?? null
  const end = () => { from.current = null; setGhost(null); setOver(null) }
  const source = (item: string, label: ReactNode) => ({
    onPointerDown: (e: PointerEvent<Element>) => {
      if (e.button) return
      from.current = { x: e.clientX, y: e.clientY, moved: false }
      e.currentTarget.setPointerCapture(e.pointerId)
    },
    onPointerMove: (e: PointerEvent<Element>) => {
      const f = from.current
      if (!f || (!f.moved && Math.hypot(e.clientX - f.x, e.clientY - f.y) < 8)) return
      f.moved = true
      setGhost({ x: e.clientX, y: e.clientY, label })
      setOver(zoneAt(e.clientX, e.clientY))
    },
    onPointerUp: (e: PointerEvent<Element>) => {
      const moved = from.current?.moved
      end()
      if (!moved) return
      dragged.current = true // the click that follows a drag is not a tap
      const z = zoneAt(e.clientX, e.clientY)
      if (z) onDrop(item, z)
    },
    onPointerCancel: end,
    onClickCapture: (e: { preventDefault: () => void; stopPropagation: () => void }) => {
      if (dragged.current) { dragged.current = false; e.preventDefault(); e.stopPropagation() }
    },
  })
  const layer = ghost && <div className="tb-ghost" style={{ left: ghost.x, top: ghost.y }} aria-hidden="true">{ghost.label}</div>
  return { source, layer, over }
}

