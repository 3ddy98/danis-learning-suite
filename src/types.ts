export type Lang = 'en' | 'es'
export type LText = { en: string; es: string }
export const L = (en: string, es: string): LText => ({ en, es })

export interface Question {
  id: string
  skill: string
  prompt: LText
  choices: LText[]
  answer: number // index of correct choice
  explanation: LText
  difficulty: 1 | 2 | 3
}

export type InteractiveKind = 'numberline' | 'balance' | 'graph' | 'tiles' | 'budget' | 'machine' | 'steps' | 'translate'

export interface Interactive {
  kind: InteractiveKind
  goal: LText
  hint: LText
  // generic params interpreted per kind
  params: Record<string, number | number[] | string>
}

export interface KeyPoint {
  label: LText
  text: LText
}

export interface Lesson {
  id: string
  unitId: string
  title: LText
  objective: LText
  minutes: number
  skill: string
  teach: LText[] // paragraphs
  keyPoints?: KeyPoint[] // concise rules, patterns, or translation cues
  watchOut?: LText // concrete common mistake and why it goes wrong
  example: { title: LText; steps: LText[]; answer: LText }
  callout: LText
  interactive: Interactive
  quiz: Question[]
}

export interface Unit {
  id: string
  title: LText
  summary: LText
  lessons: Lesson[]
}

export interface User { id: number; name: string; email: string; locale: string }
/** What the learners list exposes about other people on this device: no email. */
export type Learner = Pick<User, 'id' | 'name'>
export interface ProgressRow { status: string; quiz_best: number; quizBest?: number; interactive_done: number; step: string }
export type Progress = Record<string, ProgressRow> // keyed by lesson id
export interface ReviewFlag { lesson_id: string; skill: string }
/** created_at is SQLite UTC 'YYYY-MM-DD HH:MM:SS'. answers_json holds the per-lesson breakdown [{lessonId, skill, correct, total, pct}]. */
export interface Attempt { ref_type: string; ref_id: string; score: number; passed: number; created_at: string; answers_json?: string }
export interface Health { aiConfigured: boolean; model: string }
export interface TutorContext { topicId?: string; unitId?: string; lessonId?: string; lessonTitle?: string; step?: string; objective?: string; visibleText?: string; currentQuestion?: string; lastAnswer?: string; interactiveState?: unknown }

/** Passed to every page by App; a page destructures only what it needs. */
export interface PageProps {
  lang: Lang
  setLang: (l: Lang) => void
  user: User
  progress: Progress
  review: ReviewFlag[]
  attempts: Attempt[]
  learners: Learner[]
  health: Health | null
  /** false until the learner's progress and attempts have arrived at least once */
  loaded: boolean
  refresh: () => void
  setTutorCtx: (c: TutorContext) => void
}

export interface AttemptResult {
  refType: 'quiz' | 'test'
  refId: string
  score: number
  passed: boolean
  perLesson: { lessonId: string; skill: string; correct: number; total: number; pct: number }[]
}
