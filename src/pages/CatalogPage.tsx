import { useEffect, useState } from 'react'
import { SAT_TRACKS, TOPICS, topicLessons, type SatTrack, type Topic } from '../data/topics'
import type { PageProps } from '../types'
import { t } from '../i18n'
import Icon from '../components/Icon'

type Filter = 'all' | SatTrack | 'available' | 'subscribed'

export default function CatalogPage({ lang, progress, subscriptions, subscribeTopic, unsubscribeTopic, loaded, setTutorCtx }: PageProps) {
  const es = lang === 'es'
  const [filter, setFilter] = useState<Filter>('all')
  const [query, setQuery] = useState('')
  const [busyId, setBusyId] = useState<string | null>(null)
  const [err, setErr] = useState('')

  const subSet = new Set(subscriptions)
  const counts: Record<Filter, number> = {
    all: TOPICS.length,
    math: TOPICS.filter(tp => tp.sat.track === 'math').length,
    rw: TOPICS.filter(tp => tp.sat.track === 'rw').length,
    strategy: TOPICS.filter(tp => tp.sat.track === 'strategy').length,
    available: TOPICS.filter(tp => tp.status === 'available').length,
    subscribed: TOPICS.filter(tp => tp.status === 'available' && subSet.has(tp.id)).length,
  }

  useEffect(() => {
    setTutorCtx({
      step: 'catalog',
      visibleText: `SAT 1600 Roadmap Catalog. ${TOPICS.length} topics across SAT Math (200–800), SAT Reading & Writing (200–800), and 1600 Strategy. Available now: ${TOPICS.filter(tp => tp.status === 'available').map(tp => tp.title[lang]).join('; ')}. Subscribed: ${subscriptions.join(', ') || 'none'}.`,
    })
  }, [lang, subscriptions, setTutorCtx])

  const q = query.trim().toLowerCase()
  const matches = (tp: Topic) => {
    if (filter === 'math' || filter === 'rw' || filter === 'strategy') {
      if (tp.sat.track !== filter) return false
    } else if (filter === 'available' && tp.status !== 'available') return false
    else if (filter === 'subscribed' && !(tp.status === 'available' && subSet.has(tp.id))) return false
    if (!q) return true
    const hay = [
      tp.title.en, tp.title.es,
      tp.description.en, tp.description.es,
      tp.sat.domain.en, tp.sat.domain.es,
      tp.sat.weight.en, tp.sat.weight.es,
      ...tp.sat.skills.flatMap(s => [s.en, s.es]),
      ...tp.units.flatMap(u => [u.title.en, u.title.es]),
    ].join(' ').toLowerCase()
    return hay.includes(q)
  }
  const visible = TOPICS.filter(matches)

  const toggle = async (topicId: string, add: boolean) => {
    setBusyId(topicId)
    setErr('')
    try {
      if (add) await subscribeTopic(topicId)
      else await unsubscribeTopic(topicId)
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : String(ex))
    } finally {
      setBusyId(null)
    }
  }

  if (!loaded) return <p className="muted">{es ? 'Cargando…' : 'Loading…'}</p>

  const FILTERS: [Filter, string][] = [
    ['all', es ? 'Ruta completa' : 'Full roadmap'],
    ['math', es ? 'SAT Matemáticas' : 'SAT Math'],
    ['rw', es ? 'Lectura y Redacción' : 'Reading & Writing'],
    ['strategy', es ? 'Estrategia 1600' : '1600 Strategy'],
    ['available', es ? 'Disponibles ahora' : 'Available now'],
    ['subscribed', t(lang, 'myTopics')],
  ]

  const renderCard = (tp: Topic) => {
    const available = tp.status === 'available'
    const isSub = available && subSet.has(tp.id)
    const lessons = topicLessons(tp)
    const passed = lessons.filter(l => (progress[l.id]?.quiz_best ?? 0) >= 80).length
    const started = lessons.filter(l => !!progress[l.id]).length
    const totalMin = lessons.reduce((sum, l) => sum + l.minutes, 0)
    const hours = Math.max(1, Math.round(totalMin / 60))
    const busy = busyId === tp.id

    return <article key={tp.id} className={`card catcard${isSub ? ' sub' : ''}${!available ? ' soon' : ''}`}>
      <div className="cattop">
        <div className="cattop-left">
          <span className="topicicon" aria-hidden="true">{tp.icon}</span>
          <span className="stepbadge">{es ? `Paso ${tp.sat.step}` : `Step ${tp.sat.step}`}</span>
        </div>
        {isSub
          ? <span className="pill subpill"><Icon name="check" size={13} /> {es ? 'En tu panel' : 'On dashboard'}</span>
          : available
            ? <span className="pill availpill">{t(lang, 'available')}</span>
            : <span className="pill soonpill">{t(lang, 'comingSoon')}</span>}
      </div>

      <p className="satmeta">
        <span className="satdomain">{tp.sat.domain[lang]}</span>
        <span className="satweight">{tp.sat.weight[lang]}</span>
      </p>

      <h3 className="cattitle">{tp.title[lang]}</h3>
      <p className="catdesc">{tp.description[lang]}</p>

      {available ? <>
        <p className="catmeta">
          <span><Icon name="book" size={14} /> {tp.units.length} {t(lang, 'units')} · {lessons.length} {t(lang, 'lessons')}</span>
          <span><Icon name="clock" size={14} /> ~{hours} {es ? 'h' : 'hrs'}</span>
        </p>
        <ul className="catunits" aria-label={es ? 'Unidades incluidas' : 'Included units'}>
          {tp.units.map(u => <li key={u.id}>{u.title[lang]}</li>)}
        </ul>
        {(passed > 0 || started > 0) && <div className="catprog">
          <span className="pbar" aria-hidden="true"><span style={{ width: `${(passed / Math.max(1, lessons.length)) * 100}%` }} /></span>
          <span className="small muted">{passed} {es ? 'de' : 'of'} {lessons.length} {es ? 'aprobadas' : 'passed'}</span>
        </div>}
      </> : (
        <ul className="catunits" aria-label={es ? 'Habilidades oficiales del SAT' : 'Official SAT skills'}>
          {tp.sat.skills.map((s, i) => <li key={i}>{s[lang]}</li>)}
        </ul>
      )}

      <div className="catfoot">
        {available ? (isSub ? <>
          <a className="btn primary" href={`#/topic/${tp.id}`}>{es ? 'Abrir tema' : 'Open topic'} <Icon name="arrow-right" size={16} /></a>
          <button type="button" className="btn ghost small" disabled={busy} onClick={() => toggle(tp.id, false)}>
            {busy ? '…' : t(lang, 'unsubscribe')}
          </button>
        </> : <>
          <button type="button" className="btn primary" disabled={busy} onClick={() => toggle(tp.id, true)}>
            <Icon name="plus" size={16} /> {busy ? '…' : t(lang, 'subscribe')}
          </button>
          <a className="btn ghost small" href={`#/topic/${tp.id}`}>{es ? 'Ver lecciones' : 'Preview lessons'}</a>
        </>) : <>
          <a className="btn small" href={`#/topic/${tp.id}`}>{es ? 'Ver temario del SAT' : 'View SAT syllabus'} <Icon name="arrow-right" size={14} /></a>
          <span className="small muted">{es ? 'En desarrollo' : 'In development'}</span>
        </>}
      </div>
    </article>
  }

  const showGrouped = filter === 'all' && !q

  return <div className="catalogpage">
    <header className="cathead">
      <p className="kicker">{es ? 'Ruta oficial del SAT Digital · Meta 1600' : 'Official Digital SAT Roadmap · Target 1600'}</p>
      <h1>{es ? 'Catálogo hacia un SAT perfecto' : 'Roadmap to a Perfect 1600 SAT'}</h1>
      <p className="dashlede">{es
        ? 'Basado en el marco oficial de College Board: 98 preguntas en 2 h 14 min (4 módulos adaptativos). Suscríbete a los temas disponibles para añadirlos a tu panel y seguir tu progreso.'
        : 'Built directly from the College Board Digital SAT Assessment Framework: 98 questions in 2h 14m across 4 adaptive modules. Subscribe to available topics to add them to your dashboard and track mastery.'}</p>
    </header>

    <section className="card satbanner" aria-label={es ? 'Estructura del SAT de 1600 puntos' : 'Digital SAT 1600 structure'}>
      <div className="sattracks">
        {SAT_TRACKS.map(track => {
          const trackTopics = TOPICS.filter(tp => tp.sat.track === track.id)
          const avail = trackTopics.filter(tp => tp.status === 'available')
          const lessons = avail.flatMap(topicLessons)
          const passed = lessons.filter(l => (progress[l.id]?.quiz_best ?? 0) >= 80).length
          const active = filter === track.id
          return <button
            key={track.id}
            type="button"
            className={`sattrack${active ? ' on' : ''}`}
            aria-pressed={active}
            onClick={() => setFilter(active ? 'all' : track.id)}
          >
            <span className="sattrack-top">
              <span className="sattrack-title">{track.title[lang]}</span>
              <span className="pill">{track.points[lang]}</span>
            </span>
            <span className="sattrack-sub">{track.subtitle[lang]}</span>
            <span className="sattrack-desc">{track.summary[lang]}</span>
            <span className="sattrack-foot">
              {avail.length > 0
                ? (es
                  ? `${avail.length} de ${trackTopics.length} temas listos · ${passed}/${lessons.length} lecciones aprobadas`
                  : `${avail.length} of ${trackTopics.length} topics ready · ${passed}/${lessons.length} lessons passed`)
                : (es
                  ? `${trackTopics.length} ${trackTopics.length === 1 ? 'tema planificado' : 'temas planificados'}`
                  : `${trackTopics.length} ${trackTopics.length === 1 ? 'topic planned' : 'topics planned'}`)}
            </span>
          </button>
        })}
      </div>
    </section>

    <div className="catbar">
      <div className="catfilters" role="group" aria-label={es ? 'Filtrar temas' : 'Filter topics'}>
        {FILTERS.map(([key, label]) => (
          <button
            key={key}
            type="button"
            className={`filterchip${filter === key ? ' on' : ''}`}
            aria-pressed={filter === key}
            onClick={() => setFilter(key)}
          >
            {label} <span className="fcount">{counts[key]}</span>
          </button>
        ))}
      </div>
      <label className="catsearch">
        <span className="sr-only">{es ? 'Buscar temas o habilidades del SAT' : 'Search topics or SAT skills'}</span>
        <Icon name="search" size={16} />
        <input
          type="search"
          className="input"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder={es ? 'Buscar temas o habilidades…' : 'Search topics or skills…'}
        />
      </label>
    </div>

    {err && <p className="callout watchout" role="alert"><Icon name="alert" size={16} /> {err}</p>}

    {visible.length === 0 ? <section className="card emptycard">
      <h2>{es ? 'No hay temas que coincidan' : 'No matching topics'}</h2>
      <p className="muted">{filter === 'subscribed' && !q
        ? (es ? 'Todavía no te has suscrito a ningún tema. Cambia a «Disponibles ahora» para elegir uno.' : 'You are not subscribed to any topics yet. Switch to Available now to pick one.')
        : (es ? 'Prueba con otro término de búsqueda o limpia los filtros.' : 'Try another search term or clear your filters.')}</p>
      <button type="button" className="btn" onClick={() => { setFilter('all'); setQuery('') }}>{es ? 'Mostrar toda la ruta' : 'Show full roadmap'}</button>
    </section> : showGrouped ? (
      <div className="catphases">
        {SAT_TRACKS.map((track, idx) => {
          const group = visible.filter(tp => tp.sat.track === track.id)
          if (!group.length) return null
          return <section key={track.id} className="catphase" aria-labelledby={`phase-${track.id}`}>
            <div className="catphase-head">
              <div>
                <p className="kicker">{es ? `Fase ${idx + 1}` : `Phase ${idx + 1}`} · {track.points[lang]}</p>
                <h2 id={`phase-${track.id}`}>{track.title[lang]}</h2>
                <p className="small muted">{track.subtitle[lang]}</p>
              </div>
            </div>
            <div className="catgrid">{group.map(renderCard)}</div>
          </section>
        })}
      </div>
    ) : (
      <div className="catgrid">{visible.map(renderCard)}</div>
    )}

    <p className="small muted catnote">{es
      ? 'Quitar un tema solo lo oculta de tu panel: tu progreso y tus notas se conservan si vuelves a suscribirte.'
      : 'Unsubscribing only hides a topic from your dashboard — your lesson progress and quiz scores are always kept.'}</p>
  </div>
}
