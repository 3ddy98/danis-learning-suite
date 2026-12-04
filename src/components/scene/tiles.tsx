import type { Lang, Scene } from '../../types'
import { txt } from './logic'
import { layTiles, tappable, tileSize, type Cell, type Counts, type Laid } from './tileLogic'

const PAD = 8

/* Tiles and area scenes, plus the drawing the Tile Lab shares with them. x² tiles and x strips are teal, unit tiles
   amber, negative tiles red with a minus. Zero pairs sit side by side, struck, and pop. An area model sizes its sides
   like tiles (x long, each unit short), so its cells show the tiles that fill them. */

/** One tile: x² and x carry their letter, a negative tile its minus. */
export function Tile({ c, cls = '' }: { c: Cell; cls?: string }) {
  const [w, h] = tileSize(c.k)
  const name = c.k === 'x2' ? 'x²' : c.k === 'x' ? 'x' : ''
  return <g className={`scn-tile ${c.k === 'u' ? 'k' : 'x'}${c.neg ? ' neg' : ''} ${cls}`}>
    <rect x={c.x} y={c.y} width={w} height={h} rx="3" />
    {(name || c.neg) && <text x={c.x + w / 2} y={c.y + h / 2 + 4.5} textAnchor="middle" className="scn-tt">{c.neg ? `−${name}` : name}</text>}
  </g>
}

/** A laid-out group's tiles; zero pairs are struck and pop. */
export function TileCells({ laid, x = 0, y = 0, cls }: { laid: Laid; x?: number; y?: number; cls?: string }) {
  return <g transform={`translate(${x} ${y})`}>
    {laid.pieces.map((p, i) => {
      if (!p.pair) return <Tile key={i} c={p.cells[0]} cls={cls} />
      const [a, b] = p.cells, [w, h] = tileSize(a.k)
      return <g key={i} className="scn-pair">
        <Tile c={a} /><Tile c={b} />
        <line className="scn-pairstrike" x1={a.x - 2} y1={a.y + h + 1} x2={b.x + w + 2} y2={a.y - 1} />
      </g>
    })}
  </g>
}

export interface TileGroup extends Counts {
  pairs?: number
  label?: string
  take?: () => void
  name?: string
  drop?: string
  /** Boxed as the current focus, or marked as a leftover (red) or a ghost (faded). */
  mark?: 'focus' | 'bad' | 'ghost'
  shake?: boolean
}

/** Groups of tiles in rows across `width`, each in a dashed box with its label under it. */
export function TilesDraw({ groups, result, alt, width = 440, maxGroup = 260 }: { groups: TileGroup[]; result?: string; alt: string; width?: number; maxGroup?: number }) {
  const laid = groups.map(g => layTiles(g, g.pairs, maxGroup))
  const labelled = groups.some(g => g.label !== undefined)
  const boxes: { x: number; y: number; w: number; h: number }[] = []
  let x = 0, y = 0, rowH = 0, W = 0
  laid.forEach(l => {
    const w = l.w + 2 * PAD, h = l.h + 2 * PAD + (labelled ? 26 : 0)
    if (x > 0 && x + w > width) { x = 0; y += rowH + 10; rowH = 0 }
    boxes.push({ x, y, w, h })
    x += w + 12
    rowH = Math.max(rowH, h)
    W = Math.max(W, x - 12)
  })
  const H = y + rowH + (result ? 30 : 0)
  const live = groups.some(g => g.take)
  // Never drawn larger than 1.4× its own size, so one small group doesn't fill the stage.
  return <svg viewBox={`-4 -4 ${Math.max(W, 120) + 8} ${Math.max(H, 40) + 8}`} className="figsvg scn-svg scn-tiles" role={live ? 'group' : 'img'} aria-label={alt}
    style={{ maxWidth: `${1.4 * (Math.max(W, 120) + 8)}px` }}>
    {groups.map((g, i) => {
      const b = boxes[i], l = laid[i], boxH = l.h + 2 * PAD
      return <g key={i} transform={`translate(${b.x} ${b.y})`} className={`scn-tgroup${g.mark ? ` ${g.mark}` : ''}${g.shake ? ' scn-shake' : ''}${g.take ? ' scn-take' : ''}`} {...tappable(g)}>
        <rect width={b.w} height={boxH} rx="8" className="scn-group" />
        <TileCells laid={l} x={PAD} y={PAD} />
        {g.label !== undefined && <text x={b.w / 2} y={boxH + 20} textAnchor="middle" className="scn-label scn-glabel">{g.label}</text>}
      </g>
    })}
    {result && <text x={Math.max(W, 120) / 2} y={H - 6} textAnchor="middle" className="scn-label scn-result">{result}</text>}
  </svg>
}

/** Counts of one scene group. */
const counts = (g: Counts): Counts => ({ x2: g.x2, x: g.x, u: g.u, nx2: g.nx2, nx: g.nx, nu: g.nu })
const pairable = (g: Counts) => (['x2', 'x', 'u'] as const).reduce((s, k) => s + Math.min(g[k] ?? 0, g[`n${k}`] ?? 0), 0)

/** Groups of algebra tiles; `pairs` zero pairs among them are struck and pop. */
export function TilesScene({ scene, lang, alt }: { scene: Extract<Scene, { kind: 'tiles' }>; lang: Lang; alt: string }) {
  const groups = Array.isArray(scene.groups) ? scene.groups : []
  // Zero pairs are taken group by group, as many as each group can make.
  const want = Math.max(0, scene.pairs ?? 0)
  const before = groups.map((_g, i) => groups.slice(0, i).reduce((s, g) => s + pairable(g), 0))
  const drawn = groups.map((g, i) => ({ ...counts(g), pairs: Math.max(0, Math.min(pairable(g), want - before[i])), label: g.label === undefined ? undefined : txt(g.label, lang) }))
  const n = drawn.reduce((s, g) => s + g.pairs, 0)
  const more = n && !scene.label ? (lang === 'es' ? ` ${n} ${n === 1 ? 'par cero se anula' : 'pares cero se anulan'}.` : ` ${n} zero ${n === 1 ? 'pair cancels' : 'pairs cancel'}.`) : ''
  return <TilesDraw groups={drawn} result={scene.result === undefined ? undefined : txt(scene.result, lang)} alt={alt + more} />
}

/* ---------- area ---------- */

const AU = 20, AX = 104

/** How long a side piece is: x and 2x are x-lengths, a whole number that many units. */
function piece(t: string) {
  const s = t.trim().replace(/^\+/, '')
  const m = /^([−-]?)(\d*\.?\d*)\s*([A-Za-z]?)/.exec(s)!
  const k = m[2] ? Number(m[2]) : 1
  return m[3] ? { x: true, k, n: 0 } : { x: false, k: 1, n: Math.abs(Number(m[2] || 0)) }
}

export interface AreaCell {
  text?: string
  /** tiles: filled (default); empty: a dashed space still to fill; missing: a hole marked "?". */
  state?: 'tiles' | 'empty' | 'missing'
  neg?: boolean
  focus?: boolean
  bad?: boolean
  take?: () => void
  name?: string
  drop?: string
  shake?: boolean
}

/** Side lengths and their segments (one per tile edge) for a list of side pieces. */
function measure(ps: string[], prop: boolean) {
  return ps.map(t => {
    const p = piece(t)
    if (!prop) return { len: p.x ? AX : Math.min(160, Math.max(40, 30 + 3 * p.n)), segs: 1 }
    return p.x ? { len: AX * p.k, segs: p.k } : { len: Math.max(AU, AU * p.n), segs: Math.max(1, p.n) }
  })
}

/** An area model: side pieces down the left and across the top, cells filled with tiles, empty, or missing.
 *  `sides` writes each whole side (e.g. '2x + 1') beside its pieces. */
export function AreaDraw({ rows, cols, cells, alt, sides }: { rows: string[]; cols: string[]; cells: AreaCell[][]; alt: string; sides?: [string, string] }) {
  const prop = [...rows, ...cols].every(t => { const p = piece(t); return p.x ? Number.isInteger(p.k) && p.k <= 4 : Number.isInteger(p.n) && p.n <= 12 })
  const R = measure(rows, prop), C = measure(cols, prop)
  const leftW = Math.max(...rows.map(r => [...r].length * 11), 12) + 14 + (sides ? Math.max(4, [...sides[0]].length) * 10 + 16 : 0)
  const X0 = leftW, Y0 = 32 + (sides ? 26 : 0)
  const xs = C.reduce<number[]>((a, c) => [...a, a[a.length - 1] + c.len], [X0]), ys = R.reduce<number[]>((a, r) => [...a, a[a.length - 1] + r.len], [Y0])
  const W = xs[xs.length - 1], H = ys[ys.length - 1]
  const live = cells.some(r => r.some(c => c.take))
  // Cell labels keep their full size. One too wide or tall for its strip sits just outside the box, beside that strip:
  // right of a last column, else below a last row (a middle strip keeps it inside, over its neighbours, on its halo).
  const labelW = (t: string) => [...t].length * 10 + 8
  const label = (ri: number, ci: number) => (cells[ri]?.[ci]?.state === 'missing' ? '?' : cells[ri]?.[ci]?.text ?? '')
  const where = rows.map((_r, ri) => cols.map((_c, ci) => {
    const t = label(ri, ci)
    if (!t || (labelW(t) <= C[ci].len && R[ri].len >= 18)) return 'in'
    return ci === cols.length - 1 ? 'right' : ri === rows.length - 1 ? 'below' : 'in'
  }))
  const padR = Math.max(10, ...rows.flatMap((_r, ri) => cols.map((_c, ci) => (where[ri][ci] === 'right' ? labelW(label(ri, ci)) + 4 : 0))))
  const padB = where.flat().includes('below') ? 30 : 10
  return <svg viewBox={`0 0 ${W + padR} ${H + padB}`} className="figsvg scn-svg scn-area" role={live ? 'group' : 'img'} aria-label={alt}>
    {sides && <>
      <text x={(X0 + W) / 2} y={18} textAnchor="middle" className="scn-label scn-side">{sides[1]}</text>
      <path d={`M${X0} 30 v-5 H${W} v5`} className="scn-brace" />
      <text x={8} y={(Y0 + H) / 2 + 6} className="scn-label scn-side">{sides[0]}</text>
    </>}
    {cols.map((c, i) => <text key={i} x={(xs[i] + xs[i + 1]) / 2} y={Y0 - 10} textAnchor="middle" className="scn-label">{c}</text>)}
    {rows.map((r, i) => <text key={i} x={X0 - 10} y={(ys[i] + ys[i + 1]) / 2 + 6} textAnchor="end" className="scn-label">{r}</text>)}
    {rows.map((_r, ri) => cols.map((_c, ci) => {
      const cell = cells[ri]?.[ci] ?? {}
      const x = xs[ci], y = ys[ri], w = C[ci].len, h = R[ri].len
      const t = cell.text ?? ''
      const state = cell.state ?? 'tiles'
      const neg = cell.neg ?? /^[−-]/.test(t)
      const grid = prop && state !== 'missing' && (R[ri].segs > 1 || C[ci].segs > 1)
      const at = where[ri][ci], tx = at === 'right' ? W + 6 : x + w / 2, ty = at === 'below' ? H + 22 : y + h / 2 + 6
      return <g key={ri + '-' + ci} className={`scn-cell ${/[A-Za-z]/.test(t) || (!t && (piece(rows[ri]).x || piece(cols[ci]).x)) ? 'x' : 'k'}${neg ? ' neg' : ''} ${state}${cell.focus ? ' on' : ''}${cell.bad ? ' bad' : ''}${cell.shake ? ' scn-shake' : ''}${cell.take ? ' scn-take' : ''}`}
        {...tappable(cell)}>
        <rect x={x} y={y} width={w} height={h} />
        {grid && Array.from({ length: R[ri].segs }, (_, a) => Array.from({ length: C[ci].segs }, (_b, b) =>
          <rect key={a + '-' + b} className="scn-sub" x={x + (b * w) / C[ci].segs} y={y + (a * h) / R[ri].segs} width={w / C[ci].segs} height={h / R[ri].segs} />))}
        {(state === 'missing' || t) && <text x={tx} y={ty} textAnchor={at === 'right' ? 'start' : 'middle'} className="scn-ctext">{state === 'missing' ? '?' : t}</text>}
      </g>
    }))}
  </svg>
}

/** An area model scene: `focus` cells boxed, `missing` cells drawn as holes marked "?". */
export function AreaScene({ scene, lang, alt }: { scene: Extract<Scene, { kind: 'area' }>; lang: Lang; alt: string }) {
  const rows = (scene.rows ?? []).map(r => txt(r, lang)), cols = (scene.cols ?? []).map(c => txt(c, lang))
  const has = (list: [number, number][] | undefined, r: number, c: number) => !!list?.some(([a, b]) => a === r && b === c)
  const cells = rows.map((_r, r) => cols.map((_c, c): AreaCell => ({
    text: txt(scene.cells?.[r]?.[c], lang), state: has(scene.missing, r, c) ? 'missing' : 'tiles', focus: has(scene.focus, r, c),
  })))
  const es = lang === 'es'
  const shown = cells.flat().filter(c => c.state !== 'missing' && c.text).map(c => c.text)
  const gaps = scene.missing?.length ?? 0
  const more = scene.label ? '' : (shown.length ? ` ${es ? 'Celdas' : 'Cells'}: ${shown.join(', ')}.` : '')
    + (gaps ? (es ? ` Faltan ${gaps} ${gaps === 1 ? 'pieza' : 'piezas'}.` : ` ${gaps} ${gaps === 1 ? 'piece is' : 'pieces are'} missing.`) : '')
  return <AreaDraw rows={rows} cols={cols} cells={cells} alt={alt + more} />
}
