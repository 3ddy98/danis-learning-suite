import { useState } from 'react'
import { TOPICS, findLesson } from '../data/topics'
import type { PageProps } from '../types'
import { t } from '../i18n'
import { nav } from '../nav'
import Icon from '../components/Icon'
import MathText from '../components/MathText'
import Mascot from '../components/Mascot'
import { LevelLabel, LevelMark, WeekStrip } from '../components/dashboard/Mastery'
import { dueReviews, masteryLevel, nextLesson, streak } from '../learning'

const STEPS = ['teach', 'examples', 'interact', 'quiz']

export default function Dashboard({ lang, user, progress, review, attempts, loaded }: PageProps) {
  const es = lang === 'es'
  const [today] = useState(() => new Date())
  const topics = TOPICS.filter(tp => tp.status === 'available')
  const units = topics.flatMap(tp => tp.units)
  const ids = units.flatMap(u => u.lessons.map(l => l.id))
  const best = (id: string) => progress[id]?.quiz_best ?? 0
  const passedCount = ids.filter(id => best(id) >= 80).length
  const nextId = nextLesson(ids, progress)
  const next = nextId ? findLesson(nextId) : undefined
  const isNew = attempts.length === 0 && Object.keys(progress).length === 0
  const due = dueReviews(progress, attempts, today)
  const days = streak(attempts, today)
  const firstName = user.name.split(' ')[0]
  // Units open/closed by the learner; untouched units follow "current unit open, the rest closed".
  const [toggled, setToggled] = useState<Record<string, boolean>>({})

  const row = next && progress[next.lesson.id]
  const stepIdx = row ? Math.max(0, STEPS.indexOf(row.step)) : 0

  // Until progress arrives a returning learner would look brand new and be told to start over.
  if (!loaded) return <p className="muted">{es ? 'Cargando…' : 'Loading…'}</p>

  return <div className="dash">
    <header className={`dashhead${isNew ? ' dashhello' : ''}`}>
      {isNew && <Mascot pose="read" size={104} />}
      <div>
        <h1>{isNew ? (es ? `Te damos la bienvenida, ${firstName}` : `Welcome, ${firstName}`) : `${t(lang, 'welcome')}, ${firstName}`}</h1>
        {isNew && <p className="dashlede">{es
          ? 'Este curso construye el álgebra a partir de cuentas que ya haces cada día, una lección corta tras otra. Cada lección tiene cuatro pasos y termina con un breve cuestionario.'
          : 'This course builds algebra from arithmetic you already do every day, one short lesson at a time. Each lesson has four steps and ends with a short quiz.'}</p>}
      </div>
    </header>

    {next ? <section className="card nextcard" aria-labelledby="next-title">
      <div className="nextmain">
        <p className="kicker">{isNew ? (es ? 'Empieza aquí' : 'Start here') : row ? (es ? 'Continúa donde lo dejaste' : 'Pick up where you left off') : (es ? 'Siguiente lección' : 'Up next')}</p>
        <h2 id="next-title">{next.lesson.title[lang]}</h2>
        <p className="nextmeta">
          <span>{es ? 'Lección' : 'Lesson'} {next.lesson.id} · {es ? 'Unidad' : 'Unit'} {units.indexOf(next.unit) + 1}: {next.unit.title[lang]}</span>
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
        <p className="kicker">{es ? 'Curso completado' : 'Course complete'}</p>
        <h2 id="next-title">{es ? 'Has aprobado todas las lecciones' : 'You have passed every lesson'}</h2>
        <p className="nextobj">{es ? 'Los repasos mantienen fresco lo aprendido. También puedes repetir cualquier examen de unidad.' : 'Reviews keep it fresh. You can also retake any unit test.'}</p>
        <button className="btn primary big" onClick={() => nav('progress')}>{es ? 'Ver tu progreso' : 'See your progress'} <Icon name="arrow-right" /></button>
      </div>
    </section>}

    {!isNew && <div className="stats">
      <div className="card statcard">
        <span className="statlabel"><Icon name="check" size={16} /> {es ? 'Lecciones aprobadas' : 'Lessons passed'}</span>
        <span className="statvalue">{passedCount} <small>{es ? 'de' : 'of'} {ids.length}</small></span>
        <span className="pbar" aria-hidden="true"><span style={{ width: `${passedCount / ids.length * 100}%` }} /></span>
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
    </div>}

    {review.length > 0 && <section className="card flagcard" aria-labelledby="flag-title">
      <h2 id="flag-title"><Icon name="alert" /> {es ? 'Merecen otro vistazo' : 'Worth another look'}</h2>
      <p className="small muted">{es ? 'Tu examen de unidad mostró que estas lecciones necesitan un poco más de práctica.' : 'Your unit test showed these lessons need a little more practice.'}</p>
      <ul className="flaglist">{review.map(r => {
        const f = findLesson(r.lesson_id)
        return f && <li key={r.lesson_id}>
          <span>{f.lesson.id} {f.lesson.title[lang]}</span>
          <button className="btn small" onClick={() => nav(`lesson/${f.lesson.id}`)}>{t(lang, 'reviewLesson')}</button>
        </li>
      })}</ul>
    </section>}

    {topics.map(tp => <section key={tp.id} className="coursepath" aria-labelledby={`path-${tp.id}`}>
      <h2 id={`path-${tp.id}`}>{es ? 'Tu curso' : 'Your course'}: {tp.title[lang]}</h2>
      <p className="muted small">{tp.description[lang]}</p>
      {tp.units.map(u => {
        const n = units.indexOf(u) + 1
        const done = u.lessons.filter(l => best(l.id) >= 80).length
        const current = next?.unit.id === u.id
        const open = toggled[u.id] ?? current
        const lastTest = attempts.find(a => a.ref_type === 'test' && a.ref_id === u.id) // attempts arrive newest first
        return <section key={u.id} className={`card unitcard${current ? ' current' : ''}`}>
          <h3>
            <button className="unithead" aria-expanded={open} aria-controls={`unit-${u.id}`} onClick={() => setToggled({ ...toggled, [u.id]: !open })}>
              <span className="unitname">
                <span className="kicker">{es ? 'Unidad' : 'Unit'} {n}{current && <span className="pill">{es ? 'Actual' : 'Current'}</span>}</span>
                <span className="unittitle">{u.title[lang]}</span>
                <span className="unitprog">
                  <span className="pbar" aria-hidden="true"><span style={{ width: `${done / u.lessons.length * 100}%` }} /></span>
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
    </section>)}

    <section className="comingsoon">
      <h2>{es ? 'Más adelante' : 'Coming later'}</h2>
      <p>{TOPICS.filter(tp => tp.status !== 'available').map(tp => tp.title[lang]).join(' · ')}</p>
    </section>
  </div>
}
