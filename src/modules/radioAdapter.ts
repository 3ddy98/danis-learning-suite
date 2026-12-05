import { L, type Attempt, type Progress, type TutorContext } from '../types'
import {
  findRadioMeta,
  findRadioSubMeta,
  radioPassPct,
  radioSubKey,
  subelementLabel,
  type RadioPoolMeta,
} from '../data/radio/meta'
import type { MasteryLevel } from '../learning'
import type { ModuleAdapter } from './types'

/** Pure lightweight summary helper for a radio pool (zero full question JSON imports). */
export function radioMetaSummary(pool: RadioPoolMeta, progress: Progress, attempts: Attempt[]) {
  const passPct = radioPassPct(pool)
  const subKeys = pool.subelements.map(s => radioSubKey(s.id))
  const passedSubs = subKeys.filter(k => (progress[k]?.quiz_best ?? 0) >= passPct).length
  const startedSubs = subKeys.filter(k => !!progress[k]).length
  const examRef = `radio-exam:${pool.id}`
  const examAttempts = attempts.filter(a => a.ref_type === 'test' && a.ref_id === examRef)
  const bestExam = examAttempts.reduce<Attempt | null>((best, a) => (!best || a.score > best.score ? a : best), null)
  const passedExams = examAttempts.filter(a => !!a.passed).length
  const nextSub = pool.subelements.find(s => (progress[radioSubKey(s.id)]?.quiz_best ?? 0) < passPct)
  return {
    passPct,
    totalSubs: pool.subelements.length,
    passedSubs,
    startedSubs,
    pct: Math.round((passedSubs / Math.max(1, pool.subelements.length)) * 100),
    examAttempts,
    bestExam,
    passedExams,
    nextSub,
    complete: passedSubs === pool.subelements.length && passedExams > 0,
  }
}

function radioSubMastery(pool: RadioPoolMeta, subId: string, progress: Progress, attempts: Attempt[]): MasteryLevel {
  const k = radioSubKey(subId)
  const row = progress[k]
  if (!row) return 'new'
  if ((row.quiz_best ?? 0) >= radioPassPct(pool)) {
    const passCount = attempts.filter(a => a.ref_type === 'quiz' && a.ref_id === k && a.passed).length
    return passCount >= 2 ? 'mastered' : 'passed'
  }
  return 'started'
}

function isRadioCtx(ctx: TutorContext): boolean {
  const lid = ctx.lessonId || ''
  return lid.startsWith('radio:') || lid.startsWith('radio-exam:') || (ctx.topicId || '').startsWith('radio-')
}

/** ModuleAdapter for FCC Amateur Radio licensing question pools (reference pattern for specialized exam modules). */
export const radioAdapter: ModuleAdapter = {
  kind: 'radio-pool',

  summarizeTopic(tp, lang, progress, attempts, review) {
    const es = lang === 'es'
    const pool = tp.radioPool ? findRadioMeta(tp.radioPool) : undefined
    if (!pool) {
      return {
        passed: 0, total: 0, started: false, complete: false, pct: 0,
        unitNoun: L('subelements', 'subelementos'),
        stepBadge: es ? `Licencia ${tp.meta.step}` : `License ${tp.meta.step}`,
        statusText: es ? 'Sin empezar' : 'Not started',
        progressLine: '', metaItems: [], highlights: [], highlightsAriaLabel: '',
        doneText: '', openLabel: es ? 'Abrir preparación' : 'Open exam prep',
        previewLabel: es ? 'Explorar banco' : 'Preview pool', flagCount: 0, accentClass: 'radio', searchHaystack: '',
      }
    }
    const stat = radioMetaSummary(pool, progress, attempts)
    const keySet = new Set(pool.subelements.map(s => radioSubKey(s.id)))
    const started = stat.startedSubs > 0 || stat.examAttempts.length > 0
    return {
      passed: stat.passedSubs,
      total: stat.totalSubs,
      started,
      complete: stat.complete,
      pct: stat.pct,
      unitNoun: L('subelements', 'subelementos'),
      stepBadge: es ? `Licencia ${tp.meta.step}` : `License ${tp.meta.step}`,
      statusText: stat.complete ? (es ? 'Listo para el examen' : 'Exam ready') : started ? (es ? 'En progreso' : 'In progress') : (es ? 'Sin empezar' : 'Not started'),
      progressLine: `${stat.passedSubs} ${es ? 'de' : 'of'} ${stat.totalSubs} ${es ? 'subelementos' : 'subelements'}${stat.bestExam ? ` · ${es ? 'Mejor examen' : 'Best exam'}: ${stat.bestExam.score}%` : ''}`,
      metaItems: [
        { icon: 'clipboard', text: `${pool.pool_size} ${es ? 'preguntas oficiales' : 'official Qs'} · ${pool.subelements.length} ${es ? 'subelementos' : 'subelements'}` },
        { icon: 'target', text: `${pool.passing_score}/${pool.exam_questions} (${stat.passPct}%) ${es ? 'para aprobar' : 'to pass'}` },
      ],
      highlights: pool.subelements.map(s => `${s.id} · ${subelementLabel(s)[lang]}`),
      highlightsAriaLabel: es ? 'Subelementos del examen' : 'Exam subelements',
      nextItem: stat.nextSub ? {
        prefix: started ? (es ? 'Siguiente:' : 'Drill next:') : (es ? 'Empieza con:' : 'Start with:'),
        label: `${stat.nextSub.id} ${subelementLabel(stat.nextSub)[lang]}`,
      } : undefined,
      doneText: es ? 'Todos los subelementos aprobados' : 'All subelements passed',
      openLabel: es ? 'Abrir preparación' : 'Open exam prep',
      previewLabel: es ? 'Explorar banco' : 'Preview pool',
      flagCount: review.filter(r => keySet.has(r.lesson_id)).length,
      accentClass: 'radio',
      searchHaystack: [
        pool.license_class, `element ${pool.element}`, pool.pool, 'ham radio', 'fcc', 'ncvec',
        ...pool.subelements.flatMap(s => [s.id, s.title, ...s.topics.flatMap(g => [g.group, g.title])]),
      ].join(' '),
    }
  },

  summarizeCategory(catTopics, lang, progress, attempts) {
    const es = lang === 'es'
    const avail = catTopics.filter(tp => tp.status === 'available')
    const totalQ = avail.reduce((s, tp) => s + (findRadioMeta(tp.radioPool ?? '')?.pool_size ?? 0), 0)
    const passedExams = avail.filter(tp => {
      const p = findRadioMeta(tp.radioPool ?? '')
      return p ? radioMetaSummary(p, progress, attempts).passedExams > 0 : false
    }).length
    return es
      ? `${avail.length} licencias listas · ${totalQ} preguntas oficiales${passedExams ? ` · ${passedExams}/${avail.length} exámenes aprobados` : ''}`
      : `${avail.length} licenses ready · ${totalQ} official questions${passedExams ? ` · ${passedExams}/${avail.length} exams passed` : ''}`
  },

  hasActivity(tp, progress, attempts) {
    const p = tp.radioPool ? findRadioMeta(tp.radioPool) : undefined
    if (!p) return false
    const s = radioMetaSummary(p, progress, attempts)
    return s.startedSubs > 0 || s.examAttempts.length > 0
  },

  masteryGroups(tp, lang, progress, attempts, review) {
    const es = lang === 'es'
    const pool = tp.radioPool ? findRadioMeta(tp.radioPool) : undefined
    if (!pool) return { groups: [], summaryText: '', passed: 0, mastered: 0, total: 0 }
    const stat = radioMetaSummary(pool, progress, attempts)
    const reviewSet = new Set(review.map(r => r.lesson_id))
    let mastered = 0
    let passed = 0
    const cells = pool.subelements.map(sub => {
      const k = radioSubKey(sub.id)
      const lv = radioSubMastery(pool, sub.id, progress, attempts)
      if (lv === 'mastered') { mastered++; passed++ }
      else if (lv === 'passed') passed++
      return {
        id: sub.id,
        title: `${sub.id} ${subelementLabel(sub)[lang]}`,
        href: `#/radio/${pool.id}/drill/${sub.id}`,
        level: lv,
        best: progress[k]?.quiz_best ?? 0,
        flagged: reviewSet.has(k),
      }
    })
    return {
      groups: [{
        id: pool.id,
        heading: es ? `Elemento ${pool.element} · Subelementos oficiales` : `Element ${pool.element} · Official Subelements`,
        cells,
      }],
      summaryText: `${stat.passedSubs} ${es ? 'de' : 'of'} ${stat.totalSubs} ${es ? 'subelementos aprobados' : 'subelements passed'}${stat.bestExam ? ` · ${es ? 'Mejor examen' : 'Best exam'}: ${stat.bestExam.score}%` : ''}`,
      passed,
      mastered,
      total: pool.subelements.length,
    }
  },

  resolveFlag(itemId, lang) {
    const rf = findRadioSubMeta(itemId)
    if (!rf) return null
    const es = lang === 'es'
    return {
      lessonId: itemId,
      title: `${rf.sub.id} ${subelementLabel(rf.sub)[lang]}`,
      topicTitle: rf.pool.title[lang],
      actionLabel: es ? 'Practicar subelemento' : 'Drill subelement',
      route: `radio/${rf.pool.id}/drill/${rf.sub.id}`,
    }
  },

  resolveAttempt(a, lang) {
    const es = lang === 'es'
    if (a.ref_type === 'test' && a.ref_id.startsWith('radio-exam:')) {
      const pool = findRadioMeta(a.ref_id.slice('radio-exam:'.length))
      if (pool) return es ? `Simulacro FCC: ${pool.title.es}` : `FCC Practice Exam: ${pool.title.en}`
    }
    if (a.ref_type === 'quiz' && a.ref_id.startsWith('radio:')) {
      const found = findRadioSubMeta(a.ref_id)
      if (found) return `${found.sub.id} ${subelementLabel(found.sub)[lang]} (${found.pool.shortTitle[lang]})`
    }
    return null
  },

  resolveTutorLocation(lang, ctx: TutorContext) {
    const es = lang === 'es'
    const lid = ctx.lessonId || ''
    if (lid) {
      const rSub = findRadioSubMeta(lid)
      if (rSub) {
        const modeTag = ctx.step === 'teach' ? (es ? ' · Guía' : ' · Guide')
          : ctx.step === 'study' ? (es ? ' · Banco' : ' · Pool')
            : ctx.step === 'test' ? (es ? ' · Examen' : ' · Exam')
              : ctx.step === 'quiz' ? (es ? ' · Práctica' : ' · Drill') : ''
        return `${rSub.sub.id} · ${subelementLabel(rSub.sub)[lang]}${modeTag}`
      }
      if (lid.startsWith('radio-exam:')) {
        const p = findRadioMeta(lid.slice('radio-exam:'.length))
        if (p) return es ? `Simulacro FCC · ${p.shortTitle.es}` : `FCC Exam · ${p.shortTitle.en}`
      }
      if (lid.startsWith('radio:') && lid.endsWith(':study')) {
        const p = findRadioMeta(lid.slice(6, -6))
        if (p) return es ? `${p.shortTitle.es} · Banco de estudio` : `${p.shortTitle.en} · Study Pool`
      }
    }
    if (ctx.topicId && ctx.topicId.startsWith('radio-')) {
      const p = findRadioMeta(ctx.topicId)
      if (p) return p.title[lang]
    }
    return null
  },

  resolveThreadTarget(lang, lessonId) {
    const es = lang === 'es'
    const rSub = findRadioSubMeta(lessonId)
    if (rSub) {
      return {
        label: `${rSub.sub.id} · ${subelementLabel(rSub.sub)[lang]} (${rSub.pool.shortTitle[lang]})`,
        href: `#/radio/${rSub.pool.id}/learn/${rSub.sub.id}`,
      }
    }
    if (lessonId.startsWith('radio-exam:')) {
      const p = findRadioMeta(lessonId.slice('radio-exam:'.length))
      if (p) return { label: es ? `Simulacro FCC · ${p.title.es}` : `FCC Practice Exam · ${p.title.en}`, href: `#/topic/${p.topicId}` }
    }
    if (lessonId.startsWith('radio:') && lessonId.endsWith(':study')) {
      const p = findRadioMeta(lessonId.slice(6, -6))
      if (p) return { label: `${p.title[lang]} · ${es ? 'Banco' : 'Pool'}`, href: `#/radio/${p.id}/study` }
    }
    return null
  },

  tutorChips(ctx) {
    if (!isRadioCtx(ctx)) return null
    if (ctx.step === 'test') {
      return {
        starters: [
          L('Remind me of the core rule without giving the answer', 'Recuérdame la regla clave sin dar la respuesta'),
          L('What formula or Part 97 principle applies here?', '¿Qué fórmula o principio de la Parte 97 aplica aquí?'),
        ],
      }
    }
    if (ctx.step === 'study') {
      return {
        starters: [
          L('Break down the tricky rules in this pool', 'Resume las reglas más difíciles de este banco'),
          L('Give me mnemonics for these numbers', 'Dame reglas mnemotécnicas para estos números'),
        ],
      }
    }
    if (ctx.step === 'quiz') {
      return {
        starters: [
          ...(ctx.lastAnswer ? [L('Why is my answer wrong?', '¿Por qué está mal mi respuesta?')] : []),
          L('Walk me through the Part 97 rule or formula', 'Explícame la regla Parte 97 o fórmula'),
          L('Give me a quick memory trick for this', 'Dame un truco rápido para recordar esto'),
        ],
      }
    }
    return {
      starters: [
        L('Explain the key Part 97 rules here', 'Explica las reglas clave de la Parte 97 aquí'),
        L('Give me memory tricks for these limits', 'Dame trucos de memoria para estos límites'),
        L('Quiz me on a tricky exam concept', 'Hazme una pregunta difícil de examen'),
      ],
    }
  },

  isReviewable() {
    return false
  },
}
