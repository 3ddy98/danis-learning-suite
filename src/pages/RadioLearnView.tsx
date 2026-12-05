import { useEffect, useState } from 'react'
import type { Lang, PageProps } from '../types'
import {
  findRadioMeta,
  loadRadioGuide,
  radioFigureSrc,
  radioSubKey,
  subelementLabel,
} from '../data/radio/meta'
import type { RadioStudyGuide } from '../data/radio/guides/types'
import { api } from '../api'
import { askTutor, nav } from '../nav'
import Icon from '../components/Icon'
import { t } from '../i18n'

const tr = (lang: Lang, en: string, es: string) => (lang === 'es' ? es : en)

export default function RadioLearnView({
  poolId,
  subId,
  focusGroup,
  lang,
  progress,
  loaded,
  refresh,
  setTutorCtx,
}: PageProps & { poolId: string; subId: string; focusGroup?: string }) {
  const es = lang === 'es'
  const pool = findRadioMeta(poolId)
  const subIdx = pool ? pool.subelements.findIndex(s => s.id === subId) : -1
  const sub = pool && subIdx >= 0 ? pool.subelements[subIdx] : undefined
  const [guideState, setGuideState] = useState<{ id: string; guide?: RadioStudyGuide; ready: boolean }>({ id: '', ready: false })
  const prevSub = pool && subIdx > 0 ? pool.subelements[subIdx - 1] : undefined
  const nextSub = pool && subIdx >= 0 && subIdx + 1 < pool.subelements.length ? pool.subelements[subIdx + 1] : undefined

  useEffect(() => {
    if (!sub) return
    let active = true
    loadRadioGuide(sub.id).then(g => {
      if (active) setGuideState({ id: sub.id, guide: g, ready: true })
    })
    return () => { active = false }
  }, [sub?.id]) // eslint-disable-line react-hooks/exhaustive-deps

  const guideLoading = !!sub && (!guideState.ready || guideState.id !== sub.id)
  const guide = guideLoading ? undefined : guideState.guide

  useEffect(() => {
    if (!loaded || !pool || !sub) return
    const subKey = radioSubKey(sub.id)
    if (!progress[subKey]) {
      api.saveProgress({
        lessonId: subKey,
        topicId: pool.topicId,
        unitId: sub.id,
        step: 'teach',
        status: 'in-progress',
        quizBest: 0,
        interactiveDone: false,
      }).then(() => refresh()).catch(() => { /* offline */ })
    }
  }, [loaded, pool?.id, sub?.id]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!pool || !sub || !guide) return
    const visibleText = [
      `${pool.title[lang]} — ${sub.id} ${subelementLabel(sub)[lang]}`,
      guide.overview[lang],
      ...guide.sections.map(s => `${s.groups.join('/')} ${s.title[lang]}: ${s.body.map(b => b[lang]).join(' ')}`),
      ...guide.keyPoints.map(k => `${k.label[lang]}: ${k.text[lang]}`),
      guide.watchOut[lang],
      guide.callout[lang],
    ].join('\n').slice(0, 4000)
    setTutorCtx({
      subject: 'Amateur Radio Licensing',
      topicId: pool.topicId,
      unitId: sub.id,
      lessonId: radioSubKey(sub.id),
      lessonTitle: `${sub.id} · ${subelementLabel(sub)[lang]}`,
      step: 'teach',
      objective: guide.overview[lang],
      visibleText,
    })
  }, [pool, sub, guide, lang, setTutorCtx])

  useEffect(() => {
    if (!focusGroup || !guide) return
    const id = requestAnimationFrame(() => {
      document.getElementById(`sec-${focusGroup}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
    return () => cancelAnimationFrame(id)
  }, [focusGroup, sub?.id, guide])

  if (guideLoading) return <p className="muted">{tr(lang, 'Loading study guide…', 'Cargando guía de estudio…')}</p>
  if (!pool || !sub) {
    return <section className="card emptycard">
      <h1>{tr(lang, 'Study guide not found', 'Guía de estudio no encontrada')}</h1>
      <a className="btn primary" href="#/catalog">{t(lang, 'exploreCatalog')}</a>
    </section>
  }

  const label = subelementLabel(sub)[lang]
  const jumpTo = (groupId: string) => {
    const el = document.getElementById(`sec-${groupId}`)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return <div className="lesson radio-learn">
    <header className="lessonhead">
      <nav className="crumbs" aria-label={tr(lang, 'Breadcrumb', 'Ruta')}>
        <button type="button" className="link" onClick={() => nav('')}>{t(lang, 'dashboard')}</button>
        <Icon name="chevron-right" size={14} />
        <button type="button" className="link" onClick={() => nav(`topic/${pool.topicId}`)}>{pool.title[lang]}</button>
        <Icon name="chevron-right" size={14} />
        <span>{sub.id} · {label}</span>
      </nav>
      <div className="radio-learn-top">
        <div>
          <p className="kicker">{tr(lang, `Study Guide · Element ${pool.element} · ${sub.exam_questions} exam Qs`, `Guía de estudio · Elemento ${pool.element} · ${sub.exam_questions} preg. en examen`)}</p>
          <h1><span className="lessonnum">{sub.id}</span> {label}</h1>
          <p className="lessonmeta">
            <span><Icon name="book" size={16} /> {sub.topics.length} {tr(lang, 'syllabus groups', 'grupos del temario')} · {sub.pool_questions} {tr(lang, 'official questions', 'preguntas oficiales')}</span>
            {guide && <span className="lessonmin"><Icon name="clock" size={16} /> ~{guide.minutes} {t(lang, 'minutes')}</span>}
          </p>
        </div>
        <div className="radio-learn-quick">
          <button type="button" className="btn primary" onClick={() => nav(`radio/${pool.id}/drill/${sub.id}`)}>
            <Icon name="target" size={16} /> {tr(lang, `Drill ${sub.id}`, `Practicar ${sub.id}`)}
          </button>
          <button type="button" className="btn" onClick={() => nav(`radio/${pool.id}/study/${sub.id}`)}>
            <Icon name="clipboard" size={16} /> {tr(lang, 'Question pool', 'Banco de preguntas')}
          </button>
        </div>
      </div>
    </header>

    {guide ? <article className="card learn radio-guide-card">
      <h2 className="sect"><span className="sect-num">1</span>{tr(lang, 'Big picture', 'Panorama general')}</h2>
      <div className="radio-sections">
        <section className="radio-sec radio-guide-overview">
          <p className="read">{guide.overview[lang]}</p>

          <nav className="radio-toc" aria-label={tr(lang, 'Jump to syllabus group', 'Ir al grupo del temario')}>
            <span className="small muted">{tr(lang, 'Jump to topic group:', 'Ir al grupo:')}</span>
            <div className="radio-toc-pills">
              {sub.topics.map(tp => (
                <button
                  key={tp.group}
                  type="button"
                  className={`filterchip${focusGroup === tp.group ? ' on' : ''}`}
                  onClick={() => jumpTo(tp.group)}
                >
                  {tp.group}
                </button>
              ))}
            </div>
          </nav>
        </section>
      </div>

      <h2 className="sect"><span className="sect-num">2</span>{tr(lang, 'Concepts, rules & exam essentials', 'Conceptos, reglas y claves del examen')}</h2>

      <div className="radio-sections">
        {(() => {
          const seenAnchors = new Set<string>()
          return guide.sections.map((sec, sIdx) => {
            const primaryGroup = sec.groups[0]
            const primaryAnchor = !seenAnchors.has(primaryGroup) ? (seenAnchors.add(primaryGroup), `sec-${primaryGroup}`) : undefined
            const extraAnchors = sec.groups.slice(1).filter(g => !seenAnchors.has(g) && (seenAnchors.add(g), true))
            const qCount = sec.groups.reduce((sum, g) => sum + (sub.topics.find(tp => tp.group === g)?.count ?? 0), 0)
            const active = !!focusGroup && sec.groups.includes(focusGroup)
            return <section
              key={`${sec.groups.join('-')}-${sIdx}`}
              id={primaryAnchor}
              className={`radio-sec${active ? ' active' : ''}`}
            >
              {extraAnchors.map(g => <span key={g} id={`sec-${g}`} aria-hidden="true" />)}
            <div className="radio-sec-head">
              <div className="radio-qmeta">
                {sec.groups.map(g => <span key={g} className="radio-qid">{g}</span>)}
                {sec.refs?.length ? <span className="radio-ref">FCC {sec.refs.join(', ')}</span> : null}
              </div>
              <h3>{sec.title[lang]}</h3>
            </div>

            {sec.body.map((para, pIdx) => <p key={pIdx} className="read">{para[lang]}</p>)}

            {sec.table && <div className="radio-table-wrap">
              {sec.table.title && <p className="radio-table-title">{sec.table.title[lang]}</p>}
              <table className="table radio-reftable">
                <thead>
                  <tr>{sec.table.headers.map((h, i) => <th key={i}>{h[lang]}</th>)}</tr>
                </thead>
                <tbody>
                  {sec.table.rows.map((row, rIdx) => (
                    <tr key={rIdx}>{row.map((cell, cIdx) => <td key={cIdx}>{cell[lang]}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>}

            {sec.figure && <div className="radio-guide-fig">
              <figure className="radio-fig">
                <img src={radioFigureSrc(sec.figure.id)} alt={sec.figure.caption[lang]} />
                <figcaption>
                  {tr(lang, `Official NCVEC Figure ${sec.figure.id}`, `Figura oficial NCVEC ${sec.figure.id}`)} — {sec.figure.caption[lang].replace(/^Fig(?:ure|ura)?\s+[A-Z0-9-]+\s*[—–:-]\s*/i, '')}
                </figcaption>
              </figure>
              {sec.figure.callouts?.length ? <ul className="radio-callouts">
                {sec.figure.callouts.map((c, i) => <li key={i}>{c[lang]}</li>)}
              </ul> : null}
            </div>}

            <div className="radio-sec-foot">
              <button type="button" className="btn small" onClick={() => nav(`radio/${pool.id}/group/${primaryGroup}`)}>
                <Icon name="target" size={14} /> {tr(lang, `Drill ${primaryGroup} (${qCount} Qs)`, `Practicar ${primaryGroup} (${qCount} preg.)`)}
              </button>
              <button type="button" className="btn ghost small" onClick={() => nav(`radio/${pool.id}/study/${primaryGroup}`)}>
                <Icon name="book" size={14} /> {tr(lang, `See ${primaryGroup} questions`, `Ver preguntas ${primaryGroup}`)}
              </button>
              <button type="button" className="btn ghost small" onClick={() => askTutor(tr(
                lang,
                `Help me understand FCC ${pool.license_class} section ${sec.groups.join('/')} ("${sec.title.en}"). Give me a clear real-world analogy and memory hook for the exam.`,
                `Ayúdame a entender la sección ${sec.groups.join('/')} de ${pool.license_class} («${sec.title.es}»). Dame una analogía clara y un truco para recordarlo en el examen.`,
              ))}>
                <Icon name="chat" size={14} /> {tr(lang, 'Ask tutor', 'Preguntar al tutor')}
              </button>
            </div>
          </section>
          })
        })()}
      </div>

      <h2 className="sect"><span className="sect-num">3</span>{tr(lang, 'Key exam facts', 'Datos clave para el examen')}</h2>
      <ul className="learnlist">
        {guide.keyPoints.map((kp, i) => <li key={i}><strong>{kp.label[lang]}:</strong> {kp.text[lang]}</li>)}
      </ul>

      <p className="callout watchout"><Icon name="alert" /> <strong>{t(lang, 'watchOut')}:</strong> {guide.watchOut[lang]}</p>
      <p className="callout"><Icon name="bulb" /> <strong>{t(lang, 'remember')}:</strong> {guide.callout[lang]}</p>
    </article> : <section className="card emptycard">
      <p className="muted">{tr(lang, 'Study guide is loading.', 'Cargando guía de estudio.')}</p>
    </section>}

    <nav className="stepnav radio-learn-nav" aria-label={tr(lang, 'Subelement navigation', 'Navegación entre subelementos')}>
      {prevSub ? (
        <button type="button" className="btn" onClick={() => nav(`radio/${pool.id}/learn/${prevSub.id}`)}>
          <Icon name="arrow-left" size={16} /> {prevSub.id} · {subelementLabel(prevSub)[lang]}
        </button>
      ) : (
        <button type="button" className="btn" onClick={() => nav(`topic/${pool.topicId}`)}>
          <Icon name="arrow-left" size={16} /> {pool.shortTitle[lang]}
        </button>
      )}
      <div className="radio-learn-next">
        <button type="button" className="btn primary" onClick={() => nav(`radio/${pool.id}/drill/${sub.id}`)}>
          <Icon name="target" size={16} /> {es ? `Practicar ${sub.id} (${Math.min(12, sub.pool_questions)} preg.)` : `Drill ${sub.id} (${Math.min(12, sub.pool_questions)} Qs)`}
        </button>
        {nextSub && (
          <button type="button" className="btn" onClick={() => nav(`radio/${pool.id}/learn/${nextSub.id}`)}>
            {nextSub.id} · {subelementLabel(nextSub)[lang]} <Icon name="arrow-right" size={16} />
          </button>
        )}
      </div>
    </nav>
  </div>
}
