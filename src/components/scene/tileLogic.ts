// Pure logic for Tile Lab, Bar Model and Phrase Builder: tile terms, the area frame, sharing, squares, plans and
// phrase slots, and how tiles are laid out. Imports are type-only or sibling .ts modules, so `node --test` can load it.
import type { KeyboardEvent } from 'react'
import { num } from './logic.ts'
import { partRanges } from '../ops/logic.ts'

/* ---------- tile terms ---------- */

export type TileKind = 'x2' | 'x' | 'u'
/** A term as tiles: c tiles of kind k (negative c = red tiles). */
export interface TTerm { k: TileKind; c: number }
const VAR: Record<TileKind, string> = { x2: 'x²', x: 'x', u: '' }

/** '3x' → 3 x-tiles, '−x²', '5', '−5'; null when it is not one such term. */
export function parseTile(s: string): TTerm | null {
  const m = /^([+−-]?)\s*(\d*)(x²|x)?$/.exec(s.trim())
  if (!m || (!m[2] && !m[3])) return null
  const c = (m[1] === '−' || m[1] === '-' ? -1 : 1) * (m[2] ? Number(m[2]) : 1)
  return { k: m[3] === 'x²' ? 'x2' : m[3] ? 'x' : 'u', c }
}

/** A term written back: 3x, −x, 2x², −5. */
export function tileText({ k, c }: TTerm): string {
  if (!VAR[k]) return num(c)
  const mag = Math.abs(c) === 1 ? VAR[k] : `${num(Math.abs(c))}${VAR[k]}`
  return c < 0 ? `−${mag}` : mag
}

/** Terms joined as a learner writes them: 3x + 2 − x − 5 (0 when empty). */
export function termsText(ts: TTerm[]): string {
  if (!ts.length) return '0'
  return ts.map((t, i) => (i === 0 ? tileText(t) : t.c < 0 ? ` − ${tileText({ ...t, c: -t.c })}` : ` + ${tileText(t)}`)).join('')
}

/** ax² + bx + c in the usual order, skipping zeros: x² + 6x + 9, 2x − 3. */
export const poly = (x2: number, x: number, u: number) => termsText([{ k: 'x2' as const, c: x2 }, { k: 'x' as const, c: x }, { k: 'u' as const, c: u }].filter(t => t.c !== 0))

export const valueAt = (ts: TTerm[], v: number) => ts.reduce((s, t) => s + t.c * (t.k === 'x2' ? v * v : t.k === 'x' ? v : 1), 0)

/** Combine term j into term i (like kinds only): the merged term sits where the first of them was; a zero sum
 *  disappears. `pairs` is how many zero pairs cancelled on the way. Null for unlike terms. */
export function combine(ts: TTerm[], i: number, j: number): { terms: TTerm[]; pairs: number; sum: TTerm } | null {
  const a = ts[i], b = ts[j]
  if (!a || !b || i === j || a.k !== b.k) return null
  const sum = { k: a.k, c: a.c + b.c }
  const at = Math.min(i, j)
  const terms = ts.flatMap((t, n) => (n === at ? (sum.c ? [sum] : []) : n === i || n === j ? [] : [t]))
  return { terms, pairs: Math.sign(a.c) !== Math.sign(b.c) ? Math.min(Math.abs(a.c), Math.abs(b.c)) : 0, sum }
}

/** Fully combined: no two terms of the same kind. */
export const combined = (ts: TTerm[]) => new Set(ts.map(t => t.k)).size === ts.length

/** Tile counts of a list of terms (positive and negative kept apart). */
export function tally(ts: TTerm[]) {
  const t = { x2: 0, x: 0, u: 0, nx2: 0, nx: 0, nu: 0 }
  for (const { k, c } of ts) t[(c < 0 ? `n${k}` : k) as keyof typeof t] += Math.abs(c)
  return t
}

/** px + q as tiles' expression: 'x + 2', '2x − 3', '3'. */
export const linear = (p: number, q: number) => poly(0, p, q)

/** Build mode's expression: k(x + u) and then any extra terms, e.g. 3(x + 4) + 2x. */
export const buildText = (k: number, x: number, u: number, extra: TTerm[] = []) =>
  `${k}(${linear(x, u)})` + extra.map(t => (t.c < 0 ? ` − ${tileText({ ...t, c: -t.c })}` : ` + ${tileText(t)}`)).join('')

export const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a))

/** All ways to lay n tiles as a rows × cols block: [[1, 6], [2, 3], [3, 2], [6, 1]]. */
export const factorPairs = (n: number) => Array.from({ length: n }, (_, i) => i + 1).filter(r => n % r === 0).map(r => [r, n / r] as [number, number])

/* ---------- the area frame: (a·x + c)(b·x + d) ---------- */

export type RegionId = 'xx' | 'xd' | 'cx' | 'cd'
export interface Region { id: RegionId; tile: TileKind; count: number; neg: boolean; open: string; filled: string }

/** A factor's text: (x + 3), (2x + 1), (x − 3). */
export const factorText = (a: number, c: number) => `(${linear(a, c)})`

/** The product's start line: (x + 2)(x + 3), or (x + 3)² when both factors are the same. */
export const productText = (a: number, c: number, b: number, d: number) =>
  a === b && c === d ? `${factorText(a, c)}²` : `${factorText(a, c)}${factorText(b, d)}`

/** The frame's regions: side term times top term. `open` is the product written out, `filled` its tiles. */
export function regions(a: number, c: number, b: number, d: number): Region[] {
  const X = (k: number) => tileText({ k: 'x', c: k })
  const N = (k: number) => (k < 0 ? `(${num(k)})` : num(k))
  const all: Region[] = [
    { id: 'xx', tile: 'x2', count: a * b, neg: false, open: `${X(a)}·${X(b)}`, filled: tileText({ k: 'x2', c: a * b }) },
    { id: 'xd', tile: 'x', count: a * Math.abs(d), neg: d < 0, open: `${X(a)}·${N(d)}`, filled: tileText({ k: 'x', c: a * d }) },
    { id: 'cx', tile: 'x', count: Math.abs(c) * b, neg: c < 0, open: `${num(c)}·${X(b)}`, filled: tileText({ k: 'x', c: c * b }) },
    { id: 'cd', tile: 'u', count: Math.abs(c * d), neg: c * d < 0, open: `${num(c)}·${N(d)}`, filled: tileText({ k: 'u', c: c * d }) },
  ]
  return all.filter(r => r.count > 0)
}

/** The line while filling: filled regions as tiles, open ones as products: x² + x·3 + 3·x + 3·3. */
export function fillLine(rs: Region[], filled: RegionId[]): string {
  return rs.map((r, i) => {
    const on = filled.includes(r.id)
    const neg = on && r.neg
    const text = on ? tileText({ k: r.tile, c: r.count }) : r.open
    return i === 0 ? (neg ? `−${text}` : text) : `${neg ? ' − ' : ' + '}${text}`
  }).join('')
}

/** Factoring: x² tiles laid p × q and units r × s need p·s + r·q x-tiles in the gaps; the sides are px + r and qx + s. */
export const gapTiles = (p: number, q: number, r: number, s: number) => ({ right: p * s, below: r * q, total: p * s + r * q })

/* ---------- squares ---------- */

/** The side of the largest square n unit tiles can make. */
export const largestSquare = (n: number) => Math.floor(Math.sqrt(n + 1e-9))

/* ---------- bar model ---------- */

/** Where two plans fixed + per·x cost the same: { x, cost }, or null when they never meet at x > 0. */
export function crossing(a: { fixed: number; per: number }, b: { fixed: number; per: number }) {
  if (a.per === b.per) return null
  const x = (b.fixed - a.fixed) / (a.per - b.per)
  return x > 0 ? { x: Math.round(x * 1e6) / 1e6, cost: Math.round((a.fixed + a.per * x) * 1e6) / 1e6 } : null
}

/** A usage step for the plan stepper: a round size that lands on `x` in at most 10 steps. */
export function usageStep(x: number) {
  return [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000].find(s => Math.abs(x / s - Math.round(x / s)) < 1e-9 && x / s <= 10) ?? x / 8
}

/* ---------- phrase builder ---------- */

/** Where each phrase's symbol sits in the equation it builds (null when a phrase has none or it is not there). */
export function phraseSlots(build: string, syms: (string | undefined)[]): ([number, number] | null)[] {
  const has = syms.map((s, i) => (s ? i : -1)).filter(i => i >= 0)
  const found = partRanges(build, has.map(i => syms[i]!))
  return syms.map((_s, i) => (has.includes(i) ? found[has.indexOf(i)] : null))
}

/** The equation with unfilled symbols as ?: '? = 86' once 86 is placed in '4x = 86'. */
export function slotLine(build: string, slots: ([number, number] | null)[], placed: boolean[]): string {
  let out = '', at = 0
  const open = slots.map((r, i) => (r && !placed[i] ? r : null)).filter((r): r is [number, number] => !!r).sort((p, q) => p[0] - q[0])
  // Neighbouring open slots read as one '?'.
  for (const [s, e] of open) { out += s === at && out.endsWith('?') ? '' : build.slice(at, s) + '?'; at = e }
  return out + build.slice(at)
}

/* ---------- tile layout (scene/tiles.tsx draws it) ---------- */

/** A unit tile's side and an x tile's length, in SVG units. */
export const TU = 16, TX = 48
const ROW_GAP = 6

export interface Counts { x2?: number; x?: number; u?: number; nx2?: number; nx?: number; nu?: number }
export interface Cell { k: TileKind; neg: boolean; x: number; y: number }
interface Piece { cells: Cell[]; pair: boolean }
export interface Laid { pieces: Piece[]; w: number; h: number }

export const tileSize = (k: TileKind): [number, number] => (k === 'x2' ? [TX, TX] : k === 'x' ? [TU, TX] : [TU, TU])

/** Lays one group's tiles in columns: x² squares, x strips, then units three to a column. `pairs` zero pairs come
 *  first in each kind, a tile beside its opposite. Wraps into rows at `maxW`. */
export function layTiles(c: Counts, pairs = 0, maxW = 260): Laid {
  const cols: { w: number; pieces: Piece[] }[] = []
  let left = Math.max(0, pairs)
  for (const k of ['x2', 'x', 'u'] as const) {
    const pos = Math.min(30, c[k] ?? 0), neg = Math.min(30, c[`n${k}`] ?? 0)
    const pk = Math.min(pos, neg, left)
    left -= pk
    const [w] = tileSize(k), per = k === 'u' ? 3 : 1
    const stack = (n: number, pair: boolean, neg: boolean) => {
      for (let i = 0; i < n; i += per) {
        const pieces: Piece[] = []
        for (let j = 0; j < Math.min(per, n - i); j++) {
          const y = k === 'u' ? j * TU : 0
          pieces.push({ pair, cells: pair ? [{ k, neg: false, x: 0, y }, { k, neg: true, x: w + 1, y }] : [{ k, neg, x: 0, y }] })
        }
        cols.push({ w: pair ? 2 * w + 1 : w, pieces })
      }
    }
    stack(pk, true, false)
    stack(pos - pk, false, false)
    stack(neg - pk, false, true)
  }
  const pieces: Piece[] = []
  let x = 0, y = 0, w = 0
  for (const col of cols) {
    if (x > 0 && x + col.w > maxW) { x = 0; y += TX + ROW_GAP }
    for (const p of col.pieces) pieces.push({ ...p, cells: p.cells.map(c => ({ ...c, x: c.x + x, y: c.y + y })) })
    x += col.w + 4
    w = Math.max(w, x - 4)
  }
  return { pieces, w: Math.max(w, 32), h: y + TX }
}

export const keyGo = (go: () => void) => (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go() } }

/** Props that make an SVG group a button (and, with `drop`, a place tiles can be dragged to). */
export function tappable(o: { take?: () => void; name?: string; drop?: string }) {
  return {
    ...(o.take ? { role: 'button', tabIndex: 0, 'aria-label': o.name, onClick: o.take, onKeyDown: keyGo(o.take) } : {}),
    ...(o.drop ? { 'data-drop': o.drop } : {}),
  }
}

