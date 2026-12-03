import { useState } from 'react'
import { L, type LText } from '../../types'
import Icon from '../Icon'
import Feedback, { type Fb } from './Feedback'
import { num as param, str, useReport, type EngineProps } from './util'
import { fmt, term } from '../../interactiveLogic'
import Ladder, { type Move } from '../ops/Ladder'
import Maths from '../ops/Maths'
import Announce from '../ops/Announce'
import { BalanceDraw, type Above, type PanItem } from '../scene/balance'
import { addTo, isolated, num, parseTerm, sideAt, sideText, solve, splitPan, termIn, termText, type Term } from '../scene/logic'

/* Balance Lab: the equation as a scale, solved by hand. Tap a block to lift it off one pan: the beam tips and the
   matching amount on the other pan pulses until you take it too. The tray adds a weight to both pans (a negative
   cancels as a zero pair); splitting shares both pans into equal groups and keeps one. Every move goes into the
   ladder, the same one the worked examples use. Config { left, right, solveFor? } or the old { a, b, c, a2 }. */

type Pans = [Term[], Term[]]
type Step = Move & { do: LText }
interface Motion { above?: [Above[], Above[]]; groups?: number; rest?: [string[], string[]] }

function startPans(p: EngineProps['cfg']['params']): Pans {
  const list = (v: unknown) => (Array.isArray(v) ? v : []).map(s => parseTerm(String(s))).filter((t): t is Term => !!t && t.c !== 0)
  if (Array.isArray(p.left) || Array.isArray(p.right)) return [list(p.left), list(p.right)]
  // The old shorthand a·x + b = a2·x + c (lessons 2.1, 2.3, 5.2, 5.3).
  return [list([term(param(p.a, 2)), fmt(param(p.b, 0))]), list([term(param(p.a2, 0)), fmt(param(p.c, 10))])]
}
const eq = (p: Pans) => `${sideText(p[0])} = ${sideText(p[1])}`
const neg = (t: Term): Term => ({ c: -t.c, v: t.v })
const signed = (t: Term) => (t.c < 0 ? termText(t) : `+${termText(t)}`)
const minus = (t: Term) => L(`Subtract ${termText(t)} from both sides`, `Resta ${termText(t)} en ambos lados`)

export default function Balance({ cfg, lang, finish, onState }: EngineProps) {
  const es = lang === 'es'
  const unknown = str(cfg.params.solveFor, 'x')
  const [first] = useState(() => startPans(cfg.params))
  const value = solve(first, unknown)
  const [log, setLog] = useState<{ pans: Pans; move: Step }[]>([])
  const [held, setHeld] = useState<{ side: 0 | 1; i: number } | null>(null)
  const [motion, setMotion] = useState<Motion | null>(null)
  const [uneven, setUneven] = useState<{ pans: Pans; motion: Motion } | null>(null)
  const [k, setK] = useState(2)
  const [checked, setChecked] = useState(false)
  const [fb, setFb] = useState<Fb>(null)
  const [said, setSaid] = useState('')
  const [shake, setShake] = useState<string | null>(null)

  const pans = log.length ? log[log.length - 1].pans : first
  const solved = isolated(pans, unknown) !== null
  useReport({ equation: eq(pans), stepsTaken: log.map(l => l.move.do.en), solved, checked }, onState)

  const panName = (s: number) => (s ? (es ? 'el platillo derecho' : 'the right pan') : (es ? 'el platillo izquierdo' : 'the left pan'))
  const dePan = (s: number) => (s ? 'del platillo derecho' : 'del platillo izquierdo') // Spanish: de + el = del
  const quiet = () => { setMotion(null); setUneven(null) }
  const refuse = (text: string, id?: string) => {
    quiet()
    setFb({ tone: 'bad', text })
    if (id) { setShake(id); setTimeout(() => setShake(null), 400) }
  }
  // Weight at the answer: x-blocks weigh the value (1 for a formula's letters), so the heavier pan goes down.
  const weight = (t: Term) => t.c * (t.v === unknown && value !== null ? value : 1)
  // Where the held term's match is on the other pan: the same kind, at least as much.
  const matchOf = (h: { side: 0 | 1; i: number }) => {
    const t = pans[h.side][h.i]
    return pans[1 - h.side].findIndex(q => q.v === t.v && q.c >= t.c)
  }

  const commit = (next: Pans, move: Omit<Step, 'math'>, mo: Motion) => {
    const step = { ...move, math: eq(next) }
    setLog([...log, { pans: next, move: step }])
    setHeld(null); setUneven(null); setMotion(mo)
    const done = isolated(next, unknown) !== null
    setSaid(`${move.do[lang]}. ${es ? 'Ahora' : 'Now'}: ${step.math}.`)
    setFb(!done ? null : value === null
      ? { tone: 'good', text: es ? `${unknown} quedó sola: ${step.math}.` : `${unknown} is on its own: ${step.math}.` }
      : { tone: 'info', text: es ? `${unknown} quedó sola: ${unknown} = ${num(value)}. Pulsa «Comprobar» para ponerla en la ecuación original.` : `${unknown} is on its own: ${unknown} = ${num(value)}. Press Check to put it back into the original equation.` })
    if (done && value === null) finish()
  }

  /** Tap a term on a pan: lift it (if the other pan can match it), or take the pulsing match to finish the move. */
  const tap = (side: 0 | 1, i: number) => {
    const t = pans[side][i], text = termText(t)
    if (held) {
      const h = pans[held.side][held.i], m = matchOf(held)
      if (side !== held.side && i === m) {
        commit([0, 1].map(s => addTo(pans[s], neg(h))) as Pans,
          { op: 'both', do: minus(h), sym: `−${termText(h)}`, focus: termIn(pans[held.side], held.i) },
          { above: [[{ text: termText(h), kind: 'leave' }], [{ text: termText(h), kind: 'leave' }]] })
        return
      }
      const ht = termText(h)
      return refuse(es ? `Quita el ${ht} que parpadea en ${panName(1 - held.side)}, o devuelve el ${ht}.` : `Take the pulsing ${ht} from ${panName(1 - held.side)}, or put the ${ht} back.`, `${side}-${i}`)
    }
    if (t.c < 0) {
      const o = termText(neg(t))
      return refuse(es ? `${text} es un peso negativo: no se puede levantar. Añade +${o} a ambos platillos desde la bandeja: ${text} y +${o} suman cero.` : `${text} is a negative weight, so it can't be lifted off. Add +${o} to both pans from the tray: ${text} and +${o} make zero.`, `${side}-${i}`)
    }
    const other = pans[1 - side]
    const same = other.filter(q => q.v === t.v && q.c > 0)
    if (!same.length) return refuse(es
      ? `Para mantener la balanza nivelada, ${text} también tendría que salir ${dePan(1 - side)}, y ahí no hay ${t.v ? `bloques ${t.v}` : 'pesas'}. Elige algo que tengan ambos platillos o usa la bandeja.`
      : `To keep the scale level, ${text} would have to come off ${panName(1 - side)} too, and it has no ${t.v ? `${t.v}-blocks` : 'weights'}. Pick something both pans hold, or use the tray.`, `${side}-${i}`)
    if (!same.some(q => q.c >= t.c)) {
      const q = termText(same[0])
      return refuse(es ? `${panName(1 - side)[0].toUpperCase()}${panName(1 - side).slice(1)} solo tiene ${q}, así que no se le puede quitar ${text}. Quita ${q} de ambos platillos.`
        : `${panName(1 - side)[0].toUpperCase()}${panName(1 - side).slice(1)} holds only ${q}, so ${text} can't come off it. Take ${q} from both pans instead.`, `${side}-${i}`)
    }
    quiet()
    setHeld({ side, i })
    setFb({ tone: 'info', text: es ? `${text} salió ${dePan(side)} y la balanza se inclina. Quita también ${text} ${dePan(1 - side)} para nivelarla.` : `${text} is off ${panName(side)} and the scale tips. Take ${text} from ${panName(1 - side)} too, to level it.` })
  }

  /** The tray: add t to both pans. Against its opposite it makes a zero pair, which disappears. */
  const add = (t: Term) => {
    const side = ([0, 1] as const).find(s => pans[s].some(q => q.v === t.v && Math.sign(q.c) !== Math.sign(t.c)))
    const leave: [Above[], Above[]] = [[], []]
    for (const s of [0, 1] as const) {
      const q = pans[s].find(q => q.v === t.v && Math.sign(q.c) !== Math.sign(t.c))
      if (q) leave[s].push({ text: termText(Math.abs(q.c) <= Math.abs(t.c) ? q : neg(t)), kind: 'leave' })
    }
    const a = termText(t)
    commit([addTo(pans[0], t), addTo(pans[1], t)], {
      op: 'both', sym: signed(t), focus: side === undefined ? undefined : termIn(pans[side], pans[side].findIndex(q => q.v === t.v)),
      do: t.c < 0 ? minus(neg(t)) : L(`Add ${a} to both sides`, `Suma ${a} en ambos lados`),
    }, { above: [[{ text: a, kind: 'arrive' }, ...leave[0]], [{ text: a, kind: 'arrive' }, ...leave[1]]] })
  }

  /** Share both pans into k equal groups and keep one; refused, with the leftovers shown, when it does not share evenly. */
  const split = () => {
    const sp = pans.map(p => splitPan(p, k, unknown))
    if (sp.some(x => x.rest.length)) {
      const where = sp.flatMap((x, s) => (x.rest.length ? [es ? `sobra ${sideText(x.rest)} en ${panName(s)}` : `${sideText(x.rest)} is left over on ${panName(s)}`] : []))
      refuse(es ? `No se reparte por igual en ${k} grupos: ${where.join(' y ')}. Quita pesos primero o prueba otro número de grupos.`
        : `That doesn't share evenly into ${k} groups: ${where.join(' and ')}. Take weights off first, or try another number of groups.`)
      setUneven({ pans: [sp[0].each, sp[1].each], motion: { groups: k, rest: [sp[0].rest.map(termText), sp[1].rest.map(termText)] } })
      return
    }
    const s = pans[0].some(t => t.v === unknown) ? 0 : 1, i = pans[s].findIndex(t => t.v === unknown)
    commit([sp[0].each, sp[1].each], { op: 'both', sym: `÷${k}`, focus: i < 0 ? undefined : termIn(pans[s], i), do: L(`Divide both sides by ${k}`, `Divide ambos lados entre ${k}`) }, { groups: k })
  }

  /** Make k copies of each pan: for a pan holding part of the unknown, such as x/3. */
  const copy = () => {
    const s = pans[0].some(t => !Number.isInteger(t.c)) ? 0 : 1, i = pans[s].findIndex(t => !Number.isInteger(t.c))
    const times = (p: Term[]) => p.map(t => ({ ...t, c: Math.round(t.c * k * 1e9) / 1e9 }))
    const copies = (p: Term[]): Above[] => Array.from({ length: k - 1 }, () => p.map(t => ({ text: termText(t), kind: 'arrive' as const }))).flat()
    commit([times(pans[0]), times(pans[1])], { op: 'both', sym: `×${k}`, focus: termIn(pans[s], i), do: L(`Multiply both sides by ${k}`, `Multiplica ambos lados por ${k}`) },
      { above: [copies(pans[0]), copies(pans[1])] })
  }

  const rewind = (n: number) => {
    setLog(log.slice(0, n)); setHeld(null); quiet(); setChecked(false); setFb(null)
    const back = n ? log[n - 1].move.math : eq(first)
    setSaid(es ? `De vuelta a ${back}.` : `Back to ${back}.`)
  }

  // The check: every x-block becomes a weight of the answer, so both pans show their totals and stay level.
  const total = (p: Term[]) => p.reduce((s, t) => s + weight(t), 0)
  const check = () => {
    setChecked(true); quiet()
    const v = num(value!), sum = num(total(first[0]))
    setFb({ tone: 'good', text: es ? `Cada bloque ${unknown} pesa ${v}: ambos platillos pesan ${sum} y la balanza sigue nivelada.` : `Each ${unknown}-block weighs ${v}: both pans weigh ${sum}, and the beam stays level.` })
    setSaid(`${es ? 'Comprobación' : 'Check'}: ${checkMath}.`)
    finish()
  }
  const checkMath = value === null ? '' : `${sideAt(first[0], unknown, value)} = ${sideAt(first[1], unknown, value)}`

  // What the scale shows now.
  const shown = uneven?.pans ?? pans
  const items = (s: 0 | 1): PanItem[] => {
    if (checked) return first[s].flatMap(t => {
      const w = num(t.v === unknown ? value! : 1)
      if (t.v !== unknown) return [{ text: termText(t) }]
      return Number.isInteger(t.c) && t.c >= 1 && t.c <= 6 ? Array.from({ length: t.c }, () => ({ text: w })) : [{ text: num(weight(t)) }]
    })
    const live = !solved && !uneven
    return shown[s].flatMap((t, i): PanItem[] => {
      const text = termText(t), name = `${text}, ${es ? (s ? 'platillo derecho' : 'platillo izquierdo') : (s ? 'right pan' : 'left pan')}`
      const base: PanItem = { text, name, take: live ? () => tap(s, i) : undefined, shake: shake === `${s}-${i}` }
      if (!held) return [base]
      if (held.side === s) return i === held.i ? [] : [base]
      if (i !== matchOf(held)) return [base]
      const h = pans[held.side][held.i], ht = termText(h)
      const take: PanItem = { text: ht, pulse: true, take: () => tap(s, i), name: es ? `Quitar ${ht} ${dePan(s)}` : `Take ${ht} from ${panName(s)}` }
      return t.c > h.c ? [{ text: termText({ c: t.c - h.c, v: t.v }), name }, take] : [take]
    })
  }
  const heldTerm = held ? pans[held.side][held.i] : null
  const above: [Above[], Above[]] = heldTerm
    ? [held!.side ? [] : [{ text: termText(heldTerm), kind: 'held' }], held!.side ? [{ text: termText(heldTerm), kind: 'held' }] : []]
    : uneven ? [[], []] : motion?.above ?? [[], []]
  const tilt = heldTerm ? Math.sign(weight(heldTerm)) * (held!.side ? -1 : 1) : 0
  const level = tilt ? (es ? 'inclinada' : 'tipped') : (es ? 'nivelada' : 'level')
  const alt = `${es ? 'Balanza' : 'Balance scale'}, ${level}. ${es ? 'Platillo izquierdo' : 'Left pan'}: ${sideText(shown[0])}. ${es ? 'Platillo derecho' : 'Right pan'}: ${sideText(shown[1])}.`

  const seen = new Set<string>()
  const tray = [...pans[0], ...pans[1]].map(neg).filter(t => !seen.has(termText(t)) && !!seen.add(termText(t)))
  const fraction = pans.some(p => p.some(t => !Number.isInteger(t.c)))
  const totalText = checked ? [`= ${num(total(first[0]))}`, `= ${num(total(first[1]))}`] as [string, string] : undefined

  return <div className="ops-lab">
    <div className="ops-stage">
      <div className="ops-stage-work">
        <p className="ops-logtitle">{es ? 'Tus pasos' : 'Your moves'}</p>
        <Ladder start={eq(first)} steps={log.map(l => l.move)} lang={lang} check={checked ? { math: checkMath } : null}
          onRewind={checked ? undefined : rewind} label={es ? 'Tus pasos' : 'Your moves'} />
      </div>
      <div className="ops-stage-pic">
        <BalanceDraw left={items(0)} right={items(1)} above={above} tilt={tilt} alt={alt} totals={totalText}
          groups={uneven?.motion.groups ?? (held ? 1 : motion?.groups)} rest={uneven?.motion.rest} />
        {!solved && <div className="ops-tools">
          <p className="ops-how">{held
            ? (es ? 'Toca la pesa que parpadea en el otro platillo.' : 'Tap the pulsing block on the other pan.')
            : (es ? 'Toca un bloque para quitarlo de un platillo; luego quita lo mismo del otro.' : 'Tap a block to lift it off a pan, then take the same from the other pan.')}</p>
          <div className="ops-tool" role="group" aria-label={es ? 'Añadir a ambos platillos' : 'Add to both pans'}>
            <span className="ops-tool-label">{es ? 'Bandeja: añade a ambos' : 'Tray: add to both'}</span>
            {tray.map(t => <button key={termText(t)} type="button" className="btn small ops-traychip" disabled={!!held} onClick={() => add(t)}
              aria-label={`${es ? 'Añadir' : 'Add'} ${signed(t)} ${es ? 'a ambos platillos' : 'to both pans'}`}><Maths text={signed(t)} /></button>)}
          </div>
          <div className="ops-tool" role="group" aria-label={es ? 'Repartir en grupos iguales' : 'Share into equal groups'}>
            <span className="ops-stepper">
              <button type="button" className="btn small" disabled={k <= 2} onClick={() => setK(k - 1)} aria-label={es ? 'Menos grupos' : 'Fewer groups'}>−</button>
              <span className="ops-k" aria-hidden="true">{k}</span>
              <button type="button" className="btn small" disabled={k >= 9} onClick={() => setK(k + 1)} aria-label={es ? 'Más grupos' : 'More groups'}>+</button>
            </span>
            <button type="button" className="btn small" disabled={!!held} onClick={split}>{es ? `Repartir en ${k} grupos` : `Split into ${k} groups`}</button>
            {fraction && <button type="button" className="btn small" disabled={!!held} onClick={copy}>{es ? `Hacer ${k} copias` : `Make ${k} copies`}</button>}
          </div>
        </div>}
        <div className="row ops-labrow">
          {held && <button type="button" className="btn small ghost" onClick={() => { setHeld(null); setFb(null) }}>{es ? 'Devolverlo' : 'Put it back'}</button>}
          {!checked && <button type="button" className="btn small" disabled={!log.length} onClick={() => rewind(log.length - 1)}>
            <Icon name="arrow-left" size={16} /> {es ? 'Deshacer' : 'Undo'}
          </button>}
          {solved && value !== null && !checked && <button type="button" className="btn small primary" onClick={check}>
            <Icon name="check" size={16} /> {es ? 'Comprobar' : 'Check'}
          </button>}
        </div>
        <Feedback fb={fb} />
      </div>
    </div>
    <Announce text={said} />
  </div>
}
