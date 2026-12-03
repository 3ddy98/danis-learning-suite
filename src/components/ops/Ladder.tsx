import { Fragment, useEffect, useRef, type KeyboardEvent, type ReactNode } from 'react'
import type { ExampleStep, Lang } from '../../types'
import Icon from '../Icon'
import OpChip from './OpChip'
import { Term } from './Maths'
import { branches, flips, focusRanges, fresh, partRanges, sides, strikes, system, tone, toks, type Range, type Tok } from './logic'

/* The ladder: the whole solution path, one line per move, with every past line kept.
   Each move shows what it does (an op chip and words), where (the focus boxed on the line it acts on),
   how (the symbol under both sides, strikes on what cancels) and the result (the next line, dropping in).
   The example player reveals moves; a game appends the learner's own moves (its move log). */

/** One move: only `math` (the line it gives) is needed. `sym` alone is drawn under both sides; `op` and `do` add the chip and words. */
export type Move = Partial<Pick<ExampleStep, 'op' | 'do' | 'sym' | 'focus'>> & { math: string }

interface Props {
  start: string
  steps: Move[]
  lang: Lang
  /** The check row after the last move: the answer substituted back. */
  check?: { math: string } | null
  /** Click a past line to go back to it (0 is the start line). */
  onRewind?: (line: number) => void
  /** Game moves: chunks of the last line the learner can tap, and the one that just failed (it shakes). */
  parts?: string[]
  onPart?: (part: string) => void
  shake?: string | null
  label?: string
}

interface Marks { focus: Range[]; strike: Range[]; fresh: Range[]; parts: (Range | null)[] }
const NONE: Marks = { focus: [], strike: [], fresh: [], parts: [] }
const hits = (t: Tok, r: Range | null) => !!r && t.at < r[1] && t.at + t.text.length > r[0]
const hasRel = (s: string) => toks(s).some(t => t.kind === 'rel')

export default function Ladder({ start, steps, lang, check, onRewind, parts, onPart, shake, label }: Props) {
  const es = lang === 'es'
  const lines = [start, ...steps.map(s => s.math)]
  const last = lines.length - 1
  const eqMode = lines.some(hasRel)
  const coloured = lines.some(l => /[A-Za-z]/.test(l))

  // Keep the newest line in view as moves are added (never on first render).
  const lastRef = useRef<HTMLDivElement>(null)
  const count = useRef(lines.length + (check ? 1 : 0))
  useEffect(() => {
    const n = lines.length + (check ? 1 : 0)
    if (n > count.current) lastRef.current?.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    count.current = n
  })

  /** One equation or expression's tokens with their marks, grouped so a focus box or a tappable part wraps whole runs. */
  // end: kept on the same row as the last token (the check tick must not wrap onto a line of its own).
  const run = (ts: Tok[], m: Marks, join: { l?: boolean; r?: boolean } = {}, end?: ReactNode): ReactNode => {
    if (!ts.length) return end
    const groups: { focus: boolean; part: number; ts: Tok[] }[] = []
    for (const t of ts) {
      const focus = m.focus.some(r => hits(t, r)), part = m.parts.findIndex(r => hits(t, r))
      const g = groups[groups.length - 1]
      if (g && g.focus === focus && g.part === part) g.ts.push(t)
      else groups.push({ focus, part, ts: [t] })
    }
    return groups.map((g, gi) => {
      const tokEl = (t: Tok) => <span className={`ops-t ${tone(t, coloured)}${m.strike.some(r => hits(t, r)) ? ' ops-strike' : ''}${m.fresh.some(r => hits(t, r)) ? ' ops-new' : ''}`}>
        {t.kind === 'term' ? <Term text={t.text} /> : t.text}
      </span>
      // A long side wraps only between whole terms: never inside brackets, and an operator stays with the term after it.
      const words: Tok[][] = []
      let depth = 0
      for (const t of g.ts) {
        const w = words.at(-1)
        if (w && (depth > 0 || (w.length === 1 && w[0].kind === 'op'))) w.push(t); else words.push([t])
        for (const ch of t.text) depth = Math.max(0, depth + ('([{'.includes(ch) ? 1 : ')]}'.includes(ch) ? -1 : 0))
      }
      const inner = words.map((w, wi) => {
        const tail = end && gi === groups.length - 1 && wi === words.length - 1 ? end : null
        const body = w.map((t, i) => <Fragment key={t.at}>{i > 0 && ' '}{tokEl(t)}</Fragment>)
        return <Fragment key={w[0].at}>
          {wi > 0 && ' '}
          {w.length > 1 || tail ? <span className="ops-glue">{body}{tail}</span> : body}
        </Fragment>
      })
      const part = g.part >= 0 ? parts![g.part] : null
      // An operator part is read with its neighbours: "Work on 3 + 4", not "Work on +".
      const name = part !== null && g.ts.length === 1 && g.ts[0].kind === 'op'
        ? [groups[gi - 1]?.ts.at(-1)?.text, part, groups[gi + 1]?.ts[0]?.text].filter(Boolean).join(' ') : part
      return <Fragment key={g.ts[0].at}>
        {gi > 0 && ' '}
        {part !== null
          ? <button type="button" className={`ops-part${shake === part ? ' ops-shake' : ''}`} onClick={() => onPart?.(part)}
            aria-label={(es ? 'Trabajar en ' : 'Work on ') + name}>{inner}</button>
          : g.focus ? <span className={`ops-focus${gi === 0 && join.l ? ' join-l' : ''}${gi === groups.length - 1 && join.r ? ' join-r' : ''}`}>{inner}</span> : inner}
      </Fragment>
    })
  }

  /** The cells of one equation (left, relation, right) or one expression, aligned on the ladder's columns. */
  const eqCells = (text: string, at: number, m: Marks, opCell: ReactNode, sym?: string, tick = false) => {
    const s = sides(toks(text, at))
    const end = tick && <span className="ops-tick"><Icon name="check" size={18} /></span>
    if (!s.rel) return <>
      <span className="ops-c0">{opCell}</span>
      <span className={`ops-cx ${eqMode ? 'mid' : ''}`}>{run(s.right, m, {}, end)}</span>
    </>
    // A focus across the relation is one box over three cells: each piece opens towards its neighbour.
    const on = (t?: Tok) => !!t && m.focus.some(r => hits(t, r))
    const l = on(s.left.at(-1)), rel = on(s.rel), r = on(s.right[0])
    return <>
      <span className="ops-c0">{opCell}</span>
      <span className="ops-cl">{run(s.left, m, { r: l && rel })}</span>
      <span className="ops-cr">{run([s.rel], m, { l: l && rel, r: rel && r })}</span>
      <span className="ops-cr2">{run(s.right, m, { l: rel && r }, end)}</span>
      {sym && <>
        <span className="ops-c0" />
        <span className="ops-cl ops-symcell ops-rule"><span className="ops-sym">{sym}</span></span>
        <span className="ops-cr ops-rule" />
        <span className="ops-cr2 ops-symcell ops-rule"><span className="ops-sym">{sym}</span></span>
      </>}
    </>
  }

  /** One line of the ladder: plain, a system (stacked equations) or branches side by side. */
  const lineBody = (text: string, k: number, m: Marks, next: Move | undefined, isCheck: boolean) => {
    const both = (next?.op ?? 'both') === 'both' ? next?.sym : undefined
    const bs = branches(text)
    if (bs.length > 1) return <div className="ops-branches">
      {bs.map(b => <div key={b.at} className="ops-branch">{eqCells(b.text, b.at, m, null, both, isCheck)}</div>)}
    </div>
    const sys = system(text)
    if (sys) return sys.map((eq, i) => {
      const lastEq = i === sys.length - 1
      const op = lastEq && next?.op === 'eliminate' && next.sym ? <span className="ops-sym">{next.sym}</span> : null
      return <div key={eq.at} className={`ops-sub${lastEq && op ? ' ops-rule-row' : ''}`}>{eqCells(eq.text, eq.at, m, op, undefined, isCheck && lastEq)}</div>
    })
    // A rewritten expression continues with "=", but a point is a new place, not an equal value: (0, 0) then (3, 0).
    const opCell = !eqMode && k > 0 && !isCheck && !/^\([^()]*,[^()]*\)$/.test(text.trim()) ? <span className="ops-rel">=</span> : null
    return <div className="ops-sub">{eqCells(text, 0, m, opCell, both, isCheck)}</div>
  }

  const marksFor = (k: number): Marks => {
    const line = lines[k], next = steps[k]
    return {
      focus: next ? focusRanges(line, next.focus) : [],
      strike: next ? strikes(next, line) : [],
      fresh: k > 0 ? fresh(lines[k - 1], line) : [],
      parts: k === last && parts ? partRanges(line, parts) : [],
    }
  }

  const rewind = (k: number) => onRewind && k < last ? {
    role: 'button', tabIndex: 0, onClick: () => onRewind(k),
    onKeyDown: (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onRewind(k) } },
    'aria-label': (es ? 'Volver a esta línea: ' : 'Go back to this line: ') + lines[k],
  } : {}

  return <div className={`ops-ladder ${eqMode ? 'eq' : 'expr'}`} role="group" aria-label={label ?? (es ? 'Pasos de la solución' : 'Solution steps')}>
    {lines.map((line, k) => <Fragment key={k}>
      {k > 0 && (steps[k - 1].op || steps[k - 1].do) && <div className="ops-note">
        {steps[k - 1].op && <OpChip step={{ ...steps[k - 1], op: steps[k - 1].op! }} lang={lang} flip={flips(steps[k - 1].op!, steps[k - 1].sym, lines[k - 1])} />}
        {steps[k - 1].do && <span>{steps[k - 1].do![lang]}</span>}
      </div>}
      <div ref={k === last && !check ? lastRef : undefined} className={`ops-line${k === last ? ' ops-cur' : ''}${k > 0 ? ' ops-enter' : ''}${onRewind && k < last ? ' ops-past' : ''}`}
        aria-current={k === last ? 'step' : undefined} {...rewind(k)}>
        {lineBody(line, k, marksFor(k), steps[k], false)}
      </div>
    </Fragment>)}
    {check && <>
      <div className="ops-note">
        <OpChip step={{ op: 'check' }} lang={lang} />
        <span>{es ? 'Comprueba la respuesta' : 'Check the answer'}</span>
      </div>
      <div ref={lastRef} className="ops-line ops-check ops-enter">{lineBody(check.math, -1, NONE, undefined, true)}</div>
    </>}
  </div>
}
