import { useState } from 'react'
import { L, type LText, type Param } from '../../types'
import { num as param, str, useReport, type EngineProps } from './util'
import Maths from '../ops/Maths'
import { BarDraw, type BarPart } from '../scene/bar'
import { num, termText } from '../scene/logic'
import { crossing, usageStep } from '../scene/tileLogic'
import { LabView, Stepper } from './tiles/kit'
import { useLab } from './tiles/lab'

/* Bar Model: the word problem as a tape. A fixed-fee block (amber) plus the per-unit part (teal), whose equation is
   written from the bar in the same colours. equation: take the fee off the bar and the total, then cut the rest into
   per-unit blocks. ceiling: the same against a limit line the bar must not cross. compare: two plans' bars side by side
   as the usage grows, with the crossing marked on a small graph. Configs: docs/BUILD-PLAN.md section 6; lessons 2.4,
   3.4 and 5.4's old configs (target, fixed, per) still work. */

export default function Budget(props: EngineProps) {
  return str(props.cfg.params.mode, 'equation') === 'compare' ? <Compare {...props} /> : <Solve {...props} />
}

/* ---------- equation and ceiling ---------- */

function Solve({ cfg, lang, finish, onState }: EngineProps) {
  const es = lang === 'es', p = cfg.params
  const ceiling = str(p.mode) === 'ceiling'
  const fixed = param(p.fixed, 0), per = param(p.per, 10)
  const R = ceiling ? param(p.limit, param(p.target, 60)) : param(p.total, param(p.target, 60))
  const rel = ceiling ? '≤' : '='
  const rest = R - fixed, ans = rest / per, whole = Math.floor(ans + 1e-9)
  const ansText = termText({ c: ans, v: '' })
  const start = `${fixed ? `${num(fixed)} + ` : ''}${num(per)}x ${rel} ${num(R)}`
  const lab = useLab<{ feeOff: boolean; cut: boolean }>({ feeOff: !fixed, cut: false }, lang)
  const { feeOff, cut } = lab.state
  useReport({ mode: ceiling ? 'ceiling' : 'equation', start, line: lab.log.at(-1)?.move.math ?? start, solved: cut }, onState)

  const takeFee = () => lab.commit([{ state: { feeOff: true, cut: false }, move: {
    op: 'both', sym: `−${num(fixed)}`, focus: num(fixed), math: `${num(per)}x ${rel} ${num(rest)}`,
    do: L(`Take the fixed ${num(fixed)} off the bar and the ${ceiling ? 'limit' : 'total'}`, `Quita el fijo de ${num(fixed)} de la barra y del ${ceiling ? 'límite' : 'total'}`),
  } }], es ? `Quedan ${num(rest)} para la parte por unidad.` : `${num(rest)} is left for the per-unit part.`)
  const cutUp = () => {
    if (!feeOff) return lab.refuse(es
      ? `El ${ceiling ? 'límite' : 'total'} de ${num(R)} también incluye el fijo de ${num(fixed)}, que no está hecho de bloques de ${num(per)}. Quita primero el fijo.`
      : `The ${num(R)} ${ceiling ? 'limit' : 'total'} also holds the fixed ${num(fixed)}, which isn't made of ${num(per)}-blocks. Take the fixed part off first.`, 'x')
    lab.commit([{ state: { feeOff: true, cut: true }, move: {
      op: 'both', sym: `÷${num(per)}`, focus: `${num(per)}x`, math: `x ${rel} ${ansText}`,
      do: L(`Cut the ${num(rest)} into blocks of ${num(per)}`, `Corta los ${num(rest)} en bloques de ${num(per)}`),
    } }], '', { tone: 'info', text: ceiling
      ? (es ? `Caben ${whole} bloques antes de la línea; uno más la cruzaría. Pulsa «Comprobar».` : `${whole} blocks fit before the line; one more would cross it. Press Check.`)
      : (es ? `${num(rest)} son ${ansText} bloques de ${num(per)}: x = ${ansText}. Pulsa «Comprobar».` : `${num(rest)} is ${ansText} blocks of ${num(per)}: x = ${ansText}. Press Check.`) })
  }
  const used = fixed + per * whole
  const checkMath = ceiling ? `${fixed ? `${num(fixed)} + ` : ''}${num(per)}(${whole}) = ${num(used)} ≤ ${num(R)}` : `${fixed ? `${num(fixed)} + ` : ''}${num(per)}(${ansText}) = ${num(R)}`
  const check = () => {
    lab.check(ceiling
      ? (es ? `${whole} bloques suman ${num(used)}, dentro del límite de ${num(R)}; con ${whole + 1} serían ${num(used + per)}, más allá. Como mucho ${whole}.` : `${whole} blocks make ${num(used)}, within the ${num(R)} limit; ${whole + 1} would make ${num(used + per)}, past it. So at most ${whole}.`)
      : (es ? `Pon ${ansText} en lugar de x: ${fixed ? `${num(fixed)} + ` : ''}${num(per)} × ${ansText} = ${num(R)}, igual que el total.` : `Put ${ansText} back for x: ${fixed ? `${num(fixed)} + ` : ''}${num(per)} × ${ansText} = ${num(R)}, the same as the total.`))
    finish()
  }

  // The bar: the fee, then the per-unit part as one unknown block, or cut into blocks of `per`.
  const parts: BarPart[] = []
  if (fixed) parts.push({ label: num(fixed), size: fixed, tone: 'accent2', struck: feeOff, take: feeOff || cut ? undefined : takeFee,
    name: es ? `Parte fija, ${num(fixed)}: quitarla` : `Fixed part, ${num(fixed)}: take it off` })
  if (!cut) parts.push({ label: `${num(per)}x`, size: rest, unknown: true, take: cutUp, shake: lab.shake === 'x',
    name: es ? `Parte por unidad, ${num(per)}x: cortarla en bloques de ${num(per)}` : `Per-unit part, ${num(per)}x: cut it into blocks of ${num(per)}` })
  else {
    for (let i = 0; i < whole; i++) parts.push({ label: num(per), size: per, tone: 'accent' })
    if (ceiling) parts.push({ label: num(per), size: per, ghost: true })
    else if (rest - whole * per > 1e-9) parts.push({ label: num(rest - whole * per), size: rest - whole * per, tone: 'accent' })
  }
  const bar = <BarDraw bars={[{ parts }]}
    total={ceiling ? undefined : { size: R, from: feeOff ? fixed : 0, label: feeOff && fixed ? `${num(R)} − ${num(fixed)} = ${num(rest)}` : num(R) }}
    limit={ceiling ? { size: R, label: `${es ? 'límite' : 'limit'} ${num(R)}` } : undefined}
    alt={(es ? 'Barra: ' : 'Bar: ') + parts.map(q => `${q.label}${q.struck ? (es ? ' (quitado)' : ' (taken off)') : q.ghost ? (es ? ' (cruzaría el límite)' : ' (would cross the limit)') : ''}`).join(', ')
      + (ceiling ? `. ${es ? 'Límite' : 'Limit'} ${num(R)}.` : `. ${es ? 'Total' : 'Total'} ${num(R)}.`)} />
  const line = lab.log.at(-1)?.move.math ?? start
  return <LabView lab={lab} lang={lang} start={start} checkMath={checkMath} canCheck={cut} onCheck={check}
    pic={<>{bar}<p className="tb-fromBar" aria-hidden="true"><Maths text={line} /></p></>}
    tools={!cut && <p className="ops-how">{fixed && !feeOff
      ? (es ? 'Toca una parte de la barra: la parte fija o la parte por unidad.' : 'Tap a part of the bar: the fixed part or the per-unit part.')
      : (es ? `Toca la parte ${num(per)}x para cortarla en bloques de ${num(per)}.` : `Tap the ${num(per)}x part to cut it into blocks of ${num(per)}.`)}</p>} />
}

/* ---------- compare: two plans ---------- */

const plan = (v: Param, d: { fixed: number; per: number }) =>
  v && typeof v === 'object' && !Array.isArray(v) && 'fixed' in v ? { fixed: param(v.fixed as Param, d.fixed), per: param(v.per as Param, d.per) } : d

function Compare({ cfg, lang, finish, onState }: EngineProps) {
  const es = lang === 'es', p = cfg.params
  // Lesson 5.4's old config carried no plans: its two phone plans are the default.
  const A = plan(p.a, { fixed: 30, per: 0.1 }), B = plan(p.b, { fixed: 50, per: 0.05 })
  const u = p.unit && typeof p.unit === 'object' && 'en' in p.unit ? (p.unit as LText) : L('minutes', 'minutos')
  const cross = crossing(A, B) ?? { x: 10, cost: A.fixed + A.per * 10 }
  const step = usageStep(cross.x), top = Math.round((2 * cross.x) / step)
  const lab = useLab<number[]>([], lang)
  const tried = lab.state
  const [k, setK] = useState(Math.max(1, Math.round(top / 4)))
  const x = Math.round(k * step * 1e6) / 1e6
  const cost = (q: typeof A, v: number) => Math.round((q.fixed + q.per * v) * 1e6) / 1e6
  const found = tried.some(v => Math.abs(v - cross.x) < 1e-9)
  const eq = (q: typeof A, v: string) => `${num(q.fixed)} + ${num(q.per)}${v}`
  const parts = (q: typeof A, v: number) => `${num(q.fixed)} + ${num(cost({ fixed: 0, per: q.per }, v))}`
  const start = `${eq(A, 'x')} = ${eq(B, 'x')}`
  useReport({ mode: 'compare', start, usage: x, planA: cost(A, x), planB: cost(B, x), found }, onState)

  const compare = () => {
    if (tried.includes(x)) return lab.refuse(es ? `Ya comparaste en ${num(x)} ${u.es}. Mueve el uso y vuelve a comparar.` : `You already compared at ${num(x)} ${u.en}. Change the usage and compare again.`)
    const a = cost(A, x), b = cost(B, x), same = Math.abs(a - b) < 1e-9
    const cheaper = a < b ? 'A' : 'B', by = num(Math.abs(a - b))
    // Each plan's fee plus its usage charge; the bars above show the full 30 + 0.1(200).
    lab.commit([{ state: [...tried, x], move: { op: 'substitute', math: `${parts(A, x)} = ${num(a)}, ${parts(B, x)} = ${num(b)}`,
      do: L(`Try x = ${num(x)} ${u.en}: plan A, then plan B`, `Prueba x = ${num(x)} ${u.es}: plan A y luego plan B`) } }],
    same ? '' : es ? `El plan ${cheaper} es más barato por ${by}.` : `Plan ${cheaper} is cheaper by ${by}.`,
    same ? { tone: 'good', text: es ? `Iguales: a ${num(x)} ${u.es} ambos planes cuestan ${num(a)}. Las rectas se cruzan ahí.` : `Equal: at ${num(x)} ${u.en} both plans cost ${num(a)}. The lines cross there.` }
      : { tone: 'info', text: es ? `El plan ${cheaper} es más barato por ${by}: su barra es más corta. Prueba ${(a < b) === (A.per > B.per) ? 'más' : 'menos'} ${u.es}.` : `Plan ${cheaper} is cheaper by ${by}: its bar is shorter. Try ${(a < b) === (A.per > B.per) ? 'more' : 'fewer'} ${u.en}.` })
    if (same) { lab.check(es ? `A ${num(x)} ${u.es}: ${num(a)} = ${num(b)}. Ese es el punto de equilibrio.` : `At ${num(x)} ${u.en}: ${num(a)} = ${num(b)}. That is the break-even point.`); finish() }
  }

  const blocks = (q: typeof A): BarPart[] => [
    { label: num(q.fixed), size: q.fixed, tone: 'accent2' },
    ...Array.from({ length: k }, () => ({ label: '', size: q.per * step, tone: 'accent' as const })),
  ]
  const bars = [{ label: `${es ? 'Plan' : 'Plan'} A: ${eq(A, `(${num(x)})`)} = ${num(cost(A, x))}`, parts: blocks(A) }, { label: `${es ? 'Plan' : 'Plan'} B: ${eq(B, `(${num(x)})`)} = ${num(cost(B, x))}`, parts: blocks(B) }]
  const alt = es ? `A ${num(x)} ${u.es}: plan A cuesta ${num(cost(A, x))}, plan B cuesta ${num(cost(B, x))}.` : `At ${num(x)} ${u.en}: Plan A costs ${num(cost(A, x))}, Plan B costs ${num(cost(B, x))}.`

  // The small graph: cost against usage for both plans, the current usage, and the crossing once found.
  const xmax = top * step, ymax = Math.max(cost(A, xmax), cost(B, xmax), A.fixed, B.fixed) * 1.1
  const GX = 44, GY = 12, GW = 300, GH = 120
  const px = (v: number) => GX + (v / xmax) * GW, py = (c: number) => GY + GH - (c / ymax) * GH
  const graph = <svg viewBox={`0 0 ${GX + GW + 40} ${GY + GH + 46}`} className="figsvg scn-svg tb-graph" role="img"
    aria-label={(es ? 'Gráfica de costo contra uso. ' : 'Graph of cost against usage. ') + (found ? (es ? `Las rectas se cruzan en (${num(cross.x)}, ${num(cross.cost)}).` : `The lines cross at (${num(cross.x)}, ${num(cross.cost)}).`) : '')}>
    <path className="scn-axis" d={`M${GX} ${GY} V${GY + GH} H${GX + GW}`} />
    <line className="tb-gA" x1={px(0)} y1={py(A.fixed)} x2={px(xmax)} y2={py(cost(A, xmax))} />
    <line className="tb-gB" x1={px(0)} y1={py(B.fixed)} x2={px(xmax)} y2={py(cost(B, xmax))} />
    <text x={px(xmax) + 6} y={py(cost(A, xmax)) + 5} className="tb-glabel">A</text>
    <text x={px(xmax) + 6} y={py(cost(B, xmax)) + 5} className="tb-glabel">B</text>
    <line className="tb-gnow" x1={px(x)} x2={px(x)} y1={GY} y2={GY + GH} />
    <circle className="tb-gA-dot" cx={px(x)} cy={py(cost(A, x))} r="5" />
    <circle className="tb-gB-dot" cx={px(x)} cy={py(cost(B, x))} r="5" />
    <text x={px(x)} y={GY + GH + 20} textAnchor="middle" className="tb-gtick">{num(x)}</text>
    <text x={GX + GW / 2} y={GY + GH + 38} textAnchor="middle" className="tb-gtick">{u[lang]}</text>
    <text x={GX - 6} y={GY + 10} textAnchor="end" className="tb-gtick">{es ? 'costo' : 'cost'}</text>
    {found && <g className="tb-cross">
      <circle cx={px(cross.x)} cy={py(cross.cost)} r="9" />
      <text x={px(cross.x)} y={py(cross.cost) - 14} textAnchor="middle" className="scn-label">({num(cross.x)}, {num(cross.cost)})</text>
    </g>}
  </svg>
  return <LabView lab={lab} lang={lang} start={start} checkMath={`${parts(A, cross.x)} = ${parts(B, cross.x)}`}
    pic={<><BarDraw bars={bars} alt={alt} />{graph}</>}
    tools={!found && <div className="ops-tools">
      <p className="ops-how">{es ? `Cambia el uso: cada bloque son ${num(step)} ${u.es} más en ambos planes. Luego compara.` : `Change the usage: each block is ${num(step)} more ${u.en} on both plans. Then compare.`}</p>
      <div className="ops-tool" role="group" aria-label={es ? 'Uso' : 'Usage'}>
        <Stepper k={k} set={setK} min={0} max={top} lang={lang} what={[L(`${num(step)} fewer ${u.en}`, `${num(step)} ${u.es} menos`), L(`${num(step)} more ${u.en}`, `${num(step)} ${u.es} más`)]} />
        <span className="ops-tool-label">{num(x)} {u[lang]}</span>
        <button type="button" className="btn small" onClick={compare}>{es ? `Comparar en ${num(x)}` : `Compare at ${num(x)}`}</button>
      </div>
    </div>} />
}
