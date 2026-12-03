import { useMemo } from 'react'
import { L, type Fn, type Lang, type Tone } from '../../../types'
import Maths from '../../ops/Maths'
import { describe, fnAt, fnText, num } from '../../scene/logic'
import { bestOnGrid, disc, FAMILY, famKeys, fitStep, fnSub, frame, nudge, rms, sameFn, setParam, split, stepOf, toQuad, vertexOf, zerosOf, type Family, type GraphCfg, type XY } from '../../scene/planeLogic'
import { CheckBtn, Dot, Handle, Lab, Read, Stepper, type PlaneS } from './kit'
import { useGesture, useMoves, type Moves } from './moves'

type Props<M> = { c: Extract<GraphCfg, { mode: M }>; lang: Lang; finish: () => void; onState: (s: unknown) => void }
type Win = GraphCfg['win']
const pt = ([x, y]: XY) => `(${num(x)}, ${num(y)})`
const get = (f: Fn, k: string) => (f as unknown as Record<string, number>)[k]
const same = (a: Fn | null, b: Fn | null) => JSON.stringify(a) === JSON.stringify(b)
const snap = (v: number, s: number) => Math.round(v / s) * s

/** How far each parameter may go: positions stay in the window, shapes within ±5. */
function lim(f: Fn, k: string, win: Win): XY {
  if (k === 'a') return f.type === 'exp' ? [-10, 10] : [-5, 5]
  if (k === 'm') return [-5, 5]
  if (k === 'b') return f.type === 'exp' ? [0.1, 4] : f.type === 'quad' ? [-10, 10] : win.y
  return ['h', 'p', 'q'].includes(k) ? win.x : win.y
}

/** What each parameter does, in words. */
function words(f: Fn, k: string, es: boolean): string {
  const w: Record<string, [string, string]> = f.type === 'line' ? { m: ['slope', 'pendiente'], b: ['y-intercept', 'intercepto'] }
    : f.type === 'exp' ? { a: ['value at x = 0', 'valor en x = 0'], b: ['multiplies each step', 'multiplica en cada paso'] }
    : { a: ['width and direction', 'anchura y sentido'], b: ['moves the axis', 'mueve el eje'], c: ['y-intercept', 'corte con el eje y'], h: ['left and right', 'izquierda y derecha'], k: ['up and down', 'arriba y abajo'], p: ['a zero', 'un cero'], q: ['a zero', 'un cero'] }
  return (w[k] ?? [k, k])[es ? 1 : 0]
}

/** Steppers for the parameters a learner controls, each press a move in the ladder. */
function paramTools<S>(m: Moves<S>, f: Fn, wrap: (f: Fn) => S, win: Win, es: boolean, steps: (f: Fn, k: string) => number = stepOf) {
  const set = (k: string, d: 1 | -1) => {
    const [lo, hi] = lim(f, k, win), r = nudge(f, k, d, lo, hi, steps(f, k))
    if ('refuse' in r) return m.refuse(r.refuse === 'base'
      ? (es ? 'b tiene que seguir por encima de 0: con una base negativa los valores cambiarían de signo en cada paso.' : 'b has to stay above 0: a negative base would flip the sign at every step.')
      : (es ? `Aquí ${k} se queda entre ${num(lo)} y ${num(hi)}.` : `Here ${k} stays between ${num(lo)} and ${num(hi)}.`))
    const v = get(r.f, k)
    m.move(k, wrap(r.f), () => ({ op: 'graph', math: fnText(r.f), do: L(`Set ${k} = ${num(v)}`, `Pon ${k} = ${num(v)}`) }), r.skipped ? {
      tone: 'info', text: f.type === 'exp' ? (es ? 'a se salta el 0: con a = 0 todos los valores serían 0.' : 'a skips 0: with a = 0 every value would be 0.')
        : f.type === 'line' ? '' : (es ? 'a se salta el 0: con a = 0 no queda término x², y la gráfica sería una recta.' : 'a skips 0: with a = 0 there is no x² term, so the graph would be a line.'),
    } : null)
  }
  /** A drag handle sets parameters directly (snapped), as one move per control. */
  const put = (ctl: string, vals: Record<string, number>, word: (e: boolean) => string) => {
    let g: Fn | null = f
    for (const [k, v] of Object.entries(vals)) {
      const [lo, hi] = lim(f, k, win)
      g = g && v >= lo && v <= hi ? setParam(g, k, v) : null
    }
    if (g) m.move(ctl, wrap(g), () => ({ op: 'graph', math: fnText(g), do: L(word(false), word(true)) }))
  }
  const steppers = (keys: string[], disabled = false) => <div className="gl-tools">
    {keys.map(k => <Stepper key={k} lang={es ? 'es' : 'en'} name={k} value={num(get(f, k))} disabled={disabled}
      label={<span className="muted">{words(f, k, es)}</span>} onStep={d => set(k, d)} />)}
  </div>
  return { set, put, steppers }
}

/** The features of a curve, read live: direction, vertex, axis, intercepts, zeros; growth for an exponential. */
function Features({ f, es }: { f: Fn; es: boolean }) {
  const v = vertexOf(f), z = zerosOf(f), y0 = fnAt(f, 0)
  if (f.type === 'exp') return <ul className="gl-reads">
    <Read glyph={<Dot />}>{es ? 'En x = 0' : 'At x = 0'}: <Maths text={`y = ${num(f.a)}`} /></Read>
    <Read>{es ? 'Cada paso a la derecha' : 'Each step right'}: <Maths text={`× ${num(f.b)}`} /> ({f.b > 1 ? (es ? 'crece' : 'growth') : f.b < 1 ? (es ? 'decrece' : 'decay') : (es ? 'constante' : 'flat')})</Read>
  </ul>
  if (f.type === 'line') return <ul className="gl-reads"><Read>{es ? 'Pendiente' : 'Slope'} <Maths text={`m = ${num(f.m)}`} />, {es ? 'intercepto' : 'y-intercept'} <Maths text={`b = ${num(f.b)}`} /></Read></ul>
  const a = f.a
  return <ul className="gl-reads">
    <Read>{a > 0 ? (es ? 'Abre hacia arriba' : 'Opens up') : (es ? 'Abre hacia abajo' : 'Opens down')} <Maths text={`(a = ${num(a)})`} /></Read>
    {v && <Read glyph={<Dot />}>{es ? 'Vértice' : 'Vertex'} <Maths text={pt(v)} />; {es ? 'eje' : 'axis'} <Maths text={`x = ${num(v[0])}`} /></Read>}
    <Read>{es ? 'Corte con el eje y' : 'y-intercept'} <Maths text={`(0, ${num(y0)})`} /></Read>
    <Read>{es ? 'Ceros' : 'Zeros'}: {z.length ? <Maths text={z.map(x => `x ${Math.abs(+num(x).replace('−', '-') - x) > 1e-9 ? '≈' : '='} ${num(x)}`).join(', ')} /> : (es ? 'ninguno: no corta el eje x' : 'none: it misses the x-axis')}</Read>
  </ul>
}

/* ---------- curve: family handles, a ghost parent and shift arrows ---------- */

export function CurveLab({ c, lang, finish, onState }: Props<'curve'>) {
  const es = lang === 'es'
  const m = useMoves<Fn>(c.start, same, lang, finish)
  const gesture = useGesture()
  const f = m.cur, P = paramTools(m, f, g => g, c.win, es)
  const has = (k: string) => c.sliders.includes(k)
  const vx = (f.type === 'vertex' || f.type === 'abs') && has('h') && has('k')
  const parent: Fn | null = f.type === 'vertex' ? { type: 'vertex', a: 1, h: 0, k: 0 } : f.type === 'abs' ? { type: 'abs', a: 1, h: 0, k: 0 } : null
  const v = vertexOf(f)
  const scene: PlaneS = {
    kind: 'plane', x: c.win.x, y: c.win.y,
    fns: [...(parent ? [{ f: parent, tone: 'muted' as Tone, ghost: true }] : []), ...(c.points ? [] : [{ f: c.target, tone: 'muted' as Tone, dashed: true }]), { f, tone: 'accent' as Tone }],
    points: [...(c.points ?? []).map(([x, y]) => ({ x, y, tone: 'ink' as Tone })),
      ...(toQuad(f) ? zerosOf(f).map(x => ({ x, y: 0, hollow: true, tone: 'ink' as Tone })) : [])],
  }

  const check = () => {
    const miss = c.points?.find(([x, y]) => Math.abs(fnAt(f, x) - y) > 1e-6)
    const ok = c.points ? !miss : sameFn(f, c.target)
    const t = c.target, tq = toQuad(t)
    if (ok) {
      const x = c.points?.[c.points.length - 1][0] ?? (t.type === 'vertex' || t.type === 'abs' ? t.h : t.type === 'factored' ? t.q : tq ? zerosOf(t)[0] ?? 0 : 1)
      return m.done(`${fnSub(f, x)} = ${num(fnAt(f, x))}`, es ? `Tu curva coincide: ${fnText(f)}.` : `Your curve matches: ${fnText(f)}.`)
    }
    if (miss) return m.refuse(es ? `Tu curva no pasa por ${pt(miss)}: en x = ${num(miss[0])} da ${num(fnAt(f, miss[0]))}.` : `Your curve misses ${pt(miss)}: at x = ${num(miss[0])} it gives ${num(fnAt(f, miss[0]))}.`)
    const tv = vertexOf(t)
    if ((tq || t.type === 'abs') && v && tv) {
      const fa = get(f, 'a'), ta = get(t, 'a')
      if (Math.sign(fa) !== Math.sign(ta)) return m.refuse(ta < 0 ? (es ? 'La tuya abre hacia arriba y la curva objetivo hacia abajo: a tiene que ser negativa.' : 'Yours opens up and the target opens down: a must be negative.') : (es ? 'La tuya abre hacia abajo y la curva objetivo hacia arriba: a tiene que ser positiva.' : 'Yours opens down and the target opens up: a must be positive.'))
      if (v[0] !== tv[0] || v[1] !== tv[1]) return m.refuse(es ? `Tu vértice es ${pt(v)}; el de la curva objetivo es ${pt(tv)}.` : `Your vertex is ${pt(v)}; the target's is ${pt(tv)}.`)
      return m.refuse(Math.abs(fa) < Math.abs(ta) ? (es ? 'Mismo vértice, pero la curva objetivo es más estrecha: aumenta el tamaño de a.' : 'Same vertex, but the target is narrower: make a bigger in size.') : (es ? 'Mismo vértice, pero la curva objetivo es más ancha: reduce el tamaño de a.' : 'Same vertex, but the target is wider: make a smaller in size.'))
    }
    if (f.type === 'exp' && t.type === 'exp') return m.refuse(f.a !== t.a
      ? (es ? `En x = 0 tu curva está en ${num(f.a)} y la curva objetivo en ${num(t.a)}: a es el valor en x = 0.` : `At x = 0 your curve is at ${num(f.a)} and the target at ${num(t.a)}: a is the value at x = 0.`)
      : (es ? 'El inicio es correcto. Ahora b: compara cuánto crece cada curva de un x al siguiente.' : 'Right start. Now b: compare how much each curve grows from one x to the next.'))
    m.refuse(es ? 'Todavía no coincide: compara tu curva con la discontinua.' : 'Not a match yet: compare your curve with the dashed one.')
  }

  return <Lab m={m} lang={lang} start={fnText(c.start)} scene={scene} onState={onState} report={{ curve: fnText(f), target: fnText(c.target), points: c.points }}
    alt={`${describe(scene, lang)} ${es ? 'Tu curva' : 'Your curve'}: ${fnText(f)}.`}
    overlay={g => <>
      {vx && v && (v[0] || v[1]) ? <path className="gl-shift" d={`M${g.sx(0)} ${g.sy(0)}H${g.sx(v[0])}V${g.sy(v[1])}`} markerEnd="url(#gl-tip)" /> : null}
      <defs><marker id="gl-tip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--muted)" /></marker></defs>
      {vx && v && <Handle at={[g.sx(v[0]), g.sy(v[1])]} name={es ? 'vértice' : 'vertex'} text={pt(v)} now={v[0]}
        ptr={gesture(q => P.put('hk', { h: Math.round(g.ix(q.x)), k: Math.round(g.iy(q.y)) }, e => e ? `Mueve el vértice a ${pt([Math.round(g.ix(q.x)), Math.round(g.iy(q.y))])}` : `Move the vertex to ${pt([Math.round(g.ix(q.x)), Math.round(g.iy(q.y))])}`))} />}
      {f.type === 'factored' && (['p', 'q'] as const).filter(has).map(k => <Handle key={k} at={[g.sx(f[k]), g.sy(0)]} shape="square" name={k} text={`${k} = ${num(f[k])}`} now={f[k]}
        ptr={gesture(q => { const x = Math.round(g.ix(q.x)); P.put(k, { [k]: x }, e => e ? `Mueve un cero a x = ${num(x)}` : `Move a zero to x = ${num(x)}`) })} />)}
    </>}
    info={<div className="gl-info"><p className="gl-eq"><Maths text={fnText(f)} /></p><Features f={f} es={es} /></div>}
    tools={<>{P.steppers(c.sliders)}<p className="ops-how">{vx ? (es ? 'Arrastra el vértice o usa los botones.' : 'Drag the vertex, or use the buttons.')
      : f.type === 'factored' ? (es ? 'Arrastra los ceros por el eje x o usa los botones.' : 'Drag the zeros along the x-axis, or use the buttons.')
      : (es ? 'Usa los botones para cambiar cada número.' : 'Use the buttons to change each number.')}</p></>}
    actions={<CheckBtn onClick={check}>{es ? 'Comprobar' : 'Check'}</CheckBtn>} />
}

/* ---------- fit: residual sticks and an error meter ---------- */

const FAM_NAME: Record<Family, [string, string]> = { line: ['Line', 'Recta'], exp: ['Exponential', 'Exponencial'], quad: ['Quadratic', 'Cuadrática'] }

export function FitLab({ c, lang, finish, onState }: Props<'fit'>) {
  const es = lang === 'es'
  const one = c.families.length === 1
  const m = useMoves<Fn | null>(one ? FAMILY[c.families[0]] : null, same, lang, finish)
  const gesture = useGesture()
  const f = m.cur
  const P = paramTools(m, f ?? FAMILY.line, g => g, c.win, es, fitStep)
  const best = useMemo(() => Object.fromEntries(c.families.map(k => [k, bestOnGrid(c.points, k, { coef: 5, y: c.win.y })])) as Record<Family, number>, [c])
  const fam: Family | null = f && (f.type === 'line' ? 'line' : f.type === 'exp' ? 'exp' : 'quad')
  const err = f ? rms(c.points, f) : null, sides = f && split(c.points, f)
  const start = one ? fnText(FAMILY[c.families[0]]) : c.points.map(pt).join(', ')
  const pick = (k: Family) => m.move(null, FAMILY[k], () => ({ op: 'graph', math: fnText(FAMILY[k]),
    do: L(`Try a ${k === 'exp' ? 'exponential' : k === 'quad' ? 'quadratic' : 'line'}`, `Prueba con una ${k === 'exp' ? 'exponencial' : k === 'quad' ? 'cuadrática' : 'recta'}`) }))

  const check = () => {
    if (!f || err === null || !fam) return m.refuse(es ? 'Elige primero una familia.' : 'Choose a family first.')
    const e = num(err), t = num(c.tolerance)
    if (err <= c.tolerance + 1e-9) return m.done(`${e} ≤ ${t}`, sides!.on === c.points.length
      ? (es ? `La curva pasa por todos los puntos: el error es 0, bajo la marca ${t}.` : `The curve passes through every point: the error is 0, under the mark ${t}.`)
      : es ? `El error, ${e}, está bajo la marca ${t}: ${sides!.above} puntos quedan por encima y ${sides!.below} por debajo.`
      : `The error, ${e}, is under the mark ${t}: ${sides!.above} points sit above and ${sides!.below} below.`)
    const r = c.points.map(([x, y]) => y - fnAt(f, x)), mean = r.reduce((s, v) => s + v, 0) / r.length
    const xm = c.points.reduce((s, p) => s + p[0], 0) / r.length, tilt = c.points.reduce((s, p, i) => s + (p[0] - xm) * r[i], 0)
    const head = es ? `El error es ${e}, por encima de la marca ${t}. ` : `The error is ${e}, over the mark ${t}. `
    m.refuse(head + (best[fam] > c.tolerance
      ? (es ? `Ninguna ${FAM_NAME[fam][1].toLowerCase()} se acerca a estos puntos: prueba otra familia.` : `No ${FAM_NAME[fam][0].toLowerCase()} gets close to these points: try another family.`)
      : Math.abs(mean) > c.tolerance / 2 ? (mean > 0 ? (es ? 'La mayoría de los puntos quedan por encima: sube la curva.' : 'Most points sit above it: raise it.') : (es ? 'La mayoría de los puntos quedan por debajo: baja la curva.' : 'Most points sit below it: lower it.'))
      : f.type === 'line' ? (tilt > 0 ? (es ? 'Los puntos de la derecha quedan por encima y los de la izquierda por debajo: hazla más empinada.' : 'The points on the right sit above it and those on the left below: make it steeper.')
        : (es ? 'Los puntos de la izquierda quedan por encima y los de la derecha por debajo: hazla menos empinada.' : 'The points on the left sit above it and those on the right below: make it less steep.'))
      : (es ? 'Sigue ajustando los controles.' : 'Keep adjusting the sliders.')))
  }

  const scene: PlaneS = { kind: 'plane', x: c.win.x, y: c.win.y, fns: f ? [{ f, tone: 'accent' }] : [], residuals: f ?? undefined,
    points: c.points.map(([x, y]) => ({ x, y, tone: 'ink' as Tone })) }
  const over = err !== null && err > c.tolerance + 1e-9
  return <Lab m={m} lang={lang} start={start} scene={scene} onState={onState} report={{ curve: f && fnText(f), error: err, tolerance: c.tolerance, points: c.points }}
    alt={describe(scene, lang)}
    overlay={g => f?.type === 'line' ? <>
      <Handle at={[g.sx(0), g.sy(f.b)]} name="b" text={`b = ${num(f.b)}`} now={f.b} ptr={gesture(q => P.put('b', { b: snap(g.iy(q.y), 0.25) }, e => e ? `Mueve b a ${num(snap(g.iy(q.y), 0.25))}` : `Move b to ${num(snap(g.iy(q.y), 0.25))}`))} />
      <Handle at={[g.sx(1), g.sy(f.b + f.m)]} shape="square" name="m" text={`m = ${num(f.m)}`} now={f.m} ptr={gesture(q => P.put('m', { m: snap(g.iy(q.y) - f.b, 0.25) }, e => e ? `Pon la pendiente en ${num(snap(g.iy(q.y) - f.b, 0.25))}` : `Set the slope to ${num(snap(g.iy(q.y) - f.b, 0.25))}`))} />
    </> : null}
    info={<div className="gl-info">
      {f && <p className="gl-eq"><Maths text={fnText(f)} /></p>}
      {err !== null && <div className="gl-meter" role="img" aria-label={es ? `Error ${num(err)}; la marca es ${num(c.tolerance)}.` : `Error ${num(err)}; the mark is ${num(c.tolerance)}.`}>
        <div className="gl-meterbar"><span className={over ? 'over' : 'ok'} style={{ width: `${Math.min(100, (err / (2 * c.tolerance)) * 100)}%` }} /><i /></div>
        <p className="small">{es ? 'Error (distancia típica de los puntos a la curva)' : 'Error (typical distance from the points to the curve)'}: <strong>{num(err)}</strong>
          {' '}{over ? (es ? '· por encima de la marca' : '· over the mark') : (es ? '· bajo la marca' : '· under the mark')} {num(c.tolerance)}.
          {' '}{es ? `${sides!.above} por encima, ${sides!.below} por debajo.` : `${sides!.above} above, ${sides!.below} below.`}</p>
      </div>}
    </div>}
    tools={<>
      {!one && <div className="ops-tool" role="group" aria-label={es ? 'Familia' : 'Family'}>
        <span className="ops-tool-label">{es ? 'Familia' : 'Family'}</span>
        {c.families.map(k => <button key={k} type="button" className="btn small" aria-pressed={fam === k} onClick={() => pick(k)}>{FAM_NAME[k][es ? 1 : 0]}</button>)}
      </div>}
      {f && P.steppers(famKeys(f))}
    </>}
    actions={<CheckBtn onClick={check}>{es ? 'Comprobar' : 'Check'}</CheckBtn>} />
}

/* ---------- trace: ride the curve to its top or bottom ---------- */

export function TraceLab({ c, lang, finish, onState }: Props<'trace'>) {
  const es = lang === 'es'
  const max = c.ask === 'max'
  const [vx] = vertexOf(c.f) ?? [0]
  const step = Number.isInteger(vx) ? 1 : Number.isInteger(vx * 2) ? 0.5 : 0.1
  const z = zerosOf(c.f)
  const fr = frame(c.win.x, c.win.y)
  const x0 = z.length ? z[0] + 2 * step : vx - 4 * step
  const m = useMoves<number>(x0, (a, b) => a === b, lang, finish)
  const gesture = useGesture()
  const x = m.cur, y = fnAt(c.f, x)
  const go = (v: number) => {
    const r = Math.round(snap(v, step) * 1e9) / 1e9
    if (r < fr.x0 || r > fr.x1) return m.refuse(es ? 'Ese es el borde de la cuadrícula.' : "That's the edge of the grid.")
    m.move('x', r, () => ({ op: 'graph', math: pt([r, fnAt(c.f, r)]), do: L(`Slide to x = ${num(r)}`, `Desliza a x = ${num(r)}`) }))
  }
  const check = () => {
    if (Math.abs(x - vx) < 1e-9) return m.done(`${fnSub(c.f, x)} = ${num(y)}`, es
      ? `En x = ${num(x)} el valor es ${num(y)}; un paso a cualquier lado da ${num(fnAt(c.f, x + step))}, ${max ? 'menos' : 'más'}.`
      : `At x = ${num(x)} the value is ${num(y)}; one step either way gives ${num(fnAt(c.f, x + step))}, ${max ? 'less' : 'more'}.`)
    const nx = x + Math.sign(vx - x) * step, ny = fnAt(c.f, nx)
    m.refuse(es ? `Aún no es el ${max ? 'máximo' : 'mínimo'}: en x = ${num(nx)} el valor es ${num(ny)}, ${max ? 'más' : 'menos'} que ${num(y)}.`
      : `Not the ${max ? 'top' : 'bottom'} yet: at x = ${num(nx)} the value is ${num(ny)}, ${max ? 'more' : 'less'} than ${num(y)}.`)
  }
  const scene: PlaneS = { kind: 'plane', x: c.win.x, y: c.win.y, fns: [{ f: c.f, tone: 'accent' }], trace: { f: c.f, x },
    points: m.over ? [{ x, y, tone: 'good', label: pt([x, y]) }] : undefined }
  const len = x ? y / x : 0 // the rectangle panel: width x, length (area ÷ width)
  const W = Math.max(...z.map(Math.abs), 1)
  return <Lab m={m} lang={lang} start={fnText(c.f)} scene={scene} onState={onState} report={{ f: fnText(c.f), at: pt([x, y]), ask: c.ask }}
    alt={describe(scene, lang)}
    overlay={g => <Handle at={[g.sx(x), g.sy(Math.max(fr.y0, Math.min(fr.y1, y)))]} shape="ring" name="x" text={pt([x, y])} now={x} ptr={gesture(q => go(g.ix(q.x)))} />}
    info={<div className="gl-info">
      <ul className="gl-reads"><Read glyph={<Dot />}>{es ? 'En' : 'At'} <Maths text={`x = ${num(x)}`} />: <Maths text={`y = ${fnSub(c.f, x)} = ${num(y)}`} /></Read></ul>
      {c.panel === 'rectangle' && x > 0 && len > 0 && <svg className="gl-rect" viewBox="0 0 260 150" role="img" aria-label={es ? `Rectángulo de ${num(x)} por ${num(len)}: área ${num(y)}.` : `Rectangle ${num(x)} by ${num(len)}: area ${num(y)}.`}>
        <rect x="40" y={120 - (len / W) * 100} width={(x / W) * 200} height={(len / W) * 100} />
        <text x={40 + (x / W) * 100} y="142" textAnchor="middle">{num(x)}</text>
        <text x="32" y={124 - (len / W) * 50} textAnchor="end">{num(len)}</text>
        <text x={40 + (x / W) * 100} y={126 - (len / W) * 50} textAnchor="middle" className="gl-area">{num(y)}</text>
      </svg>}
      {c.panel === 'rectangle' && x > 0 && len > 0 && <p className="small gl-cap" aria-hidden="true"><Maths text={`${num(x)} × ${num(len)} = ${num(y)}`} /></p>}
    </div>}
    tools={<div className="gl-tools"><Stepper lang={lang} name="x" value={num(x)} label={<span className="muted">{es ? 'Desliza el punto' : 'Slide the point'}</span>} onStep={d => go(x + d * step)} /></div>}
    actions={<CheckBtn onClick={check}>{max ? (es ? 'Este es el máximo' : 'This is the top') : (es ? 'Este es el mínimo' : 'This is the bottom')}</CheckBtn>} />
}

/* ---------- discriminant: two crossings, one touch, none ---------- */

interface DS { f: Fn; ds: number[] }
const GOALS = [
  { sign: 1, en: 'Cross the x-axis twice', es: 'Corta el eje x dos veces', rel: 'D > 0' },
  { sign: 0, en: 'Touch it once', es: 'Tócalo una vez', rel: 'D = 0' },
  { sign: -1, en: 'Miss it', es: 'No lo toques', rel: 'D < 0' },
]

export function DiscriminantLab({ c, lang, finish, onState }: Props<'discriminant'>) {
  const es = lang === 'es'
  const q0 = toQuad(c.start) ?? { a: 1, b: 0, c: 0 }
  const m = useMoves<DS>({ f: { type: 'quad', ...q0 }, ds: [] }, (u, v) => JSON.stringify(u) === JSON.stringify(v), lang, finish)
  const s = m.cur, f = s.f, q = toQuad(f)!, D = disc(f)!, sign = Math.sign(D), stage = s.ds.length
  const P = paramTools(m, f, g => ({ ...s, f: g }), c.win, es)
  const par = (v: number) => `(${num(v)})`
  const dText = `${q.b < 0 ? `(${num(q.b)})` : num(q.b)}² − 4${par(q.a)}${par(q.c)}`
  const now = sign > 0 ? (es ? `D = ${num(D)} es positivo: la parábola corta el eje x dos veces.` : `D = ${num(D)} is positive: the parabola crosses the x-axis twice.`)
    : sign < 0 ? (es ? `D = ${num(D)} es negativo: la parábola no toca el eje x.` : `D = ${num(D)} is negative: the parabola misses the x-axis.`)
    : (es ? 'D = 0: la parábola toca el eje x una sola vez.' : 'D = 0: the parabola touches the x-axis once.')
  const check = () => {
    const g = GOALS[stage]
    if (sign !== g.sign) return m.refuse(`${now} ${es ? `Para «${g.es.toLowerCase()}» necesitas ${g.rel}.` : `To ${g.en.toLowerCase()} you need ${g.rel}.`}`)
    const ds = [...s.ds, D]
    const ac = 4 * q.a * q.c
    m.move(null, { f, ds }, () => ({ op: 'evaluate', math: `D = ${num(q.b * q.b)} − ${ac < 0 ? `(${num(ac)})` : num(ac)} = ${num(D)}`, do: L(`${g.en}: ${g.rel}`, `${g.es}: ${g.rel}`) }))
    if (ds.length === GOALS.length) m.done(ds.map(d => `D = ${num(d)}`).join(', '), es
      ? 'Dos cortes, un toque y ninguno: el signo de D lo dice antes de dibujar.' : 'Two crossings, one touch, none: the sign of D tells you before you draw.')
  }
  const scene: PlaneS = { kind: 'plane', x: c.win.x, y: c.win.y, fns: [{ f, tone: 'accent' }],
    points: zerosOf(f).map(x => ({ x, y: 0, tone: 'good' as Tone, label: `x = ${num(x)}` })) }
  return <Lab m={m} lang={lang} start={fnText({ type: 'quad', ...q0 })} scene={scene} onState={onState}
    report={{ curve: fnText(f), D, done: stage }}
    alt={`${describe(scene, lang)} ${now}`}
    info={<div className="gl-info">
      <p className="gl-eq"><Maths text={fnText(f)} /></p>
      <div className="gl-meter" role="img" aria-label={now}>
        <div className="gl-dbar"><span>D &lt; 0</span><span>D = 0</span><span>D &gt; 0</span>
          <i style={{ left: `${sign < 0 ? 16.7 : sign > 0 ? 83.3 : 50}%` }} /></div>
        <p className="small"><Maths text={`D = b² − 4ac = ${dText} = ${num(D)}`} /></p>
        <p className="small">{now}</p>
      </div>
      <ol className="gl-goals">{GOALS.map((g, i) => <li key={i} className={i < stage ? 'done' : i === stage ? 'now' : ''}>
        {i < stage ? <span className="sr-only">{es ? 'Hecho: ' : 'Done: '}</span> : null}{es ? g.es : g.en} (<Maths text={g.rel} />)
      </li>)}</ol>
    </div>}
    tools={P.steppers(['a', 'b', 'c'])}
    actions={<CheckBtn onClick={check}>{es ? 'Comprobar' : 'Check'}</CheckBtn>} />
}
