// Pure lesson-player logic (type-only imports, so `node --test` can load it).
import type { Lang, LText, ProgressRow } from '../../types'

export const STEPS = ['teach', 'examples', 'interact', 'quiz'] as const
export type Step = (typeof STEPS)[number]

/** Where a returning learner lands: the saved step of a lesson in progress, Learn for a new or finished one. */
export function resumeStep(row: ProgressRow | undefined, interactiveDone: boolean): Step {
  if (!row || row.status === 'complete') return 'teach'
  const saved = (STEPS as readonly string[]).includes(row.step) ? row.step as Step : 'teach'
  return saved === 'quiz' && !interactiveDone ? 'interact' : saved
}

/** What follows a passed quiz: the next lesson in the unit, else that unit's test (also after the course's last lesson). */
export function nextAfter(list: { lesson: { id: string }; unit: { id: string } }[], id: string):
  { kind: 'lesson'; id: string } | { kind: 'test'; unitId: string } | { kind: 'dashboard' } {
  const k = list.findIndex(x => x.lesson.id === id)
  const next = list[k + 1]
  if (k < 0) return { kind: 'dashboard' }
  return next && next.unit.id === list[k].unit.id ? { kind: 'lesson', id: next.lesson.id } : { kind: 'test', unitId: list[k].unit.id }
}

/* ---------- Worked-example lines ---------- */

/** One whitespace token of an example line: TeX when it is maths (null for prose), and whether it newly appeared. */
export interface LinePart { text: string; tex: string | null; moved: boolean }

const OPERATOR = /^[=+\-−×÷<>≤≥→←·|]+$/
const STRONG = /\d|[=+×÷<>≤≥²³√−]/
// A lone letter is a variable only next to maths ("x = 5"), not in prose ("a la izquierda").
const LETTER = /^[(|−-]?[b-zA-Z][²³₁₂]?[),.:;|]?$/
// Spanish "and"/"or" (y, e, o, u): a variable only beside an operator ("6 + y"), prose between terms ("4x² y 2x").
const CONJ = /^[yeou]$/i
const TEX: [RegExp, string][] = [
  [/[$%&#]/g, '\\$&'], [/−/g, '-'], [/×/g, '\\times '], [/÷/g, '\\div '], [/≤/g, '\\le '], [/≥/g, '\\ge '], [/≠/g, '\\ne '],
  [/→/g, '\\to '], [/←/g, '\\leftarrow '], [/·/g, '\\cdot '], [/…/g, '\\ldots '], [/²/g, '^2'], [/³/g, '^3'], [/ᵗ/g, '^t'],
  [/√/g, '\\sqrt '], [/°/g, '^\\circ '], [/₁/g, '_1'], [/₂/g, '_2'],
]
export const toTex = (tok: string) => TEX.reduce((s, [re, to]) => s.replace(re, to), tok)
const bare = (tok: string) => tok.replace(/[,.;:]+$/, '')

/** Split a line into maths and prose tokens. Terms that are new since `prev` are marked moved, but only when that
 *  is informative: if every term is new, nothing is highlighted. */
export function lineParts(line: string, prev: string | null): LinePart[] {
  const toks = line.split(/\s+/).filter(Boolean)
  const strong = toks.map(tok => STRONG.test(tok))
  const op = (k: number) => OPERATOR.test(toks[k] ?? '')
  const isMath = toks.map((tok, k) => strong[k] || (LETTER.test(tok) && (CONJ.test(tok) ? op(k - 1) || op(k + 1) : !!strong[k - 1] || !!strong[k + 1])))
  const before = new Set((prev ?? '').split(/\s+/).map(bare))
  const terms = toks.map((_, k) => k).filter(k => isMath[k] && !OPERATOR.test(toks[k]))
  const fresh = terms.filter(k => !before.has(bare(toks[k])))
  const informative = prev !== null && fresh.length > 0 && fresh.length < terms.length
  return toks.map((tok, k) => ({ text: tok, tex: isMath[k] ? toTex(tok) : null, moved: informative && fresh.includes(k) }))
}

/* ---------- "What comes next?" ---------- */

const STOP = new Set(['the', 'and', 'from', 'both', 'sides', 'each', 'with', 'then', 'first', 'into', 'del', 'los', 'las', 'con', 'por', 'una', 'ambos', 'lados', 'entre', 'cada', 'luego', 'primero'])
const key = (t: LText, lang: Lang) => t[lang].trim().toLowerCase()
const words = (s: string) => s.split(/[^a-z0-9áéíóúüñ]+/).filter(w => w.length >= 3 && !STOP.has(w))

/** Step titles a prediction may offer as wrong answers. Example 1 (the lesson's own) starts with an operation; the
 *  extra examples open with a statement of the problem, which is never a plausible next step. */
export function titlePool(examples: { steps: { title: LText }[] }[]): LText[] {
  return examples.flatMap((ex, k) => ex.steps.filter((_s, i) => k === 0 || i > 0).map(s => s.title))
}

/** The real title of step `next` plus up to two distractors (this example's later steps first: skipping ahead is
 *  the usual mistake), in a stable order. A distractor never shares a content word with the answer, so a
 *  differently worded right answer ("Multiply" / "Resist and multiply first") is never marked wrong.
 *  Empty when the step has no title or nothing to contrast it with. */
export function nextChoices(titles: LText[], next: number, pool: LText[], lang: Lang): LText[] {
  const correct = titles[next]
  const ck = correct ? key(correct, lang) : ''
  if (!ck) return []
  const cw = new Set(words(ck))
  const used = new Set(titles.slice(0, next + 1).map(t => key(t, lang)))
  const rot = next % Math.max(pool.length, 1)
  const picks: LText[] = []
  for (const t of [...titles.slice(next + 1), ...pool.slice(rot), ...pool.slice(0, rot)]) {
    const k = key(t, lang)
    if (!k || used.has(k) || words(k).some(w => cw.has(w))) continue
    used.add(k)
    picks.push(t)
    if (picks.length === 2) break
  }
  if (!picks.length) return []
  const at = [...ck].reduce((h, c) => h + c.charCodeAt(0), 0) % (picks.length + 1)
  return [...picks.slice(0, at), correct, ...picks.slice(at)]
}
