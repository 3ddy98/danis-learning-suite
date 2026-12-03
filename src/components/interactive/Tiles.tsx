import { useState, type KeyboardEvent } from 'react'
import { t } from '../../i18n'
import MathText from '../MathText'
import Feedback, { type Fb } from './Feedback'
import { num, str, useReport, type EngineProps } from './util'
import { gcd, linear, splitTiles } from '../../interactiveLogic'

/* Algebra tiles: build equal groups, share tiles out to find a GCF, or reveal the regions of an area model. */

export default function Tiles(props: EngineProps) {
  const mode = str(props.cfg.params.mode, 'build')
  return mode === 'area' ? <Area {...props} /> : mode === 'gcf' ? <Gcf {...props} /> : <Build {...props} />
}

const XTile = ({ onClick, label }: { onClick?: () => void; label?: string }) => onClick
  ? <button className="ia-tile x" onClick={onClick} aria-label={label}>x</button>
  : <span className="ia-tile x">x</span>
const Unit = ({ onClick, label }: { onClick?: () => void; label?: string }) => onClick
  ? <button className="ia-tile u" onClick={onClick} aria-label={label}>1</button>
  : <span className="ia-tile u">1</span>
const expr = (x: number, u: number) => (x || u ? linear(x, u) : '0')

function Build({ cfg, lang, finish, onState }: EngineProps) {
  const p = cfg.params
  const es = lang === 'es'
  const G = num(p.groups, 3), TX = num(p.xt, 3), TU = num(p.ut, 6)
  const inner = expr(TX / G, TU / G)
  const [gs, setGs] = useState(() => Array.from({ length: G }, () => ({ x: 0, u: 0 })))
  const [fb, setFb] = useState<Fb>(null)
  const xt = gs.reduce((s, g) => s + g.x, 0), ut = gs.reduce((s, g) => s + g.u, 0)
  const equal = gs.every(g => g.x === gs[0].x && g.u === gs[0].u)
  useReport({ groups: gs.map(g => expr(g.x, g.u)), total: expr(xt, ut), target: `${G}(${inner})` }, onState)
  const change = (i: number, d: { x?: number; u?: number }) => {
    setFb(null)
    setGs(gs.map((g, j) => j === i ? { x: g.x + (d.x ?? 0), u: g.u + (d.u ?? 0) } : g))
  }
  const check = () => {
    if (xt === TX && ut === TU && equal) {
      setFb({ tone: 'good', text: es ? `Correcto: ${G}(${inner}) = ${expr(TX, TU)}. ${G} grupos iguales de ${inner} suman ${TX} fichas x y ${TU} unidades.` : `Correct: ${G}(${inner}) = ${expr(TX, TU)}. ${G} equal groups of ${inner} hold ${TX} x-tiles and ${TU} units.` })
      finish()
    } else if (!equal) setFb({ tone: 'bad', text: es ? `Los grupos aún no son iguales. En ${G}(${inner}), cada grupo es exactamente ${inner}.` : `The groups are not equal yet. In ${G}(${inner}), every group is exactly ${inner}.` })
    else setFb({ tone: 'bad', text: es ? `Los grupos son iguales, pero cada uno es ${expr(gs[0].x, gs[0].u)}. Lee lo que va dentro del paréntesis.` : `The groups are equal, but each one is ${expr(gs[0].x, gs[0].u)}. Read what goes inside the parentheses.` })
  }
  const sum = gs.map(g => `(${expr(g.x, g.u)})`).join(' + ')
  return <div>
    <div className="ia-groups" role="group" aria-label={es ? 'Grupos de fichas' : 'Tile groups'}>
      {gs.map((g, i) => {
        const n = i + 1
        return <div key={i} className="ia-group">
          <p className="ia-grouphead">{es ? `Grupo ${n}` : `Group ${n}`}</p>
          <div className="ia-tilebox">
            {Array.from({ length: g.x }, (_, j) => <XTile key={'x' + j} onClick={() => change(i, { x: -1 })} label={es ? `Quitar una ficha x del grupo ${n}` : `Remove an x-tile from group ${n}`} />)}
            {Array.from({ length: g.u }, (_, j) => <Unit key={'u' + j} onClick={() => change(i, { u: -1 })} label={es ? `Quitar una unidad del grupo ${n}` : `Remove a unit from group ${n}`} />)}
          </div>
          <p className="ia-groupexpr"><MathText text={expr(g.x, g.u)} /></p>
          <div className="ia-groupadd">
            <button className="btn small" disabled={g.x >= 4} onClick={() => change(i, { x: 1 })} aria-label={es ? `Añadir una ficha x al grupo ${n}` : `Add an x-tile to group ${n}`}>+ x</button>
            <button className="btn small" disabled={g.u >= 6} onClick={() => change(i, { u: 1 })} aria-label={es ? `Añadir una unidad al grupo ${n}` : `Add a unit to group ${n}`}>+ 1</button>
          </div>
        </div>
      })}
    </div>
    <p className="ia-help muted small">{es ? 'Usa + x y + 1 en cada grupo; haz clic en una ficha para quitarla.' : 'Use + x and + 1 in each group; click a tile to take it out.'}</p>
    <p className="ia-bigeq"><MathText text={equal && xt + ut > 0 ? `${G}(${expr(gs[0].x, gs[0].u)}) = ${expr(xt, ut)}` : `${sum} = ${expr(xt, ut)}`} /></p>
    <p className="ia-sentence">{es
      ? `Construye ${G}(${inner}): ${G} grupos iguales, cada uno ${inner}. Ahora tienes ${xt} fichas x y ${ut} unidades en total.`
      : `Build ${G}(${inner}): ${G} equal groups, each one ${inner}. Right now you have ${xt} x-tiles and ${ut} units in total.`}</p>
    <div className="ia-actions"><button className="btn primary" onClick={check}>{t(lang, 'check')}</button></div>
    <Feedback fb={fb} />
  </div>
}

function Gcf({ cfg, lang, finish, onState }: EngineProps) {
  const p = cfg.params
  const es = lang === 'es'
  const a = num(p.a, 6), b = num(p.b, 9), g = gcd(a, b), most = Math.max(a, b)
  const [k, setK] = useState(1)
  const [fb, setFb] = useState<Fb>(null)
  const { each, rest, even } = splitTiles(a, b, k)
  const whole = linear(a, b)
  useReport({ expression: whole, groups: k, splitsEvenly: even }, onState)
  const set = (v: number) => { setFb(null); setK(Math.min(most, Math.max(1, v))) }
  const check = () => {
    if (k === g) {
      setFb({ tone: 'good', text: es ? `Correcto: el MCD es ${g}, así que ${whole} = ${g}(${expr(each.x, each.u)}). Compruébalo redistribuyendo: ${g} · ${expr(each.x, 0)} + ${g} · ${each.u} = ${whole}.` : `Correct: the GCF is ${g}, so ${whole} = ${g}(${expr(each.x, each.u)}). Check by redistributing: ${g} · ${expr(each.x, 0)} + ${g} · ${each.u} = ${whole}.` })
      finish()
    } else if (even) setFb({ tone: 'bad', text: es ? 'Los grupos son iguales, pero puedes hacer más. El MCD es el mayor número de grupos iguales.' : 'Those groups are equal, but you can make more. The GCF is the largest number of equal groups.' })
    else setFb({ tone: 'bad', text: es ? `Estos grupos no son iguales: sobran fichas. Prueba un número que divida a ${a} y a ${b}.` : `These groups are not equal: tiles are left over. Try a number that divides both ${a} and ${b}.` })
  }
  return <div>
    <div className="ia-stepper" role="group" aria-label={es ? 'Número de grupos' : 'Number of groups'}>
      <button className="btn small" onClick={() => set(k - 1)} disabled={k <= 1} aria-label={es ? 'Un grupo menos' : 'One group fewer'}>−</button>
      <output aria-live="polite"><strong>{k}</strong> {k === 1 ? (es ? 'grupo' : 'group') : (es ? 'grupos' : 'groups')}</output>
      <button className="btn small" onClick={() => set(k + 1)} disabled={k >= most} aria-label={es ? 'Un grupo más' : 'One group more'}>+</button>
    </div>
    <div className="ia-groups">
      {Array.from({ length: k }, (_, i) => <div key={i} className="ia-group">
        <div className="ia-tilebox">
          {Array.from({ length: each.x }, (_, j) => <XTile key={'x' + j} />)}
          {Array.from({ length: each.u }, (_, j) => <Unit key={'u' + j} />)}
        </div>
        <p className="ia-groupexpr"><MathText text={expr(each.x, each.u)} /></p>
      </div>)}
      {!even && <div className="ia-group rest">
        <p className="ia-grouphead">{es ? 'Sobran' : 'Left over'}</p>
        <div className="ia-tilebox">
          {Array.from({ length: rest.x }, (_, j) => <XTile key={'x' + j} />)}
          {Array.from({ length: rest.u }, (_, j) => <Unit key={'u' + j} />)}
        </div>
      </div>}
    </div>
    <p className="ia-bigeq"><MathText text={even ? `${whole} = ${k}(${expr(each.x, each.u)})` : whole} /></p>
    <p className="ia-sentence">{even
      ? (k === 1 ? (es ? `Todas las fichas de ${whole} están en un solo grupo. Usa + para repartirlas en grupos iguales.` : `All the tiles of ${whole} are in one group. Use + to share them out into equal groups.`)
        : es ? `${whole} se reparte en ${k} grupos iguales de ${expr(each.x, each.u)}. ¿Puedes hacer más grupos iguales?` : `${whole} shares out into ${k} equal groups of ${expr(each.x, each.u)}. Can you make more equal groups?`)
      : (es ? `${whole} no se reparte en ${k} grupos iguales: sobran ${expr(rest.x, rest.u)}.` : `${whole} does not share out into ${k} equal groups: ${expr(rest.x, rest.u)} is left over.`)}</p>
    <div className="ia-actions"><button className="btn primary" onClick={check}>{t(lang, 'check')}</button></div>
    <Feedback fb={fb} />
  </div>
}

const XL = 108, UL = 30, X0 = 62, Y0 = 44

/** The area model of (x + a)(x + b) as tiles; `shown` says which regions carry their area label. */
export function AreaModel({ a, b, shown, onReveal, lang }: { a: number; b: number; shown: string[]; onReveal?: (id: string) => void; lang: 'en' | 'es' }) {
  const es = lang === 'es'
  const W = XL + b * UL, H = XL + a * UL
  const regions = [
    { id: 'x2', x: X0, y: Y0, cols: [XL], rows: [XL], text: 'x · x = x²', name: es ? 'x por x' : 'x times x' },
    { id: 'xb', x: X0 + XL, y: Y0, cols: Array(b).fill(UL), rows: [XL], text: `x · ${b} = ${b}x`, name: es ? `x por ${b}` : `x times ${b}` },
    { id: 'ax', x: X0, y: Y0 + XL, cols: [XL], rows: Array(a).fill(UL), text: `${a} · x = ${a}x`, name: es ? `${a} por x` : `${a} times x` },
    { id: 'ab', x: X0 + XL, y: Y0 + XL, cols: Array(b).fill(UL), rows: Array(a).fill(UL), text: `${a} · ${b} = ${a * b}`, name: es ? `${a} por ${b}` : `${a} times ${b}` },
  ]
  const fill = (id: string) => id === 'x2' ? 'var(--info-soft)' : id === 'ab' ? 'var(--accent2-soft)' : 'var(--accent-soft)'
  const key = (id: string) => (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onReveal?.(id) } }
  return <svg viewBox={`0 0 ${X0 + W + 16} ${Y0 + H + 12}`} className="figsvg ia-svg ia-area" role={onReveal ? 'group' : 'img'}
    aria-label={es ? `Rectángulo de área de (x + ${a})(x + ${b})` : `Area rectangle for (x + ${a})(x + ${b})`}>
    <g fontSize="15" fill="var(--ink)" textAnchor="middle">
      <text x={X0 + XL / 2} y={Y0 - 12} fontStyle="italic">x</text>
      {Array.from({ length: b }, (_, i) => <text key={i} x={X0 + XL + UL * i + UL / 2} y={Y0 - 12}>1</text>)}
      <text x={X0 - 16} y={Y0 + XL / 2 + 5} fontStyle="italic">x</text>
      {Array.from({ length: a }, (_, i) => <text key={i} x={X0 - 16} y={Y0 + XL + UL * i + UL / 2 + 5}>1</text>)}
    </g>
    {regions.map(r => {
      const on = shown.includes(r.id)
      const w = r.cols.reduce((s, c) => s + c, 0), h = r.rows.reduce((s, c) => s + c, 0)
      return <g key={r.id} className={onReveal ? 'ia-region' : undefined} role={onReveal ? 'button' : undefined} tabIndex={onReveal ? 0 : undefined}
        aria-pressed={onReveal ? on : undefined} aria-label={onReveal ? r.name : undefined} onClick={onReveal && (() => onReveal(r.id))} onKeyDown={onReveal && key(r.id)}>
        {r.rows.map((rh, ri) => r.cols.map((cw, ci) => <rect key={ri + '-' + ci} x={r.x + r.cols.slice(0, ci).reduce((s, c) => s + c, 0)} y={r.y + r.rows.slice(0, ri).reduce((s, c) => s + c, 0)}
          width={cw} height={rh} fill={on ? fill(r.id) : 'var(--surface-2)'} stroke={on ? 'var(--ink)' : 'var(--muted)'} strokeWidth="1.5" strokeDasharray={on ? undefined : '4 3'} />))}
        <rect className="ia-ring" x={r.x + 3} y={r.y + 3} width={w - 6} height={h - 6} fill="none" />
        <text x={r.x + w / 2} y={r.y + h / 2 + 6} textAnchor="middle" fontSize="15" fontWeight="700" fill="var(--ink)" stroke={on ? fill(r.id) : 'var(--surface-2)'} strokeWidth="4" paintOrder="stroke">{on ? r.text : '?'}</text>
      </g>
    })}
  </svg>
}

function Area({ cfg, lang, finish, onState }: EngineProps) {
  const p = cfg.params
  const es = lang === 'es'
  const a = num(p.a, 2), b = num(p.b, 3)
  const factors = str(p.ask) === 'factors' // start from the trinomial and read the sides
  const [shown, setShown] = useState<string[]>([])
  const [fb, setFb] = useState<Fb>(null)
  const all = shown.length === 4
  useReport({ revealed: shown }, onState)
  const product = `(x + ${a})(x + ${b})`, tri = `x² + ${a + b}x + ${a * b}`
  const reveal = (id: string) => {
    if (shown.includes(id)) return
    const n = [...shown, id]
    setShown(n)
    if (n.length === 4) {
      setFb({ tone: 'good', text: factors
        ? (es ? `Las fichas forman un rectángulo de lados x + ${a} y x + ${b}, así que ${tri} = ${product}.` : `The tiles make one rectangle with sides x + ${a} and x + ${b}, so ${tri} = ${product}.`)
        : (es ? 'Las cuatro regiones suman el producto completo: cada término de un lado multiplicó a cada término del otro.' : 'The four regions add to the full product: every term of one side multiplied every term of the other.') })
      finish()
    }
  }
  const terms = (['x2', 'xb', 'ax', 'ab'] as const).filter(id => shown.includes(id)).map(id => ({ x2: 'x²', xb: `${b}x`, ax: `${a}x`, ab: `${a * b}` })[id])
  const eq = factors
    ? (all ? `${tri} = ${product}` : `${tri} = (…)(…)`)
    : `${product} = ${terms.join(' + ') || '…'}${all ? ` = ${tri}` : shown.length ? ' + …' : ''}`
  return <div>
    <AreaModel a={a} b={b} shown={shown} onReveal={reveal} lang={lang} />
    <p className="ia-help muted small">{es ? 'Haz clic en cada región (o selecciónala y pulsa Intro) para revelar su área.' : 'Click each region (or select it and press Enter) to reveal its area.'}</p>
    <p className="ia-bigeq"><MathText text={eq} /></p>
    <p className="ia-sentence">{es
      ? `Área = largo × ancho, región por región. Lee los lados en los bordes: arriba x y ${b} unidades, a la izquierda x y ${a} unidades. Reveladas: ${shown.length} de 4.`
      : `Area = length × width, region by region. Read the sides along the edges: x and ${b} units across the top, x and ${a} units down the left. Revealed: ${shown.length} of 4.`}</p>
    <Feedback fb={fb} />
  </div>
}
