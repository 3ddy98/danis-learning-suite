import { useEffect, useRef, useState } from 'react'
import type { Lesson, PageProps, Question } from '../types'
import { t } from '../i18n'
import { api } from '../api'
import { findCatalogLesson, findCategory, loadLessonsByIds, type LessonMeta } from '../data/catalog'
import { isReviewableItem } from '../modules/registry'
import { QUIZ_PASS, QuizRunner, Review } from '../components/Assessment'
import Icon from '../components/Icon'
import MathText from '../components/MathText'
import { answerText, disp, isCorrect, perLesson, sampleTest, type Answer } from '../assessmentLogic'
import { dayKey, daysBetween, reviewSchedule } from '../learning'
import '../styles/review.css'

// About six questions, at least two per lesson, so a session covers at most three lessons.
const SIZE = 6

type Kind = 'daily' | 'extra' // also the attempt's ref_id; learning.ts ignores 'extra' for the schedule
type Session = { kind: Kind; lessons: Lesson[]; questions: Question[]; more: number }
type Done = { answers: Record<string, Answer>; results: ReturnType<typeof perLesson>; score: number; at: string }

const lessonMetaOf = (id: string) => findCatalogLesson(id)?.lesson
const questionCount = (lessons: LessonMeta[]) => Math.min(SIZE, lessons.length * 5)

export default function ReviewPage({ lang, progress, attempts, loaded, refresh, setTutorCtx }: PageProps) {
  const es = lang === 'es'
  const tr = (en: string, sp: string) => (es ? sp : en)
  const [today] = useState(() => new Date())
  const [session, setSession] = useState<Session | null>(null)
  const [starting, setStarting] = useState(false)
  const [current, setCurrent] = useState<{ q: Question; answer?: string } | null>(null)
  const [done, setDone] = useState<Done | null>(null)
  const [saveFailed, setSaveFailed] = useState(false)
  const headRef = useRef<HTMLHeadingElement>(null)

  const now = dayKey(today)
  const schedule = reviewSchedule(progress, attempts, isReviewableItem)
  const due = schedule.filter(s => s.due <= now).flatMap(s => lessonMetaOf(s.lessonId) ?? [])
  const passed = Object.keys(progress).filter(id => progress[id].quiz_best >= QUIZ_PASS && isReviewableItem(id))
  const lessonFor = (q: Question) => session?.lessons.find(l => l.quiz.includes(q))
  const kindName = (k: Kind) => (k === 'extra' ? tr('Extra practice', 'Práctica extra') : tr('Daily review', 'Repaso diario'))

  useEffect(() => {
    const found = session && current && !done ? findCatalogLesson(lessonFor(current.q)?.id ?? '') : undefined
    if (session && done) setTutorCtx({
      step: 'review-result',
      visibleText: session.questions.map(q => `${q.prompt[lang]} | ${tr('learner answered', 'respondió')}: ${answerText(q, done.answers[q.id], lang) || '—'} | ${tr('right answer', 'respuesta correcta')}: ${disp(q.choices[q.answer], lang)}`).join('\n'),
    })
    else if (session && current && found) setTutorCtx({
      subject: findCategory(found.topic.category)?.title[lang],
      topicId: found.topic.id, unitId: found.unit.id, lessonId: found.lesson.id, lessonTitle: found.lesson.title[lang], objective: found.lesson.objective[lang],
      step: 'review', currentQuestion: current.q.prompt[lang], lastAnswer: current.answer,
      visibleText: `${kindName(session.kind)}: ${tr('mixed questions from', 'preguntas mezcladas de')} ${session.lessons.map(l => l.title[lang]).join(', ')}. ${tr('This question comes from the lesson', 'Esta pregunta es de la lección')} ${found.lesson.id} "${found.lesson.title[lang]}".`,
    })
    else setTutorCtx({ step: 'review', visibleText: `${tr('Daily review. Lessons due today', 'Repaso diario. Lecciones pendientes hoy')}: ${due.map(l => l.title[lang]).join(', ') || tr('none', 'ninguna')}` })
  }, [session, current, done, lang, due.length]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (done) { scrollTo(0, 0); headRef.current?.focus({ preventScroll: true }) }
  }, [done])

  if (!loaded) return <p className="muted">{tr('Loading…', 'Cargando…')}</p>

  const start = async (kind: Kind, lessons: LessonMeta[]) => {
    const pickedMeta = lessons.slice(0, SIZE / 2) // most overdue first; the rest wait for the next session
    setStarting(true)
    try {
      const fullMap = await loadLessonsByIds(pickedMeta.map(l => l.id))
      const picked = pickedMeta.flatMap(m => { const hit = fullMap.get(m.id); return hit ? [hit.lesson] : [] })
      if (!picked.length) return
      setSession({ kind, lessons: picked, questions: sampleTest(picked, SIZE), more: kind === 'daily' ? lessons.length - pickedMeta.length : 0 })
      setCurrent(null); setDone(null); setSaveFailed(false); scrollTo(0, 0)
    } finally {
      setStarting(false)
    }
  }
  const finish = async (score: number, _passed: boolean, answers: Record<string, Answer>) => {
    if (!session) return
    const results = perLesson(session.lessons, session.questions, answers)
    setDone({ answers, results, score, at: new Date().toISOString().slice(0, 19).replace('T', ' ') })
    try {
      await api.attempt({ refType: 'review', refId: session.kind, score, passed: results.every(p => p.pct >= QUIZ_PASS), perLesson: results })
    } catch { setSaveFailed(true) }
    refresh()
  }

  const when = (day: string) => {
    const n = daysBetween(now, day)
    return n <= 0 ? tr('today', 'hoy') : n === 1 ? tr('tomorrow', 'mañana') : tr(`in ${n} days`, `dentro de ${n} días`)
  }
  const dateOf = (day: string) => new Intl.DateTimeFormat(lang, { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(`${day}T12:00`))
  const minutes = (n: number) => tr(`about ${Math.round(n * 0.75)} minutes`, `unos ${Math.round(n * 0.75)} minutos`)
  const ofRight = (c: number, n: number) => tr(`${c} of ${n} right`, `${c} de ${n} correctas`)
  const toDashboard = <a className="btn primary" href="#/">{tr('Back to dashboard', 'Volver al panel')} <Icon name="arrow-right" size={16} /></a>

  if (session && done) {
    // This session as the schedule will see it once saved, so the dates shown are the ones the dashboard will use.
    const mine = { ref_type: 'review', ref_id: session.kind, score: done.score, passed: 0, created_at: done.at, answers_json: JSON.stringify(done.results) }
    const after = reviewSchedule(progress, saveFailed ? attempts : [mine, ...attempts], isReviewableItem)
    const right = done.results.reduce((s, p) => s + p.correct, 0)
    const missed = session.questions.filter(q => !isCorrect(q, done.answers[q.id]))
    return <div className="rv">
      <section className="card" aria-labelledby="rv-done">
        <p className="eyebrow">{kindName(session.kind)}</p>
        <h1 id="rv-done" ref={headRef} tabIndex={-1}>{session.kind === 'extra' ? tr('Practice done', 'Práctica terminada') : tr('Review done', 'Repaso terminado')}</h1>
        <p className="rsum">{ofRight(right, session.questions.length)}.</p>
        <p className="muted">{session.kind === 'extra'
          ? tr('Extra practice keeps things fresh. It does not move your review dates.', 'La práctica extra mantiene fresco lo aprendido. No cambia tus fechas de repaso.')
          : tr('Lessons that held now wait longer before they come back. Any that slipped stay on your review list.', 'Las lecciones que siguen firmes tardarán más en volver. Las que se te escaparon siguen en tu lista de repaso.')}</p>
        <ul className="rv-results">{done.results.map(p => {
          const l = lessonMetaOf(p.lessonId), held = p.pct >= QUIZ_PASS, next = after.find(s => s.lessonId === p.lessonId)?.due
          return l && <li key={p.lessonId} className={held ? 'held' : 'slipped'}>
            <span className="rv-mark" aria-hidden="true"><Icon name={held ? 'check' : 'refresh'} size={16} /></span>
            <span className="rv-what">
              <strong><span className="rv-id">{l.id}</span> <MathText text={l.title[lang]} /></strong>
              <span>{held ? tr('Still solid', 'Sigue firme') : tr('Worth another look', 'Merece otro vistazo')} · {ofRight(p.correct, p.total)}</span>
              {held && next && <span className="muted small">{tr(`Next review ${when(next)}`, `Próximo repaso ${when(next)}`)}</span>}
              {!held && session.kind === 'daily' && <span className="muted small">{tr('It stays on your review list.', 'Sigue en tu lista de repaso.')}</span>}
            </span>
            {!held && <a className="btn small" href={`#/lesson/${l.id}`}>{tr('Revisit the lesson', 'Volver a la lección')} <Icon name="arrow-right" size={16} /></a>}
          </li>
        })}</ul>
        {session.more > 0 && <p className="rnote"><Icon name="calendar" size={16} /> {session.more === 1
          ? tr('1 more lesson is due. It will be in your next session, whenever you are ready.', 'Queda 1 lección más pendiente. Entrará en tu próxima sesión, cuando quieras.')
          : tr(`${session.more} more lessons are due. They will be in your next session, whenever you are ready.`, `Quedan ${session.more} lecciones más pendientes. Entrarán en tu próxima sesión, cuando quieras.`)}</p>}
        {saveFailed && <p className="rv-warn" role="alert"><Icon name="alert" size={16} /> {tr('This session could not be saved, so your review dates have not changed. Check your connection and try again later.', 'No se pudo guardar esta sesión, así que tus fechas de repaso no han cambiado. Revisa tu conexión y vuelve a intentarlo más tarde.')}</p>}
        <div className="ractions">
          <a className="btn" href="#/progress"><Icon name="chart" size={16} /> {t(lang, 'progress')}</a>
          <span className="pageactions">{toDashboard}</span>
        </div>
      </section>
      {missed.length > 0 && <section className="card">
        <h2>{tr('Questions you missed', 'Preguntas que fallaste')}</h2>
        <Review entries={missed.map(q => ({ q, label: lessonFor(q)?.title[lang] }))} answers={done.answers} lang={lang} />
      </section>}
    </div>
  }

  if (session) return <div className="rv">
    <header className="rv-head">
      <h1>{kindName(session.kind)}</h1>
      <p className="muted">{session.lessons.map(l => l.title[lang]).join(' · ')}</p>
    </header>
    <QuizRunner questions={session.questions} lang={lang} onDone={finish}
      onQuestion={q => setCurrent({ q })} onAnswer={(q, _choice, text) => setCurrent({ q, answer: text })} />
  </div>

  if (due.length) {
    const picked = due.slice(0, SIZE / 2), n = questionCount(picked), more = due.length - picked.length
    return <div className="rv"><section className="card" aria-labelledby="rv-title">
      <p className="eyebrow">{tr('Daily review', 'Repaso diario')}</p>
      <h1 id="rv-title">{due.length === 1 ? tr('1 lesson is ready for review', 'Tienes 1 lección lista para repasar') : tr(`${due.length} lessons are ready for review`, `Tienes ${due.length} lecciones listas para repasar`)}</h1>
      <p className="rv-lede">{picked.length === 1
        ? tr(`${n} questions from this lesson, ${minutes(n)}:`, `${n} preguntas de esta lección, ${minutes(n)}:`)
        : tr(`${n} questions mixed from these ${picked.length} lessons, ${minutes(n)}:`, `${n} preguntas mezcladas de estas ${picked.length} lecciones, ${minutes(n)}:`)}</p>
      <ul className="rv-lessons">{picked.map(l => <li key={l.id}><span className="rv-id">{l.id}</span> <MathText text={l.title[lang]} /></li>)}</ul>
      {more > 0 && <p className="muted small">{more === 1
        ? tr('1 more lesson is due. It will be in your next session.', 'Queda 1 lección más pendiente. Entrará en tu próxima sesión.')
        : tr(`${more} more lessons are due. They will be in your next session.`, `Quedan ${more} lecciones más pendientes. Entrarán en tu próxima sesión.`)}</p>}
      <ul className="expect">
        <li><Icon name="bulb" /> {tr('Answer from memory. Recalling something you learned days ago is what makes it stick.', 'Responde de memoria. Recordar algo que aprendiste hace días es lo que hace que se quede.')}</li>
        <li><Icon name="check" /> {tr('Each answer is checked straight away, with an explanation, and the tutor is on hand.', 'Cada respuesta se corrige al momento, con una explicación, y el tutor está a mano.')}</li>
        <li><Icon name="calendar" /> {tr('No pass mark. Lessons you remember come back after a longer break; any that slip stay on your list.', 'No hay nota mínima. Las lecciones que recuerdes volverán tras un descanso más largo; las que se te escapen seguirán en tu lista.')}</li>
      </ul>
      <button type="button" className="btn primary big" disabled={starting} onClick={() => start('daily', due)}>{starting ? tr('Loading…', 'Cargando…') : tr('Start review', 'Empezar el repaso')} <Icon name="arrow-right" /></button>
    </section></div>
  }

  if (passed.length) {
    const next = schedule[0]?.due
    // Soonest due first; a passed lesson whose results aged out of the history still counts.
    const pool = [...new Set([...schedule.map(s => s.lessonId), ...passed])].flatMap(id => lessonMetaOf(id) ?? [])
    const n = questionCount(pool.slice(0, SIZE / 2))
    return <div className="rv">
      <section className="card" aria-labelledby="rv-title">
        <p className="eyebrow">{tr('Daily review', 'Repaso diario')}</p>
        <h1 id="rv-title">{tr('Nothing to review today', 'Hoy no tienes nada que repasar')}</h1>
        {next && <p className="rv-lede">{tr(`Your next review is due ${when(next)} (${dateOf(next)}).`, `Tu próximo repaso toca ${when(next)} (${dateOf(next)}).`)}</p>}
        <p>{tr('Spacing reviews out is what makes them work, so there is nothing more you need to do here today.', 'Espaciar los repasos es lo que los hace funcionar, así que hoy no tienes que hacer nada más aquí.')}</p>
        <div className="ractions"><span className="pageactions">{toDashboard}</span></div>
      </section>
      <section className="card rv-extra" aria-labelledby="rv-extra-title">
        <h2 id="rv-extra-title">{tr('Want to practice anyway?', '¿Quieres practicar de todos modos?')}</h2>
        <p>{tr(`A short extra session from lessons you have passed: ${n} questions, ${minutes(n)}. It keeps things fresh but does not move your review dates, which depend on time passing.`,
          `Una sesión extra corta con lecciones que ya aprobaste: ${n} preguntas, ${minutes(n)}. Mantiene fresco lo aprendido, pero no cambia tus fechas de repaso, que dependen del tiempo que pasa.`)}</p>
        <button type="button" className="btn" disabled={starting} onClick={() => start('extra', pool)}><Icon name="target" size={16} /> {starting ? tr('Loading…', 'Cargando…') : tr('Practice anyway', 'Practicar igualmente')}</button>
      </section>
    </div>
  }

  return <div className="rv"><section className="card" aria-labelledby="rv-title">
    <p className="eyebrow">{tr('Daily review', 'Repaso diario')}</p>
    <h1 id="rv-title">{tr('Reviews start after your first lesson', 'Los repasos empiezan tras tu primera lección')}</h1>
    <p className="rv-lede">{tr('Once you pass a lesson’s quiz, it comes back here a couple of days later as a few quick questions, then again after longer and longer breaks. That is how it stays with you.',
      'Cuando apruebes el cuestionario de una lección, volverá aquí un par de días después en forma de unas pocas preguntas rápidas, y luego otra vez tras descansos cada vez más largos. Así es como se te queda.')}</p>
    <p className="muted">{tr('Nothing to review yet. Carry on with your next lesson from the dashboard.', 'Aún no hay nada que repasar. Sigue con tu próxima lección desde el panel.')}</p>
    <div className="ractions"><span className="pageactions">{toDashboard}</span></div>
  </section></div>
}
