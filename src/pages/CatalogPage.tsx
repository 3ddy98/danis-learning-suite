import { useEffect, useState } from 'react'
import {
  CATEGORIES,
  CATALOG_TOPICS,
  catalogTopicLessons,
  type CatalogCategory,
  type CatalogTopic,
  type TopicTrack,
} from '../data/catalog'
import { formatCategoryNames, summarizeCategory, summarizeTopic } from '../modules/registry'
import type { PageProps } from '../types'
import { t } from '../i18n'
import Icon from '../components/Icon'

type Filter = 'all' | CatalogCategory | TopicTrack | 'available' | 'subscribed'

export default function CatalogPage({ lang, progress, attempts, review, subscriptions, subscribeTopic, unsubscribeTopic, loaded, setTutorCtx }: PageProps) {
  const es = lang === 'es'
  const [filter, setFilter] = useState<Filter>('all')
  const [query, setQuery] = useState('')
  const [busyId, setBusyId] = useState<string | null>(null)
  const [err, setErr] = useState('')

  const subSet = new Set(subscriptions)
  const catIds = new Set<string>(CATEGORIES.map(c => c.id))
  const trackIds = new Set<string>(CATEGORIES.flatMap(c => c.tracks?.map(tr => tr.id) ?? []))

  const countFor = (f: Filter) => {
    if (f === 'all') return CATALOG_TOPICS.length
    if (f === 'available') return CATALOG_TOPICS.filter(tp => tp.status === 'available').length
    if (f === 'subscribed') return CATALOG_TOPICS.filter(tp => tp.status === 'available' && subSet.has(tp.id)).length
    if (catIds.has(f)) return CATALOG_TOPICS.filter(tp => tp.category === f).length
    return CATALOG_TOPICS.filter(tp => tp.meta.track === f).length
  }

  const catNames = formatCategoryNames(lang)
  useEffect(() => {
    setTutorCtx({
      subject: catNames,
      step: 'catalog',
      visibleText: `Topic Catalog. Categories: ${CATEGORIES.map(c => `${c.title[lang]} (${CATALOG_TOPICS.filter(tp => tp.category === c.id).length} topics)`).join('; ')}. Available now: ${CATALOG_TOPICS.filter(tp => tp.status === 'available').map(tp => tp.title[lang]).join('; ')}. Subscribed: ${subscriptions.join(', ') || 'none'}.`,
    })
  }, [lang, subscriptions, catNames, setTutorCtx])

  const q = query.trim().toLowerCase()
  const matches = (tp: CatalogTopic) => {
    if (catIds.has(filter)) {
      if (tp.category !== filter) return false
    } else if (trackIds.has(filter)) {
      if (tp.meta.track !== filter) return false
    } else if (filter === 'available' && tp.status !== 'available') return false
    else if (filter === 'subscribed' && !(tp.status === 'available' && subSet.has(tp.id))) return false
    if (!q) return true
    const stat = summarizeTopic(tp, lang, progress, attempts, review)
    const hay = [
      tp.title.en, tp.title.es,
      tp.description.en, tp.description.es,
      tp.meta.domain.en, tp.meta.domain.es,
      tp.meta.weight.en, tp.meta.weight.es,
      ...tp.meta.skills.flatMap(s => [s.en, s.es]),
      stat.searchHaystack,
    ].join(' ').toLowerCase()
    return hay.includes(q)
  }
  const visible = CATALOG_TOPICS.filter(matches)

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
    ['all', es ? 'Todo el catálogo' : 'All topics'],
    ...CATEGORIES.map((c): [Filter, string] => [c.id, c.title[lang]]),
    ['available', es ? 'Disponibles ahora' : 'Available now'],
    ['subscribed', t(lang, 'myTopics')],
  ]

  const activeCategoryWithTracks = CATEGORIES.find(
    c => c.tracks?.length && (filter === c.id || c.tracks.some(tr => tr.id === filter)),
  )

  const renderCard = (tp: CatalogTopic) => {
    const available = tp.status === 'available'
    const isSub = available && subSet.has(tp.id)
    const stat = summarizeTopic(tp, lang, progress, attempts, review)
    const busy = busyId === tp.id

    return <article key={tp.id} className={`card catcard${isSub ? ' sub' : ''}${!available ? ' soon' : ''}${stat.accentClass ? ` ${stat.accentClass}card` : ''}`}>
      <div className="cattop">
        <div className="cattop-left">
          <span className={`topicicon${stat.accentClass ? ` ${stat.accentClass}` : ''}`} aria-hidden="true">{tp.icon}</span>
          <span className="stepbadge">{stat.stepBadge}</span>
        </div>
        {isSub
          ? <span className="pill subpill"><Icon name="check" size={13} /> {es ? 'En tu panel' : 'On dashboard'}</span>
          : available
            ? <span className="pill availpill">{t(lang, 'available')}</span>
            : <span className="pill soonpill">{t(lang, 'comingSoon')}</span>}
      </div>

      <p className="satmeta">
        <span className="satdomain">{tp.meta.domain[lang]}</span>
        <span className="satweight">{tp.meta.weight[lang]}</span>
      </p>

      <h3 className="cattitle">{tp.title[lang]}</h3>
      <p className="catdesc">{tp.description[lang]}</p>

      {available ? <>
        <p className="catmeta">
          {stat.metaItems.map((m, i) => <span key={i}><Icon name={m.icon} size={14} /> {m.text}</span>)}
        </p>
        <ul className="catunits" aria-label={stat.highlightsAriaLabel}>
          {stat.highlights.map((h, i) => <li key={i}>{h}</li>)}
        </ul>
        {(stat.passed > 0 || stat.started) && <div className="catprog">
          <span className="pbar" aria-hidden="true"><span style={{ width: `${stat.pct}%` }} /></span>
          <span className="small muted">{stat.progressLine}</span>
        </div>}
      </> : (
        <ul className="catunits" aria-label={es ? 'Habilidades cubiertas' : 'Covered skills'}>
          {tp.meta.skills.map((s, i) => <li key={i}>{s[lang]}</li>)}
        </ul>
      )}

      <div className="catfoot">
        {available ? (isSub ? <>
          <a className="btn primary" href={`#/topic/${tp.id}`}>{stat.openLabel} <Icon name="arrow-right" size={16} /></a>
          <button type="button" className="btn ghost small" disabled={busy} onClick={() => toggle(tp.id, false)}>
            {busy ? '…' : t(lang, 'unsubscribe')}
          </button>
        </> : <>
          <button type="button" className="btn primary" disabled={busy} onClick={() => toggle(tp.id, true)}>
            <Icon name="plus" size={16} /> {busy ? '…' : t(lang, 'subscribe')}
          </button>
          <a className="btn ghost small" href={`#/topic/${tp.id}`}>{stat.previewLabel}</a>
        </>) : <>
          <a className="btn small" href={`#/topic/${tp.id}`}>{es ? 'Ver temario' : 'View syllabus'} <Icon name="arrow-right" size={14} /></a>
          <span className="small muted">{es ? 'En desarrollo' : 'In development'}</span>
        </>}
      </div>
    </article>
  }

  const showGrouped = filter === 'all' && !q

  return <div className="catalogpage">
    <header className="cathead">
      <p className="kicker">{es ? `Catálogo de aprendizaje · ${catNames}` : `Learning Catalog · ${catNames}`}</p>
      <h1>{es ? 'Explora categorías y temas' : 'Explore Categories & Topics'}</h1>
      <p className="dashlede">{es
        ? `Elige una categoría para empezar (${catNames}) y suscríbete a los módulos que quieras seguir en tu panel.`
        : `Pick a category to study (${catNames}) and subscribe to the modules you want on your dashboard.`}</p>
    </header>

    <section className="card satbanner" aria-label={es ? 'Categorías de estudio' : 'Study categories'}>
      <div className="catcards">
        {CATEGORIES.map(cat => {
          const catTopics = CATALOG_TOPICS.filter(tp => tp.category === cat.id)
          const active = filter === cat.id || (cat.tracks?.some(tr => tr.id === filter) ?? false)
          const statText = summarizeCategory(catTopics, lang, progress, attempts)
          const isAccent = catTopics[0]?.module === 'radio-pool'
          return <button
            key={cat.id}
            type="button"
            className={`sattrack catpick${active ? ' on' : ''}`}
            aria-pressed={active}
            onClick={() => setFilter(filter === cat.id ? 'all' : cat.id)}
          >
            <span className="sattrack-top">
              <span className="sattrack-title"><span className={`topicicon sm${isAccent ? ' radio' : ''}`} aria-hidden="true">{cat.icon}</span> {cat.title[lang]}</span>
              <span className="pill">{cat.badge[lang]}</span>
            </span>
            <span className="sattrack-sub">{cat.subtitle[lang]}</span>
            <span className="sattrack-desc">{cat.summary[lang]}</span>
            <span className="sattrack-foot">{statText}</span>
          </button>
        })}
      </div>

      {activeCategoryWithTracks?.tracks && <div className="sattracks sattracks-sub" role="group" aria-label={activeCategoryWithTracks.title[lang]}>
        {activeCategoryWithTracks.tracks.map(track => {
          const trackTopics = CATALOG_TOPICS.filter(tp => tp.category === activeCategoryWithTracks.id && tp.meta.track === track.id)
          const avail = trackTopics.filter(tp => tp.status === 'available')
          const lessons = avail.flatMap(catalogTopicLessons)
          const passed = lessons.filter(l => (progress[l.id]?.quiz_best ?? 0) >= 80).length
          const active = filter === track.id
          return <button
            key={track.id}
            type="button"
            className={`sattrack${active ? ' on' : ''}`}
            aria-pressed={active}
            onClick={() => setFilter(active ? activeCategoryWithTracks.id : track.id)}
          >
            <span className="sattrack-top">
              <span className="sattrack-title">{track.title[lang]}</span>
              <span className="pill">{track.points[lang]}</span>
            </span>
            <span className="sattrack-sub">{track.subtitle[lang]}</span>
            <span className="sattrack-foot">
              {avail.length > 0
                ? (es ? `${avail.length}/${trackTopics.length} listos · ${passed}/${lessons.length} aprobadas` : `${avail.length}/${trackTopics.length} ready · ${passed}/${lessons.length} passed`)
                : (es ? `${trackTopics.length} planificados` : `${trackTopics.length} planned`)}
            </span>
          </button>
        })}
      </div>}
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
            {label} <span className="fcount">{countFor(key)}</span>
          </button>
        ))}
      </div>
      <label className="catsearch">
        <span className="sr-only">{es ? 'Buscar temas o habilidades' : 'Search topics or skills'}</span>
        <Icon name="search" size={16} />
        <input
          type="search"
          className="input"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder={es ? 'Buscar temas, habilidades…' : 'Search topics, skills…'}
        />
      </label>
    </div>

    {err && <p className="callout watchout" role="alert"><Icon name="alert" size={16} /> {err}</p>}

    {visible.length === 0 ? <section className="card emptycard">
      <h2>{es ? 'No hay temas que coincidan' : 'No matching topics'}</h2>
      <p className="muted">{filter === 'subscribed' && !q
        ? (es ? 'Todavía no te has suscrito a ningún tema. Cambia a «Disponibles ahora» para elegir uno.' : 'You are not subscribed to any topics yet. Switch to Available now to pick one.')
        : (es ? 'Prueba con otro término de búsqueda o limpia los filtros.' : 'Try another search term or clear your filters.')}</p>
      <button type="button" className="btn" onClick={() => { setFilter('all'); setQuery('') }}>{es ? 'Mostrar todo el catálogo' : 'Show full catalog'}</button>
    </section> : showGrouped ? (
      <div className="catphases">
        {CATEGORIES.map(cat => {
          const catTopics = visible.filter(tp => tp.category === cat.id)
          if (!catTopics.length) return null
          if (cat.tracks?.length) {
            return cat.tracks.map((track, idx) => {
              const group = catTopics.filter(tp => tp.meta.track === track.id)
              if (!group.length) return null
              return <section key={`${cat.id}-${track.id}`} className="catphase" aria-labelledby={`phase-${track.id}`}>
                <div className="catphase-head">
                  <div>
                    <p className="kicker">{cat.title[lang]} · {es ? `Fase ${idx + 1}` : `Phase ${idx + 1}`} · {track.points[lang]}</p>
                    <h2 id={`phase-${track.id}`}>{track.title[lang]}</h2>
                    <p className="small muted">{track.subtitle[lang]}</p>
                  </div>
                </div>
                <div className="catgrid">{group.map(renderCard)}</div>
              </section>
            })
          }
          return <section key={cat.id} className="catphase" aria-labelledby={`cat-${cat.id}`}>
            <div className="catphase-head">
              <div>
                <p className="kicker">{es ? 'Categoría' : 'Category'} · {cat.badge[lang]}</p>
                <h2 id={`cat-${cat.id}`}>{cat.title[lang]}</h2>
                <p className="small muted">{cat.subtitle[lang]}</p>
              </div>
            </div>
            <div className="catgrid">{catTopics.map(renderCard)}</div>
          </section>
        })}
      </div>
    ) : (
      <div className="catgrid">{visible.map(renderCard)}</div>
    )}

    <p className="small muted catnote">{es
      ? 'Quitar un tema solo lo oculta de tu panel: tu progreso y tus notas se conservan si vuelves a suscribirte.'
      : 'Unsubscribing only hides a topic from your dashboard — your progress and exam scores are always kept.'}</p>
  </div>
}
