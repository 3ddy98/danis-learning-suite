import type { Attempt, Lang, LText, Progress, ReviewFlag, TutorContext } from '../types'
import type { CatalogTopic, ModuleKind } from '../data/catalog'
import type { LessonResult, MasteryLevel } from '../learning'
import type { IconName } from '../components/Icon'

export interface TopicProgressSummary {
  passed: number
  total: number
  started: boolean
  complete: boolean
  pct: number
  /** Plural noun for dashboard/progress totals (e.g., "lessons" vs "subelements"). */
  unitNoun: LText
  stepBadge: string
  statusText: string
  progressLine: string
  /** Extra card metadata rows shown on Catalog cards (e.g., units/lessons/hours or Qs/pass score). */
  metaItems: { icon: IconName; text: string }[]
  /** Compact list of units or subelements rendered on Catalog cards. */
  highlights: string[]
  highlightsAriaLabel: string
  /** Optional next-step callout on Dashboard cards. */
  nextItem?: { prefix: string; label: string }
  doneText: string
  openLabel: string
  previewLabel: string
  flagCount: number
  /** Extra CSS modifier class for icon/card styling (e.g. 'radio' or ''). */
  accentClass: string
  /** Additional lowercase search keywords for Catalog search. */
  searchHaystack: string
}

export interface MasteryCell {
  id: string
  title: string
  href: string
  level: MasteryLevel
  best: number
  flagged: boolean
}

export interface MasteryGroup {
  id: string
  heading: string
  cells: MasteryCell[]
}

export interface ResolvedFlag {
  lessonId: string
  title: string
  topicTitle: string
  actionLabel: string
  route: string
}

export interface ThreadTarget {
  label: string
  href: string | null
}

/**
 * Polymorphic contract for every catalog module archetype (lesson-based, exam-pool, etc.).
 * Shell pages (Catalog, Dashboard, Progress, Review, Tutor) talk ONLY to ModuleAdapter
 * so adding a new subject domain never requires scattering if/else branches across pages.
 */
export interface ModuleAdapter {
  readonly kind: ModuleKind
  summarizeTopic(
    tp: CatalogTopic,
    lang: Lang,
    progress: Progress,
    attempts: Attempt[],
    review: ReviewFlag[],
  ): TopicProgressSummary
  summarizeCategory(
    catTopics: CatalogTopic[],
    lang: Lang,
    progress: Progress,
    attempts: Attempt[],
  ): string
  hasActivity(tp: CatalogTopic, progress: Progress, attempts: Attempt[]): boolean
  masteryGroups(
    tp: CatalogTopic,
    lang: Lang,
    progress: Progress,
    attempts: Attempt[],
    review: ReviewFlag[],
    results: LessonResult[],
  ): { groups: MasteryGroup[]; summaryText: string; passed: number; mastered: number; total: number }
  resolveFlag(itemId: string, lang: Lang): ResolvedFlag | null
  resolveAttempt(a: Attempt, lang: Lang): string | null
  resolveTutorLocation(lang: Lang, ctx: TutorContext): string | null
  resolveThreadTarget(lang: Lang, lessonId: string): ThreadTarget | null
  tutorChips(ctx: TutorContext): { starters?: LText[]; followUps?: LText[] } | null
  isReviewable(itemId: string): boolean
}
