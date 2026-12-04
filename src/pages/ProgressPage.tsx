import { useState } from 'react'
import { TOPICS, findLesson, findUnit, topicLessons, unitNumber } from '../data/topics'
import type { Attempt, Lang, PageProps } from '../types'
import { t } from '../i18n'
import Icon from '../components/Icon'
import { LevelLabel, LevelMark, WeekStrip } from '../components/dashboard/Mastery'
import { masteryLevel, parseUtc, streak, type MasteryLevel } from '../learning'

const LEVELS: [MasteryLevel, string, string][] = [
  ['new', 'Not opened yet', 'Aún sin abrir'],
  ['started', 'Opened, quiz not passed yet', 'Abierta, cuestionario aún sin aprobar'],
  ['passed', 'Quiz score of 80% or more', '80% o más en el cuestionario'],
  ['mastered', 'Passed again on a later day', 'Aprobada de nuevo otro día'],
]

function attemptName(a: Attempt, lang: Lang) {
  const es = lang === 'es'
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
  // Show subscribed topics plus any topic with saved progress so prior work stays visible.
  const activeTopics = TOPICS.filter(tp => tp.status === 'available' && (subSet.has(tp.id) || topicLessons(tp).some(l => !!progress[l.id])))
  const lessons = activeTopics.flatMap(topicLessons)
  const levels: Record<string, MasteryLevel> = Object.fromEntries(lessons.map(l => [l.id, masteryLevel(l.id, progress, attempts)]))
  const mastered = lessons.filter(l => levels[l.id] === 'mastered').length
  const passed = mastered + lessons.filter(l => levels[l.id] === 'passed').length
  const days = streak(attempts, today)
  const date = new Intl.DateTimeFormat(lang, { dateStyle: 'medium', timeStyle: 'short' })

  if (!loaded) return <p className="muted">{es ? 'Cargando…' : 'Loading…'}</p>

  return <div className="progresspage">
    <h1>{t(lang, 'progress')}</h1>

    <section className="card psummary">
      <div>
        <p className="statvalue">{passed} <small>{es ? `de ${lessons.length} lecciones aprobadas` : `of ${lessons.length} lessons passed`}</small></p>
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
          ? 'Suscríbete a un tema en el catálogo para empezar a seguir tu dominio por lección.'
          : 'Subscribe to a topic in the catalog to start tracking lesson mastery.'}</p>
        <a className="btn primary" href="#/catalog"><Icon name="compass" size={16} /> {t(lang, 'exploreCatalog')}</a>
      </section> : <>
        <ul className="mlegend">{LEVELS.map(([lv, en, sp]) => <li key={lv}>
          <LevelMark level={lv} /> <strong><LevelLabel level={lv} lang={lang} /></strong> <span className="muted">{es ? sp : en}</span>
        </li>)}</ul>
        {activeTopics.map(tp => {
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
