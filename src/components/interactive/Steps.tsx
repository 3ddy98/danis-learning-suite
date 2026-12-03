import { useState } from 'react'
import Icon from '../Icon'
import MathText from '../MathText'
import Feedback, { type Fb } from './Feedback'
import { useReport, type EngineProps } from './util'

/* Order of operations as an incomplete worked example: choose each next step and the expression rewrites itself. */
export default function Steps({ lang, finish, onState }: EngineProps) {
  const es = lang === 'es'
  const stages = [
    { expr: '3 + 4 × 2²', choices: [
      { label: es ? 'Suma primero: 3 + 4 = 7' : 'Add first: 3 + 4 = 7', why: es ? 'Sumar primero daría 28, la respuesta incorrecta clásica. La estructura manda: exponente → multiplicación → suma.' : 'Adding first would give 28, the classic wrong answer. Structure rules: exponent → multiplication → addition.' },
      { label: es ? 'Evalúa el exponente: 2² = 4' : 'Evaluate the exponent: 2² = 4', valid: true, why: es ? 'Los exponentes van antes que multiplicar y sumar.' : 'Exponents come before multiplication and addition.' },
      { label: es ? 'Multiplica primero: 4 × 2 = 8' : 'Multiply first: 4 × 2 = 8', why: es ? 'Casi: pero el exponente 2² se evalúa antes de esa multiplicación.' : 'Close: but the exponent 2² is evaluated before that multiplication.' },
    ] },
    { expr: '3 + 4 × 4', choices: [
      { label: es ? 'Suma: 3 + 4 = 7' : 'Add: 3 + 4 = 7', why: es ? 'La suma espera: aún queda una multiplicación.' : 'Addition waits: a multiplication is still pending.' },
      { label: es ? 'Multiplica: 4 × 4 = 16' : 'Multiply: 4 × 4 = 16', valid: true, why: es ? 'La multiplicación va antes que la suma.' : 'Multiplication comes before addition.' },
    ] },
    { expr: '3 + 16', choices: [
      { label: es ? 'Suma: 3 + 16 = 19' : 'Add: 3 + 16 = 19', valid: true, why: es ? 'Último paso. El orden correcto da 19; sumar primero habría dado 28.' : 'Final step. The correct order gives 19; adding first would have given 28.' },
    ] },
    { expr: '19', choices: [] },
  ]
  const [stage, setStage] = useState(0)
  const [fb, setFb] = useState<Fb>(null)
  const cur = stages[stage]
  useReport({ expression: cur.expr, stage }, onState)
  const choose = (c: { valid?: boolean; why: string }) => {
    setFb({ tone: c.valid ? 'good' : 'bad', text: c.why })
    if (!c.valid) return
    setStage(stage + 1)
    if (stage + 1 === stages.length - 1) finish()
  }
  return <div>
    <ol className="ia-log ia-rewrites" aria-label={es ? 'Reescrituras' : 'Rewrites'}>
      {stages.slice(0, stage).map(s => <li key={s.expr} className="muted"><MathText text={s.expr} /></li>)}
    </ol>
    <p className="ia-bigeq"><MathText text={stage ? `= ${cur.expr}` : cur.expr} /></p>
    {cur.choices.length > 0 && <div className="ia-choices" role="group" aria-label={es ? 'Elige el siguiente paso' : 'Choose the next step'}>
      {cur.choices.map(c => <button key={c.label} className="btn" onClick={() => choose(c)}>{c.label}</button>)}
    </div>}
    <p className="ia-sentence">{cur.choices.length
      ? (es ? 'Ejemplo resuelto incompleto: en cada etapa eliges el siguiente paso y la expresión se reescribe. Predecir el paso es como se aprende la estructura.' : 'An incomplete worked example: at each stage you choose the next step and the expression rewrites itself. Predicting the step is how the structure is learned.')
      : <><Icon name="check" size={16} /> {es ? 'Exponente → multiplicación → suma: 3 + 4 × 2² = 19.' : 'Exponent → multiplication → addition: 3 + 4 × 2² = 19.'}</>}</p>
    <Feedback fb={fb} />
  </div>
}
