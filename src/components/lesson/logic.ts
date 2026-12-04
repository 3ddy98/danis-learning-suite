// Pure lesson-player logic (type-only imports, so `node --test` can load it).
import type { ProgressRow } from '../../types'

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
