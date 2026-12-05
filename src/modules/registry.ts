// Centralized ModuleAdapter registry.
// Shell pages (Dashboard, Catalog, Progress, Review, Tutor) call these helpers instead of
// branching on module-specific fields like `topic.radioPool` or `topic.category === 'sat'`.
import type { Attempt, Lang, Progress, ReviewFlag, TutorContext } from '../types'
import { CATEGORIES, type CatalogTopic, type ModuleKind } from '../data/catalog'
import type { LessonResult } from '../learning'
import { lessonAdapter } from './lessonAdapter'
import { radioAdapter } from './radioAdapter'
import type { ModuleAdapter, ResolvedFlag, ThreadTarget, TopicProgressSummary } from './types'

export type { MasteryCell, MasteryGroup, ModuleAdapter, ResolvedFlag, ThreadTarget, TopicProgressSummary } from './types'

export const MODULES: Record<ModuleKind, ModuleAdapter> = {
  lesson: lessonAdapter,
  'radio-pool': radioAdapter,
}

const ADAPTER_LIST: ModuleAdapter[] = Object.values(MODULES)

export const getAdapter = (tp: Pick<CatalogTopic, 'module'>): ModuleAdapter => MODULES[tp.module] ?? lessonAdapter

export const summarizeTopic = (
  tp: CatalogTopic,
  lang: Lang,
  progress: Progress,
  attempts: Attempt[],
  review: ReviewFlag[],
): TopicProgressSummary => getAdapter(tp).summarizeTopic(tp, lang, progress, attempts, review)

export function summarizeCategory(
  catTopics: CatalogTopic[],
  lang: Lang,
  progress: Progress,
  attempts: Attempt[],
): string {
  const first = catTopics[0]
  return first ? getAdapter(first).summarizeCategory(catTopics, lang, progress, attempts) : ''
}

export const hasTopicActivity = (tp: CatalogTopic, progress: Progress, attempts: Attempt[]): boolean =>
  getAdapter(tp).hasActivity(tp, progress, attempts)

export const topicMasteryGroups = (
  tp: CatalogTopic,
  lang: Lang,
  progress: Progress,
  attempts: Attempt[],
  review: ReviewFlag[],
  results: LessonResult[],
) => getAdapter(tp).masteryGroups(tp, lang, progress, attempts, review, results)

export function resolveFlagItem(itemId: string, lang: Lang): ResolvedFlag | null {
  for (const adapter of ADAPTER_LIST) {
    const hit = adapter.resolveFlag(itemId, lang)
    if (hit) return hit
  }
  return null
}

export function resolveAttemptLabel(a: Attempt, lang: Lang): string {
  const es = lang === 'es'
  for (const adapter of ADAPTER_LIST) {
    const hit = adapter.resolveAttempt(a, lang)
    if (hit) return hit
  }
  if (a.ref_type === 'review') return a.ref_id === 'extra' ? (es ? 'Práctica extra' : 'Extra practice') : (es ? 'Repaso diario' : 'Daily review')
  return es ? 'Actividad' : 'Activity'
}

export function resolveTutorLocation(lang: Lang, ctx: TutorContext): string | null {
  for (const adapter of ADAPTER_LIST) {
    const hit = adapter.resolveTutorLocation(lang, ctx)
    if (hit) return hit
  }
  return null
}

export function resolveTutorThreadTarget(lang: Lang, lessonId: string): ThreadTarget | null {
  for (const adapter of ADAPTER_LIST) {
    const hit = adapter.resolveThreadTarget(lang, lessonId)
    if (hit) return hit
  }
  return null
}

export function resolveTutorChips(ctx: TutorContext) {
  for (const adapter of ADAPTER_LIST) {
    const hit = adapter.tutorChips(ctx)
    if (hit) return hit
  }
  return null
}

export function isReviewableItem(itemId: string): boolean {
  return ADAPTER_LIST.some(adapter => adapter.isReviewable(itemId))
}

/** Dynamic human-readable list of registered catalog categories (no hardcoded subject copy). */
export function formatCategoryNames(lang: Lang): string {
  const names = CATEGORIES.map(c => c.title[lang])
  if (names.length <= 1) return names[0] ?? ''
  if (names.length === 2) return lang === 'es' ? `${names[0]} y ${names[1]}` : `${names[0]} and ${names[1]}`
  return `${names.slice(0, -1).join(', ')}${lang === 'es' ? ' y ' : ', and '}${names.at(-1)}`
}
