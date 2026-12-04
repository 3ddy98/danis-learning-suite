import { useState } from 'react'
import { L, type Lang, type LText, type Scene } from '../../types'
import Icon from '../Icon'
import type { Fb } from './Feedback'
import { useReport, type EngineProps } from './util'
import type { Move } from '../ops/Ladder'
import MoveChoices from '../ops/MoveChoices'
import Maths from '../ops/Maths'
import SceneView from '../scene/SceneView'
import { num } from '../scene/logic'
import { cardMiss, frac, machineConfig, matches, nthRules, opText, ruleAt, ruleMiss, ruleText, run, sameRule, stepCards, stepOp, sub, sup, term,
  type MachineConfig, type MachineSpec, type Op } from '../scene/lineLogic'
import { parseNumber } from '../../assessmentLogic'
import Lab from './line/Lab'
import { Cards, Pipe, Predict } from './machine/Pipe'

/* Function Machine: the learner builds the pipeline from op cards and runs values through it; every value in between
   is shown (1 → ×3 → 3 → +2 → 5) and every run goes into the move log.
   - discover, notation: feed a mystery machine, predict three outputs, then build it from the cards and test it.
   - relation: feed three machines (one input twice), then label each one a function or not; the mapping flags an
     input with two outputs.
   - sequence, power, growth: one step machine run again and again (+d, ×r, ÷base, ×(1 + rate)); predict each value,
     then (sequence) choose the nth-term rule and, with `classify`, label two tables linear or exponential.
   Config: docs/BUILD-PLAN.md section 6, read by machineConfig. */

type Props = { lang: Lang; finish: () => void; onState: (s: unknown) => void }
type Of<M extends MachineConfig['mode']> = Extract<MachineConfig, { mode: M }>
type Step = Move & { do: LText }

export default function Machine({ cfg, lang, finish, onState }: EngineProps) {
  const [c] = useState(() => machineConfig(cfg.params))
  const p = { lang, finish, onState }
  return c.mode === 'relation' ? <Relation c={c} {...p} /> : 'ops' in c ? <Discover c={c} {...p} /> : <Repeat c={c} {...p} />
}

const opName = (o: Op, es: boolean) => {
  const k = num(o[1])
  switch (o[0]) {
    case '+': return es ? `sumar ${k}` : `add ${k}`
    case '−': return es ? `restar ${k}` : `subtract ${k}`
    case '×': return es ? `multiplicar por ${k}` : `multiply by ${k}`
    case '÷': return es ? `dividir entre ${k}` : `divide by ${k}`
    default: return es ? `elevar a ${k}` : `raise to the power ${k}`
  }
}
/** A run written out: 2 → ×3 → 6 → +3 → 9. */
const travel = (ops: Op[], x: number, show = num) => run(ops, x).map((v, i) => (i ? `${opText(ops[i - 1])} → ${show(v)}` : show(v))).join(' → ')
const announce = (es: boolean, m: Step, lang: Lang) => `${m.do[lang]}. ${es ? 'Ahora' : 'Now'}: ${m.math}.`

/** An input stepper over a list of allowed values. */
function Pick({ label, list, v, set }: { label: string; list: number[]; v: number; set: (v: number) => void }) {
  const i = list.indexOf(v)
  return <span className="lm-nudge" role="group" aria-label={label}>
    <span className="lm-nudgelabel">{label}</span>
    <button type="button" className="btn small" disabled={i <= 0} onClick={() => set(list[i - 1])} aria-label={`${label}: −`}><Icon name="arrow-left" size={16} /></button>
    <span className="lm-nudgev" aria-live="polite">{num(v)}</span>
    <button type="button" className="btn small" disabled={i >= list.length - 1} onClick={() => set(list[i + 1])} aria-label={`${label}: +`}><Icon name="arrow-right" size={16} /></button>
  </span>
}

/* ---------- discover, notation: find the mystery machine, then build it ---------- */

const NEED = 3
const INPUTS = Array.from({ length: 16 }, (_, i) => i - 5)

function Discover({ c, lang, finish, onState }: Props & { c: Of<'discover' | 'notation'> }) {
  const es = lang === 'es'
  const f = c.name
  const [x, setX] = useState(1)
  const [runs, setRuns] = useState<{ x: number; y: number; hit: boolean }[]>([])
  const [slots, setSlots] = useState<(number | null)[]>(c.ops.map(() => null))
  const [built, setBuilt] = useState(false)
  const [tried, setTried] = useState<{ x: number; key: number } | null>(null) // an input sent through the learner's machine
  const [fb, setFb] = useState<Fb>(null)
  const [said, setSaid] = useState('')
  const out = (v: number) => run(c.ops, v).at(-1)!
  const hits = runs.filter(r => r.hit).length
  const mine = slots.map(i => (i === null ? null : c.cards[i]))
  const rule = ruleText(c.ops)
  const line = (v: number, y: number) => (f ? `${f}(${num(v)}) = ${num(y)}` : `${num(v)} → ${num(y)}`)
  useReport({ mode: c.mode, runs, correctPredictions: hits, slots: mine.map(o => (o ? opText(o) : null)), built }, onState)

  const refuse = (text: string) => { setFb({ tone: 'bad', text }); return false }
  const feed = (guess: string) => {
    if (built) return false
    if (runs.some(r => r.x === x)) return refuse(es ? `Ya sabes que ${line(x, out(x))}. Prueba una entrada nueva.` : `You already know ${line(x, out(x))}. Try a new input.`)
    const y = out(x), typed = guess.trim() !== '', hit = typed && matches(guess, y)
    const next = [...runs, { x, y, hit }], n = next.filter(r => r.hit).length
    setRuns(next)
    setX(INPUTS.find(v => v > x && !next.some(r => r.x === v)) ?? INPUTS.find(v => !next.some(r => r.x === v)) ?? x)
    setSaid(`${es ? 'Entra' : 'In goes'} ${num(x)}, ${es ? 'sale' : 'out comes'} ${num(y)}: ${line(x, y)}.`)
    const left = n < NEED ? (es ? ` Predicciones correctas: ${n} de ${NEED}.` : ` Correct predictions: ${n} of ${NEED}.`) : (es ? ' Ya puedes armar la máquina con las tarjetas.' : ' Now build the machine from the cards.')
    setFb(!typed ? { tone: 'info', text: (es ? `Sale ${num(y)}. La próxima vez escribe antes tu predicción: tres aciertos desbloquean la construcción.` : `Out comes ${num(y)}. Next time, type your prediction first: three right ones unlock the build.`) }
      : hit ? { tone: 'good', text: (es ? `¡Bien predicho! ${line(x, y)}.` : `Well predicted: ${line(x, y)}.`) + left }
        : { tone: 'bad', text: (es ? `Predijiste ${guess.trim()}, pero salió ${num(y)}.` : `You predicted ${guess.trim()}, but out came ${num(y)}.`) + left })
    return true
  }
  const place = (slot: number, card: number) => { setFb(null); setTried(null); setSlots(slots.map((s, i) => (i === slot ? card : s === card ? null : s))) }
  const pick = (card: number) => { const i = slots.indexOf(null); if (i >= 0) place(i, card) }
  const test = () => {
    if (hits < NEED) return refuse(es ? `Primero acierta ${NEED} predicciones (llevas ${hits}): así sabrás qué hace la máquina.` : `First get ${NEED} predictions right (you have ${hits}), so you know what the machine does.`)
    if (mine.some(o => !o)) return refuse(es ? 'Pon una tarjeta en cada casilla.' : 'Put a card in every slot.')
    const ops = mine as Op[], miss = runs.find(r => Math.abs(run(ops, r.x).at(-1)! - r.y) > 1e-9)
    if (miss) {
      setTried({ x: miss.x, key: (tried?.key ?? 0) + 1 })
      return refuse(es ? `Tu máquina convierte ${num(miss.x)} en ${num(run(ops, miss.x).at(-1)!)} (${travel(ops, miss.x)}), pero ${line(miss.x, miss.y)}.` : `Your machine turns ${num(miss.x)} into ${num(run(ops, miss.x).at(-1)!)} (${travel(ops, miss.x)}), but ${line(miss.x, miss.y)}.`)
    }
    if (!sameRule(ops, c.ops, INPUTS)) return refuse(es ? 'Tu máquina encaja con todas las filas, pero no con otras entradas. Dale más entradas a la máquina misteriosa.' : 'Your machine fits every row, but not other inputs. Feed the mystery machine more inputs.')
    const last = runs[runs.length - 1]
    setBuilt(true); setFb({ tone: 'good', text: <>{es ? 'Tu máquina da la misma salida que la misteriosa en cada fila: ' : 'Your machine gives the same output as the mystery one on every row: '}<span className="nowrap"><Maths text={`${f ? `${f}(x)` : 'y'} = ${rule}`} />.</span></> })
    setTried({ x: last.x, key: (tried?.key ?? 0) + 1 })
    setSaid(`${es ? 'La regla' : 'The rule'}: ${f ? `${f}(x)` : 'y'} = ${rule}. ${es ? 'Comprobación' : 'Check'}: ${check.math}.`)
    finish()
    return true
  }
  const rewind = (k: number) => { setRuns(runs.slice(0, k)); setFb(null); setSaid(es ? 'Paso deshecho.' : 'Move undone.') }

  const steps: Step[] = runs.map(r => ({ op: 'substitute', do: L(`Put in ${num(r.x)}`, `Mete ${num(r.x)}`), math: line(r.x, r.y) }))
  if (built) steps.push({ op: 'rewrite', do: L('Build the machine from the cards', 'Arma la máquina con las tarjetas'), math: `${f ? `${f}(x)` : 'y'} = ${rule}` })
  const last = runs.at(-1)
  const check = { math: last ? `${ruleAt(rule, last.x)} = ${num(last.y)}` : '' } // f(4) = 4(4) − 3 = 13 wraps in the 267px ladder at 1440
  const shownX = tried?.x ?? null
  const table: Scene = { kind: 'table', head: ['x', f ? `${f}(x)` : 'y'], rows: runs.map(r => [num(r.x), num(r.y)]),
    focus: tried && !built ? { row: runs.findIndex(r => r.x === tried.x) } : undefined }

  return <Lab lang={lang} start={f ? `${f}(x) = ?` : 'y = ?'} steps={steps} check={built ? check : null} onRewind={built ? undefined : rewind} fb={fb} said={said}
    pic={<>
      <p className="lm-label">{es ? 'Máquina misteriosa' : 'Mystery machine'}{f && <> <strong>{f}</strong></>}</p>
      <Pipe key={runs.length} hidden name={f || '?'} values={last ? [num(last.x), num(last.y)] : [null, null]} ops={[]}
        label={last ? line(last.x, last.y) : (es ? 'Máquina misteriosa, todavía sin entradas' : 'Mystery machine, no inputs yet')} />
      {runs.length > 0 && <SceneView scene={table} lang={lang} />}
      <p className="lm-label">{es ? 'Tu máquina' : 'Your machine'}</p>
      <Pipe runKey={tried?.key} values={shownX === null || mine.some(o => !o) ? [null, ...mine.map(() => null)] : run(mine as Op[], shownX).map(v => num(v))} ops={mine}
        bad={!built && tried !== null} onSlot={built ? undefined : i => place(i, -1)} onDrop={built ? undefined : place}
        slotName={i => `${es ? 'Casilla' : 'Slot'} ${i + 1}${mine[i] ? `: ${opText(mine[i]!)}${es ? ', toca para quitarla' : ', tap to take it out'}` : (es ? ', vacía' : ', empty')}`}
        label={shownX === null ? (es ? 'Tu máquina' : 'Your machine') : travel(mine as Op[], shownX)} />
    </>}
    tools={!built && <>
      <p className="ops-how lm-task"><strong>{hits < NEED
        ? (es ? `Elige una entrada, escribe qué crees que saldrá y pruébala. Predicciones correctas: ${hits} de ${NEED}.` : `Choose an input, type what you think will come out, and run it. Correct predictions: ${hits} of ${NEED}.`)
        : (es ? 'Arma la máquina: toca o arrastra las tarjetas a las casillas, en orden, y pruébala.' : 'Build the machine: tap or drag the cards into the slots, in order, then test it.')}</strong></p>
      <div className="ops-tool lm-center">
        <Pick label={es ? 'Entrada' : 'Input'} list={INPUTS} v={x} set={v => { setX(v); setFb(null) }} />
      </div>
      <Predict label={es ? `Tu predicción de ${f ? `${f}(${num(x)})` : 'la salida'}` : `Your prediction for ${f ? `${f}(${num(x)})` : 'the output'}`} button={es ? 'Meter' : 'Run it'} onTry={feed} optional />
      <Cards cards={c.cards} used={slots.filter((s): s is number => s !== null)} onPick={pick} label={es ? 'Tarjetas' : 'Cards'} name={o => `${es ? 'Tarjeta' : 'Card'} ${opText(o)}: ${opName(o, es)}`} />
      <div className="ops-tool lm-center">
        <button type="button" className="btn small" disabled={!slots.some(s => s !== null)} onClick={() => { setSlots(slots.map(() => null)); setTried(null); setFb(null) }}>{es ? 'Vaciar' : 'Clear'}</button>
        <button type="button" className="btn small primary" onClick={test}>{es ? 'Probar mi máquina' : 'Test my machine'}</button>
      </div>
    </>} />
}

/* ---------- relation: function or not ---------- */

const SQUARES = [0, 1, 4, 9, 16, 25], SMALL = Array.from({ length: 10 }, (_, i) => i - 3)
const NAMES = 'ABCDEF'
type Ev = { m: number; x: number; y: number } | { m: number; yes: boolean }

function Relation({ c, lang, finish, onState }: Props & { c: Of<'relation'> }) {
  const es = lang === 'es'
  const ms = c.machines
  const [at, setAt] = useState(0)
  const [x, setX] = useState<number[]>(ms.map(m => ('multi' in m ? 9 : 1)))
  const [log, setLog] = useState<Ev[]>([]) // every feed and every label, in order
  const [fb, setFb] = useState<Fb>(null)
  const [said, setSaid] = useState('')
  const runs = log.filter((e): e is Extract<Ev, { x: number }> => 'x' in e)
  const labels = ms.map((_, i) => log.find((e): e is Extract<Ev, { yes: boolean }> => 'yes' in e && e.m === i)?.yes ?? null)
  const done = labels.every(l => l !== null)
  const name = (i: number) => `${es ? 'Máquina' : 'Machine'} ${NAMES[i]}`
  const of = (i: number) => runs.filter(r => r.m === i)
  const mine = of(at)
  useReport({ mode: 'relation', machine: NAMES[at], runs: runs.map(r => `${NAMES[r.m]}: ${r.x} → ${r.y}`), labels }, onState)

  const outOf = (m: MachineSpec, v: number, before: number) => ('multi' in m ? (before % 2 ? -1 : 1) * Math.sqrt(v) : 'const' in m ? m.const : run(m.ops, v).at(-1)!)
  // An input seen with two different outputs.
  const two = (rs: typeof runs) => rs.find(r => rs.some(q => q.x === r.x && q.y !== r.y))
  const outsOf = (rs: typeof runs, v: number) => [...new Set(rs.filter(r => r.x === v).map(r => num(r.y)))]
  const step = (e: Ev): Step => {
    if ('x' in e) return { op: 'substitute', do: L(`${NAMES[e.m]}: put in ${num(e.x)}`, `${NAMES[e.m]}: mete ${num(e.x)}`), math: `${num(e.x)} → ${num(e.y)}` }
    const m = ms[e.m], t = two(of(e.m))
    return {
      op: 'check', do: e.yes ? L(`${NAMES[e.m]} is a function`, `${NAMES[e.m]} es una función`) : L(`${NAMES[e.m]} is not a function`, `${NAMES[e.m]} no es una función`),
      math: 'multi' in m ? (t ? outsOf(of(e.m), t.x).map(y => `${num(t.x)} → ${y}`).join(' | ') : 'x → ±√x') : `y = ${'const' in m ? num(m.const) : ruleText(m.ops)}`,
    }
  }

  const feed = () => {
    const v = x[at], y = outOf(ms[at], v, mine.filter(r => r.x === v).length)
    setLog([...log, { m: at, x: v, y }])
    setFb(null)
    setSaid(`${name(at)}: ${es ? 'entra' : 'in goes'} ${num(v)}, ${es ? 'sale' : 'out comes'} ${num(y)}.`)
  }
  const label = (yes: boolean) => {
    const m = ms[at], t = two(mine), fn = !('multi' in m)
    const refuse = (text: string) => setFb({ tone: 'bad', text })
    const pairs = mine.map(r => `${num(r.x)} → ${num(r.y)}`).join(', ')
    if (yes && !fn) return refuse(t
      ? (es ? `${num(t.x)} dio ${outsOf(mine, t.x).join(' y ')}: una entrada, dos salidas.` : `${num(t.x)} gave ${outsOf(mine, t.x).join(' and ')}: one input, two outputs.`)
      : (es ? 'Todavía no: mete la misma entrada dos veces y compara las salidas.' : 'Not so fast: put the same input in twice and compare the outputs.'))
    if (!yes && fn) return refuse(mine.length
      ? (es ? `Cada entrada dio una sola salida (${pairs}). Que dos entradas compartan salida está permitido.` : `Every input gave exactly one output (${pairs}). Two inputs sharing an output is allowed.`)
      : (es ? 'Primero dale algunas entradas.' : 'Feed it some inputs first.'))
    if (!yes && !t) return refuse(es ? 'Demuéstralo primero: mete la misma entrada dos veces.' : 'Show it first: put the same input in twice.')
    if (yes && !mine.some((r, i) => mine.findIndex(q => q.x === r.x) !== i)) return refuse(es ? 'Prueba primero una entrada dos veces: una función da siempre la misma salida.' : 'Try one input twice first: a function always gives the same output.')
    const e = { m: at, yes }, next = labels.map((l, i) => (i === at ? yes : l))
    setLog([...log, e])
    setFb({ tone: 'good', text: yes ? (es ? `La máquina ${NAMES[at]} es una función: cada entrada da una sola salida.` : `${name(at)} is a function: each input gives exactly one output.`) : (es ? `La máquina ${NAMES[at]} no es una función: una entrada da dos salidas.` : `${name(at)} is not a function: one input gives two outputs.`) })
    setSaid(announce(es, step(e), lang))
    if (next.every(l => l !== null)) finish()
    else setAt(next.findIndex(l => l === null))
  }
  const rewind = (k: number) => { setLog(log.slice(0, k)); setFb(null); setSaid(es ? 'Paso deshecho.' : 'Move undone.') }

  const m = ms[at], ins = [...new Set(mine.map(r => r.x))], outs = [...new Set(mine.map(r => r.y))]
  const mapping: Scene = {
    kind: 'mapping', inputs: ins.map(num), outputs: outs.map(num),
    arrows: [...new Set(mine.map(r => `${ins.indexOf(r.x)},${outs.indexOf(r.y)}`))].map(s => s.split(',').map(Number) as [number, number]),
    flag: ins.flatMap((v, i) => (outsOf(mine, v).length > 1 ? [i] : [])),
  }
  const last = mine.at(-1)
  const inside = 'ops' in m ? m.ops : null

  return <Lab lang={lang} start="y = ?" steps={log.map(step)} onRewind={done ? undefined : rewind} fb={fb} said={said}
    pic={<>
      <div className="lm-tabs" role="group" aria-label={es ? 'Máquinas' : 'Machines'}>
        {ms.map((_, i) => <button key={i} type="button" className="btn small" aria-pressed={i === at} onClick={() => { setAt(i); setFb(null) }}
          aria-label={labels[i] === null ? name(i) : `${name(i)}: ${labels[i] ? (es ? 'función' : 'function') : (es ? 'no es función' : 'not a function')}`}>
          {name(i)}{labels[i] !== null && <Icon name={labels[i] ? 'check' : 'x'} size={16} />}
        </button>)}
      </div>
      <Pipe key={`${at}-${mine.length}`} values={last ? (inside ? run(inside, last.x) : [last.x, last.y]).map(num) : [null, ...(inside ?? [0]).map(() => null)]}
        ops={inside ?? [null]} custom={'ops' in m ? undefined : 'multi' in m ? '±√' : (es ? `siempre ${num(m.const)}` : `always ${num(m.const)}`)}
        label={last ? (inside ? travel(inside, last.x) : `${num(last.x)} → ${num(last.y)}`) : name(at)} />
      {'multi' in m && <p className="lm-caption">{es ? 'Da un número cuyo cuadrado es la entrada.' : 'Gives a number whose square is the input.'}</p>}
      {mine.length > 0 && <SceneView scene={mapping} lang={lang} />}
    </>}
    tools={!done && <>
      <p className="ops-how lm-task"><strong>{labels[at] !== null
        ? (es ? `La máquina ${NAMES[at]} ya está marcada. Elige otra máquina.` : `${name(at)} is labelled. Choose another machine.`)
        : (es ? `Dale entradas a la máquina ${NAMES[at]}, prueba alguna dos veces y luego márcala.` : `Feed ${name(at)} some inputs, try one twice, then label it.`)}</strong></p>
      {labels[at] === null && <>
        <div className="ops-tool lm-center">
          <Pick label={es ? 'Entrada' : 'Input'} list={'multi' in m ? SQUARES : SMALL} v={x[at]} set={v => setX(x.map((q, i) => (i === at ? v : q)))} />
          <button type="button" className="btn small primary" onClick={feed}>{es ? 'Meter' : 'Put it in'}</button>
        </div>
        <div className="ops-tool lm-center" role="group" aria-label={es ? `¿Es la máquina ${NAMES[at]} una función?` : `Is ${name(at)} a function?`}>
          <button type="button" className="btn small" onClick={() => label(true)}><Icon name="check" size={16} /> {es ? 'Es una función' : 'Function'}</button>
          <button type="button" className="btn small" onClick={() => label(false)}><Icon name="x" size={16} /> {es ? 'No es una función' : 'Not a function'}</button>
        </div>
      </>}
    </>} />
}

/* ---------- sequence, power, growth: one step machine, run again and again ---------- */

interface Series {
  names: string[]; values: number[]; rows: string[]; known: number; op: Op; build: boolean; cards: Op[]
  show: (v: number) => string; start: string; head: [LText | string, LText | string]; extra?: { head: LText; values: number[] }
}
function seriesOf(c: Of<'sequence'> | Of<'power'> | Of<'growth'>): Series {
  if (c.mode === 'sequence') {
    const values = [1, 2, 3, 4, 5, 6].map(i => term(c.kind, c.a1, c.step, i)), names = values.map((_, i) => sub(i + 1))
    return { names, values, rows: values.map((_, i) => String(i + 1)), known: 3, op: stepOp(c.kind, c.step), build: true, cards: stepCards(c.kind, c.a1, c.step), show: frac,
      start: names.slice(0, 3).map((a, i) => `${a} = ${frac(values[i])}`).join(', '), head: ['n', 'aₙ'] }
  }
  if (c.mode === 'power') {
    const exps = Array.from({ length: c.from - c.to + 1 }, (_, i) => c.from - i), values = exps.map(e => c.base ** e), names = exps.map(e => `${num(c.base)}${sup(e)}`)
    return { names, values, rows: exps.map(num), known: 2, op: ['÷', c.base], build: true, cards: stepCards('power', values[0], c.base), show: frac,
      start: names.slice(0, 2).map((a, i) => `${a} = ${frac(values[i])}`).join(', '), head: [L('exponent', 'exponente'), L('value', 'valor')] }
  }
  const values = Array.from({ length: c.years + 1 }, (_, t) => c.start * (1 + c.rate) ** t)
  return { names: values.map((_, t) => String(t)), values, rows: values.map((_, t) => String(t)), known: 1, op: ['×', Math.round((1 + c.rate) * 1e6) / 1e6], build: false, cards: [],
    show: num, start: num(c.start), head: [L('year', 'año'), L('amount', 'cantidad')],
    extra: { head: L(`adding ${num(c.start * c.rate)} a year`, `sumando ${num(c.start * c.rate)} al año`), values: values.map((_, t) => c.start + c.start * c.rate * t) } }
}

function Repeat({ c, lang, finish, onState }: Props & { c: Of<'sequence'> | Of<'power'> | Of<'growth'> }) {
  const es = lang === 'es'
  const [s] = useState(() => seriesOf(c))
  const [k, setK] = useState(0) // moves made; the stage follows from it
  const [tried, setTried] = useState<Op | null>(null) // a wrong card, shown in the slot
  const [fb, setFb] = useState<Fb>(null)
  const [said, setSaid] = useState('')
  const seq = c.mode === 'sequence' ? c : null
  const B = s.build ? 1 : 0, P = s.values.length - s.known, R = seq ? 1 : 0, C = seq?.classify ? 2 : 0, total = B + P + R + C
  const stage = k < B ? 'build' : k < B + P ? 'predict' : k < B + P + R ? 'rule' : k < total ? 'classify' : 'done'
  const shown = s.known + Math.max(0, Math.min(P, k - B)) // values on the table
  const [o, by] = [s.op[0], num(s.op[1])]
  useReport({ mode: c.mode, stage, values: s.values.slice(0, shown).map(s.show) }, onState)

  // The comparison table for classifying: the other kind of growth from the same first term.
  const other = seq && (seq.kind === 'arith' ? [1, 2, 3, 4, 5, 6].map(i => term('geom', seq.a1 || 1, 2, i)) : [1, 2, 3, 4, 5, 6].map(i => term('arith', seq.a1, s.values[1] - s.values[0], i)))
  const tables = seq && other ? (seq.kind === 'arith' ? [s.values, other] : [s.values, other]) : []
  const linear = (vs: number[]) => vs.slice(1).every((v, i) => Math.abs(v - vs[i] - (vs[1] - vs[0])) < 1e-9)
  const rules = seq ? nthRules(seq.kind, seq.a1, seq.step) : []
  const right = rules.find(r => r.right)

  // Every move, in order; the log shows the first k.
  const moves: Step[] = []
  if (s.build) moves.push({ op: 'rewrite', do: L(`Build the step: ${opText(s.op)} each time`, `Arma el paso: ${opText(s.op)} cada vez`),
    math: seq ? `aₙ = aₙ₋₁ ${o} ${by}` : `${by}ⁿ⁻¹ = ${by}ⁿ ÷ ${by}` })
  for (let i = s.known; i < s.values.length; i++) moves.push({
    op: 'evaluate', do: c.mode === 'growth' ? L(`Year ${i}`, `Año ${i}`) : L(`Next: ${s.names[i]}`, `Siguiente: ${s.names[i]}`),
    math: `${c.mode === 'growth' ? '' : `${s.names[i]} = `}${s.show(s.values[i - 1])} ${o} ${by} = ${s.show(s.values[i])}`,
  })
  if (seq && right) moves.push({ op: 'rewrite', do: L('Write the rule for the nth term', 'Escribe la regla del término n-ésimo'), math: right.text })
  tables.forEach((vs, t) => moves.push({
    op: 'check', do: linear(vs) ? L(`Table ${NAMES[t]}: the same difference each step, so linear`, `Tabla ${NAMES[t]}: la misma diferencia en cada paso, así que es lineal`)
      : L(`Table ${NAMES[t]}: the same ratio each step, so exponential`, `Tabla ${NAMES[t]}: la misma razón en cada paso, así que es exponencial`),
    math: linear(vs) ? `d = ${num(vs[1] - vs[0])}` : `r = ${frac(vs[1] / vs[0])}`,
  }))

  const advance = () => {
    const n = k + 1
    setK(n); setTried(null)
    setSaid(announce(es, moves[k], lang))
    if (n === total) finish()
  }
  const refuse = (text: string) => { setFb({ tone: 'bad', text }); return false }

  const pick = (i: number) => {
    const card = s.cards[i], miss = cardMiss(card, s.values.slice(0, s.known))
    if (miss) {
      setTried(card)
      return refuse(es ? `${opText(card)} convierte ${s.show(miss[0])} en ${s.show(miss[1])}, pero el siguiente valor es ${s.show(miss[2])}.` : `${opText(card)} turns ${s.show(miss[0])} into ${s.show(miss[1])}, but the next value is ${s.show(miss[2])}.`)
    }
    setFb({ tone: 'good', text: es ? `${opText(card)} lleva cada valor al siguiente: ${s.values.slice(0, s.known).map(s.show).join(' → ')}.` : `${opText(card)} takes each value to the next: ${s.values.slice(0, s.known).map(s.show).join(' → ')}.` })
    advance()
  }
  const predict = (typed: string) => {
    const i = shown, v = s.values[i], prev = s.values[i - 1], t = parseNumber(typed)
    if (t === null) return refuse(es ? 'Escribe un número, como 12 o 1/4.' : 'Type a number, such as 12 or 1/4.')
    if (matches(typed, v, c.mode === 'growth')) {
      setFb({ tone: 'good', text: `${s.show(prev)} ${o} ${by} = ${s.show(v)}.${c.mode === 'growth' ? (es ? ` Sumando habría ${num(s.extra!.values[i])}.` : ` Adding would give ${num(s.extra!.values[i])}.`) : ''}` })
      advance()
      return true
    }
    if (c.mode === 'power') return refuse(t < 0
      ? (es ? `Un exponente negativo no hace negativo el valor: sigue dividiendo entre ${by}, ${s.show(prev)} ÷ ${by}.` : `A negative exponent does not make the value negative: keep dividing by ${by}, ${s.show(prev)} ÷ ${by}.`)
      : t === 0 ? (es ? `Dividir entre ${by} nunca llega a 0: ${s.show(prev)} ÷ ${by} no es 0.` : `Dividing by ${by} never reaches 0: ${s.show(prev)} ÷ ${by} is not 0.`)
        : (es ? `Cada paso hacia abajo divide entre ${by}: ¿cuánto es ${s.show(prev)} ÷ ${by}?` : `Each step down divides by ${by}: what is ${s.show(prev)} ÷ ${by}?`))
    if (c.mode === 'growth') return refuse(matches(typed, s.extra!.values[i], true)
      ? (es ? `Eso suma ${num(s.extra!.values[1] - s.values[0])} otra vez, lo mismo cada año. La máquina multiplica toda la cantidad por ${by}, así que el aumento crece cada año.` : `That adds ${num(s.extra!.values[1] - s.values[0])} again, the same every year. The machine multiplies the whole amount by ${by}, so each year's increase is bigger.`)
      : (es ? `Multiplica la cantidad del año anterior, ${s.show(prev)}, por ${by}.` : `Multiply last year's ${s.show(prev)} by ${by}.`))
    return refuse(es ? `Cada término es el anterior ${opText(s.op)}: ${s.show(prev)} ${o} ${by} no es ${typed.trim()}.` : `Each term is the one before ${opText(s.op)}: ${s.show(prev)} ${o} ${by} is not ${typed.trim()}.`)
  }
  const classify = (lin: boolean) => {
    const t = k - B - P - R, vs = tables[t], d = vs.slice(1).map((v, i) => v - vs[i]), r = vs.slice(1).map((v, i) => v / vs[i])
    const ds = d.map(x => (x < 0 ? num(x) : `+${num(x)}`)).join(', '), rs = r.map(x => `×${frac(x)}`).join(', ')
    if (lin !== linear(vs)) return refuse(linear(vs)
      ? (es ? `Las diferencias son todas iguales (${ds}): suma lo mismo en cada paso, así que es lineal. Las razones cambian (${rs}).` : `The differences are all the same (${ds}): it adds the same amount each step, so it is linear. The ratios change (${rs}).`)
      : (es ? `Las diferencias cambian (${ds}), pero las razones son iguales (${rs}): multiplica en cada paso, así que es exponencial.` : `The differences change (${ds}), but the ratios are all the same (${rs}): it multiplies each step, so it is exponential.`))
    setFb({ tone: 'good', text: lin ? (es ? 'Lineal: la misma diferencia en cada paso.' : 'Linear: the same difference each step.') : (es ? 'Exponencial: la misma razón en cada paso.' : 'Exponential: the same ratio each step.') })
    advance()
  }
  const rewind = (n: number) => { setK(n); setTried(null); setFb(null); setSaid(es ? 'Paso deshecho.' : 'Move undone.') }

  // The check: the last value (or the nth-term rule) worked out from the start.
  const last = s.values.length - 1
  const check = c.mode === 'sequence'
    ? (k >= B + P + R && right ? { math: `${right.text.split(' = ')[1].replace(/n/g, String(last + 1)).replace(/(\d)ⁿ⁻¹/, (_, b) => `${b}${sup(last)}`).replace(/ⁿ/, sup(last + 1))} = ${s.show(s.values[last])}` } : null)
    : stage === 'done' ? (c.mode === 'power' ? { math: `${s.names[last]} = ${c.to < 0 ? `1 ÷ ${num(c.base)}${sup(-c.to)}` : `${num(c.base)}${sup(c.from)} ÷ ${num(c.base)}${sup(c.from - c.to)}`} = ${s.show(s.values[last])}` }
      : { math: `${s.show(s.values[0])} × ${by}${sup(last)} = ${s.show(s.values[last])}` }) : null

  // The picture: the step machine on the latest step, and the table so far.
  const at = Math.max(1, shown - 1)
  const pipeValues = stage === 'build' ? [s.show(s.values[0]), tried ? s.show(Math.round((tried[0] === '+' ? s.values[0] + tried[1] : tried[0] === '−' ? s.values[0] - tried[1] : tried[0] === '×' ? s.values[0] * tried[1] : s.values[0] / tried[1]) * 1e9) / 1e9) : null]
    : [s.show(s.values[at - 1]), s.show(s.values[at])]
  const rows = s.values.slice(0, shown).map((v, i) => [s.rows[i], s.show(v), ...(s.extra ? [num(s.extra.values[i])] : [])])
  if (stage === 'predict') rows.push([s.rows[shown], '?', ...(s.extra ? [num(s.extra.values[shown])] : [])])
  const table: Scene = { kind: 'table', head: [s.head[0], s.head[1], ...(s.extra ? [s.extra.head] : [])], rows, focus: stage === 'predict' ? { row: shown } : undefined,
    diffs: stage === 'build' || s.extra ? [] : [{ label: L('each step', 'cada paso'), values: rows.slice(1).map(() => opText(s.op)) }] }
  const t = stage === 'classify' ? k - B - P - R : -1
  const tableOf = (vs: number[]): Scene => ({ kind: 'table', head: ['n', 'aₙ'], rows: vs.map((v, i) => [String(i + 1), frac(v)]),
    diffs: [{ label: L('difference', 'diferencia'), values: vs.slice(1).map((v, i) => (v - vs[i] < 0 ? num(v - vs[i]) : `+${num(v - vs[i])}`)) },
      { label: L('ratio', 'razón'), values: vs.slice(1).map((v, i) => `×${frac(v / vs[i])}`) }] })

  const name = c.mode === 'growth' ? (es ? `año ${shown}` : `year ${shown}`) : s.names[shown]
  return <Lab lang={lang} start={s.start} steps={moves.slice(0, k)} check={check} onRewind={stage === 'done' ? undefined : rewind} fb={fb} said={said}
    pic={<>
      <Pipe key={`${k}-${tried ? opText(tried) : ''}`} values={pipeValues} ops={[stage === 'build' ? tried : s.op]} bad={!!tried}
        label={stage === 'build' ? (es ? 'La máquina del paso, todavía vacía' : 'The step machine, still empty') : `${pipeValues[0]} → ${opText(s.op)} → ${pipeValues[1]}`} slotName={() => (es ? 'Casilla del paso' : 'Step slot')} />
      {stage === 'classify' || (stage === 'done' && C)
        ? <div className="lm-twotables">{tables.map((vs, j) => <div key={j} className={j === t ? 'lm-on' : undefined}>
          <p className="lm-label">{es ? 'Tabla' : 'Table'} {NAMES[j]}</p><SceneView scene={tableOf(vs)} lang={lang} />
        </div>)}</div>
        : <SceneView scene={table} lang={lang} />}
    </>}
    tools={stage !== 'done' && stage !== 'rule' && <>
      {stage === 'build' && <>
        <p className="ops-how lm-task"><strong>{es ? `¿Qué hace la máquina en cada paso? Pon la tarjeta que lleva ${s.values.slice(0, s.known).map(s.show).join(' → ')}.` : `What does the machine do at each step? Choose the card that takes ${s.values.slice(0, s.known).map(s.show).join(' → ')}.`}</strong></p>
        <Cards cards={s.cards} used={[]} onPick={pick} label={es ? 'Tarjetas' : 'Cards'} name={o => `${es ? 'Tarjeta' : 'Card'} ${opText(o)}: ${opName(o, es)}`} />
      </>}
      {stage === 'predict' && <>
        <p className="ops-how lm-task"><strong>{es ? `Predice ${name}: ¿qué sale de la máquina?` : `Predict ${name}: what comes out of the machine?`}</strong></p>
        <Predict key={shown} label={es ? `Valor de ${name}` : `Value of ${name}`} button={es ? 'Probar' : 'Try it'} onTry={predict} />
      </>}
      {stage === 'classify' && <>
        <p className="ops-how lm-task"><strong>{es ? `Tabla ${NAMES[t]}: ¿lineal o exponencial? Mira las diferencias y las razones.` : `Table ${NAMES[t]}: linear or exponential? Look at the differences and the ratios.`}</strong></p>
        <div className="ops-tool lm-center" role="group" aria-label={`${es ? 'Tabla' : 'Table'} ${NAMES[t]}`}>
          <button type="button" className="btn small" onClick={() => classify(true)}>{es ? 'Lineal' : 'Linear'}</button>
          <button type="button" className="btn small" onClick={() => classify(false)}>{es ? 'Exponencial' : 'Exponential'}</button>
        </div>
      </>}
    </>}
    after={stage === 'rule' && <MoveChoices key="rule" lang={lang} onRight={() => { setFb({ tone: 'good', text: es ? `Comprueba con n = 1: da ${s.show(s.values[0])}, el primer término.` : `Check with n = 1: it gives ${s.show(s.values[0])}, the first term.` }); advance() }}
      prompt={es ? '¿Qué regla da el término n-ésimo?' : 'Which rule gives the nth term?'}
      choices={rules.map(r => {
        const miss = seq && !r.right ? ruleMiss(r, seq.kind, seq.a1, seq.step) : null
        return { do: L(r.text, r.text), right: r.right, why: miss ? L(`It gives ${sub(miss[0])} = ${frac(miss[1])}, but ${sub(miss[0])} = ${frac(miss[2])}.`, `Da ${sub(miss[0])} = ${frac(miss[1])}, pero ${sub(miss[0])} = ${frac(miss[2])}.`) : undefined }
      })} />} />
}
