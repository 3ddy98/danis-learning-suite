import { useState } from 'react'
import { L, type Lang, type Param } from '../../../types'
import { num as param, str, useReport, type EngineProps } from '../util'
import { AreaDraw, TilesDraw, type AreaCell } from '../../scene/tiles'
import { factorPairs, factorText, fillLine, gapTiles, linear, poly, productText, regions, termsText, tileText, type RegionId, type TileKind } from '../../scene/tileLogic'
import { num } from '../../scene/logic'
import { LabView, TrayTile } from './kit'
import { useDrag, useLab } from './lab'

/* Tile Lab, the area modes: (ax + c)(bx + d) as a rectangle of tiles.
   product: the sides are given; fill each region with the tile that fits it, then combine like terms.
   factors: lay the x² tiles and the unit tiles, fill the gaps with the x-tiles; when the count is right the
   rectangle closes and its sides label themselves. */

const NAME: Record<TileKind, [string, string, string, string]> = {
  x2: ['x² tile', 'x² tiles', 'ficha x²', 'fichas x²'], x: ['x-tile', 'x-tiles', 'ficha x', 'fichas x'], u: ['unit tile', 'unit tiles', 'ficha unidad', 'fichas unidad'],
}
const tiles = (k: TileKind, n: number, lang: Lang) => `${n} ${NAME[k][(lang === 'es' ? 2 : 0) + (n === 1 ? 0 : 1)]}`
const X = 2

export function Area(props: EngineProps) {
  const p = props.cfg.params
  const pair = (v: Param, d: [number, number]) => (Array.isArray(v) && v.length === 2 && v.every(n => typeof n === 'number') ? v as [number, number] : d)
  // The new config is f1 = [a, c], f2 = [b, d] for (ax + c)(bx + d); lessons 6.2 and 6.4 still give { a, b } for (x + a)(x + b).
  const [a, c] = pair(p.f1, [1, param(p.a, 2)]), [b, d] = pair(p.f2, [1, param(p.b, 3)])
  // shortcut: factoring needs positive c and d (no zero pairs to add); other factor configs play as products.
  return str(p.ask) === 'factors' && c > 0 && d > 0 ? <Factors {...props} f={[a, c, b, d]} /> : <Product {...props} f={[a, c, b, d]} />
}

type F = { f: [number, number, number, number] }

function Product({ f: [a, c, b, d], lang, finish, onState }: EngineProps & F) {
  const es = lang === 'es'
  const rs = regions(a, c, b, d)
  const start = productText(a, c, b, d)
  const result = poly(a * b, a * d + b * c, c * d)
  const [held, setHeld] = useState<string | null>(null)
  const lab = useLab<{ filled: RegionId[]; combined: boolean }>({ filled: [], combined: false }, lang, () => setHeld(null))
  const { filled } = lab.state
  const all = filled.length === rs.length
  const xs = rs.filter(r => r.tile === 'x')
  const done = all && (xs.length < 2 || lab.state.combined)
  useReport({ mode: 'area', ask: 'product', start, line: lab.log.at(-1)?.move.math ?? start, filled, done }, onState)

  const rowOf = (id: RegionId) => (id[0] === 'x' ? tileText({ k: 'x', c: a }) : num(c))
  const colOf = (id: RegionId) => (id[1] === 'x' ? tileText({ k: 'x', c: b }) : num(d))
  const tray = ['x2', 'x', 'u', ...(rs.some(r => r.neg) ? ['nx', 'nu'] : [])]
  const tileOf = (id: string) => ({ k: id.replace(/^n/, '') as TileKind, neg: id.startsWith('n') })
  const label = (id: string) => { const t = tileOf(id); return t.neg ? `−${t.k === 'x' ? 'x' : '1'}` : t.k === 'x2' ? 'x²' : t.k === 'x' ? 'x' : '1' }

  const fill = (id: RegionId, tile: string | null) => {
    const r = rs.find(q => q.id === id)!
    const by = `${rowOf(id)} ${es ? 'por' : 'by'} ${colOf(id)}`
    if (filled.includes(id)) return lab.note({ tone: 'info', text: es ? `El espacio de ${by} ya está lleno.` : `The ${by} space is already full.` })
    if (!tile) return lab.refuse(es ? `Primero elige una ficha de la bandeja: ¿cuál mide ${by}?` : `Pick a tile from the tray first: which one is ${by}?`, id)
    const t = tileOf(tile)
    if (t.k !== r.tile) return lab.refuse(es
      ? `Este espacio mide ${by}: lo llenan ${NAME[r.tile][3]}, no ${NAME[t.k][3]}.`
      : `This space is ${by}: ${NAME[r.tile][1]} fill it, not ${NAME[t.k][1]}.`, id)
    if (t.neg !== r.neg) return lab.refuse(r.neg
      ? (es ? `${rowOf(id)} por ${colOf(id)} es negativo: usa las fichas rojas.` : `${rowOf(id)} times ${colOf(id)} is negative: use the red tiles.`)
      : (es ? `${rowOf(id)} por ${colOf(id)} es positivo: usa las fichas sin signo menos.` : `${rowOf(id)} times ${colOf(id)} is positive: use the tiles without a minus.`), id)
    setHeld(null)
    const next = [...filled, id]
    const line = fillLine(rs, next)
    const fin = next.length === rs.length && xs.length < 2
    lab.commit([{ state: { filled: next, combined: false }, move: {
      op: 'distribute', focus: filled.length ? r.open : undefined, math: line,
      do: L(`${rowOf(id)} times ${colOf(id)}: ${tiles(r.tile, r.count, 'en')}${r.neg ? ' (red)' : ''}`, `${rowOf(id)} por ${colOf(id)}: ${tiles(r.tile, r.count, 'es')}${r.neg ? ' (rojas)' : ''}`),
    } }], '', fin ? { tone: 'info', text: es ? `Rectángulo lleno: ${start} = ${result}. Pulsa «Comprobar».` : `The rectangle is full: ${start} = ${result}. Press Check.` }
      : next.length === rs.length ? { tone: 'info', text: es ? 'Rectángulo lleno. Ahora agrupa las fichas x semejantes.' : 'The rectangle is full. Now combine the like x-tiles.' } : null)
  }
  const combineX = () => {
    const sum = a * d + b * c
    lab.commit([{ state: { filled, combined: true }, move: {
      op: 'combine', sym: `${xs[0].neg ? '−' : ''}${tileText({ k: 'x', c: xs[0].count })} ${xs[1].neg ? '−' : '+'} ${tileText({ k: 'x', c: xs[1].count })}`, math: result,
      do: L('Combine the like terms', 'Agrupa los términos semejantes'),
    } }], sum ? '' : (es ? 'Las fichas x forman pares cero y se anulan.' : 'The x-tiles make zero pairs and cancel.'),
    { tone: 'info', text: es ? `${start} = ${result}. Pulsa «Comprobar».` : `${start} = ${result}. Press Check.` })
  }
  const drag = useDrag((item, zone) => fill(zone as RegionId, item))

  // The check row is the identity; the feedback puts x = 2 into both sides.
  const va = a * X + c, vb = b * X + d, v = va * vb
  const checkMath = `${start} = ${result}`
  const check = () => { lab.check(es ? `Con x = ${X}, ${start} y ${result} valen ${num(v)}.` : `With x = ${X}, ${start} and ${result} both come to ${num(v)}.`); finish() }

  const rows = [tileText({ k: 'x', c: a }), ...(c ? [num(c)] : [])], cols = [tileText({ k: 'x', c: b }), ...(d ? [num(d)] : [])]
  const cells: AreaCell[][] = rows.map((_r, ri) => cols.map((_c, ci) => {
    const id = `${ri ? 'c' : 'x'}${ci ? 'd' : 'x'}` as RegionId
    const r = rs.find(q => q.id === id)!
    if (filled.includes(id)) return { text: tileText({ k: r.tile, c: r.neg ? -r.count : r.count }), neg: r.neg }
    return { text: r.open, state: 'empty', drop: id, take: () => fill(id, held), shake: lab.shake === id, focus: drag.over === id,
      name: es ? `Espacio de ${rowOf(id)} por ${colOf(id)}` : `Space ${rowOf(id)} by ${colOf(id)}` }
  }))
  const alt = (es ? `Rectángulo de ${linear(a, c)} por ${linear(b, d)}. Lleno: ` : `Rectangle ${linear(a, c)} by ${linear(b, d)}. Filled: `)
    + (filled.length ? filled.map(id => rs.find(q => q.id === id)!.filled).join(', ') : es ? 'nada' : 'nothing') + '.'

  return <>
    <LabView lab={lab} lang={lang} start={start} checkMath={checkMath} canCheck={done} onCheck={check}
      pic={<AreaDraw rows={rows} cols={cols} cells={cells} alt={alt} sides={[linear(a, c), linear(b, d)]} />}
      tools={!all ? <div className="ops-tools">
        <p className="ops-how">{es ? 'Elige una ficha y toca el espacio que llena (o arrástrala).' : 'Pick a tile, then tap the space it fills (or drag it there).'}</p>
        <div className="ops-tool tb-tray" role="group" aria-label={es ? 'Bandeja de fichas' : 'Tile tray'}>
          {tray.map(id => <button key={id} type="button" className="btn small tb-traybtn tb-drag" aria-pressed={held === id} onClick={() => setHeld(held === id ? null : id)}
            {...drag.source(id, <TrayTile k={tileOf(id).k} neg={tileOf(id).neg} />)} aria-label={es ? `Ficha ${label(id)}` : `${label(id)} tile`}>
            <TrayTile k={tileOf(id).k} neg={tileOf(id).neg} />
          </button>)}
        </div>
      </div> : !done && <div className="ops-tools">
        <button type="button" className="btn small" onClick={combineX}>{es ? 'Agrupar términos semejantes' : 'Combine like terms'}</button>
      </div>} />
    {drag.layer}
  </>
}

function Factors({ f: [a, c, b, d], lang, finish, onState }: EngineProps & F) {
  const es = lang === 'es'
  const A2 = a * b, B1 = a * d + b * c, C0 = c * d
  const start = poly(A2, B1, C0)
  const x2Opts = factorPairs(A2), uOpts = factorPairs(C0)
  const [lay, setLay] = useState<[number, number] | null>(x2Opts.length === 1 ? x2Opts[0] : null)
  const [units, setUnits] = useState<[number, number] | null>(null)
  const [bad, setBad] = useState(false)
  const lab = useLab<boolean>(false, lang, () => setBad(false))
  const done = lab.state
  const [p, q] = lay ?? [1, 1], [r, s] = units ?? [0, 0]
  useReport({ mode: 'area', ask: 'factors', start, x2: lay, units, done, line: lab.log.at(-1)?.move.math ?? start }, onState)

  const choose = (what: 'x2' | 'u', v: [number, number]) => {
    setBad(false)
    if (what === 'x2') setLay(v); else setUnits(v)
    const n = what === 'x2' ? A2 : C0
    lab.note(null, es ? `${tiles(what, n, 'es')} en ${v[0]} ${v[0] === 1 ? 'fila' : 'filas'} de ${v[1]}.` : `${tiles(what, n, 'en')} in ${v[0]} ${v[0] === 1 ? 'row' : 'rows'} of ${v[1]}.`)
  }
  const fill = () => {
    if (!lay) return lab.refuse(es ? 'Primero coloca las fichas x² en la esquina.' : 'Lay the x² tiles in the corner first.')
    if (!units) return lab.refuse(es ? 'Primero coloca las fichas unidad en la esquina opuesta.' : 'Lay the unit tiles in the opposite corner first.')
    const g = gapTiles(p, q, r, s)
    if (g.total !== B1) {
      setBad(true)
      return lab.refuse(es
        ? `Estos huecos piden ${g.total} fichas x (${g.right} a la derecha y ${g.below} abajo), pero tienes ${B1}. Coloca las fichas unidad${A2 > 1 ? ' o las x²' : ''} de otra forma.`
        : `These gaps take ${g.total} x-tiles (${g.right} on the right, ${g.below} below), but you have ${B1}. Lay the unit tiles${A2 > 1 ? ' or the x² tiles' : ''} another way.`, 'gaps')
    }
    const sides = `${factorText(p, r)}${factorText(q, s)}`
    lab.commit([
      { state: false, move: { op: 'rewrite', focus: tileText({ k: 'x', c: B1 }), math: termsText([{ k: 'x2', c: A2 }, { k: 'x', c: g.right }, { k: 'x', c: g.below }, { k: 'u', c: C0 }]),
        do: L(`Fill the gaps: ${g.right} x-tiles on the right, ${g.below} below`, `Rellena los huecos: ${g.right} fichas x a la derecha y ${g.below} abajo`) } },
      { state: true, move: { op: 'factor', math: sides, do: L('Read the sides of the rectangle', 'Lee los lados del rectángulo') } },
    ], es ? `Los lados son ${linear(p, r)} y ${linear(q, s)}.` : `The sides are ${linear(p, r)} and ${linear(q, s)}.`,
    { tone: 'info', text: es ? `Todas las fichas forman un rectángulo: ${start} = ${sides}. Pulsa «Comprobar».` : `Every tile fits one rectangle: ${start} = ${sides}. Press Check.` })
  }
  const drag = useDrag((_item, zone) => { if (zone === 'gaps') fill() })

  const sides = `${factorText(p, r)}${factorText(q, s)}`
  // The check row is the identity; the feedback puts x = 2 into the sides and the tiles you started with.
  const X = 2, sa = p * X + r, sb = q * X + s
  const checkMath = `${sides} = ${start}`
  const check = () => {
    lab.check(es ? `Con x = ${X}, ${sides} y ${start} valen ${num(sa * sb)}.` : `With x = ${X}, ${sides} and ${start} both come to ${num(sa * sb)}.`)
    finish()
  }

  const gap = (n: number, k: 'right' | 'below'): AreaCell => done
    ? { text: tileText({ k: 'x', c: n }) }
    : { text: '?', state: 'empty', bad, drop: 'gaps', take: fill, focus: drag.over === 'gaps', shake: lab.shake === 'gaps',
      name: es ? `Hueco ${k === 'right' ? 'de la derecha' : 'de abajo'}: rellenar con fichas x` : `${k === 'right' ? 'Right' : 'Lower'} gap: fill with x-tiles` }
  const rows = [tileText({ k: 'x', c: p }), ...(units ? [num(r)] : [])], cols = [tileText({ k: 'x', c: q }), ...(units ? [num(s)] : [])]
  const cells: AreaCell[][] = [[{ text: tileText({ k: 'x2', c: A2 }) }, ...(units ? [gap(p * s, 'right')] : [])],
    ...(units ? [[gap(r * q, 'below'), { text: num(C0) }]] : [])]
  const alt = es
    ? `Fichas: ${start}. ${lay ? `x² en ${p} × ${q}` : 'x² sin colocar'}${units ? `, unidades en ${r} × ${s}` : ''}.${done ? ` Lados: ${linear(p, r)} y ${linear(q, s)}.` : ''}`
    : `Tiles: ${start}. ${lay ? `x² laid ${p} × ${q}` : 'x² not laid yet'}${units ? `, units laid ${r} × ${s}` : ''}.${done ? ` Sides: ${linear(p, r)} and ${linear(q, s)}.` : ''}`
  const pic = lay
    ? <AreaDraw rows={rows} cols={cols} cells={cells} alt={alt} sides={done ? [linear(p, r), linear(q, s)] : undefined} />
    : <TilesDraw groups={[{ x2: A2, x: B1, u: C0, label: start }]} alt={alt} />
  const opt = (what: 'x2' | 'u', v: [number, number], on: boolean) => <button key={v.join('x')} type="button" className="btn small" aria-pressed={on} onClick={() => choose(what, v)}
    aria-label={es ? `${v[0]} ${v[0] === 1 ? 'fila' : 'filas'} de ${v[1]}` : `${v[0]} ${v[0] === 1 ? 'row' : 'rows'} of ${v[1]}`}>{v[0]} × {v[1]}</button>
  return <>
    <LabView lab={lab} lang={lang} start={start} checkMath={checkMath} canCheck={done} onCheck={check} pic={pic}
      tools={!done && <div className="ops-tools">
        <p className="ops-how">{es ? 'Forma un rectángulo: x² en una esquina, unidades en la opuesta, fichas x en los huecos. (filas × columnas)' : 'Make one rectangle: x² in one corner, units in the opposite one, x-tiles in the gaps. (rows × columns)'}</p>
        {x2Opts.length > 1 && <div className="ops-tool" role="group" aria-label={es ? 'Colocar las fichas x²' : 'Lay the x² tiles'}>
          <span className="ops-tool-label">{es ? `${A2} fichas x²:` : `${A2} x² tiles:`}</span>
          {x2Opts.map(v => opt('x2', v, !!lay && lay[0] === v[0]))}
        </div>}
        <div className="ops-tool" role="group" aria-label={es ? 'Colocar las fichas unidad' : 'Lay the unit tiles'}>
          <span className="ops-tool-label">{es ? `${C0} fichas unidad:` : `${C0} unit tiles:`}</span>
          {uOpts.map(v => opt('u', v, !!units && units[0] === v[0]))}
        </div>
        <div className="ops-tool">
          <button type="button" className="btn small tb-drag" onClick={fill} {...drag.source('x', <TrayTile k="x" />)}>
            <TrayTile k="x" /> {es ? `Rellenar los huecos con las ${B1} fichas x` : `Fill the gaps with the ${B1} x-tiles`}
          </button>
        </div>
      </div>} />
    {drag.layer}
  </>
}
