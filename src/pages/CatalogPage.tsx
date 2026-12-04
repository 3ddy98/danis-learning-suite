import { useEffect, useState } from 'react'
import { CATEGORIES, SAT_TRACKS, TOPICS, topicLessons, type CatalogCategory, type SatTrack, type Topic } from '../data/topics'
import { findRadioPool, subelementLabel } from '../data/radio/index'
import { radioTopicSummary } from '../radioLogic'
import type { PageProps } from '../types'
import { t } from '../i18n'
import Icon from '../components/Icon'

type Filter = 'all' | CatalogCategory | SatTrack | 'available' | 'subscribed'

export default function CatalogPage({ lang, progress, attempts, subscriptions, subscribeTopic, unsubscribeTopic, loaded, setTutorCtx }: PageProps) {
  const es = lang === 'es'
  const [filter, setFilter] = useState<Filter>('all')
  const [query, setQuery] = useState('')
  const [busyId, setBusyId] = useState<string | null>(null)
  const [err, setErr] = useState('')

  const subSet = new Set(subscriptions)
  const counts: Record<Filter, number> = {
    all: TOPICS.length,
    sat: TOPICS.filter(tp => tp.category === 'sat').length,
    radio: TOPICS.filter(tp => tp.category === 'radio').length,
    math: TOPICS.filter(tp => tp.sat.track === 'math').length,
    rw: TOPICS.filter(tp => tp.sat.track === 'rw').length,
    strategy: TOPICS.filter(tp => tp.sat.track === 'strategy').length,
    available: TOPICS.filter(tp => tp.status === 'available').length,
    subscribed: TOPICS.filter(tp => tp.status === 'available' && subSet.has(tp.id)).length,
  }

  useEffect(() => {
    setTutorCtx({
      step: 'catalog',
      visibleText: `Topic Catalog. Categories: Digital SAT Prep (${counts.sat} topics) and FCC Amateur Radio Licensing (${counts.radio} license classes: Technician, General, Amateur Extra). Available now: ${TOPICS.filter(tp => tp.status === 'available').map(tp => tp.title[lang]).join('; ')}. Subscribed: ${subscriptions.join(', ') || 'none'}.`,
    })
  }, [lang, subscriptions, counts.sat, counts.radio, setTutorCtx])

  const q = query.trim().toLowerCase()
  const matches = (tp: Topic) => {
    if (filter === 'sat' || filter === 'radio') {
      if (tp.category !== filter) return false
    } else if (filter === 'math' || filter === 'rw' || filter === 'strategy') {
      if (tp.sat.track !== filter) return false
    } else if (filter === 'available' && tp.status !== 'available') return false
    else if (filter === 'subscribed' && !(tp.status === 'available' && subSet.has(tp.id))) return false
    if (!q) return true
    const pool = tp.radioPool ? findRadioPool(tp.radioPool) : undefined
    const hay = [
      tp.title.en, tp.title.es,
      tp.description.en, tp.description.es,
      tp.sat.domain.en, tp.sat.domain.es,
      tp.sat.weight.en, tp.sat.weight.es,
      ...tp.sat.skills.flatMap(s => [s.en, s.es]),
      ...tp.units.flatMap(u => [u.title.en, u.title.es]),
      ...(pool ? [
        pool.license_class, `element ${pool.element}`, pool.pool, 'ham radio', 'fcc', 'ncvec',
        ...pool.subelements.flatMap(s => [s.id, s.title, ...s.topics.flatMap(g => [g.group, g.title])]),
      ] : []),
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
    ['all', es ? 'Todo el catálogo' : 'All topics'],
    ['sat', es ? 'SAT Digital' : 'SAT Prep'],
    ['radio', es ? 'Licencias de Radio' : 'Radio Licensing'],
    ['math', es ? 'SAT Matemáticas' : 'SAT Math'],
    ['available', es ? 'Disponibles ahora' : 'Available now'],
    ['subscribed', t(lang, 'myTopics')],
  ]

  const renderCard = (tp: Topic) => {
    const available = tp.status === 'available'
    const isSub = available && subSet.has(tp.id)
    const pool = tp.radioPool ? findRadioPool(tp.radioPool) : undefined
    const radioStat = pool ? radioTopicSummary(pool, progress, attempts) : null
    const lessons = topicLessons(tp)
    const passed = lessons.filter(l => (progress[l.id]?.quiz_best ?? 0) >= 80).length
    const started = lessons.filter(l => !!progress[l.id]).length
    const totalMin = lessons.reduce((sum, l) => sum + l.minutes, 0)
    const hours = Math.max(1, Math.round(totalMin / 60))
    const busy = busyId === tp.id
    const stepLabel = pool
      ? (es ? `Licencia ${tp.sat.step}` : `License ${tp.sat.step}`)
      : (es ? `Paso ${tp.sat.step}` : `Step ${tp.sat.step}`)

    return <article key={tp.id} className={`card catcard${isSub ? ' sub' : ''}${!available ? ' soon' : ''}${pool ? ' radiocard' : ''}`}>
      <div className="cattop">
        <div className="cattop-left">
          <span className={`topicicon${pool ? ' radio' : ''}`} aria-hidden="true">{tp.icon}</span>
          <span className="stepbadge">{stepLabel}</span>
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

      {pool && radioStat ? <>
        <p className="catmeta">
          <span><Icon name="clipboard" size={14} /> {pool.pool_size} {es ? 'preguntas oficiales' : 'official Qs'} · {pool.subelements.length} {es ? 'subelementos' : 'subelements'}</span>
          <span><Icon name="target" size={14} /> {pool.passing_score}/{pool.exam_questions} ({radioStat.passPct}%) {es ? 'para aprobar' : 'to pass'}</span>
        </p>
        <ul className="catunits" aria-label={es ? 'Subelementos del examen' : 'Exam subelements'}>
          {pool.subelements.map(s => <li key={s.id}>{s.id} · {subelementLabel(s)[lang]}</li>)}
        </ul>
        {(radioStat.startedSubs > 0 || radioStat.bestExam) && <div className="catprog">
          <span className="pbar" aria-hidden="true"><span style={{ width: `${radioStat.pct}%` }} /></span>
          <span className="small muted">
            {radioStat.passedSubs} {es ? 'de' : 'of'} {radioStat.totalSubs} {es ? 'subelementos aprobados' : 'subelements passed'}
            {radioStat.bestExam && ` · ${es ? 'Mejor examen' : 'Best exam'}: ${radioStat.bestExam.score}%`}
          </span>
        </div>}
      </> : available ? <>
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
          <a className="btn primary" href={`#/topic/${tp.id}`}>{pool ? (es ? 'Abrir preparación' : 'Open exam prep') : (es ? 'Abrir tema' : 'Open topic')} <Icon name="arrow-right" size={16} /></a>
          <button type="button" className="btn ghost small" disabled={busy} onClick={() => toggle(tp.id, false)}>
            {busy ? '…' : t(lang, 'unsubscribe')}
          </button>
        </> : <>
          <button type="button" className="btn primary" disabled={busy} onClick={() => toggle(tp.id, true)}>
            <Icon name="plus" size={16} /> {busy ? '…' : t(lang, 'subscribe')}
          </button>
          <a className="btn ghost small" href={`#/topic/${tp.id}`}>{pool ? (es ? 'Explorar banco' : 'Preview pool') : (es ? 'Ver lecciones' : 'Preview lessons')}</a>
        </>) : <>
          <a className="btn small" href={`#/topic/${tp.id}`}>{es ? 'Ver temario del SAT' : 'View SAT syllabus'} <Icon name="arrow-right" size={14} /></a>
          <span className="small muted">{es ? 'En desarrollo' : 'In development'}</span>
        </>}
      </div>
    </article>
  }

  const showGrouped = filter === 'all' && !q
  const showSatTracks = filter === 'sat' || filter === 'math' || filter === 'rw' || filter === 'strategy'

  return <div className="catalogpage">
    <header className="cathead">
      <p className="kicker">{es ? 'Catálogo de aprendizaje · SAT y Radioafición FCC' : 'Learning Catalog · Digital SAT & FCC Radio Licensing'}</p>
      <h1>{es ? 'Explora categorías y temas' : 'Explore Categories & Topics'}</h1>
      <p className="dashlede">{es
        ? 'Elige una categoría para empezar: prepara un SAT de 1600 puntos o aprueba tus licencias FCC de radioaficionado (Technician, General y Amateur Extra) con los bancos oficiales NCVEC.'
        : 'Pick a category to study: build toward a 1600 Digital SAT score or pass your FCC Amateur Radio exams (Technician, General, and Amateur Extra) with official NCVEC question pools.'}</p>
    </header>

    <section className="card satbanner" aria-label={es ? 'Categorías de estudio' : 'Study categories'}>
      <div className="catcards">
        {CATEGORIES.map(cat => {
          const catTopics = TOPICS.filter(tp => tp.category === cat.id)
          const avail = catTopics.filter(tp => tp.status === 'available')
          const active = filter === cat.id || (cat.id === 'sat' && (filter === 'math' || filter === 'rw' || filter === 'strategy'))
          let statText = ''
          if (cat.id === 'radio') {
            const totalQ = avail.reduce((s, tp) => s + (findRadioPool(tp.radioPool ?? '')?.pool_size ?? 0), 0)
            const passedExams = avail.filter(tp => {
              const p = findRadioPool(tp.radioPool ?? '')
              return p ? radioTopicSummary(p, progress, attempts).passedExams > 0 : false
            }).length
            statText = es
              ? `${avail.length} licencias listas · ${totalQ} preguntas oficiales${passedExams ? ` · ${passedExams}/${avail.length} exámenes aprobados` : ''}`
              : `${avail.length} licenses ready · ${totalQ} official questions${passedExams ? ` · ${passedExams}/${avail.length} exams passed` : ''}`
          } else {
            const lessons = avail.flatMap(topicLessons)
            const passed = lessons.filter(l => (progress[l.id]?.quiz_best ?? 0) >= 80).length
            statText = es
              ? `${avail.length} de ${catTopics.length} temas listos · ${passed}/${lessons.length} lecciones aprobadas`
              : `${avail.length} of ${catTopics.length} topics ready · ${passed}/${lessons.length} lessons passed`
          }
          return <button
            key={cat.id}
            type="button"
            className={`sattrack catpick${active ? ' on' : ''}`}
            aria-pressed={active}
            onClick={() => setFilter(filter === cat.id ? 'all' : cat.id)}
          >
            <span className="sattrack-top">
              <span className="sattrack-title"><span className={`topicicon sm${cat.id === 'radio' ? ' radio' : ''}`} aria-hidden="true">{cat.icon}</span> {cat.title[lang]}</span>
              <span className="pill">{cat.badge[lang]}</span>
            </span>
            <span className="sattrack-sub">{cat.subtitle[lang]}</span>
            <span className="sattrack-desc">{cat.summary[lang]}</span>
            <span className="sattrack-foot">{statText}</span>
          </button>
        })}
      </div>

      {showSatTracks && <div className="sattracks sattracks-sub" role="group" aria-label={es ? 'Secciones del SAT' : 'SAT sections'}>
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
            onClick={() => setFilter(active ? 'sat' : track.id)}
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
            {label} <span className="fcount">{counts[key]}</span>
          </button>
        ))}
      </div>
      <label className="catsearch">
        <span className="sr-only">{es ? 'Buscar temas, habilidades o subelementos de radio' : 'Search topics, SAT skills, or radio subelements'}</span>
        <Icon name="search" size={16} />
        <input
          type="search"
          className="input"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder={es ? 'Buscar temas, habilidades o FCC…' : 'Search topics, skills, or FCC…'}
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
        <section className="catphase" aria-labelledby="cat-radio">
          <div className="catphase-head">
            <div>
              <p className="kicker">{es ? 'Categoría · Licencias FCC de Radioaficionado' : 'Category · FCC Amateur Radio Licensing'}</p>
              <h2 id="cat-radio">{es ? 'Exámenes de Licencia de Radio (NCVEC)' : 'Amateur Radio License Exams (NCVEC)'}</h2>
              <p className="small muted">{es
                ? 'Progresión oficial FCC: Technician (Elemento 2) → General (Elemento 3) → Amateur Extra (Elemento 4) con diagramas oficiales.'
                : 'Official FCC license progression: Technician (Element 2) → General (Element 3) → Amateur Extra (Element 4) with official schematics.'}</p>
            </div>
          </div>
          <div className="catgrid">{visible.filter(tp => tp.category === 'radio').map(renderCard)}</div>
        </section>

        {SAT_TRACKS.map((track, idx) => {
          const group = visible.filter(tp => tp.sat.track === track.id)
          if (!group.length) return null
          return <section key={track.id} className="catphase" aria-labelledby={`phase-${track.id}`}>
            <div className="catphase-head">
              <div>
                <p className="kicker">{es ? `SAT Digital · Fase ${idx + 1}` : `Digital SAT · Phase ${idx + 1}`} · {track.points[lang]}</p>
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
      : 'Unsubscribing only hides a topic from your dashboard — your progress and exam scores are always kept.'}</p>
  </div>
}
