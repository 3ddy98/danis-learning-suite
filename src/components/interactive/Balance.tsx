import { useEffect, useState } from 'react'
import Icon from '../Icon'
import MathText from '../MathText'
import Feedback, { type Fb } from './Feedback'
import { num, useReport, type EngineProps } from './util'
import { balanceStages, fmt, term, type BalanceStage } from '../../interactiveLogic'

/* Balance: predict the next valid step. A valid step lifts the same term off both pans;
   a step done to one side only tips the beam, then it settles back while the explanation stays. */

const PIVOT = 44, ARM = 130

/** Equation as a balance scale. tilt: −1 left pan down, 1 right pan down. ghosts: an operation shown on each pan. */
export function BalanceSvg({ left, right, tilt = 0, ghosts, ghostMode = 'leave', label }: {
  left: string[]; right: string[]; tilt?: number; ghosts?: [string | null, string | null]; ghostMode?: 'leave' | 'arrive'; label: string
}) {
  const deg = tilt * 6
  const drop = ARM * Math.sin((deg * Math.PI) / 180)
  const pan = (side: 0 | 1, terms: string[], ghost: string | null | undefined) => {
    const cx = side === 0 ? 200 - ARM : 200 + ARM
    const widths = terms.map(s => 16 + 10 * s.length)
    const total = widths.reduce((s, w) => s + w, 0) + 6 * (terms.length - 1)
    let x0 = cx - total / 2
    return <g className="ia-pan" style={{ transform: `translateY(${side === 0 ? -drop : drop}px)` }}>
      <path d={`M${cx} ${PIVOT} L${cx - 46} 116 M${cx} ${PIVOT} L${cx + 46} 116`} stroke="var(--ink)" strokeWidth="2" />
      <path d={`M${cx - 58} 116 a58 20 0 0 0 116 0 z`} fill={side === 0 ? 'var(--accent-soft)' : 'var(--accent2-soft)'} stroke="var(--ink)" strokeWidth="2" />
      {terms.map((s, i) => {
        const x = x0
        x0 += widths[i] + 6
        return <g key={i + s}>
          <rect x={x} y="84" width={widths[i]} height="30" rx="5" fill={s.includes('x') ? 'var(--accent-soft)' : 'var(--accent2-soft)'} stroke={s.includes('x') ? 'var(--accent)' : 'var(--accent2)'} strokeWidth="2" />
          <text x={x + widths[i] / 2} y="105" textAnchor="middle" fontSize="17" fontWeight="700" fill="var(--ink)">{s}</text>
        </g>
      })}
      {ghost && <g key={ghost} className={`ia-ghost ${ghostMode}`}>
        <rect x={cx - (12 + 5 * ghost.length)} y="48" width={24 + 10 * ghost.length} height="30" rx="5" fill="var(--card)" stroke="var(--accent2)" strokeWidth="2" strokeDasharray="5 3" />
        <text x={cx} y="69" textAnchor="middle" fontSize="17" fontWeight="700" fill="var(--accent2)">{ghost}</text>
      </g>}
    </g>
  }
  return <svg viewBox="0 0 400 196" className="figsvg ia-svg ia-balance" role="img" aria-label={label}>
    <path d={`M200 ${PIVOT} V170`} stroke="var(--ink)" strokeWidth="5" />
    <path d="M200 166 l-36 24 h72 z" fill="var(--ink)" />
    <g className="ia-beam" style={{ transform: `rotate(${deg}deg)`, transformOrigin: `200px ${PIVOT}px` }}>
      <path d={`M${200 - ARM} ${PIVOT} H${200 + ARM}`} stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" />
    </g>
    <circle cx="200" cy={PIVOT} r="6" fill="var(--card)" stroke="var(--ink)" strokeWidth="2.5" />
    {pan(0, left, ghosts?.[0])}
    {pan(1, right, ghosts?.[1])}
  </svg>
}

type Opt = { label: string; explain: string; valid?: boolean; ghost?: string; tilt?: number }
type Motion = { tilt: number; ghosts: [string | null, string | null]; mode: 'leave' | 'arrive' }

export default function Balance({ cfg, lang, finish, onState }: EngineProps) {
  const p = cfg.params
  const es = lang === 'es'
  const a = num(p.a, 2), b = num(p.b, 0), c = num(p.c, 10), a2 = num(p.a2, 0)
  const { stages, x, k } = balanceStages(a, b, c, a2)
  const [phase, setPhase] = useState(0)
  const [log, setLog] = useState<{ step: string; eq: string }[]>([])
  const [fb, setFb] = useState<Fb>(null)
  const [motion, setMotion] = useState<Motion | null>(null)
  useEffect(() => {
    if (!motion) return
    const id = setTimeout(() => setMotion(null), 1600)
    return () => clearTimeout(id)
  }, [motion])

  const cur = stages[phase]
  const solved = !cur.op
  const eq = (s: BalanceStage) => `${s.left.join(' + ')} = ${s.right.join(' + ')}`
  useReport({ equation: eq(cur), stepsTaken: log.map(l => l.step), solved }, onState)

  // Weight of each side after a one-sided step, at the solution: the heavier pan goes down.
  const tipped = (l: number, r: number) => Math.sign(r - l)
  const options = (s: BalanceStage): Opt[] => {
    const V = s.value
    if (s.op === 'gather') return [
      { valid: true, ghost: `−${term(a2)}`, label: es ? `Resta ${term(a2)} en ambos lados` : `Subtract ${term(a2)} from both sides`, explain: es ? 'Los términos con x se reúnen en un lado; la igualdad se mantiene porque restas lo mismo en ambos lados.' : 'The x-terms gather on one side; equality holds because you subtract the same thing from both sides.' },
      ...(b ? [{ label: es ? `Suma ${b} en ambos lados` : `Add ${b} to both sides`, explain: es ? 'Es válido, pero no reúne las x: primero junta los términos con x en un solo lado.' : 'That is allowed, but it does not gather the x-terms: first get every x-term onto one side.' }] : []),
      { label: es ? `Divide ambos lados entre ${a}` : `Divide both sides by ${a}`, explain: es ? 'Dividir ahora dejaría fracciones con x en ambos lados. Reúne primero las x.' : 'Dividing now would leave fractions of x on both sides. Gather the x-terms first.' },
    ]
    if (s.op === 'subtract') return [
      { valid: true, ghost: `−${fmt(b)}`, label: es ? `Resta ${b} en ambos lados` : `Subtract ${b} from both sides`, explain: es ? 'Deshaces la suma en ambos lados: la constante se va y la balanza sigue nivelada.' : 'You undo the addition on both sides: the constant leaves and the balance stays level.' },
      ...(k !== 1 ? [{ label: es ? `Divide ambos lados entre ${k} primero` : `Divide both sides by ${k} first`, explain: es ? 'Es válido, pero crea fracciones. El orden inverso (primero +/−, luego ×/÷) mantiene los números enteros y simples.' : 'That is allowed, but it creates fractions. Reverse order (add/subtract first, then multiply/divide) keeps the numbers whole and simple.' }]
        : [{ tilt: tipped(V - b, V), ghost: `−${fmt(b)}`, label: es ? `Resta ${b} solo en el lado izquierdo` : `Subtract ${b} from the left side only`, explain: es ? 'Cambiar un solo lado rompe la igualdad: la balanza se inclina. Toda operación se hace en ambos lados.' : 'Changing only one side breaks equality: the scale tips. Every operation is done to both sides.' }]),
      { tilt: tipped(V + b, V), ghost: `+${fmt(b)}`, label: es ? `Suma ${b} solo en el lado izquierdo` : `Add ${b} to the left side only`, explain: es ? 'Cambiar un solo lado rompe la igualdad: la balanza se inclina. Toda operación se hace en ambos lados.' : 'Changing only one side breaks equality: the scale tips. Every operation is done to both sides.' },
    ]
    return [
      { valid: true, ghost: `÷${k}`, label: es ? `Divide ambos lados entre ${k}` : `Divide both sides by ${k}`, explain: es ? 'x está multiplicada por un coeficiente; dividir ambos lados lo deshace y deja x sola.' : 'x is multiplied by a coefficient; dividing both sides undoes it and leaves x alone.' },
      { label: es ? 'Resta 1 en ambos lados' : 'Subtract 1 from both sides', explain: es ? 'x ya está en un solo término; lo que queda es deshacer la multiplicación, no otra resta.' : 'x is already in a single term; what remains is undoing the multiplication, not another subtraction.' },
      { tilt: tipped(V / k, V), ghost: `÷${k}`, label: es ? `Divide solo el lado izquierdo entre ${k}` : `Divide the left side only by ${k}`, explain: es ? 'Cambiar un solo lado rompe la igualdad: la balanza se inclina. Toda operación se hace en ambos lados.' : 'Changing only one side breaks equality: the scale tips. Every operation is done to both sides.' },
    ]
  }
  // Rotate the choices so the valid step is not always first.
  const opts = solved ? [] : options(cur)
  const shift = (phase + a) % Math.max(1, opts.length)
  const shown = [...opts.slice(shift), ...opts.slice(0, shift)]

  const choose = (o: Opt) => {
    if (o.valid) {
      const next = stages[phase + 1]
      setMotion({ tilt: 0, ghosts: [o.ghost!, o.ghost!], mode: 'leave' })
      setLog([...log, { step: o.label, eq: eq(next) }])
      setPhase(phase + 1)
      setFb({ tone: 'good', text: o.explain })
      if (!next.op) finish()
    } else {
      if (o.tilt !== undefined) setMotion({ tilt: o.tilt, ghosts: [o.ghost!, null], mode: 'arrive' })
      setFb({ tone: 'bad', text: o.explain })
    }
  }

  const sides = es ? `platillo izquierdo ${cur.left.join(' + ')}, platillo derecho ${cur.right.join(' + ')}` : `left pan ${cur.left.join(' + ')}, right pan ${cur.right.join(' + ')}`
  const level = motion?.tilt ? (es ? 'inclinada' : 'tipped') : (es ? 'nivelada' : 'level')
  const orig = stages[0]
  const checkText = `${a} · ${fmt(x)}${b ? ` + ${b}` : ''} = ${fmt(orig.value)}` + (a2 ? (es ? ' y ' : ' and ') + `${a2} · ${fmt(x)} + ${c} = ${fmt(a2 * x + c)}` : '')

  return <div>
    <BalanceSvg left={cur.left} right={cur.right} tilt={motion?.tilt} ghosts={motion?.ghosts} ghostMode={motion?.mode}
      label={`${es ? 'Balanza' : 'Balance scale'}, ${level}: ${sides}`} />
    <p className="ia-bigeq"><MathText text={eq(cur)} /></p>
    {!solved && <div className="ia-choices" role="group" aria-label={es ? 'Elige el siguiente paso' : 'Choose the next step'}>
      {shown.map(o => <button key={o.label} className="btn" onClick={() => choose(o)}>{o.label}</button>)}
    </div>}
    <p className="ia-sentence">{solved
      ? <>{es ? `x = ${fmt(x)}. Compruébalo sustituyendo x = ${fmt(x)} en la ecuación original: ` : `x = ${fmt(x)}. Check by substituting x = ${fmt(x)} into the original equation: `}<MathText text={checkText} />{es ? '. Ambos lados coinciden.' : '. Both sides match.'}</>
      : (es ? 'Predice el siguiente paso válido. Cada paso debe hacerse en ambos lados para que la balanza siga nivelada.' : 'Predict the next valid step. Every step must be done to both sides to keep the scale level.')}</p>
    {log.length > 0 && <ol className="ia-log">
      {log.map((l, i) => <li key={i}><Icon name="check" size={16} /> {l.step} <span className="muted">→</span> <MathText text={l.eq} /></li>)}
    </ol>}
    <Feedback fb={fb} />
  </div>
}
