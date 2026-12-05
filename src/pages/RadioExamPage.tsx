import { useEffect, useMemo, useRef, useState } from 'react'
import type { Lang, PageProps } from '../types'
import {
  loadRadioPool,
  radioFigureSrc,
  radioSubKey,
  subelementLabel,
  type RadioChoiceKey,
} from '../data/radio/meta'
import type { RadioPool, RadioQuestion } from '../data/radio/index'
import {
  prepareRadioItems,
  radioPassPct,
  sampleGroupDrill,
  sampleOfficialExam,
  sampleSubelementDrill,
  scoreRadioExam,
  type RadioExamResult,
  type RadioItem,
} from '../radioLogic'
import { api } from '../api'
import { askTutor, nav } from '../nav'
import { Ring } from '../components/Assessment'
import Icon from '../components/Icon'
import { t } from '../i18n'

type Mode = 'exam' | 'drill' | 'group' | 'study'

const tr = (lang: Lang, en: string, es: string) => (lang === 'es' ? es : en)

function askRadioTutor(q: RadioQuestion, picked: RadioChoiceKey | undefined, lang: Lang) {
  const ref = q.reference ? ` (FCC ${q.reference})` : ''
  const pickedTxt = picked ? `${picked}: "${q.answers[picked]}"` : 'none'
  askTutor(tr(
    lang,
    `Explain FCC amateur radio question ${q.id}${ref}: "${q.question}". I answered ${pickedTxt}, and the official answer is ${q.correct_answer}: "${q.correct_text}". Explain the underlying concept clearly so I remember it for the exam.`,
    `Explica la pregunta oficial de radioaficionado FCC ${q.id}${ref}: «${q.question}». Respondí ${pickedTxt}, y la respuesta oficial es ${q.correct_answer}: «${q.correct_text}». Explica el concepto técnico o reglamentario en español de forma clara para recordarlo en el examen.`,
  ))
}

function FigureCard({ figure, lang }: { figure: string | null; lang: Lang }) {
  if (!figure) return null
  return <figure className="radio-fig">
    <img src={radioFigureSrc(figure)} alt={tr(lang, `Official NCVEC Figure ${figure}`, `Diagrama oficial NCVEC Figura ${figure}`)} />
    <figcaption>{tr(lang, `Official NCVEC Figure ${figure}`, `Figura oficial NCVEC ${figure}`)}</figcaption>
  </figure>
}

function RadioStudyView({ pool, initialScope, lang, setTutorCtx }: {
  pool: RadioPool
  initialScope?: string
  lang: Lang
  setTutorCtx: PageProps['setTutorCtx']
}) {
  const initialSub = initialScope
    ? (pool.subelements.find(s => s.id === initialScope)?.id ?? initialScope.slice(0, 2))
    : 'all'
  const [subFilter, setSubFilter] = useState(initialSub)
  const [query, setQuery] = useState(initialScope && initialScope.length === 3 ? initialScope : '')
  const [onlyFigures, setOnlyFigures] = useState(false)
  const [hideAnswers, setHideAnswers] = useState(false)
  const [revealed, setRevealed] = useState<Record<string, boolean>>({})

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return pool.questions.filter(item => {
      if (subFilter !== 'all' && item.subelement !== subFilter) return false
      if (onlyFigures && !item.figure) return false
      if (!q) return true
      const hay = [item.id, item.group, item.question, item.reference ?? '', item.figure ?? '', ...Object.values(item.answers)].join(' ').toLowerCase()
      return hay.includes(q)
    })
  }, [pool.questions, subFilter, onlyFigures, query])

  useEffect(() => {
    setTutorCtx({
      topicId: pool.topicId,
      unitId: subFilter === 'all' ? undefined : subFilter,
      lessonId: subFilter === 'all' ? `radio:${pool.id}:study` : radioSubKey(subFilter),
      lessonTitle: `${pool.title[lang]} — Study Pool`,
      step: 'study',
      visibleText: `Studying FCC ${pool.license_class} (Element ${pool.element}) question pool (${filtered.length} questions shown). Pool ${pool.pool}.`,
    })
  }, [pool, subFilter, filtered.length, lang, setTutorCtx])

  return <div className="dash">
    <nav className="crumbs" aria-label={tr(lang, 'Breadcrumb', 'Ruta')}>
      <button type="button" className="link" onClick={() => nav('')}>{t(lang, 'dashboard')}</button>
      <Icon name="chevron-right" size={14} />
      <button type="button" className="link" onClick={() => nav(`topic/${pool.topicId}`)}>{pool.title[lang]}</button>
      <Icon name="chevron-right" size={14} />
      <span>{tr(lang, 'Study Pool', 'Banco de estudio')}</span>
    </nav>

    <header className="cathead">
      <p className="kicker">{tr(lang, `Element ${pool.element} · Official NCVEC Pool`, `Elemento ${pool.element} · Banco oficial NCVEC`)}</p>
      <h1>{pool.title[lang]} — {tr(lang, 'Study Pool', 'Banco de estudio')}</h1>
      <p className="small muted">{tr(
        lang,
        `Showing ${filtered.length} of ${pool.pool_size} official questions. Toggle "Hide answers" for flashcard self-testing.`,
        `Mostrando ${filtered.length} de ${pool.pool_size} preguntas oficiales. Activa «Ocultar respuestas» para repasar como tarjetas.`,
      )}</p>
    </header>

    <div className="radio-studybar">
      <select className="input" aria-label={tr(lang, 'Filter by subelement', 'Filtrar por subelemento')} value={subFilter} onChange={e => setSubFilter(e.target.value)}>
        <option value="all">{tr(lang, `All subelements (${pool.pool_size})`, `Todos los subelementos (${pool.pool_size})`)}</option>
        {pool.subelements.map(s => (
          <option key={s.id} value={s.id}>{s.id} · {subelementLabel(s)[lang]} ({s.pool_questions})</option>
        ))}
      </select>
      <label className="catsearch">
        <span className="sr-only">{tr(lang, 'Search questions, IDs, or FCC rules', 'Buscar preguntas, IDs o reglas FCC')}</span>
        <Icon name="search" size={16} />
        <input type="search" className="input" value={query} onChange={e => setQuery(e.target.value)}
          placeholder={tr(lang, 'Search ID (T1A01), rule (97.1), or keyword…', 'Buscar ID (T1A01), regla (97.1) o palabra…')} />
      </label>
      <label className="radio-study-toggle">
        <input type="checkbox" checked={hideAnswers} onChange={e => { setHideAnswers(e.target.checked); setRevealed({}) }} />
        <span>{tr(lang, 'Hide answers', 'Ocultar respuestas')}</span>
      </label>
      <label className="radio-study-toggle">
        <input type="checkbox" checked={onlyFigures} onChange={e => setOnlyFigures(e.target.checked)} />
        <span>{tr(lang, 'Diagrams only', 'Solo con diagrama')}</span>
      </label>
    </div>

    {filtered.length === 0 ? <section className="card emptycard">
      <h2>{tr(lang, 'No matching questions', 'No hay preguntas que coincidan')}</h2>
      <button type="button" className="btn" onClick={() => { setSubFilter('all'); setQuery(''); setOnlyFigures(false) }}>
        {tr(lang, 'Reset filters', 'Limpiar filtros')}
      </button>
    </section> : <div className="radio-study-list">
      {filtered.map(q => {
        const showAns = !hideAnswers || !!revealed[q.id]
        return <article key={q.id} className="card radio-study-card">
          <div className="radio-qmeta">
            <span className="radio-qid">{q.id}</span>
            <span className="muted">{q.subelement} · {q.group}</span>
            {q.reference && <span className="radio-ref">FCC {q.reference}</span>}
            {q.figure && <span className="radio-ref"><Icon name="image" size={12} /> Fig. {q.figure}</span>}
          </div>
          <p className="radio-study-q">{q.question}</p>
          <FigureCard figure={q.figure} lang={lang} />
          <ul className="radio-study-choices">
            {(['A', 'B', 'C', 'D'] as const).map(k => (
              <li key={k} className={showAns && k === q.correct_answer ? 'ans' : ''}>
                <strong>{k}.</strong> <span>{q.answers[k]}</span>
              </li>
            ))}
          </ul>
          <div className="radio-study-foot">
            <div className="radio-fb-acts">
              {hideAnswers && <button type="button" className="btn small" onClick={() => setRevealed(r => ({ ...r, [q.id]: !r[q.id] }))}>
                {showAns ? tr(lang, 'Hide answer', 'Ocultar respuesta') : tr(lang, 'Reveal answer', 'Ver respuesta')}
              </button>}
              <button type="button" className="btn ghost small" onClick={() => nav(`radio/${pool.id}/learn/${q.subelement}/${q.group}`)}>
                <Icon name="book" size={15} /> {tr(lang, `Read guide (${q.group})`, `Leer guía (${q.group})`)}
              </button>
            </div>
            <button type="button" className="btn ghost small" onClick={() => askRadioTutor(q, q.correct_answer, lang)}>
              <Icon name="chat" size={15} /> {tr(lang, 'Ask tutor to explain', 'Pedir explicación al tutor')}
            </button>
          </div>
        </article>
      })}
    </div>}
  </div>
}

export default function RadioExamPage(props: PageProps & { poolId: string; mode: Mode; scope?: string; all?: boolean }) {
  const { poolId, lang } = props
  const [state, setState] = useState<{ id: string; pool?: RadioPool; ready: boolean }>({ id: '', ready: false })
  useEffect(() => {
    let active = true
    loadRadioPool(poolId).then(p => { if (active) setState({ id: poolId, pool: p, ready: true }) })
    return () => { active = false }
  }, [poolId])
  if (!state.ready || state.id !== poolId) return <p className="muted">{tr(lang, 'Loading question pool…', 'Cargando banco de preguntas…')}</p>
  if (!state.pool) return <section className="card emptycard">
    <h1>{tr(lang, 'License pool not found', 'Banco de examen no encontrado')}</h1>
    <a className="btn primary" href="#/catalog">{t(lang, 'exploreCatalog')}</a>
  </section>
  return <RadioExamRunner {...props} pool={state.pool} />
}

function RadioExamRunner({
  pool,
  mode,
  scope,
  all,
  lang,
  refresh,
  setTutorCtx,
}: PageProps & { pool: RadioPool; mode: Mode; scope?: string; all?: boolean }) {
  const buildQuestions = (): RadioQuestion[] => {
    if (mode === 'exam') return sampleOfficialExam(pool)
    if (mode === 'group' && scope) return sampleGroupDrill(pool, scope)
    if (mode === 'drill' && scope) return sampleSubelementDrill(pool, scope, all ? 0 : 12)
    return []
  }

  const [run, setRun] = useState(0)
  const [items, setItems] = useState<RadioItem[]>(() => prepareRadioItems(buildQuestions()))
  const [idx, setIdx] = useState(0)
  const [answers, setAnswers] = useState<Record<string, RadioChoiceKey>>({})
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({})
  const [result, setResult] = useState<RadioExamResult | null>(null)
  const [retryMode, setRetryMode] = useState(false)
  const promptRef = useRef<HTMLHeadingElement>(null)
  const headRef = useRef<HTMLHeadingElement>(null)
  const boxRef = useRef<HTMLDivElement>(null)

  const isOfficial = mode === 'exam' && !retryMode
  const isInstant = mode !== 'exam' || retryMode
  const item = items[idx]
  const sel = item ? answers[item.q.id] : undefined
  const isChecked = item ? !!checkedMap[item.q.id] : false
  const last = idx + 1 >= items.length

  const subInfo = pool && scope ? pool.subelements.find(s => s.id === scope || s.id === scope.slice(0, 2)) : undefined
  const groupInfo = subInfo && scope && scope.length === 3 ? subInfo.topics.find(tp => tp.group === scope) : undefined

  const sessionTitle = !pool ? '' : mode === 'exam'
    ? tr(lang, `${pool.license_class} Official Practice Exam`, `Simulacro oficial ${pool.license_class}`)
    : mode === 'group' && groupInfo
      ? `${groupInfo.group} · ${subInfo ? subelementLabel(subInfo)[lang] : ''}`
      : subInfo
        ? `${subInfo.id} · ${subelementLabel(subInfo)[lang]}`
        : pool.title[lang]

  useEffect(() => {
    if (!pool || mode === 'study') return
    if (result) {
      const missed = items.filter(it => answers[it.q.id] !== it.q.correct_answer)
      setTutorCtx({
        topicId: pool.topicId,
        unitId: subInfo?.id,
        lessonId: subInfo ? radioSubKey(subInfo.id) : `radio-exam:${pool.id}`,
        lessonTitle: sessionTitle,
        step: 'test-review',
        visibleText: `FCC ${pool.license_class} ${mode} result: ${result.correct}/${result.total} (${result.pct}%). Missed: ${missed.slice(0, 12).map(it => `${it.q.id}: ${it.q.question} [ans: ${it.q.correct_answer}]`).join(' | ')}`,
      })
    } else if (item) {
      setTutorCtx({
        topicId: pool.topicId,
        unitId: item.q.subelement,
        lessonId: radioSubKey(item.q.subelement),
        lessonTitle: sessionTitle,
        step: isOfficial ? 'test' : 'quiz',
        objective: `FCC ${pool.license_class} Element ${pool.element} · ${item.q.subelement} (${item.q.group})${item.q.reference ? ` · FCC ${item.q.reference}` : ''}`,
        currentQuestion: `${item.q.id}: ${item.q.question}`,
        lastAnswer: sel ? `${sel}: ${item.q.answers[sel]}` : '',
        visibleText: isOfficial
          ? `Taking simulated FCC ${pool.license_class} exam (${items.length} questions, ${pool.passing_score} to pass). Do not give away the answer during the test.`
          : `Drilling FCC ${pool.license_class} ${item.q.group}. Question ${item.q.id}: ${item.q.question}`,
      })
    }
  }, [pool, mode, result, item?.q.id, sel, lang, sessionTitle, isOfficial]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { if (result) headRef.current?.focus() }, [result])

  const finish = async (finalAnswers: Record<string, RadioChoiceKey>) => {
    if (!pool) return
    const qs = items.map(it => it.q)
    const res = scoreRadioExam(pool, qs, finalAnswers, isOfficial)
    setResult(res)
    window.scrollTo({ top: 0 })

    if (retryMode) return // Retry rounds don't overwrite scores
    try {
      if (mode === 'exam') {
        await api.attempt({
          refType: 'test',
          refId: `radio-exam:${pool.id}`,
          score: res.pct,
          passed: res.passed,
          perLesson: res.perSubelement.map(({ lessonId, skill, correct, total, pct }) => ({ lessonId, skill, correct, total, pct })),
        })
        for (const s of res.perSubelement) {
          await api.saveProgress({
            lessonId: s.lessonId,
            topicId: pool.topicId,
            unitId: s.subId,
            step: 'quiz',
            status: s.pct >= res.passPct ? 'complete' : 'in-progress',
            quizBest: s.pct,
            interactiveDone: true,
          })
        }
      } else if (subInfo) {
        const subKey = radioSubKey(subInfo.id)
        await api.attempt({
          refType: 'quiz',
          refId: subKey,
          score: res.pct,
          passed: res.passed,
          perLesson: [{ lessonId: subKey, skill: subInfo.id, correct: res.correct, total: res.total, pct: res.pct }],
        })
        await api.saveProgress({
          lessonId: subKey,
          topicId: pool.topicId,
          unitId: subInfo.id,
          step: 'quiz',
          status: res.passed ? 'complete' : 'in-progress',
          quizBest: res.pct,
          interactiveDone: true,
        })
      }
    } catch { /* offline */ }
    refresh()
  }

  const pick = (k: RadioChoiceKey) => {
    if (!item || (isInstant && isChecked)) return
    setAnswers(a => ({ ...a, [item.q.id]: k }))
  }

  const checkOrNext = () => {
    if (!item || sel === undefined) return
    if (isInstant && !isChecked) {
      setCheckedMap(m => ({ ...m, [item.q.id]: true }))
      return
    }
    if (!last) {
      setIdx(i => i + 1)
      promptRef.current?.focus({ preventScroll: true })
    } else {
      finish(answers)
    }
  }

  useEffect(() => {
    if (mode === 'study' || result || !item) return
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const el = e.target as HTMLElement
      if (el.closest('input, textarea, select')) return
      if (e.key === 'Enter') {
        if (el.closest('a, button:not(.choice.sel)')) return
        e.preventDefault()
        checkOrNext()
      } else if (e.key.length === 1 && !(isInstant && isChecked)) {
        const pos = Math.max('1234'.indexOf(e.key), 'abcd'.indexOf(e.key.toLowerCase()))
        if (pos >= 0 && pos < item.order.length) {
          pick(item.order[pos])
          boxRef.current?.querySelectorAll('button')[pos]?.focus()
        }
      }
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  })

  if (!pool) return <section className="card emptycard">
    <h1>{tr(lang, 'License pool not found', 'Banco de licencia no encontrado')}</h1>
    <a className="btn primary" href="#/catalog">{t(lang, 'exploreCatalog')}</a>
  </section>

  if (mode === 'study') {
    return <RadioStudyView pool={pool} initialScope={scope} lang={lang} setTutorCtx={setTutorCtx} />
  }

  const restart = (customQs?: RadioQuestion[], isRetry = false) => {
    const nextQs = customQs ?? buildQuestions()
    setItems(prepareRadioItems(nextQs))
    setIdx(0)
    setAnswers({})
    setCheckedMap({})
    setResult(null)
    setRetryMode(isRetry)
    setRun(r => r + 1)
    window.scrollTo({ top: 0 })
  }

  if (!items.length) return <section className="card emptycard">
    <h1>{tr(lang, 'No questions in this selection', 'No hay preguntas en esta selección')}</h1>
    <button type="button" className="btn primary" onClick={() => nav(`topic/${pool.topicId}`)}>{pool.title[lang]}</button>
  </section>

  if (result) {
    const missedItems = items.filter(it => answers[it.q.id] !== it.q.correct_answer)
    const weakSubs = result.perSubelement.filter(s => s.pct < 70)
    const passPct = radioPassPct(pool)
    return <div className="tresult">
      <section className="card" aria-labelledby="radio-res-head">
        <div className="rhead">
          <Ring pct={result.pct} passed={result.passed} />
          <div>
            <p className="eyebrow">{sessionTitle}{retryMode ? ` · ${tr(lang, 'Retry missed', 'Repaso de falladas')}` : ''}</p>
            <h1 id="radio-res-head" ref={headRef} tabIndex={-1}>
              {result.passed ? tr(lang, 'Exam passed!', '¡Aprobado!') : tr(lang, 'Keep drilling — almost there', 'Sigue practicando')}
            </h1>
            <p className="rsum">{tr(
              lang,
              `${result.correct} of ${result.total} right (${result.pct}%). Pass mark: ${result.passingScore} of ${result.total} (${passPct}%).`,
              `${result.correct} de ${result.total} correctas (${result.pct}%). Para aprobar: ${result.passingScore} de ${result.total} (${passPct}%).`,
            )}</p>
            <p className="muted">{retryMode
              ? tr(lang, 'Practice retry only — your saved exam score stays unchanged.', 'Solo repaso de falladas: tu nota guardada no cambia.')
              : result.passed
                ? tr(lang, 'Solid score! Review any missed questions below or take another fresh exam draw.', '¡Buen resultado! Repasa abajo cualquier error o haz otro simulacro nuevo.')
                : tr(lang, 'Drill the flagged subelements below and retake a fresh draw when ready.', 'Refuerza los subelementos marcados abajo y repite con preguntas nuevas.')}</p>
          </div>
        </div>
        <div className="ractions">
          {missedItems.length > 0 && <button type="button" className="btn" onClick={() => restart(missedItems.map(it => it.q), true)}>
            <Icon name="refresh" size={16} /> {tr(lang, `Retry ${missedItems.length} missed`, `Repetir ${missedItems.length} falladas`)}
          </button>}
          <button type="button" className="btn" onClick={() => restart()}>
            <Icon name="target" size={16} /> {tr(lang, 'Fresh set', 'Nuevo intento')}
          </button>
          <span className="pageactions">
            <button type="button" className="btn primary" onClick={() => nav(`topic/${pool.topicId}`)}>
              {tr(lang, `Back to ${pool.shortTitle.en}`, `Volver a ${pool.shortTitle.es}`)} <Icon name="arrow-right" size={16} />
            </button>
          </span>
        </div>
      </section>

      {result.perSubelement.length > 1 && <section className="card">
        <h2>{tr(lang, 'Results by subelement', 'Resultados por subelemento')}</h2>
        {weakSubs.length > 0 && <p className="small muted">{tr(
          lang,
          'Subelements below 70% were added to your weak-subelement review list.',
          'Los subelementos por debajo del 70% se añadieron a tu lista de repaso.',
        )}</p>}
        <ul className="lbars">{result.perSubelement.map(s => {
          const sub = pool.subelements.find(x => x.id === s.subId)
          const low = s.pct < 70
          return <li key={s.subId}>
            <span className="lname">{s.subId} · {sub ? subelementLabel(sub)[lang] : s.subId}</span>
            <span className="lbar" aria-hidden="true"><span className={low ? 'low' : ''} style={{ width: `${s.pct}%` }} /></span>
            <span className={`lstate ${low ? 'low' : ''}`}>
              <Icon name={low ? 'alert' : 'check'} size={16} /> {s.correct}/{s.total} · {s.pct}%
              {low && <button type="button" className="btn ghost small" onClick={() => nav(`radio/${pool.id}/drill/${s.subId}`)}>{tr(lang, 'Drill', 'Practicar')}</button>}
            </span>
          </li>
        })}</ul>
      </section>}

      <section className="card">
        <h2>{tr(lang, 'Question by question', 'Pregunta por pregunta')}</h2>
        <ol className="review">
          {items.map(({ q }) => {
            const picked = answers[q.id]
            const ok = picked === q.correct_answer
            return <li key={q.id} className={`ritem ${ok ? 'good' : 'bad'}`}>
              <p className="rstate">
                <Icon name={ok ? 'check' : 'x'} size={16} /> {ok ? tr(lang, 'Right', 'Correcta') : tr(lang, 'Missed', 'Fallada')}
                <span className="muted"> · {q.id} ({q.group}){q.reference ? ` · FCC ${q.reference}` : ''}</span>
              </p>
              <p className="rprompt">{q.question}</p>
              <FigureCard figure={q.figure} lang={lang} />
              <dl className="rans">
                <dt>{tr(lang, 'Your answer', 'Tu respuesta')}</dt>
                <dd>{picked ? `${picked}. ${q.answers[picked]}` : '—'}</dd>
                {!ok && <>
                  <dt>{tr(lang, 'Official answer', 'Respuesta oficial')}</dt>
                  <dd>{q.correct_answer}. {q.correct_text}</dd>
                </>}
              </dl>
              <div className="radio-fb-acts">
                <button type="button" className="btn small" onClick={() => nav(`radio/${pool.id}/learn/${q.subelement}/${q.group}`)}>
                  <Icon name="book" size={15} /> {tr(lang, `Read guide (${q.group})`, `Leer guía (${q.group})`)}
                </button>
                <button type="button" className="btn small" onClick={() => askRadioTutor(q, picked, lang)}>
                  <Icon name="chat" size={16} /> {ok ? tr(lang, 'Ask tutor for details', 'Pedir más contexto al tutor') : tr(lang, 'Ask the tutor why', 'Pregunta al tutor por qué')}
                </button>
              </div>
            </li>
          })}
        </ol>
      </section>
    </div>
  }

  const answeredCount = items.filter(it => answers[it.q.id] !== undefined).length
  const allAnswered = answeredCount === items.length
  const okNow = isChecked && sel === item.q.correct_answer

  return <div className="testwrap" key={run}>
    <nav className="crumbs" aria-label={tr(lang, 'Breadcrumb', 'Ruta')}>
      <button type="button" className="link" onClick={() => nav(`topic/${pool.topicId}`)}>
        <Icon name="arrow-left" size={15} /> {pool.title[lang]}
      </button>
      <Icon name="chevron-right" size={14} />
      <span>{sessionTitle}</span>
    </nav>

    <section className="card quiz" aria-label={sessionTitle}>
      <div className="qprog">
        <span className="qcount">
          {tr(lang, `Question ${idx + 1} of ${items.length}`, `Pregunta ${idx + 1} de ${items.length}`)}
          {isOfficial && ` · ${answeredCount}/${items.length} ${tr(lang, 'answered', 'respondidas')}`}
        </span>
        {!isOfficial && <ol className="qdots" aria-hidden="true">
          {items.map((it, k) => {
            const st = !checkedMap[it.q.id] ? 'todo' : answers[it.q.id] === it.q.correct_answer ? 'right' : 'wrong'
            return <li key={it.q.id} className={`qdot ${st}${k === idx ? ' cur' : ''}`}>
              {st === 'right' && <Icon name="check" size={12} />}{st === 'wrong' && <Icon name="x" size={12} />}
            </li>
          })}
        </ol>}
      </div>

      <div className="radio-qmeta">
        <span className="radio-qid">{item.q.id}</span>
        <span className="muted">{item.q.subelement} · {item.q.group}</span>
        {item.q.reference && <span className="radio-ref">FCC {item.q.reference}</span>}
        {item.q.figure && <span className="radio-ref"><Icon name="image" size={12} /> Fig. {item.q.figure}</span>}
      </div>

      <h2 className="qprompt" ref={promptRef} tabIndex={-1}>{item.q.question}</h2>
      <FigureCard figure={item.q.figure} lang={lang} />

      <div className="choices" ref={boxRef} role="group" aria-label={tr(lang, 'Answer choices', 'Opciones de respuesta')}>
        {item.order.map((choiceKey, pos) => {
          const picked = sel === choiceKey
          const right = isChecked && choiceKey === item.q.correct_answer
          const wrong = isChecked && picked && !right
          const tag = !isChecked ? ''
            : picked && right ? tr(lang, 'Your answer · right', 'Tu respuesta · correcta')
              : picked ? tr(lang, 'Your answer', 'Tu respuesta')
                : right ? tr(lang, 'Official answer', 'Respuesta oficial') : ''
          return <button
            key={choiceKey}
            type="button"
            disabled={isChecked}
            aria-pressed={picked}
            onClick={() => pick(choiceKey)}
            className={`choice${picked ? ' sel' : ''}${right ? ' right' : ''}${wrong ? ' wrong' : ''}`}
          >
            <span className="key" aria-hidden="true">{right ? <Icon name="check" size={16} /> : wrong ? <Icon name="x" size={16} /> : 'ABCD'[pos]}</span>
            <span className="ctext">{item.q.answers[choiceKey]}</span>
            {tag && <span className="ctag">{tag}</span>}
          </button>
        })}
      </div>

      {isChecked && <div className={`feedback ${okNow ? 'good' : 'bad'}`} aria-live="polite">
        <p className="fbhead"><Icon name={okNow ? 'check' : 'x'} size={20} /> {okNow ? t(lang, 'correct') : t(lang, 'notQuite')}</p>
        <p className="explain">
          {tr(lang, 'Official answer', 'Respuesta oficial')}: <strong>{item.q.correct_text}</strong>
          {item.q.reference ? ` · FCC Part ${item.q.reference}` : ''}.
        </p>
        <div className="radio-fb-acts">
          <button type="button" className="btn small" onClick={() => nav(`radio/${pool.id}/learn/${item.q.subelement}/${item.q.group}`)}>
            <Icon name="book" size={15} /> {tr(lang, `Read guide (${item.q.group})`, `Leer guía (${item.q.group})`)}
          </button>
          <button type="button" className="btn small" onClick={() => askRadioTutor(item.q, sel, lang)}>
            <Icon name="chat" size={16} /> {okNow ? tr(lang, 'Ask tutor to explain why', 'Pedir explicación al tutor') : tr(lang, 'Ask the tutor why', 'Pregunta al tutor por qué')}
          </button>
        </div>
      </div>}

      <div className="qactions">
        {isOfficial && <button type="button" className="btn" disabled={idx === 0} onClick={() => setIdx(i => i - 1)}>
          <Icon name="arrow-left" size={16} /> {tr(lang, 'Previous', 'Anterior')}
        </button>}
        {isInstant && !isChecked ? (
          <button type="button" className="btn primary" disabled={sel === undefined} onClick={checkOrNext}>
            {t(lang, 'check')}
          </button>
        ) : (
          <button type="button" className="btn primary" disabled={sel === undefined} onClick={checkOrNext}>
            {last ? (isOfficial ? t(lang, 'submitTest') : tr(lang, 'See results', 'Ver resultados')) : t(lang, 'next')} <Icon name="arrow-right" size={16} />
          </button>
        )}
        {isOfficial && allAnswered && !last && (
          <button type="button" className="btn" onClick={() => finish(answers)}>
            {t(lang, 'submitTest')} ({answeredCount}/{items.length})
          </button>
        )}
      </div>

      {isOfficial && <div className="radio-navgrid" aria-label={tr(lang, 'Jump to question', 'Ir a pregunta')}>
        {items.map((it, k) => (
          <button
            key={it.q.id}
            type="button"
            className={`radio-navdot${k === idx ? ' cur' : answers[it.q.id] ? ' done' : ''}`}
            aria-label={`${tr(lang, 'Question', 'Pregunta')} ${k + 1}`}
            aria-current={k === idx ? 'true' : undefined}
            onClick={() => setIdx(k)}
          >
            {k + 1}
          </button>
        ))}
      </div>}

      <p className="keyhint muted small">{isOfficial
        ? tr(lang, 'Keys: 1–4 or A–D to choose, Enter for next. Answers are scored when you submit.', 'Teclas: 1–4 o A–D para elegir, Intro para seguir. Las respuestas se corrigen al entregar.')
        : tr(lang, 'Keys: 1–4 or A–D to choose, Enter to check and continue.', 'Teclas: 1–4 o A–D para elegir, Intro para comprobar y seguir.')}</p>
    </section>
  </div>
}
