import { useState, type ReactNode } from 'react'
import { L, type Lang, type LText } from '../../types'
import Icon from '../Icon'
import MathText from '../MathText'
import type { Fb } from './Feedback'
import { useReport, type EngineProps } from './util'
import type { Move } from '../ops/Ladder'
import Maths from '../ops/Maths'
import MoveChoices from '../ops/MoveChoices'
import { flips, moveChoices } from '../ops/logic'
import { NumberLineDraw, type NLHandle, type NLHop, type NLPoint } from '../scene/numberline'
import { num } from '../scene/logic'
import { absLine, absText, endsOf, flipRel, isRel, lineConfig, moveOf, readSet, sample, type LineConfig, type Region, type Rel } from '../scene/lineLogic'
import Lab from './line/Lab'

/* Number Line: every move is drawn on the line and written in the move log.
   - place: hop to each target; a hop is a labelled arc (adding and subtracting), and distance from zero is a bracket.
   - inequality, interval, abs: mark the boundary points, then decide open or closed ends and where to shade. Each
     wrong choice is refused with a test value; abs draws two equal arrows from the centre.
   - solve: a worked example played as moves; the shading shows the values of the side with the letter, so each move
     slides or squeezes it, and dividing by a negative mirrors the line about 0 before the learner picks the new sign.
   Config: docs/BUILD-PLAN.md section 6; old Part 1 configs are read by lineConfig. */

type Props = { lang: Lang; finish: () => void; onState: (s: unknown) => void }
type Of<M extends LineConfig['mode']> = Extract<LineConfig, { mode: M }>
type Step = Move & { do: LText }

export default function NumberLine({ cfg, lang, finish, onState }: EngineProps) {
  const [c] = useState(() => lineConfig(cfg.params, cfg.goal.en))
  const p = { lang, finish, onState }
  return c.mode === 'place' ? <Place c={c} {...p} /> : c.mode === 'solve' ? <Solve c={c} {...p} /> : <Mark c={c} {...p} />
}

/** The points and shading of a set. */
function drawSet(set: Region[]): { points: NLPoint[]; shade: { from?: number; to?: number }[] } {
  return { points: endsOf(set).map(e => ({ v: e.v, open: !e.closed })), shade: set.filter(r => r.from === undefined || r.from !== r.to) }
}
const say = (es: boolean, move: Step, lang: Lang) => `${move.do[lang]}. ${es ? 'Ahora' : 'Now'}: ${move.math}.`

/** ◀ value ▶ for keyboard and touch: moves a handle by one. */
function Nudge({ label, v, set, min, max, es }: { label: string; v: number; set: (v: number) => void; min: number; max: number; es: boolean }) {
  return <span className="lm-nudge" role="group" aria-label={label}>
    <button type="button" className="btn small" disabled={v <= min} onClick={() => set(v - 1)} aria-label={`${label}: ${es ? 'uno a la izquierda' : 'one to the left'}`}><Icon name="arrow-left" size={16} /></button>
    <span className="lm-nudgev" aria-hidden="true">{num(v)}</span>
    <button type="button" className="btn small" disabled={v >= max} onClick={() => set(v + 1)} aria-label={`${label}: ${es ? 'uno a la derecha' : 'one to the right'}`}><Icon name="arrow-right" size={16} /></button>
  </span>
}

/** Two or more toggle buttons, one pressed. */
function Toggle<T extends string | boolean>({ label, value, set, options }: { label: string; value: T | null; set: (v: T) => void; options: [T, ReactNode][] }) {
  return <div className="ia-seg" role="group" aria-label={label}>
    <span className="ia-seglabel">{label}</span>
    {options.map(([v, text]) => <button key={String(v)} type="button" className="btn small" aria-pressed={value === v} onClick={() => set(v)}>{text}</button>)}
  </div>
}

/* ---------- place: hop to each target ---------- */

function Place({ c, lang, finish, onState }: Props & { c: Of<'place'> }) {
  const es = lang === 'es'
  const [log, setLog] = useState<{ move: Step; from: number; at: number }[]>([])
  const [aim, setAim] = useState(0)
  const [fb, setFb] = useState<Fb>(null)
  const [said, setSaid] = useState('')
  const at = log.at(-1)?.at ?? 0
  // Targets reached in order, and where each target's hops start in the log.
  const starts = [0]
  for (const [i, l] of log.entries()) if (starts.length <= c.targets.length && l.at === c.targets[starts.length - 1]) starts.push(i + 1)
  const done = starts.length - 1, all = done === c.targets.length, target = c.targets[done]
  useReport({ mode: 'place', at, target, reached: done, hops: log.map(l => l.move.math) }, onState)

  const away = (v: number) => (es ? `${num(v)} está a ${num(Math.abs(v))} de cero: |${num(v)}| = ${num(Math.abs(v))}.` : `${num(v)} is ${num(Math.abs(v))} from zero: |${num(v)}| = ${num(Math.abs(v))}.`)
  const hop = (v: number) => {
    if (all) return
    if (v === at) { setFb({ tone: 'bad', text: es ? `Ya estás en ${num(at)}. Elige otro número al que saltar.` : `You are already on ${num(at)}. Pick another number to hop to.` }); return }
    const d = v - at, k = num(Math.abs(d))
    const move: Step = {
      op: 'graph', sym: d > 0 ? `+${k}` : `−${k}`, math: `${num(at)} ${d > 0 ? '+' : '−'} ${k} = ${num(v)}`,
      do: d > 0 ? L(`Hop ${k} to the right`, `Salta ${k} a la derecha`) : L(`Hop ${k} to the left`, `Salta ${k} a la izquierda`),
    }
    setLog([...log, { move, from: at, at: v }])
    setAim(v)
    setSaid(say(es, move, lang))
    if (v === target) {
      const last = done + 1 === c.targets.length
      setFb({ tone: 'good', text: `${c.distance ? away(v) : es ? `Llegaste a ${num(v)}.` : `You are on ${num(v)}.`}${last ? '' : es ? ' Ahora el siguiente.' : ' Now the next one.'}` })
      if (last) finish()
    } else if (c.distance && Math.abs(v) === Math.abs(target)) {
      setFb({ tone: 'info', text: es ? `${num(v)} también está a ${num(Math.abs(v))} de cero, pero del lado ${v < 0 ? 'negativo' : 'positivo'}.` : `${num(v)} is also ${num(Math.abs(v))} from zero, but on the ${v < 0 ? 'negative' : 'positive'} side.` })
    } else {
      setFb({ tone: 'info', text: es ? `Estás en ${num(v)}. El objetivo está más a la ${target < v ? 'izquierda' : 'derecha'}.` : `You are on ${num(v)}. The target is further ${target < v ? 'left' : 'right'}.` })
    }
  }
  const rewind = (k: number) => {
    const back = log[k - 1]?.at ?? 0
    setLog(log.slice(0, k)); setAim(back); setFb(null)
    setSaid(es ? `De vuelta a ${num(back)}.` : `Back to ${num(back)}.`)
  }

  const task = (t: number) => (c.distance
    ? (es ? `Salta al punto que está a ${num(Math.abs(t))} de cero, del lado ${t < 0 ? 'negativo' : 'positivo'}.` : `Hop to the point ${num(Math.abs(t))} from zero, on the ${t < 0 ? 'negative' : 'positive'} side.`)
    : (es ? `Salta a ${num(t)}.` : `Hop to ${num(t)}.`))
  // The hops of the target being worked on (or of the last one, once all are reached).
  const mine = log.slice(starts[all ? done - 1 : done])
  const hops: NLHop[] = mine.map(l => ({ from: l.from, to: l.at, label: l.move.sym }))
  if (!all && aim !== at) hops.push({ from: at, to: aim, label: aim > at ? `+${num(aim - at)}` : `−${num(at - aim)}`, dashed: true })
  const reached = c.distance && done > 0 && c.targets[done - 1] !== 0 ? c.targets[done - 1] : null
  const end = c.targets[c.targets.length - 1]
  const check = !all ? null : c.distance
    ? { math: `|${num(end)}| = ${num(Math.abs(end))}` }
    : { math: `${num(mine[0].from)} ${mine.map(l => l.move.sym!.replace(/^([+−])/, '$1 ')).join(' ')} = ${num(end)}` }
  const handle: NLHandle = { v: aim, name: es ? 'Destino del salto' : 'Hop to', tone: 'accent2', onMove: v => { setAim(v); setFb(null) }, onCommit: hop }
  const alt = (es ? `Recta numérica de ${num(c.min)} a ${num(c.max)}. El punto está en ${num(at)}.` : `Number line from ${num(c.min)} to ${num(c.max)}. The point is on ${num(at)}.`)
    + (!all && aim !== at ? (es ? ` Apuntas a ${num(aim)}.` : ` Aiming at ${num(aim)}.`) : '')

  return <Lab lang={lang} start="0" steps={log.map(l => l.move)} check={check} onRewind={all ? undefined : rewind} fb={fb} said={said}
    pic={<NumberLineDraw min={c.min} max={c.max} alt={alt} hops={hops} handles={all ? undefined : [handle]}
      points={[...c.targets.slice(0, done).filter(t => t !== at).map(t => ({ v: t, tone: 'muted' as const })), { v: at }]}
      spans={reached === null ? [] : [{ from: Math.min(0, reached), to: Math.max(0, reached), label: `|${num(reached)}| = ${num(Math.abs(reached))}` }]} />}
    tools={!all && <>
      <p className="ops-how lm-task"><strong>{c.targets.length > 1 && `${done + 1}/${c.targets.length} · `}{task(target)}</strong></p>
      <p className="ops-how">{es ? 'Toca un número de la recta, o usa ← → y Enter.' : 'Tap a number on the line, or use ← → and Enter.'}</p>
      <div className="ops-tool lm-center">
        <Nudge label={es ? 'Destino' : 'Aim'} v={aim} set={v => { setAim(v); setFb(null) }} min={c.min} max={c.max} es={es} />
        <button type="button" className="btn small primary" onClick={() => hop(aim)}>{es ? `Saltar a ${num(aim)}` : `Hop to ${num(aim)}`}</button>
        <button type="button" className="btn small" disabled={!log.length} onClick={() => rewind(log.length - 1)}><Icon name="arrow-left" size={16} /> {es ? 'Deshacer' : 'Undo'}</button>
      </div>
    </>} />
}

/* ---------- solve: a worked example, move by move ---------- */

function Solve({ c, lang, finish, onState }: Props & { c: Of<'solve'> }) {
  const es = lang === 'es'
  const ex = c.example, steps = ex.steps, n = steps.length
  const [i, setI] = useState(0)
  const [pending, setPending] = useState(false) // a sign-flipping move is chosen; the learner picks the new sign
  const [checked, setChecked] = useState(false)
  const [fb, setFb] = useState<Fb>(null)
  const [said, setSaid] = useState('')
  const lines = [ex.start, ...steps.map(s => s.math)]
  const shown = pending ? i + 1 : i
  useReport({ mode: 'solve', line: lines[i], movesDone: i, choosingSign: pending, checked }, onState)

  const commit = () => {
    const s = steps[i], k = i + 1
    setI(k); setPending(false)
    setFb({ tone: 'good', text: <MathText text={s.why[lang]} /> })
    setSaid(say(es, s, lang))
    if (k === n && !ex.check) finish()
  }
  const choose = () => {
    const s = steps[i]
    if (!flips(s.op, s.sym, lines[i])) return commit()
    setPending(true)
    setFb({ tone: 'info', text: es ? 'Dividir o multiplicar por un negativo refleja la recta respecto al 0. Mira hacia dónde va ahora el sombreado.' : 'Multiplying or dividing by a negative mirrors the line about 0. Look where the shading goes now.' })
    setSaid(es ? `${s.do.es}. La recta se refleja respecto al 0.` : `${s.do.en}. The line mirrors about 0.`)
  }
  const check = () => {
    setChecked(true)
    setFb({ tone: 'good', text: <MathText text={ex.check!.why[lang]} /> })
    setSaid(`${es ? 'Comprobación' : 'Check'}: ${ex.check!.math}.`)
    finish()
  }
  const rewind = (k: number) => {
    setI(k); setPending(false); setFb(null)
    setSaid(es ? `De vuelta a ${lines[k]}.` : `Back to ${lines[k]}.`)
  }

  // The picture: the set the shown line describes, moved from the line before.
  const now = readSet(lines[shown]), before = shown > 0 ? readSet(lines[shown - 1]) : null
  const move = shown > 0 ? moveOf(steps[shown - 1].sym) : null
  const pic = now ? drawSet(now.set) : { points: [], shade: [] }
  const hops: NLHop[] = move && before ? endsOf(before.set).flatMap(e => {
    const to = (e.v - move.d) / move.k
    return Math.abs(to - e.v) > 1e-9 ? [{ from: e.v, to, label: steps[shown - 1].sym }] : []
  }) : []
  const what = now?.what ?? 'x'
  const alt = (es ? `Recta numérica. Sombreado: los valores de ${what} que cumplen ${lines[shown]}.` : `Number line. Shaded: the values of ${what} that make ${lines[shown]} true.`) + (move && move.k < 0 ? (es ? ' La recta se reflejó respecto al 0.' : ' The line mirrored about 0.') : '')

  // Picking the new sign after a flip: the right line, and the same line with its sign left unflipped.
  const signChoices = () => {
    const right = steps[i].math, wrong = right.split(' ').map(t => (isRel(t) ? flipRel(t as Rel) : t)).join(' ')
    const r = now?.set.length === 1 ? now.set[0] : null
    const why = r && r.to === undefined && r.from !== undefined
      ? L(`The picture flipped: the shading now runs to the right of ${num(r.from)}, the numbers greater than ${num(r.from)}. ${wrong} says the opposite.`, `El dibujo se volteó: el sombreado ahora va a la derecha de ${num(r.from)}, los números mayores que ${num(r.from)}. ${wrong} dice lo contrario.`)
      : r && r.from === undefined && r.to !== undefined
        ? L(`The picture flipped: the shading now runs to the left of ${num(r.to)}, the numbers less than ${num(r.to)}. ${wrong} says the opposite.`, `El dibujo se volteó: el sombreado ahora va a la izquierda de ${num(r.to)}, los números menores que ${num(r.to)}. ${wrong} dice lo contrario.`)
        : L(`The picture flipped, and ${wrong} does not match the shading.`, `El dibujo se volteó, y ${wrong} no coincide con el sombreado.`)
    const both = [{ do: L(right, right), right: true }, { do: L(wrong, wrong), why, right: false }]
    return right.length % 2 ? both : both.reverse()
  }

  const done = i === n && !pending
  return <Lab lang={lang} start={ex.start} steps={steps.slice(0, i)} check={checked ? ex.check : null} onRewind={checked ? undefined : rewind} fb={fb} said={said}
    pic={<>
      <NumberLineDraw min={c.min} max={c.max} alt={alt} points={pic.points} shade={pic.shade} hops={hops} from={move ?? undefined} moveKey={String(shown)} />
      <p className="lm-caption">{es ? 'Sombreado: los valores de ' : 'Shaded: the values of '}<Maths text={what} />{es ? ' que lo cumplen.' : ' that make it true.'}</p>
    </>}
    tools={done && ex.check && !checked && <div className="ops-tool lm-center">
      <button type="button" className="btn small primary" onClick={check}><Icon name="check" size={16} /> {es ? 'Comprobar' : 'Check'}</button>
    </div>}
    after={!done && (pending
      ? <MoveChoices key={`sign${i}`} choices={signChoices()} lang={lang} onRight={commit} prompt={es ? '¿Qué línea dice el dibujo ahora?' : 'Which line matches the picture now?'} />
      : <MoveChoices key={i} choices={moveChoices(steps[i], [...steps.slice(i + 1), ...steps.slice(0, i)].map(s => s.do))} lang={lang} onRight={choose}
        prompt={i === 0 ? (es ? '¿Cuál es el primer paso?' : 'What is the first move?') : (es ? '¿Cuál es el siguiente paso?' : 'What is the next move?')} />)} />
}

/* ---------- inequality, interval, abs: mark the points, then the ends and the shading ---------- */

type Side = 'left' | 'right' | 'between' | 'outside'

function Mark({ c, lang, finish, onState }: Props & { c: Of<'inequality'> | Of<'interval'> | Of<'abs'> }) {
  const es = lang === 'es'
  const g = goalOf(c)
  const [log, setLog] = useState<Step[]>([])
  const [pos, setPos] = useState<number[]>(() => c.mode === 'interval' ? [c.min + 1, c.max - 1] : c.mode === 'abs' ? [c.dist === 1 ? 2 : 1] : [c.value === 0 ? 1 : 0])
  const [closed, setClosed] = useState<(boolean | null)[]>(g.ends.map(() => null))
  const [side, setSide] = useState<Side | null>(c.mode === 'interval' ? 'between' : null)
  const [checked, setChecked] = useState(false)
  const [fb, setFb] = useState<Fb>(null)
  const [said, setSaid] = useState('')
  const stage = log.length // 0: mark the points; 1: ends and shading; 2: drawn
  const drawn = stage === 2 || (stage === 1 && g.side === null)
  useReport({ mode: c.mode, goal: g.start, stage, points: pos, closed, side, checked }, onState)

  const refuse = (text: string) => setFb({ tone: 'bad', text })
  const commit = (move: Step) => {
    const next = [...log, move]
    setLog(next); setFb(null)
    setSaid(say(es, move, lang))
  }
  // The learner's points: one boundary, two ends, or the centre ± a distance.
  const marked = c.mode === 'abs' ? [c.center - pos[0], c.center + pos[0]] : pos
  const fit = (v: number) => Math.max(c.min, Math.min(c.max, v))
  const move = (j: number) => (v: number) => {
    setFb(null)
    if (c.mode === 'abs') {
      const d = Math.abs(v - c.center)
      setPos([Math.min(d, c.center - c.min, c.max - c.center)])
    } else if (c.mode === 'interval') setPos(j ? [pos[0], fit(Math.max(v, pos[0] + 1))] : [fit(Math.min(v, pos[1] - 1)), pos[1]])
    else setPos([fit(v)])
  }

  const mark = (at?: number) => {
    if (stage) return
    // A release or Enter passes where the marker is now (the state may not have caught up yet).
    const p0 = at === undefined ? pos[0] : c.mode === 'abs' ? Math.abs(at - c.center) : at
    if (c.mode === 'abs') {
      if (p0 !== c.dist) return refuse(es ? `Esos puntos están a ${num(p0)} de ${num(c.center)}. ${g.start} trata de los números que están exactamente a ${num(c.dist)} de ${num(c.center)}.` : `Those points are ${num(p0)} from ${num(c.center)}. ${g.start} is about the numbers exactly ${num(c.dist)} from ${num(c.center)}.`)
      const [a, b] = g.ends
      return commit({ op: 'split', do: L(`Go ${num(c.dist)} each way from ${num(c.center)}`, `Avanza ${num(c.dist)} hacia cada lado desde ${num(c.center)}`), math: `x = ${num(a)} | x = ${num(b)}` })
    }
    if (c.mode === 'inequality') {
      if (p0 !== c.value) return refuse(es ? `El límite de ${g.start} es el número con el que se compara x, donde x = ${num(c.value)} exactamente. ${num(p0)} no lo es.` : `The boundary of ${g.start} is the number x is compared with, where x = ${num(c.value)} exactly. ${num(p0)} is not it.`)
      return commit({ op: 'graph', focus: num(c.value), do: L(`Mark the boundary at ${num(c.value)}`, `Marca el límite en ${num(c.value)}`), math: `x = ${num(c.value)}` })
    }
    const [a, b] = g.ends
    if (pos[0] !== a || pos[1] !== b) return refuse(es ? `${g.start} empieza en ${num(a)} y termina en ${num(b)}; tus extremos están en ${num(pos[0])} y ${num(pos[1])}.` : `${g.start} starts at ${num(a)} and stops at ${num(b)}; your ends are on ${num(pos[0])} and ${num(pos[1])}.`)
    commit({ op: 'graph', do: L(`Mark the ends ${num(a)} and ${num(b)}`, `Marca los extremos ${num(a)} y ${num(b)}`), math: `x = ${num(a)} | x = ${num(b)}` })
  }

  const draw = () => {
    if (closed.some(v => v === null)) return refuse(es ? 'Primero elige, para cada extremo, si está incluido (cerrado) o no (abierto).' : 'First choose, for each end, whether it is included (closed) or left out (open).')
    if (side === null) return refuse(es ? 'Primero elige qué parte sombrear.' : 'First choose which part to shade.')
    if (side !== g.side) return refuse(sideWhy(c, g, side, es))
    const j = closed.findIndex((v, k) => v !== g.closed[k])
    if (j >= 0) return refuse(endWhy(c, g, j, es))
    const ends = g.ends.map((e, k) => `${g.closed[k] ? (es ? 'cerrado' : 'closed') : (es ? 'abierto' : 'open')} ${es ? 'en' : 'at'} ${num(e)}`).join(', ')
    const where = { left: ['shade to the left', 'sombrea a la izquierda'], right: ['shade to the right', 'sombrea a la derecha'], between: ['shade between', 'sombrea entre ellos'], outside: ['shade outside', 'sombrea por fuera'] }[side]
    commit({ op: 'graph', do: L(`${ends[0].toUpperCase()}${ends.slice(1)}, ${where[0]}`, `${ends[0].toUpperCase()}${ends.slice(1)}, ${where[1]}`), math: g.final })
  }

  const check = () => {
    setChecked(true)
    setFb({ tone: 'good', text: es ? `Prueba ${num(g.test)}, un número sombreado: ${g.check} es cierto.` : `Test ${num(g.test)}, a shaded number: ${g.check} is true.` })
    setSaid(`${es ? 'Comprobación' : 'Check'}: ${g.check}.`)
    finish()
  }
  const rewind = (k: number) => {
    setLog(log.slice(0, k)); setFb(null)
    if (k < 2) { setClosed(g.ends.map(() => null)); setSide(c.mode === 'interval' ? 'between' : null) }
    setSaid(es ? `De vuelta a ${k ? log[k - 1].math : g.start}.` : `Back to ${k ? log[k - 1].math : g.start}.`)
  }

  // The picture: the points being marked, then the ends and shading as chosen.
  const ends = stage ? g.ends : marked
  const decided = stage === 2 || g.side === null
  const points: NLPoint[] = stage ? ends.map((v, k) => (decided ? { v, open: !g.closed[k] } : closed[k] === null ? { v, ring: true } : { v, open: !closed[k] })) : []
  const shade = stage === 0 || side === null || (c.mode === 'abs' && c.region === 'eq') ? []
    : side === 'left' ? [{ to: ends[0] }] : side === 'right' ? [{ from: ends[0] }] : side === 'between' ? [{ from: ends[0], to: ends[1] }] : [{ to: ends[0] }, { from: ends[1] }]
  const hops: NLHop[] = c.mode === 'abs' && (stage || pos[0]) ? ends.map(e => ({ from: c.center, to: e, label: num(Math.abs(e - c.center)) })) : []
  if (c.mode === 'abs') points.unshift({ v: c.center, tone: 'accent2', label: es ? 'centro' : 'centre' })
  if (checked) points.push({ v: g.test, tone: 'good', label: '✓' })
  const names = c.mode === 'interval' ? [es ? 'Extremo izquierdo' : 'Left end', es ? 'Extremo derecho' : 'Right end'] : [c.mode === 'abs' ? (es ? 'Punto de la derecha' : 'Right point') : (es ? 'Límite' : 'Boundary')]
  const handles: NLHandle[] | undefined = stage ? undefined : (c.mode === 'abs' ? [c.center + pos[0]] : pos).map((v, j) => ({ v, name: names[j], onMove: move(j), onCommit: c.mode === 'interval' ? undefined : mark }))
  const alt = (es ? `Recta numérica de ${num(c.min)} a ${num(c.max)}.` : `Number line from ${num(c.min)} to ${num(c.max)}.`)
    + (stage === 0 ? ` ${es ? 'Marcas en' : 'Marks on'} ${marked.map(num).join(es ? ' y ' : ' and ')}.` : ` ${es ? 'Dibujo' : 'Drawing'}: ${drawn ? g.final : log[0].math}.`)

  const endLabel = (k: number) => c.mode === 'abs' ? (es ? 'Ambos extremos' : 'Both ends') : c.mode === 'interval' ? `${names[k]} (${num(g.ends[k])})` : `${names[0]} (${num(g.ends[0])})`
  const endOptions: [boolean, ReactNode][] = [
    [true, <><svg className="ico" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="5" fill="currentColor" stroke="currentColor" strokeWidth="2" /></svg>{es ? 'Cerrado (incluido)' : 'Closed (included)'}</>],
    [false, <><svg className="ico" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" strokeWidth="2" /></svg>{es ? 'Abierto (excluido)' : 'Open (left out)'}</>],
  ]
  const sideNames: Record<Side, string> = { left: es ? 'Izquierda' : 'Left', right: es ? 'Derecha' : 'Right', between: es ? 'Entre los puntos' : 'Between the points', outside: es ? 'Por fuera' : 'Outside' }

  return <Lab lang={lang} start={g.start} steps={log} check={checked ? { math: g.check } : null} onRewind={checked ? undefined : rewind} fb={fb} said={said}
    pic={<NumberLineDraw min={c.min} max={c.max} alt={alt} points={points} shade={shade} hops={hops} handles={handles} />}
    tools={<>
      {stage === 0 && <>
        <p className="ops-how lm-task"><strong>{c.mode === 'abs'
          ? (es ? `Marca los dos números que están a la misma distancia del centro ${num(c.center)}.` : `Mark the two numbers the same distance from the centre ${num(c.center)}.`)
          : c.mode === 'interval' ? (es ? 'Pon cada extremo del intervalo en su lugar.' : 'Put each end of the interval in its place.') : (es ? 'Marca el límite.' : 'Mark the boundary.')}</strong></p>
        <p className="ops-how">{es ? 'Toca o arrastra en la recta, o selecciona una marca y usa ← → y Enter.' : 'Tap or drag on the line, or select a marker and use ← → and Enter.'}</p>
        <div className="ops-tool lm-center">
          {c.mode === 'abs'
            ? <Nudge label={es ? 'Distancia al centro' : 'Distance from the centre'} v={pos[0]} set={v => move(0)(c.center + v)} min={0} max={Math.min(c.center - c.min, c.max - c.center)} es={es} />
            : pos.map((v, j) => <Nudge key={j} label={names[j]} v={v} set={move(j)} min={c.min} max={c.max} es={es} />)}
          <button type="button" className="btn small primary" onClick={() => mark()}>{c.mode === 'abs'
            ? (es ? `Marcar ${num(pos[0])} a cada lado` : `Mark ${num(pos[0])} each way`)
            : c.mode === 'interval' ? (es ? 'Marcar los extremos' : 'Mark the ends') : (es ? `Marcar el límite en ${num(pos[0])}` : `Mark the boundary at ${num(pos[0])}`)}</button>
        </div>
      </>}
      {stage === 1 && !drawn && <>
        <p className="ops-how lm-task"><strong>{es ? `¿Qué números cumplen ${g.start}? Decide los extremos y el sombreado.` : `Which numbers make ${g.start} true? Decide the ends and the shading.`}</strong></p>
        {(c.mode === 'abs' ? [0] : g.ends.map((_, k) => k)).map(k => <Toggle key={k} label={endLabel(k)} value={closed[k]} options={endOptions}
          set={v => { setFb(null); setClosed(c.mode === 'abs' ? [v, v] : closed.map((x, j) => (j === k ? v : x))) }} />)}
        {g.sides.length > 0 && <Toggle label={es ? 'Sombrear' : 'Shade'} value={side} set={v => { setFb(null); setSide(v) }} options={g.sides.map(s => [s, sideNames[s]] as [Side, ReactNode])} />}
      </>}
      {stage > 0 && !checked && <div className="ops-tool lm-center">
        <button type="button" className="btn small" onClick={() => rewind(log.length - 1)}><Icon name="arrow-left" size={16} /> {es ? 'Deshacer' : 'Undo'}</button>
        {drawn
          ? <button type="button" className="btn small primary" onClick={check}><Icon name="check" size={16} /> {es ? 'Comprobar' : 'Check'}</button>
          : <button type="button" className="btn small primary" onClick={draw}>{es ? 'Dibujarlo' : 'Draw it'}</button>}
      </div>}
    </>} />
}

interface Goal { start: string; final: string; ends: number[]; closed: boolean[]; side: Side | null; sides: Side[]; test: number; check: string; rel: string }

/** What the learner must draw, and the test value for the check. */
function goalOf(c: Of<'inequality'> | Of<'interval'> | Of<'abs'>): Goal {
  if (c.mode === 'inequality') {
    const start = `x ${c.rel} ${num(c.value)}`, set = readSet(start)!.set
    const test = sample(set.map(r => ({ ...r, closedFrom: false, closedTo: false }))) ?? c.value
    return { start, final: start, ends: [c.value], closed: [c.rel === '≤' || c.rel === '≥'], side: c.rel === '>' || c.rel === '≥' ? 'right' : 'left', sides: ['left', 'right'], test, check: `${num(test)} ${c.rel} ${num(c.value)}`, rel: c.rel }
  }
  if (c.mode === 'interval') {
    const r1 = c.closedFrom ? '≤' : '<', r2 = c.closedTo ? '≤' : '<'
    const start = `${num(c.from)} ${r1} x ${r2} ${num(c.to)}`
    const test = sample([{ from: c.from, to: c.to }]) ?? c.from
    return { start, final: start, ends: [c.from, c.to], closed: [c.closedFrom, c.closedTo], side: 'between', sides: [], test, check: `${num(c.from)} ${r1} ${num(test)} ${r2} ${num(c.to)}`, rel: r1 }
  }
  const a = c.center - c.dist, b = c.center + c.dist, start = absLine(c), rel = start.split(' ').at(-2)!
  const at = (t: number) => absText(c.center, num(t))
  if (c.region === 'eq') return { start, final: `x = ${num(a)} | x = ${num(b)}`, ends: [a, b], closed: [true, true], side: null, sides: [], test: b, check: `${at(a)} = ${num(c.dist)} | ${at(b)} = ${num(c.dist)}`, rel }
  const inside = c.region === 'inside', test = inside ? c.center : b + 1
  const lo = c.strict ? '<' : '≤', hi = c.strict ? '>' : '≥'
  return {
    start, final: inside ? `${num(a)} ${lo} x ${lo} ${num(b)}` : `x ${lo} ${num(a)} | x ${hi} ${num(b)}`, ends: [a, b], closed: [!c.strict, !c.strict],
    side: inside ? 'between' : 'outside', sides: ['between', 'outside'], test, check: `${at(test)} ${rel} ${num(c.dist)}`, rel,
  }
}

/** Why the chosen shading is wrong, with a test value from it. */
function sideWhy(c: Of<'inequality'> | Of<'interval'> | Of<'abs'>, g: Goal, side: Side, es: boolean): string {
  if (c.mode === 'abs') {
    const t = side === 'between' ? c.center : g.ends[1] + 1, d = Math.abs(t - c.center), at = absText(c.center, num(t))
    return es ? `Prueba ${num(t)}: ${at} = ${num(d)}, y ${num(d)} ${g.rel} ${num(c.dist)} es falso, así que esa parte no se sombrea.` : `Test ${num(t)}: ${at} = ${num(d)}, and ${num(d)} ${g.rel} ${num(c.dist)} is false, so that part is not shaded.`
  }
  const v = g.ends[0], t = side === 'left' ? (v > 0 ? 0 : v - 1) : (v < 0 ? 0 : v + 1)
  return es ? `Prueba ${num(t)}, un número de ese lado: ${num(t)} ${g.rel} ${num(v)} es falso, así que ese lado no forma parte de ${g.start}.` : `Test ${num(t)}, a number on that side: ${num(t)} ${g.rel} ${num(v)} is false, so that side is not part of ${g.start}.`
}

/** Why an end's circle is wrong: put the end itself in. */
function endWhy(c: Of<'inequality'> | Of<'interval'> | Of<'abs'>, g: Goal, j: number, es: boolean): string {
  const incl = g.closed[j], e = g.ends[j]
  const verdict = incl ? (es ? 'cierto, así que está incluido: círculo cerrado' : 'true, so it is included: closed circle') : (es ? 'falso, así que queda fuera: círculo abierto' : 'false, so it is left out: open circle')
  if (c.mode === 'abs') return es ? `En ${num(e)} la distancia al centro es ${num(c.dist)}, y ${num(c.dist)} ${g.rel} ${num(c.dist)} es ${verdict}.` : `At ${num(e)} the distance from the centre is ${num(c.dist)}, and ${num(c.dist)} ${g.rel} ${num(c.dist)} is ${verdict}.`
  const rel = c.mode === 'interval' ? (j ? (c.closedTo ? '≤' : '<') : (c.closedFrom ? '≤' : '<')) : g.rel
  const test = `${num(e)} ${rel} ${num(e)}`
  return es ? `Pon ${num(e)}: ${test} es ${verdict}.` : `Put ${num(e)} in: ${test} is ${verdict}.`
}
