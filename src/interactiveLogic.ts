// Pure maths behind the interactive engines and lesson figures (no React), so Node can test it.

export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))
export const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b))

/** A number with a typographic minus sign: −5. */
export const fmt = (n: number) => (n < 0 ? `−${-n}` : String(n))

/** A coefficient times a variable: 3x, x, −x, −2x, 0. */
export function term(coef: number, v = 'x') {
  if (coef === 0) return '0'
  if (coef === 1) return v
  if (coef === -1) return `−${v}`
  return `${fmt(coef)}${v}`
}

/** mx + b written the way a person would: 2x + 1, −x + 3, x − 2, 3x, 4, 0. */
export function linear(m: number, b: number, v = 'x') {
  if (m === 0) return fmt(b)
  if (b === 0) return term(m, v)
  return `${term(m, v)} ${b < 0 ? '−' : '+'} ${Math.abs(b)}`
}

/** Arrow keys (Right/Up = more), Home and End for a slider-like handle; null when the key is not one of them. */
export function keyStep(key: string, v: number, lo: number, hi: number): number | null {
  if (key === 'ArrowRight' || key === 'ArrowUp') return Math.min(hi, v + 1)
  if (key === 'ArrowLeft' || key === 'ArrowDown') return Math.max(lo, v - 1)
  if (key === 'Home') return lo
  if (key === 'End') return hi
  return null
}

/** Long number lines label every 2nd (or, on a phone, every 5th) tick so the labels stay large enough to read. */
export function labelStep(min: number, max: number, narrow = false) {
  const n = max - min
  return narrow ? (n > 16 ? 5 : n > 8 ? 2 : 1) : (n > 12 ? 2 : 1)
}

/** The inequality a boundary, an end type and a shading direction describe. */
export const ineqSymbol = (dir: 'left' | 'right', closed: boolean) => (dir === 'right' ? (closed ? '≥' : '>') : (closed ? '≤' : '<'))

/** Where two lines cross, or null when they are parallel. */
export function crossing(m1: number, b1: number, m2: number, b2: number) {
  if (m1 === m2) return null
  const x = (b2 - b1) / (m1 - m2)
  return { x, y: m1 * x + b1 }
}

/** An x near the right edge of a ±r window where the line is still comfortably inside, for placing its label. */
export function labelX(m: number, b: number, r: number) {
  for (let x = r - 1.5; x >= -r + 1; x -= 0.25) if (Math.abs(m * x + b) <= r - 1) return x
  return 0
}

export type BalanceOp = 'gather' | 'subtract' | 'divide'
export interface BalanceStage {
  left: string[] // the terms on each pan
  right: string[]
  value: number // what each side weighs when x is the solution
  op?: BalanceOp // the step that turns this stage into the next one
}

/** The states of a·x + b = a2·x + c on the way to x = solution: gather x-terms, subtract the constant, divide. */
export function balanceStages(a: number, b: number, c: number, a2 = 0) {
  const k = a - a2
  const x = (c - b) / k
  const left = (coef: number, withB: boolean) => [term(coef), ...(withB && b ? [fmt(b)] : [])]
  const stages: BalanceStage[] = [{ left: left(a, true), right: a2 ? [term(a2), fmt(c)] : [fmt(c)], value: a * x + b }]
  const push = (op: BalanceOp, s: BalanceStage) => { stages[stages.length - 1].op = op; stages.push(s) }
  if (a2) push('gather', { left: left(k, true), right: [fmt(c)], value: c })
  if (b) push('subtract', { left: left(k, false), right: [fmt(c - b)], value: c - b })
  if (k !== 1) push('divide', { left: ['x'], right: [fmt(x)], value: x })
  return { stages, x, k }
}

/** Share x-tiles and unit tiles out into k groups: what each group gets, what is left over, and whether it splits evenly. */
export function splitTiles(x: number, u: number, k: number) {
  return { each: { x: Math.floor(x / k), u: Math.floor(u / k) }, rest: { x: x % k, u: u % k }, even: x % k === 0 && u % k === 0 }
}
