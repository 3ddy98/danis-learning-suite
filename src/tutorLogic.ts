// Pure AI Tutor UI/domain logic (zero React imports — Node-testable in tests/tutor.test.mjs).
import { L, type LText, type Lang, type TutorContext, type TutorMessage, type TutorMode } from './types'
import { t } from './i18n'
import { parseUtc } from './learning'
import {
  resolveTutorChips,
  resolveTutorLocation,
  resolveTutorThreadTarget,
} from './modules/registry'

export const TUTOR_MODE_KEY = 'dls-tutor-mode'
export const TUTOR_WIDTH_KEY = 'dls-tutor-width'
export const TUTOR_DEFAULT_W = 380
export const TUTOR_WIDE_W = 540
export const TUTOR_MIN_W = 320
export const TUTOR_MAX_W = 680

export const TUTOR_MODES: { id: TutorMode; label: LText; desc: LText }[] = [
  {
    id: 'coach',
    label: L('Coach', 'Guía'),
    desc: L('Hints & Socratic questions without spoiling the answer', 'Pistas y preguntas sin revelar la respuesta'),
  },
  {
    id: 'explain',
    label: L('Explain', 'Explicar'),
    desc: L('Clear step-by-step walkthrough with intuition & analogies', 'Explicación clara paso a paso con analogías'),
  },
  {
    id: 'quiz',
    label: L('Quiz me', 'Practicar'),
    desc: L('Asks one quick check-for-understanding question at a time', 'Hace una pregunta breve para comprobar tu dominio'),
  },
]

export function clampTutorWidth(w: number): number {
  return Math.max(TUTOR_MIN_W, Math.min(TUTOR_MAX_W, Math.round(w)))
}

export function isExamLocked(ctx: TutorContext): boolean {
  return ctx.step === 'test'
}

export function effectiveTutorMode(preferred: TutorMode, ctx: TutorContext): TutorMode {
  return isExamLocked(ctx) ? 'coach' : preferred
}

export function isRadioContext(ctx: TutorContext): boolean {
  const lid = ctx.lessonId || ''
  return lid.startsWith('radio:') || lid.startsWith('radio-exam:') || (ctx.topicId || '').startsWith('radio-')
}

export function tutorStarterChips(ctx: TutorContext): LText[] {
  const custom = resolveTutorChips(ctx)
  if (custom?.starters?.length) return custom.starters

  if (isExamLocked(ctx)) {
    return [
      L('Give me a conceptual hint without solving it', 'Dame una pista conceptual sin resolverlo'),
      L('Which formula or theorem applies here?', '¿Qué fórmula o teorema aplica aquí?'),
    ]
  }
  if (ctx.step === 'interact') {
    return [
      L('Give me a hint for my next move', 'Dame una pista para el siguiente paso'),
      L('Why is my current move not working?', '¿Por qué no funciona mi paso actual?'),
      L('What am I trying to build here?', '¿Qué estoy tratando de lograr aquí?'),
    ]
  }
  if (ctx.step === 'quiz' || ctx.step === 'review') {
    return [
      ...(ctx.lastAnswer ? [L('Why is my answer wrong?', '¿Por qué está mal mi respuesta?')] : []),
      L('Give me a hint without giving the answer', 'Dame una pista sin dar la respuesta'),
      L('Walk me through a similar example', 'Muéstrame un ejemplo parecido'),
    ]
  }
  if (ctx.step === 'examples') {
    return [
      L('Why does this step work?', '¿Por qué funciona este paso?'),
      L('Show me another way to solve this', 'Muéstrame otra forma de resolverlo'),
      L('What mistake should I watch out for?', '¿Qué error debo evitar aquí?'),
    ]
  }
  if (ctx.lessonId) {
    return [
      L('Explain this idea another way', 'Explícamelo de otra manera'),
      L('Give me a real-life example', 'Dame un ejemplo de la vida real'),
      L('Quiz me on the key rule', 'Hazme una pregunta sobre la regla clave'),
    ]
  }
  return [
    L('What should I study next?', '¿Qué debería estudiar ahora?'),
    L('How should I use this study suite?', '¿Cómo aprovecho mejor esta plataforma?'),
  ]
}

export function tutorFollowUpChips(ctx: TutorContext): LText[] {
  if (isExamLocked(ctx)) {
    return [
      L('Another small hint', 'Otra pista pequeña'),
      L('Explain the general rule', 'Explica la regla general'),
    ]
  }
  const custom = resolveTutorChips(ctx)
  if (custom?.followUps?.length) return custom.followUps
  return [
    L('Simpler analogy', 'Analogía más simple'),
    L('Similar example', 'Ejemplo parecido'),
    L('Quiz me on this', 'Pregúntame sobre esto'),
  ]
}

/** Human-readable context subtitle for the tutor header (delegates to registered ModuleAdapters). */
export function tutorLocationLabel(lang: Lang, ctx: TutorContext): string {
  const es = lang === 'es'
  const fromAdapter = resolveTutorLocation(lang, ctx)
  if (fromAdapter) return fromAdapter
  if (ctx.lessonTitle) return ctx.lessonTitle
  if (ctx.lessonId) return `${es ? 'Lección' : 'Lesson'} ${ctx.lessonId}`
  if (ctx.step === 'catalog') return es ? 'Catálogo de temas' : 'Topic catalog'
  if (ctx.step === 'dashboard') return t(lang, 'dashboard')
  if (ctx.step === 'review' || ctx.step === 'review-result') return es ? 'Repaso diario' : 'Daily review'
  return es ? 'Preguntas generales' : 'General study chat'
}

/** Resolves any persisted thread/note lessonId into a clean display label + optional navigation hash. */
export function resolveThreadTarget(lang: Lang, lessonId: string, fallbackTitle?: string): { label: string; href: string | null } {
  const es = lang === 'es'
  if (!lessonId) return { label: fallbackTitle || (es ? 'Chat general' : 'General study chat'), href: null }
  const hit = resolveTutorThreadTarget(lang, lessonId)
  if (hit) return hit
  return { label: fallbackTitle || lessonId, href: null }
}

/** Strip lightweight markdown / LaTeX tokens for single-line thread previews. */
export function cleanPreview(text: string, maxLen = 96): string {
  const plain = (text || '')
    .replace(/\$\$?|\*\*|__|`|\\(?:frac|text|cdot|times|sqrt)\b/g, ' ')
    .replace(/[#*_~>{}]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  return plain.length > maxLen ? `${plain.slice(0, maxLen - 1).trimEnd()}…` : plain
}

/** Merges server-loaded history with any in-flight local messages without creating StrictMode duplicates. */
export function mergeHistoryMessages(loaded: TutorMessage[], current: TutorMessage[]): TutorMessage[] {
  if (!current.length) return loaded
  const seenIds = new Set(loaded.map(m => m.id).filter((id): id is number => id !== undefined))
  const seenPairs = new Set(loaded.map(m => `${m.role}:${m.content}`))
  const extra = current.filter(m => {
    if (m.id !== undefined && seenIds.has(m.id)) return false
    return !seenPairs.has(`${m.role}:${m.content}`)
  })
  return [...loaded, ...extra]
}

export function relativeTime(utcStamp: string | undefined, lang: Lang, now: Date = new Date()): string {
  if (!utcStamp) return ''
  const dt = parseUtc(utcStamp)
  if (Number.isNaN(dt.getTime())) return ''
  const sec = Math.max(0, Math.floor((now.getTime() - dt.getTime()) / 1000))
  const es = lang === 'es'
  if (sec < 45) return es ? 'Ahora' : 'Just now'
  const min = Math.floor(sec / 60)
  if (min < 60) return es ? `Hace ${min} min` : `${min}m ago`
  const hr = Math.floor(min / 60)
  if (hr < 24) return es ? `Hace ${hr} h` : `${hr}h ago`
  const days = Math.floor(hr / 24)
  if (days < 7) return es ? `Hace ${days} d` : `${days}d ago`
  return new Intl.DateTimeFormat(lang, { month: 'short', day: 'numeric' }).format(dt)
}
