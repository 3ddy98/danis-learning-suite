import { useEffect, useState } from 'react'
import type { Example, Lang, LText } from '../types'
import { t } from '../i18n'
import Icon from './Icon'
import MathText from './MathText'
import Ladder from './ops/Ladder'
import OpChip from './ops/OpChip'
import MoveChoices from './ops/MoveChoices'
import Announce from './ops/Announce'
import { moveChoices } from './ops/logic'
import SceneView from './scene/SceneView'

/**
 * The worked-example player (docs/BUILD-PLAN.md section 4): tabs for the lesson's examples; for each, the path of
 * moves as chips, the ladder beside the picture, and before every move a prediction from three chips.
 * Nothing plays on its own except "Play the rest".
 */
export default function ExamplePlayer({ examples, lang }: { examples: Example[]; lang: Lang }) {
  const [idx, setIdx] = useState(0)
  return <div className="xp">
    {examples.length > 1 && <div className="extabs" role="tablist" aria-label={t(lang, 'examples')}>
      {examples.map((_ex, n) => <button key={n} type="button" role="tab" aria-selected={idx === n} aria-controls="example-panel"
        className={`extab ${idx === n ? 'on' : ''}`} onClick={() => setIdx(n)}>{t(lang, 'example')} {n + 1}</button>)}
    </div>}
    <div id="example-panel" role="tabpanel">
      <Player key={idx} ex={examples[idx]} pool={examples.filter((_e, n) => n !== idx).flatMap(e => e.steps.map(s => s.do))} lang={lang} />
    </div>
  </div>
}

function Player({ ex, pool, lang }: { ex: Example; pool: LText[]; lang: Lang }) {
  const es = lang === 'es'
  const steps = ex.steps, n = steps.length
  const [i, setI] = useState(0) // moves shown
  const [seen, setSeen] = useState(0) // the furthest move shown so far
  const [checked, setChecked] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [called, setCalled] = useState(false)
  const [said, say] = useState('')

  const show = (k: number, predicted = false) => {
    setI(k)
    setSeen(s => Math.max(s, k))
    setCalled(predicted)
    setChecked(false)
    if (k > 0) say(`${es ? 'Paso' : 'Step'} ${k}: ${steps[k - 1].do[lang]}. ${es ? 'Ahora' : 'Now'}: ${steps[k - 1].math}`)
  }
  const check = () => {
    setChecked(true)
    if (ex.check) say(`${es ? 'Comprobación' : 'Check'}: ${ex.check.math}. ${ex.check.why[lang]}`)
  }
  const stop = () => setPlaying(false)

  const done = i === n && (checked || !ex.check)
  useEffect(() => {
    if (!playing) return
    // One beat per move: long enough for its animation (≈0.8 s) and a moment to read.
    const id = setTimeout(() => (i < n ? show(i + 1) : !done ? check() : setPlaying(false)), 2000)
    return () => clearTimeout(id)
  }, [playing, i, checked]) // eslint-disable-line react-hooks/exhaustive-deps

  const scene = [ex.scene, ...steps.slice(0, i).map(s => s.scene)].filter(Boolean).pop()
  const last = i > 0 ? steps[i - 1] : null
  const predicting = !playing && i === seen && i < n
  const others = [...steps.slice(i + 1), ...steps.slice(0, i)].map(s => s.do).concat(pool)
  const why = checked && ex.check ? ex.check.why : last?.why

  return <div className="xp-player">
    <h3 className="extitle"><MathText text={ex.title[lang]} /></h3>
    <ol className="xp-path" aria-label={es ? 'Camino de la solución' : 'Solution path'}>
      {steps.map((s, k) => <li key={k}>
        <button type="button" className={`xp-pathbtn${k === i - 1 && !checked ? ' on' : ''}`} disabled={k >= seen}
          aria-label={k < seen ? `${es ? 'Ir al paso' : 'Go to step'} ${k + 1}: ${s.do[lang]}` : `${es ? 'Paso' : 'Step'} ${k + 1}`}
          onClick={() => { stop(); show(k + 1) }}>
          {k < seen ? <OpChip step={s} lang={lang} small /> : <span className="xp-pathq">{k + 1}</span>}
        </button>
      </li>)}
      {ex.check && <li><span className={`xp-pathbtn${checked ? ' on' : ''}${checked || done ? '' : ' muted'}`}>
        <OpChip step={{ op: 'check' }} lang={lang} small />
      </span></li>}
    </ol>

    <div className="ops-stage">
      <div className="ops-stage-work">
        <Ladder start={ex.start} steps={steps.slice(0, i)} check={checked ? ex.check : null} lang={lang}
          onRewind={k => { stop(); show(k) }} />
        {why && <p className="ops-why" key={`${i}-${checked}`}>
          {called && <span className="ops-called"><Icon name="check" size={16} /> {es ? 'Lo anticipaste' : 'You called it'}</span>}
          <strong>{es ? '¿Por qué? ' : 'Why? '}</strong><MathText text={why[lang]} />
        </p>}
        {done && <p className="ops-answer"><strong>{es ? 'Respuesta: ' : 'Answer: '}</strong><MathText text={ex.answer[lang]} /></p>}
      </div>
      {scene && <div className="ops-stage-pic"><SceneView scene={scene} lang={lang} caption /></div>}
    </div>

    {predicting && <MoveChoices key={i} choices={moveChoices(steps[i], others)} lang={lang} onRight={() => show(i + 1, true)}
      prompt={i === 0 ? (es ? '¿Cuál es el primer paso?' : 'What is the first move?') : (es ? '¿Cuál es el siguiente paso?' : 'What is the next move?')}>
      <button type="button" className="link small" onClick={() => show(i + 1)}>{es ? 'Solo muéstramelo' : 'Just show me'}</button>
    </MoveChoices>}

    <div className="row xp-controls">
      <button type="button" className="btn small" disabled={i === 0 && !checked} onClick={() => { stop(); if (checked) setChecked(false); else show(i - 1) }}>
        <Icon name="arrow-left" size={16} /> {t(lang, 'back')}
      </button>
      {!playing && !predicting && i < n && <button type="button" className="btn small" onClick={() => show(i + 1)}>
        {es ? 'Paso siguiente' : 'Next step'} <Icon name="arrow-right" size={16} />
      </button>}
      {!playing && i === n && !done && <button type="button" className="btn small primary" onClick={check}>
        <Icon name="check" size={16} /> {es ? 'Comprueba la respuesta' : 'Check the answer'}
      </button>}
      <button type="button" className="btn small ghost" onClick={() => { if (done) show(0); setPlaying(!playing) }}>
        {!playing && <Icon name={done ? 'refresh' : 'play'} size={16} />}
        {playing ? (es ? 'Pausar' : 'Pause') : done ? (es ? 'Ver de nuevo' : 'Replay') : (es ? 'Reproducir el resto' : 'Play the rest')}
      </button>
    </div>
    <Announce text={said} />
  </div>
}
