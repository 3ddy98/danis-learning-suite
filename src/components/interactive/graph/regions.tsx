import { useState, type KeyboardEvent } from 'react'
import { L, type Lang, type Tone } from '../../../types'
import Maths from '../../ops/Maths'
import { describe, fnAt, fnText, num } from '../../scene/logic'
import { between, extent, fnSub, frame, holds, intervals, keeps, rising, sideOf, strict, type GraphCfg, type XY } from '../../scene/planeLogic'
import { CheckBtn, Handle, Lab, Pad, Read, type PlaneS } from './kit'
import { arrow, useGesture, useMoves } from './moves'

type Props<M> = { c: Extract<GraphCfg, { mode: M }>; lang: Lang; finish: () => void; onState: (s: unknown) => void }
const pt = ([x, y]: XY) => `(${num(x)}, ${num(y)})`
const both = (f: (es: boolean) => string) => L(f(false), f(true))
const press = (go: () => void) => (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go() } }

/* ---------- segments: domain and range brackets, then where the graph rises ---------- */

interface SS { dom: XY; rng: XY; up: number[]; rise: boolean }

export function SegmentsLab({ c, lang, finish, onState }: Props<'segments'>) {
  const es = lang === 'es'
  const m = useMoves<SS>({ dom: [-1, 1], rng: [-1, 1], up: [], rise: false }, (a, b) => JSON.stringify(a) === JSON.stringify(b), lang, finish)
  const gesture = useGesture()
  const fr = frame(c.win.x, c.win.y)
  const s = m.cur, ex = extent(c.path), ups = rising(c.path)
  const step = c.path.flat().every(Number.isInteger) ? 1 : 0.5
  const asks = (c.ask === 'both' ? ['dom', 'rng'] : [c.ask === 'domain' ? 'dom' : 'rng']) as ('dom' | 'rng')[]
  const startText = c.path.map(([x, y]) => `(${num(x)},${num(y)})`).join(' → ') // no space inside a pair, so a line breaks only at arrows
  const ax = fr.sx(Math.max(fr.x0, Math.min(fr.x1, 0))), ay = fr.sy(Math.max(fr.y0, Math.min(fr.y1, 0)))

  /** Move one end of a bracket: end 0 is the low end, 1 the high one. The ends may not meet or cross. */
  const setEnd = (k: 'dom' | 'rng', end: 0 | 1, v: number) => {
    const r = Math.round(v / step) * step, cur = s[k], next: XY = end ? [cur[0], r] : [r, cur[1]]
    const [lo, hi] = k === 'dom' ? [fr.x0, fr.x1] : [fr.y0, fr.y1]
    if (r < lo || r > hi) return m.refuse(es ? 'Ese es el borde de la cuadrícula.' : "That's the edge of the grid.")
    if (next[0] >= next[1]) return m.refuse(es ? 'Los dos extremos del corchete no pueden juntarse ni cruzarse.' : "The bracket's two ends can't meet or cross.")
    m.move(k, { ...s, [k]: next }, () => ({
      op: 'graph', math: between(next, k === 'dom' ? 'x' : 'y'),
      do: k === 'dom' ? both(e => e ? `Corchete del dominio: de ${num(next[0])} a ${num(next[1])}` : `Domain bracket: from ${num(next[0])} to ${num(next[1])}`)
        : both(e => e ? `Corchete del rango: de ${num(next[0])} a ${num(next[1])}` : `Range bracket: from ${num(next[0])} to ${num(next[1])}`),
    }))
  }

  const readMath = asks.map(k => between(s[k], k === 'dom' ? 'x' : 'y')).join(', ')
  const check = () => {
    const why = (k: 'dom' | 'rng') => {
      const [lo, hi] = s[k], [a, b] = k === 'dom' ? ex.x : ex.y
      if (k === 'dom') {
        if (lo > a) return es ? `El camino llega más a la izquierda que x = ${num(lo)}: estira el corchete del dominio hacia la izquierda.` : `The path goes further left than x = ${num(lo)}: stretch the domain bracket left.`
        if (lo < a) return es ? `El camino no llega hasta x = ${num(lo)}: acerca el extremo izquierdo del dominio a donde empieza el camino.` : `The path doesn't reach x = ${num(lo)}: pull the left end of the domain in to where the path starts.`
        if (hi < b) return es ? `El camino sigue más a la derecha que x = ${num(hi)}: estira el corchete del dominio hacia la derecha.` : `The path goes further right than x = ${num(hi)}: stretch the domain bracket right.`
        if (hi > b) return es ? `El camino termina antes de x = ${num(hi)}: acerca el extremo derecho del dominio a donde acaba.` : `The path ends before x = ${num(hi)}: pull the right end of the domain in to where it stops.`
      } else {
        if (lo > a) return es ? `El camino baja más que y = ${num(lo)}: estira el corchete del rango hacia abajo.` : `The path goes lower than y = ${num(lo)}: stretch the range bracket down.`
        if (lo < a) return es ? `El camino nunca baja hasta y = ${num(lo)}: sube el extremo inferior del rango hasta su punto más bajo.` : `The path never gets as low as y = ${num(lo)}: raise the bottom of the range to its lowest point.`
        if (hi < b) return es ? `El camino sube más que y = ${num(hi)}: estira el corchete del rango hacia arriba.` : `The path goes higher than y = ${num(hi)}: stretch the range bracket up.`
        if (hi > b) return es ? `El camino nunca llega a y = ${num(hi)}: baja el extremo superior del rango hasta su punto más alto.` : `The path never reaches y = ${num(hi)}: lower the top of the range to its highest point.`
      }
      return ''
    }
    const wrong = asks.map(why).find(Boolean)
    if (wrong) return m.refuse(wrong)
    const said = es ? `Correcto: ${asks.map(k => (k === 'dom' ? 'el dominio es ' : 'el rango es ') + between(s[k], k === 'dom' ? 'x' : 'y')).join(' y ')}.`
      : `Right: ${asks.map(k => (k === 'dom' ? 'the domain is ' : 'the range is ') + between(s[k], k === 'dom' ? 'x' : 'y')).join(' and ')}.`
    if (!c.increasing) return m.done(readMath, said)
    m.move(null, { ...s, rise: true }, () => ({ op: 'graph', math: readMath, do: both(e => e ? 'Lee el dominio y el rango' : 'Read the domain and the range') }),
      { tone: 'info', text: `${said} ${es ? 'Ahora toca cada tramo del camino que sube de izquierda a derecha.' : 'Now tap each piece of the path that rises from left to right.'}` })
  }

  const tap = (i: number) => {
    const [a, b] = [c.path[i], c.path[i + 1]]
    if (s.up.includes(i)) return m.refuse(es ? 'Ese tramo ya está marcado.' : 'That piece is already marked.', 'p' + i)
    if (!ups.includes(i)) return m.refuse(a[1] === b[1]
      ? (es ? `De ${pt(a)} a ${pt(b)} el camino es plano: y se queda en ${num(a[1])}.` : `From ${pt(a)} to ${pt(b)} the path is flat: y stays at ${num(a[1])}.`)
      : (es ? `De ${pt(a)} a ${pt(b)} el camino baja: y pasa de ${num(a[1])} a ${num(b[1])}.` : `From ${pt(a)} to ${pt(b)} the path falls: y goes down from ${num(a[1])} to ${num(b[1])}.`), 'p' + i)
    const up = [...s.up, i], math = intervals(c.path, up).map(r => between(r, 'x', true)).join(', ')
    const iv = between(intervals(c.path, [i])[0], 'x', true)
    m.move(null, { ...s, up }, () => ({ op: 'graph', math, do: both(e => e ? `Marca dónde sube: ${iv}` : `Mark where it rises: ${iv}`) }))
    if (up.length === ups.length) m.done(math, es ? `La gráfica sube en ${math.replace(/, /g, ' y en ')} y baja en el resto.` : `The graph rises on ${math.replace(/, /g, ' and on ')}, and falls everywhere else.`)
  }

  const label = (k: 'dom' | 'rng') => (k === 'dom' ? L('domain', 'dominio') : L('range', 'rango'))
  const scene: PlaneS = {
    kind: 'plane', x: c.win.x, y: c.win.y,
    segments: c.path.slice(1).map((q, i) => ({ from: c.path[i], to: q, tone: (s.up.includes(i) ? 'good' : 'ink') as Tone })),
    points: c.path.map(([x, y]) => ({ x, y, tone: 'ink' as Tone })),
    brackets: asks.map(k => ({ axis: k === 'dom' ? 'x' as const : 'y' as const, from: s[k][0], to: s[k][1], label: label(k) })),
  }
  const endName = (k: 'dom' | 'rng', end: 0 | 1) => es ? `${k === 'dom' ? 'Dominio' : 'Rango'}, extremo ${end ? (k === 'dom' ? 'derecho' : 'superior') : (k === 'dom' ? 'izquierdo' : 'inferior')}`
    : `${k === 'dom' ? 'Domain' : 'Range'}, ${end ? (k === 'dom' ? 'right' : 'top') : (k === 'dom' ? 'left' : 'bottom')} end`

  return <Lab m={m} lang={lang} start={startText} scene={scene} onState={onState} report={{ path: startText, domain: s.dom, range: s.rng, marked: s.up }}
    alt={describe(scene, lang)}
    overlay={g => <>
      {!s.rise && asks.flatMap(k => ([0, 1] as const).map(end => {
        const v = s[k][end], at: XY = k === 'dom' ? [g.sx(v), ay] : [ax, g.sy(v)]
        return <Handle key={k + end} at={at} shape="square" fill={k === 'dom' ? 'var(--accent)' : 'var(--accent2)'} name={endName(k, end)} text={`${k === 'dom' ? 'x' : 'y'} = ${num(v)}`} now={v}
          ptr={gesture(q => setEnd(k, end, k === 'dom' ? g.ix(q.x) : g.iy(q.y)))}
          keys={m.over ? undefined : e => { const d = arrow(e); if (d) setEnd(k, end, v + (k === 'dom' ? d[0] || d[1] : d[1] || d[0]) * step) }} />
      }))}
      {s.rise && !m.over && c.path.slice(1).map((q, i) => {
        const a = c.path[i]
        return <g key={i} className={`gl-piece${m.shake === 'p' + i ? ' gl-shake' : ''}`} role="button" tabIndex={0} aria-pressed={s.up.includes(i)}
          aria-label={es ? `Tramo de ${pt(a)} a ${pt(q)}` : `Piece from ${pt(a)} to ${pt(q)}`} onClick={() => tap(i)} onKeyDown={press(() => tap(i))}>
          <line x1={g.sx(a[0])} y1={g.sy(a[1])} x2={g.sx(q[0])} y2={g.sy(q[1])} className="gl-piecehit" />
          <line x1={g.sx(a[0])} y1={g.sy(a[1])} x2={g.sx(q[0])} y2={g.sy(q[1])} className="gl-pieceline" />
        </g>
      })}
    </>}
    info={<ul className="gl-reads">
      {asks.map(k => <Read key={k}>{k === 'dom' ? (es ? 'Dominio' : 'Domain') : (es ? 'Rango' : 'Range')}: <Maths text={between(s[k], k === 'dom' ? 'x' : 'y')} /></Read>)}
    </ul>}
    tools={<p className="ops-how">{s.rise
      ? (es ? 'Toca (o selecciona y pulsa Intro) cada tramo que sube de izquierda a derecha.' : 'Tap (or select and press Enter) each piece that rises from left to right.')
      : (es ? 'Arrastra los extremos de cada corchete, o selecciónalos y usa las flechas.' : "Drag each bracket's ends, or select them and use the arrow keys.")}</p>}
    actions={!s.rise && <CheckBtn onClick={check}>{es ? 'Comprobar' : 'Check'}</CheckBtn>} />
}

/* ---------- shade: each boundary solid or dashed, each side shaded, then a point in the overlap ---------- */

interface HS { t: number }
const rhs = (f: Parameters<typeof fnText>[0]) => fnText(f).slice(4)

export function ShadeLab({ c, lang, finish, onState }: Props<'shade'>) {
  const es = lang === 'es'
  const m = useMoves<HS>({ t: 0 }, (a, b) => a.t === b.t, lang, finish)
  const gesture = useGesture()
  const fr = frame(c.win.x, c.win.y)
  const [wrong, setWrong] = useState<{ k: number; side: 'above' | 'below' } | null>(null)
  const [p, setP] = useState<XY>([0, 0])
  const t = m.cur.t, n = c.ineqs.length
  const k = Math.min(Math.floor(t / 2), n - 1), q = c.ineqs[k], task = t >= 2 * n ? 'point' : t % 2 ? 'side' : 'edge'
  const ineq = (i: number) => `y ${c.ineqs[i].rel} ${rhs(c.ineqs[i].f)}`
  const tone = (i: number): Tone => (i % 2 ? 'accent2' : 'accent')
  const start = c.ineqs.map((_, i) => ineq(i)).join(', ')

  const next = (word: (e: boolean) => string, math: string) => {
    setWrong(null)
    m.move(null, { t: t + 1 }, () => ({ op: 'graph', math, do: both(word) }))
    if (t + 1 === 2 * n && !c.point) {
      // No point to drop: the check row tests a grid point in the overlap.
      let best: XY | null = null
      for (let x = Math.ceil(fr.x0); x <= fr.x1; x++) for (let y = Math.ceil(fr.y0); y <= fr.y1; y++)
        if (c.ineqs.every(r => holds(r.rel, y, fnAt(r.f, x))) && (!best || Math.abs(x) + Math.abs(y) < Math.abs(best[0]) + Math.abs(best[1]))) best = [x, y]
      if (best) m.done(c.ineqs.map(r => `${num(best![1])} ${r.rel} ${fnSub(r.f, best![0])}`).join(', '), n > 1
        ? (es ? `Las regiones se superponen; por ejemplo, ${pt(best)} cumple todas.` : `The shadings overlap; for example ${pt(best)} makes every inequality true.`)
        : (es ? `La zona sombreada son los puntos que la cumplen; por ejemplo, ${pt(best)}.` : `The shaded side holds every point that makes it true, for example ${pt(best)}.`))
    }
  }
  const edge = (dashed: boolean) => {
    if (dashed !== strict(q.rel)) return m.refuse(strict(q.rel)
      ? (es ? `${q.rel} deja fuera los puntos de la recta, así que el borde es discontinuo.` : `${q.rel} leaves out the points on the line, so the boundary is dashed.`)
      : (es ? `${q.rel} incluye los puntos de la recta, así que el borde es continuo.` : `${q.rel} keeps the points on the line, so the boundary is solid.`))
    next(e => e ? `Traza ${fnText(q.f)} ${dashed ? 'discontinua' : 'continua'}: ${q.rel} ${dashed ? 'deja fuera' : 'incluye'} la recta` : `Draw ${fnText(q.f)} ${dashed ? 'dashed' : 'solid'}: ${q.rel} ${dashed ? 'leaves the line out' : 'keeps the line'}`, fnText(q.f))
  }
  const shade = (side: 'above' | 'below', tap?: XY) => {
    if (side === keeps(q.rel)) return next(e => e ? `Sombrea ${side === 'above' ? 'por encima de' : 'por debajo de'} ${fnText(q.f)}` : `Shade ${side} ${fnText(q.f)}`, ineq(k))
    // A test point on the wrong side: the tapped point, else the origin, else one straight above or below the y-intercept.
    const y0 = fnAt(q.f, 0)
    const tp: XY = tap && sideOf(q.f, ...tap) === side ? tap : sideOf(q.f, 0, 0) === side ? [0, 0] : [0, side === 'above' ? Math.floor(y0) + 2 : Math.ceil(y0) - 2]
    setWrong({ k, side })
    m.refuse(es ? `Prueba ${pt(tp)}: ${num(tp[1])} ${q.rel} ${fnSub(q.f, tp[0])} es falso, así que ese lado no forma parte de ${ineq(k)}.`
      : `Test ${pt(tp)}: ${num(tp[1])} ${q.rel} ${fnSub(q.f, tp[0])} is false, so that side is not part of ${ineq(k)}.`)
  }
  const drop = () => {
    const [x, y] = p
    for (let i = 0; i < n; i++) {
      const r = c.ineqs[i], fy = fnAt(r.f, x)
      if (holds(r.rel, y, fy)) continue
      return m.refuse(Math.abs(y - fy) < 1e-9
        ? (es ? `${pt(p)} está sobre la recta discontinua ${fnText(r.f)}, y esa recta queda fuera.` : `${pt(p)} sits on the dashed line ${fnText(r.f)}, and that line is left out.`)
        : (es ? `${pt(p)} queda fuera: ${num(y)} ${r.rel} ${fnSub(r.f, x)} es falso.` : `${pt(p)} is outside: ${num(y)} ${r.rel} ${fnSub(r.f, x)} is false.`))
    }
    m.done(c.ineqs.map(r => `${num(y)} ${r.rel} ${fnSub(r.f, x)}`).join(', '), es ? `${pt(p)} cumple ${n > 1 ? 'todas las desigualdades' : 'la desigualdad'}: está en la zona sombreada${n > 1 ? ' común' : ''}.` : `${pt(p)} makes ${n > 1 ? 'every inequality' : 'the inequality'} true: it is in the ${n > 1 ? 'overlap' : 'shaded region'}.`)
  }
  const place = (xy: XY) => { if (xy[0] >= fr.x0 && xy[0] <= fr.x1 && xy[1] >= fr.y0 && xy[1] <= fr.y1) setP(xy) }

  const scene: PlaneS = {
    kind: 'plane', x: c.win.x, y: c.win.y,
    // Only the boundary being worked on is named on the plane; the list under it names the rest by colour and hatching.
    fns: c.ineqs.map((r, i) => ({ f: r.f, ...(t > 2 * i ? { tone: tone(i), dashed: strict(r.rel) } : { tone: 'muted' as Tone, ghost: true }), label: i === k && task !== 'point' ? fnText(r.f) : undefined })),
    shade: [...c.ineqs.flatMap((r, i) => (t > 2 * i + 1 ? [{ f: r.f, side: keeps(r.rel), tone: tone(i) }] : [])), ...(wrong ? [{ f: c.ineqs[wrong.k].f, side: wrong.side, tone: 'bad' as Tone }] : [])],
    points: m.over ? [{ x: p[0], y: p[1], tone: 'ink', label: pt(p) }] : undefined,
  }
  const how = task === 'edge' ? (es ? `¿${fnText(q.f)} es continua o discontinua?` : `Is the boundary ${fnText(q.f)} solid or dashed?`)
    : task === 'side' ? (es ? `¿Qué lado de ${fnText(q.f)} cumple ${ineq(k)}? Toca ese lado o usa los botones.` : `Which side of ${fnText(q.f)} makes ${ineq(k)} true? Tap that side, or use the buttons.`)
    : (es ? 'Coloca un punto donde se superponen los sombreados: haz clic, o selecciona el punto y usa las flechas.' : 'Place a point where the shadings overlap: click, or select the point and use the arrow keys.')

  return <Lab m={m} lang={lang} start={start} scene={scene} onState={onState} report={{ system: start, task, current: ineq(k), point: p }}
    alt={describe(scene, lang)}
    overlay={g => <>
      {!m.over && task !== 'edge' && <Pad f={g} onTap={task === 'side' ? (x, y) => {
        const side = sideOf(q.f, x, y)
        if (side === 'on') return m.tell(es ? 'Ese punto está sobre la recta: toca un lado de ella.' : 'That is on the line: tap one side of it.')
        shade(side, [Math.round(x), Math.round(y)])
      } : undefined} ptr={task === 'point' ? gesture(sp => place([Math.round(g.ix(sp.x)), Math.round(g.iy(sp.y))])) : undefined} />}
      {task === 'point' && !m.over && <Handle at={[g.sx(p[0]), g.sy(p[1])]} fill="var(--ink)" name={es ? 'Punto: las flechas lo mueven' : 'Point: arrow keys move it'} text={pt(p)} now={p[0]}
        ptr={gesture(sp => place([Math.round(g.ix(sp.x)), Math.round(g.iy(sp.y))]))}
        keys={e => { const d = arrow(e); if (d) place([p[0] + d[0], p[1] + d[1]]); else if (e.key === 'Enter') drop() }} />}
    </>}
    info={<ul className="gl-reads">{c.ineqs.map((_, i) => <Read key={i}>
      <span className={`gl-swatch${i % 2 ? ' two' : ''}`} aria-hidden="true" /> <Maths text={ineq(i)} />
      {' '}<span className="muted small">{t > 2 * i + 1 ? (es ? 'sombreada' : 'shaded') : t > 2 * i ? (es ? 'borde trazado' : 'boundary drawn') : ''}</span>
    </Read>)}</ul>}
    tools={<div className="gl-tools">
      <p className="ops-how">{how}</p>
      {task === 'edge' && <div className="ops-tool">
        <button type="button" className="btn small" onClick={() => edge(false)}><svg className="gl-glyph line" viewBox="0 0 24 16" aria-hidden="true"><path d="M2 8H22" /></svg> {es ? 'Continua' : 'Solid'}</button>
        <button type="button" className="btn small" onClick={() => edge(true)}><svg className="gl-glyph line" viewBox="0 0 24 16" aria-hidden="true"><path d="M2 8H22" strokeDasharray="5 4" /></svg> {es ? 'Discontinua' : 'Dashed'}</button>
      </div>}
      {task === 'side' && <div className="ops-tool">
        <button type="button" className="btn small" onClick={() => shade('above')}>{es ? 'Sombrear por encima' : 'Shade above'}</button>
        <button type="button" className="btn small" onClick={() => shade('below')}>{es ? 'Sombrear por debajo' : 'Shade below'}</button>
      </div>}
    </div>}
    actions={task === 'point' && <CheckBtn onClick={drop}>{es ? `Soltar el punto en ${pt(p)}` : `Drop the point at ${pt(p)}`}</CheckBtn>} />
}
