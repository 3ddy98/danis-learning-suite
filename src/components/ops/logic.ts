// Pure Ladder logic: how a maths line splits into tokens, sides, branches and systems, and where a move acts.
// Type-only imports, so `node --test` can load it.
import type { ExampleStep, LText, OpKind } from '../../types'

export type Range = [number, number]
export type TokKind = 'rel' | 'op' | 'term'
export interface Tok { text: string; at: number; kind: TokKind }
/** A piece of a line (a branch or one equation of a system) and where it starts in the line. */
export interface Piece { text: string; at: number }

const REL = new Set(['=', '<', '>', '≤', '≥', '≠', '≈'])
const OP = new Set(['+', '−', '-', '×', '÷', '·', '±', '∓', '→'])

/** Whitespace tokens of `line`, with offsets counted from `base`. */
export function toks(line: string, base = 0): Tok[] {
  return [...line.matchAll(/\S+/g)].map(m => ({ text: m[0], at: base + m.index, kind: REL.has(m[0]) ? 'rel' : OP.has(m[0]) ? 'op' : 'term' }))
}

/** CSS class by role: letters and x-terms teal, numbers amber; plain arithmetic (a line with no letters) stays ink. */
export const tone = (t: Tok, coloured: boolean) => t.kind !== 'term' ? `ops-${t.kind}` : !coloured ? '' : /[A-Za-z]/.test(t.text) ? 'ops-var' : 'ops-num'

/** The left side, the first relation (=, <, ≤ …) and the right side; rel is null for an expression. */
export function sides(ts: Tok[]): { left: Tok[]; rel: Tok | null; right: Tok[] } {
  const k = ts.findIndex(t => t.kind === 'rel')
  return k < 0 ? { left: [], rel: null, right: ts } : { left: ts.slice(0, k), rel: ts[k], right: ts.slice(k + 1) }
}

/** The branches of a `split` line ("x = 8 | x = −2"); a plain line is one branch. */
export function branches(line: string): Piece[] {
  let at = 0
  return line.split(' | ').map(text => {
    const p = { text, at }
    at += text.length + 3
    return p
  })
}

/** The equations of a system ("x + y = 10, x − y = 2"), split at top-level commas; null unless every piece has a relation. */
export function system(line: string): Piece[] | null {
  const cuts: number[] = []
  let depth = 0
  for (let i = 0; i < line.length; i++) {
    if (line[i] === '(') depth++
    else if (line[i] === ')') depth--
    else if (line[i] === ',' && line[i + 1] === ' ' && depth === 0) cuts.push(i)
  }
  if (!cuts.length) return null
  let at = 0
  const out = [...cuts, line.length].map(c => {
    const p = { text: line.slice(at, c), at }
    at = c + 2
    return p
  })
  return out.every(p => toks(p.text).some(t => t.kind === 'rel')) ? out : null
}

const edge = (c: string | undefined) => c === undefined || /[\s(),|]/.test(c)
function find(text: string, sub: string, taken: Range[] = []): number | undefined {
  const all: number[] = []
  for (let i = text.indexOf(sub); sub && i >= 0; i = text.indexOf(sub, i + 1)) {
    if (!taken.some(([a, b]) => i < b && i + sub.length > a)) all.push(i)
  }
  // Prefer an occurrence made of whole tokens: "+ 5" in "15 = 3x + 5", not the 5 inside 15.
  return all.find(i => edge(text[i - 1]) && edge(text[i + sub.length])) ?? all[0]
}

/** Where `focus` sits in `line`: one range per branch that contains it. */
export function focusRanges(line: string, focus?: string): Range[] {
  if (!focus) return []
  return branches(line).flatMap(p => {
    const i = find(p.text, focus)
    return i === undefined ? [] : [[p.at + i, p.at + i + focus.length] as Range]
  })
}

/** Where each clickable part of a game line sits, without overlaps; null for a part that is not there. */
export function partRanges(line: string, parts: string[]): (Range | null)[] {
  const taken: Range[] = []
  return parts.map(part => {
    const i = find(line, part, taken)
    if (i === undefined) return null
    const r: Range = [i, i + part.length]
    taken.push(r)
    return r
  })
}

/** Signed letter terms on the left of an equation, with the range each covers (its sign included). */
function letterTerms(eq: Piece) {
  const ts = sides(toks(eq.text, eq.at)).left
  return ts.flatMap((t, k) => {
    // A leading minus can be part of the term itself ("−2x + 3y = 4"), not only a separate operator.
    const m = /^([−-]?)(\d*\.?\d*)([a-zA-Z]+)$/.exec(t.text)
    if (t.kind !== 'term' || !m) return []
    const sign = ts[k - 1]?.kind === 'op' ? ts[k - 1] : null
    const c = (m[2] ? Number(m[2]) : 1) * (m[1] ? -1 : 1) * (sign && sign.text !== '+' ? -1 : 1)
    return [{ v: m[3], c, range: [sign?.at ?? t.at, t.at + t.text.length] as Range }]
  })
}

/** Terms that cancel when two stacked equations are added ("+") or subtracted ("−"). */
function cancelling(line: string, sym = '+'): Range[] {
  const eqs = system(line)
  if (!eqs || eqs.length !== 2) return []
  const [a, b] = eqs.map(letterTerms)
  const sub = /^[−-]/.test(sym)
  return a.flatMap(s => b.filter(t => t.v === s.v && (sub ? t.c === s.c : t.c === -s.c)).flatMap(t => [s.range, t.range]))
}

/** What a move strikes out in the line it acts on: the focus when adding or subtracting on both sides; opposite terms
 *  when eliminating. A move with no op counts as `both`. */
export function strikes(step: Partial<Pick<ExampleStep, 'op' | 'sym' | 'focus'>>, prev: string): Range[] {
  const op = step.op ?? 'both'
  if (op === 'both' && step.sym && /^[+−-]/.test(step.sym)) return focusRanges(prev, step.focus)
  if (op === 'eliminate') return cancelling(prev, step.sym)
  return []
}

/** Terms of `line` that changed since `prev`, found by matching tokens from both ends (per branch).
 *  Empty when nothing or everything changed: then a highlight would say nothing. */
export function fresh(prev: string | null, line: string): Range[] {
  if (prev === null) return []
  const a = branches(prev), b = branches(line)
  if (a.length !== b.length) return []
  return b.flatMap((piece, i) => {
    const ta = toks(a[i].text), tb = toks(piece.text, piece.at)
    let p = 0, q = 0
    while (p < ta.length && p < tb.length && ta[p].text === tb[p].text) p++
    while (q < ta.length - p && q < tb.length - p && ta[ta.length - 1 - q].text === tb[tb.length - 1 - q].text) q++
    const terms = tb.filter(t => t.kind === 'term')
    const changed = tb.slice(p, tb.length - q).filter(t => t.kind === 'term')
    return changed.length && changed.length < terms.length ? changed.map(t => [t.at, t.at + t.text.length] as Range) : []
  })
}

/** Multiplying or dividing an inequality by a negative flips its sign: the move's chip gets a "flip" badge. */
export function flips(op: OpKind, sym: string | undefined, prev: string) {
  return op === 'both' && !!sym && /^[×÷]\s*\(?\s*[−-]/.test(sym) && /[<>≤≥]/.test(prev)
}

export interface Choice { do: LText; why?: LText; right: boolean }
/** The right move plus up to two wrong ones: the step's own alts first, then `others` (moves from elsewhere,
 *  which have no authored reason). The order is stable, so the right one is not always first. */
export function moveChoices(step: Pick<ExampleStep, 'do' | 'alts'>, others: LText[] = []): Choice[] {
  const seen = new Set([step.do.en])
  const wrong: Choice[] = []
  const add = (c: Choice) => { if (wrong.length < 2 && !seen.has(c.do.en)) { seen.add(c.do.en); wrong.push(c) } }
  for (const a of step.alts ?? []) add({ do: a.do, why: a.why, right: false })
  for (const d of others) add({ do: d, right: false })
  const at = [...step.do.en].reduce((h, c) => h + c.charCodeAt(0), 0) % (wrong.length + 1)
  return [...wrong.slice(0, at), { do: step.do, right: true }, ...wrong.slice(at)]
}
