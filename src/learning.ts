// Pure learning-path logic (no runtime imports, so Node tests can load it). Days are the learner's local calendar days.
import type { Attempt, Progress } from './types'

export type MasteryLevel = 'new' | 'started' | 'passed' | 'mastered'
export interface LessonResult { lessonId: string; pct: number; day: string }

const PASS = 80
const GAPS = [1, 3, 7, 14] // review gap in days after a lesson has been passed on 1, 2, 3, 4+ separate days

const pad = (n: number) => String(n).padStart(2, '0')
/** Parses SQLite UTC 'YYYY-MM-DD HH:MM:SS' or ISO-8601 UTC timestamps into a Date. */
export const parseUtc = (createdAt: string) => new Date(/(?:Z|[+-]\d\d:?\d\d)$/.test(createdAt) ? createdAt : createdAt.replace(' ', 'T') + 'Z')
/** Local calendar day of a Date as 'YYYY-MM-DD'. */
export const dayKey = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
/** Local calendar day of a SQLite UTC timestamp. */
export const localDay = (createdAt: string) => dayKey(parseUtc(createdAt))
/** Whole days from one 'YYYY-MM-DD' to another. */
export const daysBetween = (from: string, to: string) => (Date.parse(to) - Date.parse(from)) / 864e5
const byId = (a: string, b: string) => a.localeCompare(b, undefined, { numeric: true })

/** One result per lesson per attempt: a quiz counts for its ref_id; a test or review for each lesson in its answers_json breakdown. */
export function lessonResults(attempts: Attempt[]): LessonResult[] {
  return attempts.flatMap(a => {
    const day = localDay(a.created_at)
    if (a.ref_type === 'quiz') return [{ lessonId: a.ref_id, pct: a.score, day }]
    // Extra practice happens before a review is due, so it is not recall after the gap: it never moves the schedule or mastery.
    if (a.ref_type === 'review' && a.ref_id === 'extra') return []
    try {
      return (JSON.parse(a.answers_json || '[]') as { lessonId: string; pct: number }[]).map(p => ({ lessonId: p.lessonId, pct: p.pct, day }))
    } catch {
      return []
    }
  })
}

const passDays = (results: LessonResult[], lessonId: string) =>
  [...new Set(results.filter(r => r.lessonId === lessonId && r.pct >= PASS).map(r => r.day))].sort()

/** 'passed' = best quiz ≥ 80; 'mastered' = passed and ≥ 80 again on another day; 'started' = any progress or result; else 'new'. */
export function masteryLevel(lessonId: string, progress: Progress, attempts: Attempt[], precomputed?: LessonResult[]): MasteryLevel {
  const results = precomputed ?? lessonResults(attempts)
  if ((progress[lessonId]?.quiz_best ?? 0) >= PASS) return passDays(results, lessonId).length > 1 ? 'mastered' : 'passed'
  return progress[lessonId] || results.some(r => r.lessonId === lessonId) ? 'started' : 'new'
}

/** Single-pass mastery map for many lessons (parses attempts once in O(A + L) instead of O(L × A)). */
export function masteryMap(lessonIds: string[], progress: Progress, attempts: Attempt[], precomputed?: LessonResult[]): Record<string, MasteryLevel> {
  const results = precomputed ?? lessonResults(attempts)
  const byLesson = new Map<string, LessonResult[]>()
  for (const r of results) {
    const arr = byLesson.get(r.lessonId)
    if (arr) arr.push(r)
    else byLesson.set(r.lessonId, [r])
  }
  const out: Record<string, MasteryLevel> = {}
  for (const id of lessonIds) {
    const list = byLesson.get(id) ?? []
    if ((progress[id]?.quiz_best ?? 0) >= PASS) {
      const days = new Set(list.filter(r => r.pct >= PASS).map(r => r.day))
      out[id] = days.size > 1 ? 'mastered' : 'passed'
    } else {
      out[id] = progress[id] || list.length > 0 ? 'started' : 'new'
    }
  }
  return out
}

/** Consecutive days with at least one attempt, counting back from today (or from yesterday if today has none yet). */
export function streak(attempts: Attempt[], today: Date): number {
  const days = new Set(attempts.map(a => localDay(a.created_at)))
  const d = new Date(today)
  if (!days.has(dayKey(d))) d.setDate(d.getDate() - 1)
  let n = 0
  while (days.has(dayKey(d))) { n++; d.setDate(d.getDate() - 1) }
  return n
}

/** The last 7 days, oldest first and today last: true where there was at least one attempt. */
export function weekActivity(attempts: Attempt[], today: Date): boolean[] {
  const days = new Set(attempts.map(a => localDay(a.created_at)))
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today)
    d.setDate(d.getDate() - 6 + i)
    return days.has(dayKey(d))
  })
}

/** Every passed lesson with the local day its review falls due: once the days since its last result ≥ 80 exceed 1, 3, 7 or 14,
 *  by how many separate days it was passed on. Soonest (most overdue) first. */
export function reviewSchedule(progress: Progress, attempts: Attempt[], include?: (lessonId: string) => boolean): { lessonId: string; due: string }[] {
  const results = lessonResults(attempts)
  return Object.keys(progress)
    .filter(id => !include || include(id))
    .flatMap(id => {
      const days = passDays(results, id)
      if ((progress[id].quiz_best ?? 0) < PASS || !days.length) return []
      const d = new Date(`${days[days.length - 1]}T12:00`) // local noon: adding days never crosses a DST edge into the wrong day
      d.setDate(d.getDate() + GAPS[Math.min(days.length, GAPS.length) - 1] + 1)
      return [{ lessonId: id, due: dayKey(d) }]
    })
    .sort((a, b) => a.due.localeCompare(b.due) || byId(a.lessonId, b.lessonId))
}

/** Ids of passed lessons whose review day has come, in course order. */
export function dueReviews(progress: Progress, attempts: Attempt[], today: Date, include?: (lessonId: string) => boolean): string[] {
  const now = dayKey(today)
  return reviewSchedule(progress, attempts, include).filter(r => r.due <= now).map(r => r.lessonId).sort(byId)
}

/** The first lesson id in course order whose best quiz is below 80; undefined when every lesson is passed. */
export const nextLesson = (lessonIds: string[], progress: Progress) => lessonIds.find(id => (progress[id]?.quiz_best ?? 0) < PASS)
