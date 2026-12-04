import { useEffect, useState } from 'react'
import { TOPICS, topicLessons, type Topic } from '../data/topics'
import type { PageProps } from '../types'
import { t } from '../i18n'
import Icon from '../components/Icon'

type Filter = 'all' | 'available' | 'subscribed' | 'coming-soon'

export default function CatalogPage({ lang, progress, subscriptions, subscribeTopic, unsubscribeTopic, loaded, setTutorCtx }: PageProps) {
  const es = lang === 'es'
  const [filter, setFilter] = useState<Filter>('all')
  const [query, setQuery] = useState('')
  const [busyId, setBusyId] = useState<string | null>(null)
  const [err, setErr] = useState('')

  const subSet = new Set(subscriptions)
  const counts: Record<Filter, number> = {
    all: TOPICS.length,
    available: TOPICS.filter(tp => tp.status === 'available').length,
    subscribed: TOPICS.filter(tp => tp.status === 'available' && subSet.has(tp.id)).length,
    'coming-soon': TOPICS.filter(tp => tp.status !== 'available').length,
  }

  useEffect(() => {
    setTutorCtx({
      step: 'catalog',
      visibleText: `Topic catalog. Available topics: ${TOPICS.filter(tp => tp.status === 'available').map(tp => tp.title[lang]).join('; ')}. Subscribed: ${subscriptions.join(', ') || 'none'}.`,
    })
  }, [lang, subscriptions, setTutorCtx])

  const q = query.trim().toLowerCase()
  const matches = (tp: Topic) => {
    if (filter === 'available' && tp.status !== 'available') return false
    if (filter === 'subscribed' && !(tp.status === 'available' && subSet.has(tp.id))) return false
    if (filter === 'coming-soon' && tp.status === 'available') return false
    if (!q) return true
    const hay = [tp.title.en, tp.title.es, tp.description.en, tp.description.es, ...tp.units.flatMap(u => [u.title.en, u.title.es])].join(' ').toLowerCase()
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
    ['all', es ? 'Todos' : 'All'],
    ['available', es ? 'Disponibles' : 'Available'],
    ['subscribed', t(lang, 'myTopics')],
    ['coming-soon', t(lang, 'comingSoon')],
  ]

  return <div className="catalogpage">
    <header className="cathead">
      <div>
        <h1>{es ? 'Catálogo de temas' : 'Topic catalog'}</h1>
        <p className="dashlede">{es
          ? 'Explora los temas disponibles y suscríbete para añadirlos a tu panel y seguir tu progreso.'
          : 'Explore available subjects and subscribe to add them to your dashboard and track your progress.'}</p>
      </div>
    </header>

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
        <span className="sr-only">{es ? 'Buscar temas' : 'Search topics'}</span>
        <Icon name="search" size={16} />
        <input
          type="search"
          className="input"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder={es ? 'Buscar temas o unidades…' : 'Search topics or units…'}
        />
      </label>
    </div>

    {err && <p className="callout watchout" role="alert"><Icon name="alert" size={16} /> {err}</p>}

    {visible.length === 0 ? <section className="card emptycard">
      <h2>{es ? 'No hay temas que coincidan' : 'No matching topics'}</h2>
      <p className="muted">{filter === 'subscribed' && !q
        ? (es ? 'Todavía no te has suscrito a ningún tema. Cambia a «Disponibles» para elegir uno.' : 'You are not subscribed to any topics yet. Switch to Available to pick one.')
        : (es ? 'Prueba con otro término de búsqueda o limpia los filtros.' : 'Try another search term or clear your filters.')}</p>
      <button type="button" className="btn" onClick={() => { setFilter('all'); setQuery('') }}>{es ? 'Mostrar todos los temas' : 'Show all topics'}</button>
    </section> : <div className="catgrid">
      {visible.map(tp => {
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
            <span className="topicicon" aria-hidden="true">{tp.icon}</span>
            {isSub
              ? <span className="pill subpill"><Icon name="check" size={13} /> {es ? 'En tu panel' : 'On dashboard'}</span>
              : available
                ? <span className="pill availpill">{t(lang, 'available')}</span>
                : <span className="pill soonpill">{t(lang, 'comingSoon')}</span>}
          </div>

          <h2 className="cattitle">{tp.title[lang]}</h2>
          <p className="catdesc">{tp.description[lang]}</p>

          {available && <>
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
          </>}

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
            </>) : (
              <span className="small muted">{es ? 'En desarrollo — pronto disponible' : 'In development — coming soon'}</span>
            )}
          </div>
        </article>
      })}
    </div>}

    <p className="small muted catnote">{es
      ? 'Quitar un tema solo lo oculta de tu panel: tu progreso y tus notas se conservan si vuelves a suscribirte.'
      : 'Unsubscribing only hides a topic from your dashboard — your lesson progress and quiz scores are always kept.'}</p>
  </div>
}
