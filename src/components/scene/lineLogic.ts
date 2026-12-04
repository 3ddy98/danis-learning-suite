// Pure logic for the Number Line and Function Machine games (and their scenes): reading inequality lines as sets,
// the configs of every mode, machine pipelines, sequences. Node-testable:
// tests/line-machine.test.mjs.
import type { Example, LText, Param } from '../../types'
import { parseNumber } from '../../assessmentLogic.ts'
import { num } from './logic.ts'

const L = (en: string, es: string): LText => ({ en, es })
const obj = (v: Param): Record<string, Param> => (v && typeof v === 'object' && !Array.isArray(v) ? v as Record<string, Param> : {})
const n = (v: Param, d: number) => (typeof v === 'number' && Number.isFinite(v) ? v : d)
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', SUB = '₀₁₂₃₄₅₆₇₈₉'
/** 2 → ², −1 → ⁻¹. */
export const sup = (k: number) => (k < 0 ? '⁻' : '') + [...String(Math.abs(k))].map(d => SUP[+d] ?? d).join('')
/** a with subscript: a₁₂. */
export const sub = (k: number) => 'a' + [...String(k)].map(d => SUB[+d] ?? d).join('')
/** A value as a fraction when it is one over a whole number or a short fraction (1/4, 3/2), else as a decimal. */
export function frac(v: number): string {
  if (Number.isInteger(v) || Math.abs(v) >= 1) return num(v)
  for (let d = 2; d <= 1000; d++) {
    const t = Math.round(v * d)
    if (Math.abs(v * d - t) < 1e-9) return `${t < 0 ? '−' : ''}${Math.abs(t)}/${d}`
  }
  return num(v)
}

/* ---------- number line: inequality lines as sets ---------- */

export type Rel = '<' | '>' | '≤' | '≥' | '='
const FLIP: Record<Rel, Rel> = { '<': '>', '>': '<', '≤': '≥', '≥': '≤', '=': '=' }
export const flipRel = (r: Rel) => FLIP[r]
export const isRel = (s: string): s is Rel => s in FLIP
/** A ray, an interval or a point. A missing end runs off the line. */
export interface Region { from?: number; to?: number; closedFrom?: boolean; closedTo?: boolean }

const readNum = (s: string) => parseNumber(s.replace(/^\((.*)\)$/, '$1'))
function ray(rel: Rel, v: number): Region {
  switch (rel) {
    case '<': return { to: v, closedTo: false }
    case '≤': return { to: v, closedTo: true }
    case '>': return { from: v, closedFrom: false }
    case '≥': return { from: v, closedFrom: true }
    case '=': return { from: v, to: v, closedFrom: true, closedTo: true }
  }
}

/** What one line of a solve example says, as a set on the line: "x > −5", "−4 ≤ 2x < 4", "x ≤ −2 | x ≥ 8".
 *  The shading is the values of `what`, the side with the letter (so −2x < 10 shades the values −2x can take).
 *  null when the line is not a simple inequality. */
export function readSet(line: string): { what: string; set: Region[] } | null {
  let what = ''
  const set: Region[] = []
  for (const piece of line.split(' | ')) {
    const ts = piece.trim().split(/\s+/)
    const at = ts.flatMap((t, i) => (isRel(t) ? [i] : []))
    if (at.length === 1) {
      const [k] = at, rel = ts[k] as Rel
      const left = ts.slice(0, k).join(' '), right = ts.slice(k + 1).join(' ')
      const r = readNum(right), l = readNum(left)
      if (r !== null && l === null) { set.push(ray(rel, r)); what ||= left }
      else if (l !== null && r === null) { set.push(ray(flipRel(rel), l)); what ||= right }
      else return null
    } else if (at.length === 2) {
      const [i, j] = at
      let a = readNum(ts.slice(0, i).join(' ')), b = readNum(ts.slice(j + 1).join(' '))
      let r1 = ts[i] as Rel, r2 = ts[j] as Rel
      if (a === null || b === null) return null
      if ((r1 === '>' || r1 === '≥') && (r2 === '>' || r2 === '≥')) { [a, b, r1, r2] = [b, a, flipRel(r2), flipRel(r1)] }
      if (!((r1 === '<' || r1 === '≤') && (r2 === '<' || r2 === '≤'))) return null
      set.push({ from: a, to: b, closedFrom: r1 === '≤', closedTo: r2 === '≤' })
      what ||= ts.slice(i + 1, j).join(' ')
    } else return null
  }
  return { what, set }
}

/** Whether t is in the set. */
export const inSet = (set: Region[], t: number) => set.some(r =>
  (r.from === undefined || t > r.from || (t === r.from && !!r.closedFrom)) && (r.to === undefined || t < r.to || (t === r.to && !!r.closedTo)))

/** A whole number inside the set to test with: 0 if it is in, else the nearest whole number inside. */
export function sample(set: Region[]): number | null {
  for (let d = 0; d <= 100; d++) for (const t of [d, -d]) if (inSet(set, t)) return t
  return null
}

/** Every end of the set, left to right, with whether it is closed. */
export function endsOf(set: Region[]): { v: number; closed: boolean }[] {
  const out: { v: number; closed: boolean }[] = []
  for (const r of set) {
    if (r.from !== undefined) out.push({ v: r.from, closed: !!r.closedFrom })
    if (r.to !== undefined && r.to !== r.from) out.push({ v: r.to, closed: !!r.closedTo })
  }
  return out.sort((a, b) => a.v - b.v)
}

/** A both-sides move as a map of the line: new = (old − d)/k. "−3" is d = 3; "÷(−2)" is k = −2; "×3" is k = 1/3. */
export function moveOf(sym: string | undefined): { k: number; d: number } | null {
  const m = /^([+−×÷])\s*\(?\s*([−-]?\d+(?:\.\d+)?(?:\/\d+)?)\s*\)?$/.exec(sym?.trim() ?? '')
  const v = m ? parseNumber(m[2]) : null
  if (!m || v === null || v === 0) return null
  return m[1] === '−' ? { k: 1, d: v } : m[1] === '+' ? { k: 1, d: -v } : m[1] === '÷' ? { k: v, d: 0 } : { k: 1 / v, d: 0 }
}

/** |x − 3|, |x + 2|, |x|; with a value put in for x: |8 − 3|. */
export const absText = (c: number, x = 'x') => (c === 0 ? `|${x}|` : `|${x} ${c < 0 ? '+' : '−'} ${num(Math.abs(c))}|`)

/* ---------- number line configs ---------- */

export type Region3 = 'eq' | 'inside' | 'outside'
export type LineConfig = { min: number; max: number } & (
  | { mode: 'place'; targets: number[]; distance: boolean }
  | { mode: 'inequality'; rel: Rel; value: number }
  | { mode: 'solve'; example: Example }
  | { mode: 'interval'; from: number; to: number; closedFrom: boolean; closedTo: boolean }
  | { mode: 'abs'; center: number; dist: number; region: Region3; strict: boolean })

/** A game config as one of its modes (docs/BUILD-PLAN.md section 6). */
export function lineConfig(p: Record<string, Param>): LineConfig {
  const min = n(p.min, -10), max = n(p.max, 10)
  const mode = String(p.mode ?? 'place')
  const rel = (v: Param, d: Rel): Rel => (typeof v === 'string' && isRel(v) && v !== '=' ? v : d)
  switch (mode) {
    case 'inequality': return { mode: 'inequality', min, max, rel: rel(p.rel, '>'), value: n(p.value, 0) }
    case 'solve': {
      const ex = obj(p.example) as unknown as Example
      return { mode: 'solve', min, max, example: Array.isArray(ex.steps) && typeof ex.start === 'string' ? ex : { title: L('', ''), start: 'x > 0', steps: [], answer: L('', '') } }
    }
    case 'interval':
      return { mode: 'interval', min, max, from: n(p.from, 0), to: n(p.to, 1), closedFrom: p.closedFrom !== false, closedTo: p.closedTo !== false }
    case 'abs': {
      const region = p.region === 'inside' || p.region === 'outside' ? p.region : 'eq'
      return { mode: 'abs', min, max, center: n(p.center, 0), dist: Math.abs(n(p.dist, 1)), region, strict: p.strict === true }
    }
    default: {
      const targets = (Array.isArray(p.targets) ? p.targets : []).filter((t): t is number => typeof t === 'number')
      return { mode: 'place', min, max, targets: targets.length ? targets : [0], distance: p.distance === true }
    }
  }
}

/** The inequality an `abs` game asks for: |x − 3| ≥ 5. */
export function absLine(c: { center: number; dist: number; region: Region3; strict: boolean }) {
  const rel = c.region === 'eq' ? '=' : c.region === 'inside' ? (c.strict ? '<' : '≤') : (c.strict ? '>' : '≥')
  return `${absText(c.center)} ${rel} ${num(c.dist)}`
}

/* ---------- function machine ---------- */

export type Op = [string, number]
const ALIAS: Record<string, string> = { '-': '−', '*': '×', x: '×', '/': '÷', '+': '+', '−': '−', '×': '×', '÷': '÷', '^': '^' }
/** A list of ops from a config, with ASCII look-alikes accepted. */
export function readOps(v: Param): Op[] {
  return (Array.isArray(v) ? v : []).flatMap(o => (Array.isArray(o) && typeof o[1] === 'number' && ALIAS[String(o[0])] ? [[ALIAS[String(o[0])], o[1]] as Op] : []))
}
export function apply([s, k]: Op, x: number): number {
  const r = s === '+' ? x + k : s === '−' ? x - k : s === '×' ? x * k : s === '÷' ? x / k : x ** k
  return Math.round(r * 1e9) / 1e9
}
/** The value after each box: [input, after op 1, after op 2, …]. */
export const run = (ops: Op[], x: number) => ops.reduce((vs, o) => [...vs, apply(o, vs[vs.length - 1])], [x])
/** An op as a card: ×3, −2, ÷2, ². */
export const opText = ([s, k]: Op) => (s === '^' ? sup(k) : `${s}${s === '×' || s === '÷' ? (k < 0 ? `(${num(k)})` : num(k)) : num(k)}`)

/** The rule of a pipeline as a learner writes it: 4x − 3, 3(x + 2), x/2, (x + 1)², 5. */
export function ruleText(ops: Op[]): string {
  let s = 'x', kind: 'x' | 'mono' | 'sum' | 'num' | 'other' = 'x', c = 1, v = 0
  for (const [o, k] of ops) {
    if (kind === 'num') { v = apply([o, k], v); s = num(v); continue }
    if (o === '×' || (o === '÷' && (kind === 'x' || kind === 'mono') && Number.isInteger(c / k))) {
      if (kind === 'x' || kind === 'mono') {
        c = o === '×' ? c * k : c / k
        if (c === 0) { kind = 'num'; v = 0; s = '0' } else { kind = 'mono'; s = c === 1 ? 'x' : c === -1 ? '−x' : `${num(c)}x` }
      } else { s = `${num(k)}(${s})`; kind = 'other' }
    } else if (o === '÷') { s = kind === 'x' || kind === 'mono' ? `${s}/${num(k)}` : `(${s})/${num(k)}`; kind = 'other' }
    else if (o === '^') { s = kind === 'x' ? `x${sup(k)}` : `(${s})${sup(k)}`; kind = 'other' }
    else { const m = o === '+' ? k : -k; s = `${s} ${m < 0 ? '−' : '+'} ${num(Math.abs(m))}`; kind = 'sum' }
  }
  return s
}
/** The rule with a value put in, for a check row: 4x − 3 at 2 is 4(2) − 3. */
export function ruleAt(rule: string, v: number): string {
  const p = `(${num(v)})`
  return rule.replace(/(\d)x/g, `$1${p}`).replace(/−x/g, `−${p}`).replace(/x/g, v < 0 ? p : num(v))
}
/** Two pipelines that give the same output for every one of `xs`. */
export const sameRule = (a: Op[], b: Op[], xs: number[]) => xs.every(x => Math.abs(run(a, x).at(-1)! - run(b, x).at(-1)!) < 1e-9)

export type MachineSpec = { ops: Op[] } | { const: number } | { multi: true }
export type MachineConfig =
  | { mode: 'discover' | 'notation'; ops: Op[]; cards: Op[]; name: string }
  | { mode: 'relation'; machines: MachineSpec[] }
  | { mode: 'sequence'; kind: 'arith' | 'geom'; a1: number; step: number; classify: boolean }
  | { mode: 'power'; base: number; from: number; to: number }
  | { mode: 'growth'; start: number; rate: number; years: number }

const uniq = (ops: Op[]) => ops.filter((o, i) => ops.findIndex(q => q[0] === o[0] && q[1] === o[1]) === i)

/** A game config as one of its modes (docs/BUILD-PLAN.md section 6). */
export function machineConfig(p: Record<string, Param>): MachineConfig {
  const mode = String(p.mode ?? 'discover')
  switch (mode) {
    case 'relation': {
      const ms = (Array.isArray(p.machines) ? p.machines : []).map(obj).flatMap((m): MachineSpec[] =>
        m.multi === true ? [{ multi: true }] : typeof m.const === 'number' ? [{ const: m.const }] : readOps(m.ops).length ? [{ ops: readOps(m.ops) }] : [])
      return { mode, machines: ms.length ? ms : [{ ops: [['×', 2], ['+', 1]] }, { multi: true }] }
    }
    case 'sequence': {
      const kind = p.kind === 'geom' ? 'geom' : 'arith'
      return { mode, kind, a1: n(p.a1, 1), step: kind === 'geom' ? n(p.r, 2) : n(p.d, 1), classify: p.classify === true }
    }
    case 'power': return { mode, base: n(p.base, 2), from: n(p.from, 3), to: n(p.to, -2) }
    case 'growth':
      return { mode, start: n(p.start, 100), rate: n(p.rate, 0.05), years: Math.max(1, Math.round(n(p.years, 5))) }
    default: {
      const ops = readOps(p.ops)
      return { mode: mode === 'notation' ? 'notation' : 'discover', ops, cards: uniq([...ops, ...readOps(p.cards)]), name: typeof p.name === 'string' ? p.name : mode === 'notation' ? 'f' : '' }
    }
  }
}

/* ---------- step machines: sequences, powers, growth ---------- */

/** The machine that makes each value from the one before, for a sequence or a power that counts down. */
export const stepOp = (kind: 'arith' | 'geom' | 'power', k: number): Op =>
  kind === 'arith' ? (k < 0 ? ['−', -k] : ['+', k])
    : kind === 'power' ? ['÷', k]
      : k > 0 && k < 1 && Number.isInteger(1 / k) ? ['÷', 1 / k] : ['×', k]

/** Cards for building a step machine: the right one plus tempting wrong ones (one that fits only the first step). */
export function stepCards(kind: 'arith' | 'geom' | 'power', first: number, k: number): Op[] {
  const right = stepOp(kind, k)
  const wrong: Op[] = kind === 'arith' ? [['×', Math.abs(k) > 1 ? Math.abs(k) : 2], right[0] === '+' ? ['−', k] : ['+', -k], ['+', first]]
    : kind === 'power' ? [['−', k], ['×', k]]
      : [['+', apply(right, first) - first], ['×', k + 1]]
  const cards = uniq([right, ...wrong])
  // A stable order, so the right card is not always first.
  const at = Math.abs(Math.round(first + k)) % cards.length
  return [...cards.slice(1, at + 1), cards[0], ...cards.slice(at + 1)]
}

/** The first shown step a card gets wrong, as [from, wrong value, right value]; null if it fits every step. */
export function cardMiss(card: Op, shown: number[]): [number, number, number] | null {
  for (let i = 0; i + 1 < shown.length; i++) {
    const got = apply(card, shown[i])
    if (Math.abs(got - shown[i + 1]) > 1e-9) return [shown[i], got, shown[i + 1]]
  }
  return null
}

export const term = (kind: 'arith' | 'geom', a1: number, k: number, i: number) => Math.round((kind === 'arith' ? a1 + (i - 1) * k : a1 * k ** (i - 1)) * 1e9) / 1e9

/** Rules for the nth term to choose from: the right one and two tempting wrong ones, each with what it gives. */
export function nthRules(kind: 'arith' | 'geom', a1: number, k: number): { text: string; at: (i: number) => number; right: boolean }[] {
  const A = num(a1), K = k < 0 ? `(${num(k)})` : frac(k).includes('/') ? `(${frac(k)})` : num(k)
  const plus = (c: number, rest: string) => (c < 0 ? ` − ${num(-c)}${rest}` : ` + ${num(c)}${rest}`)
  const cands = kind === 'arith'
    ? [{ text: `aₙ = ${A}${plus(k, '(n − 1)')}`, at: (i: number) => a1 + k * (i - 1), right: true },
      { text: `aₙ = ${A}${plus(k, 'n')}`, at: (i: number) => a1 + k * i, right: false },
      { text: `aₙ = ${A}n${plus(k, '')}`, at: (i: number) => a1 * i + k, right: false },
      { text: `aₙ = ${num(k)}n`, at: (i: number) => k * i, right: false }]
    : [{ text: `aₙ = ${A}·${K}ⁿ⁻¹`, at: (i: number) => a1 * k ** (i - 1), right: true },
      { text: `aₙ = ${A}·${K}ⁿ`, at: (i: number) => a1 * k ** i, right: false },
      { text: `aₙ = ${A}${plus(k, '(n − 1)')}`, at: (i: number) => a1 + k * (i - 1), right: false },
      { text: `aₙ = ${K}ⁿ⁻¹`, at: (i: number) => k ** (i - 1), right: false }]
  const right = cands[0]
  const differs = (c: typeof right) => [1, 2, 3, 4].some(i => Math.abs(c.at(i) - right.at(i)) > 1e-9)
  const wrong = cands.slice(1).filter(differs).filter((c, i, all) => all.findIndex(q => [1, 2, 3, 4].every(j => Math.abs(q.at(j) - c.at(j)) < 1e-9)) === i).slice(0, 2)
  const out = [right, ...wrong]
  const at = Math.abs(Math.round(a1 * 3 + k)) % out.length
  return [...out.slice(1, at + 1), right, ...out.slice(at + 1)]
}

/** The first n where a rule gives the wrong term, with both values. */
export function ruleMiss(rule: { at: (i: number) => number }, kind: 'arith' | 'geom', a1: number, k: number): [number, number, number] | null {
  for (let i = 1; i <= 6; i++) {
    const want = term(kind, a1, k, i), got = Math.round(rule.at(i) * 1e9) / 1e9
    if (Math.abs(got - want) > 1e-9) return [i, got, want]
  }
  return null
}

/** Whether a typed prediction matches: exactly (1/4 and 0.25 both work), or rounded to the cent when `cents`. */
export function matches(typed: string, v: number, cents = false): boolean {
  const t = parseNumber(typed)
  return t !== null && (Math.abs(t - v) < 1e-9 || (cents && Math.abs(t - Math.round(v * 100) / 100) < 1e-9))
}
