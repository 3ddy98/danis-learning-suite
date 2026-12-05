import { useEffect, useRef, useState } from 'react'
import { findCategory, loadUnit, type CatalogTopic } from '../data/catalog'
import type { Lang, PageProps, Question, Unit } from '../types'
import { t } from '../i18n'
import { api } from '../api'
import { nav } from '../nav'
import { Review, Ring, TestRunner, TEST_PASS } from '../components/Assessment'
import Icon from '../components/Icon'
import MathText from '../components/MathText'
import { answerText, disp, isCorrect, needed } from '../assessmentLogic'

const COUNT = 12
const tr = (lang: Lang, en: string, es: string) => (lang === 'es' ? es : en)
type Result = {
  score: number; passed: boolean; answers: Record<string, number>; asked: Question[]
  perLesson: { lessonId: string; skill: string; correct: number; total: number; pct: number }[]
}

export default function TestPage(props: PageProps & { id: string }) {
  const { id, lang } = props
  const [state, setState] = useState<{ id: string; found?: { topic: CatalogTopic; unit: Unit }; ready: boolean }>({ id: '', ready: false })
  useEffect(() => {
    let active = true
    loadUnit(id).then(f => { if (active) setState({ id, found: f, ready: true }) })
    return () => { active = false }
  }, [id])
  if (!state.ready || state.id !== id) return <p className="muted">{tr(lang, 'Loading unit test…', 'Cargando examen…')}</p>
  if (!state.found) return <p>{tr(lang, 'Unit not found.', 'Unidad no encontrada.')}</p>
  return <TestView {...props} topic={state.found.topic} unit={state.found.unit} />
}

function TestView({ id, topic, unit, lang, refresh, setTutorCtx }: PageProps & { id: string; topic: CatalogTopic; unit: Unit }) {
  const [phase, setPhase] = useState<'intro' | 'test' | 'result'>('intro')
  const [run, setRun] = useState(0)
  const [result, setResult] = useState<Result | null>(null)
  const headRef = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    // During the test the tutor sees only the lesson goals; after it, the full review so it can explain mistakes.
    const visibleText = result
      ? result.asked.map(q => `${q.prompt[lang]} | ${tr(lang, 'learner answered', 'respondió')}: ${answerText(q, result.answers[q.id], lang)} | ${tr(lang, 'right answer', 'respuesta correcta')}: ${disp(q.choices[q.answer], lang)}`).join('\n')
      : unit.lessons.map(l => `${l.title[lang]}: ${l.objective[lang]}`).join('\n')
    setTutorCtx({ subject: findCategory(topic.category)?.title[lang], topicId: topic.id, unitId: unit.id, step: result ? 'test-review' : 'test', visibleText })
  }, [id, lang, result, topic.category, topic.id, unit.id, unit.lessons, setTutorCtx])
  useEffect(() => { if (phase === 'result') headRef.current?.focus() }, [phase])
  const n = Math.min(COUNT, unit.lessons.reduce((s, l) => s + l.quiz.length, 0))
  const start = () => { setResult(null); setRun(r => r + 1); setPhase('test') }

  if (phase === 'intro') return <section className="card testintro">
    <button type="button" className="link" onClick={() => nav(`topic/${topic.id}`)}><Icon name="arrow-left" size={16} /> {topic.title[lang]}</button>
    <p className="eyebrow">{topic.title[lang]} · {t(lang, 'unitTest')}</p>
    <h1>{unit.title[lang]}</h1>
    <p>{tr(lang, `${n} questions covering all ${unit.lessons.length} lessons in this unit:`, `${n} preguntas que cubren las ${unit.lessons.length} lecciones de esta unidad:`)}</p>
    <ul className="tlessons">{unit.lessons.map(l => <li key={l.id}><MathText text={l.title[lang]} /></li>)}</ul>
    <ul className="expect">
      <li><Icon name="clipboard" /> {tr(lang, 'Multiple choice, mixed from every lesson. You can go back and change an answer before you submit.', 'Preguntas de opción múltiple, mezcladas de todas las lecciones. Puedes volver atrás y cambiar una respuesta antes de entregar.')}</li>
      <li><Icon name="lock" /> {tr(lang, 'No feedback until the end. Then you see every question with the right answer and an explanation.', 'Sin correcciones hasta el final. Después verás cada pregunta con la respuesta correcta y una explicación.')}</li>
      <li><Icon name="target" /> {tr(lang, `Pass mark ${TEST_PASS}% (${needed(n, TEST_PASS)} of ${n}). Any lesson under ${TEST_PASS}% goes into your review plan.`, `Para aprobar: ${TEST_PASS}% (${needed(n, TEST_PASS)} de ${n}). Toda lección por debajo del ${TEST_PASS}% entra en tu plan de repaso.`)}</li>
      <li><Icon name="clock" /> {tr(lang, 'No time limit.', 'Sin límite de tiempo.')}</li>
    </ul>
    <button type="button" className="btn primary big" onClick={start}>{t(lang, 'startTest')} <Icon name="arrow-right" /></button>
  </section>

  if (phase === 'test' || !result) return <div className="testwrap"><TestRunner key={run} unit={unit} lang={lang} onDone={async (score, passed, perLesson, answers, asked = []) => {
    setResult({ score, passed, perLesson, answers, asked }); setPhase('result'); scrollTo(0, 0)
    try { await api.attempt({ refType: 'test', refId: unit.id, score, passed, perLesson }) } catch { /* offline */ }
    refresh()
  }} /></div>

  const { score, passed, perLesson, answers, asked } = result
  const right = asked.filter(q => isCorrect(q, answers[q.id])).length
  const lessonTitle = (lessonId: string) => unit.lessons.find(l => l.id === lessonId)?.title[lang] ?? ''
  const weak = perLesson.filter(p => p.pct < TEST_PASS)
  const ofRight = (c: number, total: number) => tr(lang, `${c} of ${total} right`, `${c} de ${total} correctas`)
  return <div className="tresult">
    <section className="card" aria-labelledby="tresult-head">
      <div className="rhead">
        <Ring pct={score} passed={passed} />
        <div>
          <p className="eyebrow">{t(lang, 'unitTest')} · {unit.title[lang]}</p>
          <h1 id="tresult-head" ref={headRef} tabIndex={-1}>{passed ? tr(lang, 'Test passed', 'Examen aprobado') : tr(lang, 'Not yet', 'Todavía no')}</h1>
          <p className="rsum">{tr(lang, `${right} of ${asked.length} right (${score}%). The pass mark is ${TEST_PASS}%: ${needed(asked.length, TEST_PASS)} of ${asked.length}.`, `${right} de ${asked.length} correctas (${score}%). Para aprobar hace falta ${TEST_PASS}%: ${needed(asked.length, TEST_PASS)} de ${asked.length}.`)}</p>
          <p className="muted">{passed
            ? weak.length ? tr(lang, 'You have this unit. The review plan below lists the lessons still worth a short revisit.', 'Dominas esta unidad. El plan de repaso de abajo indica las lecciones que aún conviene repasar.') : tr(lang, 'You have this unit, with every lesson at or above the pass mark.', 'Dominas esta unidad, con todas las lecciones en la nota de aprobado o por encima.')
            : tr(lang, 'Not a pass this time. Work through the review plan below, then retake the test with fresh questions.', 'Esta vez no ha sido un aprobado. Sigue el plan de repaso de abajo y vuelve a hacer el examen con preguntas nuevas.')}</p>
        </div>
      </div>
      <div className="ractions">
        <button type="button" className="btn" onClick={start}><Icon name="refresh" size={16} /> {tr(lang, 'Retake test', 'Repetir examen')}</button>
        <button type="button" className="btn" onClick={() => nav('progress')}><Icon name="chart" size={16} /> {t(lang, 'progress')}</button>
        <span className="pageactions"><button type="button" className="btn primary" onClick={() => nav(`topic/${topic.id}`)}>{tr(lang, 'Back to topic', 'Volver al tema')} <Icon name="arrow-right" size={16} /></button></span>
      </div>
    </section>

    <section className="card">
      <h2>{t(lang, 'yourReviewPlan')}</h2>
      {weak.length === 0
        ? <p className="rnote"><Icon name="check" size={16} /> {tr(lang, 'No lessons need review from this test.', 'Ninguna lección necesita repaso según este examen.')}</p>
        : <ul className="plan">{weak.map(p => <li key={p.lessonId}>
          <div><strong><MathText text={lessonTitle(p.lessonId)} /></strong><span className="muted small">{ofRight(p.correct, p.total)}</span></div>
          <button type="button" className="btn small" onClick={() => nav(`lesson/${p.lessonId}`)}>{t(lang, 'reviewLesson')} <Icon name="arrow-right" size={16} /></button>
        </li>)}</ul>}
    </section>

    <section className="card">
      <h2>{tr(lang, 'Results by lesson', 'Resultados por lección')}</h2>
      <ul className="lbars">{perLesson.map(p => <li key={p.lessonId}>
        <span className="lname"><MathText text={lessonTitle(p.lessonId)} /></span>
        <span className="lbar" aria-hidden="true"><span className={p.pct < TEST_PASS ? 'low' : ''} style={{ width: `${p.pct}%` }} /></span>
        <span className={`lstate ${p.pct < TEST_PASS ? 'low' : ''}`}>
          <Icon name={p.pct < TEST_PASS ? 'alert' : 'check'} size={16} /> {ofRight(p.correct, p.total)} · {p.pct < TEST_PASS ? tr(lang, 'Review', 'Repasar') : tr(lang, 'On track', 'En buen camino')}
        </span>
      </li>)}</ul>
    </section>

    <section className="card">
      <h2>{tr(lang, 'Question by question', 'Pregunta por pregunta')}</h2>
      <Review answers={answers} lang={lang} entries={asked.map(q => ({ q, label: unit.lessons.find(l => l.quiz.includes(q))?.title[lang] }))} />
    </section>
  </div>
}
