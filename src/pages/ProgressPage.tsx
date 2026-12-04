import { useState } from 'react'
import { TOPICS, findLesson, findUnit, topicLessons, unitNumber } from '../data/topics'
import { findRadioPool, findRadioSub, radioSubKey, subelementLabel } from '../data/radio/index'
import { radioPassPct, radioTopicSummary } from '../radioLogic'
import type { Attempt, Lang, PageProps } from '../types'
import { t } from '../i18n'
import Icon from '../components/Icon'
import { LevelLabel, LevelMark, WeekStrip } from '../components/dashboard/Mastery'
import { masteryLevel, parseUtc, streak, type MasteryLevel } from '../learning'

const LEVELS: [MasteryLevel, string, string][] = [
  ['new', 'Not opened yet', 'Aún sin abrir'],
  ['started', 'Opened, quiz not passed yet', 'Abierta, aún sin aprobar'],
  ['passed', 'Passed once at target score', 'Aprobada en la nota meta'],
  ['mastered', 'Passed again on a later session', 'Aprobada de nuevo'],
]

function attemptName(a: Attempt, lang: Lang) {
  const es = lang === 'es'
  if (a.ref_type === 'test' && a.ref_id.startsWith('radio-exam:')) {
    const pool = findRadioPool(a.ref_id.slice('radio-exam:'.length))
    if (pool) return es ? `Simulacro FCC: ${pool.title.es}` : `FCC Practice Exam: ${pool.title.en}`
  }
  if (a.ref_type === 'quiz' && a.ref_id.startsWith('radio:')) {
    const found = findRadioSub(a.ref_id)
    if (found) return `${found.sub.id} ${subelementLabel(found.sub)[lang]} (${found.pool.shortTitle[lang]})`
  }
  const lesson = a.ref_type === 'quiz' && findLesson(a.ref_id)
  if (lesson) return `${lesson.lesson.id} ${lesson.lesson.title[lang]}`
  const unit = a.ref_type === 'test' && findUnit(a.ref_id)
  if (unit) return `${t(lang, 'unitTest')}: ${unit.unit.title[lang]}`
  if (a.ref_type === 'review') return a.ref_id === 'extra' ? (es ? 'Práctica extra' : 'Extra practice') : (es ? 'Repaso diario' : 'Daily review')
  return es ? 'Actividad' : 'Activity'
}

export default function ProgressPage({ lang, progress, review, attempts, subscriptions, loaded }: PageProps) {
  const es = lang === 'es'
  const [today] = useState(() => new Date())
  const subSet = new Set(subscriptions)
  // Show subscribed topics plus any topic with saved progress or exam attempts so prior work stays visible.
  const activeTopics = TOPICS.filter(tp => {
    if (tp.status !== 'available') return false
    if (subSet.has(tp.id)) return true
    if (tp.radioPool) {
      const p = findRadioPool(tp.radioPool)
      if (!p) return false
      const s = radioTopicSummary(p, progress, attempts)
      return s.startedSubs > 0 || s.examAttempts.length > 0
    }
    return topicLessons(tp).some(l => !!progress[l.id])
  })

  const satTopics = activeTopics.filter(tp => !tp.radioPool)
  const radioTopics = activeTopics.filter(tp => !!tp.radioPool)
  const lessons = satTopics.flatMap(topicLessons)
  const levels: Record<string, MasteryLevel> = Object.fromEntries(lessons.map(l => [l.id, masteryLevel(l.id, progress, attempts)]))

  const radioLevel = (poolId: string, subId: string): MasteryLevel => {
    const p = findRadioPool(poolId)
    if (!p) return 'new'
    const k = radioSubKey(subId)
    const row = progress[k]
    if (!row) return 'new'
    if ((row.quiz_best ?? 0) >= radioPassPct(p)) {
      const passCount = attempts.filter(a => a.ref_type === 'quiz' && a.ref_id === k && a.passed).length
      return passCount >= 2 ? 'mastered' : 'passed'
    }
    return 'started'
  }

  let mastered = lessons.filter(l => levels[l.id] === 'mastered').length
  let passed = mastered + lessons.filter(l => levels[l.id] === 'passed').length
  let totalItems = lessons.length
  for (const tp of radioTopics) {
    const p = findRadioPool(tp.radioPool ?? '')
    if (!p) continue
    totalItems += p.subelements.length
    for (const s of p.subelements) {
      const lv = radioLevel(p.id, s.id)
      if (lv === 'mastered') { mastered++; passed++ }
      else if (lv === 'passed') passed++
    }
  }

  const days = streak(attempts, today)
  const date = new Intl.DateTimeFormat(lang, { dateStyle: 'medium', timeStyle: 'short' })

  if (!loaded) return <p className="muted">{es ? 'Cargando…' : 'Loading…'}</p>

  const summaryUnit = radioTopics.length > 0 && satTopics.length === 0
    ? (es ? `de ${totalItems} subelementos aprobados` : `of ${totalItems} subelements passed`)
    : radioTopics.length > 0
      ? (es ? `de ${totalItems} lecciones y subelementos aprobados` : `of ${totalItems} lessons & subelements passed`)
      : (es ? `de ${totalItems} lecciones aprobadas` : `of ${totalItems} lessons passed`)

  return <div className="progresspage">
    <h1>{t(lang, 'progress')}</h1>

    <section className="card psummary">
      <div>
        <p className="statvalue">{passed} <small>{summaryUnit}</small></p>
        <p className="small muted">{es ? `${mastered} dominadas` : `${mastered} mastered`}</p>
      </div>
      <div>
        <p className="statlabel"><Icon name="calendar" size={16} /> {es ? 'Últimos 7 días' : 'Last 7 days'}</p>
        <WeekStrip attempts={attempts} lang={lang} today={today} />
        {days > 0 && <p className="small muted">{es ? `${days} ${days === 1 ? 'día seguido' : 'días seguidos'}` : `${days} ${days === 1 ? 'day' : 'days'} in a row`}</p>}
      </div>
    </section>

    <section aria-labelledby="mastery-title">
      <h2 id="mastery-title">{t(lang, 'masteryByLesson')}</h2>
      {activeTopics.length === 0 ? <section className="card emptycard">
        <p className="muted">{es
          ? 'Suscríbete a un tema en el catálogo para empezar a seguir tu dominio por lección o subelemento.'
          : 'Subscribe to a topic in the catalog to start tracking mastery across lessons and exam subelements.'}</p>
        <a className="btn primary" href="#/catalog"><Icon name="compass" size={16} /> {t(lang, 'exploreCatalog')}</a>
      </section> : <>
        <ul className="mlegend">{LEVELS.map(([lv, en, sp]) => <li key={lv}>
          <LevelMark level={lv} /> <strong><LevelLabel level={lv} lang={lang} /></strong> <span className="muted">{es ? sp : en}</span>
        </li>)}</ul>
        {activeTopics.map(tp => {
          const pool = tp.radioPool ? findRadioPool(tp.radioPool) : undefined
          if (pool) {
            const stat = radioTopicSummary(pool, progress, attempts)
            return <section key={tp.id} className="progtopic">
              <div className="progtopic-head">
                <a className="progtopic-link" href={`#/topic/${tp.id}`}>
                  <span className="topicicon sm radio" aria-hidden="true">{tp.icon}</span>
                  <span>{tp.title[lang]}</span>
                </a>
                <span className="small muted">
                  {stat.passedSubs} {es ? 'de' : 'of'} {stat.totalSubs} {es ? 'subelementos aprobados' : 'subelements passed'}
                  {stat.bestExam && ` · ${es ? 'Mejor examen' : 'Best exam'}: ${stat.bestExam.score}%`}
                  {!subSet.has(tp.id) && ` · ${es ? 'No en tu panel' : 'Not on dashboard'}`}
                </span>
              </div>
              <section className="gridunit">
                <h3>{es ? `Elemento ${pool.element} · Subelementos oficiales` : `Element ${pool.element} · Official Subelements`}</h3>
                <ul className="mgrid">{pool.subelements.map(sub => {
                  const k = radioSubKey(sub.id)
                  const lv = radioLevel(pool.id, sub.id)
                  const best = progress[k]?.quiz_best ?? 0
                  return <li key={sub.id}>
                    <a className={`mcell ${lv}`} href={`#/radio/${pool.id}/drill/${sub.id}`}>
                      <span className="mc-title">{sub.id} {subelementLabel(sub)[lang]}</span>
                      <span className="mc-level"><LevelMark level={lv} /> <LevelLabel level={lv} lang={lang} />{best > 0 && ` · ${best}%`}</span>
                      {review.some(r => r.lesson_id === k) && <span className="dtag flagtag"><Icon name="alert" size={13} /> {es ? 'Conviene repasar' : 'Review suggested'}</span>}
                    </a>
                  </li>
                })}</ul>
              </section>
            </section>
          }

          const tpLessons = topicLessons(tp)
          const tpPassed = tpLessons.filter(l => levels[l.id] === 'passed' || levels[l.id] === 'mastered').length
          return <section key={tp.id} className="progtopic">
            <div className="progtopic-head">
              <a className="progtopic-link" href={`#/topic/${tp.id}`}>
                <span className="topicicon sm" aria-hidden="true">{tp.icon}</span>
                <span>{tp.title[lang]}</span>
              </a>
              <span className="small muted">
                {tpPassed} {es ? 'de' : 'of'} {tpLessons.length} {es ? 'aprobadas' : 'passed'}
                {!subSet.has(tp.id) && ` · ${es ? 'No en tu panel' : 'Not on dashboard'}`}
              </span>
            </div>
            {tp.units.map(u => <section key={u.id} className="gridunit">
              <h3>{es ? 'Unidad' : 'Unit'} {unitNumber(tp, u)} · {u.title[lang]}</h3>
              <ul className="mgrid">{u.lessons.map(l => {
                const best = progress[l.id]?.quiz_best ?? 0
                return <li key={l.id}>
                  <a className={`mcell ${levels[l.id]}`} href={`#/lesson/${l.id}`}>
                    <span className="mc-title">{l.id} {l.title[lang]}</span>
                    <span className="mc-level"><LevelMark level={levels[l.id]} /> <LevelLabel level={levels[l.id]} lang={lang} />{best > 0 && ` · ${best}%`}</span>
                    {review.some(r => r.lesson_id === l.id) && <span className="dtag flagtag"><Icon name="alert" size={13} /> {es ? 'Conviene repasar' : 'Review suggested'}</span>}
                  </a>
                </li>
              })}</ul>
            </section>)}
          </section>
        })}
      </>}
    </section>

    <section aria-labelledby="hist-title">
      <h2 id="hist-title">{t(lang, 'attempts')}</h2>
      {attempts.length === 0
        ? <p className="muted">{es ? 'Aquí aparecerán tus resultados de cuestionarios y exámenes.' : 'Your quiz and test results will appear here.'}</p>
        : <table className="table history">
          <thead><tr><th>{es ? 'Actividad' : 'Activity'}</th><th>{es ? 'Resultado' : 'Result'}</th><th>{es ? 'Fecha' : 'Date'}</th></tr></thead>
          <tbody>{attempts.slice(0, 20).map((a, i) => <tr key={i}>
            <td>{attemptName(a, lang)}</td>
            <td className="nowrap">{a.score}%{a.ref_type !== 'review' && <> · {a.passed ? <span className="ok"><Icon name="check" size={14} /> {es ? 'Aprobado' : 'Passed'}</span> : <span className="muted">{es ? 'Aún no' : 'Not yet'}</span>}</>}</td>
            <td>{date.format(parseUtc(a.created_at))}</td>
          </tr>)}</tbody>
        </table>}
    </section>
  </div>
}
