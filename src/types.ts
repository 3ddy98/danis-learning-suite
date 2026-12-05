export type Lang = 'en' | 'es'
export type LText = { en: string; es: string }
export const L = (en: string, es: string): LText => ({ en, es })
import type { ResolvedTheme, ThemePref } from './theme'
import type { UserPreferences } from './settingsLogic'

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
  /** Interpreted per kind; the contract for each engine mode is in docs/BUILD-PLAN.md section 6. */
  params: Record<string, Param>
}
/** A game config value: plain values, words, functions, whole examples, and lists or records of them. */
export type Param = number | string | boolean | undefined | LText | Fn | Example | Param[] | { [key: string]: Param }

/* ---------- Pictures and worked examples (docs/BUILD-PLAN.md section 5) ---------- */

/** A label in a picture: plain maths text, or words in both languages. */
export type Txt = string | LText
export type Tone = 'accent' | 'accent2' | 'good' | 'bad' | 'muted' | 'ink'

export type Fn =
  | { type: 'line'; m: number; b: number }
  | { type: 'quad'; a: number; b: number; c: number }
  | { type: 'vertex'; a: number; h: number; k: number }
  | { type: 'factored'; a: number; p: number; q: number } // a(x − p)(x − q)
  | { type: 'exp'; a: number; b: number } // a·bˣ
  | { type: 'abs'; a: number; h: number; k: number } // a|x − h| + k

/** One picture of the maths: a lesson's figure, an example step's picture, a game's board. `label` is its text alternative. */
export type Scene = { label?: LText } & (
  | { kind: 'balance'; left: Txt[]; right: Txt[]; leave?: [Txt[], Txt[]]; arrive?: [Txt[], Txt[]]; groups?: number; tilt?: -1 | 0 | 1 }
  | { kind: 'numberline'; min: number; max: number; step?: number; points?: { v: number; label?: Txt; open?: boolean; tone?: Tone }[];
      shade?: { from?: number; to?: number; tone?: Tone }[]; hops?: { from: number; to: number; label?: Txt }[];
      spans?: { from: number; to: number; label: Txt }[]; mirror?: boolean }
  | { kind: 'tiles'; groups: { x2?: number; x?: number; u?: number; nx2?: number; nx?: number; nu?: number; label?: Txt }[]; pairs?: number; result?: Txt }
  | { kind: 'area'; rows: Txt[]; cols: Txt[]; cells?: Txt[][]; focus?: [number, number][]; missing?: [number, number][] }
  | { kind: 'plane'; x?: [number, number]; y?: [number, number]; yScale?: number;
      fns?: { f: Fn; label?: Txt; tone?: Tone; dashed?: boolean; ghost?: boolean; from?: number; to?: number }[];
      points?: { x: number; y: number; label?: Txt; tone?: Tone; hollow?: boolean }[];
      segments?: { from: [number, number]; to: [number, number]; tone?: Tone }[];
      stairs?: { x: number; y: number; run: number; rise: number; count?: number };
      shade?: { f: Fn; side: 'above' | 'below'; tone?: Tone }[]; walk?: { x: number; y: number }; trace?: { f: Fn; x: number };
      residuals?: Fn; brackets?: { axis: 'x' | 'y'; from: number; to: number; label?: Txt }[] }
  | { kind: 'table'; head: Txt[]; rows: Txt[][]; focus?: { row?: number; col?: number }; diffs?: { label: Txt; values: Txt[] }[] }
  | { kind: 'flow'; nodes: { label: Txt; value?: Txt; tone?: Tone }[]; focus?: number }
  | { kind: 'bar'; bars: { label?: Txt; parts: { label: Txt; size: number; tone?: Tone; unknown?: boolean }[] }[];
      total?: { size: number; label: Txt }; limit?: { size: number; label: Txt } }
  | { kind: 'mapping'; inputs: Txt[]; outputs: Txt[]; arrows: [number, number][]; flag?: number[] }
)
export type SceneKind = Scene['kind']

export type OpKind = 'both' | 'evaluate' | 'substitute' | 'distribute' | 'combine' | 'factor' | 'rewrite' | 'split' | 'eliminate' | 'graph' | 'check'

export type ExampleStep = {
  op: OpKind
  /** The move in words: "Subtract 5 from both sides". */
  do: LText
  /** The move in symbols, drawn under both sides for `both`: "−5", "÷3", "×(−1)". */
  sym?: string
  /** The part of the previous line the move acts on; must appear in that line. */
  focus?: string
  /** Games only: clickable chunks of the previous line (`focus` is the right one). */
  parts?: string[]
  /** The line after the move, maths only. Branches of a `split` are separated by " | ". */
  math: string
  /** One sentence: why this move is allowed, or why now. */
  why: LText
  /** The picture after the move; omitted means unchanged. */
  scene?: Scene
  /** Up to two tempting wrong moves, each with why it is wrong or worse. */
  alts?: { do: LText; why: LText }[]
}
export type Example = { title: LText; start: string; scene?: Scene; steps: ExampleStep[]; check?: { math: string; why: LText }; answer: LText }

export interface KeyPoint {
  label: LText
  text: LText
}

export interface HistoryNote {
  era: LText
  title: LText
  figure: LText
  story: LText
  wordOrigin: { term: LText; roots: LText }
  funFact: LText
}

export interface LadderStep {
  /** 1 expression (simplify), 2 sides (equation/inequality), or 3 parts (compound inequality). */
  parts: string[]
  /** Relation symbol(s) between parts: '=', '<', '≤', '>', '≥', or ['≤', '<'] for 3-part compound. */
  rel?: string | [string, string]
  /** Same operation chip shown beneath every part before the next line (e.g. '−3x', '÷2'). */
  op?: string
  /** Optional per-part chips when sides differ; null leaves that column blank. */
  ops?: (string | null)[]
  /** Prefix symbol on a stacked equation row (e.g. '+' for elimination). */
  stackOp?: string
  /** Draw a horizontal calculation bar below this row even without an op chip (e.g. stacked elimination). */
  rule?: boolean
  /** Plain-language explanation beside the operation row or line. */
  note?: LText
  /** Highlighted conclusion tag on this line. */
  badge?: { tone: 'good' | 'bad' | 'info'; text: LText }
}

export type LearnGraphic =
  | { kind: 'ladder'; title?: LText; steps: LadderStep[]; check?: LText }
  | { kind: 'compare'; title?: LText; cols: { heading: LText; tone?: 'accent' | 'accent2' | 'good' | 'bad'; steps: LadderStep[]; footer?: LText }[] }
  | { kind: 'arcs'; title?: LText; factor: string; terms: string[]; products: string[]; result: string; rest?: string; caption?: LText; reverse?: boolean }
  | { kind: 'numline'; title?: LText; variant: 'distance' | 'ineq' | 'flip' | 'compound' }
  | { kind: 'scene'; title?: LText; frames: { scene: Scene; caption?: LText }[] }
  | { kind: 'diagram'; title?: LText; variant: 'translate' | 'sub-order' | 'quadrants' | 'slopes' | 'slope-int' | 'table-rate' | 'sys-cases' | 'breakeven' | 'area' | 'exp-expand' | 'vlt' | 'sci-move' | 'exp-anatomy' | 'parabola-parts' | 'vertex-shift' | 'discriminant' }

export interface LearnVisualItem {
  /** Index of the teach paragraph this graphic appears directly below (0 = Core idea, 1+ = Going deeper). */
  after: number
  graphic: LearnGraphic
}

export interface Lesson {
  id: string
  unitId: string
  title: LText
  objective: LText
  minutes: number
  skill: string
  teach: LText[] // paragraphs
  visuals?: LearnVisualItem[] // inline operation graphics paired with teach paragraphs
  keyPoints?: KeyPoint[] // concise rules, patterns, or translation cues
  watchOut?: LText // concrete common mistake and why it goes wrong
  /** Old format, still set by the Part 1 curriculum files; the UI no longer reads it (it shows `examples`). */
  example?: { title: LText; steps: LText[]; answer: LText }
  /** Three worked examples: the main one first. */
  examples?: Example[]
  /** The reference picture on the Learn step. */
  figure?: { scene: Scene; caption: LText }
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

export interface User { id: number; name: string; email: string; locale: string; preferences?: UserPreferences }
/** What the learners list exposes about other people on this device: no email. */
export type Learner = Pick<User, 'id' | 'name'>
export interface ProgressRow { status: string; quiz_best: number; quizBest?: number; interactive_done: number; step: string }
export type Progress = Record<string, ProgressRow> // keyed by lesson id
export interface ReviewFlag { lesson_id: string; skill: string }
/** created_at is SQLite UTC 'YYYY-MM-DD HH:MM:SS'. answers_json holds the per-lesson breakdown [{lessonId, skill, correct, total, pct}]. */
export interface Attempt { ref_type: string; ref_id: string; score: number; passed: number; created_at: string; answers_json?: string }
export interface Health { aiConfigured: boolean; model: string; db?: string }
export type TutorMode = 'coach' | 'explain' | 'quiz'
export interface TutorMessage { id?: number; role: 'user' | 'assistant'; content: string; created_at?: string; aborted?: boolean }
export interface TutorThread { lessonId: string; count: number; updatedAt: string; preview: string }
export type TutorNoteSource = 'chat' | 'highlight'
export interface TutorNote { id: number; lessonId: string; topicId: string; title: string; content: string; source?: TutorNoteSource; anchor?: string; createdAt: string }
export interface TutorContext { subject?: string; topicId?: string; unitId?: string; lessonId?: string; lessonTitle?: string; step?: string; objective?: string; visibleText?: string; currentQuestion?: string; lastAnswer?: string; interactiveState?: unknown }

export type BambooKind = 'lesson' | 'explanation' | 'minigame' | 'quiz' | 'test' | 'review'
export interface BambooEvent { id: number; kind: BambooKind; refId: string; points: number; createdAt: string }
export interface BambooSummary { total: number; byKind: Record<BambooKind, number>; recent: BambooEvent[] }

/** Passed to every page by App; a page destructures only what it needs. */
export interface PageProps {
  lang: Lang
  setLang: (l: Lang) => void
  theme: ThemePref
  resolvedTheme: ResolvedTheme
  setTheme: (t: ThemePref) => void
  user: User
  progress: Progress
  review: ReviewFlag[]
  attempts: Attempt[]
  bamboo: BambooSummary
  learners: Learner[]
  subscriptions: string[]
  subscribeTopic: (topicId: string) => Promise<void>
  unsubscribeTopic: (topicId: string) => Promise<void>
  health: Health | null
  /** false until the learner's progress and attempts have arrived at least once */
  loaded: boolean
  prefs: UserPreferences
  updatePrefs: (patch: Partial<UserPreferences>) => Promise<void>
  updateProfile: (patch: { name?: string; email?: string; locale?: Lang }) => Promise<void>
  clearNotesState: () => void
  logout: () => Promise<void>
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
