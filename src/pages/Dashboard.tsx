import { useEffect, useState } from 'react'
import { TOPICS, findLesson, findTopic, topicLessons, type Topic } from '../data/topics'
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

  const subLessons = subscribedTopics.flatMap(topicLessons)
  const subIds = subLessons.map(l => l.id)
  const best = (id: string) => progress[id]?.quiz_best ?? 0
  const passedCount = subIds.filter(id => best(id) >= 80).length
  const due = dueReviews(progress, attempts, today)
  const days = streak(attempts, today)
  const firstName = user.name.split(' ')[0]
  const isNew = attempts.length === 0 && Object.keys(progress).length === 0

  useEffect(() => {
    setTutorCtx({
      step: 'dashboard',
      visibleText: subscribedTopics.length
        ? `Dashboard. Studying topics: ${subscribedTopics.map(tp => tp.title[lang]).join(', ')}. Passed ${passedCount} of ${subIds.length} lessons.`
        : 'Dashboard. No topics subscribed yet. Learner can open the topic catalog to subscribe.',
    })
  }, [lang, subscriptions, passedCount, subIds.length, setTutorCtx]) // eslint-disable-line react-hooks/exhaustive-deps

  // Until progress and subscriptions arrive, avoid flashing the empty state for a returning learner.
  if (!loaded) return <p className="muted">{es ? 'Cargando…' : 'Loading…'}</p>

  return <div className="dash">
    <header className={`dashhead${subscribedTopics.length === 0 ? ' dashhello' : ' dashhead-bar'}`}>
      {subscribedTopics.length === 0 && <Mascot pose="read" size={104} />}
      <div>
        <h1>{isNew ? (es ? `Te damos la bienvenida, ${firstName}` : `Welcome, ${firstName}`) : `${t(lang, 'welcome')}, ${firstName}`}</h1>
        {subscribedTopics.length === 0 ? <p className="dashlede">{es
          ? 'Elige los temas que quieres estudiar. Cada tema organiza lecciones cortas e interactivas en unidades para aprender a tu ritmo.'
          : 'Choose the topics you want to study. Each topic organizes short, interactive lessons into units so you can learn at your own pace.'}</p>
          : <p className="muted dashsub">{es
            ? 'Elige un tema para abrir sus unidades y lecciones, o explora el catálogo para añadir más.'
            : 'Pick a topic to jump into its units and lessons, or browse the catalog to add more.'}</p>}
      </div>
    </header>

    {subscribedTopics.length === 0 ? <section className="card emptycard" aria-labelledby="empty-dash-title">
      <p className="kicker">{es ? 'Primer paso' : 'Get started'}</p>
      <h2 id="empty-dash-title">{es ? 'Aún no estás estudiando ningún tema' : 'You are not studying any topics yet'}</h2>
      <p className="nextobj">{es
        ? `Explora el catálogo (${availableCount} ${availableCount === 1 ? 'tema disponible' : 'temas disponibles'} ahora y más en camino) y suscríbete a los que quieras seguir en tu panel.`
        : `Explore the catalog (${availableCount} ${availableCount === 1 ? 'topic available' : 'topics available'} now, with more on the way) and subscribe to add them to your dashboard.`}</p>
      <a className="btn primary big" href="#/catalog">
        <Icon name="compass" size={18} /> {es ? 'Explorar el catálogo de temas' : 'Explore topic catalog'} <Icon name="arrow-right" />
      </a>
    </section> : <>
      <div className="stats">
        <div className="card statcard">
          <span className="statlabel"><Icon name="check" size={16} /> {es ? 'Lecciones aprobadas' : 'Lessons passed'}</span>
          <span className="statvalue">{passedCount} <small>{es ? 'de' : 'of'} {subIds.length}</small></span>
          <span className="pbar" aria-hidden="true"><span style={{ width: `${(passedCount / Math.max(1, subIds.length)) * 100}%` }} /></span>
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
        <p className="small muted">{es ? 'Tu examen de unidad mostró que estas lecciones necesitan un poco más de práctica.' : 'Your unit test showed these lessons need a little more practice.'}</p>
        <ul className="flaglist">{review.map(r => {
          const f = findLesson(r.lesson_id)
          return f && <li key={r.lesson_id}>
            <span>{f.lesson.id} {f.lesson.title[lang]} <span className="small muted">· {f.topic.title[lang]}</span></span>
            <button className="btn small" onClick={() => nav(`lesson/${f.lesson.id}`)}>{t(lang, 'reviewLesson')}</button>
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
          <h2>{es ? 'Tu ruta hacia un SAT de 1600' : 'Your roadmap to a 1600 SAT'}</h2>
          <p className="small muted">{moreAvailable > 0
            ? (es
              ? `Hay ${moreAvailable} ${moreAvailable === 1 ? 'tema disponible más' : 'temas disponibles más'} en el catálogo SAT${comingCount > 0 ? ` y ${comingCount} dominios en desarrollo` : ''}.`
              : `${moreAvailable} more ${moreAvailable === 1 ? 'topic is' : 'topics are'} ready now in the SAT catalog${comingCount > 0 ? `, plus ${comingCount} upcoming exam domains` : ''}.`)
            : (es
              ? `Ya sigues todos los temas disponibles. Explora los ${comingCount} dominios restantes de Matemáticas, Lectura y Estrategia 1600.`
              : `You are following every available topic. Preview the remaining ${comingCount} SAT Math, Reading & Writing, and 1600 Strategy domains.`)}</p>
        </div>
        <a className="btn" href="#/catalog"><Icon name="compass" size={16} /> {t(lang, 'exploreCatalog')}</a>
      </section>}
    </>}
  </div>
}
