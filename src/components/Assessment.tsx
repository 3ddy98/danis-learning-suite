import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import type { Lang, LText, Question, Unit } from '../types'
import { t } from '../i18n'
import { askTutor } from '../nav'
import MathText from './MathText'
import Icon from './Icon'
import { answerText, countCorrect, disp, isCorrect, needed, parseNumber, perLesson, prepare, sampleTest, scorePct, shuffle, type Answer, type Item } from '../assessmentLogic'
import { PRACTICE } from '../data/sat/practice'

export const QUIZ_PASS = 80
export const TEST_PASS = 70
const tr = (lang: Lang, en: string, es: string) => (lang === 'es' ? es : en)

export { disp } from '../assessmentLogic'
const rightText = (q: Question, lang: Lang) => disp(q.choices[q.answer], lang)

const askWhy = (q: Question, a: Answer | undefined, lang: Lang) => askTutor(tr(lang,
  `In the question "${q.prompt.en}" I answered "${answerText(q, a, 'en')}", but the right answer is "${rightText(q, 'en')}". Why is my answer wrong?`,
  `En la pregunta «${q.prompt.es}» respondí «${answerText(q, a, 'es')}», pero la respuesta correcta es «${rightText(q, 'es')}». ¿Por qué mi respuesta está mal?`))

/** 1–4 or A–D pick a shown choice (and focus it, like a radio group); Enter runs `onEnter` unless another control (or a choice not yet picked) should get it. */
function useQuizKeys(box: RefObject<HTMLDivElement | null>, onPick: ((pos: number) => void) | null, onEnter: () => void, input?: RefObject<HTMLInputElement | null>) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const el = e.target as HTMLElement
      if (e.key === 'Enter') {
        if (el !== input?.current && el.closest('input, textarea, select, a, button:not(.choice.sel)')) return
        e.preventDefault()
        onEnter()
      } else if (onPick && e.key.length === 1 && !el.closest('input, textarea, select')) {
        const k = Math.max('1234'.indexOf(e.key), 'abcd'.indexOf(e.key.toLowerCase()))
        if (k >= 0) { onPick(k); box.current?.querySelectorAll('button')[k]?.focus() }
      }
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  })
}

/** Moves focus to each new question so keys and screen readers follow; the first time without scrolling the page. */
function useFocusOnChange(dep: unknown, target: (first: boolean) => HTMLElement | null | undefined) {
  const first = useRef(true)
  useEffect(() => {
    const f = first.current
    first.current = false
    target(f)?.focus({ preventScroll: f })
  }, [dep]) // eslint-disable-line react-hooks/exhaustive-deps
}

type DotState = 'right' | 'wrong' | 'done' | 'todo'
function Dots({ label, dots, cur }: { label: string; dots: DotState[]; cur: number }) {
  return <div className="qprog">
    <span className="qcount">{label}</span>
    <ol className="qdots" aria-hidden="true">
      {dots.map((s, k) => <li key={k} className={`qdot ${s}${k === cur ? ' cur' : ''}`}>
        {s === 'right' && <Icon name="check" size={12} />}{s === 'wrong' && <Icon name="x" size={12} />}
      </li>)}
    </ol>
  </div>
}

function Choices({ item, lang, value, checked, onPick, box }: { item: Item; lang: Lang; value: Answer | undefined; checked: boolean; onPick: (orig: number) => void; box: RefObject<HTMLDivElement | null> }) {
  const { q } = item
  return <div className="choices" ref={box} role="group" aria-label={tr(lang, 'Answer choices', 'Opciones de respuesta')}>
    {item.order.map((orig, pos) => {
      const picked = value === orig, right = checked && orig === q.answer, wrong = checked && picked && !right
      const tag = !checked ? '' : picked && right ? tr(lang, 'Your answer · right', 'Tu respuesta · correcta')
        : picked ? tr(lang, 'Your answer', 'Tu respuesta') : right ? tr(lang, 'Right answer', 'Respuesta correcta') : ''
      return <button key={orig} type="button" disabled={checked} aria-pressed={picked} onClick={() => onPick(orig)}
        className={`choice${picked ? ' sel' : ''}${right ? ' right' : ''}${wrong ? ' wrong' : ''}`}>
        <span className="key" aria-hidden="true">{right ? <Icon name="check" size={16} /> : wrong ? <Icon name="x" size={16} /> : 'ABCD'[pos]}</span>
        <span className="ctext"><MathText text={disp(q.choices[orig], lang)} /></span>
        {tag && <span className="ctag">{tag}</span>}
      </button>
    })}
  </div>
}

function Feedback({ item, answer, lang }: { item: Item; answer: Answer | undefined; lang: Lang }) {
  const { q } = item, ok = isCorrect(q, answer)
  return <div className={`feedback ${ok ? 'good' : 'bad'}`}>
    <p className="fbhead"><Icon name={ok ? 'check' : 'x'} size={20} /> {ok ? t(lang, 'correct') : t(lang, 'notQuite')}</p>
    {item.typed && <dl className="rans">
      <dt>{tr(lang, 'Your answer', 'Tu respuesta')}</dt><dd><MathText text={answerText(q, answer, lang)} /></dd>
      {!ok && <><dt>{tr(lang, 'Right answer', 'Respuesta correcta')}</dt><dd><MathText text={rightText(q, lang)} /></dd></>}
    </dl>}
    <p className="explain"><MathText text={q.explanation[lang]} /></p>
    {!ok && <button type="button" className="btn small" onClick={() => askWhy(q, answer, lang)}><Icon name="chat" size={16} /> {tr(lang, 'Ask the tutor why', 'Pregunta al tutor por qué')}</button>}
  </div>
}

const LEVEL: Record<number, LText> = { 1: { en: 'Warm-up', es: 'Calentamiento' }, 2: { en: 'Practice', es: 'Práctica' }, 3: { en: 'Challenge', es: 'Reto' } }

/** One question at a time: pick or type, check, read the feedback, continue. `more` makes it endless (practice). */
function Runner({ items, lang, onFinish, onAnswer, onQuestion, more, intro, finishLabel, levels }: {
  items: Item[]; lang: Lang; onFinish: (answers: Record<string, Answer>, items: Item[]) => void
  onAnswer?: (q: Question, choice: number, answerText?: string) => void
  onQuestion?: (q: Question) => void
  more?: () => Item; intro?: ReactNode; finishLabel: string; levels?: boolean
}) {
  const [list, setList] = useState(() => (items.length || !more ? items : [more()]))
  const [i, setI] = useState(0)
  const [answers, setAnswers] = useState<Record<string, Answer>>({})
  const [draft, setDraft] = useState<Answer | undefined>()
  const [checked, setChecked] = useState(false)
  const [badFormat, setBadFormat] = useState(false)
  const promptRef = useRef<HTMLHeadingElement>(null), inputRef = useRef<HTMLInputElement>(null), nextRef = useRef<HTMLButtonElement>(null), box = useRef<HTMLDivElement>(null)
  const item = list[i], last = !more && i + 1 >= list.length
  const empty = draft === undefined || (typeof draft === 'string' && !draft.trim())

  const check = () => {
    if (checked || draft === undefined || empty) return
    if (typeof draft === 'string' && parseNumber(draft) === null) { setBadFormat(true); return }
    setChecked(true)
    setAnswers(a => ({ ...a, [item.q.id]: draft }))
    onAnswer?.(item.q, typeof draft === 'number' ? draft : -1, answerText(item.q, draft, lang))
  }
  const next = () => {
    if (!checked) return
    if (last) return onFinish(answers, list)
    if (more && i + 1 >= list.length) setList(l => [...l, more()])
    setI(i + 1); setDraft(undefined); setChecked(false); setBadFormat(false)
  }
  useQuizKeys(box, item?.typed || checked ? null : k => { if (k < item.order.length) setDraft(item.order[k]) }, () => (checked ? next() : check()), inputRef)
  useFocusOnChange(i, first => (!first && item?.typed ? inputRef.current : promptRef.current))
  useEffect(() => { if (checked) nextRef.current?.focus() }, [checked])
  useEffect(() => { if (item) onQuestion?.(item.q) }, [item?.q.id]) // eslint-disable-line react-hooks/exhaustive-deps
  if (!item) return null

  const answered = list.filter(x => answers[x.q.id] !== undefined)
  const label = more
    ? tr(lang, `Practice question ${i + 1} · ${countCorrect(answered.map(x => x.q), answers)} of ${answered.length} right`, `Pregunta de práctica ${i + 1} · ${countCorrect(answered.map(x => x.q), answers)} de ${answered.length} correctas`)
    : tr(lang, `Question ${i + 1} of ${list.length}`, `Pregunta ${i + 1} de ${list.length}`) + (levels ? ` · ${LEVEL[item.q.difficulty][lang]}` : '')
  return <section className="card quiz" aria-label={t(lang, 'quiz')}>
    {intro}
    <Dots label={label} cur={i} dots={more ? [] : list.map(x => answers[x.q.id] === undefined ? 'todo' : isCorrect(x.q, answers[x.q.id]) ? 'right' : 'wrong')} />
    <h2 className="qprompt" id={`qp-${item.q.id}`} ref={promptRef} tabIndex={-1}><MathText text={item.q.prompt[lang]} /></h2>
    {item.typed
      ? <div className="typed">
        <label htmlFor={`qa-${item.q.id}`}>{tr(lang, 'Type your answer', 'Escribe tu respuesta')}</label>
        <input id={`qa-${item.q.id}`} ref={inputRef} value={typeof draft === 'string' ? draft : ''} disabled={checked}
          onChange={e => { setDraft(e.target.value); setBadFormat(false) }} autoComplete="off" spellCheck={false} enterKeyHint="done"
          aria-describedby={`qp-${item.q.id} qh-${item.q.id}`} aria-invalid={badFormat} />
        <span id={`qh-${item.q.id}`} className={badFormat ? 'fmt bad' : 'fmt'} role={badFormat ? 'alert' : undefined}>
          {badFormat && <Icon name="alert" size={16} />} {tr(lang, 'A number, like 12, −3, 2.5 or 3/4', 'Un número, como 12, −3, 2,5 o 3/4')}
        </span>
      </div>
      : <Choices item={item} lang={lang} value={checked ? answers[item.q.id] : draft} checked={checked} onPick={setDraft} box={box} />}
    <div aria-live="polite">{checked && <Feedback item={item} answer={answers[item.q.id]} lang={lang} />}</div>
    <div className="qactions">
      {!checked
        ? <button type="button" className="btn primary" disabled={empty} onClick={check}>{t(lang, 'check')}</button>
        : <button type="button" className="btn primary" ref={nextRef} onClick={next}>{last ? finishLabel : t(lang, 'next')} <Icon name="arrow-right" size={16} /></button>}
      {more && <button type="button" className="btn" onClick={() => onFinish(answers, list)}>{finishLabel}</button>}
    </div>
    <p className="keyhint muted small">{item.typed
      ? tr(lang, 'Press Enter to check, then Enter to continue.', 'Pulsa Intro para comprobar y otra vez Intro para seguir.')
      : tr(lang, 'Keys: 1–4 or A–D to choose, Enter to check and continue.', 'Teclas: 1–4 o A–D para elegir, Intro para comprobar y seguir.')}</p>
  </section>
}

/** Score as a ring that fills; the pass mark is stated in words beside it. */
export function Ring({ pct, passed }: { pct: number; passed: boolean }) {
  const r = 50, c = 2 * Math.PI * r
  const [shown, setShown] = useState(0)
  useEffect(() => { const id = requestAnimationFrame(() => setShown(pct)); return () => cancelAnimationFrame(id) }, [pct])
  return <svg className="ring" viewBox="0 0 120 120" width="120" height="120" aria-hidden="true">
    <circle cx="60" cy="60" r={r} className="ring-track" />
    <circle cx="60" cy="60" r={r} className={`ring-fill${passed ? ' good' : ''}`} strokeDasharray={c} strokeDashoffset={c * (1 - shown / 100)} transform="rotate(-90 60 60)" />
    <text x="60" y="68" textAnchor="middle" className="ring-num">{pct}%</text>
  </svg>
}

/** Each question with the learner's answer, the right answer and the explanation. */
export function Review({ entries, answers, lang }: { entries: { q: Question; label?: string }[]; answers: Record<string, Answer>; lang: Lang }) {
  return <ol className="review">
    {entries.map(({ q, label }) => {
      const a = answers[q.id], ok = isCorrect(q, a)
      return <li key={q.id} className={`ritem ${ok ? 'good' : 'bad'}`}>
        <p className="rstate"><Icon name={ok ? 'check' : 'x'} size={16} /> {ok ? tr(lang, 'Right', 'Correcta') : tr(lang, 'Missed', 'Fallada')}{label && <span className="muted"> · <MathText text={label} /></span>}</p>
        <p className="rprompt"><MathText text={q.prompt[lang]} /></p>
        <dl className="rans">
          <dt>{tr(lang, 'Your answer', 'Tu respuesta')}</dt><dd>{a === undefined ? '—' : <MathText text={answerText(q, a, lang)} />}</dd>
          {!ok && <><dt>{tr(lang, 'Right answer', 'Respuesta correcta')}</dt><dd><MathText text={rightText(q, lang)} /></dd></>}
        </dl>
        <p className="explain"><MathText text={q.explanation[lang]} /></p>
        {!ok && <button type="button" className="btn small" onClick={() => askWhy(q, a, lang)}><Icon name="chat" size={16} /> {tr(lang, 'Ask the tutor why', 'Pregunta al tutor por qué')}</button>}
      </li>
    })}
  </ol>
}

type QuizMode = 'quiz' | 'result' | 'retry' | 'practice'

export function QuizRunner({ questions, lang, onDone, onAnswer, onQuestion, resultActions }: {
  questions: Question[]; lang: Lang
  onDone: (score: number, passed: boolean, answers: Record<string, Answer>) => void
  onAnswer?: (q: Question, choice: number, answerText?: string) => void
  /** Fires as each quiz question comes on screen (not in retry or practice rounds). */
  onQuestion?: (q: Question) => void
  resultActions?: ReactNode
}) {
  // Up to two number questions per quiz become typed answers.
  const fresh = () => prepare(questions, Math.random, 2)
  const [run, setRun] = useState(() => ({ n: 0, items: fresh() }))
  const [mode, setMode] = useState<QuizMode>('quiz')
  const [result, setResult] = useState<{ score: number; passed: boolean; answers: Record<string, Answer> } | null>(null)
  const [retryItems, setRetryItems] = useState<Item[]>([])
  const [note, setNote] = useState('')
  const headRef = useRef<HTMLHeadingElement>(null)
  useEffect(() => { if (mode === 'result') headRef.current?.focus() }, [mode])
  const gen = PRACTICE[questions[0]?.skill ?? '']
  const back = (msg: string) => { setNote(msg); setMode('result') }

  if (mode === 'quiz' || !result) return <Runner key={run.n} items={run.items} lang={lang} onAnswer={onAnswer} onQuestion={onQuestion} levels finishLabel={tr(lang, 'See results', 'Ver resultados')}
    onFinish={answers => {
      const score = scorePct(run.items.map(x => x.q), answers), passed = score >= QUIZ_PASS
      setResult({ score, passed, answers }); setNote(''); setMode('result')
      onDone(score, passed, answers)
    }} />

  const notRecorded = tr(lang, 'Practice only: nothing here changes your score.', 'Solo práctica: nada de esto cambia tu nota.')
  if (mode === 'retry') return <Runner key="retry" items={retryItems} lang={lang} finishLabel={tr(lang, 'Back to results', 'Volver a los resultados')}
    intro={<p className="qmode"><Icon name="refresh" size={16} /> {tr(lang, 'Retrying the questions you missed.', 'Repitiendo las preguntas que fallaste.')} {notRecorded}</p>}
    onFinish={(answers, items) => back(tr(lang,
      `Retry round: ${countCorrect(items.map(x => x.q), answers)} of ${items.length} right. Your quiz score stays ${result.score}%.`,
      `Ronda de repaso: ${countCorrect(items.map(x => x.q), answers)} de ${items.length} correctas. Tu nota del cuestionario sigue en ${result.score}%.`))} />
  if (mode === 'practice' && gen) return <Runner key="practice" items={[]} more={() => ({ q: gen(), order: [], typed: true })} lang={lang} finishLabel={tr(lang, 'Back to results', 'Volver a los resultados')}
    intro={<p className="qmode"><Icon name="target" size={16} /> {tr(lang, 'Practice: a fresh question each time, for as long as you like.', 'Práctica: una pregunta nueva cada vez, todo el tiempo que quieras.')} {notRecorded}</p>}
    onFinish={(answers, items) => {
      const done = items.filter(x => answers[x.q.id] !== undefined)
      back(done.length ? tr(lang, `Practice: ${countCorrect(done.map(x => x.q), answers)} of ${done.length} right.`, `Práctica: ${countCorrect(done.map(x => x.q), answers)} de ${done.length} correctas.`) : '')
    }} />

  const { score, passed, answers } = result, n = run.items.length
  const missed = run.items.filter(x => !isCorrect(x.q, answers[x.q.id])), right = n - missed.length
  return <section className="card qresult" aria-labelledby="qresult-head">
    <div className="rhead">
      <Ring pct={score} passed={passed} />
      <div>
        <h2 id="qresult-head" ref={headRef} tabIndex={-1}>{passed ? tr(lang, 'Quiz passed', 'Cuestionario aprobado') : tr(lang, 'Not yet', 'Todavía no')}</h2>
        <p className="rsum">{tr(lang, `${right} of ${n} right (${score}%). The goal is ${QUIZ_PASS}%: ${needed(n, QUIZ_PASS)} of ${n}.`, `${right} de ${n} correctas (${score}%). La meta es ${QUIZ_PASS}%: ${needed(n, QUIZ_PASS)} de ${n}.`)}</p>
        <p className="muted">{passed
          ? missed.length ? tr(lang, 'This lesson is complete. Look over what you missed below.', 'Esta lección está completa. Repasa abajo lo que fallaste.') : tr(lang, 'This lesson is complete, with every answer right.', 'Esta lección está completa, con todas las respuestas correctas.')
          : tr(lang, 'Go over the questions you missed, then take the quiz again when you are ready.', 'Repasa las preguntas que fallaste y vuelve a hacer el cuestionario cuando estés listo.')}</p>
      </div>
    </div>
    {note && <p className="rnote" role="status"><Icon name="check" size={16} /> {note}</p>}
    <div className="ractions">
      {missed.length > 0 && <button type="button" className="btn" onClick={() => { setRetryItems(shuffle(missed.map(x => (x.typed ? x : { ...x, order: shuffle(x.order) })))); setMode('retry') }}>
        <Icon name="refresh" size={16} /> {tr(lang, 'Retry missed questions', 'Repetir las falladas')}</button>}
      <button type="button" className="btn" onClick={() => { setRun({ n: run.n + 1, items: fresh() }); setMode('quiz') }}>{t(lang, 'tryAgain')}</button>
      {gen && <button type="button" className="btn" onClick={() => setMode('practice')}><Icon name="target" size={16} /> {tr(lang, 'Practice more', 'Practicar más')}</button>}
      {resultActions && <span className="pageactions">{resultActions}</span>}
    </div>
    {missed.length > 0 && <>
      <h3>{tr(lang, 'Questions you missed', 'Preguntas que fallaste')}</h3>
      <Review entries={missed} answers={answers} lang={lang} />
    </>}
  </section>
}

type LessonResult = { lessonId: string; skill: string; correct: number; total: number; pct: number }

export function TestRunner({ unit, lang, onDone }: {
  unit: Unit; lang: Lang
  /** `asked` lists the questions in the order they were shown, for the per-question review. */
  onDone: (score: number, passed: boolean, perLesson: LessonResult[], answers: Record<string, number>, asked?: Question[]) => void
}) {
  const [items] = useState(() => prepare(sampleTest(unit.lessons, 12)))
  const [i, setI] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const promptRef = useRef<HTMLHeadingElement>(null), box = useRef<HTMLDivElement>(null)
  const item = items[i], sel = item ? answers[item.q.id] : undefined, last = i + 1 >= items.length
  const pick = (orig: number) => setAnswers(a => ({ ...a, [item.q.id]: orig }))
  const next = () => {
    if (sel === undefined) return
    if (!last) return setI(i + 1)
    const qs = items.map(x => x.q), score = scorePct(qs, answers)
    onDone(score, score >= TEST_PASS, perLesson(unit.lessons, qs, answers), answers, qs)
  }
  useQuizKeys(box, k => { if (item && k < item.order.length) pick(item.order[k]) }, next)
  useFocusOnChange(i, () => promptRef.current)
  if (!item) return <p>{tr(lang, 'This unit has no questions yet.', 'Esta unidad aún no tiene preguntas.')}</p>
  return <section className="card quiz" aria-label={t(lang, 'unitTest')}>
    <Dots label={tr(lang, `Question ${i + 1} of ${items.length}`, `Pregunta ${i + 1} de ${items.length}`)} cur={i}
      dots={items.map(x => (answers[x.q.id] === undefined ? 'todo' : 'done'))} />
    <h2 className="qprompt" ref={promptRef} tabIndex={-1}><MathText text={item.q.prompt[lang]} /></h2>
    <Choices item={item} lang={lang} value={sel} checked={false} onPick={pick} box={box} />
    <div className="qactions">
      <button type="button" className="btn" disabled={i === 0} onClick={() => setI(i - 1)}><Icon name="arrow-left" size={16} /> {tr(lang, 'Previous', 'Anterior')}</button>
      <button type="button" className="btn primary" disabled={sel === undefined} onClick={next}>{last ? t(lang, 'submitTest') : t(lang, 'next')} <Icon name="arrow-right" size={16} /></button>
    </div>
    <p className="keyhint muted small">{tr(lang, 'Keys: 1–4 or A–D to choose, Enter for the next question. Answers are checked when you submit.', 'Teclas: 1–4 o A–D para elegir, Intro para la siguiente pregunta. Las respuestas se corrigen al entregar.')}</p>
  </section>
}
