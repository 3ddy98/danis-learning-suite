import { useEffect, useState } from 'react'
import { CATALOG_TOPICS, findCatalogTopic, type CatalogTopic } from '../data/catalog'
import {
  formatCategoryNames,
  isReviewableItem,
  resolveFlagItem,
  summarizeTopic,
} from '../modules/registry'
import type { PageProps } from '../types'
import { t } from '../i18n'
import { nav } from '../nav'
import Icon from '../components/Icon'
import Mascot from '../components/Mascot'
import { WeekStrip } from '../components/dashboard/Mastery'
import { dueReviews, streak } from '../learning'
import { bambooTier } from '../bambooLogic'

export default function Dashboard({ lang, user, progress, review, attempts, bamboo, subscriptions, loaded, setTutorCtx }: PageProps) {
  const es = lang === 'es'
  const [today] = useState(() => new Date())
  const subscribedTopics = subscriptions
    .map(findCatalogTopic)
    .filter((tp): tp is CatalogTopic => !!tp && tp.status === 'available')
  const availableCount = CATALOG_TOPICS.filter(tp => tp.status === 'available').length
  const moreAvailable = availableCount - subscribedTopics.length
  const comingCount = CATALOG_TOPICS.filter(tp => tp.status !== 'available').length

  const summaries = subscribedTopics.map(tp => ({ tp, stat: summarizeTopic(tp, lang, progress, attempts, review) }))
  const passedCount = summaries.reduce((acc, x) => acc + x.stat.passed, 0)
  const totalCount = summaries.reduce((acc, x) => acc + x.stat.total, 0)
  const nouns = [...new Set(summaries.map(x => x.stat.unitNoun[lang]))]
  const statTitle = nouns.length === 1
    ? `${nouns[0].charAt(0).toUpperCase()}${nouns[0].slice(1)} ${es ? 'aprobados' : 'passed'}`
    : nouns.length > 1
      ? `${nouns.map(n => n.charAt(0).toUpperCase() + n.slice(1)).join(' & ')}`
      : (es ? 'Lecciones aprobadas' : 'Lessons passed')

  const due = dueReviews(progress, attempts, today, isReviewableItem)
  const days = streak(attempts, today)
  const rank = bambooTier(bamboo.total)
  const firstName = user.name.split(' ')[0]
  const isNew = attempts.length === 0 && Object.keys(progress).length === 0
  const catNames = formatCategoryNames(lang)

  useEffect(() => {
    setTutorCtx({
      subject: catNames,
      step: 'dashboard',
      visibleText: subscribedTopics.length
        ? `Dashboard. Studying topics: ${subscribedTopics.map(tp => tp.title[lang]).join(', ')}. Passed ${passedCount} of ${totalCount} items. Profile score: ${bamboo.total} Bamboo Canes (${rank.tier.title[lang]}).`
        : `Dashboard. No topics subscribed yet. Profile score: ${bamboo.total} Bamboo Canes. Available categories: ${catNames}.`,
    })
  }, [lang, subscriptions, passedCount, totalCount, bamboo.total, rank.tier.id, catNames, setTutorCtx]) // eslint-disable-line react-hooks/exhaustive-deps

  // Until progress and subscriptions arrive, avoid flashing the empty state for a returning learner.
  if (!loaded) return <p className="muted">{es ? 'Cargando…' : 'Loading…'}</p>

  const resolvedFlags = review.map(r => resolveFlagItem(r.lesson_id, lang)).filter((x): x is NonNullable<typeof x> => !!x)

  return <div className="dash">
    <header className={`dashhead${subscribedTopics.length === 0 ? ' dashhello' : ' dashhead-bar'}`}>
      {subscribedTopics.length === 0 && <Mascot pose="read" size={104} />}
      <div>
        <h1>{isNew ? (es ? `Te damos la bienvenida, ${firstName}` : `Welcome, ${firstName}`) : `${t(lang, 'welcome')}, ${firstName}`}</h1>
        {subscribedTopics.length === 0 ? <p className="dashlede">{es
          ? `Elige los temas que quieres estudiar entre ${catNames}. Cada tema organiza tu estudio paso a paso.`
          : `Choose the topics you want to study across ${catNames}. Each topic tracks your mastery at your own pace.`}</p>
          : <p className="muted dashsub">{es
            ? 'Elige un tema para abrir sus unidades, lecciones o simulacros, o explora el catálogo para añadir más.'
            : 'Pick a topic to jump into its lessons or practice exams, or browse the catalog to add more.'}</p>}
      </div>
    </header>

    {subscribedTopics.length === 0 ? <section className="card emptycard" aria-labelledby="empty-dash-title">
      <p className="kicker">{es ? 'Primer paso' : 'Get started'}</p>
      <h2 id="empty-dash-title">{es ? 'Aún no estás estudiando ningún tema' : 'You are not studying any topics yet'}</h2>
      <p className="nextobj">{es
        ? `Explora el catálogo (${availableCount} ${availableCount === 1 ? 'tema disponible' : 'temas disponibles'} ahora en ${catNames}) y suscríbete a los que quieras seguir en tu panel.`
        : `Explore the catalog (${availableCount} ${availableCount === 1 ? 'topic available' : 'topics available'} now across ${catNames}) and subscribe to add them to your dashboard.`}</p>
      <a className="btn primary big" href="#/catalog">
        <Icon name="compass" size={18} /> {es ? 'Explorar el catálogo de temas' : 'Explore topic catalog'} <Icon name="arrow-right" />
      </a>
    </section> : <>
      <div className="stats">
        <a className="card statcard statlink bamboocard statcard-wide" href="#/progress">
          <span className="statlabel"><Icon name="bamboo" size={16} /> {t(lang, 'bambooCanes')}</span>
          <span className="statvalue">{bamboo.total.toLocaleString()} <small>{rank.tier.title[lang]}</small></span>
          <span className="pbar" aria-hidden="true"><span style={{ width: `${rank.pct}%` }} /></span>
          <span className="statnote">
            {rank.toNext > 0
              ? (es ? `${rank.toNext} más para el siguiente nivel` : `${rank.toNext} more to next rank`)
              : (es ? 'Nivel máximo alcanzado' : 'Top rank reached')}
          </span>
        </a>
        <div className="card statcard">
          <span className="statlabel"><Icon name="check" size={16} /> {statTitle}</span>
          <span className="statvalue">{passedCount} <small>{es ? 'de' : 'of'} {totalCount}</small></span>
          <span className="pbar" aria-hidden="true"><span style={{ width: `${(passedCount / Math.max(1, totalCount)) * 100}%` }} /></span>
        </div>
        <div className="card statcard statcard-wide">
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

      {resolvedFlags.length > 0 && <section className="card flagcard" aria-labelledby="flag-title">
        <h2 id="flag-title"><Icon name="alert" /> {es ? 'Merecen otro vistazo' : 'Worth another look'}</h2>
        <p className="small muted">{es ? 'Tus exámenes mostraron que estos temas necesitan un poco más de práctica.' : 'Your tests showed these items need a little more practice.'}</p>
        <ul className="flaglist">{resolvedFlags.map(f => (
          <li key={f.lessonId}>
            <span>{f.title} <span className="small muted">· {f.topicTitle}</span></span>
            <button className="btn small" onClick={() => nav(f.route)}>{f.actionLabel}</button>
          </li>
        ))}</ul>
      </section>}

      <section className="topics-section" aria-labelledby="my-topics-title">
        <div className="secthead">
          <h2 id="my-topics-title">{t(lang, 'myTopics')} <span className="pill">{subscribedTopics.length}</span></h2>
          <a className="link small" href="#/catalog">{es ? 'Gestionar en el catálogo' : 'Manage in catalog'}</a>
        </div>

        <div className="topicgrid">
          {summaries.map(({ tp, stat }) => (
            <a key={tp.id} className={`card topiccard${stat.complete ? ' complete' : ''}`} href={`#/topic/${tp.id}`}>
              <div className="topiccard-top">
                <div className="cattop-left">
                  <span className={`topicicon${stat.accentClass ? ` ${stat.accentClass}` : ''}`} aria-hidden="true">{tp.icon}</span>
                  <span className="stepbadge">{stat.stepBadge}</span>
                </div>
                <div className="topiccard-badges">
                  {stat.flagCount > 0 && <span className="dtag flagtag"><Icon name="alert" size={12} /> {stat.flagCount} {es ? 'por repasar' : 'to review'}</span>}
                  <span className={`pill${stat.complete ? ' subpill' : stat.started ? '' : ' availpill'}`}>{stat.statusText}</span>
                </div>
              </div>

              <p className="satmeta">
                <span className="satdomain">{tp.meta.domain[lang]}</span>
                <span className="satweight">{tp.meta.weight[lang]}</span>
              </p>

              <h3 className="topiccard-title">{tp.title[lang]}</h3>
              <p className="topiccard-desc">{tp.description[lang]}</p>

              <div className="topiccard-prog">
                <span className="pbar" aria-hidden="true"><span style={{ width: `${stat.pct}%` }} /></span>
                <div className="topiccard-stats">
                  <span>{stat.progressLine}</span>
                  <strong>{stat.pct}%</strong>
                </div>
              </div>

              <div className="topiccard-foot">
                <span className="topiccard-next">
                  {stat.nextItem
                    ? <><strong>{stat.nextItem.prefix}</strong> {stat.nextItem.label}</>
                    : <><Icon name="check" size={14} /> {stat.doneText}</>}
                </span>
                <span className="topiccard-go">{stat.openLabel} <Icon name="arrow-right" size={15} /></span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {(moreAvailable > 0 || comingCount > 0) && <section className="card catalogcta">
        <div>
          <h2>{es ? 'Explora más temas en el catálogo' : 'Explore more topics in the catalog'}</h2>
          <p className="small muted">{moreAvailable > 0
            ? (es
              ? `Hay ${moreAvailable} ${moreAvailable === 1 ? 'tema disponible más' : 'temas disponibles más'} en ${catNames}${comingCount > 0 ? ` y ${comingCount} dominios en desarrollo` : ''}.`
              : `${moreAvailable} more ${moreAvailable === 1 ? 'topic is' : 'topics are'} ready now across ${catNames}${comingCount > 0 ? `, plus ${comingCount} upcoming domains` : ''}.`)
            : (es
              ? `Ya sigues todos los temas disponibles. Explora los ${comingCount} dominios próximos en el catálogo.`
              : `You are following every available topic. Preview the remaining ${comingCount} upcoming domains in the catalog.`)}</p>
        </div>
        <a className="btn" href="#/catalog"><Icon name="compass" size={16} /> {t(lang, 'exploreCatalog')}</a>
      </section>}
    </>}
  </div>
}
