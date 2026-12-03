import type { ExampleStep, Lang, OpKind } from '../../types'
import Maths from './Maths'

/* The operation chip: a dark pill with the kind's icon and the move in symbols ("−5 both sides", "÷3 both sides").
   Without a symbol it shows what the move acts on (its focus), else the kind's verb. */

const ICON: Record<OpKind, string> = {
  both: 'M12 4v16M7 20h10M4 7h16M6 7l-3 6h6zM18 7l-3 6h6z',
  evaluate: 'M4 5h16v14H4zM8 10h8M8 14h8',
  substitute: 'M3 12h9M9 8l4 4-4 4M15 5h6v14h-6',
  distribute: 'M5 17c1-7 4-9 7-9s6 2 7 9M5 17l-1-3M5 17l3-1',
  combine: 'M4 6c6 0 6 6 11 6M4 18c6 0 6-6 11-6M15 12h5',
  factor: 'M8 4c-3 3-3 13 0 16M16 4c3 3 3 13 0 16M10 12h4',
  rewrite: 'M4 8h13l-3-3M20 16H7l3 3',
  split: 'M12 21v-8M12 13 6 5M12 13l6-8M6 5v4M6 5h4M18 5v4M18 5h-4',
  eliminate: 'M5 7h14M5 12h14M4 18h16M8 14l8-9',
  graph: 'M4 20V4M4 20h16M7 16l4-4 3 2 5-6',
  check: 'M20 6 9 17l-5-5',
}
const VERB: Record<OpKind, [string, string]> = {
  both: ['both sides', 'ambos lados'], evaluate: ['evaluate', 'calcula'], substitute: ['substitute', 'sustituye'],
  distribute: ['distribute', 'distribuye'], combine: ['combine', 'agrupa'], factor: ['factor', 'factoriza'],
  rewrite: ['rewrite', 'reescribe'], split: ['split', 'separa'], eliminate: ['eliminate', 'elimina'],
  graph: ['graph', 'grafica'], check: ['check', 'comprueba'],
}

export function OpIcon({ op, size = 16 }: { op: OpKind; size?: number }) {
  return <svg className="ico" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICON[op]} /></svg>
}

export default function OpChip({ step, lang, flip = false, small = false }: { step: Pick<ExampleStep, 'op' | 'sym' | 'focus'>; lang: Lang; flip?: boolean; small?: boolean }) {
  const { op, sym, focus } = step
  const verb = VERB[op][lang === 'es' ? 1 : 0]
  const shown = sym ?? (op !== 'both' && op !== 'check' ? focus : undefined)
  return <span className={`ops-chip ${small ? 'small' : ''}`}>
    <OpIcon op={op} size={small ? 14 : 16} />
    {shown && <Maths text={shown} />}
    {(!shown || op === 'both') && <span className="ops-verb">{verb}</span>}
    {flip && <span className="ops-flip">{lang === 'es' ? 'invierte' : 'flip'}</span>}
  </span>
}
