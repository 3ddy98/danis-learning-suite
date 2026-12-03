import { useId, useRef, useState } from 'react'
import type { Interactive as I, Lang } from '../types'
import { t } from '../i18n'
import MathText from './MathText'
import Icon from './Icon'
import NumberLine from './interactive/NumberLine'
import Balance from './interactive/Balance'
import Graph from './interactive/Graph'
import Tiles from './interactive/Tiles'
import Budget from './interactive/Budget'
import Machine from './interactive/Machine'
import Steps from './interactive/Steps'
import Translate from './interactive/Translate'

/**
 * "Play & Explore": one engine per cfg.kind, built around the WWC algebra practice guide
 * (Resources/wwc_algebra_summary_072115.pdf):
 *  1. Worked / incomplete worked examples: the learner predicts the next step before it is revealed.
 *  2. Structure across representations: graphic, symbols, numbers and a plain-language sentence stay
 *     on screen together, linked, with precise language ("subtract 5 from both sides", never "move the 5 over").
 *  3. Reflective prompts: "What are you trying to find?" precedes manipulation.
 * Every engine has the same order: goal, reflection, the manipulable, the linked sentence, feedback, hint.
 */
const ENGINES = { numberline: NumberLine, balance: Balance, graph: Graph, tiles: Tiles, budget: Budget, machine: Machine, steps: Steps, translate: Translate }

interface Props {
  cfg: I; lang: Lang; onComplete: () => void; onState: (s: unknown) => void
  doneText?: string // replaces "Goal met! The quiz is unlocked." where there is no quiz (landing demo)
}

export default function Interactive(props: Props) {
  // A different lesson gets a fresh engine and a fresh goal state.
  return <Shell key={props.cfg.goal.en} {...props} />
}

function Shell({ cfg, lang, onComplete, onState, doneText }: Props) {
  const es = lang === 'es'
  const [done, setDone] = useState(false)
  const [run, setRun] = useState(0)
  const [showHint, setShowHint] = useState(false)
  const fired = useRef(false)
  const hintId = useId()
  const finish = () => {
    if (fired.current) return
    fired.current = true
    setDone(true)
    onComplete()
  }
  const Engine = ENGINES[cfg.kind] ?? Machine

  return <section className={`card interactive${done ? ' is-done' : ''}`}>
    <h3 className="ia-goal"><MathText text={cfg.goal[lang]} /></h3>
    <p className="ia-reflect">
      <strong>{es ? 'Antes de tocar nada' : 'Before you touch anything'}:</strong>{' '}
      {es ? '¿qué estás tratando de encontrar y cómo se verá la respuesta?' : 'what are you trying to find, and what will the answer look like?'}
    </p>
    <Engine key={run} cfg={cfg} lang={lang} finish={finish} onState={onState} />
    <div aria-live="polite">
      {done && <div className="ia-success">
        <svg className="ia-check" viewBox="0 0 40 40" aria-hidden="true">
          <circle cx="20" cy="20" r="17" />
          <path d="M12 20.5l5.5 5.5L28.5 14" />
        </svg>
        <p><strong>{doneText ?? t(lang, 'goalMet')}</strong>{' '}
          {es ? 'Tus pasos quedan arriba como una solución resuelta. Empieza de nuevo para probar otro camino.' : 'Your moves stay above as a worked solution. Start over to try another path.'}</p>
        <button className="btn small ghost" onClick={() => setRun(run + 1)}>
          <Icon name="refresh" /> {es ? 'Empezar de nuevo' : 'Start over'}
        </button>
      </div>}
    </div>
    <div className="ia-hint">
      <button className="btn small" aria-expanded={showHint} aria-controls={hintId} onClick={() => setShowHint(!showHint)}>
        <Icon name="bulb" /> {t(lang, 'hint')}
      </button>
      <div id={hintId}>{showHint && <p className="callout"><MathText text={cfg.hint[lang]} /></p>}</div>
    </div>
  </section>
}
