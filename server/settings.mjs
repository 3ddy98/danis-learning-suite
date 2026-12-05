// Server-side learner preference defaults & strict validation (mirrored in src/settingsLogic.ts).

export const DEFAULT_PREFS = Object.freeze({
  textSize: 'standard',        // 'compact' | 'standard' | 'large'
  highlightColor: 'amber',     // 'amber' | 'mint' | 'sky' | 'rose'
  reducedMotion: 'system',     // 'system' | 'reduce'
  tutorLang: 'match',          // 'match' | 'en' | 'es'
  tutorDefaultMode: 'coach',   // 'coach' | 'explain' | 'quiz'
  tutorDepth: 'balanced',      // 'concise' | 'balanced' | 'detailed'
  tutorInstructions: '',       // optional learner guidance (max 500 chars)
  selectionToolbar: true,      // floating Ask tutor / Save note pill
  showHighlights: true,        // render saved highlights on lesson text
  tutorWidthPref: 'remember',  // 'remember' | 'compact' | 'wide'
  reviewSize: 10,              // 5 | 10 | 15
  historyDrawer: 'auto',       // 'auto' | 'expanded' | 'collapsed'
  bambooToast: true,           // floating +N Bamboo Canes earn toast
  bambooChip: true,            // topbar Bamboo Canes badge
})

const ENUMS = {
  textSize: new Set(['compact', 'standard', 'large']),
  highlightColor: new Set(['amber', 'mint', 'sky', 'rose']),
  reducedMotion: new Set(['system', 'reduce']),
  tutorLang: new Set(['match', 'en', 'es']),
  tutorDefaultMode: new Set(['coach', 'explain', 'quiz']),
  tutorDepth: new Set(['concise', 'balanced', 'detailed']),
  tutorWidthPref: new Set(['remember', 'compact', 'wide']),
  historyDrawer: new Set(['auto', 'expanded', 'collapsed']),
}
const REVIEW_SIZES = new Set([5, 10, 15])
const BOOLS = ['selectionToolbar', 'showHighlights', 'bambooToast', 'bambooChip']

export function sanitizePreferences(input, base = DEFAULT_PREFS) {
  const out = { ...DEFAULT_PREFS, ...base }
  if (!input || typeof input !== 'object') return out

  for (const [k, allowed] of Object.entries(ENUMS)) {
    if (typeof input[k] === 'string' && allowed.has(input[k])) out[k] = input[k]
  }
  if (input.reviewSize !== undefined) {
    const n = Number(input.reviewSize)
    if (REVIEW_SIZES.has(n)) out.reviewSize = n
  }
  for (const k of BOOLS) {
    if (typeof input[k] === 'boolean') out[k] = input[k]
  }
  if (typeof input.tutorInstructions === 'string') {
    out.tutorInstructions = input.tutorInstructions.replace(/\r\n/g, '\n').trim().slice(0, 500)
  }
  return out
}

export function parsePreferences(raw) {
  if (!raw) return { ...DEFAULT_PREFS }
  if (typeof raw === 'object') return sanitizePreferences(raw)
  try {
    return sanitizePreferences(JSON.parse(String(raw)))
  } catch {
    return { ...DEFAULT_PREFS }
  }
}

export function mergePreferences(currentRaw, patch) {
  return sanitizePreferences(patch, parsePreferences(currentRaw))
}
