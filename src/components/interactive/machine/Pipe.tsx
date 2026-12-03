import { Fragment, useId, useState, type CSSProperties, type DragEvent, type ReactNode } from 'react'
import Icon from '../../Icon'
import Maths from '../../ops/Maths'
import { opText, type Op } from '../../scene/lineLogic'

/* The machine as a row of boxes: a value goes in, through each op box, and every value in between is written down
   (1 → ×3 → 3 → +2 → 5). Values appear one after another (`runKey` replays it); with reduced motion, all at once. */

export function Pipe({ values, ops, hidden, name, custom, runKey, onSlot, onDrop, bad, label, slotName }: {
  /** The value going in, then the value after each box; null shows "?". */
  values: (string | null)[]
  /** The boxes; null is an empty slot. */
  ops: (Op | null)[]
  /** A mystery machine: one dark box with its name and "?". */
  hidden?: boolean
  name?: string
  /** One box that says what it does in words ("always 5", "±√"). */
  custom?: string
  runKey?: string | number
  /** Tap a filled slot to take its card back; drop a card on a slot. */
  onSlot?: (i: number) => void
  onDrop?: (i: number, card: number) => void
  /** The output is wrong: crossed out. */
  bad?: boolean
  label: string
  slotName?: (i: number) => string
}) {
  const val = (v: string | null, i: number, out = false) => <span className={`lm-v${out ? ' out' : ''}${out && bad ? ' bad' : ''}`} style={{ '--i': i } as CSSProperties}>
    {v === null ? '?' : <Maths text={v} />}{out && bad && <Icon name="x" size={16} />}
  </span>
  const box = (o: Op | null, i: number): ReactNode => {
    const drop = onDrop && { onDragOver: (e: DragEvent) => e.preventDefault(), onDrop: (e: DragEvent) => { e.preventDefault(); onDrop(i, Number(e.dataTransfer.getData('text/plain'))) } }
    if (custom) return <span className="lm-box">{custom}</span>
    if (!o) return <span className="lm-box slot" {...drop} aria-label={slotName?.(i)}>?</span>
    if (onSlot) return <button type="button" className="lm-box" onClick={() => onSlot(i)} {...drop} aria-label={slotName?.(i)}><Maths text={opText(o)} /></button>
    return <span className="lm-box"><Maths text={opText(o)} /></span>
  }
  return <div key={runKey} className="lm-pipe" role="group" aria-label={label}>
    {val(values[0], 0)}
    {hidden
      ? <><span className="lm-seg"><span className="lm-arrow" aria-hidden="true" /><span className="lm-box mystery"><span>{name || '?'}</span></span></span><span className="lm-seg"><span className="lm-arrow" aria-hidden="true" />{val(values.at(-1) ?? null, 1, true)}</span></>
      : ops.map((o, i) => <Fragment key={i}>
        <span className="lm-seg"><span className="lm-arrow" aria-hidden="true" />{box(o, i)}</span>
        <span className="lm-seg"><span className="lm-arrow" aria-hidden="true" />{val(values[i + 1] ?? null, i + 1, i === ops.length - 1)}</span>
      </Fragment>)}
  </div>
}

/** The op cards: tap one to put it in the next empty slot, or drag it onto a slot. */
export function Cards({ cards, used, onPick, label, name }: { cards: Op[]; used: number[]; onPick: (i: number) => void; label: string; name: (o: Op) => string }) {
  return <div className="lm-cards" role="group" aria-label={label}>
    {cards.map((c, i) => <button key={i} type="button" className="btn lm-card" draggable={!used.includes(i)} disabled={used.includes(i)}
      onDragStart={e => e.dataTransfer.setData('text/plain', String(i))} onClick={() => onPick(i)} aria-label={name(c)}>
      <Maths text={opText(c)} />
    </button>)}
  </div>
}

/** Type a prediction and try it. The text stays when it is refused, so it can be fixed. */
export function Predict({ label, button, onTry, optional = false }: { label: string; button: string; onTry: (s: string) => boolean; optional?: boolean }) {
  const [s, setS] = useState('')
  const id = useId()
  return <form className="lm-predict" onSubmit={e => { e.preventDefault(); if ((optional || s.trim()) && onTry(s)) setS('') }}>
    <label htmlFor={id}>{label}</label>
    <input id={id} className="input" inputMode="decimal" autoComplete="off" value={s} onChange={e => setS(e.target.value)} />
    <button type="submit" className="btn small primary">{button}</button>
  </form>
}
