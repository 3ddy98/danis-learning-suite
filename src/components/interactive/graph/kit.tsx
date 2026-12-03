import type { KeyboardEvent, PointerEvent, ReactNode } from 'react'
import type { Lang, Scene } from '../../../types'
import Icon from '../../Icon'
import Ladder from '../../ops/Ladder'
import Maths from '../../ops/Maths'
import Announce from '../../ops/Announce'
import Feedback from '../Feedback'
import { useReport } from '../util'
import { PlaneScene } from '../../scene/plane'
import type { Frame } from '../../scene/planeLogic'
import type { Moves } from './moves'

export type PlaneS = Extract<Scene, { kind: 'plane' }>
type Ptr = { onPointerDown: (e: PointerEvent<SVGElement>) => void; onPointerMove: (e: PointerEvent<SVGElement>) => void }

/** The Graph Lab layout (the engine pattern): the move log on one side; the plane, the readouts, the controls and the
 *  feedback on the other; the announcer. Controls hide when the game is over; readouts stay. */
export function Lab<S>({ m, lang, start, scene, alt, overlay, info, tools, actions, report, onState }: {
  m: Moves<S>; lang: Lang; start: string; scene: PlaneS; alt: string; overlay?: (f: Frame) => ReactNode
  info?: ReactNode; tools?: ReactNode; actions?: ReactNode; report: object; onState: (s: unknown) => void
}) {
  const es = lang === 'es'
  useReport({ ...report, moves: m.steps.map(s => s.do.en), done: m.over }, onState)
  return <div className="ops-lab gl-lab">
    <div className="ops-stage">
      <div className="ops-stage-work">
        <p className="ops-logtitle">{es ? 'Tus pasos' : 'Your moves'}</p>
        <Ladder start={start} steps={m.steps} lang={lang} check={m.check ? { math: m.check } : null}
          onRewind={m.over ? undefined : m.rewind} label={es ? 'Tus pasos' : 'Your moves'} />
      </div>
      <div className="ops-stage-pic">
        <PlaneScene scene={scene} lang={lang} alt={alt}>{overlay}</PlaneScene>
        {info}
        {!m.over && tools}
        {!m.over && <div className="row ops-labrow">
          <button type="button" className="btn small" disabled={!m.steps.length} onClick={() => m.rewind(m.steps.length - 1)}>
            <Icon name="arrow-left" size={16} /> {es ? 'Deshacer' : 'Undo'}
          </button>
          {actions}
        </div>}
        <Feedback fb={m.fb} />
      </div>
    </div>
    <Announce text={m.said} />
  </div>
}

/** One parameter the learner moves a step at a time: − value +. */
export function Stepper({ name, value, label, onStep, lang, disabled = false }: { name: string; value: string; label: ReactNode; onStep: (d: 1 | -1) => void; lang: Lang; disabled?: boolean }) {
  const es = lang === 'es'
  return <div className="gl-stepper" role="group" aria-label={`${name}: ${value}`}>
    <span className="gl-steplabel">{label}</span>
    <span className="ops-stepper">
      <button type="button" className="btn small" disabled={disabled} onClick={() => onStep(-1)} aria-label={`${es ? 'Bajar' : 'Decrease'} ${name}`}>−</button>
      <output className="gl-val"><Maths text={`${name} = ${value}`} /></output>
      <button type="button" className="btn small" disabled={disabled} onClick={() => onStep(1)} aria-label={`${es ? 'Subir' : 'Increase'} ${name}`}>+</button>
    </span>
  </div>
}

/** A handle on the plane. With `keys` it is a keyboard slider (arrow keys); without, a pointer-only grip whose
 *  value has a stepper elsewhere, so it is hidden from the keyboard path. */
export function Handle({ at: [px, py], shape = 'dot', fill: tone = 'var(--accent2)', name, text, now, keys, ptr, shake = false }: {
  at: [number, number]; shape?: 'dot' | 'square' | 'ring'; fill?: string; name: string; text: string; now: number
  keys?: (e: KeyboardEvent) => void; ptr: Ptr; shake?: boolean
}) {
  const fill = shape === 'ring' ? 'var(--card)' : tone
  return <g className={`ia-handle gl-handle${shake ? ' gl-shake' : ''}`} {...ptr} {...(keys
    ? { role: 'slider', tabIndex: 0, 'aria-label': name, 'aria-valuetext': text, 'aria-valuenow': now, onKeyDown: keys }
    : { 'aria-hidden': true })}>
    <circle className="ia-ring" cx={px} cy={py} r="17" />
    <circle cx={px} cy={py} r="24" fill="transparent" />
    {shape === 'square'
      ? <rect x={px - 8} y={py - 8} width="16" height="16" rx="3" fill={fill} stroke="var(--card)" strokeWidth="2.5" />
      : <circle cx={px} cy={py} r="9" fill={fill} stroke={shape === 'ring' ? tone : 'var(--card)'} strokeWidth={shape === 'ring' ? 3.5 : 2.5} />}
  </g>
}

/** The plot area as one big target: drag on it (`ptr`), or tap it (`onTap` gets the plane coordinates). */
export function Pad({ f, ptr, onTap }: { f: Frame; ptr?: Ptr; onTap?: (x: number, y: number) => void }) {
  const up = onTap && ((e: PointerEvent<SVGElement>) => {
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(e.currentTarget.ownerSVGElement!.getScreenCTM()!.inverse())
    onTap(f.ix(p.x), f.iy(p.y))
  })
  return <rect className="ia-hit gl-pad" x={f.sx(f.x0)} y={f.sy(f.y1)} width={f.sx(f.x1) - f.sx(f.x0)} height={f.sy(f.y0) - f.sy(f.y1)} fill="transparent" aria-hidden="true"
    {...ptr} onPointerUp={up} />
}

/** Small glyphs that link a readout to its shape on the plane (never colour alone). */
export const Stairs = () => <svg className="gl-glyph" viewBox="0 0 16 16" aria-hidden="true"><path d="M1 15H6V10H11V5H15" /></svg>
export const Dot = () => <svg className="gl-glyph" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="5" /></svg>

/** A readout row: glyph, words and a short maths string. */
export function Read({ glyph, children }: { glyph?: ReactNode; children: ReactNode }) {
  return <li className="gl-read">{glyph}<span>{children}</span></li>
}

/** The main check button. */
export function CheckBtn({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return <button type="button" className="btn small primary" onClick={onClick}><Icon name="check" size={16} /> {children}</button>
}
