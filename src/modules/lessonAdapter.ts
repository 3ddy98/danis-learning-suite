import { L, type TutorContext } from '../types'
import { t } from '../i18n'
import {
  catalogTopicLessons,
  catalogUnitNumber,
  findCatalogLesson,
  findCatalogTopic,
  findCatalogUnit,
} from '../data/catalog'
import { masteryMap, nextLesson } from '../learning'
import type { ModuleAdapter } from './types'

const LESSON_STEPS = ['teach', 'examples', 'interact', 'quiz']

/** Reusable ModuleAdapter for any lesson-based subject (SAT Math, R&W, Programming, Languages, etc.). */
export const lessonAdapter: ModuleAdapter = {
  kind: 'lesson',

  summarizeTopic(tp, lang, progress, _attempts, review) {
    const es = lang === 'es'
    const lessons = catalogTopicLessons(tp)
    const ids = lessons.map(l => l.id)
    const idSet = new Set(ids)
    const passed = ids.filter(id => (progress[id]?.quiz_best ?? 0) >= 80).length
    const started = ids.some(id => !!progress[id])
    const total = ids.length
    const pct = Math.round((passed / Math.max(1, total)) * 100)
    const complete = total > 0 && passed === total
    const nextId = nextLesson(ids, progress)
    const next = nextId ? findCatalogLesson(nextId) : undefined
    const totalMin = lessons.reduce((sum, l) => sum + l.minutes, 0)
    const hours = Math.max(1, Math.round(totalMin / 60))

    return {
      passed,
      total,
      started,
      complete,
      pct,
      unitNoun: L('lessons', 'lecciones'),
      stepBadge: es ? `Paso ${tp.meta.step}` : `Step ${tp.meta.step}`,
      statusText: complete ? (es ? 'Completado' : 'Complete') : started ? (es ? 'En progreso' : 'In progress') : (es ? 'Sin empezar' : 'Not started'),
      progressLine: es ? `${passed} de ${total} aprobadas · ${tp.unitMeta.length} ${t(lang, 'units')}` : `${passed} of ${total} passed · ${tp.unitMeta.length} ${t(lang, 'units')}`,
      metaItems: [
        { icon: 'book', text: `${tp.unitMeta.length} ${t(lang, 'units')} · ${total} ${t(lang, 'lessons')}` },
        { icon: 'clock', text: `~${hours} ${es ? 'h' : 'hrs'}` },
      ],
      highlights: tp.unitMeta.map(u => u.title[lang]),
      highlightsAriaLabel: es ? 'Unidades incluidas' : 'Included units',
      nextItem: next ? {
        prefix: started ? (es ? 'Siguiente:' : 'Up next:') : (es ? 'Empieza con:' : 'Start with:'),
        label: `${next.lesson.id} ${next.lesson.title[lang]}`,
      } : undefined,
      doneText: es ? 'Todas las lecciones aprobadas' : 'All lessons passed',
      openLabel: es ? 'Abrir tema' : 'Open topic',
      previewLabel: es ? 'Ver lecciones' : 'Preview lessons',
      flagCount: review.filter(r => idSet.has(r.lesson_id)).length,
      accentClass: '',
      searchHaystack: tp.unitMeta.flatMap(u => [u.title.en, u.title.es]).join(' '),
    }
  },

  summarizeCategory(catTopics, lang, progress) {
    const es = lang === 'es'
    const avail = catTopics.filter(tp => tp.status === 'available')
    const lessons = avail.flatMap(catalogTopicLessons)
    const passed = lessons.filter(l => (progress[l.id]?.quiz_best ?? 0) >= 80).length
    return es
      ? `${avail.length} de ${catTopics.length} temas listos · ${passed}/${lessons.length} lecciones aprobadas`
      : `${avail.length} of ${catTopics.length} topics ready · ${passed}/${lessons.length} lessons passed`
  },

  hasActivity(tp, progress) {
    return catalogTopicLessons(tp).some(l => !!progress[l.id])
  },

  masteryGroups(tp, lang, progress, attempts, review, results) {
    const es = lang === 'es'
    const lessons = catalogTopicLessons(tp)
    const levels = masteryMap(lessons.map(l => l.id), progress, attempts, results)
    const reviewSet = new Set(review.map(r => r.lesson_id))
    let mastered = 0
    let passed = 0
    for (const l of lessons) {
      if (levels[l.id] === 'mastered') { mastered++; passed++ }
      else if (levels[l.id] === 'passed') passed++
    }
    const groups = tp.unitMeta.map(u => ({
      id: u.id,
      heading: `${es ? 'Unidad' : 'Unit'} ${catalogUnitNumber(tp, u)} · ${u.title[lang]}`,
      cells: u.lessons.map(l => ({
        id: l.id,
        title: `${l.id} ${l.title[lang]}`,
        href: `#/lesson/${l.id}`,
        level: levels[l.id] ?? 'new',
        best: progress[l.id]?.quiz_best ?? 0,
        flagged: reviewSet.has(l.id),
      })),
    }))
    return {
      groups,
      summaryText: es ? `${passed} de ${lessons.length} aprobadas` : `${passed} of ${lessons.length} passed`,
      passed,
      mastered,
      total: lessons.length,
    }
  },

  resolveFlag(itemId, lang) {
    const f = findCatalogLesson(itemId)
    if (!f) return null
    return {
      lessonId: f.lesson.id,
      title: `${f.lesson.id} ${f.lesson.title[lang]}`,
      topicTitle: f.topic.title[lang],
      actionLabel: t(lang, 'reviewLesson'),
      route: `lesson/${f.lesson.id}`,
    }
  },

  resolveAttempt(a, lang) {
    if (a.ref_type === 'quiz') {
      const f = findCatalogLesson(a.ref_id)
      if (f) return `${f.lesson.id} ${f.lesson.title[lang]}`
    }
    if (a.ref_type === 'test') {
      const u = findCatalogUnit(a.ref_id)
      if (u) return `${t(lang, 'unitTest')}: ${u.unit.title[lang]}`
    }
    return null
  },

  resolveTutorLocation(lang, ctx: TutorContext) {
    const es = lang === 'es'
    if (ctx.lessonId) {
      const f = findCatalogLesson(ctx.lessonId)
      if (f) {
        const step = ctx.step && LESSON_STEPS.includes(ctx.step) ? ` · ${t(lang, ctx.step)}` : ''
        return `${ctx.step === 'review' ? (es ? 'Repaso · ' : 'Review · ') : ''}${f.lesson.id} ${f.lesson.title[lang]}${step}`
      }
    }
    if (ctx.unitId) {
      const u = findCatalogUnit(ctx.unitId)
      if (u) return `${t(lang, 'unitTest')} · ${u.unit.title[lang]}`
    }
    if (ctx.topicId) {
      const tp = findCatalogTopic(ctx.topicId)
      if (tp && tp.module === 'lesson') return tp.title[lang]
    }
    return null
  },

  resolveThreadTarget(lang, lessonId) {
    const f = findCatalogLesson(lessonId)
    if (!f) return null
    return { label: `${f.lesson.id} ${f.lesson.title[lang]}`, href: `#/lesson/${f.lesson.id}` }
  },

  tutorChips() {
    // Lesson-based modules use the framework's default step-aware chips in tutorLogic.ts.
    return null
  },

  isReviewable(itemId) {
    return !!findCatalogLesson(itemId)
  },
}
