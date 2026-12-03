import { useId, useState, type KeyboardEvent, type ReactNode } from 'react'
import { t } from '../../i18n'
import MathText from '../MathText'
import Feedback, { type Fb } from './Feedback'
import { drag, gx, gy, num, O, R, str, U, useReport, type EngineProps } from './util'
import { clamp, crossing, fmt, keyStep, labelX, linear } from '../../interactiveLogic'

/* Coordinate plane shared with the lesson figures: lines are clipped to the plot, never clamped. */

export function Plane({ label, lines, children, interactive = false, className = '', yScale = 1 }: { label: string; lines?: ReactNode; children?: ReactNode; interactive?: boolean; className?: string; yScale?: number }) {
  const clip = 'plot' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const ticks = Array.from({ length: 2 * R + 1 }, (_, i) => i - R)
  return <svg viewBox="0 0 400 400" className={`figsvg ia-svg ia-plane ${className}`} role={interactive ? 'group' : 'img'} aria-label={label}>
    <defs><clipPath id={clip}><rect x={gx(-R)} y={gy(R)} width={2 * R * U} height={2 * R * U} /></clipPath></defs>
    {ticks.map(v => <g key={v} stroke="var(--line)">
      <line x1={gx(v)} y1={gy(R)} x2={gx(v)} y2={gy(-R)} />
      <line x1={gx(-R)} y1={gy(v)} x2={gx(R)} y2={gy(v)} />
    </g>)}
    <path d={`M${gx(-R)} ${O} H392 M${O} ${gy(-R)} V8`} stroke="var(--ink)" strokeWidth="2" />
    <path d={`M394 ${O} l-10 -5 v10 z M${O} 6 l-5 10 h10 z`} fill="var(--ink)" />
    <g fontSize="16" fill="var(--muted)">
      {ticks.filter(v => v && v % 2 === 0 && Math.abs(v) < R).map(v => <g key={v}>
        <text x={gx(v)} y={O + 20} textAnchor="middle">{fmt(v)}</text>
        <text x={O - 7} y={gy(v) + 5} textAnchor="end">{fmt(v * yScale)}</text>
      </g>)}
    </g>
    <text x="384" y={O - 10} fontSize="18" fontWeight="700" fontStyle="italic" fill="var(--ink)">x</text>
    <text x={O + 10} y="20" fontSize="18" fontWeight="700" fontStyle="italic" fill="var(--ink)">y</text>
    <g clipPath={`url(#${clip})`}>{lines}</g>
    {children}
  </svg>
}

/** The true line y = mx + b, drawn past the plot edges; the Plane's clip path trims it. */
export function Line({ m, b, color = 'var(--accent)', dashed = false, width = 3 }: { m: number; b: number; color?: string; dashed?: boolean; width?: number }) {
  const x = R + 1
  return <line x1={gx(-x)} y1={gy(-m * x + b)} x2={gx(x)} y2={gy(m * x + b)} stroke={color} strokeWidth={width} strokeDasharray={dashed ? '8 6' : undefined} strokeLinecap="round" />
}

/** A text label with a paper-coloured halo so it stays readable over grid lines. */
export function Label({ x, y, children, color = 'var(--ink)', anchor = 'start' }: { x: number; y: number; children: ReactNode; color?: string; anchor?: 'start' | 'middle' | 'end' }) {
  return <text x={x} y={y} textAnchor={anchor} fontSize="17" fontWeight="700" fill={color} stroke="var(--paper)" strokeWidth="4" paintOrder="stroke">{children}</text>
}

/** A line's name placed on the clear side of the line, inside the plot. `at` picks the x it sits next to. */
export function LineLabel({ m, b, color, text, at }: { m: number; b: number; color: string; text: string; at?: number }) {
  const lx = at ?? labelX(m, b, R), px = gx(lx), py = gy(m * lx + b)
  return px + 12 + text.length * 9.5 <= 394
    ? <Label x={px + 12} y={py + (m > 0 ? 18 : -8)} color={color}>{text}</Label>
    : <Label x={px - 12} y={py + (m >= 0 ? -12 : 24)} anchor="end" color={color}>{text}</Label>
}

/** Rise/run labels: "rise m" beside the vertical leg at x = 1, "run 1" on the side of the horizontal leg away from the line. */
export function RiseRunLabels({ m, b, es }: { m: number; b: number; es: boolean }) {
  // A paper tag behind each label keeps it readable where it crosses an axis or tick numbers.
  const tag = (x: number, y: number, text: string) => <g>
    <rect x={x - 3} y={y - 15} width={text.length * 9.5 + 6} height="20" rx="3" fill="var(--paper)" opacity="0.9" />
    <Label x={x} y={y} color="var(--accent2)">{text}</Label>
  </g>
  return <>
    {m !== 0 && tag(gx(1) + 12, gy(b + m / 2) + 6, `${es ? 'subida' : 'rise'} ${fmt(m)}`)}
    {tag(gx(0) + 14, gy(b) + (m < 0 ? -8 : 22), es ? 'avance 1' : 'run 1')}
  </>
}

const B = 5, M = 3 // ranges for the intercept and slope handles

export default function Graph({ cfg, lang, finish, onState }: EngineProps) {
  const p = cfg.params
  return str(p.mode, 'line') === 'point'
    ? <PointMode cfg={cfg} lang={lang} finish={finish} onState={onState} />
    : <LineMode cfg={cfg} lang={lang} finish={finish} onState={onState} />
}

function PointMode({ cfg, lang, finish, onState }: EngineProps) {
  const es = lang === 'es'
  const tx = num(cfg.params.targetX, 3), ty = num(cfg.params.targetY, 2)
  const [pt, setPt] = useState({ x: 0, y: 0 })
  const [fb, setFb] = useState<Fb>(null)
  useReport({ point: pt, target: { x: tx, y: ty } }, onState)
  const move = (x: number, y: number) => { setFb(null); setPt({ x: clamp(x, -B, B), y: clamp(y, -B, B) }) }
  const onPlane = drag(q => move(Math.round((q.x - O) / U), Math.round((O - q.y) / U)))
  const onKey = (e: KeyboardEvent) => {
    const d = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]
    if (d) { e.preventDefault(); move(pt.x + d[0], pt.y + d[1]) }
  }
  const across = (x: number) => x === 0 ? (es ? 'sin moverte en horizontal' : 'no move along x') : x > 0 ? (es ? `${x} a la derecha` : `right ${x}`) : (es ? `${-x} a la izquierda` : `left ${-x}`)
  const upDown = (y: number) => y === 0 ? (es ? 'sin moverte en vertical' : 'no move along y') : y > 0 ? (es ? `${y} hacia arriba` : `up ${y}`) : (es ? `${-y} hacia abajo` : `down ${-y}`)
  const name = `(${fmt(pt.x)}, ${fmt(pt.y)})`

  const check = () => {
    if (pt.x === tx && pt.y === ty) {
      setFb({ tone: 'good', text: es ? `Correcto: (${fmt(tx)}, ${fmt(ty)}) está ${across(tx)} y ${upDown(ty)} desde el origen.` : `Correct: (${fmt(tx)}, ${fmt(ty)}) is ${across(tx)} and ${upDown(ty)} from the origin.` })
      finish()
    } else if (pt.x === ty && pt.y === tx) setFb({ tone: 'bad', text: es ? 'Casi: los intercambiaste. En (x, y), x va primero (horizontal) y y después (vertical).' : 'Close: you swapped them. In (x, y), x comes first (horizontal), then y (vertical).' })
    else setFb({ tone: 'bad', text: es ? `Todavía no: ${name} está ${across(pt.x)} y ${upDown(pt.y)}. El objetivo es (${fmt(tx)}, ${fmt(ty)}).` : `Not yet: ${name} is ${across(pt.x)} and ${upDown(pt.y)}. The target is (${fmt(tx)}, ${fmt(ty)}).` })
  }

  return <div>
    <Plane interactive className="ia-drag" label={es ? 'Plano coordenado interactivo' : 'Interactive coordinate plane'}>
      <rect className="ia-hit" x={gx(-R)} y={gy(R)} width={2 * R * U} height={2 * R * U} fill="transparent" {...onPlane} />
      <path d={`M${O} ${O} H${gx(pt.x)} V${gy(pt.y)}`} stroke="var(--accent2)" strokeWidth="3" strokeDasharray="6 5" fill="none" pointerEvents="none" />
      {pt.x !== 0 && <Label x={(O + gx(pt.x)) / 2} y={pt.y > 0 ? O + 24 : O - 12} anchor="middle" color="var(--accent2)">{across(pt.x)}</Label>}
      {pt.y !== 0 && <Label x={gx(pt.x) + (pt.x >= 0 ? 10 : -10)} y={(O + gy(pt.y)) / 2 + 5} anchor={pt.x >= 0 ? 'start' : 'end'} color="var(--accent2)">{upDown(pt.y)}</Label>}
      <g className="ia-handle" role="slider" tabIndex={0} aria-label={es ? 'Punto: flechas para moverlo' : 'Point: arrow keys move it'} aria-valuenow={pt.x} aria-valuemin={-B} aria-valuemax={B}
        aria-valuetext={name} onKeyDown={onKey} {...onPlane}>
        <circle className="ia-ring" cx={gx(pt.x)} cy={gy(pt.y)} r="16" />
        <circle cx={gx(pt.x)} cy={gy(pt.y)} r="24" fill="transparent" />
        <circle cx={gx(pt.x)} cy={gy(pt.y)} r="9" fill="var(--accent)" stroke="var(--card)" strokeWidth="2.5" />
      </g>
      <Label x={gx(pt.x) + (pt.x > 3 ? -14 : 14)} y={gy(pt.y) - 14} anchor={pt.x > 3 ? 'end' : 'start'} color="var(--accent)">{name}</Label>
    </Plane>
    <p className="ia-help muted small">{es ? 'Arrastra el punto, haz clic en cualquier punto de la cuadrícula o selecciónalo y usa las flechas.' : 'Drag the point, click any grid point, or select the point and use the arrow keys.'}</p>
    <p className="ia-sentence">{es
      ? <>Estás en <strong>{name}</strong>: {across(pt.x)} sobre el eje x, luego {upDown(pt.y)} sobre el eje y. Objetivo: <strong>({fmt(tx)}, {fmt(ty)})</strong>.</>
      : <>You are at <strong>{name}</strong>: {across(pt.x)} along x, then {upDown(pt.y)} along y. Target: <strong>({fmt(tx)}, {fmt(ty)})</strong>.</>}</p>
    <div className="ia-actions"><button className="btn primary" onClick={check}>{t(lang, 'check')}</button></div>
    <Feedback fb={fb} />
  </div>
}

function LineMode({ cfg, lang, finish, onState }: EngineProps) {
  const p = cfg.params
  const es = lang === 'es'
  const tm = num(p.targetM, num(p.target, 2)), tb = num(p.targetB, 0)
  const fixed = typeof p.fixedM === 'number' ? { m: p.fixedM, b: num(p.fixedB) } : null
  const [m, setM] = useState(num(p.m, 1))
  const [b, setB] = useState(num(p.b, 0))
  const [fb, setFb] = useState<Fb>(null)
  useReport({ line: `y = ${linear(m, b)}`, m, b, target: `y = ${linear(tm, tb)}` }, onState)
  const setSlope = (v: number) => { setFb(null); setM(clamp(v, -M, M)) }
  const setIntercept = (v: number) => { setFb(null); setB(clamp(v, -B, B)) }
  const keys = (cur: number, lo: number, hi: number, set: (v: number) => void) => (e: KeyboardEvent) => {
    const n = keyStep(e.key, cur, lo, hi)
    if (n !== null) { e.preventDefault(); set(n) }
  }
  const cross = fixed && crossing(m, b, fixed.m, fixed.b)
  const r2 = (v: number) => fmt(Math.round(v * 100) / 100)
  const eq = `y = ${linear(m, b)}`
  const tip = b + m // the slope handle sits on the line at x = 1

  const check = () => {
    if (m === tm && b === tb) {
      setFb({ tone: 'good', text: es ? `Tu recta coincide con el objetivo: y = ${linear(tm, tb)}.` : `Your line matches the target: y = ${linear(tm, tb)}.` })
      finish()
    } else if (b === tb) setFb({ tone: 'bad', text: es ? `El intercepto es correcto (b = ${fmt(b)}). Ahora la pendiente: compara cuánto sube cada recta.` : `The intercept is right (b = ${fmt(b)}). Now the slope: compare how steeply the two lines climb.` })
    else if (m === tm) setFb({ tone: 'bad', text: es ? 'Misma inclinación: las rectas son paralelas. Mueve el punto de inicio b sobre el eje y.' : 'Same steepness: the lines are parallel. Move the start point b on the y-axis.' })
    else setFb({ tone: 'bad', text: es ? 'Ajusta b primero: ¿dónde cruza la recta punteada el eje y?' : 'Set b first: where does the dashed line cross the y-axis?' })
  }

  const climb = m === 0
    ? (es ? 'la recta se queda plana' : 'the line stays flat')
    : es ? `por cada 1 paso a la derecha, ${m > 0 ? 'sube' : 'baja'} ${Math.abs(m)}` : `for every 1 step right, go ${m > 0 ? 'up' : 'down'} ${Math.abs(m)}`

  return <div>
    <Plane interactive label={es ? `Plano coordenado: tu recta ${eq}` : `Coordinate plane: your line ${eq}`} lines={<>
      {fixed && <Line m={fixed.m} b={fixed.b} color="var(--ink)" width={2.5} />}
      <Line m={tm} b={tb} color="var(--accent2)" dashed width={2.5} />
      <Line m={m} b={b} width={3.5} />
      <path d={`M${gx(0)} ${gy(b)} H${gx(1)} V${gy(tip)}`} stroke="var(--accent2)" strokeWidth="3" fill="none" />
    </>}>
      {Math.abs(tip) <= R && <RiseRunLabels m={m} b={b} es={es} />}
      <LineLabel m={m} b={b} color="var(--accent)" text={eq} />
      {fixed && <LineLabel m={fixed.m} b={fixed.b} color="var(--ink)" text={`y = ${linear(fixed.m, fixed.b)}`} at={-3} />}
      {cross && Math.abs(cross.x) <= R && Math.abs(cross.y) <= R && <circle cx={gx(cross.x)} cy={gy(cross.y)} r="6" fill="var(--ink)" stroke="var(--card)" strokeWidth="2" />}
      <g className="ia-handle" role="slider" tabIndex={0} aria-label={es ? 'Intercepto en y, b' : 'y-intercept b'} aria-orientation="vertical"
        aria-valuemin={-B} aria-valuemax={B} aria-valuenow={b} aria-valuetext={`b = ${fmt(b)}`} onKeyDown={keys(b, -B, B, setIntercept)}
        {...drag(q => setIntercept(Math.round((O - q.y) / U)))}>
        <circle className="ia-ring" cx={O} cy={gy(b)} r="15" />
        <circle cx={O} cy={gy(b)} r="22" fill="transparent" />
        <circle cx={O} cy={gy(b)} r="9" fill="var(--accent)" stroke="var(--card)" strokeWidth="2.5" />
      </g>
      {Math.abs(tip) <= R && <g className="ia-handle" role="slider" tabIndex={0} aria-label={es ? 'Pendiente m' : 'Slope m'} aria-orientation="vertical"
        aria-valuemin={-M} aria-valuemax={M} aria-valuenow={m} aria-valuetext={`m = ${fmt(m)}`} onKeyDown={keys(m, -M, M, setSlope)}
        {...drag(q => setSlope(Math.round((O - q.y) / U) - b))}>
        <circle className="ia-ring" cx={gx(1)} cy={gy(tip)} r="15" />
        <circle cx={gx(1)} cy={gy(tip)} r="22" fill="transparent" />
        <rect x={gx(1) - 8} y={gy(tip) - 8} width="16" height="16" rx="3" fill="var(--accent2)" stroke="var(--card)" strokeWidth="2" />
      </g>}
    </Plane>
    <ul className="ia-legend">
      <li><span className="ia-swatch" /> {es ? 'Tu recta' : 'Your line'}: <MathText text={eq} /></li>
      <li><span className="ia-swatch dashed" /> {es ? 'Recta objetivo' : 'Target line'}</li>
      {fixed && <li><span className="ia-swatch ink" /> {es ? 'Primera recta' : 'First line'}: <MathText text={`y = ${linear(fixed.m, fixed.b)}`} /></li>}
      <li><span className="ia-swatch tri" /> {es ? 'Triángulo subida/avance' : 'Rise/run triangle'}</li>
    </ul>
    <p className="ia-help muted small">{es ? 'Arrastra el punto verde (b) por el eje y y el cuadrado ámbar (pendiente), o usa los controles de abajo.' : 'Drag the green dot (b) along the y-axis and the amber square (slope), or use the sliders below.'}</p>
    <div className="ia-ranges">
      <label>{es ? 'Intercepto en y' : 'y-intercept'} <strong>b = {fmt(b)}</strong>
        <span className="muted small">{es ? 'dónde la recta cruza el eje y (x = 0)' : 'where the line crosses the y-axis (x = 0)'}</span>
        <input type="range" min={-B} max={B} step={1} value={b} onChange={e => setIntercept(+e.target.value)} /></label>
      <label>{es ? 'Pendiente' : 'Slope'} <strong>m = {fmt(m)}</strong>
        <span className="muted small">{es ? 'cuánto sube y por cada 1 que avanza x' : 'how much y climbs for each 1 that x advances'}</span>
        <input type="range" min={-M} max={M} step={1} value={m} onChange={e => setSlope(+e.target.value)} /></label>
    </div>
    <table className="table ia-table"><caption className="muted small">{es ? 'Cada columna es un punto de tu recta' : 'Each column is a point on your line'}</caption>
      <tbody>
        <tr><th scope="row">x</th>{[-1, 0, 1, 2].map(v => <td key={v}>{fmt(v)}</td>)}</tr>
        <tr><th scope="row">y</th>{[-1, 0, 1, 2].map(v => <td key={v}>{fmt(m * v + b)}</td>)}</tr>
      </tbody>
    </table>
    <p className="ia-sentence"><MathText text={eq} />{es ? `: empieza en (0, ${fmt(b)}) sobre el eje y; luego ${climb}.` : `: start at (0, ${fmt(b)}) on the y-axis, then ${climb}.`}
      {fixed && (m === fixed.m && b === fixed.b
        ? (es ? ' Tu recta está encima de la primera: comparten todos sus puntos.' : ' Your line lies on top of the first one: they share every point.')
        : cross
        ? (es ? ` Tu recta cruza y = ${linear(fixed.m, fixed.b)} en (${r2(cross.x)}, ${r2(cross.y)}).` : ` Your line crosses y = ${linear(fixed.m, fixed.b)} at (${r2(cross.x)}, ${r2(cross.y)}).`)
        : (es ? ' Tu recta es paralela a la primera: nunca se cruzan.' : ' Your line is parallel to the first one: they never cross.'))}</p>
    <div className="ia-actions"><button className="btn primary" onClick={check}>{t(lang, 'check')}</button></div>
    <Feedback fb={fb} />
  </div>
}
