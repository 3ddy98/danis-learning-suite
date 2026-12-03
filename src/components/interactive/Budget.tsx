import { useState } from 'react'
import { t } from '../../i18n'
import MathText from '../MathText'
import Feedback, { type Fb } from './Feedback'
import { num, str, useReport, type EngineProps } from './util'

/* Budget: a stacked bar whose segments are linked to the equation; ceiling (≤) and two-plan compare modes. */
export default function Budget({ cfg, lang, finish, onState }: EngineProps) {
  const p = cfg.params
  const es = lang === 'es'
  const mode = str(p.mode, 'equation')
  const fixed = num(p.fixed, 0), per = num(p.per, 10), target = num(p.target, 60)
  const [qty, setQty] = useState(0)
  const [fb, setFb] = useState<Fb>(null)
  const change = (v: number) => { setFb(null); setQty(v) }

  // compare: Plan A $30 + $0.10/min vs Plan B $50 + $0.05/min (lesson 5.4)
  const mins = qty * 50
  const costA = 30 + 0.1 * mins, costB = 50 + 0.05 * mins
  const total = fixed + per * qty
  const over = total > target
  useReport(mode === 'compare' ? { minutes: mins, planA: costA, planB: costB } : { [mode === 'ceiling' ? 'items' : 'months']: qty, total, target }, onState)

  if (mode === 'compare') {
    const max = Math.max(costA, costB, 60)
    const check = () => {
      if (mins === 400) { setFb({ tone: 'good', text: es ? 'Equilibrio: a los 400 minutos ambos planes cuestan $70.' : 'Break-even: at 400 minutes both plans cost $70.' }); finish() }
      else setFb({ tone: 'bad', text: es ? `Aún no son iguales: plan A $${costA.toFixed(0)}, plan B $${costB.toFixed(0)}.` : `Not equal yet: Plan A $${costA.toFixed(0)}, Plan B $${costB.toFixed(0)}.` })
    }
    return <div>
      <label className="ia-range1">{es ? 'Minutos al mes' : 'Minutes per month'}: <strong>{mins}</strong>
        <input type="range" min={0} max={12} step={1} value={qty} onChange={e => change(+e.target.value)} aria-valuetext={`${mins}`} /></label>
      {([['Plan A: $30 + $0.10/min', costA, 'var(--accent)'], ['Plan B: $50 + $0.05/min', costB, 'var(--accent2)']] as const).map(([label, cost, color]) =>
        <div key={label} className="ia-budgetrow">
          <span>{label}</span>
          <div className="ia-bar"><div style={{ width: `${(cost / max) * 100}%`, background: color }} /></div>
          <strong>${cost.toFixed(0)}</strong>
        </div>)}
      <p className="ia-bigeq"><MathText text={`30 + 0.10m = 50 + 0.05m`} /></p>
      <p className="ia-sentence">{mins === 400
        ? (es ? 'A los 400 minutos ambos planes cuestan $70: la ecuación 30 + 0.10m = 50 + 0.05m tiene solución m = 400.' : 'At 400 minutes both plans cost $70: the equation 30 + 0.10m = 50 + 0.05m has solution m = 400.')
        : mins < 400 ? (es ? 'Aquí el plan A es más barato: su tarifa inicial es menor. Pero crece más rápido por minuto…' : 'Plan A is cheaper here: its starting fee is lower. But it grows faster per minute…')
          : (es ? 'Ahora gana el plan B: su menor tarifa por minuto compensa su inicio más alto.' : 'Now Plan B wins: its lower per-minute rate makes up for its higher start.')}</p>
      <div className="ia-actions"><button className="btn primary" onClick={check}>{t(lang, 'check')}</button></div>
      <Feedback fb={fb} />
    </div>
  }

  const scale = Math.max(target, total)
  const wide = per / scale >= 0.1 // room for a "$10" label inside each segment
  const best = Math.floor(target / Math.max(per, 1))
  const check = () => {
    if (mode === 'ceiling') {
      if (over) setFb({ tone: 'bad', text: es ? `Te pasaste del presupuesto: $${total} > $${target}.` : `Over budget: $${total} > $${target}.` })
      else if (qty < best) setFb({ tone: 'bad', text: es ? `Dentro del presupuesto, pero aún cabe más. La pregunta busca el máximo de artículos.` : 'Within budget, but there is room for more. The question asks for the most items.' })
      else { setFb({ tone: 'good', text: es ? `Correcto: ${qty} artículos cuestan $${total} ≤ $${target}; uno más costaría $${total + per}.` : `Correct: ${qty} items cost $${total} ≤ $${target}; one more would cost $${total + per}.` }); finish() }
    } else if (total === target) { setFb({ tone: 'good', text: es ? `Exacto: ${fixed} + ${per} × ${qty} = ${target}. La ecuación se cumple.` : `Exactly: ${fixed} + ${per} × ${qty} = ${target}. The equation is satisfied.` }); finish() }
    else setFb({ tone: 'bad', text: total < target ? (es ? `Aún no: $${total} < $${target}.` : `Not yet: $${total} < $${target}.`) : (es ? `Demasiado: $${total} > $${target}.` : `Too much: $${total} > $${target}.`) })
  }
  return <div>
    <label className="ia-range1">{mode === 'ceiling' ? (es ? 'Artículos comprados' : 'Items bought') : (es ? 'Meses' : 'Months')}: <strong>{qty}</strong>
      <input type="range" min={0} max={20} step={1} value={qty} onChange={e => change(+e.target.value)} /></label>
    <div className="ia-bar tall" role="img" aria-label={es ? `Costo acumulado $${total} de $${target}` : `Accumulated cost $${total} of $${target}`}>
      {fixed > 0 && <div className="ia-barseg fixed" style={{ width: `${(fixed / scale) * 100}%` }}>${fixed}</div>}
      {Array.from({ length: qty }, (_, i) => <div key={i} className={`ia-barseg${over ? ' over' : ''}`} style={{ width: `${(per / scale) * 100}%` }}>{wide ? `$${per}` : ''}</div>)}
      <div className="ia-targetline" style={{ left: `${(target / scale) * 100}%` }}><span>${target}</span></div>
    </div>
    <p className="ia-bigeq"><MathText text={mode === 'ceiling' ? `${per} × ${qty} = ${total} ${over ? '>' : '≤'} ${target}` : `${fixed} + ${per} × ${qty} = ${total}`} /></p>
    <p className="ia-sentence">{mode === 'ceiling'
      ? (over ? (es ? `Te pasaste: $${total} > $${target}. Una desigualdad usa ≤ porque muchos valores sirven, no solo uno.` : `Over budget: $${total} > $${target}. An inequality uses ≤ because many values work, not just one.`)
        : (es ? `$${total} está dentro del presupuesto de $${target}. Cada segmento es un artículo de $${per}.` : `$${total} is within the $${target} budget. Each segment is one $${per} item.`))
      : (es ? `Cada segmento suma $${per} a la tarifa fija de $${fixed}. Busca el total $${target}.` : `Each segment adds $${per} to the $${fixed} fixed fee. Aim for a total of $${target}.`)}</p>
    <div className="ia-actions"><button className="btn primary" onClick={check}>{t(lang, 'check')}</button></div>
    <Feedback fb={fb} />
  </div>
}
