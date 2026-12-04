import { useState } from 'react'
import { L, type LText } from '../../types'
import { useReport, type EngineProps } from './util'
import Maths from '../ops/Maths'
import MoveChoices from '../ops/MoveChoices'
import { moveChoices } from '../ops/logic'
import { phraseSlots, slotLine } from '../scene/tileLogic'
import { LabView } from './tiles/kit'
import { useLab } from './tiles/lab'

/* Phrase Builder: an everyday sentence becomes its equation. First the learner names the unknown; then the sentence
   is a row of phrase chips, and tapping a phrase drops its symbol into the equation, where it sits in the same
   colour as under its phrase. Config { scenes: [{ say, parts: [{ text, sym? }], unknown, build }] }. */

/** One situation: the sentence in phrases, each with the symbol it becomes in `build`; phrases without `sym` only
 *  link the others. `unknown` is what x stands for. */
interface PhraseScene { say: LText; parts: { text: LText; sym?: string }[]; unknown: LText; build: string }

const isLText = (v: unknown): v is LText => !!v && typeof v === 'object' && typeof (v as LText).en === 'string' && typeof (v as LText).es === 'string'
function readScenes(v: unknown): PhraseScene[] {
  return (Array.isArray(v) ? v : []).filter((s): s is PhraseScene => !!s && typeof s === 'object' && typeof s.build === 'string' && isLText(s.say) && isLText(s.unknown)
    && Array.isArray(s.parts) && s.parts.every((p: { text: unknown }) => isLText(p?.text)))
}

export default function Translate(props: EngineProps) {
  const es = props.lang === 'es'
  const [scenes] = useState(() => readScenes(props.cfg.params.scenes))
  const [i, setI] = useState(0)
  if (!scenes.length) return null
  return <>
    <p className="muted small tb-round">{es ? 'Situación' : 'Situation'} {i + 1} / {scenes.length}</p>
    <Round key={i} {...props} sc={scenes[i]} next={i + 1 < scenes.length ? () => setI(i + 1) : undefined} />
  </>
}

const bare = (s: string) => s.replace(/[.,;:]+$/, '')
// A symbol keeps one colour under its phrase and in the equation: teal with a letter, amber for a number.
const symTone = (s = '') => (/[A-Za-z]/.test(s) ? 'ops-var' : 'ops-num')

function Round({ sc, lang, finish, onState, next }: EngineProps & { sc: PhraseScene; next?: () => void }) {
  const es = lang === 'es'
  const slots = phraseSlots(sc.build, sc.parts.map(p => p.sym))
  const none = sc.parts.map(() => false)
  const lab = useLab<boolean[]>(none, lang)
  const placed = lab.state
  const [named, setNamed] = useState(false)
  const [lit, setLit] = useState<number | null>(null)
  const start = slotLine(sc.build, slots, none)
  const done = slots.every((r, i) => !r || placed[i])
  useReport({ situation: sc.say.en, named, line: slotLine(sc.build, slots, placed), done }, onState)

  // Naming the unknown: the phrases that carry a known number are the tempting wrong answers.
  const known = sc.parts.filter(p => p.sym && !/[A-Za-z]/.test(p.sym)).slice(0, 2)
  const choices = moveChoices({ do: sc.unknown, alts: known.map(p => ({
    do: L(bare(p.text.en), bare(p.text.es)),
    why: L(`“${bare(p.text.en)}” is already given in the sentence: ${p.sym}. x names what you don't know yet.`, `«${bare(p.text.es)}» ya viene en la frase: ${p.sym}. x nombra lo que aún no sabes.`),
  })) })
  const name = () => {
    setNamed(true)
    lab.note({ tone: 'info', text: es ? `x = ${sc.unknown.es}. Ahora toca las frases que llevan un símbolo.` : `x = ${sc.unknown.en}. Now tap the phrases that carry a symbol.` })
  }

  const tap = (i: number) => {
    const p = sc.parts[i], text = p.text[lang]
    if (placed[i]) return lab.note({ tone: 'info', text: es ? `«${bare(text)}» ya está en la ecuación: ${p.sym}.` : `“${bare(text)}” is already in the equation: ${p.sym}.` })
    if (!p.sym || !slots[i]) return lab.refuse(es
      ? `«${bare(text)}» no lleva símbolo propio: une las otras piezas.`
      : `“${bare(text)}” has no symbol of its own: it links the other pieces.`, `p${i}`)
    const now = placed.map((v, j) => v || j === i)
    const line = slotLine(sc.build, slots, now)
    const fin = slots.every((r, j) => !r || now[j])
    lab.commit([{ state: now, move: { op: 'rewrite', sym: p.sym, math: line, do: L(`“${bare(p.text.en)}” → ${p.sym}`, `«${bare(p.text.es)}» → ${p.sym}`) } }], '',
      fin ? { tone: 'good', text: es ? `La frase ya es la ecuación ${sc.build}, con x = ${sc.unknown.es}.` : `The sentence is now the equation ${sc.build}, with x = ${sc.unknown.en}.` } : null)
    if (fin && !next) finish()
  }

  // The equation as it fills: open slots are dashed boxes; each placed symbol keeps its phrase's colours.
  const order = slots.map((r, i) => ({ r, i })).filter((s): s is { r: [number, number]; i: number } => !!s.r).sort((a, b) => a.r[0] - b.r[0])
  const pieces: { text: string; slot?: number }[] = []
  let at = 0
  for (const { r, i } of order) {
    if (r[0] > at) pieces.push({ text: sc.build.slice(at, r[0]) })
    pieces.push({ text: sc.build.slice(r[0], r[1]), slot: i })
    at = r[1]
  }
  if (at < sc.build.length) pieces.push({ text: sc.build.slice(at) })
  const eq = <p className="tb-build" aria-label={(es ? 'Ecuación: ' : 'Equation: ') + slotLine(sc.build, slots, placed)}>
    {pieces.map((p, k) => p.slot === undefined
      ? <span key={k} className="tb-fixed"><Maths text={p.text.trim()} /></span>
      : placed[p.slot] ? <span key={k} className={`tb-slot on ${symTone(p.text)}${lit === p.slot ? ' lit' : ''}`}><Maths text={p.text} /></span>
        : <span key={k} className="tb-slot">?</span>)}
  </p>

  const pic = <div className="tb-phrase">
    <p className="tb-say">{sc.say[lang]}</p>
    {!named
      ? <>
        <p className="tb-sentence">{sc.parts.map(p => p.text[lang]).join(' ')}</p>
        <MoveChoices choices={choices} lang={lang} prompt={es ? 'Primero nombra la incógnita. x es…' : 'First name the unknown. x is…'} onRight={name} />
      </>
      : <>
        <p className="tb-unknown"><Maths text="x" /> = {sc.unknown[lang]}</p>
        <div className="tb-chips tb-sentence" role="group" aria-label={es ? 'Frases' : 'Phrases'}>
          {sc.parts.map((p, i) => <button key={i} type="button" className={`tb-phrasechip${placed[i] ? ' on' : ''}${lab.shake === `p${i}` ? ' scn-shake' : ''}${lit === i ? ' lit' : ''}`}
            onClick={() => tap(i)} onMouseEnter={() => setLit(i)} onMouseLeave={() => setLit(null)} onFocus={() => setLit(i)} onBlur={() => setLit(null)}
            aria-label={placed[i] ? `${p.text[lang]} → ${p.sym}` : p.text[lang]}>
            <span>{p.text[lang]}</span>
            {placed[i] && <span className={`tb-phrasesym ${symTone(p.sym)}`} aria-hidden="true"><Maths text={p.sym!} /></span>}
          </button>)}
        </div>
        {eq}
      </>}
  </div>
  return <LabView lab={lab} lang={lang} start={start} pic={pic}
    tools={named && !done && <p className="ops-how">{es ? 'Toca una frase: su símbolo cae en la ecuación.' : 'Tap a phrase: its symbol drops into the equation.'}</p>}
    extra={done && next && <button type="button" className="btn small primary" onClick={next}>{es ? 'Siguiente situación' : 'Next situation'}</button>} />
}
