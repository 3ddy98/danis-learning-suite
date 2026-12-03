import type { ReactNode } from 'react'
import type { Lang, LText } from '../../../types'
import Icon from '../../Icon'
import Feedback from '../Feedback'
import Ladder from '../../ops/Ladder'
import Announce from '../../ops/Announce'
import type { Lab } from './lab'

/* What Tile Lab, Bar Model and Phrase Builder share, following Balance Lab: a move log (the Ladder) beside the
   picture, refusals with a reason, the live announcer, undo by rewinding, and the check row at the end. */

/** The stage: the move log on one side, the picture and its tools on the other (on top on a phone). */
export function LabView<S>({ lab, lang, start, checkMath, canCheck, onCheck, pic, tools, extra }: {
  lab: Lab<S>; lang: Lang; start: string
  checkMath?: string; canCheck?: boolean; onCheck?: () => void
  pic: ReactNode; tools?: ReactNode; extra?: ReactNode
}) {
  const es = lang === 'es'
  const title = es ? 'Tus pasos' : 'Your moves'
  return <div className="ops-lab tb">
    <div className="ops-stage">
      <div className="ops-stage-work">
        <p className="ops-logtitle">{title}</p>
        <Ladder start={start} steps={lab.log.map(l => l.move)} lang={lang} check={lab.checked && checkMath ? { math: checkMath } : null}
          onRewind={lab.checked ? undefined : lab.rewind} label={title} />
      </div>
      <div className="ops-stage-pic">
        {pic}
        {!lab.checked && tools}
        <div className="row ops-labrow">
          {!lab.checked && <button type="button" className="btn small" disabled={!lab.log.length} onClick={() => lab.rewind(lab.log.length - 1)}>
            <Icon name="arrow-left" size={16} /> {es ? 'Deshacer' : 'Undo'}
          </button>}
          {canCheck && !lab.checked && <button type="button" className="btn small primary" onClick={onCheck}>
            <Icon name="check" size={16} /> {es ? 'Comprobar' : 'Check'}
          </button>}
          {extra}
        </div>
        <Feedback fb={lab.fb} />
      </div>
    </div>
    <Announce text={lab.said} />
  </div>
}

/** A − n + stepper (2…max by default), as in Balance Lab. */
export function Stepper({ k, set, min = 2, max = 9, lang, what }: { k: number; set: (k: number) => void; min?: number; max?: number; lang: Lang; what: [LText, LText] }) {
  return <span className="ops-stepper">
    <button type="button" className="btn small" disabled={k <= min} onClick={() => set(k - 1)} aria-label={what[0][lang]}>−</button>
    <span className="ops-k" aria-live="polite">{k}</span>
    <button type="button" className="btn small" disabled={k >= max} onClick={() => set(k + 1)} aria-label={what[1][lang]}>+</button>
  </span>
}

/** A tile on a tray button: the same shape and colour as on the board. */
export function TrayTile({ k, neg = false }: { k: 'x2' | 'x' | 'u'; neg?: boolean }) {
  const name = k === 'x2' ? 'x²' : k === 'x' ? 'x' : '1'
  return <span className={`tb-tile ${k}${neg ? ' neg' : ''}`} aria-hidden="true">{neg ? `−${name === '1' ? '1' : name}` : name}</span>
}
