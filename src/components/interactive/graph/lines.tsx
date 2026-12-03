import { useState } from 'react'
import { L, type Fn, type Lang } from '../../../types'
import Maths from '../../ops/Maths'
import { describe, fnAt, fnText, num } from '../../scene/logic'
import { crossAt, fnSub, frame, pointSlope, sameFn, standardForm, type GraphCfg, type XY } from '../../scene/planeLogic'
import { CheckBtn, Dot, Handle, Lab, Pad, Read, Stairs, Stepper, type PlaneS } from './kit'
import { arrow, useGesture, useMoves } from './moves'

type Props<M> = { c: Extract<GraphCfg, { mode: M }>; lang: Lang; finish: () => void; onState: (s: unknown) => void }
const lineFn = (m: number, b: number): Fn => ({ type: 'line', m, b })
/** A config's line as slope and intercept (configs for these modes always hold lines). */
const asLine = (f: Fn) => (f.type === 'line' ? f : { type: 'line' as const, m: 0, b: 0 })
const pt = ([x, y]: XY) => `(${num(x)}, ${num(y)})`
const inside = (f: ReturnType<typeof frame>, [x, y]: XY) => x >= f.x0 && x <= f.x1 && y >= f.y0 && y <= f.y1
const across = (x: number, es: boolean) => x === 0 ? (es ? 'sin moverte en horizontal' : 'no move along x') : x > 0 ? (es ? `${num(x)} a la derecha` : `right ${num(x)}`) : (es ? `${num(-x)} a la izquierda` : `left ${num(-x)}`)
const upDown = (y: number, es: boolean) => y === 0 ? (es ? 'sin moverte en vertical' : 'no move along y') : y > 0 ? (es ? `${num(y)} hacia arriba` : `up ${num(y)}`) : (es ? `${num(-y)} hacia abajo` : `down ${num(-y)}`)
const both = (f: (es: boolean) => string) => L(f(false), f(true))

/* ---------- point: walk along x, then up y ---------- */

export function PointLab({ c, lang, finish, onState }: Props<'point'>) {
  const es = lang === 'es'
  const m = useMoves<XY>([0, 0], (a, b) => a[0] === b[0] && a[1] === b[1], lang, finish)
  const gesture = useGesture()
  const fr = frame(c.win.x, c.win.y)
  const [px, py] = m.cur, name = pt(m.cur), target = pt([c.x, c.y])

  const go = (ctl: string, p: XY) => {
    if (!inside(fr, p)) return m.refuse(es ? 'Ese es el borde de la cuadrícula.' : "That's the edge of the grid.")
    m.move(ctl, p, before => ({
      op: 'graph', math: pt(p),
      do: ctl === 'x' ? both(e => e ? `Camina ${across(p[0] - before[0], e)} sobre x` : `Walk ${across(p[0] - before[0], e)} along x`)
        : ctl === 'y' ? both(e => e ? `Ve ${upDown(p[1] - before[1], e)} sobre y` : `Go ${upDown(p[1] - before[1], e)} along y`)
        : both(e => e ? `Marca ${pt(p)}: ${across(p[0], e)}, luego ${upDown(p[1], e)}` : `Plot ${pt(p)}: ${across(p[0], e)}, then ${upDown(p[1], e)}`),
    }))
  }
  const check = () => {
    if (px === c.x && py === c.y) m.done(`x = ${num(c.x)}, y = ${num(c.y)}`, es
      ? `Correcto: ${target} está ${across(c.x, es)} y ${upDown(c.y, es)} desde el origen.`
      : `Correct: ${target} is ${across(c.x, es)} and ${upDown(c.y, es)} from the origin.`)
    else if (px === c.y && py === c.x) m.refuse(es ? 'Casi: los intercambiaste. En (x, y), x va primero (horizontal) y y después (vertical).' : 'Close: you swapped them. In (x, y), x comes first (along), then y (up).')
    else m.refuse(es ? `Todavía no: ${name} está ${across(px, es)} y ${upDown(py, es)}. El objetivo es ${target}.` : `Not yet: ${name} is ${across(px, es)} and ${upDown(py, es)}. The target is ${target}.`)
  }

  const scene: PlaneS = { kind: 'plane', x: c.win.x, y: c.win.y, walk: px || py ? { x: px, y: py } : undefined }
  return <Lab m={m} lang={lang} start="(0, 0)" scene={scene} onState={onState} report={{ point: name, target }}
    alt={`${describe(scene, lang)} ${es ? `Tu punto está en ${name}.` : `Your point is at ${name}.`}`}
    overlay={f => <>
      {!m.over && <Pad f={f} ptr={gesture((q, id) => go(id, [Math.round(f.ix(q.x)), Math.round(f.iy(q.y))]))} />}
      <Handle at={[f.sx(px), f.sy(py)]} fill="var(--accent)" name={es ? 'Punto: las flechas lo mueven' : 'Point: arrow keys move it'} text={name} now={px}
        ptr={gesture((q, id) => go(id, [Math.round(f.ix(q.x)), Math.round(f.iy(q.y))]))}
        keys={m.over ? undefined : e => { const d = arrow(e); if (d) go(d[0] ? 'x' : 'y', [px + d[0], py + d[1]]) }} />
      {/* After a walk up or down, the label goes beyond the walk's end, clear of its "down 2" label. */}
      {py === 0
        ? <text className="scn-label" x={f.sx(px) + (f.sx(px) > 300 ? -14 : 14)} y={f.sy(py) - 14} textAnchor={f.sx(px) > 300 ? 'end' : 'start'} fill="var(--accent)">{name}</text>
        : <text className="scn-label" x={f.sx(px)} y={py < 0 ? Math.min(f.sy(py) + 28, f.sy(c.win.y[0]) - 4) : Math.max(f.sy(py) - 16, f.sy(c.win.y[1]) + 14)} textAnchor="middle" fill="var(--accent)">{name}</text>}
    </>}
    info={<p className="gl-say">{es
      ? <>Estás en <strong>{name}</strong>: {across(px, es)} sobre el eje x, luego {upDown(py, es)} sobre el eje y. Objetivo: <strong>{target}</strong>.</>
      : <>You are at <strong>{name}</strong>: {across(px, es)} along x, then {upDown(py, es)} along y. Target: <strong>{target}</strong>.</>}</p>}
    tools={<p className="ops-how">{es ? 'Haz clic en un punto de la cuadrícula, arrastra el punto o selecciónalo y usa las flechas: primero sobre x, luego sobre y.' : 'Click a grid point, drag the dot, or select it and use the arrow keys: first along x, then up or down y.'}</p>}
    actions={<CheckBtn onClick={check}>{es ? 'Comprobar' : 'Check'}</CheckBtn>} />
}

/* ---------- line and system: the slope as a staircase ---------- */

interface LS { m: number; b: number; at: XY | null }
const M = 5 // the slope stays within ±M

export function LineLab({ c, lang, finish, onState }: Props<'line' | 'system'>) {
  const es = lang === 'es'
  const sys = c.mode === 'system' ? c : null, anchor = c.mode === 'line' && c.handles === 'anchor'
  const s0 = asLine(c.start)
  const first: LS = { m: s0.m, b: s0.b, at: anchor ? (c.mode === 'line' && c.anchor) || [0, s0.b] : null }
  const m = useMoves<LS>(first, (p, q) => p.m === q.m && p.b === q.b && String(p.at) === String(q.at), lang, finish)
  const gesture = useGesture()
  const fr = frame(c.win.x, c.win.y)
  const s = m.cur, f = lineFn(s.m, s.b)
  const text = (q: LS) => (anchor ? pointSlope(q.m, q.at!) : fnText(lineFn(q.m, q.b)))
  const P: XY = s.at ?? [0, s.b]

  const climb = (v: number, e: boolean) => v === 0 ? (e ? 'plana: no sube ni baja' : 'flat: no rise') : e ? `${v > 0 ? 'sube' : 'baja'} ${num(Math.abs(v))} por cada 1 a la derecha` : `${v > 0 ? 'up' : 'down'} ${num(Math.abs(v))} for every 1 right`
  const commit = (ctl: string, q: LS, word: (e: boolean) => string) => m.move(ctl, q, () => ({ op: 'graph', do: both(word), math: text(q) }))
  const setM = (v: number) => {
    if (Math.abs(v) > M) return m.refuse(es ? `Aquí la pendiente se queda entre −${M} y ${M}.` : `Here the slope stays between −${M} and ${M}.`)
    commit('m', { ...s, m: v, b: s.at ? s.at[1] - v * s.at[0] : s.b }, e => e ? `Pon la pendiente en ${num(v)}: ${climb(v, e)}` : `Set the slope to ${num(v)}: ${climb(v, e)}`)
  }
  const setB = (v: number) => {
    if (v < fr.y0 || v > fr.y1) return m.refuse(es ? 'Ese es el borde de la cuadrícula.' : "That's the edge of the grid.")
    commit('b', { ...s, b: v }, e => e ? `Mueve b a ${num(v)}: la recta corta el eje y en (0, ${num(v)})` : `Move b to ${num(v)}: the line crosses the y-axis at (0, ${num(v)})`)
  }
  const setAt = (p: XY) => {
    if (!inside(fr, p)) return m.refuse(es ? 'Ese es el borde de la cuadrícula.' : "That's the edge of the grid.")
    commit('at', { ...s, at: p, b: p[1] - s.m * p[0] }, e => e ? `Mueve el ancla a ${pt(p)}` : `Move the anchor to ${pt(p)}`)
  }

  // The staircase: up to 3 steps (1 without `stairs`) from P, forward when they fit, else climbing up to P.
  const count = c.mode === 'line' && c.stairs ? 3 : 1
  let stairs: PlaneS['stairs'], dir = 1
  for (let k = count; k >= 1 && !stairs; k--) {
    if (inside(fr, [P[0] + k, P[1] + k * s.m])) stairs = { x: P[0], y: P[1], run: 1, rise: s.m, count: k }
    else if (inside(fr, [P[0] - k, P[1] - k * s.m])) { stairs = { x: P[0] - k, y: P[1] - k * s.m, run: 1, rise: s.m, count: k }; dir = -1 }
  }
  const Q: XY = [P[0] + dir, P[1] + dir * s.m] // the slope grip: the end of the step next to P

  const goal = sys && crossAt(sys.fixed, sys.target)
  const cross = sys && crossAt(f, sys.fixed)
  const scene: PlaneS = {
    kind: 'plane', x: c.win.x, y: c.win.y, stairs,
    fns: [sys ? { f: sys.fixed, tone: 'ink', label: fnText(sys.fixed) } : { f: c.target, tone: 'muted', dashed: true }, { f, tone: 'accent' }],
    points: [...(goal ? [{ x: goal[0], y: goal[1], hollow: true, tone: 'ink' as const }] : []),
      ...(cross && inside(fr, cross) && String(cross) !== String(goal) ? [{ x: cross[0], y: cross[1], tone: 'ink' as const }] : [])],
  }

  const check = () => {
    const t = asLine(c.target)
    if (sys) {
      const ok = sameFn(f, sys.target) || (goal && cross && cross[0] === goal[0] && cross[1] === goal[1])
      if (ok) return m.done(`${num(goal![1])} = ${fnSub(sys.fixed, goal![0])}, ${num(goal![1])} = ${fnSub(f, goal![0])}`, es
        ? `Las dos ecuaciones se cumplen en ${pt(goal!)}: ese punto es la solución del sistema.` : `Both equations hold at ${pt(goal!)}: that point solves the system.`)
      if (sameFn(f, sys.fixed)) return m.refuse(es ? 'Tu recta está encima de la primera: comparten todos sus puntos, así que no hay un único cruce.' : 'Your line lies on top of the first one: they share every point, so there is no single crossing.')
      if (!cross) return m.refuse(es ? 'Tu recta es paralela a la primera: nunca se cruzan. Cambia la pendiente.' : 'Your line is parallel to the first one: they never cross. Change the slope.')
      return m.refuse(es ? `Tus rectas se cruzan en ${pt(cross)}, no en ${pt(goal!)}.` : `Your lines cross at ${pt(cross)}, not at ${pt(goal!)}.`)
    }
    if (sameFn(f, t)) {
      const x = s.at ? s.at[0] : 1
      return m.done(`${fnSub(t, x)} = ${num(fnAt(t, x))}`, es ? `Tu recta coincide con la recta objetivo: ${fnText(t)}.` : `Your line matches the target: ${fnText(t)}.`)
    }
    if (anchor) {
      const onIt = Math.abs(fnAt(t, P[0]) - P[1]) < 1e-9
      return m.refuse(onIt ? (es ? 'El ancla está sobre la recta objetivo. Ahora la pendiente: compara cuánto sube cada recta por cada 1 a la derecha.' : 'The anchor is on the target line. Now the slope: compare how much each line climbs for every 1 right.')
        : s.m === t.m ? (es ? 'Pendiente correcta, pero tu recta es paralela a la recta objetivo: lleva el ancla a un punto de la recta discontinua.' : 'Right slope, but your line runs parallel to the target: move the anchor onto the dashed line.')
        : (es ? 'Lleva primero el ancla a un punto de la recta discontinua.' : 'First move the anchor onto a point of the dashed line.'))
    }
    m.refuse(s.b === t.b ? (es ? `El intercepto es correcto (b = ${num(s.b)}). Ahora la pendiente: compara cuánto sube cada recta.` : `The intercept is right (b = ${num(s.b)}). Now the slope: compare how steeply the two lines climb.`)
      : s.m === t.m ? (es ? 'Misma inclinación: las rectas son paralelas. Mueve b, donde la recta corta el eje y.' : 'Same steepness: the lines are parallel. Move b, where the line crosses the y-axis.')
      : (es ? 'Ajusta b primero: ¿dónde corta la recta discontinua el eje y?' : 'Set b first: where does the dashed line cross the y-axis?'))
  }

  const slopeRead = <Read glyph={<Stairs />}>{es ? 'Pendiente' : 'Slope'} <Maths text={`m = ${num(s.m)}`} />: {climb(s.m, es)}</Read>
  return <Lab m={m} lang={lang} start={text(first)} scene={scene} onState={onState}
    report={{ line: fnText(f), target: fnText(sys ? sys.target : c.target), ...(sys ? { fixed: fnText(sys.fixed) } : {}) }}
    alt={`${describe(scene, lang)} ${es ? 'Tu recta' : 'Your line'}: ${fnText(f)}.`}
    overlay={g => <>
      {Q && inside(fr, Q) && <Handle at={[g.sx(Q[0]), g.sy(Q[1])]} shape="square" name="m" text={`m = ${num(s.m)}`} now={s.m}
        ptr={gesture(q => setM(Math.round((g.iy(q.y) - P[1]) * dir)))} />}
      {anchor
        ? <Handle at={[g.sx(P[0]), g.sy(P[1])]} name={es ? 'Punto ancla: las flechas lo mueven' : 'Anchor point: arrow keys move it'} text={pt(P)} now={P[0]}
          ptr={gesture(q => setAt([Math.round(g.ix(q.x)), Math.round(g.iy(q.y))]))}
          keys={m.over ? undefined : e => { const d = arrow(e); if (d) setAt([P[0] + d[0], P[1] + d[1]]) }} />
        : <Handle at={[g.sx(0), g.sy(s.b)]} name="b" text={`b = ${num(s.b)}`} now={s.b} ptr={gesture(q => setB(Math.round(g.iy(q.y))))} />}
    </>}
    info={<div className="gl-info">
      <p className="gl-eq"><Maths text={fnText(f)} /></p>
      <ul className="gl-reads">
        {slopeRead}
        {anchor
          ? <Read glyph={<Dot />}>{es ? 'Ancla' : 'Anchor'} <Maths text={pt(P)} /></Read>
          : <Read glyph={<Dot />}>{es ? 'Intercepto' : 'y-intercept'} <Maths text={`b = ${num(s.b)}`} />: {es ? 'corta el eje y en' : 'crosses the y-axis at'} <Maths text={`(0, ${num(s.b)})`} /></Read>}
        {anchor && <>
          <Read>{es ? 'Punto-pendiente' : 'Point-slope'}: <Maths text={pointSlope(s.m, P)} /></Read>
          <Read>{es ? 'Pendiente-intercepto' : 'Slope-intercept'}: <Maths text={fnText(f)} /></Read>
          <Read>{es ? 'Estándar' : 'Standard'}: <Maths text={standardForm(s.m, s.b)} /></Read>
        </>}
        {sys && <Read>{sameFn(f, sys.fixed) ? (es ? 'Tu recta está encima de la primera.' : 'Your line lies on top of the first one.')
          : cross ? <>{es ? 'Las rectas se cruzan en' : 'The lines cross at'} <Maths text={pt(cross)} /></>
          : (es ? 'Las rectas son paralelas: no se cruzan.' : 'The lines are parallel: they never cross.')}</Read>}
      </ul>
    </div>}
    tools={<div className="gl-tools">
      {!anchor && <Stepper lang={lang} name="b" value={num(s.b)} label={<><Dot /> {es ? 'Intercepto' : 'y-intercept'}</>} onStep={d => setB(s.b + d)} />}
      <Stepper lang={lang} name="m" value={num(s.m)} label={<><Stairs /> {es ? 'Pendiente' : 'Slope'}</>} onStep={d => setM(s.m + d)} />
      <p className="ops-how">{anchor
        ? (es ? 'Arrastra el ancla (o selecciónala y usa las flechas) y ajusta la pendiente.' : 'Drag the anchor (or select it and use the arrow keys), then set the slope.')
        : (es ? 'Arrastra el punto b y el cuadrado de la pendiente, o usa los botones.' : 'Drag the b dot and the slope square, or use the buttons.')}</p>
    </div>}
    actions={<CheckBtn onClick={check}>{es ? 'Comprobar' : 'Check'}</CheckBtn>} />
}

/* ---------- tracer: up to the graph, across to the axis, into the table ---------- */

export function TracerLab({ c, lang, finish, onState }: Props<'tracer'>) {
  const es = lang === 'es'
  const m = useMoves<number[]>([], (a, b) => a.join() === b.join(), lang, finish)
  const gesture = useGesture()
  const fr = frame(c.win.x, c.win.y)
  const step = c.xs.every(Number.isInteger) ? 1 : 0.5
  const [x, setX] = useState(inside(fr, [c.xs[0] - step, 0]) ? c.xs[0] - step : c.xs[0])
  const y = fnAt(c.f, x), done = m.cur
  const list = c.xs.map(num).join(', ')
  const slide = (v: number) => { const r = Math.round(v / step) * step; if (r >= fr.x0 && r <= fr.x1) setX(r) }
  const read = () => {
    if (!c.xs.includes(x)) return m.refuse(es ? `x = ${num(x)} no es una de las entradas de la tabla: ${list}.` : `x = ${num(x)} isn't one of the table's inputs: ${list}.`)
    if (done.includes(x)) return m.refuse(es ? `x = ${num(x)} ya está en la tabla.` : `x = ${num(x)} is already in the table.`)
    const next = [...done, x]
    m.move(null, next, () => ({
      op: 'graph', math: next.map(v => pt([v, fnAt(c.f, v)])).join(' → '),
      do: both(e => e ? `Sigue x = ${num(x)}: sube a la gráfica y cruza hasta y = ${num(y)}` : `Trace x = ${num(x)}: up to the graph, across to y = ${num(y)}`),
    }))
    if (next.length === c.xs.length) m.done(`${fnSub(c.f, x)} = ${num(y)}`, es ? 'La tabla está completa: cada fila es un punto de la gráfica.' : 'The table is full: every row is a point on the graph.')
  }
  const scene: PlaneS = { kind: 'plane', x: c.win.x, y: c.win.y, fns: [{ f: c.f, tone: 'accent', label: fnText(c.f) }], trace: { f: c.f, x },
    points: done.map(v => ({ x: v, y: fnAt(c.f, v), tone: 'accent2' as const })) }
  return <Lab m={m} lang={lang} start={fnText(c.f)} scene={scene} onState={onState} report={{ f: fnText(c.f), traced: done, at: x }}
    alt={describe(scene, lang)}
    overlay={g => <Handle at={[g.sx(x), g.sy(Math.max(fr.y0, Math.min(fr.y1, y)))]} shape="ring" name={es ? 'Trazador: las flechas lo mueven por x' : 'Tracer: arrow keys move it along x'}
      text={`x = ${num(x)}, y = ${num(y)}`} now={x} ptr={gesture(q => slide(g.ix(q.x)))}
      keys={m.over ? undefined : e => { const d = arrow(e); if (d?.[0]) slide(x + d[0] * step); else if (e.key === 'Enter') read() }} />}
    info={<table className="table ia-table gl-table"><caption className="muted small">{es ? 'Cada fila es un punto de la gráfica' : 'Each row is a point on the graph'}</caption>
      <thead><tr><th scope="col">x</th><th scope="col">y</th></tr></thead>
      <tbody>{c.xs.map(v => <tr key={v} className={v === x ? 'gl-on' : ''}><td>{num(v)}</td><td>{done.includes(v) ? num(fnAt(c.f, v)) : '?'}</td></tr>)}</tbody>
    </table>}
    tools={<p className="ops-how">{es ? 'Mueve el trazador por x (arrástralo o usa las flechas) y lee el valor.' : 'Move the tracer along x (drag it or use the arrow keys), then read the value.'}</p>}
    actions={<CheckBtn onClick={read}>{es ? `Leer y en x = ${num(x)}` : `Read y at x = ${num(x)}`}</CheckBtn>} />
}
