import { useId, type ReactNode } from 'react'
import type { Fn, Lang, Scene } from '../../types'
import { gx, gy, O, R, U } from '../interactive/util'
import { fmt, labelX } from '../../interactiveLogic'
import { fnAt, num, sampleFn, toneVar, txt } from './logic'
import { A, B, describeMore, frame, niceStep, pointTones, type Frame } from './planeLogic'

/* ---------- The fixed ±6 plane shared with the Graph engine (moved here from interactive/Graph.tsx) ---------- */

/** Coordinate plane, ±6 units; lines are clipped to the plot, never clamped. */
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

/** Legacy figure (the per-skill switch in LessonFigure, removed in wave 4): lines, a point, a rise/run triangle, a small table. */
export function GraphFig({ lines, point, riseRun, table, yScale, lang }: { lines: { m: number; b: number; color?: string; label: string; at?: number }[]; point?: { x: number; y: number; label: string; pos?: 'left' | 'below' | 'upleft' | 'upright' }; riseRun?: boolean; table?: boolean; yScale?: number; lang: Lang }) {
  const l0 = lines[0], es = lang === 'es', ACC = 'var(--accent)', AMB = 'var(--accent2)'
  return <Plane yScale={yScale} label={lines.map(l => l.label).join(', ') || (point?.label ?? '')} lines={<>
    {lines.map((l, i) => <Line key={i} m={l.m} b={l.b} color={l.color || ACC} />)}
    {riseRun && <path d={`M${gx(0)} ${gy(l0.b)} H${gx(1)} V${gy(l0.b + l0.m)}`} stroke={AMB} strokeWidth="3" fill="none" />}
  </>}>
    {lines.map((l, i) => <LineLabel key={i} m={l.m} b={l.b} at={l.at} color={l.color || ACC} text={l.label} />)}
    {riseRun && <RiseRunLabels m={l0.m} b={l0.b} es={es} />}
    {point && <g><circle cx={gx(point.x)} cy={gy(point.y)} r="7" fill={AMB} stroke="var(--card)" strokeWidth="2" /><Label x={gx(point.x) + ({ left: -12, upleft: -12, below: 0, upright: 12 }[point.pos!] ?? 12)} y={gy(point.y) + ({ left: 6, upleft: -10, below: 30, upright: -8 }[point.pos!] ?? 20)} anchor={point.pos === 'below' ? 'middle' : point.pos === 'left' || point.pos === 'upleft' ? 'end' : 'start'} color={AMB}>{point.label}</Label></g>}
    {table && <g fontSize="16"><rect x="24" y="24" width="130" height="84" rx="4" fill="var(--card)" stroke="var(--line)" />{[['x', '0', '1', '2'], ['y', '10', '25', '40']].map((r, ri) => r.map((c, ci) => <text key={ri + '-' + ci} x={36 + ci * 34} y={54 + ri * 34} fontWeight={ci === 0 ? 700 : 400} fill="var(--ink)">{c}</text>))}<Label x={24} y={132} color={AMB}>{es ? '+15 por paso' : '+15 each step'}</Label></g>}
  </Plane>
}

/* ---------- The plane scene: any window, any function ---------- */

type PlaneS = Extract<Scene, { kind: 'plane' }>

/** The plane scene. A game passes `children`, drawn on top with the window's frame: its handles. */
export function PlaneScene({ scene, lang, alt, children }: { scene: PlaneS; lang: Lang; alt: string; children?: (f: Frame) => ReactNode }) {
  const es = lang === 'es'
  const clip = 'scn' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const fr = frame(scene.x, scene.y), { x0, x1, y0, y1, sx, sy } = fr
  const xs = niceStep(x1 - x0), ys = scene.yScale ?? niceStep(y1 - y0)
  const ticks = (lo: number, hi: number, s: number) => Array.from({ length: Math.floor(hi / s) - Math.ceil(lo / s) + 1 }, (_, i) => (Math.ceil(lo / s) + i) * s)
  const ax = x0 <= 0 && x1 >= 0 ? sx(0) : A, ay = y0 <= 0 && y1 >= 0 ? sy(0) : B
  const every = (vs: number[]) => (vs.length > 9 ? 2 : 1)
  const pad = y1 - y0
  const clampY = (y: number) => Math.max(y0 - pad, Math.min(y1 + pad, y))

  const path = (f: Fn, from = x0, to = x1) => {
    const lo = Math.max(from, x0 - 1), hi = Math.min(to, x1 + 1)
    let d = '', pen = false
    for (const [x, y] of sampleFn(f, lo, hi)) {
      if (!Number.isFinite(y)) { pen = false; continue }
      d += `${pen ? 'L' : 'M'}${sx(x).toFixed(1)} ${sy(clampY(y)).toFixed(1)}`
      pen = true
    }
    return d
  }
  /** The half-plane above or below f, closed along the far edge of the window. */
  const region = (f: Fn, side: 'above' | 'below') => {
    const pts = sampleFn(f, x0 - 1, x1 + 1).filter(([, y]) => Number.isFinite(y))
    const edge = sy(side === 'above' ? y1 + pad : y0 - pad).toFixed(1)
    return `M${sx(x0 - 1).toFixed(1)} ${edge}` + pts.map(([x, y]) => `L${sx(x).toFixed(1)} ${sy(clampY(y)).toFixed(1)}`).join('') + `L${sx(x1 + 1).toFixed(1)} ${edge}Z`
  }
  /** A clear spot to name a function: near the right for a rising curve, near the left for a falling one. */
  const labelAt = (f: Fn, from = x0, to = x1) => {
    const w = x1 - x0, h = y1 - y0
    const rising = fnAt(f, x1) >= fnAt(f, x0)
    for (let i = 0; i <= 40; i++) {
      const x = rising ? Math.min(to, x1) - w * (0.1 + i * 0.02) : Math.max(from, x0) + w * (0.1 + i * 0.02)
      const y = fnAt(f, x)
      if (x >= from && x <= to && y > y0 + h * 0.08 && y < y1 - h * 0.08) return { x: sx(x) + (rising ? -10 : 10), y: sy(y) - 12, anchor: (rising ? 'end' : 'start') as 'end' | 'start' }
    }
    return null
  }
  const words = (n: number, pos: string, neg: string) => `${n < 0 ? neg : pos} ${fmt(Math.abs(n))}`
  const st = scene.stairs, wk = scene.walk, tr = scene.trace
  const ty = tr && fnAt(tr.f, tr.x)
  const label = scene.label ? alt : [alt, describeMore(scene, lang)].filter(Boolean).join(' ')
  const xt = ticks(x0, x1, xs).filter((v, i, a) => v !== 0 && i % every(a) === 0)
  const yt = ticks(y0, y1, ys).filter((v, i, a) => v !== 0 && i % every(a) === 0)
  // Room on the left for the widest y number (about 10.5 units a character at 17px), so 100 or 250 isn't cut off when x starts at 0.
  const left = Math.max(0, Math.ceil(Math.max(0, ...yt.map(v => fmt(v).length)) * 10.5 - ax + 9))
  const tones = pointTones(scene.points ?? [], scene.fns ?? [], (y1 - y0) * 0.005)

  return <svg viewBox={`${-left} 0 ${400 + left} 400`} className="figsvg scn-svg scn-plane" role={children ? 'group' : 'img'} aria-label={label}>
    <defs>
      <clipPath id={clip}><rect x={A} y={A} width={B - A} height={B - A} /></clipPath>
      {/* Hatching tells two shaded regions apart without colour: the first leans one way, the second the other. */}
      {(scene.shade ?? []).map((sh, i) => <pattern key={i} id={`${clip}h${i}`} width="12" height="12" patternUnits="userSpaceOnUse" patternTransform={`rotate(${i % 2 ? -45 : 45})`}>
        <line x1="0" y1="0" x2="0" y2="12" stroke={toneVar(sh.tone, i % 2 ? 'accent2' : 'accent')} strokeWidth="2.5" opacity=".5" />
      </pattern>)}
    </defs>
    <g className="scn-grid">
      {ticks(x0, x1, xs).map(v => <line key={'x' + v} x1={sx(v)} x2={sx(v)} y1={A} y2={B} />)}
      {ticks(y0, y1, ys).map(v => <line key={'y' + v} x1={A} x2={B} y1={sy(v)} y2={sy(v)} />)}
    </g>
    <g clipPath={`url(#${clip})`}>
      {(scene.shade ?? []).map((sh, i) => <g key={'h' + i + JSON.stringify(sh)} className="gl-shade">
        <path d={region(sh.f, sh.side)} fill={toneVar(sh.tone, i % 2 ? 'accent2' : 'accent')} fillOpacity=".12" />
        <path d={region(sh.f, sh.side)} fill={`url(#${clip}h${i})`} />
      </g>)}
    </g>
    <path className="scn-axis" d={`M${A} ${ay} H${B + 12} M${ax} ${B} V${A - 12}`} />
    <path className="scn-arrow" d={`M${B + 14} ${ay} l-10 -5 v10 z M${ax} ${A - 14} l-5 10 h10 z`} />
    <g className="scn-ticks">
      {xt.map(v => <text key={v} x={sx(v)} y={ay + 20} textAnchor="middle">{fmt(v)}</text>)}
      {yt.map(v => <text key={v} x={ax - 7} y={sy(v) + 5} textAnchor="end">{fmt(v)}</text>)}
    </g>
    <text className="scn-axisname" x={B + 6} y={ay - 10}>x</text>
    <text className="scn-axisname" x={ax + 10} y={A - 4}>y</text>

    <g clipPath={`url(#${clip})`}>
      {(scene.fns ?? []).map((g, i) => <path key={JSON.stringify(g.f) + i} d={path(g.f, g.from, g.to)} pathLength={g.dashed ? undefined : 1}
        className={`scn-fn${g.ghost ? ' ghost' : ''}${g.dashed ? ' dashed' : ' scn-draw'}`} stroke={toneVar(g.tone, 'accent')} />)}
      {(scene.segments ?? []).map((s, i) => <line key={'s' + i} x1={sx(s.from[0])} y1={sy(s.from[1])} x2={sx(s.to[0])} y2={sy(s.to[1])} className="scn-seg" stroke={toneVar(s.tone, 'ink')} />)}
      {wk && <path key={'w' + wk.x + wk.y} className="scn-walk scn-draw" pathLength={1} d={`M${sx(0)} ${sy(0)} H${sx(wk.x)} V${sy(wk.y)}`} />}
      {st && <path key={JSON.stringify(st)} className="scn-stairs scn-draw" pathLength={1}
        d={`M${sx(st.x)} ${sy(st.y)}` + Array.from({ length: st.count ?? 1 }, (_, i) => `H${sx(st.x + (i + 1) * st.run)} V${sy(st.y + (i + 1) * st.rise)}`).join('')} />}
      {scene.residuals && (scene.points ?? []).map(p => <line key={'r' + p.x + ',' + p.y} className="gl-resid" x1={sx(p.x)} x2={sx(p.x)} y1={sy(p.y)} y2={sy(clampY(fnAt(scene.residuals!, p.x)))} />)}
      {tr && <path key={'t' + tr.x} className="gl-traceline" d={`M${sx(tr.x)} ${ay} V${sy(ty!)} H${ax}`} />}
    </g>

    {(scene.brackets ?? []).map((b, i) => {
      const onX = b.axis === 'x', c = onX ? 'var(--accent)' : 'var(--accent2)'
      const [p, q] = onX ? [sx(b.from), sx(b.to)] : [sy(b.from), sy(b.to)]
      const d = onX ? `M${p} ${ay - 11}V${ay + 11}M${p} ${ay}H${q}M${q} ${ay - 11}V${ay + 11}` : `M${ax - 11} ${p}H${ax + 11}M${ax} ${p}V${q}M${ax - 11} ${q}H${ax + 11}`
      return <g key={'b' + i} className="gl-bracket">
        <path d={d} stroke={c} />
        {/* The x label sits over the bracket's left end, the y label beside its top end, so the two never meet at the origin. */}
        {b.label !== undefined && (onX
          ? <PlaneLabel x={Math.min(p, q) + 4} y={ay - 16} anchor="start" color={c}>{txt(b.label, lang)}</PlaneLabel>
          : <PlaneLabel x={ax + 16} y={Math.min(p, q) + 6} anchor="start" color={c}>{txt(b.label, lang)}</PlaneLabel>)}
      </g>
    })}
    {(scene.fns ?? []).map((g, i) => {
      const at = g.label !== undefined && labelAt(g.f, g.from, g.to)
      return at && <PlaneLabel key={i} x={at.x} y={at.y} anchor={at.anchor} color={toneVar(g.tone, 'accent')}>{txt(g.label, lang)}</PlaneLabel>
    })}
    {wk && <g className="scn-pop">
      {wk.x !== 0 && <PlaneLabel x={(sx(0) + sx(wk.x)) / 2} y={sy(0) + (wk.y > 0 ? 22 : -10)} anchor="middle" color="var(--accent2)">{words(wk.x, es ? 'derecha' : 'right', es ? 'izquierda' : 'left')}</PlaneLabel>}
      {wk.y !== 0 && <PlaneLabel x={sx(wk.x) + (wk.x >= 0 ? 10 : -10)} y={(sy(0) + sy(wk.y)) / 2 + 5} anchor={wk.x >= 0 ? 'start' : 'end'} color="var(--accent2)">{words(wk.y, es ? 'sube' : 'up', es ? 'baja' : 'down')}</PlaneLabel>}
    </g>}
    {st && <g className="scn-pop">
      {Array.from({ length: (st.count ?? 1) + 1 }, (_, i) => <circle key={i} cx={sx(st.x + i * st.run)} cy={sy(st.y + i * st.rise)} r="4" className="scn-stairdot" />)}
      <PlaneLabel x={(sx(st.x) + sx(st.x + st.run)) / 2} y={sy(st.y) + (st.rise > 0 ? 22 : -10)} anchor="middle" color="var(--accent2)">{words(st.run, es ? 'derecha' : 'right', es ? 'izquierda' : 'left')}</PlaneLabel>
      <PlaneLabel x={sx(st.x + st.run) + (st.run > 0 ? 10 : -10)} y={(sy(st.y) + sy(st.y + st.rise)) / 2 + 6} anchor={st.run > 0 ? 'start' : 'end'} color="var(--accent2)">{words(st.rise, es ? 'sube' : 'up', es ? 'baja' : 'down')}</PlaneLabel>
    </g>}
    {tr && ty! >= y0 && ty! <= y1 && <g>
      <circle cx={sx(tr.x)} cy={sy(ty!)} r="7" className="scn-point" fill="var(--accent2)" stroke="var(--card)" />
      <PlaneLabel x={ax + 8} y={sy(ty!) - 8} anchor="start" color="var(--accent2)">{num(ty!)}</PlaneLabel>
    </g>}
    {(scene.points ?? []).map((p, i) => {
      const px = sx(p.x), py = sy(p.y), right = px < 300, c = toneVar(tones[i], 'accent2')
      // A walk that ends at this point has its "down 2" label beside the last stretch, so the point's label goes beyond
      // the walk's end instead (below after a walk down, above after a walk up), kept inside the grid.
      const beyond = wk && wk.y !== 0 && wk.x === p.x && wk.y === p.y
      const ly = beyond ? (wk.y < 0 ? Math.min(py + 24, sy(y0) - 4) : Math.max(py - 14, sy(y1) + 14)) : py - 10
      return <g key={`${p.x},${p.y}`} className="scn-pop">
        <circle cx={px} cy={py} r="7" className="scn-point" fill={p.hollow ? 'var(--card)' : c} stroke={c} />
        {p.label !== undefined && <PlaneLabel x={beyond ? px : px + (right ? 12 : -12)} y={ly} anchor={beyond ? 'middle' : right ? 'start' : 'end'} color={c}>{txt(p.label, lang)}</PlaneLabel>}
      </g>
    })}
    {children?.(fr)}
  </svg>
}

/** Label with a paper halo, as on the legacy plane. */
function PlaneLabel(props: { x: number; y: number; anchor: 'start' | 'middle' | 'end'; color: string; children: ReactNode }) {
  return <text x={props.x} y={props.y} textAnchor={props.anchor} className="scn-label" fill={props.color}>{props.children}</text>
}
