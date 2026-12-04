import { useEffect, useState } from 'react'
import { SAT_TRACKS, TOPICS, findLesson, findTopic, topicLessons, unitNumber } from '../data/topics'
import { findRadioPool } from '../data/radio/index'
import type { PageProps } from '../types'
import { t } from '../i18n'
import { nav } from '../nav'
import Icon from '../components/Icon'
import MathText from '../components/MathText'
import { LevelLabel, LevelMark } from '../components/dashboard/Mastery'
import { masteryLevel, nextLesson } from '../learning'
import RadioTopicView from './RadioTopicView'

const STEPS = ['teach', 'examples', 'interact', 'quiz']

export default function TopicPage(pageProps: PageProps & { id: string }) {
  const { id, lang, progress, review, attempts, subscriptions, subscribeTopic, unsubscribeTopic, loaded, setTutorCtx } = pageProps
  const es = lang === 'es'
  const topic = findTopic(id)
  const radioPool = topic?.radioPool ? findRadioPool(topic.radioPool) : undefined
  const [toggled, setToggled] = useState<Record<string, boolean>>({})
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')

  useEffect(() => {
    if (!topic) return
    setTutorCtx({
      topicId: topic.id,
      step: 'topic',
      visibleText: radioPool
        ? `FCC Amateur Radio License overview: ${topic.title[lang]}. Element ${radioPool.element} (${radioPool.pool}), ${radioPool.pool_size} official questions, ${radioPool.exam_questions}-question exam (${radioPool.passing_score} to pass). Subelements: ${radioPool.subelements.map(s => `${s.id} ${s.title}`).join(', ')}.`
        : `Topic overview: ${topic.title[lang]}. ${topic.description[lang]}. Units: ${topic.units.map(u => u.title[lang]).join(', ')}.`,
    })
  }, [topic?.id, radioPool?.id, lang, setTutorCtx]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!loaded) return <p className="muted">{es ? 'Cargando…' : 'Loading…'}</p>
  if (!topic) return <section className="card emptycard">
    <h1>{es ? 'Tema no encontrado' : 'Topic not found'}</h1>
    <p className="muted">{es ? 'Este tema no existe en el catálogo.' : 'This topic does not exist in the catalog.'}</p>
    <div className="row">
      <a className="btn primary" href="#/catalog">{t(lang, 'exploreCatalog')}</a>
      <a className="btn" href="#/">{t(lang, 'dashboard')}</a>
    </div>
  </section>

  const available = topic.status === 'available'
  const trackInfo = SAT_TRACKS.find(tr => tr.id === topic.sat.track)
  const isSub = subscriptions.includes(topic.id)
  const lessons = topicLessons(topic)
  const ids = lessons.map(l => l.id)
  const idSet = new Set(ids)
  const best = (lid: string) => progress[lid]?.quiz_best ?? 0
  const passedCount = ids.filter(lid => best(lid) >= 80).length
  const nextId = nextLesson(ids, progress)
  const next = nextId ? findLesson(nextId) : undefined
  const topicFlags = review.filter(r => idSet.has(r.lesson_id))
  const row = next && progress[next.lesson.id]
  const stepIdx = row ? Math.max(0, STEPS.indexOf(row.step)) : 0
  const isFresh = passedCount === 0 && !ids.some(lid => !!progress[lid])

  const toggleSub = async () => {
    setBusy(true)
    setErr('')
    try {
      if (isSub) await unsubscribeTopic(topic.id)
      else await subscribeTopic(topic.id)
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : String(ex))
    } finally {
      setBusy(false)
    }
  }

  if (radioPool) {
    return <RadioTopicView {...pageProps} topic={topic} pool={radioPool} busy={busy} err={err} toggleSub={toggleSub} />
  }

  const satTotal = TOPICS.filter(tp => tp.category === 'sat').length

  return <div className="dash topicpage">
    <nav className="crumbs" aria-label={es ? 'Ruta' : 'Breadcrumb'}>
      <button type="button" className="link" onClick={() => nav('')}>{t(lang, 'dashboard')}</button>
      <Icon name="chevron-right" size={14} />
      <span>{topic.title[lang]}</span>
    </nav>

    <header className="card topichead">
      <div className="topichead-main">
        <span className="topicicon lg" aria-hidden="true">{topic.icon}</span>
        <div className="topichead-copy">
          <p className="satmeta">
            <span className="stepbadge">{es ? `Paso ${topic.sat.step} de ${satTotal}` : `Step ${topic.sat.step} of ${satTotal}`}</span>
            {trackInfo && <span className="satdomain">{trackInfo.title[lang]} · {topic.sat.domain[lang]}</span>}
            <span className="satweight">{topic.sat.weight[lang]}</span>
          </p>
          <h1>{topic.title[lang]}</h1>
          <p className="muted">{topic.description[lang]}</p>
          {available && <div className="topichead-prog">
            <span className="pbar" aria-hidden="true"><span style={{ width: `${(passedCount / Math.max(1, ids.length)) * 100}%` }} /></span>
            <span className="small muted">{passedCount} {es ? 'de' : 'of'} {ids.length} {es ? 'lecciones aprobadas' : 'lessons passed'} · {topic.units.length} {t(lang, 'units')}</span>
          </div>}
        </div>
        <div className="topichead-act">
          {available ? (isSub ? <>
            <span className="pill subpill"><Icon name="check" size={14} /> {es ? 'En tu panel' : 'On your dashboard'}</span>
            <button type="button" className="btn ghost small" disabled={busy} onClick={toggleSub}>{busy ? '…' : t(lang, 'unsubscribe')}</button>
          </> : (
            <button type="button" className="btn primary" disabled={busy} onClick={toggleSub}>
              <Icon name="plus" size={16} /> {busy ? '…' : (es ? 'Añadir a tu panel' : 'Subscribe to topic')}
            </button>
          )) : <span className="pill soonpill">{t(lang, 'comingSoon')}</span>}
        </div>
      </div>
      {available && !isSub && <p className="small muted topichead-hint">{es
        ? 'Suscríbete para fijar este tema en tu panel y seguir tu avance junto con tus demás temas.'
        : 'Subscribe to pin this topic to your dashboard and track progress alongside your other topics.'}</p>}
      {err && <p className="callout watchout" role="alert"><Icon name="alert" size={16} /> {err}</p>}
    </header>

    {!available ? <section className="card syllabuscard">
      <p className="kicker">{es ? 'Temario oficial del SAT Digital' : 'Official Digital SAT Syllabus Blueprint'}</p>
      <h2>{es ? 'Qué cubrirá este tema en tu ruta hacia el 1600' : 'What this topic covers on your road to 1600'}</h2>
      <p className="muted">{es
        ? 'Las lecciones interactivas de este dominio están en desarrollo. Estas son las habilidades evaluadas por College Board que dominará este módulo:'
        : 'Interactive lessons for this domain are in development. Here are the official College Board skills this topic is designed to master:'}</p>
      <ul className="syllabuslist">
        {topic.sat.skills.map((skill, i) => (
          <li key={i}><Icon name="target" size={16} /> <span>{skill[lang]}</span></li>
        ))}
      </ul>
      <div className="row">
        <a className="btn primary" href="#/catalog"><Icon name="compass" size={16} /> {es ? 'Volver al catálogo SAT' : 'Back to SAT roadmap'}</a>
        <a className="btn" href="#/topic/algebra-1">{es ? 'Empezar con Álgebra I (disponible)' : 'Start with Algebra I (available now)'} <Icon name="arrow-right" size={16} /></a>
      </div>
    </section> : <>
      {next ? <section className="card nextcard" aria-labelledby="next-title">
        <div className="nextmain">
          <p className="kicker">{isFresh ? (es ? 'Empieza aquí' : 'Start here') : row ? (es ? 'Continúa donde lo dejaste' : 'Pick up where you left off') : (es ? 'Siguiente lección' : 'Up next')}</p>
          <h2 id="next-title">{next.lesson.title[lang]}</h2>
          <p className="nextmeta">
            <span>{es ? 'Lección' : 'Lesson'} {next.lesson.id} · {es ? 'Unidad' : 'Unit'} {unitNumber(topic, next.unit)}: {next.unit.title[lang]}</span>
            <span><Icon name="clock" size={15} /> {next.lesson.minutes} min</span>
          </p>
          <p className="nextobj"><MathText text={next.lesson.objective[lang]} /></p>
          {row && best(next.lesson.id) > 0 && <p className="small muted">{es
            ? `Tu mejor nota en el cuestionario: ${best(next.lesson.id)}%. Se aprueba con 80%.`
            : `Your best quiz score so far: ${best(next.lesson.id)}%. 80% passes.`}</p>}
          <button className="btn primary big" onClick={() => nav(`lesson/${next.lesson.id}`)}>
            {row ? (es ? 'Continuar la lección' : 'Continue lesson') : (es ? 'Empezar la lección' : 'Start lesson')} <Icon name="arrow-right" />
          </button>
        </div>
        <ol className="nextsteps" aria-label={es ? 'Pasos de la lección' : 'Lesson steps'}>
          {STEPS.map((s, i) => <li key={s} className={row && i < stepIdx ? 'done' : i === stepIdx ? 'now' : ''} aria-current={i === stepIdx ? 'step' : undefined}>
            <span className="nsdot" aria-hidden="true">{row && i < stepIdx ? <Icon name="check" size={13} /> : i + 1}</span>
            {t(lang, s)}
          </li>)}
        </ol>
      </section> : <section className="card nextcard" aria-labelledby="next-title">
        <div className="nextmain">
          <p className="kicker">{es ? 'Tema completado' : 'Topic complete'}</p>
          <h2 id="next-title">{es ? 'Has aprobado todas las lecciones de este tema' : 'You have passed every lesson in this topic'}</h2>
          <p className="nextobj">{es ? 'Los repasos mantienen fresco lo aprendido. También puedes explorar otro tema en el catálogo o repetir cualquier examen de unidad.' : 'Reviews keep it fresh. You can also explore another topic in the catalog or retake any unit test.'}</p>
          <div className="row">
            <button className="btn primary" onClick={() => nav('catalog')}><Icon name="compass" size={16} /> {t(lang, 'exploreCatalog')}</button>
            <button className="btn" onClick={() => nav('progress')}>{es ? 'Ver tu progreso' : 'See your progress'}</button>
          </div>
        </div>
      </section>}

      {topicFlags.length > 0 && <section className="card flagcard" aria-labelledby="flag-title">
        <h2 id="flag-title"><Icon name="alert" /> {es ? 'Merecen otro vistazo' : 'Worth another look'}</h2>
        <p className="small muted">{es ? 'Tu examen de unidad mostró que estas lecciones necesitan un poco más de práctica.' : 'Your unit test showed these lessons need a little more practice.'}</p>
        <ul className="flaglist">{topicFlags.map(r => {
          const f = findLesson(r.lesson_id)
          return f && <li key={r.lesson_id}>
            <span>{f.lesson.id} {f.lesson.title[lang]}</span>
            <button className="btn small" onClick={() => nav(`lesson/${f.lesson.id}`)}>{t(lang, 'reviewLesson')}</button>
          </li>
        })}</ul>
      </section>}

      <section className="coursepath" aria-labelledby="topic-units">
        <h2 id="topic-units">{es ? 'Unidades y lecciones' : 'Units & lessons'}</h2>
        {topic.units.map(u => {
          const n = unitNumber(topic, u)
          const done = u.lessons.filter(l => best(l.id) >= 80).length
          const current = next?.unit.id === u.id
          const open = toggled[u.id] ?? current
          const lastTest = attempts.find(a => a.ref_type === 'test' && a.ref_id === u.id)
          return <section key={u.id} className={`card unitcard${current ? ' current' : ''}`}>
            <h3>
              <button className="unithead" aria-expanded={open} aria-controls={`unit-${u.id}`} onClick={() => setToggled({ ...toggled, [u.id]: !open })}>
                <span className="unitname">
                  <span className="kicker">{es ? 'Unidad' : 'Unit'} {n}{current && <span className="pill">{es ? 'Actual' : 'Current'}</span>}</span>
                  <span className="unittitle">{u.title[lang]}</span>
                  <span className="unitprog">
                    <span className="pbar" aria-hidden="true"><span style={{ width: `${(done / Math.max(1, u.lessons.length)) * 100}%` }} /></span>
                    <span className="small muted">{done} {es ? 'de' : 'of'} {u.lessons.length} {es ? 'aprobadas' : 'passed'}</span>
                  </span>
                </span>
                <span className="unitchev"><Icon name="chevron-down" size={22} /></span>
              </button>
            </h3>
            <div id={`unit-${u.id}`} className="unitbody" hidden={!open}>
              <p className="muted small">{u.summary[lang]}</p>
              <ol className="lessonlist">
                {u.lessons.map(l => {
                  const level = masteryLevel(l.id, progress, attempts)
                  const isNext = l.id === nextId
                  return <li key={l.id}>
                    <a className={`lessonrow${isNext ? ' next' : ''}`} href={`#/lesson/${l.id}`}>
                      <LevelMark level={level} />
                      <span className="lr-main">
                        <span className="lr-title">{l.id} {l.title[lang]}</span>
                        {isNext && <span className="dtag nexttag"><Icon name="arrow-right" size={13} /> {es ? 'Siguiente recomendada' : 'Recommended next'}</span>}
                        {review.some(r => r.lesson_id === l.id) && <span className="dtag flagtag"><Icon name="alert" size={13} /> {es ? 'Conviene repasar' : 'Review suggested'}</span>}
                      </span>
                      <span className="lr-meta">
                        <span><LevelLabel level={level} lang={lang} />{best(l.id) > 0 && ` · ${best(l.id)}%`}</span>
                        <span className="muted"><Icon name="clock" size={13} /> {l.minutes} min</span>
                      </span>
                    </a>
                  </li>
                })}
                <li>
                  <a className="lessonrow testrow" href={`#/test/${u.id}`}>
                    <span className="lvmark test" aria-hidden="true"><Icon name="clipboard" size={14} /></span>
                    <span className="lr-main">
                      <span className="lr-title">{t(lang, 'unitTest')}</span>
                      <span className="small muted">{es ? `Cubre las ${u.lessons.length} lecciones y te dice qué repasar` : `Covers all ${u.lessons.length} lessons and tells you what to review`}</span>
                    </span>
                    <span className="lr-meta">{!lastTest
                      ? <span className="muted">{es ? 'Sin hacer' : 'Not taken yet'}</span>
                      : lastTest.passed
                        ? <span>{es ? 'Aprobado' : 'Passed'} · {lastTest.score}%</span>
                        : <span>{es ? 'Última nota' : 'Last score'} {lastTest.score}%</span>}</span>
                  </a>
                </li>
              </ol>
            </div>
          </section>
        })}
      </section>
    </>}
  </div>
}
