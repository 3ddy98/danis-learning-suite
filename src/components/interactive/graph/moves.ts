import { useRef, useState, type KeyboardEvent } from 'react'
import type { Lang, LText } from '../../../types'
import type { Move } from '../../ops/Ladder'
import type { Fb } from '../Feedback'
import { drag } from '../util'

export type Step = Move & { do: LText }
interface Entry<S> { ctl: string | null; s: S; move: Step }

/** One Graph Lab game: the learner's moves (the ladder), the feedback line, the announcement and the end.
 *  Moves of the same control in a row merge into one line, so dragging b from 0 to 3 logs "Move b to 3" once. */
export function useMoves<S>(first: S, same: (a: S, b: S) => boolean, lang: Lang, finish: () => void) {
  const es = lang === 'es'
  const [log, setLog] = useState<Entry<S>[]>([])
  const [fb, setFb] = useState<Fb>(null)
  const [said, setSaid] = useState('')
  const [check, setCheck] = useState<string | null>(null)
  const [shake, setShake] = useState<string | null>(null)
  const cur = log.length ? log[log.length - 1].s : first
  const back = (n: number) => (n ? log[n - 1].move.math : null)
  return {
    cur, fb, said, check, shake, over: check !== null,
    steps: log.map(l => l.move),
    /** A valid move: written into the ladder and announced. `ctl` null never merges. Returning to the line before drops it. */
    move(ctl: string | null, s: S, mk: (before: S) => Step, note: Fb = null) {
      if (check !== null) return
      const prev = log[log.length - 1]
      const base = ctl !== null && prev?.ctl === ctl ? log.slice(0, -1) : log
      const before = base.length ? base[base.length - 1].s : first
      setFb(note)
      if (same(before, s)) { setLog(base); return }
      const step = mk(before)
      setLog([...base, { ctl, s, move: step }])
      setSaid(`${step.do[lang]}. ${es ? 'Ahora' : 'Now'}: ${step.math}.`)
    },
    /** A refused move: nothing changes; the reason shows (and the item with `id` shakes). */
    refuse(text: string, id?: string) {
      setFb({ tone: 'bad', text })
      if (id) { setShake(id); setTimeout(() => setShake(null), 400) }
    },
    tell(text: string) { setFb({ tone: 'info', text }) },
    /** The goal is met: the check row goes under the moves and the game ends. */
    done(math: string, text: string) {
      setCheck(math)
      setFb({ tone: 'good', text })
      setSaid(`${es ? 'Comprobación' : 'Check'}: ${math}. ${text}`)
      finish()
    },
    rewind(n: number) {
      if (check !== null) return
      setLog(log.slice(0, n)); setFb(null)
      const to = back(n)
      setSaid(to ? (es ? `De vuelta a ${to}.` : `Back to ${to}.`) : (es ? 'De vuelta al principio.' : 'Back to the start.'))
    },
  }
}
export type Moves<S> = ReturnType<typeof useMoves<S>>

/** Pointer handlers that report plane coordinates, with a new gesture id per press (so each drag is its own move). */
export function useGesture() {
  const n = useRef(0)
  return (move: (p: { x: number; y: number }, id: string) => void) => {
    const d = drag(p => move(p, 'g' + n.current))
    return { ...d, onPointerDown: (e: Parameters<typeof d.onPointerDown>[0]) => { n.current++; d.onPointerDown(e) } }
  }
}

/** The arrow key pressed, as a step: [dx, dy]; null for other keys. */
export function arrow(e: KeyboardEvent): [number, number] | null {
  const d = ({ ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] } as Record<string, [number, number]>)[e.key]
  if (d) e.preventDefault()
  return d ?? null
}
