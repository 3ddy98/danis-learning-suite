// Pure learner preferences schema, normalization, and DOM application (mirrored in server/settings.mjs).
import type { TutorMode } from './types'

export type TextSizePref = 'compact' | 'standard' | 'large'
export type HighlightColorPref = 'amber' | 'mint' | 'sky' | 'rose'
export type MotionPref = 'system' | 'reduce'
export type TutorLangPref = 'match' | 'en' | 'es'
export type TutorDepthPref = 'concise' | 'balanced' | 'detailed'
export type TutorWidthPref = 'remember' | 'compact' | 'wide'
export type ReviewSizePref = 5 | 10 | 15
export type HistoryDrawerPref = 'auto' | 'expanded' | 'collapsed'

export interface UserPreferences {
  textSize: TextSizePref
  highlightColor: HighlightColorPref
  reducedMotion: MotionPref
  tutorLang: TutorLangPref
  tutorDefaultMode: TutorMode
  tutorDepth: TutorDepthPref
  tutorInstructions: string
  selectionToolbar: boolean
  showHighlights: boolean
  tutorWidthPref: TutorWidthPref
  reviewSize: ReviewSizePref
  historyDrawer: HistoryDrawerPref
  bambooToast: boolean
  bambooChip: boolean
}

export const PREFS_CACHE_KEY = 'dls-prefs'

export const DEFAULT_PREFS: UserPreferences = {
  textSize: 'standard',
  highlightColor: 'amber',
  reducedMotion: 'system',
  tutorLang: 'match',
  tutorDefaultMode: 'coach',
  tutorDepth: 'balanced',
  tutorInstructions: '',
  selectionToolbar: true,
  showHighlights: true,
  tutorWidthPref: 'remember',
  reviewSize: 10,
  historyDrawer: 'auto',
  bambooToast: true,
  bambooChip: true,
}

const TEXT_SIZES = new Set<TextSizePref>(['compact', 'standard', 'large'])
const HL_COLORS = new Set<HighlightColorPref>(['amber', 'mint', 'sky', 'rose'])
const MOTIONS = new Set<MotionPref>(['system', 'reduce'])
const TUTOR_LANGS = new Set<TutorLangPref>(['match', 'en', 'es'])
const TUTOR_MODES = new Set<TutorMode>(['coach', 'explain', 'quiz'])
const TUTOR_DEPTHS = new Set<TutorDepthPref>(['concise', 'balanced', 'detailed'])
const TUTOR_WIDTHS = new Set<TutorWidthPref>(['remember', 'compact', 'wide'])
const HISTORY_DRAWERS = new Set<HistoryDrawerPref>(['auto', 'expanded', 'collapsed'])
const REVIEW_SIZES = new Set<ReviewSizePref>([5, 10, 15])

export function normalizePreferences(input?: Partial<UserPreferences> | null, base: UserPreferences = DEFAULT_PREFS): UserPreferences {
  const out: UserPreferences = { ...DEFAULT_PREFS, ...base }
  if (!input || typeof input !== 'object') return out
  if (input.textSize && TEXT_SIZES.has(input.textSize)) out.textSize = input.textSize
  if (input.highlightColor && HL_COLORS.has(input.highlightColor)) out.highlightColor = input.highlightColor
  if (input.reducedMotion && MOTIONS.has(input.reducedMotion)) out.reducedMotion = input.reducedMotion
  if (input.tutorLang && TUTOR_LANGS.has(input.tutorLang)) out.tutorLang = input.tutorLang
  if (input.tutorDefaultMode && TUTOR_MODES.has(input.tutorDefaultMode)) out.tutorDefaultMode = input.tutorDefaultMode
  if (input.tutorDepth && TUTOR_DEPTHS.has(input.tutorDepth)) out.tutorDepth = input.tutorDepth
  if (input.tutorWidthPref && TUTOR_WIDTHS.has(input.tutorWidthPref)) out.tutorWidthPref = input.tutorWidthPref
  if (input.historyDrawer && HISTORY_DRAWERS.has(input.historyDrawer)) out.historyDrawer = input.historyDrawer
  if (input.reviewSize !== undefined && REVIEW_SIZES.has(Number(input.reviewSize) as ReviewSizePref)) {
    out.reviewSize = Number(input.reviewSize) as ReviewSizePref
  }
  if (typeof input.selectionToolbar === 'boolean') out.selectionToolbar = input.selectionToolbar
  if (typeof input.showHighlights === 'boolean') out.showHighlights = input.showHighlights
  if (typeof input.bambooToast === 'boolean') out.bambooToast = input.bambooToast
  if (typeof input.bambooChip === 'boolean') out.bambooChip = input.bambooChip
  if (typeof input.tutorInstructions === 'string') {
    out.tutorInstructions = input.tutorInstructions.replace(/\r\n/g, '\n').trim().slice(0, 500)
  }
  return out
}

export function readCachedPreferences(): UserPreferences {
  try {
    const raw = localStorage.getItem(PREFS_CACHE_KEY)
    return raw ? normalizePreferences(JSON.parse(raw) as Partial<UserPreferences>) : { ...DEFAULT_PREFS }
  } catch {
    return { ...DEFAULT_PREFS }
  }
}

export function applyPreferencesToDom(prefs: UserPreferences): void {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  root.dataset.textSize = prefs.textSize
  root.dataset.hlColor = prefs.highlightColor
  root.dataset.motion = prefs.reducedMotion
  try {
    localStorage.setItem(PREFS_CACHE_KEY, JSON.stringify(prefs))
  } catch { /* ignore private-mode storage errors */ }
}
