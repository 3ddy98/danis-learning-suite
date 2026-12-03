// Pure quiz/test logic (no React, type-only imports) so Node can test it: tests/assessment.test.mjs.
import type { Lang, Lesson, LText, Question } from './types'

export type Rand = () => number
/** A choice index (multiple choice) or the text the learner typed. */
export type Answer = number | string
/** A question as shown: `order` maps display position -> original choice index; typed questions have no choices on screen. */
export interface Item { q: Question; order: number[]; typed: boolean }

// Choices authored as "EN / ES" display only the learner's language.
export const disp = (c: LText, lang: Lang) => { const v = c[lang]; if (c.en === c.es && v.includes(' / ')) { const parts = v.split(' / '); return lang === 'es' && parts[1] ? parts.slice(1).join(' / ') : parts[0] } return v }
/** The learner's answer as text: the chosen option, or what they typed. */
export const answerText = (q: Question, a: Answer | undefined, lang: Lang) => typeof a === 'string' ? a.trim() : a === undefined ? '' : disp(q.choices[a], lang)

export function shuffle<T>(xs: readonly T[], rand: Rand = Math.random): T[] {
  const a = [...xs]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Reads a learner's number: spaces, "$", a leading "x =", Unicode minus, comma or point decimals, grouped thousands and simple fractions. */
export function parseNumber(s: string): number | null {
  let t = s.replace(/[\s$]/g, '').replace(/[−–—]/g, '-').replace(/^x=/i, '')
  // Grouped thousands (8,000 or Spanish 8.000) read as thousands, any other comma as a decimal mark (2,5). Safe only while
  // no answer has exactly three decimals: tests/assessment.test.mjs guards that.
  if (/^-?[1-9]\d{0,2}([,.])\d{3}(\1\d{3})*$/.test(t)) t = t.replace(/[,.]/g, '')
  t = t.replace(',', '.')
  const m = t.match(/^(-?(?:\d+\.?\d*|\.\d+))(?:\/(\d+(?:\.\d+)?))?$/)
  if (!m) return null
  const v = Number(m[1]) / (m[2] ? Number(m[2]) : 1)
  return Number.isFinite(v) ? v : null
}

/** A question can be asked as a typed answer when its correct choice is a number (or "x = number") in both languages. */
export function canType(q: Question): boolean {
  const c = q.choices[q.answer]
  if (!c) return false
  const en = parseNumber(c.en)
  // "Which value…" prompts accept more than one number, so they stay multiple choice.
  return en !== null && en === parseNumber(c.es) && !/\bwhich\b/i.test(q.prompt.en)
}

export function isCorrect(q: Question, a: Answer | undefined): boolean {
  if (typeof a === 'number') return a === q.answer
  if (typeof a !== 'string') return false
  const want = parseNumber(q.choices[q.answer]?.en ?? ''), got = parseNumber(a)
  return want !== null && got !== null && Math.abs(want - got) < 1e-9
}

/** Questions in shuffled order with shuffled choices; up to `maxTyped` (and at most half) of the eligible ones become typed answers. */
export function prepare(questions: Question[], rand: Rand = Math.random, maxTyped = 0): Item[] {
  const eligible = questions.filter(canType)
  const typed = new Set(shuffle(eligible, rand).slice(0, Math.min(maxTyped, Math.ceil(eligible.length / 2))).map(q => q.id))
  return shuffle(questions, rand).map(q => typed.has(q.id)
    ? { q, order: [], typed: true }
    : { q, order: shuffle(q.choices.map((_, i) => i), rand), typed: false })
}

/** n questions spread as evenly as possible over every lesson (which lessons get the extra ones is random). */
export function sampleTest(lessons: Lesson[], n = 12, rand: Rand = Math.random): Question[] {
  const pools = shuffle(lessons, rand).map(l => shuffle(l.quiz, rand))
  const out: Question[] = []
  while (out.length < n && pools.some(p => p.length)) {
    for (const p of pools) if (out.length < n && p.length) out.push(p.shift()!)
  }
  return out
}

export const countCorrect = (qs: Question[], answers: Record<string, Answer>) => qs.filter(q => isCorrect(q, answers[q.id])).length
export const scorePct = (qs: Question[], answers: Record<string, Answer>) => qs.length ? Math.round(countCorrect(qs, answers) / qs.length * 100) : 0
/** Fewest right answers that reach the pass mark, for "you need 9 of 12" wording. */
export function needed(total: number, passPct: number) {
  let c = 0
  while (c < total && Math.round(c / total * 100) < passPct) c++
  return c
}

/** Per-lesson results for the server's review diagnosis. Lessons that were not asked are left out, never scored. */
export function perLesson(lessons: Lesson[], asked: Question[], answers: Record<string, Answer>) {
  return lessons.flatMap(l => {
    const qs = asked.filter(q => l.quiz.includes(q))
    if (!qs.length) return []
    const correct = countCorrect(qs, answers)
    return [{ lessonId: l.id, skill: l.skill, correct, total: qs.length, pct: Math.round(correct / qs.length * 100) }]
  })
}
