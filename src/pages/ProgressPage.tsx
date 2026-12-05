import { useMemo, useState } from 'react'
import { CATALOG_TOPICS } from '../data/catalog'
import {
  getAdapter,
  hasTopicActivity,
  resolveAttemptLabel,
  topicMasteryGroups,
} from '../modules/registry'
import type { BambooKind, PageProps } from '../types'
import { t } from '../i18n'
import Icon from '../components/Icon'
import { LevelLabel, LevelMark, WeekStrip } from '../components/dashboard/Mastery'
import { lessonResults, parseUtc, streak, type MasteryLevel } from '../learning'
import { BAMBOO_KIND_LABELS, BAMBOO_POINTS, bambooTier } from '../bambooLogic'

const BAMBOO_KINDS: BambooKind[] = ['lesson', 'explanation', 'minigame', 'quiz', 'test', 'review']
const KIND_RATE: Record<BambooKind, string> = {
  lesson: `+${BAMBOO_POINTS.lesson}`,
  explanation: `+${BAMBOO_POINTS.explanation}`,
  minigame: `+${BAMBOO_POINTS.minigame}`,
  quiz: `+${BAMBOO_POINTS.quizPass}`,
  test: `+${BAMBOO_POINTS.testPass}`,
  review: `+${BAMBOO_POINTS.review}`,
}

const LEVELS: [MasteryLevel, string, string][] = [
  ['new', 'Not opened yet', 'Aún sin abrir'],
  ['started', 'Opened, quiz not passed yet', 'Abierta, aún sin aprobar'],
  ['passed', 'Passed once at target score', 'Aprobada en la nota meta'],
  ['mastered', 'Passed again on a later session', 'Aprobada de nuevo'],
]

export default function ProgressPage({ lang, progress, review, attempts, bamboo, subscriptions, loaded }: PageProps) {
  const es = lang === 'es'
  const [today] = useState(() => new Date())
  const subSet = new Set(subscriptions)
  const rank = bambooTier(bamboo.total)

  // Parse attempt JSON payloads ONCE per render (O(A) instead of O(L × A)).
  const parsedResults = useMemo(() => lessonResults(attempts), [attempts])

  // Show subscribed topics plus any topic with saved progress or exam attempts so prior work stays visible.
  const activeTopics = CATALOG_TOPICS.filter(tp =>
    tp.status === 'available' && (subSet.has(tp.id) || hasTopicActivity(tp, progress, attempts)),
  )

  const topicRows = activeTopics.map(tp => ({
    tp,
    accentClass: tp.module === 'radio-pool' ? 'radio' : '',
    noun: getAdapter(tp).summarizeTopic(tp, lang, progress, attempts, review).unitNoun[lang],
    ...topicMasteryGroups(tp, lang, progress, attempts, review, parsedResults),
  }))

  const mastered = topicRows.reduce((s, r) => s + r.mastered, 0)
  const passed = topicRows.reduce((s, r) => s + r.passed, 0)
  const totalItems = topicRows.reduce((s, r) => s + r.total, 0)
  const nouns = [...new Set(topicRows.map(r => r.noun))]
  const summaryUnit = nouns.length > 0
    ? (es ? `de ${totalItems} ${nouns.join(' y ')} aprobados` : `of ${totalItems} ${nouns.join(' & ')} passed`)
    : (es ? `de ${totalItems} lecciones aprobadas` : `of ${totalItems} lessons passed`)

  const days = streak(attempts, today)
  const date = new Intl.DateTimeFormat(lang, { dateStyle: 'medium', timeStyle: 'short' })

  if (!loaded) return <p className="muted">{es ? 'Cargando…' : 'Loading…'}</p>

  return <div className="progresspage">
    <h1>{t(lang, 'progress')}</h1>

    <section className="card psummary">
      <div>
        <p className="statlabel"><Icon name="bamboo" size={16} /> {t(lang, 'bambooCanes')}</p>
        <p className="statvalue">{bamboo.total.toLocaleString()} <small>{rank.tier.title[lang]}</small></p>
        <p className="small muted">{rank.toNext > 0
          ? (es ? `${rank.toNext} más para el siguiente nivel` : `${rank.toNext} more to next rank`)
          : (es ? 'Nivel máximo alcanzado' : 'Top rank reached')}</p>
      </div>
      <div>
        <p className="statvalue">{passed} <small>{summaryUnit}</small></p>
        <p className="small muted">{es ? `${mastered} dominadas` : `${mastered} mastered`}</p>
      </div>
      <div>
        <p className="statlabel"><Icon name="calendar" size={16} /> {es ? 'Últimos 7 días' : 'Last 7 days'}</p>
        <WeekStrip attempts={attempts} lang={lang} today={today} />
        {days > 0 && <p className="small muted">{es ? `${days} ${days === 1 ? 'día seguido' : 'días seguidos'}` : `${days} ${days === 1 ? 'day' : 'days'} in a row`}</p>}
      </div>
      <ul className="bamboo-breakdown" aria-label={es ? 'Desglose de Cañas de bambú' : 'Bamboo Canes breakdown'}>
        {BAMBOO_KINDS.map(k => (
          <li key={k}>
            <span className="bb-lbl">{BAMBOO_KIND_LABELS[k][lang]} <small>({KIND_RATE[k]})</small></span>
            <strong>{bamboo.byKind[k] ?? 0}</strong>
          </li>
        ))}
      </ul>
    </section>

    <section aria-labelledby="mastery-title">
      <h2 id="mastery-title">{t(lang, 'masteryByLesson')}</h2>
      {activeTopics.length === 0 ? <section className="card emptycard">
        <p className="muted">{es
          ? 'Suscríbete a un tema en el catálogo para empezar a seguir tu dominio.'
          : 'Subscribe to a topic in the catalog to start tracking mastery.'}</p>
        <a className="btn primary" href="#/catalog"><Icon name="compass" size={16} /> {t(lang, 'exploreCatalog')}</a>
      </section> : <>
        <ul className="mlegend">{LEVELS.map(([lv, en, sp]) => <li key={lv}>
          <LevelMark level={lv} /> <strong><LevelLabel level={lv} lang={lang} /></strong> <span className="muted">{es ? sp : en}</span>
        </li>)}</ul>
        {topicRows.map(({ tp, accentClass, groups, summaryText }) => (
          <section key={tp.id} className="progtopic">
            <div className="progtopic-head">
              <a className="progtopic-link" href={`#/topic/${tp.id}`}>
                <span className={`topicicon sm${accentClass ? ` ${accentClass}` : ''}`} aria-hidden="true">{tp.icon}</span>
                <span>{tp.title[lang]}</span>
              </a>
              <span className="small muted">
                {summaryText}
                {!subSet.has(tp.id) && ` · ${es ? 'No en tu panel' : 'Not on dashboard'}`}
              </span>
            </div>
            {groups.map(g => (
              <section key={g.id} className="gridunit">
                <h3>{g.heading}</h3>
                <ul className="mgrid">{g.cells.map(c => (
                  <li key={c.id}>
                    <a className={`mcell ${c.level}`} href={c.href}>
                      <span className="mc-title">{c.title}</span>
                      <span className="mc-level"><LevelMark level={c.level} /> <LevelLabel level={c.level} lang={lang} />{c.best > 0 && ` · ${c.best}%`}</span>
                      {c.flagged && <span className="dtag flagtag"><Icon name="alert" size={13} /> {es ? 'Conviene repasar' : 'Review suggested'}</span>}
                    </a>
                  </li>
                ))}</ul>
              </section>
            ))}
          </section>
        ))}
      </>}
    </section>

    <section aria-labelledby="hist-title">
      <h2 id="hist-title">{t(lang, 'attempts')}</h2>
      {attempts.length === 0
        ? <p className="muted">{es ? 'Aquí aparecerán tus resultados de cuestionarios y exámenes.' : 'Your quiz and test results will appear here.'}</p>
        : <table className="table history">
          <thead><tr><th>{es ? 'Actividad' : 'Activity'}</th><th>{es ? 'Resultado' : 'Result'}</th><th>{es ? 'Fecha' : 'Date'}</th></tr></thead>
          <tbody>{attempts.slice(0, 20).map((a, i) => <tr key={i}>
            <td>{resolveAttemptLabel(a, lang)}</td>
            <td className="nowrap">{a.score}%{a.ref_type !== 'review' && <> · {a.passed ? <span className="ok"><Icon name="check" size={14} /> {es ? 'Aprobado' : 'Passed'}</span> : <span className="muted">{es ? 'Aún no' : 'Not yet'}</span>}</>}</td>
            <td>{date.format(parseUtc(a.created_at))}</td>
          </tr>)}</tbody>
        </table>}
    </section>
  </div>
}
