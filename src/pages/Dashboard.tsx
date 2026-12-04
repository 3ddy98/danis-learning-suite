import { useEffect, useState } from 'react'
import { TOPICS, findLesson, findTopic, topicLessons, type Topic } from '../data/topics'
import { findRadioPool, findRadioSub, radioSubKey, subelementLabel } from '../data/radio/index'
import { radioTopicSummary } from '../radioLogic'
import type { PageProps } from '../types'
import { t } from '../i18n'
import { nav } from '../nav'
import Icon from '../components/Icon'
import Mascot from '../components/Mascot'
import { WeekStrip } from '../components/dashboard/Mastery'
import { dueReviews, nextLesson, streak } from '../learning'

export default function Dashboard({ lang, user, progress, review, attempts, subscriptions, loaded, setTutorCtx }: PageProps) {
  const es = lang === 'es'
  const [today] = useState(() => new Date())
  const subscribedTopics = subscriptions.map(findTopic).filter((tp): tp is Topic => !!tp && tp.status === 'available')
  const availableCount = TOPICS.filter(tp => tp.status === 'available').length
  const moreAvailable = availableCount - subscribedTopics.length
  const comingCount = TOPICS.filter(tp => tp.status !== 'available').length

  const best = (id: string) => progress[id]?.quiz_best ?? 0
  const satTopics = subscribedTopics.filter(tp => !tp.radioPool)
  const radioTopics = subscribedTopics.filter(tp => !!tp.radioPool)
  const subIds = satTopics.flatMap(topicLessons).map(l => l.id)
  const satPassed = subIds.filter(id => best(id) >= 80).length
  const radioTotals = radioTopics.reduce((acc, tp) => {
    const p = findRadioPool(tp.radioPool ?? '')
    if (!p) return acc
    const s = radioTopicSummary(p, progress, attempts)
    return { passed: acc.passed + s.passedSubs, total: acc.total + s.totalSubs }
  }, { passed: 0, total: 0 })
  const passedCount = satPassed + radioTotals.passed
  const totalCount = subIds.length + radioTotals.total
  const statTitle = radioTopics.length > 0 && satTopics.length === 0
    ? (es ? 'Subelementos aprobados' : 'Subelements passed')
    : radioTopics.length > 0
      ? (es ? 'Lecciones y subelementos' : 'Lessons & subelements')
      : (es ? 'Lecciones aprobadas' : 'Lessons passed')

  const due = dueReviews(progress, attempts, today).filter(id => !!findLesson(id))
  const days = streak(attempts, today)
  const firstName = user.name.split(' ')[0]
  const isNew = attempts.length === 0 && Object.keys(progress).length === 0

  useEffect(() => {
    setTutorCtx({
      step: 'dashboard',
      visibleText: subscribedTopics.length
        ? `Dashboard. Studying topics: ${subscribedTopics.map(tp => tp.title[lang]).join(', ')}. Passed ${passedCount} of ${totalCount} items.`
        : 'Dashboard. No topics subscribed yet. Learner can open the topic catalog to subscribe.',
    })
  }, [lang, subscriptions, passedCount, totalCount, setTutorCtx]) // eslint-disable-line react-hooks/exhaustive-deps

  // Until progress and subscriptions arrive, avoid flashing the empty state for a returning learner.
  if (!loaded) return <p className="muted">{es ? 'Cargando…' : 'Loading…'}</p>

  return <div className="dash">
    <header className={`dashhead${subscribedTopics.length === 0 ? ' dashhello' : ' dashhead-bar'}`}>
      {subscribedTopics.length === 0 && <Mascot pose="read" size={104} />}
      <div>
        <h1>{isNew ? (es ? `Te damos la bienvenida, ${firstName}` : `Welcome, ${firstName}`) : `${t(lang, 'welcome')}, ${firstName}`}</h1>
        {subscribedTopics.length === 0 ? <p className="dashlede">{es
          ? 'Elige los temas que quieres estudiar: preparación para el SAT Digital o licencias FCC de radioaficionado. Cada tema organiza tu estudio paso a paso.'
          : 'Choose the topics you want to study — Digital SAT prep or FCC Amateur Radio licensing. Each topic tracks your mastery at your own pace.'}</p>
          : <p className="muted dashsub">{es
            ? 'Elige un tema para abrir sus unidades, lecciones o simulacros, o explora el catálogo para añadir más.'
            : 'Pick a topic to jump into its lessons or practice exams, or browse the catalog to add more.'}</p>}
      </div>
    </header>

    {subscribedTopics.length === 0 ? <section className="card emptycard" aria-labelledby="empty-dash-title">
      <p className="kicker">{es ? 'Primer paso' : 'Get started'}</p>
      <h2 id="empty-dash-title">{es ? 'Aún no estás estudiando ningún tema' : 'You are not studying any topics yet'}</h2>
      <p className="nextobj">{es
        ? `Explora el catálogo (${availableCount} ${availableCount === 1 ? 'tema disponible' : 'temas disponibles'} ahora entre SAT y Licencias de Radio FCC) y suscríbete a los que quieras seguir en tu panel.`
        : `Explore the catalog (${availableCount} ${availableCount === 1 ? 'topic available' : 'topics available'} now across Digital SAT and FCC Radio Licensing) and subscribe to add them to your dashboard.`}</p>
      <a className="btn primary big" href="#/catalog">
        <Icon name="compass" size={18} /> {es ? 'Explorar el catálogo de temas' : 'Explore topic catalog'} <Icon name="arrow-right" />
      </a>
    </section> : <>
      <div className="stats">
        <div className="card statcard">
          <span className="statlabel"><Icon name="check" size={16} /> {statTitle}</span>
          <span className="statvalue">{passedCount} <small>{es ? 'de' : 'of'} {totalCount}</small></span>
          <span className="pbar" aria-hidden="true"><span style={{ width: `${(passedCount / Math.max(1, totalCount)) * 100}%` }} /></span>
        </div>
        <div className="card statcard">
          <span className="statlabel"><Icon name="flame" size={16} /> {es ? 'Racha' : 'Streak'}</span>
          {days > 0
            ? <span className="statvalue">{days} <small>{es ? (days === 1 ? 'día seguido' : 'días seguidos') : (days === 1 ? 'day in a row' : 'days in a row')}</small></span>
            : <span className="statnote">{es ? 'Cualquier sesión de hoy inicia una.' : 'Any session today starts one.'}</span>}
          <WeekStrip attempts={attempts} lang={lang} today={today} />
        </div>
        <a className="card statcard statlink" href="#/review">
          <span className="statlabel"><Icon name="refresh" size={16} /> {es ? 'Repasos pendientes' : 'Reviews due'}</span>
          <span className="statvalue">{due.length}</span>
          <span className="statnote">{due.length ? (es ? 'Unos minutos lo mantienen fresco' : 'A few minutes keeps it fresh') : (es ? 'Nada pendiente hoy' : 'Nothing due today')} <Icon name="chevron-right" size={15} /></span>
        </a>
      </div>

      {review.length > 0 && <section className="card flagcard" aria-labelledby="flag-title">
        <h2 id="flag-title"><Icon name="alert" /> {es ? 'Merecen otro vistazo' : 'Worth another look'}</h2>
        <p className="small muted">{es ? 'Tus exámenes mostraron que estos temas necesitan un poco más de práctica.' : 'Your tests showed these lessons or subelements need a little more practice.'}</p>
        <ul className="flaglist">{review.map(r => {
          const f = findLesson(r.lesson_id)
          if (f) return <li key={r.lesson_id}>
            <span>{f.lesson.id} {f.lesson.title[lang]} <span className="small muted">· {f.topic.title[lang]}</span></span>
            <button className="btn small" onClick={() => nav(`lesson/${f.lesson.id}`)}>{t(lang, 'reviewLesson')}</button>
          </li>
          const rf = findRadioSub(r.lesson_id)
          return rf && <li key={r.lesson_id}>
            <span>{rf.sub.id} {subelementLabel(rf.sub)[lang]} <span className="small muted">· {rf.pool.title[lang]}</span></span>
            <button className="btn small" onClick={() => nav(`radio/${rf.pool.id}/drill/${rf.sub.id}`)}>{es ? 'Practicar subelemento' : 'Drill subelement'}</button>
          </li>
        })}</ul>
      </section>}

      <section className="topics-section" aria-labelledby="my-topics-title">
        <div className="secthead">
          <h2 id="my-topics-title">{t(lang, 'myTopics')} <span className="pill">{subscribedTopics.length}</span></h2>
          <a className="link small" href="#/catalog">{es ? 'Gestionar en el catálogo' : 'Manage in catalog'}</a>
        </div>

        <div className="topicgrid">
          {subscribedTopics.map(tp => {
            const pool = tp.radioPool ? findRadioPool(tp.radioPool) : undefined
            if (pool) {
              const stat = radioTopicSummary(pool, progress, attempts)
              const keySet = new Set(pool.subelements.map(s => radioSubKey(s.id)))
              const flagCount = review.filter(r => keySet.has(r.lesson_id)).length
              const started = stat.startedSubs > 0 || stat.examAttempts.length > 0
              const statusText = stat.complete
                ? (es ? 'Listo para el examen' : 'Exam ready')
                : started
                  ? (es ? 'En progreso' : 'In progress')
                  : (es ? 'Sin empezar' : 'Not started')
              return <a key={tp.id} className={`card topiccard${stat.complete ? ' complete' : ''}`} href={`#/topic/${tp.id}`}>
                <div className="topiccard-top">
                  <div className="cattop-left">
                    <span className="topicicon radio" aria-hidden="true">{tp.icon}</span>
                    <span className="stepbadge">{es ? `Licencia ${tp.sat.step}` : `License ${tp.sat.step}`}</span>
                  </div>
                  <div className="topiccard-badges">
                    {flagCount > 0 && <span className="dtag flagtag"><Icon name="alert" size={12} /> {flagCount} {es ? 'por repasar' : 'to review'}</span>}
                    <span className={`pill${stat.complete ? ' subpill' : started ? '' : ' availpill'}`}>{statusText}</span>
                  </div>
                </div>

                <p className="satmeta">
                  <span className="satdomain">{tp.sat.domain[lang]}</span>
                  <span className="satweight">{tp.sat.weight[lang]}</span>
                </p>

                <h3 className="topiccard-title">{tp.title[lang]}</h3>
                <p className="topiccard-desc">{tp.description[lang]}</p>

                <div className="topiccard-prog">
                  <span className="pbar" aria-hidden="true"><span style={{ width: `${stat.pct}%` }} /></span>
                  <div className="topiccard-stats">
                    <span>
                      {stat.passedSubs} {es ? 'de' : 'of'} {stat.totalSubs} {es ? 'subelementos' : 'subelements'}
                      {stat.bestExam ? ` · ${es ? 'Mejor examen' : 'Best exam'}: ${stat.bestExam.score}%` : ''}
                    </span>
                    <strong>{stat.pct}%</strong>
                  </div>
                </div>

                <div className="topiccard-foot">
                  <span className="topiccard-next">
                    {stat.nextSub
                      ? <><strong>{started ? (es ? 'Siguiente:' : 'Drill next:') : (es ? 'Empieza con:' : 'Start with:')}</strong> {stat.nextSub.id} {subelementLabel(stat.nextSub)[lang]}</>
                      : <><Icon name="check" size={14} /> {es ? 'Todos los subelementos aprobados' : 'All subelements passed'}</>}
                  </span>
                  <span className="topiccard-go">{es ? 'Abrir preparación' : 'Open exam prep'} <Icon name="arrow-right" size={15} /></span>
                </div>
              </a>
            }

            const lessons = topicLessons(tp)
            const ids = lessons.map(l => l.id)
            const idSet = new Set(ids)
            const done = ids.filter(id => best(id) >= 80).length
            const started = ids.some(id => !!progress[id])
            const pct = Math.round((done / Math.max(1, ids.length)) * 100)
            const nextId = nextLesson(ids, progress)
            const next = nextId ? findLesson(nextId) : undefined
            const flagCount = review.filter(r => idSet.has(r.lesson_id)).length
            const complete = done === ids.length && ids.length > 0
            const statusText = complete
              ? (es ? 'Completado' : 'Complete')
              : started
                ? (es ? 'En progreso' : 'In progress')
                : (es ? 'Sin empezar' : 'Not started')
            return <a key={tp.id} className={`card topiccard${complete ? ' complete' : ''}`} href={`#/topic/${tp.id}`}>
              <div className="topiccard-top">
                <div className="cattop-left">
                  <span className="topicicon" aria-hidden="true">{tp.icon}</span>
                  <span className="stepbadge">{es ? `Paso ${tp.sat.step}` : `Step ${tp.sat.step}`}</span>
                </div>
                <div className="topiccard-badges">
                  {flagCount > 0 && <span className="dtag flagtag"><Icon name="alert" size={12} /> {flagCount} {es ? 'por repasar' : 'to review'}</span>}
                  <span className={`pill${complete ? ' subpill' : started ? '' : ' availpill'}`}>{statusText}</span>
                </div>
              </div>

              <p className="satmeta">
                <span className="satdomain">{tp.sat.domain[lang]}</span>
                <span className="satweight">{tp.sat.weight[lang]}</span>
              </p>

              <h3 className="topiccard-title">{tp.title[lang]}</h3>
              <p className="topiccard-desc">{tp.description[lang]}</p>

              <div className="topiccard-prog">
                <span className="pbar" aria-hidden="true"><span style={{ width: `${pct}%` }} /></span>
                <div className="topiccard-stats">
                  <span>{done} {es ? 'de' : 'of'} {ids.length} {es ? 'aprobadas' : 'passed'} · {tp.units.length} {t(lang, 'units')}</span>
                  <strong>{pct}%</strong>
                </div>
              </div>

              <div className="topiccard-foot">
                <span className="topiccard-next">
                  {next
                    ? <><strong>{started ? (es ? 'Siguiente:' : 'Up next:') : (es ? 'Empieza con:' : 'Start with:')}</strong> {next.lesson.id} {next.lesson.title[lang]}</>
                    : <><Icon name="check" size={14} /> {es ? 'Todas las lecciones aprobadas' : 'All lessons passed'}</>}
                </span>
                <span className="topiccard-go">{es ? 'Ver lecciones' : 'Open lessons'} <Icon name="arrow-right" size={15} /></span>
              </div>
            </a>
          })}
        </div>
      </section>

      {(moreAvailable > 0 || comingCount > 0) && <section className="card catalogcta">
        <div>
          <h2>{es ? 'Explora más temas en el catálogo' : 'Explore more topics in the catalog'}</h2>
          <p className="small muted">{moreAvailable > 0
            ? (es
              ? `Hay ${moreAvailable} ${moreAvailable === 1 ? 'tema disponible más' : 'temas disponibles más'} entre SAT y Licencias de Radio FCC${comingCount > 0 ? ` y ${comingCount} dominios en desarrollo` : ''}.`
              : `${moreAvailable} more ${moreAvailable === 1 ? 'topic is' : 'topics are'} ready now across Digital SAT and FCC Radio Licensing${comingCount > 0 ? `, plus ${comingCount} upcoming domains` : ''}.`)
            : (es
              ? `Ya sigues todos los temas disponibles. Explora los ${comingCount} dominios próximos en el catálogo.`
              : `You are following every available topic. Preview the remaining ${comingCount} upcoming domains in the catalog.`)}</p>
        </div>
        <a className="btn" href="#/catalog"><Icon name="compass" size={16} /> {t(lang, 'exploreCatalog')}</a>
      </section>}
    </>}
  </div>
}
