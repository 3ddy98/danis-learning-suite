import { useState } from 'react'
import Icon from '../Icon'
import Feedback, { type Fb } from './Feedback'
import { num, str, useReport, type EngineProps } from './util'

/* Function machine: predict the output, then name the rule; the growth variant multiplies by 1.05 a year. */
const NEED = 3 // correct predictions before the rule can be named (the lesson goal says three)
const round2 = (v: number) => Math.round(v * 100) / 100

export default function Machine({ cfg, lang, finish, onState }: EngineProps) {
  const p = cfg.params
  const es = lang === 'es'
  const growth = str(p.rule) === 'growth'
  const a = num(p.a, 3), b = num(p.b, 2)
  const [input, setInput] = useState(1)
  const [predicted, setPredicted] = useState<number | null>(null)
  const [history, setHistory] = useState<{ x: number; y: number }[]>([])
  const [fb, setFb] = useState<Fb>(null)
  useReport({ input, predicted, history }, onState)

  const out = growth ? round2(100 * Math.pow(1.05, input)) : a * input + b
  const show = (v: number) => (growth ? `$${v.toFixed(2)}` : String(v))
  const options = [...new Set(growth ? [out, 100 + 5 * input, round2(out * 1.1)] : [out, out + a, out - b > 0 ? out - b : out + 5])].sort((x, y) => x - y)
  const rules = growth
    ? [{ label: es ? '+ $5 cada año' : '+ $5 each year' }, { label: es ? '× 1.05 cada año' : '× 1.05 each year', ok: true }, { label: es ? '× 5 cada año' : '× 5 each year' }]
    : [{ label: `${b}x + ${a}` }, { label: `${a}x + ${b}`, ok: true }, { label: `${a}x − ${b}` }]
  const xName = growth ? (es ? 'Años' : 'Years') : 'x'

  const predict = (v: number) => {
    setPredicted(v)
    if (v === out) {
      setHistory([...history.filter(h => h.x !== input), { x: input, y: out }].sort((m, n) => m.x - n.x))
      setFb({ tone: 'good', text: growth
        ? (es ? `Correcto: $100 × 1.05^${input} = ${show(out)}.` : `Correct: $100 × 1.05^${input} = ${show(out)}.`)
        : (es ? `Correcto: ${a} × ${input} + ${b} = ${out}. Primero multiplica, luego suma.` : `Correct: ${a} × ${input} + ${b} = ${out}. Multiply first, then add.`) })
    } else setFb({ tone: 'bad', text: es ? 'Esa predicción no coincide. Mira la tabla: busca un patrón que funcione en todas las filas.' : 'That prediction does not match. Look at the table: find a pattern that works for every row.' })
  }
  const name = (ok?: boolean) => {
    if (!ok) setFb({ tone: 'bad', text: es ? 'Esa regla no encaja en todas las filas. Pruébala con cada entrada de la tabla.' : 'That rule does not fit every row. Try it on each input in the table.' })
    else if (history.length < NEED) setFb({ tone: 'info', text: es ? `Buena idea. Predice ${NEED - history.length} salida(s) más con otras entradas para probar la regla en cada fila.` : `Good thinking. Predict ${NEED - history.length} more output(s) with other inputs, so you can test the rule on every row.` })
    else {
      setFb({ tone: 'good', text: es ? 'Correcto: esa regla funciona en todas las filas de la tabla.' : 'Correct: that rule works for every row of the table.' })
      finish()
    }
  }

  return <div>
    <div className="ia-machine">
      <label className="ia-io">
        <span className="ia-iolabel">{es ? 'Entrada' : 'Input'} ({xName})</span>
        <strong>{input}</strong>
        <input type="range" min={growth ? 0 : 1} max={growth ? 10 : 6} step={1} value={input} onChange={e => { setInput(+e.target.value); setPredicted(null) }} />
      </label>
      <Icon name="arrow-right" size={28} />
      <div className="ia-io rule"><span className="ia-iolabel">{es ? 'Regla' : 'Rule'}</span><strong>{growth ? (es ? '× 1.05 / año' : '× 1.05 / year') : '?'}</strong></div>
      <Icon name="arrow-right" size={28} />
      <div className="ia-io"><span className="ia-iolabel">{es ? 'Salida' : 'Output'}</span><strong>{predicted === out ? show(out) : '?'}</strong></div>
    </div>
    <p className="ia-sentence">{growth
      ? (es ? 'Predice el saldo: ¿sumar $5 cada año o multiplicar por 1.05? La multiplicación repetida crece cada vez más rápido.' : 'Predict the balance: add $5 each year, or multiply by 1.05? Repeated multiplication grows faster and faster.')
      : (es ? 'Predice la salida antes de revelarla. Compara entrada y salida en la tabla: ¿qué les pasa a todos los valores?' : 'Predict the output before revealing it. Compare input and output in the table: what happens to every value?')}</p>
    <div className="ia-choices" role="group" aria-label={es ? 'Predice la salida' : 'Predict the output'}>
      {options.map(v => <button key={v} className="btn" aria-pressed={predicted === v} onClick={() => predict(v)}>{show(v)}</button>)}
    </div>
    {history.length > 0 && <table className="table ia-table">
      <tbody>
        <tr><th scope="row">{xName}</th>{history.map(h => <td key={h.x}>{h.x}</td>)}</tr>
        <tr><th scope="row">{growth ? '$' : 'y'}</th>{history.map(h => <td key={h.x}>{show(h.y)}</td>)}</tr>
      </tbody>
    </table>}
    <p className="ia-sentence">{es ? `Ahora nombra la regla (la que funciona en todas las filas). Predicciones correctas: ${history.length} de ${NEED}.` : `Now name the rule (the one that works for every row). Correct predictions: ${history.length} of ${NEED}.`}</p>
    <div className="ia-choices" role="group" aria-label={es ? 'Nombra la regla' : 'Name the rule'}>
      {rules.map(r => <button key={r.label} className="btn" onClick={() => name(r.ok)}>{r.label}</button>)}
    </div>
    <Feedback fb={fb} />
  </div>
}
