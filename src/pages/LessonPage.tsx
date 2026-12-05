import { useEffect, useState } from 'react'
import { catalogLessonList, findCategory, loadLesson, type CatalogTopic } from '../data/catalog'
import type { Lang, Lesson, PageProps, Unit } from '../types'
import { t } from '../i18n'
import { api } from '../api'
import { nav } from '../nav'
import Interactive from '../components/Interactive'
import { QuizRunner } from '../components/Assessment'
import MathText from '../components/MathText'
import Icon from '../components/Icon'
import LessonHistory from '../components/LessonHistory'
import { HISTORY } from '../data/sat/history'
import LearnVisual from '../components/LearnVisual'
import ExamplePlayer from '../components/ExamplePlayer'
import { STEPS, nextAfter, resumeStep, type Step } from '../components/lesson/logic'

/** The worked examples as the tutor reads them: each move in words with the line it gives. */
function exampleText(lesson: Lesson, lang: Lang) {
  return (lesson.examples ?? []).map(ex => [ex.title[lang], ex.start, ...ex.steps.map(s => `${s.do[lang]}: ${s.math}`),
    ...(ex.check ? [`${lang === 'es' ? 'Comprobación' : 'Check'}: ${ex.check.math}`] : []), ex.answer[lang]].join('\n')).join('\n\n')
}

function Stepper({ step, lang, done, locked, go }: { step: Step; lang: Lang; done: (s: Step) => boolean; locked: (s: Step) => boolean; go: (s: Step) => void }) {
  const es = lang === 'es'
  return <nav className="stepbar" aria-label={es ? 'Pasos de la lección' : 'Lesson steps'}>
    <ol className="stepper">
      {STEPS.map((s, n) => {
        const state = s === step ? 'current' : locked(s) ? 'locked' : done(s) ? 'done' : 'todo'
        return <li key={s} className={state}>
          <button type="button" className={`stepbtn ${state}`} disabled={state === 'locked'} aria-current={s === step ? 'step' : undefined} onClick={() => go(s)}>
            <span className="stepnum" aria-hidden="true">{state === 'done' ? <Icon name="check" size={15} /> : state === 'locked' ? <Icon name="lock" size={14} /> : n + 1}</span>
            <span className="steplbl">{t(lang, s)}</span>
            {state === 'done' && <span className="sr-only">{es ? ' (completado)' : ' (done)'}</span>}
            {state === 'locked' && <span className="sr-only">{es ? ' (bloqueado)' : ' (locked)'}</span>}
          </button>
        </li>
      })}
    </ol>
  </nav>
}

export default function LessonPage(props: PageProps & { id: string }) {
  const { id, lang } = props
  const es = lang === 'es'
  const [state, setState] = useState<{ id: string; found?: { topic: CatalogTopic; unit: Unit; lesson: Lesson }; ready: boolean }>({ id: '', ready: false })
  useEffect(() => {
    let active = true
    loadLesson(id).then(f => { if (active) setState({ id, found: f, ready: true }) })
    return () => { active = false }
  }, [id])
  if (!state.ready || state.id !== id) return <p className="muted">{es ? 'Cargando lección…' : 'Loading lesson…'}</p>
  if (!state.found) return <p>{es ? 'No se encontró la lección.' : 'Lesson not found.'}</p>
  return <LessonView {...props} topic={state.found.topic} unit={state.found.unit} lesson={state.found.lesson} />
}

function LessonView({ id, topic, unit, lesson, lang, progress, prefs, refresh, setTutorCtx }: PageProps & { id: string; topic: CatalogTopic; unit: Unit; lesson: Lesson }) {
  const es = lang === 'es'
  const row = progress[id]
  // null until the learner moves: follow the saved step, which can arrive after mount (page reload).
  const [chosen, setChosen] = useState<Step | null>(null)
  const [furthest, setFurthest] = useState(0)
  const [doneNow, setDoneNow] = useState(false)
  const [refChoice, setRefChoice] = useState<boolean | null>(null) // null: open on Learn only
  const [quizPassed, setQuizPassed] = useState<boolean | null>(null)
  const [curQ, setCurQ] = useState('')
  const [lastAns, setLastAns] = useState('')
  const [istate, setIstate] = useState<unknown>(null)
  const interactiveDone = doneNow || !!row?.interactive_done
  const step = chosen ?? resumeStep(row, interactiveDone)

  useEffect(() => {
    const visibleText = [
      ...lesson.teach.map(x => x[lang]),
      ...(lesson.keyPoints ?? []).map(k => `${k.label[lang]}: ${k.text[lang]}`),
      ...(lesson.watchOut ? [lesson.watchOut[lang]] : []),
      lesson.callout[lang],
      exampleText(lesson, lang),
    ].join('\n')
    setTutorCtx({
      subject: findCategory(topic.category)?.title[lang],
      topicId: topic.id,
      unitId: unit.id,
      lessonId: lesson.id,
      lessonTitle: lesson.title[lang],
      step,
      objective: lesson.objective[lang],
      visibleText,
      currentQuestion: curQ,
      lastAnswer: lastAns,
      interactiveState: istate,
    })
  }, [lesson, topic.category, topic.id, unit.id, step, lang, curQ, lastAns, istate, setTutorCtx])

  const complete = row?.status === 'complete'
  const status = complete ? 'complete' : 'in-progress' // revisiting a finished lesson never demotes it

  const save = async (patch: object) => {
    try { await api.saveProgress({ lessonId: lesson.id, topicId: topic.id, unitId: unit.id, step, status, ...patch }) } catch { /* offline */ }
    refresh()
  }
  const go = (s: Step) => {
    if (s === step) return
    setChosen(s)
    setFurthest(f => Math.max(f, STEPS.indexOf(s)))
    save({ step: s })
    window.scrollTo({ top: 0 })
  }

  // Learn and Examples count as done once the learner got past them, in this visit or a saved one.
  const reached = Math.max(furthest, STEPS.indexOf(step), STEPS.indexOf((row?.step ?? 'teach') as Step), interactiveDone ? 2 : 0, complete ? 3 : 0)
  const done = (s: Step) => s === 'quiz' ? complete || !!quizPassed : s === 'interact' ? interactiveDone : STEPS.indexOf(s) < reached
  const locked = (s: Step) => s === 'quiz' && !interactiveDone
  const refOpen = refChoice ?? (prefs.historyDrawer === 'expanded' ? true : prefs.historyDrawer === 'collapsed' ? false : step === 'teach')
  const k = STEPS.indexOf(step)
  const back = STEPS[k - 1] as Step | undefined
  const next = STEPS[k + 1] as Step | undefined

  const after = nextAfter([...catalogLessonList()], lesson.id)
  const resultActions = quizPassed === false
    ? <button type="button" className="btn primary" onClick={() => go('teach')}><Icon name="book" /> {es ? 'Repasar: Aprender' : 'Review: Learn'}</button>
    : after.kind === 'lesson'
      ? <button type="button" className="btn primary" onClick={() => nav('lesson/' + after.id)}>{es ? 'Siguiente lección' : 'Next lesson'} <Icon name="arrow-right" /></button>
      : after.kind === 'test'
        ? <button type="button" className="btn primary" onClick={() => nav('test/' + after.unitId)}>{t(lang, 'takeTest')} <Icon name="arrow-right" /></button>
        : <button type="button" className="btn primary" onClick={() => nav('topic/' + topic.id)}>{topic.title[lang]}</button>

  const hasHistory = !!HISTORY[lesson.id]
  const historyTitle = topic.id.startsWith('algebra')
    ? (es ? 'Historia del álgebra' : 'Algebra in history')
    : topic.meta.track === 'math'
      ? (es ? 'Historia de las matemáticas' : 'Math in history')
      : topic.meta.track === 'rw'
        ? (es ? 'Historia del lenguaje y la retórica' : 'Language & rhetoric in history')
        : (es ? 'Contexto e historia' : 'History & context')

  return <div className="lesson">
    <header className="lessonhead">
      <nav className="crumbs" aria-label={es ? 'Ruta' : 'Breadcrumb'}>
        <button type="button" className="link" onClick={() => nav('')}>{t(lang, 'dashboard')}</button>
        <Icon name="chevron-right" size={14} />
        <button type="button" className="link" onClick={() => nav(`topic/${topic.id}`)}>{topic.title[lang]}</button>
        <Icon name="chevron-right" size={14} />
        <span>{unit.title[lang]}</span>
      </nav>
      <h1><span className="lessonnum">{lesson.id}</span> <MathText text={lesson.title[lang]} /></h1>
      <p className="lessonmeta">
        <span><Icon name="target" size={16} /> <span className="sr-only">{t(lang, 'objective')}: </span><MathText text={lesson.objective[lang]} /></span>
        <span className="lessonmin"><Icon name="clock" size={16} /> {lesson.minutes} {t(lang, 'minutes')}</span>
      </p>
    </header>

    <Stepper step={step} lang={lang} done={done} locked={locked} go={go} />

    <div className="lessonwrap">
      <div className={`lessonbody${hasHistory ? '' : ' no-ref'}`}>
        {hasHistory && <aside className={`refdrawer ${refOpen ? 'open' : ''}`} aria-label={historyTitle}>
          <button type="button" className="refhead" aria-expanded={refOpen} aria-controls="lesson-ref" onClick={() => setRefChoice(!refOpen)}>
            <Icon name="book" />
            <span>{historyTitle}</span>
            <span className="refchev"><Icon name="chevron-down" /></span>
          </button>
          {refOpen && <div id="lesson-ref" className="refbody"><LessonHistory lessonId={lesson.id} lang={lang} /></div>}
        </aside>}

        <div className="lessonmain">
          {step === 'teach' && <section className="card learn">
            <h2 className="sect">{t(lang, 'coreIdea')}</h2>
            <p className="read"><MathText text={lesson.teach[0][lang]} /></p>
            {lesson.visuals?.filter(v => v.after === 0).map((v, k) => <LearnVisual key={`${lesson.id}-v0-${k}`} graphic={v.graphic} lang={lang} />)}
            {lesson.teach[1] && <>
              <h2 className="sect">{t(lang, 'goingDeeper')}</h2>
              {lesson.teach.slice(1).map((para, n) => <div key={n}>
                <p className="read"><MathText text={para[lang]} /></p>
                {lesson.visuals?.filter(v => v.after === n + 1).map((v, k) => <LearnVisual key={`${lesson.id}-v${n + 1}-${k}`} graphic={v.graphic} lang={lang} />)}
              </div>)}
            </>}
            {lesson.keyPoints?.length ? <>
              <h2 className="sect">{t(lang, 'keyPoints')}</h2>
              <ul className="learnlist">
                {lesson.keyPoints.map((kp, n) => <li key={n}><strong><MathText text={kp.label[lang]} />:</strong> <MathText text={kp.text[lang]} /></li>)}
              </ul>
            </> : null}
            {lesson.watchOut && <p className="callout watchout"><Icon name="alert" /> <strong>{t(lang, 'watchOut')}:</strong> <MathText text={lesson.watchOut[lang]} /></p>}
            <p className="callout"><Icon name="bulb" /> <strong>{t(lang, 'remember')}:</strong> <MathText text={lesson.callout[lang]} /></p>
          </section>}

          {step === 'examples' && lesson.examples && <section className="card"><ExamplePlayer key={lesson.id} examples={lesson.examples} lang={lang} /></section>}

          {step === 'interact' && <Interactive cfg={lesson.interactive} lang={lang} onState={setIstate}
            onComplete={() => { setDoneNow(true); save({ interactiveDone: true }) }} />}

          {step === 'quiz' && <QuizRunner questions={lesson.quiz} lang={lang} resultActions={resultActions}
            onAnswer={(q, choice, text) => { setCurQ(q.prompt[lang]); setLastAns(text ?? q.choices[choice]?.[lang] ?? '') }}
            onDone={async (score, passed) => {
              setChosen('quiz') // completing the lesson changes the resume step; stay on the result
              setQuizPassed(passed)
              try {
                await api.attempt({ refType: 'quiz', refId: lesson.id, score, passed, perLesson: [{ lessonId: lesson.id, skill: lesson.skill, correct: Math.round(score / 20), total: 5, pct: score }] })
                await api.saveProgress({ lessonId: lesson.id, topicId: topic.id, unitId: unit.id, step: 'quiz', status: passed ? 'complete' : status, quizBest: score, interactiveDone: true })
              } catch { /* offline */ }
              refresh()
            }} />}

          <nav className="stepnav" aria-label={es ? 'Navegación entre pasos' : 'Step navigation'}>
            {back && <button type="button" className="btn" onClick={() => go(back)}>
              <Icon name="arrow-left" /> <span className="sr-only">{t(lang, 'back')}: </span>{t(lang, back)}
            </button>}
            {next && <div className="stepnext">
              {locked(next) && <span className="muted small"><Icon name="lock" size={14} /> {t(lang, 'completeInteractive')}</span>}
              <button type="button" className="btn primary" disabled={locked(next)} onClick={() => go(next)}>
                {next === 'quiz' ? t(lang, 'startQuiz') : `${t(lang, 'next')}: ${t(lang, next)}`} <Icon name="arrow-right" />
              </button>
            </div>}
          </nav>
        </div>
      </div>
    </div>
  </div>
}
