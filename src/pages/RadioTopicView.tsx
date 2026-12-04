import { useState } from 'react'
import type { Topic } from '../data/topics'
import {
  groupQuestions,
  radioSubKey,
  subelementLabel,
  type RadioPool,
} from '../data/radio/index'
import { findRadioGuide } from '../data/radio/guides/index'
import { radioTopicSummary } from '../radioLogic'
import type { PageProps } from '../types'
import { t } from '../i18n'
import { nav } from '../nav'
import Icon from '../components/Icon'
import { LevelLabel, LevelMark } from '../components/dashboard/Mastery'
import type { MasteryLevel } from '../learning'

interface Props extends PageProps {
  topic: Topic
  pool: RadioPool
  busy: boolean
  err: string
  toggleSub: () => void
}

export default function RadioTopicView({
  topic,
  pool,
  lang,
  progress,
  review,
  attempts,
  subscriptions,
  busy,
  err,
  toggleSub,
}: Props) {
  const es = lang === 'es'
  const tr = (en: string, sp: string) => (es ? sp : en)
  const isSub = subscriptions.includes(topic.id)
  const summary = radioTopicSummary(pool, progress, attempts)
  const [toggled, setToggled] = useState<Record<string, boolean>>({})

  const subKeySet = new Set(pool.subelements.map(s => radioSubKey(s.id)))
  const flaggedSubs = review.filter(r => subKeySet.has(r.lesson_id))

  const subLevel = (subId: string): MasteryLevel => {
    const k = radioSubKey(subId)
    const row = progress[k]
    if (!row) return 'new'
    const best = row.quiz_best ?? 0
    if (best >= summary.passPct) {
      const passCount = attempts.filter(a => a.ref_type === 'quiz' && a.ref_id === k && a.passed).length
      return passCount >= 2 ? 'mastered' : 'passed'
    }
    return 'started'
  }

  return <div className="dash topicpage">
    <nav className="crumbs" aria-label={tr('Breadcrumb', 'Ruta')}>
      <button type="button" className="link" onClick={() => nav('')}>{t(lang, 'dashboard')}</button>
      <Icon name="chevron-right" size={14} />
      <span>{topic.title[lang]}</span>
    </nav>

    <header className="card topichead">
      <div className="topichead-main">
        <span className="topicicon lg radio" aria-hidden="true">{topic.icon}</span>
        <div className="topichead-copy">
          <p className="satmeta">
            <span className="stepbadge">{tr(`FCC License ${pool.step} of 3`, `Licencia FCC ${pool.step} de 3`)}</span>
            <span className="satdomain">{tr(`Element ${pool.element} · Pool ${pool.pool}`, `Elemento ${pool.element} · Banco ${pool.pool}`)}</span>
            <span className="satweight">{pool.pool_size} {tr('official questions', 'preguntas oficiales')}</span>
          </p>
          <h1>{topic.title[lang]}</h1>
          <p className="muted">{topic.description[lang]}</p>
          <div className="topichead-prog">
            <span className="pbar" aria-hidden="true"><span style={{ width: `${summary.pct}%` }} /></span>
            <span className="small muted">
              {summary.passedSubs} {tr('of', 'de')} {summary.totalSubs} {tr('subelements passed', 'subelementos aprobados')}
              {summary.bestExam && ` · ${tr('Best practice exam', 'Mejor simulacro')}: ${summary.bestExam.score}%`}
            </span>
          </div>
          {es && <p className="radio-langnote">
            <Icon name="bulb" size={14} /> Las preguntas oficiales del banco FCC/NCVEC se muestran en inglés (idioma real del examen); los controles y el tutor con IA están disponibles en español.
          </p>}
        </div>
        <div className="topichead-act">
          {isSub ? <>
            <span className="pill subpill"><Icon name="check" size={14} /> {tr('On your dashboard', 'En tu panel')}</span>
            <button type="button" className="btn ghost small" disabled={busy} onClick={toggleSub}>{busy ? '…' : t(lang, 'unsubscribe')}</button>
          </> : (
            <button type="button" className="btn primary" disabled={busy} onClick={toggleSub}>
              <Icon name="plus" size={16} /> {busy ? '…' : tr('Subscribe to topic', 'Añadir a tu panel')}
            </button>
          )}
        </div>
      </div>
      {!isSub && <p className="small muted topichead-hint">{tr(
        'Subscribe to pin this FCC license to your dashboard and track exam readiness alongside your other topics.',
        'Suscríbete para fijar esta licencia FCC en tu panel y seguir tu preparación junto con tus demás temas.',
      )}</p>}
      {err && <p className="callout watchout" role="alert"><Icon name="alert" size={16} /> {err}</p>}
    </header>

    <section className="card radio-hero" aria-labelledby="radio-exam-title">
      <div>
        <p className="kicker">{tr('Official FCC Exam Simulation', 'Simulacro oficial de examen FCC')}</p>
        <h2 id="radio-exam-title">{tr(`${pool.license_class} Practice Exam`, `Simulacro ${pool.license_class}`)}</h2>
        <p className="nextobj">{tr(
          `Draws exactly 1 question from each of the ${pool.exam_questions} official NCVEC syllabus groups — the same blueprint used at real VEC exam sessions. Score ${pool.passing_score} of ${pool.exam_questions} (${summary.passPct}%) or higher to pass.`,
          `Selecciona exactamente 1 pregunta de cada uno de los ${pool.exam_questions} grupos oficiales del temario NCVEC, igual que en un examen real. Necesitas ${pool.passing_score} de ${pool.exam_questions} (${summary.passPct}%) o más para aprobar.`,
        )}</p>
        <div className="radio-hero-actions">
          <button type="button" className="btn primary big" onClick={() => nav(`radio/${pool.id}/learn/${(summary.nextSub ?? pool.subelements[0]).id}`)}>
            <Icon name="book" size={18} /> {summary.startedSubs === 0
              ? tr(`Start studying: ${(summary.nextSub ?? pool.subelements[0]).id}`, `Empezar a estudiar: ${(summary.nextSub ?? pool.subelements[0]).id}`)
              : tr(`Read guide: ${(summary.nextSub ?? pool.subelements[0]).id}`, `Leer guía: ${(summary.nextSub ?? pool.subelements[0]).id}`)} <Icon name="arrow-right" />
          </button>
          <button type="button" className="btn big" onClick={() => nav(`radio/${pool.id}/exam`)}>
            <Icon name="clipboard" size={18} /> {tr('Official practice exam', 'Simulacro oficial')}
          </button>
          <button type="button" className="btn ghost" onClick={() => nav(`radio/${pool.id}/study`)}>
            {tr(`Browse ${pool.pool_size} Qs`, `Ver ${pool.pool_size} preg.`)}
          </button>
        </div>
      </div>

      <div className="radio-exam-box">
        <div className="radio-exam-stat">
          <span className="muted">{tr('Exam length', 'Preguntas')}</span>
          <strong>{pool.exam_questions} Qs</strong>
        </div>
        <div className="radio-exam-stat">
          <span className="muted">{tr('Pass mark', 'Para aprobar')}</span>
          <strong>{pool.passing_score}/{pool.exam_questions} ({summary.passPct}%)</strong>
        </div>
        <div className="radio-exam-stat">
          <span className="muted">{tr('Pool window', 'Vigencia')}</span>
          <strong>{pool.pool}</strong>
        </div>
        <div className="radio-exam-stat">
          <span className="muted">{tr('Best exam', 'Mejor nota')}</span>
          <strong>{summary.bestExam ? `${summary.bestExam.score}%` : tr('Not taken yet', 'Sin hacer')}</strong>
        </div>
        <div className="radio-exam-stat">
          <span className="muted">{tr('Exams passed', 'Aprobados')}</span>
          <strong>{summary.passedExams}</strong>
        </div>
      </div>
    </section>

    {flaggedSubs.length > 0 && <section className="card flagcard" aria-labelledby="radio-flag-title">
      <h2 id="radio-flag-title"><Icon name="alert" /> {tr('Weak subelements to drill', 'Subelementos para reforzar')}</h2>
      <p className="small muted">{tr(
        'Your last practice exam flagged these subelements below 70%. Pass a drill to clear them.',
        'Tu último simulacro marcó estos subelementos por debajo del 70%. Aprueba una práctica para despejarlos.',
      )}</p>
      <ul className="flaglist">{flaggedSubs.map(r => {
        const sub = pool.subelements.find(s => radioSubKey(s.id) === r.lesson_id)
        return sub && <li key={r.lesson_id}>
          <span>{sub.id} · {subelementLabel(sub)[lang]}</span>
          <button type="button" className="btn small" onClick={() => nav(`radio/${pool.id}/drill/${sub.id}`)}>
            {tr('Drill subelement', 'Practicar subelemento')}
          </button>
        </li>
      })}</ul>
    </section>}

    <section className="coursepath" aria-labelledby="radio-subs-title">
      <h2 id="radio-subs-title">{tr('Study Guides, Subelements & Syllabus Groups', 'Guías de estudio, subelementos y grupos')}</h2>
      <div className="radio-flow" aria-label={tr('How to pass this license exam', 'Cómo aprobar esta licencia')}>
        <div className="radio-flow-step">
          <span className="radio-flow-num" aria-hidden="true">1</span>
          <div>
            <strong>{tr('Read the Study Guide', 'Lee la guía de estudio')}</strong>
            <span>{tr('Learn the FCC rules, band plans, formulas, and schematic walkthroughs that inform every question.', 'Aprende las reglas FCC, bandas, fórmulas y diagramas que explican cada pregunta.')}</span>
          </div>
        </div>
        <div className="radio-flow-step">
          <span className="radio-flow-num" aria-hidden="true">2</span>
          <div>
            <strong>{tr('Drill each subelement', 'Practica cada subelemento')}</strong>
            <span>{tr('Check your recall with instant feedback, rule references, and AI tutor explanations.', 'Comprueba lo aprendido con corrección inmediata, citas FCC y explicaciones del tutor.')}</span>
          </div>
        </div>
        <div className="radio-flow-step">
          <span className="radio-flow-num" aria-hidden="true">3</span>
          <div>
            <strong>{tr('Pass the official simulation', 'Aprueba el simulacro oficial')}</strong>
            <span>{tr(`Take ${pool.exam_questions}-question 1-per-group exams until you consistently beat ${pool.passing_score}/${pool.exam_questions}.`, `Haz simulacros de ${pool.exam_questions} preguntas hasta superar ${pool.passing_score}/${pool.exam_questions} con soltura.`)}</span>
          </div>
        </div>
      </div>
      <p className="small muted">{tr(
        `Errata applied: ${pool.errata}. Every subelement below includes a full bilingual Study Guide plus targeted drills.`,
        `Erratas aplicadas: ${pool.errata}. Cada subelemento incluye una guía bilingüe completa más práctica dirigida.`,
      )}</p>

      {pool.subelements.map((sub, idx) => {
        const k = radioSubKey(sub.id)
        const level = subLevel(sub.id)
        const best = progress[k]?.quiz_best ?? 0
        const current = summary.nextSub?.id === sub.id || (!summary.nextSub && idx === 0)
        const open = toggled[sub.id] ?? current
        const isFlagged = review.some(r => r.lesson_id === k)
        const label = subelementLabel(sub)[lang]

        return <section key={sub.id} className={`card unitcard${current ? ' current' : ''}`}>
          <h3>
            <button type="button" className="unithead" aria-expanded={open} aria-controls={`sub-${sub.id}`} onClick={() => setToggled({ ...toggled, [sub.id]: !open })}>
              <LevelMark level={level} />
              <span className="unitname">
                <span className="kicker">
                  {sub.id} · {sub.exam_questions} {tr('exam Qs', 'preg. en examen')} · {sub.pool_questions} {tr('in pool', 'en banco')}
                  {current && <span className="pill">{tr('Next up', 'Siguiente')}</span>}
                  {isFlagged && <span className="dtag flagtag"><Icon name="alert" size={12} /> {tr('Review', 'Repasar')}</span>}
                </span>
                <span className="unittitle">{label}</span>
                <span className="small muted">
                  <LevelLabel level={level} lang={lang} />{best > 0 ? ` · ${tr('Best drill', 'Mejor práctica')}: ${best}%` : ''}
                </span>
              </span>
              <span className="unitchev"><Icon name="chevron-down" size={22} /></span>
            </button>
          </h3>

          <div id={`sub-${sub.id}`} className="unitbody" hidden={!open}>
            <div className="radio-sub-actions">
              <button type="button" className="btn primary small" onClick={() => nav(`radio/${pool.id}/learn/${sub.id}`)}>
                <Icon name="book" size={15} /> {tr(`Read Study Guide${findRadioGuide(sub.id) ? ` (~${findRadioGuide(sub.id)!.minutes} min)` : ''}`, `Leer guía de estudio${findRadioGuide(sub.id) ? ` (~${findRadioGuide(sub.id)!.minutes} min)` : ''}`)}
              </button>
              <button type="button" className="btn small" onClick={() => nav(`radio/${pool.id}/drill/${sub.id}`)}>
                <Icon name="target" size={15} /> {tr(`Drill ${Math.min(12, sub.pool_questions)} Qs`, `Practicar ${Math.min(12, sub.pool_questions)} preg.`)}
              </button>
              {sub.pool_questions > 12 && <button type="button" className="btn small" onClick={() => nav(`radio/${pool.id}/drill/${sub.id}/all`)}>
                {tr(`Drill all ${sub.pool_questions}`, `Practicar todas (${sub.pool_questions})`)}
              </button>}
              <button type="button" className="btn ghost small" onClick={() => nav(`radio/${pool.id}/study/${sub.id}`)}>
                {tr('Browse Q&A', 'Ver banco')}
              </button>
            </div>

            <ol className="lessonlist">
              {sub.topics.map(g => {
                const gqs = groupQuestions(pool, g.group)
                const figs = [...new Set(gqs.map(q => q.figure).filter((f): f is string => !!f))]
                return <li key={g.group} className="radio-grouprow">
                  <span className="radio-gbadge">{g.group}</span>
                  <div className="radio-gmain">
                    <span className="radio-gtitle">{g.title}</span>
                    <span className="radio-gmeta">
                      <span>{gqs.length} {tr('questions (1 on exam)', 'preguntas (1 en examen)')}</span>
                      {figs.length > 0 && <span>· <Icon name="image" size={12} /> {figs.map(f => `Fig. ${f}`).join(', ')}</span>}
                    </span>
                  </div>
                  <div className="radio-gacts">
                    <button type="button" className="btn small" onClick={() => nav(`radio/${pool.id}/learn/${sub.id}/${g.group}`)}>
                      <Icon name="book" size={13} /> {tr('Learn', 'Estudiar')}
                    </button>
                    <button type="button" className="btn small" onClick={() => nav(`radio/${pool.id}/group/${g.group}`)}>
                      {tr('Drill', 'Practicar')}
                    </button>
                    <button type="button" className="btn ghost small" onClick={() => nav(`radio/${pool.id}/study/${g.group}`)}>
                      {tr('Pool', 'Banco')}
                    </button>
                  </div>
                </li>
              })}
            </ol>
          </div>
        </section>
      })}
    </section>
  </div>
}
