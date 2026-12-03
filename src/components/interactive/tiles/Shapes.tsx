import { useState } from 'react'
import { L } from '../../../types'
import { num as param, useReport, type EngineProps } from '../util'
import { keyGo, largestSquare, tappable } from '../../scene/tileLogic'
import { LabView, Stepper, TrayTile } from './kit'
import { useDrag, useLab } from './lab'

/* Tile Lab, the square modes.
   difference: cut the n × n corner out of the x² square, then slide the strip under the rest: (x + n)(x − n).
   complete: split the x-tiles along two sides of x², then fill the missing corner with unit tiles.
   square: build the largest square from n unit tiles; n may be a list, played in order. */

/* ---------- difference: x² − n² ---------- */

export function Difference({ cfg, lang, finish, onState }: EngineProps) {
  const es = lang === 'es'
  const n = param(cfg.params.n, 3), N = n * n
  const start = `x² − ${N}`
  const lab = useLab<0 | 1 | 2>(0, lang)
  const st = lab.state
  useReport({ mode: 'difference', start, line: lab.log.at(-1)?.move.math ?? start, stage: ['whole', 'cut', 'slid'][st] }, onState)

  const cut = () => lab.commit([{ state: 1, move: { op: 'rewrite', focus: `${N}`, math: `x² − ${n}²`,
    do: L(`Cut the ${n} × ${n} corner out of the x² square`, `Recorta la esquina de ${n} × ${n} del cuadrado x²`) } }],
  es ? `Queda una L. Su corte punteado la divide en dos piezas.` : `An L is left. The dashed cut splits it into two pieces.`,
  { tone: 'info', text: es ? `Queda una L de área x² − ${N}. Desliza la tira delgada debajo de la pieza grande.` : `An L of area x² − ${N} is left. Slide the thin strip under the big piece.` })
  const slide = () => {
    if (st === 0) return lab.refuse(es ? `x² − ${N} es el cuadrado x² sin ${N}: primero recorta la esquina de ${n} × ${n}.` : `x² − ${N} is the x² square with ${N} taken away: cut the ${n} × ${n} corner out first.`, 'strip')
    lab.commit([{ state: 2, move: { op: 'factor', math: `(x + ${n})(x − ${n})`,
      do: L(`Slide the ${n} by (x − ${n}) strip under the big piece`, `Desliza la tira de ${n} por (x − ${n}) debajo de la pieza grande`) } }],
    es ? `Ahora es un rectángulo de x + ${n} por x − ${n}.` : `It is now a rectangle, x + ${n} by x − ${n}.`,
    { tone: 'info', text: es ? `Un rectángulo de lados x + ${n} y x − ${n}: x² − ${N} = (x + ${n})(x − ${n}). Pulsa «Comprobar».` : `A rectangle with sides x + ${n} and x − ${n}: x² − ${N} = (x + ${n})(x − ${n}). Press Check.` })
  }
  const stay = () => lab.refuse(st === 0
    ? (es ? `Toca la esquina de ${n} × ${n}: x² − ${N} le quita ${N} al cuadrado.` : `Tap the ${n} × ${n} corner: x² − ${N} takes ${N} away from the square.`)
    : (es ? `Esta pieza se queda. Desliza la tira delgada: su lado x − ${n} encaja bajo esta pieza.` : `This piece stays put. Slide the thin strip: its x − ${n} side fits along the bottom of this piece.`), 'big')
  const drag = useDrag((_i, zone) => { if (zone === 'below') slide() })
  // The check puts in an x bigger than n, so both sides stay positive.
  const X = n + 2, check = () => { lab.check(es ? `Con x = ${X}, (x + ${n})(x − ${n}) y x² − ${N} valen ${X * X - N}. Al multiplicar, −${n}x y +${n}x se anulan.` : `With x = ${X}, (x + ${n})(x − ${n}) and x² − ${N} both come to ${X * X - N}. Multiplied out, −${n}x and +${n}x cancel.`); finish() }

  const Lx = 200, u = Math.min(20, 100 / n), c = n * u, X0 = 70, Y0 = 40
  const strip = st === 2 ? `translate(${X0}px, ${Y0 + Lx + c}px) rotate(-90deg)` : `translate(${X0 + Lx - c}px, ${Y0}px)`
  const alt = [
    es ? `Cuadrado de lado x con una esquina de ${n} × ${n} marcada.` : `A square of side x with an ${n} × ${n} corner marked.`,
    es ? `Esquina recortada: queda una L, cortada en una pieza de x − ${n} por x y una tira de ${n} por x − ${n}.` : `Corner cut out: an L is left, cut into an (x − ${n}) by x piece and an ${n} by (x − ${n}) strip.`,
    es ? `La tira está debajo: un rectángulo de x − ${n} por x + ${n}.` : `The strip is underneath: a rectangle x − ${n} wide and x + ${n} tall.`,
  ][st]
  const T = (x: number, y: number, t: string, anchor: 'middle' | 'end' | 'start' = 'middle') => <text x={x} y={y} textAnchor={anchor} className="scn-label">{t}</text>
  const grid = (x: number, y: number) => Array.from({ length: n * n }, (_, i) => <rect key={i} className="scn-sub" x={x + (i % n) * u} y={y + Math.floor(i / n) * u} width={u} height={u} />)
  const pic = <svg viewBox={`0 0 ${X0 + Lx + 50} ${Y0 + Lx + c + 16}`} className="figsvg scn-svg tb-diff" role="group" aria-label={alt}>
    {st === 0
      ? <g className={`scn-cell x scn-take${lab.shake === 'big' ? ' scn-shake' : ''}`} {...tappable({ take: stay, name: es ? 'El cuadrado x²' : 'The x² square' })}>
        <rect x={X0} y={Y0} width={Lx} height={Lx} />
        <text x={X0 + (Lx - c) / 2} y={Y0 + (Lx - c) / 2 + 6} textAnchor="middle" className="scn-ctext">x²</text>
      </g>
      : <>
        {st === 1 && <rect className="tb-hole" x={X0 + Lx - c} y={Y0 + Lx - c} width={c} height={c} />}
        <g className={`scn-cell x scn-take${lab.shake === 'big' ? ' scn-shake' : ''}`} {...tappable({ take: stay, name: es ? 'La pieza grande' : 'The big piece' })}>
          <rect x={X0} y={Y0} width={Lx - c} height={Lx} />
        </g>
        {st === 1 && <rect className="tb-dropzone" data-drop="below" x={X0} y={Y0 + Lx + 2} width={Lx - c} height={c - 2} />}
      </>}
    {st > 0 && <g className={`scn-cell x tb-slide${st === 1 ? ' scn-take scn-pulse' : ''}${drag.over === 'below' ? ' on' : ''}`} style={{ transform: strip }}
      {...(st === 1 ? { ...tappable({ take: slide, name: es ? 'Deslizar la tira' : 'Slide the strip' }), ...drag.source('strip', <span className="tb-tile x">x − {n}</span>) } : {})}>
      <rect x={0} y={0} width={c} height={Lx - c} />
    </g>}
    {st === 0 && <g className={`scn-cell k neg scn-take tb-corner${lab.shake === 'strip' ? ' scn-shake' : ''}`} role="button" tabIndex={0} onClick={cut} onKeyDown={keyGo(cut)}
      aria-label={es ? `Recortar la esquina de ${n} × ${n}` : `Cut out the ${n} × ${n} corner`}>
      <rect x={X0 + Lx - c} y={Y0 + Lx - c} width={c} height={c} />
      {grid(X0 + Lx - c, Y0 + Lx - c)}
      <text x={X0 + Lx - c / 2} y={Y0 + Lx - c / 2 + 6} textAnchor="middle" className="scn-ctext">{N}</text>
    </g>}
    {st === 0 && <>{T(X0 + Lx / 2, Y0 - 10, 'x')}{T(X0 - 10, Y0 + Lx / 2 + 6, 'x', 'end')}{T(X0 + Lx + 8, Y0 + Lx - c / 2 + 6, `${n}`, 'start')}</>}
    {st === 1 && <>{T(X0 + (Lx - c) / 2, Y0 - 10, `x − ${n}`)}{T(X0 + Lx - c / 2, Y0 - 10, `${n}`)}{T(X0 - 10, Y0 + Lx / 2 + 6, 'x', 'end')}
      {T(X0 + Lx + 6, Y0 + (Lx - c) / 2 + 6, `x − ${n}`, 'start')}<line className="tb-cut" x1={X0 + Lx - c} x2={X0 + Lx - c} y1={Y0} y2={Y0 + Lx - c} /></>}
    {st === 2 && <>{T(X0 + (Lx - c) / 2, Y0 - 10, `x − ${n}`)}{T(X0 - 10, Y0 + Lx / 2 + 6, 'x', 'end')}{T(X0 - 10, Y0 + Lx + c / 2 + 6, `${n}`, 'end')}
      <text x={X0 + Lx - c + 12} y={Y0 + (Lx + c) / 2 + 6} className="scn-label scn-side">x + {n}</text>
      <path className="scn-brace" d={`M${X0 + Lx - c + 4} ${Y0} h5 V${Y0 + Lx + c} h-5`} /></>}
  </svg>
  return <>
    <LabView lab={lab} lang={lang} start={start} checkMath={`(x + ${n})(x − ${n}) = ${start}`} canCheck={st === 2} onCheck={check} pic={pic}
      tools={st < 2 && <p className="ops-how">{st === 0
        ? (es ? `Toca la esquina de ${n} × ${n} para recortarla.` : `Tap the ${n} × ${n} corner to cut it out.`)
        : (es ? 'Toca la tira (o arrástrala) para deslizarla debajo de la pieza grande.' : 'Tap the strip (or drag it) to slide it under the big piece.')}</p>} />
    {drag.layer}
  </>
}

/* ---------- complete: x² + bx + ? = (x + ?)² ---------- */

interface Placed { right: number; below: number; units: number }

export function Complete({ cfg, lang, finish, onState }: EngineProps) {
  const es = lang === 'es'
  const b = param(cfg.params.b, 6), h = b / 2, hh = h * h
  const none: Placed = { right: 0, below: 0, units: 0 }
  const [pl, setPl] = useState<Placed>(none)
  const lab = useLab<Placed>(none, lang, (_n, s) => setPl(s))
  const split = lab.log.length >= 1, full = lab.log.length >= 2
  const left = b - pl.right - pl.below
  const start = `x² + ${b}x + ? = (x + ?)²`
  useReport({ mode: 'complete', b, placed: pl, line: lab.log.at(-1)?.move.math ?? start }, onState)

  const place = (side: 'right' | 'below') => {
    if (!left) return lab.refuse(es ? `Ya colocaste las ${b} fichas x. Toca un lado para devolver una.` : `All ${b} x-tiles are placed. Tap a side to take one back.`)
    const next = { ...pl, [side]: pl[side] + 1 }
    setPl(next)
    if (next.right + next.below < b) return lab.note(null, es ? `Ficha x ${side === 'right' ? 'a la derecha' : 'abajo'}: ${next.right} a la derecha, ${next.below} abajo.` : `x-tile ${side === 'right' ? 'on the right' : 'below'}: ${next.right} on the right, ${next.below} below.`)
    if (next.right !== next.below) return lab.note({ tone: 'bad', text: es
      ? `${next.right} a la derecha y ${next.below} abajo dejan una esquina de ${next.right} por ${next.below}: un rectángulo, no un cuadrado. Toca un lado para devolver una ficha.`
      : `${next.right} on the right and ${next.below} below leave a ${next.right} by ${next.below} corner: a rectangle, not a square. Tap a side to take a tile back.` })
    lab.commit([{ state: next, move: { op: 'rewrite', focus: `${b}x`, math: `x² + ${h}x + ${h}x + ? = (x + ${h})²`,
      do: L(`Split the ${b} x-tiles: ${h} on each side`, `Reparte las ${b} fichas x: ${h} en cada lado`) } }],
    es ? `Falta una esquina de ${h} por ${h}.` : `A ${h} by ${h} corner is missing.`,
    { tone: 'info', text: es ? `Los dos lados miden x + ${h}. Falta la esquina de ${h} × ${h}: añade fichas unidad.` : `Both sides are x + ${h}. The ${h} × ${h} corner is missing: add unit tiles.` })
  }
  const takeBack = (side: 'right' | 'below') => {
    if (split) return lab.refuse(es ? 'El reparto ya está hecho; usa «Deshacer» para cambiarlo.' : 'The split is done; use Undo to change it.')
    if (!pl[side]) return lab.refuse(es ? 'Ese lado no tiene fichas.' : 'That side has no tiles.')
    const next = { ...pl, [side]: pl[side] - 1 }
    setPl(next)
    lab.note(null, es ? `Devolviste una ficha x: ${next.right} a la derecha, ${next.below} abajo.` : `Took an x-tile back: ${next.right} on the right, ${next.below} below.`)
  }
  const addUnit = () => {
    if (!split) return lab.refuse(es ? 'Primero reparte las fichas x en los dos lados: la esquina queda entre ellos.' : 'Split the x-tiles along the two sides first: the corner sits between them.', 'corner')
    if (full) return lab.refuse(es ? `La esquina ya está llena: ${hh} fichas llenan ${h} por ${h}.` : `The corner is full: ${hh} tiles fill ${h} by ${h}.`, 'corner')
    const next = { ...pl, units: pl.units + 1 }
    setPl(next)
    if (next.units < hh) return lab.note(null, es ? `${next.units} de ${hh} fichas unidad.` : `${next.units} of ${hh} unit tiles.`)
    lab.commit([{ state: next, move: { op: 'evaluate', sym: `${h}² = ${hh}`, focus: '?', math: `x² + ${b}x + ${hh} = (x + ${h})²`,
      do: L(`Fill the corner with ${hh} unit tiles`, `Llena la esquina con ${hh} fichas unidad`) } }], '',
    { tone: 'info', text: es ? `Un cuadrado completo de lado x + ${h}. Pulsa «Comprobar».` : `A whole square, x + ${h} on each side. Press Check.` })
  }
  const drag = useDrag((item, zone) => {
    if (item === 'x' && (zone === 'right' || zone === 'below')) place(zone)
    if (item === 'u' && zone === 'corner') addUnit()
  })
  const X = 2, v = (X + h) ** 2
  const check = () => { lab.check(es ? `Con x = ${X}: (${X} + ${h})² = ${v} y ${X * X} + ${b * X} + ${hh} = ${v}.` : `With x = ${X}: (${X} + ${h})² = ${v} and ${X * X} + ${b * X} + ${hh} = ${v}.`); finish() }

  const U = 20, XL = 120, X0 = 56, Y0 = 40
  const cw = pl.right * U, chh = pl.below * U
  const bad = !split && left === 0 && pl.right !== pl.below
  const zone = (id: 'right' | 'below', x: number, y: number, w: number, hgt: number) => <g className={`tb-zone${drag.over === id ? ' on' : ''}`}
    {...tappable({ take: () => takeBack(id), name: id === 'right' ? (es ? `Lado derecho: ${pl.right} fichas x. Devolver una` : `Right side: ${pl.right} x-tiles. Take one back`) : (es ? `Abajo: ${pl.below} fichas x. Devolver una` : `Below: ${pl.below} x-tiles. Take one back`), drop: id })}>
    <rect className="tb-dropzone" x={x} y={y} width={w} height={hgt} />
  </g>
  const pic = <svg viewBox={`0 0 ${X0 + XL + Math.max(b, 4) * U + 20} ${Y0 + XL + Math.max(b, 4) * U + 12}`} className="figsvg scn-svg tb-complete" role="group"
    aria-label={es ? `Ficha x² con ${pl.right} fichas x a la derecha y ${pl.below} abajo; esquina con ${pl.units} fichas unidad.` : `An x² tile with ${pl.right} x-tiles on the right and ${pl.below} below; corner holding ${pl.units} unit tiles.`}>
    {!split && zone('right', X0 + XL, Y0, cw + U, XL)}
    {!split && zone('below', X0, Y0 + XL, XL, chh + U)}
    <g className="scn-tile x"><rect x={X0} y={Y0} width={XL} height={XL} rx="3" /><text x={X0 + XL / 2} y={Y0 + XL / 2 + 6} textAnchor="middle" className="scn-ctext">x²</text></g>
    {Array.from({ length: pl.right }, (_, i) => <g key={'r' + i} className="scn-tile x fresh"><rect x={X0 + XL + i * U} y={Y0} width={U} height={XL} rx="3" /></g>)}
    {Array.from({ length: pl.below }, (_, i) => <g key={'b' + i} className="scn-tile x fresh"><rect x={X0} y={Y0 + XL + i * U} width={XL} height={U} rx="3" /></g>)}
    {(pl.right > 0 || pl.below > 0) && <g className={`scn-cell k ${split ? 'missing' : 'empty'}${bad || lab.shake === 'corner' ? ' bad' : ''}${drag.over === 'corner' ? ' on' : ''}${lab.shake === 'corner' ? ' scn-shake' : ''}`}
      {...tappable({ drop: 'corner' })}>
      <rect x={X0 + XL} y={Y0 + XL} width={Math.max(cw, 1)} height={Math.max(chh, 1)} />
      {split && Array.from({ length: hh }, (_, i) => i < pl.units
        ? <rect key={i} className="tb-unit" x={X0 + XL + (i % h) * U} y={Y0 + XL + Math.floor(i / h) * U} width={U} height={U} />
        : <rect key={i} className="scn-sub" x={X0 + XL + (i % h) * U} y={Y0 + XL + Math.floor(i / h) * U} width={U} height={U} />)}
      {bad && <text x={X0 + XL + cw / 2} y={Y0 + XL + chh / 2 + 5} textAnchor="middle" className="scn-ctext small">{pl.right} × {pl.below}</text>}
    </g>}
    <text x={X0 + XL / 2} y={Y0 - 10} textAnchor="middle" className="scn-label">x</text>
    <text x={X0 - 10} y={Y0 + XL / 2 + 6} textAnchor="end" className="scn-label">x</text>
    {pl.right > 0 && <text x={X0 + XL + cw / 2} y={Y0 - 10} textAnchor="middle" className="scn-label">{pl.right}</text>}
    {pl.below > 0 && <text x={X0 - 10} y={Y0 + XL + chh / 2 + 6} textAnchor="end" className="scn-label">{pl.below}</text>}
  </svg>
  return <>
    <LabView lab={lab} lang={lang} start={start} checkMath={`(x + ${h})² = x² + ${b}x + ${hh}`} canCheck={full} onCheck={check} pic={pic}
      tools={!full && <div className="ops-tools">
        <p className="ops-how">{split
          ? (es ? 'Añade fichas unidad a la esquina que falta (toca o arrastra).' : 'Add unit tiles to the missing corner (tap or drag).')
          : (es ? `Coloca las ${b} fichas x a lo largo de dos lados de x² (toca o arrastra). Toca un lado para devolver una.` : `Lay the ${b} x-tiles along two sides of x² (tap or drag). Tap a side to take one back.`)}</p>
        {!split && <div className="ops-tool tb-tray" role="group" aria-label={es ? `Fichas x: quedan ${left}` : `x-tiles: ${left} left`}>
          <span className="ops-tool-label tb-drag" {...drag.source('x', <TrayTile k="x" />)}><TrayTile k="x" /> × {left}</span>
          <button type="button" className="btn small" onClick={() => place('right')}>{es ? 'Una a la derecha' : 'One on the right'}</button>
          <button type="button" className="btn small" onClick={() => place('below')}>{es ? 'Una abajo' : 'One below'}</button>
        </div>}
        <div className="ops-tool tb-tray">
          <button type="button" className="btn small tb-drag" onClick={addUnit} {...drag.source('u', <TrayTile k="u" />)}>
            <TrayTile k="u" /> {es ? 'Añadir una ficha unidad a la esquina' : 'Add a unit tile to the corner'}
          </button>
        </div>
      </div>} />
    {drag.layer}
  </>
}

/* ---------- square: the largest square from n unit tiles ---------- */

export function Square(props: EngineProps) {
  const es = props.lang === 'es'
  const raw = props.cfg.params.n
  const ns = (Array.isArray(raw) ? raw : [raw]).map(v => param(v, 20)).filter(v => v > 0)
  const [round, setRound] = useState(0)
  return <>
    {ns.length > 1 && <p className="muted small tb-round">{es ? `Cuadrado ${round + 1} de ${ns.length}` : `Square ${round + 1} of ${ns.length}`}</p>}
    <SquareRound key={round} {...props} n={ns[round]} next={round + 1 < ns.length ? () => setRound(round + 1) : undefined} nextN={ns[round + 1]} />
  </>
}

function SquareRound({ lang, finish, onState, n, next, nextN }: EngineProps & { n: number; next?: () => void; nextN?: number }) {
  const es = lang === 'es'
  const best = largestSquare(n), perfect = best * best === n
  const start = `√${n}`
  const [t, setT] = useState(2)
  const [over, setOver] = useState<number | null>(null)
  const [ended, setEnded] = useState(false)
  const lab = useLab<number>(0, lang, () => setOver(null))
  const s = lab.state
  const done = s === best
  useReport({ mode: 'square', tiles: n, side: s, done }, onState)

  const build = () => {
    if (t * t > n) {
      setOver(t)
      return lab.refuse(es ? `Un cuadrado de ${t} × ${t} necesita ${t * t} fichas: tienes ${n}, faltan ${t * t - n}.` : `A ${t} × ${t} square needs ${t * t} tiles: you have ${n}, ${t * t - n} too few.`)
    }
    setOver(null)
    if (t === s) return lab.note({ tone: 'info', text: es ? `Ya tienes un cuadrado de ${t} × ${t}.` : `You already have a ${t} × ${t} square.` })
    const rest = n - t * t
    const line = { state: t, move: { op: 'evaluate' as const, math: `${t}² = ${t * t}`, do: L(`Build a ${t} × ${t} square`, `Construye un cuadrado de ${t} × ${t}`) } }
    if (t < best) return lab.commit([line], '', { tone: 'info', text: es
      ? `Usaste ${t * t} fichas y sobran ${rest}. ¿Cabe un cuadrado mayor? Uno de ${t + 1} × ${t + 1} necesita ${(t + 1) ** 2}.`
      : `${t * t} tiles used, ${rest} left over. Is there room for a bigger square? A ${t + 1} × ${t + 1} needs ${(t + 1) ** 2}.` })
    lab.commit([line, { state: t, move: perfect
      ? { op: 'rewrite', math: `√${n} = ${t}`, do: L('Read the side: every tile is used', 'Lee el lado: se usan todas las fichas') }
      : { op: 'rewrite', math: `${t} < √${n} < ${t + 1}`, do: L(`Read the side: ${t * t} < ${n} < ${(t + 1) ** 2}`, `Lee el lado: ${t * t} < ${n} < ${(t + 1) ** 2}`) } }],
    '', { tone: 'info', text: perfect
      ? (es ? `Las ${n} fichas forman un cuadrado de ${t} × ${t}: √${n} = ${t}. Pulsa «Comprobar».` : `All ${n} tiles make a ${t} × ${t} square: √${n} = ${t}. Press Check.`)
      : (es ? `Sobran ${rest} y un cuadrado de ${t + 1} × ${t + 1} necesitaría ${(t + 1) ** 2}: √${n} está entre ${t} y ${t + 1}. Pulsa «Comprobar».` : `${rest} left over, and a ${t + 1} × ${t + 1} square would need ${(t + 1) ** 2}: √${n} is between ${t} and ${t + 1}. Press Check.`) })
  }
  const checkMath = perfect ? `${best} × ${best} = ${n}` : `${best * best} < ${n} < ${(best + 1) ** 2}`
  const check = () => {
    lab.check(perfect
      ? (es ? `${best} × ${best} = ${n}: el cuadrado usa las ${n} fichas.` : `${best} × ${best} = ${n}: the square uses all ${n} tiles.`)
      : (es ? `${best * best} < ${n} < ${(best + 1) ** 2}, así que ${best} < √${n} < ${best + 1} (√${n} ≈ ${Math.sqrt(n).toFixed(2)}).` : `${best * best} < ${n} < ${(best + 1) ** 2}, so ${best} < √${n} < ${best + 1} (√${n} ≈ ${Math.sqrt(n).toFixed(2)}).`))
    setEnded(true)
    if (!next) finish()
  }

  const U = n > 64 ? 12 : 18, side = Math.max(s, over ?? 0, Math.ceil(Math.sqrt(n))), X0 = 28, Y0 = 30
  const used = over ? Math.min(n, over * over) : s * s, pile = n - used
  const pcols = Math.min(8, Math.max(1, pile)), px = X0 + ((over ?? s) ? side * U + 28 : 0)
  const H = Y0 + Math.max(side, Math.ceil(pile / pcols)) * U + 8
  const sq = over ?? s
  const alt = over
    ? (es ? `Intento de ${over} × ${over}: ${n} fichas colocadas, faltan ${over * over - n}.` : `Trying ${over} × ${over}: ${n} tiles placed, ${over * over - n} missing.`)
    : s ? (es ? `Cuadrado de ${s} × ${s} y ${pile} fichas sueltas.` : `A ${s} × ${s} square and ${pile} loose tiles.`) : (es ? `${n} fichas sueltas.` : `${n} loose tiles.`)
  const pic = <svg viewBox={`0 0 ${px + pcols * U + 8} ${H}`} className="figsvg scn-svg tb-square" role="img" aria-label={alt}>
    {sq > 0 && <>
      <text x={X0 + (sq * U) / 2} y={Y0 - 10} textAnchor="middle" className="scn-label">{sq}</text>
      <text x={X0 - 8} y={Y0 + (sq * U) / 2 + 6} textAnchor="end" className="scn-label">{sq}</text>
    </>}
    {Array.from({ length: sq * sq }, (_, i) => <rect key={i} className={i < used ? 'tb-unit' : 'tb-missing'} x={X0 + (i % sq) * U} y={Y0 + Math.floor(i / sq) * U} width={U} height={U} />)}
    {Array.from({ length: pile }, (_, i) => <rect key={'p' + i} className="tb-unit" x={px + (i % pcols) * U} y={Y0 + Math.floor(i / pcols) * U} width={U} height={U} />)}
  </svg>
  return <LabView lab={lab} lang={lang} start={start} checkMath={checkMath} canCheck={done} onCheck={check} pic={pic}
    extra={ended && next && <button type="button" className="btn small primary" onClick={next}>{es ? `Siguiente: ${nextN} fichas` : `Next: ${nextN} tiles`}</button>}
    tools={!done && <div className="ops-tools">
      <p className="ops-how">{es ? `Tienes ${n} fichas unidad. Elige el lado y construye el mayor cuadrado posible.` : `You have ${n} unit tiles. Choose a side and build the largest square you can.`}</p>
      <div className="ops-tool" role="group" aria-label={es ? 'Lado del cuadrado' : 'Side of the square'}>
        <Stepper k={t} set={v => { setT(v); setOver(null) }} min={1} max={Math.min(12, n)} lang={lang} what={[L('Shorter side', 'Lado más corto'), L('Longer side', 'Lado más largo')]} />
        <button type="button" className="btn small" onClick={build}>{es ? `Construir un cuadrado de ${t} × ${t}` : `Build a ${t} × ${t} square`}</button>
      </div>
    </div>} />
}
