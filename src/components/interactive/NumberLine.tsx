import { useState, type KeyboardEvent } from 'react'
import { t } from '../../i18n'
import Icon from '../Icon'
import MathText from '../MathText'
import Feedback, { type Fb } from './Feedback'
import { drag, num, str, useNarrow, useReport, type EngineProps } from './util'
import { clamp, fmt, ineqSymbol, keyStep, labelStep } from '../../interactiveLogic'

/* Number line: drag a point (or click a tick, or use arrow keys), choose open/closed ends and shading. */
const LY = 50, L0 = 26
type Dir = 'left' | 'right'

export default function NumberLine({ cfg, lang, finish, onState }: EngineProps) {
  const p = cfg.params
  const es = lang === 'es'
  const min = num(p.min, -10), max = num(p.max, 10), mode = str(p.mode, 'place')
  const target = num(p.target, 0), target2 = num(p.target2, 0)
  const op = str(p.op, '>') // the inequality the learner must draw (inequality mode)
  const interval = mode === 'interval', inequality = mode === 'inequality'
  const narrow = useNarrow()
  const W = narrow ? 300 : 400, L1 = W - L0
  const X = (v: number) => L0 + ((v - min) / (max - min)) * (L1 - L0)
  const V = (x: number) => clamp(Math.round(min + ((x - L0) / (L1 - L0)) * (max - min)), min, max)

  const [val, setVal] = useState(interval ? min + 1 : target === 0 ? 1 : 0) // the point, or the interval's left end
  const [hi, setHi] = useState(max - 1) // the interval's right end
  const [closed, setClosed] = useState<boolean | null>(null)
  const [closedHi, setClosedHi] = useState<boolean | null>(null)
  const [dir, setDir] = useState<Dir | null>(null)
  const [stage, setStage] = useState(0) // place2: 0 = first target, 1 = second
  const [fb, setFb] = useState<Fb>(null)
  useReport({ mode, value: val, ...(interval ? { right: hi, closedRight: closedHi } : {}), closed, dir, stage }, onState)

  const moveLo = (v: number) => { setFb(null); setVal(interval ? Math.min(v, hi - 1) : v) }
  const moveHi = (v: number) => { setFb(null); setHi(Math.max(v, val + 1)) }
  const onLine = drag(pt => {
    const v = V(pt.x)
    if (interval && Math.abs(v - hi) < Math.abs(v - val)) moveHi(v)
    else moveLo(v)
  })
  const keys = (cur: number, set: (v: number) => void) => (e: KeyboardEvent) => {
    const n = keyStep(e.key, cur, min, max)
    if (n !== null) { e.preventDefault(); set(n) }
  }

  const side = (v: number) => v < 0 ? (es ? 'a la izquierda' : 'left') : (es ? 'a la derecha' : 'right')
  const where = (v: number) => v === 0
    ? (es ? 'El punto está en 0, el origen.' : 'The point is at 0, the origin.')
    : (es ? `El punto está en ${fmt(v)}: ${Math.abs(v)} unidades ${side(v)} de cero, así que su distancia a cero es ${Math.abs(v)}.`
      : `The point is at ${fmt(v)}: ${Math.abs(v)} units ${side(v)} of zero, so its distance from zero is ${Math.abs(v)}.`)
  const incl = (c: boolean | null, v: number) => c === null ? '' : c
    ? (es ? `${fmt(v)} incluido` : `${fmt(v)} included`) : (es ? `${fmt(v)} excluido` : `${fmt(v)} not included`)
  const wantClosed = op.includes('=') || op === '≥' || op === '≤'
  const wantDir: Dir = op.startsWith('>') || op === '≥' ? 'right' : 'left'

  let sentence: React.ReactNode
  if (mode === 'place2' || mode === 'place') {
    const goal = stage === 0 || mode === 'place'
      ? (es ? `Tarea: coloca el punto en ${fmt(target)}.` : `Task: place the point on ${fmt(target)}.`)
      : (es ? `Tarea: colócalo en el punto del lado ${target2 < 0 ? 'negativo' : 'positivo'} cuya distancia a cero es ${Math.abs(target2)}. La distancia ignora el signo.`
        : `Task: place it on the ${target2 < 0 ? 'negative' : 'positive'}-side point at distance ${Math.abs(target2)} from zero. Distance ignores the sign.`)
    sentence = <>{where(val)} <strong>{goal}</strong></>
  } else if (inequality) {
    sentence = closed === null || dir === null
      ? (es ? `Límite en ${fmt(val)}. Decide si ${fmt(val)} es solución (círculo cerrado) o no (abierto), y qué lado sombrear.`
        : `Boundary at ${fmt(val)}. Decide whether ${fmt(val)} itself is a solution (closed circle) or not (open), and which side to shade.`)
      : <><MathText text={`x ${ineqSymbol(dir, closed)} ${fmt(val)}`} />{es
        ? ` significa: todo número ${dir === 'right' ? 'mayor' : 'menor'} que ${fmt(val)}, ${closed ? 'incluido ese valor' : 'sin incluir ese valor'}.`
        : ` means: every number ${dir === 'right' ? 'greater' : 'less'} than ${fmt(val)}, ${closed ? 'including that value itself' : 'not including that value itself'}.`}</>
  } else {
    sentence = closed === null || closedHi === null
      ? (es ? `El intervalo va de ${fmt(val)} a ${fmt(hi)}. Decide si cada extremo está incluido.` : `The interval runs from ${fmt(val)} to ${fmt(hi)}. Decide whether each end is included.`)
      : <><MathText text={`${fmt(val)} ${closed ? '≤' : '<'} x ${closedHi ? '≤' : '<'} ${fmt(hi)}`} />{es
        ? `: todo número entre ${fmt(val)} y ${fmt(hi)} (${incl(closed, val)}, ${incl(closedHi, hi)}). Cumple las dos condiciones a la vez.`
        : `: every number between ${fmt(val)} and ${fmt(hi)} (${incl(closed, val)}, ${incl(closedHi, hi)}). It meets both conditions at once.`}</>
  }

  const check = () => {
    if (mode === 'place2' && stage === 0) {
      if (val === target) {
        setStage(1)
        setFb({ tone: 'good', text: es ? `Bien: ${fmt(target)} está ${Math.abs(target)} unidades ${side(target)} de cero. Ahora la segunda tarea.` : `Good: ${fmt(target)} sits ${Math.abs(target)} units ${side(target)} of zero. Now the second task.` })
      } else setFb({ tone: 'bad', text: es ? `Todavía no: ese punto es ${fmt(val)}. Cuenta las marcas desde cero.` : `Not yet: that point is ${fmt(val)}. Count the ticks from zero.` })
      return
    }
    if (mode === 'place2' || mode === 'place') {
      const want = mode === 'place' ? target : target2
      if (val === want) {
        setFb({ tone: 'good', text: es ? `Correcto: ${fmt(want)} está a ${Math.abs(want)} unidades de cero; |${fmt(want)}| = ${Math.abs(want)}.` : `Correct: ${fmt(want)} is ${Math.abs(want)} units from zero; |${fmt(want)}| = ${Math.abs(want)}.` })
        finish()
      } else if (val === -want) setFb({ tone: 'bad', text: es ? `Ese punto también está a ${Math.abs(want)} de cero, pero del otro lado.` : `That point is also ${Math.abs(want)} from zero, but on the other side.` })
      else setFb({ tone: 'bad', text: es ? `Todavía no: ${fmt(val)} está a ${Math.abs(val)} unidades de cero.` : `Not yet: ${fmt(val)} is ${Math.abs(val)} units from zero.` })
      return
    }
    if (inequality) {
      if (val !== target) setFb({ tone: 'bad', text: es ? `Todavía no: el límite no está en ${fmt(val)}. ¿Qué número hace que ambos lados sean iguales?` : `Not yet: the boundary is not at ${fmt(val)}. Which number makes both sides equal?` })
      else if (closed !== wantClosed) setFb({ tone: 'bad', text: es ? `El límite es correcto. Ahora decide: ¿${fmt(target)} es solución? Cerrado = incluido, abierto = excluido.` : `The boundary is right. Now decide: is ${fmt(target)} itself a solution? Closed = included, open = excluded.` })
      else if (dir !== wantDir) setFb({ tone: 'bad', text: es ? 'Límite y círculo correctos. Prueba un valor: elige un número de un lado y comprueba si cumple la desigualdad.' : 'Boundary and circle are right. Test a value: pick a number on one side and check whether it makes the inequality true.' })
      else {
        setFb({ tone: 'good', text: es ? `Correcto: x ${ineqSymbol(wantDir, wantClosed)} ${fmt(target)}. Cada número sombreado es una solución.` : `Correct: x ${ineqSymbol(wantDir, wantClosed)} ${fmt(target)}. Every shaded number is a solution.` })
        finish()
      }
      return
    }
    if (val !== target || hi !== target2) setFb({ tone: 'bad', text: es ? 'Todavía no: revisa dónde empieza y dónde termina el intervalo.' : 'Not yet: check where the interval starts and where it ends.' })
    else if (closed !== true || closedHi !== false) setFb({ tone: 'bad', text: es ? 'Los extremos están bien. Revisa cuál está incluido: ≤ es cerrado, < es abierto.' : 'The ends are right. Check which end is included: ≤ means closed, < means open.' })
    else {
      setFb({ tone: 'good', text: es ? `Correcto: ${fmt(target)} ≤ x < ${fmt(target2)}.` : `Correct: ${fmt(target)} ≤ x < ${fmt(target2)}.` })
      finish()
    }
  }

  const step = labelStep(min, max, narrow)
  const ticks = Array.from({ length: max - min + 1 }, (_, i) => min + i)
  const point = (v: number, c: boolean | null, label: string, onKey: (e: KeyboardEvent) => void, onDrag: ReturnType<typeof drag>, color = 'var(--accent)') =>
    <g className="ia-handle" role="slider" tabIndex={0} aria-label={label} aria-valuemin={min} aria-valuemax={max} aria-valuenow={v}
      aria-valuetext={fmt(v)} aria-orientation="horizontal" onKeyDown={onKey} {...onDrag}>
      <circle className="ia-ring" cx={X(v)} cy={LY} r="15" />
      <circle cx={X(v)} cy={LY} r="22" fill="transparent" />
      <circle cx={X(v)} cy={LY} r="9" fill={c ? color : 'var(--card)'} stroke={color} strokeWidth="3" strokeDasharray={c === null ? '4 3' : undefined} />
      <text x={X(v)} y={LY - 20} textAnchor="middle" fontSize="17" fontWeight="700" fill={color}>{fmt(v)}</text>
    </g>
  const shadeTo = dir === 'right' ? L1 + 12 : L0 - 12

  return <div>
    <svg viewBox={`0 0 ${W} 100`} className="figsvg ia-svg ia-nl ia-drag" role="group" aria-label={es ? 'Recta numérica interactiva' : 'Interactive number line'}>
      {inequality && dir && <g fill="var(--accent)" opacity="0.35">
        <rect x={Math.min(X(val), shadeTo)} y={LY - 6} width={Math.abs(shadeTo - X(val))} height="12" />
        <path d={dir === 'right' ? `M${L1 + 22} ${LY} l-12 -10 v20 z` : `M${L0 - 22} ${LY} l12 -10 v20 z`} />
      </g>}
      {interval && <rect x={X(val)} y={LY - 6} width={X(hi) - X(val)} height="12" fill="var(--accent)" opacity="0.35" />}
      <line x1="8" y1={LY} x2={W - 8} y2={LY} stroke="var(--ink)" strokeWidth="2.5" />
      <path d={`M${W - 8} ${LY} l-10 -5 v10 z M8 ${LY} l10 -5 v10 z`} fill="var(--ink)" />
      {ticks.map(v => <g key={v}>
        <line x1={X(v)} y1={LY - 6} x2={X(v)} y2={LY + 6} stroke="var(--ink)" strokeWidth={v === 0 ? 2.5 : 1.5} />
        {v % step === 0 && <text x={X(v)} y={LY + 30} textAnchor="middle" fontSize="15" fill="var(--ink)">{fmt(v)}</text>}
      </g>)}
      <rect className="ia-hit" x="8" y="14" width={W - 16} height="84" fill="transparent" {...onLine} />
      {mode === 'place2' && stage === 1 && <circle cx={X(target)} cy={LY} r="6" fill="var(--accent2)" />}
      {point(val, mode === 'place' || mode === 'place2' ? true : closed, interval ? (es ? 'Extremo izquierdo' : 'Left end') : (es ? 'Punto en la recta' : 'Point on the line'), keys(val, moveLo), drag(pt => moveLo(V(pt.x))))}
      {interval && point(hi, closedHi, es ? 'Extremo derecho' : 'Right end', keys(hi, moveHi), drag(pt => moveHi(V(pt.x))), 'var(--accent2)')}
    </svg>
    <p className="ia-help muted small">{es ? 'Arrastra el punto, haz clic en una marca o selecciónalo y usa las flechas.' : 'Drag the point, click a tick, or select the point and use the arrow keys.'}</p>

    {(inequality || interval) && <div className="ia-controls">
      <EndToggle label={interval ? (es ? `Extremo izquierdo (${fmt(val)})` : `Left end (${fmt(val)})`) : (es ? `Límite (${fmt(val)})` : `Boundary (${fmt(val)})`)} value={closed} set={c => { setFb(null); setClosed(c) }} es={es} />
      {interval && <EndToggle label={es ? `Extremo derecho (${fmt(hi)})` : `Right end (${fmt(hi)})`} value={closedHi} set={c => { setFb(null); setClosedHi(c) }} es={es} />}
      {inequality && <div className="ia-seg" role="group" aria-label={es ? 'Lado sombreado' : 'Shaded side'}>
        <span className="ia-seglabel">{es ? 'Sombrear' : 'Shade'}</span>
        <button className="btn small" aria-pressed={dir === 'left'} onClick={() => { setFb(null); setDir('left') }}><Icon name="arrow-left" /> {es ? 'Izquierda' : 'Left'}</button>
        <button className="btn small" aria-pressed={dir === 'right'} onClick={() => { setFb(null); setDir('right') }}>{es ? 'Derecha' : 'Right'} <Icon name="arrow-right" /></button>
      </div>}
    </div>}

    <p className="ia-sentence">{sentence}</p>
    <div className="ia-actions"><button className="btn primary" onClick={check}>{t(lang, 'check')}</button></div>
    <Feedback fb={fb} />
  </div>
}

function EndToggle({ label, value, set, es }: { label: string; value: boolean | null; set: (c: boolean) => void; es: boolean }) {
  return <div className="ia-seg" role="group" aria-label={label}>
    <span className="ia-seglabel">{label}</span>
    <button className="btn small" aria-pressed={value === true} onClick={() => set(true)}>
      <svg className="ico" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="5" fill="currentColor" stroke="currentColor" strokeWidth="2" /></svg>
      {es ? 'Cerrado (incluido)' : 'Closed (included)'}
    </button>
    <button className="btn small" aria-pressed={value === false} onClick={() => set(false)}>
      <svg className="ico" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
      {es ? 'Abierto (excluido)' : 'Open (excluded)'}
    </button>
  </div>
}
