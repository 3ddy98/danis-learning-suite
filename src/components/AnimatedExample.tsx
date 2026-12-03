import { useEffect, useMemo, useState } from 'react'
import { MathJax } from 'better-react-mathjax'
import type { Lang, LText } from '../types'
import MathText from './MathText'
import Icon from './Icon'
import { lineParts, nextChoices } from './lesson/logic'

export interface AnimStep { title: LText; math: string; why?: LText }
export interface AnimExample { title: LText; steps: AnimStep[]; answer?: LText }

/** One example line, token by token: maths typeset by MathJax, prose in the reading font, new terms in amber. */
function Line({ text, prev, ghost = false }: { text: string; prev: string | null; ghost?: boolean }) {
  const parts = useMemo(() => lineParts(text, prev), [text, prev])
  return <div className={`exmath ${ghost ? 'ghost' : 'current'}`}>
    {parts.map((p, k) => <span key={k} className={p.moved && !ghost ? 'extok moved' : 'extok'}>
      {p.tex === null ? p.text : <MathJax inline dynamic>{`\\(${p.tex}\\)`}</MathJax>}
    </span>)}
  </div>
}

/**
 * A worked example revealed step by step. Before each new step the learner predicts what comes next
 * (the real step's title against two distractors from `pool`), or skips with "just show me"; Play runs
 * through the remaining steps on its own. Give it a `key` per example so its state resets.
 */
export default function AnimatedExample({ example, lang, pool = [] }: { example: AnimExample; lang: Lang; pool?: LText[] }) {
  const es = lang === 'es'
  const steps = example.steps
  const last = steps.length - 1
  const [i, setI] = useState(0)
  const [seen, setSeen] = useState(0) // furthest step revealed so far
  const [playing, setPlaying] = useState(false)
  const [wrong, setWrong] = useState<string[]>([])
  const [called, setCalled] = useState(false) // the current step was predicted correctly

  const show = (n: number, predicted = false) => {
    setI(n)
    setSeen(s => Math.max(s, n))
    setWrong([])
    setCalled(predicted)
  }

  const running = playing && i < last
  useEffect(() => {
    if (!running) return
    const id = setTimeout(() => show(i + 1), 3200)
    return () => clearTimeout(id)
  }, [running, i])

  const titles = useMemo(() => steps.map(s => s.title), [steps])
  const choices = useMemo(() => i < last ? nextChoices(titles, i + 1, pool, lang) : [], [titles, i, last, pool, lang])
  const predicting = !running && i === seen && choices.length > 0

  const prev = i > 0 ? steps[i - 1] : null
  const cur = steps[i]
  const label = (n: number) => steps[n].title[lang] || (es ? 'Paso' : 'Step')
  const showAnswer = i === last && example.answer && !cur.math.replace(/\s/g, '').includes(example.answer[lang].replace(/\s/g, ''))
  const hasMoved = useMemo(() => !!prev && lineParts(cur.math, prev.math).some(p => p.moved), [cur, prev])

  return <div className="animex">
    <h3 className="extitle"><MathText text={example.title[lang]} /></h3>
    <div className="exdots" role="group" aria-label={es ? 'Pasos del ejemplo' : 'Example steps'}>
      {steps.map((_s, n) => <button key={n} type="button" className={`exdot ${n === i ? 'on' : ''} ${n < i ? 'done' : ''}`}
        aria-current={n === i ? 'step' : undefined} disabled={n > seen}
        aria-label={`${es ? 'Paso' : 'Step'} ${n + 1}`} onClick={() => { setPlaying(false); show(n) }}>{n + 1}</button>)}
    </div>

    <div className="exstage" aria-live="polite">
      {prev && <div className="exghost">
        <span className="exlabel">{i}. <MathText text={label(i - 1)} /></span>
        <Line text={prev.math} prev={null} ghost />
        <Icon name="chevron-down" size={18} />
      </div>}
      <p className="exlabel cur">
        {i + 1}. <MathText text={label(i)} />
        {called && <span className="excalled"><Icon name="check" size={16} /> {es ? 'Lo anticipaste' : 'You called it'}</span>}
      </p>
      <Line key={i} text={cur.math} prev={prev?.math ?? null} />
      {cur.why?.[lang] && <p className="exwhy"><strong>{es ? '¿Por qué este paso? ' : 'Why this step? '}</strong><MathText text={cur.why[lang]} /></p>}
      {showAnswer && <p className="exanswer"><strong>{es ? 'Respuesta: ' : 'Answer: '}</strong><MathText text={example.answer![lang]} /></p>}
    </div>
    {hasMoved && <p className="muted small exlegend">{es ? 'En ámbar: lo que cambió respecto a la línea anterior.' : 'In amber: what changed from the line above.'}</p>}

    {predicting && <div className="expredict" role="group" aria-labelledby="expq">
      <p id="expq" className="expq">{es ? '¿Qué viene ahora?' : 'What comes next?'}</p>
      <div className="expchoices">
        {choices.map(c => {
          const no = wrong.includes(c[lang])
          return <button key={c[lang]} type="button" className={`btn expchoice ${no ? 'no' : ''}`} disabled={no}
            onClick={() => c === titles[i + 1] ? show(i + 1, true) : setWrong([...wrong, c[lang]])}>
            {no && <Icon name="x" size={16} />}<MathText text={c[lang]} />
          </button>
        })}
      </div>
      {wrong.length > 0 && <p className="exnudge" role="status">{es
        ? 'Ese todavía no. Vuelve a mirar la línea de arriba y piensa qué necesita ahora.'
        : 'Not that one yet. Look again at the line above and think about what it needs now.'}</p>}
      <button type="button" className="link small" onClick={() => show(i + 1)}>{es ? 'Solo muéstramelo' : 'Just show me'}</button>
    </div>}

    <div className="row excontrols">
      <button type="button" className="btn small" disabled={i === 0} onClick={() => { setPlaying(false); show(i - 1) }}>
        <Icon name="arrow-left" size={16} /> {es ? 'Paso anterior' : 'Previous step'}
      </button>
      {!predicting && i < last && <button type="button" className="btn small" onClick={() => { setPlaying(false); show(i + 1) }}>
        {es ? 'Paso siguiente' : 'Next step'} <Icon name="arrow-right" size={16} />
      </button>}
      <button type="button" className="btn small ghost" onClick={() => { if (i >= last) show(0); setPlaying(!running) }}>
        {!running && <Icon name={i >= last ? 'refresh' : 'play'} size={16} />}
        {running ? (es ? 'Pausar' : 'Pause') : i >= last ? (es ? 'Ver de nuevo' : 'Replay') : (es ? 'Reproducir el resto' : 'Play the rest')}
      </button>
    </div>
  </div>
}
