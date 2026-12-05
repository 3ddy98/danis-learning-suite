// Pure FCC Amateur Radio exam & drill logic (no React; Node-testable in tests/radio.test.mjs).
import type { Attempt, Progress } from './types'
import { shuffle, type Rand } from './assessmentLogic'
import {
  radioPassPct,
  radioSubKey,
  type RadioChoiceKey,
  type RadioPoolMeta,
} from './data/radio/meta'
import type { RadioPool, RadioQuestion } from './data/radio/index'

const subelementQuestions = (pool: RadioPool, subId: string) => pool.questions.filter(q => q.subelement === subId)
const groupQuestions = (pool: RadioPool, groupId: string) => pool.questions.filter(q => q.group === groupId)

export { radioPassPct }

export const RADIO_KEYS: readonly RadioChoiceKey[] = ['A', 'B', 'C', 'D']

export interface RadioItem {
  q: RadioQuestion
  /** Shuffled display order of choice keys ('A'..'D'). */
  order: RadioChoiceKey[]
}

export interface RadioSubResult {
  /** SQLite progress / review_flags key ("radio:T1"). */
  lessonId: string
  skill: string
  subId: string
  correct: number
  total: number
  pct: number
}

export interface RadioExamResult {
  correct: number
  total: number
  pct: number
  passed: boolean
  passingScore: number
  passPct: number
  perSubelement: RadioSubResult[]
}

export function prepareRadioItems(questions: RadioQuestion[], rand: Rand = Math.random): RadioItem[] {
  return shuffle(questions, rand).map(q => ({ q, order: shuffle(RADIO_KEYS, rand) }))
}

/**
 * Authentic NCVEC / FCC VEC exam generator:
 * draws exactly 1 random question from every syllabus topic group (35 for Technician/General, 50 for Extra).
 */
export function sampleOfficialExam(pool: RadioPool, rand: Rand = Math.random): RadioQuestion[] {
  const picked: RadioQuestion[] = []
  for (const sub of pool.subelements) {
    for (const topic of sub.topics) {
      const qs = groupQuestions(pool, topic.group)
      if (qs.length > 0) picked.push(qs[Math.floor(rand() * qs.length)])
    }
  }
  return shuffle(picked, rand)
}

/**
 * Draws a balanced subelement drill: spreads questions evenly across the subelement's topic groups.
 * Pass count <= 0 or >= pool size to drill every question in the subelement.
 */
export function sampleSubelementDrill(pool: RadioPool, subId: string, count = 12, rand: Rand = Math.random): RadioQuestion[] {
  const sub = pool.subelements.find(s => s.id === subId)
  if (!sub) return []
  const all = subelementQuestions(pool, subId)
  if (count <= 0 || count >= all.length) return shuffle(all, rand)
  const buckets = shuffle(sub.topics, rand).map(tp => shuffle(groupQuestions(pool, tp.group), rand))
  const out: RadioQuestion[] = []
  while (out.length < count && buckets.some(b => b.length > 0)) {
    for (const b of buckets) if (out.length < count && b.length > 0) out.push(b.shift()!)
  }
  return shuffle(out, rand)
}

export function sampleGroupDrill(pool: RadioPool, groupId: string, rand: Rand = Math.random): RadioQuestion[] {
  return shuffle(groupQuestions(pool, groupId), rand)
}

export function scoreRadioExam(
  pool: RadioPool,
  asked: RadioQuestion[],
  answers: Record<string, RadioChoiceKey>,
  isOfficialExam = true,
): RadioExamResult {
  const total = asked.length
  const correct = asked.filter(q => answers[q.id] === q.correct_answer).length
  const pct = total ? Math.round((correct / total) * 100) : 0
  const passPct = radioPassPct(pool)
  const passingScore = isOfficialExam && total === pool.exam_questions
    ? pool.passing_score
    : Math.ceil((total * passPct) / 100)
  const passed = total > 0 && correct >= passingScore

  const perSubelement: RadioSubResult[] = pool.subelements.flatMap(sub => {
    const subQs = asked.filter(q => q.subelement === sub.id)
    if (!subQs.length) return []
    const subRight = subQs.filter(q => answers[q.id] === q.correct_answer).length
    return [{
      lessonId: radioSubKey(sub.id),
      skill: sub.id,
      subId: sub.id,
      correct: subRight,
      total: subQs.length,
      pct: Math.round((subRight / subQs.length) * 100),
    }]
  })

  return { correct, total, pct, passed, passingScore, passPct, perSubelement }
}

/** Summarizes a learner's mastery across one FCC radio license pool from progress & attempts (lightweight meta-only). */
export function radioTopicSummary(pool: RadioPoolMeta, progress: Progress, attempts: Attempt[]) {
  const passPct = radioPassPct(pool)
  const subKeys = pool.subelements.map(s => radioSubKey(s.id))
  const passedSubs = subKeys.filter(k => (progress[k]?.quiz_best ?? 0) >= passPct).length
  const startedSubs = subKeys.filter(k => !!progress[k]).length
  const examRef = `radio-exam:${pool.id}`
  const examAttempts = attempts.filter(a => a.ref_type === 'test' && a.ref_id === examRef)
  const bestExam = examAttempts.reduce<Attempt | null>((best, a) => (!best || a.score > best.score ? a : best), null)
  const passedExams = examAttempts.filter(a => !!a.passed).length
  const nextSub = pool.subelements.find(s => (progress[radioSubKey(s.id)]?.quiz_best ?? 0) < passPct)
  return {
    passPct,
    totalSubs: pool.subelements.length,
    passedSubs,
    startedSubs,
    pct: Math.round((passedSubs / Math.max(1, pool.subelements.length)) * 100),
    examAttempts,
    bestExam,
    passedExams,
    nextSub,
    complete: passedSubs === pool.subelements.length && passedExams > 0,
  }
}
