// Pure AI Tutor sidebar logic (no React; Node-testable in tests/tutor.test.mjs).
import { L, type Lang, type LText, type TutorContext, type TutorMessage, type TutorMode } from './types'
import { findLesson, findTopic, findUnit } from './data/topics'
import { findRadioPool, findRadioSub, subelementLabel } from './data/radio/index'
import { parseUtc } from './learning'
import { t } from './i18n'

export const TUTOR_MIN_W = 320
export const TUTOR_MAX_W = 640
export const TUTOR_DEFAULT_W = 380
export const TUTOR_WIDE_W = 540
export const TUTOR_WIDTH_KEY = 'dls-tutor-width'
export const TUTOR_MODE_KEY = 'dls-tutor-mode'

const LESSON_STEPS = ['teach', 'examples', 'interact', 'quiz']

export const clampTutorWidth = (w: number): number =>
  Math.round(Math.min(TUTOR_MAX_W, Math.max(TUTOR_MIN_W, Number.isFinite(w) ? w : TUTOR_DEFAULT_W)))

export const isExamLocked = (ctx: TutorContext): boolean => ctx.step === 'test'

export const effectiveTutorMode = (mode: TutorMode, ctx: TutorContext): TutorMode =>
  isExamLocked(ctx) ? 'coach' : mode

export const isRadioContext = (ctx: TutorContext): boolean =>
  Boolean(ctx.topicId?.startsWith('radio') || ctx.lessonId?.startsWith('radio'))

export const TUTOR_MODES: { id: TutorMode; label: LText; desc: LText }[] = [
  {
    id: 'coach',
    label: L('Coach', 'Guía'),
    desc: L('Socratic hints & guiding questions', 'Pistas y preguntas guiadas'),
  },
  {
    id: 'explain',
    label: L('Explain', 'Explicar'),
    desc: L('Clear step-by-step walkthroughs', 'Explicación paso a paso clara'),
  },
  {
    id: 'quiz',
    label: L('Quiz me', 'Pregúntame'),
    desc: L('1-question active recall checks', 'Preguntas rápidas de repaso'),
  },
]

const SAT_CHIPS: Record<string, LText[]> = {
  teach: [
    L('Explain this idea another way', 'Explícame esta idea de otra forma'),
    L('Give me a real-life example', 'Dame un ejemplo de la vida real'),
    L('Quiz me on the key rule', 'Hazme una pregunta sobre la regla clave'),
  ],
  examples: [
    L('Why does this step work?', '¿Por qué funciona este paso?'),
    L('Show me a similar example', 'Muéstrame un ejemplo parecido'),
    L('What mistake do people usually make here?', '¿Qué error suele cometerse aquí?'),
  ],
  interact: [
    L('Give me a hint, not the answer', 'Dame una pista, no la respuesta'),
    L('What should I notice here?', '¿En qué debería fijarme aquí?'),
  ],
  quiz: [
    L('Remind me of the key idea', 'Recuérdame la idea clave'),
    L('How can I double-check my work?', '¿Cómo puedo comprobar mi resultado?'),
  ],
  test: [
    L('Remind me of a key concept from this unit', 'Recuérdame una idea clave de esta unidad'),
    L('How can I check an answer on my own?', '¿Cómo puedo comprobar una respuesta por mi cuenta?'),
  ],
  'test-review': [
    L('Summarize what I missed and why', 'Resume en qué fallé y por qué'),
    L('Give me a quick drill on my weak spot', 'Dame un ejercicio rápido sobre mi punto débil'),
  ],
  general: [
    L('How should I plan my SAT study path?', '¿Cómo debo organizar mi estudio del SAT?'),
    L('What is a variable?', '¿Qué es una variable?'),
  ],
}

const RADIO_CHIPS: Record<string, LText[]> = {
  teach: [
    L('Explain this FCC rule or concept simply', 'Explícame esta regla FCC o concepto de forma sencilla'),
    L('Give me a memory hook for the exam', 'Dame un truco de memoria para el examen'),
    L('Quiz me with 1 quick exam-style question', 'Hazme 1 pregunta rápida estilo examen'),
  ],
  study: [
    L('Break down the tricky rules in this pool', 'Desglosa las reglas difíciles de este banco'),
    L('Give me mnemonics for these numbers', 'Dame reglas mnemotécnicas para estos números'),
  ],
  quiz: [
    L('Explain the concept behind this question', 'Explica el concepto detrás de esta pregunta'),
    L('How can I tell these choices apart?', '¿Cómo distingo entre estas opciones?'),
  ],
  test: [
    L('Remind me of the core rule without giving the answer', 'Recuérdame la regla base sin dar la respuesta'),
    L('What formula or Part 97 principle applies here?', '¿Qué fórmula o principio de la Parte 97 aplica aquí?'),
  ],
  'test-review': [
    L('Summarize my weakest subelements to review', 'Resume los subelementos que más debo repasar'),
    L('Give me memory tricks for the rules I missed', 'Dame trucos de memoria para lo que fallé'),
  ],
  general: [
    L('How do I pass the Technician FCC exam?', '¿Cómo apruebo el examen FCC Technician?'),
    L('Explain Ohm’s Law and power for ham radio', 'Explica la ley de Ohm y la potencia en radioafición'),
  ],
}

export function tutorStarterChips(ctx: TutorContext): LText[] {
  const step = ctx.step || ''
  const radio = isRadioContext(ctx)
  const bank = radio ? RADIO_CHIPS : SAT_CHIPS
  if (step === 'test') return bank.test
  if (step === 'test-review') return bank['test-review']
  if ((step === 'quiz' || step === 'review') && ctx.lastAnswer) {
    return [L('Why is my answer wrong?', '¿Por qué mi respuesta es incorrecta?'), ...bank.quiz]
  }
  if (step === 'quiz' || step === 'review') return bank.quiz
  return bank[step] || bank.general
}

export function tutorFollowUpChips(ctx: TutorContext): LText[] {
  if (isExamLocked(ctx)) {
    return [
      L('Give me one more hint', 'Dame otra pista'),
      L('Remind me of the formula or rule', 'Recuérdame la fórmula o regla'),
    ]
  }
  if (isRadioContext(ctx)) {
    return [
      L('Simpler analogy', 'Analogía más simple'),
      L('Memory hook', 'Truco de memoria'),
      L('Quiz me on this', 'Ponme a prueba'),
    ]
  }
  return [
    L('Simpler analogy', 'Analogía más simple'),
    L('Similar example', 'Ejemplo parecido'),
    L('Quiz me on this', 'Ponme a prueba'),
  ]
}

/** Human-readable context subtitle for the tutor header (never leaks raw "radio:T6" IDs). */
export function tutorLocationLabel(lang: Lang, ctx: TutorContext): string {
  const es = lang === 'es'
  const lid = ctx.lessonId || ''
  if (lid) {
    const rSub = findRadioSub(lid)
    if (rSub) {
      const modeTag = ctx.step === 'teach' ? (es ? ' · Guía' : ' · Guide')
        : ctx.step === 'study' ? (es ? ' · Banco' : ' · Pool')
          : ctx.step === 'test' ? (es ? ' · Examen' : ' · Exam')
            : ctx.step === 'quiz' ? (es ? ' · Práctica' : ' · Drill') : ''
      return `${rSub.sub.id} · ${subelementLabel(rSub.sub)[lang]}${modeTag}`
    }
    if (lid.startsWith('radio-exam:')) {
      const p = findRadioPool(lid.slice('radio-exam:'.length))
      if (p) return es ? `Simulacro FCC · ${p.shortTitle.es}` : `FCC Exam · ${p.shortTitle.en}`
    }
    if (lid.startsWith('radio:') && lid.endsWith(':study')) {
      const p = findRadioPool(lid.slice(6, -6))
      if (p) return es ? `${p.shortTitle.es} · Banco de estudio` : `${p.shortTitle.en} · Study Pool`
    }
    const satLesson = findLesson(lid)
    const step = ctx.step && LESSON_STEPS.includes(ctx.step) ? ` · ${t(lang, ctx.step)}` : ''
    if (satLesson) {
      return `${ctx.step === 'review' ? (es ? 'Repaso · ' : 'Review · ') : ''}${satLesson.lesson.id} ${satLesson.lesson.title[lang]}${step}`
    }
    if (ctx.lessonTitle) return `${ctx.lessonTitle}${step}`
    return `${es ? 'Lección' : 'Lesson'} ${lid}${step}`
  }
  if (ctx.unitId) {
    const unit = findUnit(ctx.unitId)
    if (unit) return `${t(lang, 'unitTest')} · ${unit.unit.title[lang]}`
  }
  if (ctx.topicId) {
    const tp = findTopic(ctx.topicId)
    if (tp) return tp.title[lang]
  }
  if (ctx.step === 'catalog') return es ? 'Catálogo de temas' : 'Topic catalog'
  if (ctx.step === 'dashboard') return t(lang, 'dashboard')
  if (ctx.step === 'review' || ctx.step === 'review-result') return es ? 'Repaso diario' : 'Daily review'
  return es ? 'Preguntas generales' : 'General study chat'
}

/** Resolves any persisted thread/note lessonId into a clean display label + optional navigation hash. */
export function resolveThreadTarget(lang: Lang, lessonId: string, fallbackTitle?: string): { label: string; href: string | null } {
  const es = lang === 'es'
  if (!lessonId) return { label: fallbackTitle || (es ? 'Chat general' : 'General study chat'), href: null }
  const rSub = findRadioSub(lessonId)
  if (rSub) {
    return {
      label: `${rSub.sub.id} · ${subelementLabel(rSub.sub)[lang]} (${rSub.pool.shortTitle[lang]})`,
      href: `#/radio/${rSub.pool.id}/learn/${rSub.sub.id}`,
    }
  }
  if (lessonId.startsWith('radio-exam:')) {
    const p = findRadioPool(lessonId.slice('radio-exam:'.length))
    if (p) return { label: es ? `Simulacro FCC · ${p.title.es}` : `FCC Practice Exam · ${p.title.en}`, href: `#/topic/${p.topicId}` }
  }
  if (lessonId.startsWith('radio:') && lessonId.endsWith(':study')) {
    const p = findRadioPool(lessonId.slice(6, -6))
    if (p) return { label: `${p.title[lang]} · ${es ? 'Banco' : 'Pool'}`, href: `#/radio/${p.id}/study` }
  }
  const sat = findLesson(lessonId)
  if (sat) return { label: `${sat.lesson.id} ${sat.lesson.title[lang]}`, href: `#/lesson/${sat.lesson.id}` }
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
