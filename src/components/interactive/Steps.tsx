import { useState } from 'react'
import type { Example } from '../../types'
import Icon from '../Icon'
import MathText from '../MathText'
import Feedback, { type Fb } from './Feedback'
import { useReport, type EngineProps } from './util'
import Ladder from '../ops/Ladder'
import OpChip from '../ops/OpChip'
import MoveChoices from '../ops/MoveChoices'
import Announce from '../ops/Announce'
import { moveChoices } from '../ops/logic'
import SceneView from '../scene/SceneView'

/* Expression Lab: a worked example the learner drives. Each move is either a tap on the part of the line to work on
   (a step's `parts`, its `focus` the right one) or a pick among move chips (its `do` and `alts`). A wrong part or chip
   shakes and names the rule (the matching alt's `why`). The ladder is the move log; the step's picture sits beside it.
   Config { example } or { examples } (played one after another). */
export default function Steps({ cfg, lang, finish, onState }: EngineProps) {
  const p = cfg.params
  const list = ((Array.isArray(p.examples) ? p.examples : [p.example]) as (Example | undefined)[]).filter(e => !!e?.steps?.length) as Example[]
  const [j, setJ] = useState(0)
  if (!list.length) return null
  const last = j === list.length - 1
  return <Play key={j} ex={list[j]} lang={lang} onState={onState} onDone={last ? finish : undefined}
    next={last ? undefined : () => setJ(j + 1)} of={list.length > 1 ? [j + 1, list.length] : undefined} />
}

function Play({ ex, lang, onState, onDone, next: nextExample, of }: {
  ex: Example; lang: EngineProps['lang']; onState: EngineProps['onState']; onDone?: () => void; next?: () => void; of?: [number, number]
}) {
  const es = lang === 'es'
  const steps = ex.steps, n = steps.length
  const [i, setI] = useState(0)
  const [fb, setFb] = useState<Fb>(null)
  const [shake, setShake] = useState<string | null>(null)
  const [said, say] = useState('')
  const done = i === n
  useReport({ expression: i ? steps[i - 1].math : ex.start, movesDone: i, done, example: of?.[0] }, onState)

  const step = steps[i]
  const next = () => {
    const k = i + 1, s = steps[i]
    setI(k)
    setFb({ tone: 'good', text: <MathText text={s.why[lang]} /> })
    say(`${es ? 'Paso' : 'Step'} ${k}: ${s.do[lang]}. ${es ? 'Ahora' : 'Now'}: ${s.math}`)
    if (k === n) onDone?.()
  }
  // A wrong part maps to the alt at the same place among the wrong parts.
  const pickPart = (part: string) => {
    if (part === step.focus) return next()
    const alt = step.alts?.[step.parts!.filter(p => p !== step.focus).indexOf(part)]
    setFb({ tone: 'bad', text: alt
      ? <><strong><MathText text={alt.do[lang]} /></strong>{'. '}<MathText text={alt.why[lang]} /></>
      : (es ? `${part} todavía no: busca lo que va primero.` : `Not ${part} yet: look for what comes first.`) })
    setShake(part)
    setTimeout(() => setShake(null), 400)
  }

  const scene = [ex.scene, ...steps.slice(0, i).map(s => s.scene)].filter(Boolean).pop()
  const others = [...steps.slice(i + 1), ...steps.slice(0, i)].map(s => s.do)
  return <div className="ops-lab">
    {of && <p className="ops-logtitle">{es ? `Expresión ${of[0]} de ${of[1]}` : `Expression ${of[0]} of ${of[1]}`}</p>}
    <div className="ops-stage">
      <div className="ops-stage-work">
        <p className="ops-logtitle">{es ? 'Tus pasos' : 'Your moves'}</p>
        {!done && step.parts && <p className="ops-how ops-prompt">{es ? 'Toca la parte que se calcula primero.' : 'Tap the part to work out first.'}</p>}
        <Ladder start={ex.start} steps={steps.slice(0, i)} lang={lang} check={done ? ex.check : null}
          parts={done ? undefined : step.parts} onPart={pickPart} shake={shake} label={es ? 'Tus pasos' : 'Your moves'} />
        {done && <>
          <p className="ops-answer"><strong>{es ? 'Respuesta: ' : 'Answer: '}</strong><MathText text={ex.answer[lang]} /></p>
          <p className="ops-logtitle ops-did">{es ? 'Lo que hiciste' : 'What you did'}</p>
          <ol className="xp-path">{steps.map((s, k) => <li key={k}><OpChip step={s} lang={lang} small /></li>)}</ol>
        </>}
      </div>
      {scene && <div className="ops-stage-pic"><SceneView scene={scene} lang={lang} caption /></div>}
    </div>
    {!done && !step.parts && <MoveChoices key={i} choices={moveChoices(step, others)} lang={lang} onRight={next}
      prompt={i === 0 ? (es ? '¿Cuál es el primer paso?' : 'What is the first move?') : (es ? '¿Cuál es el siguiente paso?' : 'What is the next move?')} />}
    <Feedback fb={fb} />
    {done && nextExample && <button type="button" className="btn primary" onClick={nextExample}>
      {es ? 'Siguiente' : 'Next'} <Icon name="arrow-right" size={16} />
    </button>}
    <Announce text={said} />
  </div>
}
