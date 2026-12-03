// Pure plane maths for the plane scene and the Graph Lab: the window, game configs, fits, parabola features,
// inequalities and the maths lines the lab writes. Type-only imports apart from ./logic.ts, so `node --test` can load it.
import type { Fn, Lang, Param, Scene, Tone } from '../../types'
import { fnAt, num, txt } from './logic.ts'

export type XY = [number, number]
export type Rel = '<' | '≤' | '>' | '≥'
export type Family = 'line' | 'exp' | 'quad'

/* ---------- the window ---------- */

/** Plot edges in SVG units (the viewBox is 400 × 400). */
export const A = 24, B = 376

/** Grid spacing that keeps about 6–14 lines across a range. */
export const niceStep = (span: number) => [1, 2, 5, 10, 20, 25, 50, 100, 200, 500, 1000].find(s => span / s <= 14) ?? 1000

/** World ↔ SVG for a window: sx, sy place a point; ix, iy read one back from the pointer. */
export function frame(x: XY = [-6, 6], y: XY = [-6, 6]) {
  const [x0, x1] = x, [y0, y1] = y
  return {
    x0, x1, y0, y1,
    sx: (v: number) => A + ((v - x0) / (x1 - x0)) * (B - A),
    sy: (v: number) => B - ((v - y0) / (y1 - y0)) * (B - A),
    ix: (px: number) => x0 + ((px - A) / (B - A)) * (x1 - x0),
    iy: (py: number) => y0 + ((B - py) / (B - A)) * (y1 - y0),
  }
}
export type Frame = ReturnType<typeof frame>

/** A window that shows every value with a margin: ±6 when they fit in it, else a padded range on nice steps, with 0. */
export function fitRange(vs: number[]): XY {
  if (vs.every(v => Math.abs(v) <= 6)) return [-6, 6]
  const lo = Math.min(0, ...vs), hi = Math.max(0, ...vs), pad = (hi - lo) * 0.08, s = niceStep(hi - lo)
  return [Math.floor((lo - pad) / s) * s, Math.ceil((hi + pad) / s) * s]
}

/* ---------- game configs (docs/BUILD-PLAN.md section 6) ---------- */

export type GraphMode =
  | { mode: 'point'; x: number; y: number }
  | { mode: 'line'; target: Fn; start: Fn; handles: 'intercept' | 'anchor'; anchor?: XY; stairs?: boolean }
  | { mode: 'system'; fixed: Fn; target: Fn; start: Fn }
  | { mode: 'tracer'; f: Fn; xs: number[] }
  | { mode: 'segments'; path: XY[]; ask: 'domain' | 'range' | 'both'; increasing?: boolean }
  | { mode: 'shade'; ineqs: { f: Fn; rel: Rel }[]; point?: boolean }
  | { mode: 'fit'; points: XY[]; families: Family[]; tolerance: number }
  | { mode: 'curve'; target: Fn; start: Fn; sliders: string[]; points?: XY[] }
  | { mode: 'trace'; f: Fn; ask: 'max' | 'min'; panel?: 'rectangle' }
  | { mode: 'discriminant'; start: Fn }
export type GraphCfg = GraphMode & { win: { x: XY; y: XY } }

const n = (v: Param, d = 0) => (typeof v === 'number' ? v : d)
const line = (m: number, b: number): Fn => ({ type: 'line', m, b })

/** The config in its new shape. Part 1's old configs still work: { mode: 'point', targetX, targetY } and
 *  { targetM, targetB, m, b, fixedM?, fixedB? } (a line to match; with fixedM, a second line to cross). */
export function graphCfg(p: Record<string, Param>): GraphCfg {
  const range = (v: Param) => (Array.isArray(v) && v.length === 2 ? v as XY : undefined)
  let c: GraphMode
  if (p.mode === 'point') c = { mode: 'point', x: n(p.x, n(p.targetX, 3)), y: n(p.y, n(p.targetY, 2)) }
  else if (p.mode === undefined) {
    const target = line(n(p.targetM, n(p.target, 2)), n(p.targetB)), start = line(n(p.m, 1), n(p.b))
    c = typeof p.fixedM === 'number' ? { mode: 'system', fixed: line(p.fixedM, n(p.fixedB)), target, start } : { mode: 'line', target, start, handles: 'intercept', stairs: true }
  } else c = p as unknown as GraphMode
  // What must be on screen decides the window when the config gives none.
  const pts: XY[] = c.mode === 'fit' || c.mode === 'curve' ? [...(c.points ?? [])]
    : c.mode === 'segments' ? c.path
    : c.mode === 'tracer' ? c.xs.map(x => [x, fnAt(c.f, x)])
    : c.mode === 'trace' ? [...zerosOf(c.f).map(x => [x, 0] as XY), vertexOf(c.f) ?? [0, 0]] : []
  if (c.mode === 'curve') { const v = vertexOf(c.target); if (v) pts.push(v) }
  return { ...c, win: { x: range(p.x) ?? fitRange(pts.map(q => q[0])), y: range(p.y) ?? fitRange(pts.map(q => q[1])) } } as GraphCfg
}

/* ---------- functions ---------- */

const round = (v: number) => Math.round(v * 1e9) / 1e9

/** a, b, c of a parabola in any form; null for other functions. */
export function toQuad(f: Fn): { a: number; b: number; c: number } | null {
  switch (f.type) {
    case 'quad': return { a: f.a, b: f.b, c: f.c }
    case 'vertex': return { a: f.a, b: round(-2 * f.a * f.h), c: round(f.a * f.h * f.h + f.k) }
    case 'factored': return { a: f.a, b: round(-f.a * (f.p + f.q)), c: round(f.a * f.p * f.q) }
    default: return null
  }
}

/** The turning point of a parabola or a V; null for lines and exponentials. */
export function vertexOf(f: Fn): XY | null {
  if (f.type === 'vertex' || f.type === 'abs') return [f.h, f.k]
  const q = toQuad(f)
  if (!q || !q.a) return null
  const h = round(-q.b / (2 * q.a))
  return [h, round(fnAt(f, h))]
}

/** Where the graph meets the x-axis, left to right. */
export function zerosOf(f: Fn): number[] {
  if (f.type === 'line') return f.m ? [round(-f.b / f.m)] : []
  if (f.type === 'exp') return []
  if (f.type === 'abs') { const d = -f.k / f.a; return d < 0 ? [] : d === 0 ? [f.h] : [round(f.h - d), round(f.h + d)] }
  const q = toQuad(f)!, D = disc(f)!
  if (D < -1e-9) return []
  if (Math.abs(D) <= 1e-9) return [round(-q.b / (2 * q.a))]
  const r = Math.sqrt(D)
  return [(-q.b - r) / (2 * q.a), (-q.b + r) / (2 * q.a)].map(round).sort((u, v) => u - v)
}

/** The discriminant b² − 4ac of a parabola. */
export function disc(f: Fn): number | null {
  const q = toQuad(f)
  return q && round(q.b * q.b - 4 * q.a * q.c)
}

/** Two functions draw the same graph (checked at many inputs, so y = (x − 1)(x − 3) equals y = x² − 4x + 3). */
export const sameFn = (f: Fn, g: Fn) => [-5, -3, -1.5, -0.5, 0, 0.5, 1, 2, 3.5, 5].every(x => Math.abs(fnAt(f, x) - fnAt(g, x)) < 1e-6)

/** The crossing of two lines, or null when they are parallel or the same. */
export function crossAt(f: Fn, g: Fn): XY | null {
  if (f.type !== 'line' || g.type !== 'line' || f.m === g.m) return null
  const x = round((g.b - f.b) / (f.m - g.m))
  return [x, round(f.m * x + f.b)]
}

/* ---------- the parameters a learner moves ---------- */

/** How far one press moves each parameter. An exponential's base moves in tenths. */
export const stepOf = (f: Fn, key: string) => (f.type === 'exp' && key === 'b' ? 0.1 : key === 'a' ? 0.5 : 1)

export type Nudge = { f: Fn; skipped?: boolean } | { refuse: 'edge' | 'base' }
/** One press on a parameter: by `d` steps, inside [lo, hi]. a skips 0 (no x² term, no growth); a base stays above 0. */
export function nudge(f: Fn, key: string, d: number, lo: number, hi: number, step = stepOf(f, key)): Nudge {
  const cur = (f as unknown as Record<string, number>)[key]
  let v = round(Math.round((cur + d * step) / step) * step)
  let skipped = false
  if (key === 'a' && v === 0) { v = round(v + d * step); skipped = true }
  if (f.type === 'exp' && key === 'b' && v <= 0) return { refuse: 'base' }
  if (v < lo - 1e-9 || v > hi + 1e-9) return { refuse: 'edge' }
  return { f: { ...f, [key]: v } as Fn, skipped }
}

/** f with one parameter set (used by drag handles); null when it would be invalid. */
export function setParam(f: Fn, key: string, v: number): Fn | null {
  if (key === 'a' && v === 0) return null
  if (f.type === 'exp' && key === 'b' && v <= 0) return null
  return { ...f, [key]: round(v) } as Fn
}

/* ---------- fitting data ---------- */

/** The typical vertical gap from the points to f: the square root of the mean squared residual. */
export const rms = (pts: XY[], f: Fn) => Math.sqrt(pts.reduce((s, [x, y]) => s + (y - fnAt(f, x)) ** 2, 0) / pts.length)

/** How many points sit above f, below it, and on it. */
export function split(pts: XY[], f: Fn) {
  const r = pts.map(([x, y]) => y - fnAt(f, x))
  return { above: r.filter(v => v > 1e-9).length, below: r.filter(v => v < -1e-9).length, on: r.filter(v => Math.abs(v) <= 1e-9).length }
}

/** Where each family starts when the learner picks it. */
export const FAMILY: Record<Family, Fn> = { line: line(1, 0), exp: { type: 'exp', a: 1, b: 2 }, quad: { type: 'quad', a: 1, b: 0, c: 0 } }
export const famKeys = (f: Fn) => (f.type === 'line' ? ['m', 'b'] : f.type === 'exp' ? ['a', 'b'] : ['a', 'b', 'c'])
/** Steps for a fit: a line's m and b move in quarters, so a learner can slide it between scattered points. */
export const fitStep = (f: Fn, key: string) => (f.type === 'line' ? 0.25 : stepOf(f, key))

/** The smallest error a learner can reach with one family on the slider grid (coefficients within ±lim). */
export function bestOnGrid(pts: XY[], fam: Family, lim: { coef: number; y: XY }): number {
  const grid = (lo: number, hi: number, s: number) => Array.from({ length: Math.round((hi - lo) / s) + 1 }, (_, i) => round(lo + i * s))
  const coefs = (s: number) => grid(-lim.coef, lim.coef, s)
  let best = Infinity
  const at = (f: Fn) => { best = Math.min(best, rms(pts, f)) }
  if (fam === 'line') for (const m of coefs(0.25)) for (const b of grid(lim.y[0], lim.y[1], 0.25)) at(line(m, b))
  if (fam === 'exp') for (const a of coefs(0.5)) for (const b of grid(0.1, 4, 0.1)) at({ type: 'exp', a, b })
  if (fam === 'quad') for (const a of coefs(0.5)) for (const b of coefs(1)) for (const c of grid(lim.y[0], lim.y[1], 1)) at({ type: 'quad', a, b, c })
  return best
}

/* ---------- regions ---------- */

export const holds = (rel: Rel, l: number, r: number) => (rel === '<' ? l < r : rel === '≤' ? l <= r + 1e-9 : rel === '>' ? l > r : l >= r - 1e-9)
/** The side of the boundary an inequality y rel f(x) keeps, and whether its boundary is left out (dashed). */
export const keeps = (rel: Rel): 'above' | 'below' => (rel === '>' || rel === '≥' ? 'above' : 'below')
export const strict = (rel: Rel) => rel === '<' || rel === '>'
export function sideOf(f: Fn, x: number, y: number): 'above' | 'below' | 'on' {
  const d = y - fnAt(f, x)
  return Math.abs(d) < 1e-9 ? 'on' : d > 0 ? 'above' : 'below'
}

/** A path's domain and range: [least, greatest] of its x and of its y. */
export function extent(path: XY[]) {
  const xs = path.map(p => p[0]), ys = path.map(p => p[1])
  return { x: [Math.min(...xs), Math.max(...xs)] as XY, y: [Math.min(...ys), Math.max(...ys)] as XY }
}
/** The pieces of a path that go up from left to right (by index of their first point). */
export const rising = (path: XY[]) => path.slice(1).flatMap((q, i) => ((q[1] - path[i][1]) * (q[0] - path[i][0]) > 0 ? [i] : []))
/** Rising pieces joined into x-intervals: pieces 0 and 1 rising together give one interval. */
export function intervals(path: XY[], pieces: number[]): XY[] {
  const out: XY[] = []
  for (const i of [...pieces].sort((u, v) => u - v)) {
    const [a, b] = [path[i][0], path[i + 1][0]].sort((u, v) => u - v)
    const last = out[out.length - 1]
    if (last && Math.abs(last[1] - a) < 1e-9) last[1] = b
    else out.push([a, b])
  }
  return out
}

/* ---------- maths lines ---------- */

const sup = (v: number) => (Number.isInteger(v) ? String(v).replace('-', '⁻').replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]) : `^${num(v)}`)
const lead = (a: number) => (a === 1 ? '' : a === -1 ? '−' : num(a))
const plus = (k: number) => (k === 0 ? '' : k < 0 ? ` − ${num(-k)}` : ` + ${num(k)}`)
/** v − h written out: x − 3, x + 1, x. */
const less = (v: string, h: number) => (h === 0 ? v : h < 0 ? `${v} + ${num(-h)}` : `${v} − ${num(h)}`)

/** The right side of f with x replaced by v, for the check row: 4(2) − 5, −(−1)² + 2(−1) + 3, (3 + 1)(3 − 3). */
export function fnSub(f: Fn, v: number): string {
  // Terms [coefficient, power of x]: a bare value only when the coefficient is ±1 and the value is not negative.
  const terms = (ts: [number, '' | '¹' | '²'][]) => {
    const nz = ts.filter(([c]) => c !== 0)
    if (!nz.length) return '0'
    return nz.map(([c, pow], i) => {
      const k = Math.abs(c), p = pow === '²' ? '²' : ''
      // −x at 0 reads −(0), not −0.
      const body = !pow ? num(k) : k === 1 ? (v < 0 || (i === 0 && c < 0) ? `(${num(v)})${p}` : `${num(v)}${p}`) : `${num(k)}(${num(v)})${p}`
      return i === 0 ? (c < 0 ? `−${body}` : body) : `${c < 0 ? ' − ' : ' + '}${body}`
    }).join('')
  }
  switch (f.type) {
    case 'line': return terms([[f.m, '¹'], [f.b, '']])
    case 'quad': return terms([[f.a, '²'], [f.b, '¹'], [f.c, '']])
    case 'vertex': return `${lead(f.a)}(${less(num(v), f.h)})²${plus(f.k)}`
    case 'factored': return `${lead(f.a)}(${less(num(v), f.p)})(${less(num(v), f.q)})`
    case 'exp': return `${f.a === 1 ? '' : `${num(f.a)}·`}${num(f.b)}${sup(v)}`
    case 'abs': return `${lead(f.a)}|${less(num(v), f.h)}|${plus(f.k)}`
  }
}

/** Point-slope form through (x0, y0) with slope m: y − 3 = 4(x − 2). */
export function pointSlope(m: number, [x0, y0]: XY): string {
  const right = m === 0 ? '0' : x0 === 0 ? `${lead(m)}x` : `${num(m)}(${less('x', x0)})`
  return `${less('y', y0)} = ${right}`
}

/** Standard form Ax + By = C with whole numbers and A ≥ 0: 4x − y = 5, x + y = 3, y = 2. */
export function standardForm(m: number, b: number): string {
  const d = [1, 2, 3, 4, 5, 6, 8, 10].find(k => Number.isInteger(round(m * k)) && Number.isInteger(round(b * k))) ?? 1
  const s = -m < 0 ? -1 : 1 // −m·x + y = b, scaled to whole numbers, with A ≥ 0
  const ts: [number, string][] = [[round(-m * d * s), 'x'], [d * s, 'y']]
  const left = ts.filter(([k]) => k !== 0).map(([k, v], i) => {
    const mag = Math.abs(k) === 1 ? v : `${num(Math.abs(k))}${v}`
    return i === 0 ? (k < 0 ? `−${mag}` : mag) : `${k < 0 ? ' − ' : ' + '}${mag}`
  }).join('')
  return `${left} = ${num(round(b * d * s))}`
}

/** An interval of x or y: −4 ≤ x ≤ 5 (or with <). */
export const between = ([a, b]: XY, v: string, open = false) => `${num(a)} ${open ? '<' : '≤'} ${v} ${open ? '<' : '≤'} ${num(b)}`

/* ---------- text alternatives for the new scene parts ---------- */

type PlaneS = Extract<Scene, { kind: 'plane' }>

/** Each point's tone. Points with none are amber, unless they sit (within `near`) on curves of two or more tones: then
 *  each takes the tone of the one curve it is on, so two point sets tell apart. A lone highlighted point (a vertex)
 *  stays amber, and so does a scatter beside a fitted line; a point on two curves stays amber too. */
export function pointTones(pts: NonNullable<PlaneS['points']>, fns: NonNullable<PlaneS['fns']>, near: number): Tone[] {
  const on = pts.map(p => p.tone ? [] : [...new Set(fns.filter(g => !g.ghost && p.x >= (g.from ?? -Infinity) && p.x <= (g.to ?? Infinity)
    && Math.abs(fnAt(g.f, p.x) - p.y) <= near).map(g => g.tone ?? 'accent'))])
  const sets = new Set(on.filter(t => t.length === 1).map(t => t[0]))
  const split = sets.size > 1 && pts.every((p, i) => p.tone || on[i].length)
  return pts.map((p, i) => p.tone ?? (split && on[i].length === 1 ? on[i][0] : 'accent2'))
}

/** Sentences for shade, trace, residuals and brackets, added to the plane's generated description. */
export function describeMore(s: PlaneS, lang: Lang): string {
  const es = lang === 'es', out: string[] = []
  const side = (w: 'above' | 'below') => (es ? (w === 'above' ? 'por encima de' : 'por debajo de') : w)
  for (const sh of s.shade ?? []) out.push(es ? `Sombreado ${side(sh.side)} la gráfica.` : `Shaded ${side(sh.side)} the graph.`)
  if (s.trace) {
    const y = fnAt(s.trace.f, s.trace.x)
    out.push(es ? `Un punto sobre la curva en x = ${num(s.trace.x)}; su valor, ${num(y)}, se lee en el eje y.` : `A point on the curve at x = ${num(s.trace.x)}; its value, ${num(y)}, is read across on the y-axis.`)
  }
  if (s.residuals && s.points?.length) {
    const c = split(s.points.map(p => [p.x, p.y]), s.residuals)
    out.push(es ? `Barras verticales de cada punto a la gráfica: ${c.above} puntos por encima y ${c.below} por debajo.` : `Vertical sticks from each point to the graph: ${c.above} points above it and ${c.below} below.`)
  }
  for (const b of s.brackets ?? []) {
    const what = b.axis === 'x' ? (es ? 'el eje x' : 'the x-axis') : (es ? 'el eje y' : 'the y-axis')
    const label = b.label !== undefined ? ` (${txt(b.label, lang)})` : ''
    out.push(es ? `Corchete sobre ${what} de ${num(b.from)} a ${num(b.to)}${label}.` : `Bracket on ${what} from ${num(b.from)} to ${num(b.to)}${label}.`)
  }
  return out.join(' ')
}
