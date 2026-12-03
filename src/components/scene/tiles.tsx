import type { KeyboardEvent } from 'react'
import type { Lang, Scene } from '../../types'
import { starts, txt } from './logic'

/* Tiles and area scenes. Wave 1 draws their main fields; the Tiles agent adds zero pairs, motion and the frames. */

type TileKind = 'x2' | 'x' | 'u'
const SIZE: Record<TileKind, [number, number]> = { x2: [40, 40], x: [14, 40], u: [14, 14] }

/** Groups of algebra tiles: x² squares and x-strips teal, unit squares amber, negatives red with a minus. */
export function TilesScene({ scene, lang, alt }: { scene: Extract<Scene, { kind: 'tiles' }>; lang: Lang; alt: string }) {
  const groups = Array.isArray(scene.groups) ? scene.groups : []
  const laid = groups.map(g => {
    const tiles: { k: TileKind; neg: boolean }[] = []
    for (const [k, neg, n] of [['x2', false, g.x2], ['x', false, g.x], ['u', false, g.u], ['x2', true, g.nx2], ['x', true, g.nx], ['u', true, g.nu]] as const)
      for (let i = 0; i < Math.min(30, n ?? 0); i++) tiles.push({ k, neg })
    let x = 8, y = 0, rowH = 0
    const at = tiles.map(t => {
      const [w, h] = SIZE[t.k]
      if (x + w > 8 + 150) { x = 8; y += rowH + 4; rowH = 0 }
      const p = { ...t, x, y, w, h }
      x += w + 4
      rowH = Math.max(rowH, h)
      return p
    })
    const w = Math.max(48, ...at.map(t => t.x + t.w + 8)), h = Math.max(...at.map(t => t.y + t.h), 14) + 16
    return { at, w, h, label: g.label }
  })
  const H = Math.max(40, ...laid.map(g => g.h)) + 34
  const gxs = starts(laid.map(g => g.w), 10, 4)
  const total = laid.reduce((s, g) => s + g.w + 10, 0) + 4
  return <svg viewBox={`0 0 ${Math.max(total, 200)} ${H + (scene.result ? 28 : 0)}`} className="figsvg scn-svg scn-tiles" role="img" aria-label={alt}>
    {laid.map((g, i) => {
      const x0 = gxs[i]
      return <g key={i} transform={`translate(${x0} 4)`}>
        <rect width={g.w} height={g.h} rx="8" className="scn-group" />
        {g.at.map((t, j) => <g key={j} className={`scn-tile ${t.k === 'u' ? 'k' : 'x'}${t.neg ? ' neg' : ''}`}>
          <rect x={t.x} y={t.y + 8} width={t.w} height={t.h} rx="3" />
          {t.neg && <text x={t.x + t.w / 2} y={t.y + 8 + t.h / 2 + 5} textAnchor="middle">−</text>}
        </g>)}
        {g.label !== undefined && <text x={g.w / 2} y={g.h + 22} textAnchor="middle" className="scn-label">{txt(g.label, lang)}</text>}
      </g>
    })}
    {scene.result !== undefined && <text x={Math.max(total, 200) / 2} y={H + 20} textAnchor="middle" className="scn-label scn-result">{txt(scene.result, lang)}</text>}
  </svg>
}

/** An area model: side lengths across the top and down the left, each cell's area inside; focus cells boxed, missing ones "?". */
export function AreaScene({ scene, lang, alt }: { scene: Extract<Scene, { kind: 'area' }>; lang: Lang; alt: string }) {
  const rows = scene.rows ?? [], cols = scene.cols ?? [], CW = 76, CH = 52, X0 = 56, Y0 = 34
  const has = (list: [number, number][] | undefined, r: number, c: number) => !!list?.some(([a, b]) => a === r && b === c)
  return <svg viewBox={`0 0 ${X0 + cols.length * CW + 8} ${Y0 + rows.length * CH + 8}`} className="figsvg scn-svg scn-area" role="img" aria-label={alt}>
    {cols.map((c, i) => <text key={i} x={X0 + i * CW + CW / 2} y={Y0 - 12} textAnchor="middle" className="scn-label">{txt(c, lang)}</text>)}
    {rows.map((r, i) => <text key={i} x={X0 - 10} y={Y0 + i * CH + CH / 2 + 6} textAnchor="end" className="scn-label">{txt(r, lang)}</text>)}
    {rows.map((_, r) => cols.map((_c, c) => {
      const t = txt(scene.cells?.[r]?.[c], lang), missing = has(scene.missing, r, c)
      return <g key={r + '-' + c} className={`scn-cell ${/[A-Za-z]/.test(t) ? 'x' : 'k'}${missing ? ' missing' : ''}${has(scene.focus, r, c) ? ' on' : ''}`}>
        <rect x={X0 + c * CW} y={Y0 + r * CH} width={CW} height={CH} />
        <text x={X0 + c * CW + CW / 2} y={Y0 + r * CH + CH / 2 + 6} textAnchor="middle">{missing ? '?' : t}</text>
      </g>
    }))}
  </svg>
}

const XL = 108, UL = 30, AX0 = 62, AY0 = 44

/** The area model of (x + a)(x + b) as tiles; `shown` says which regions carry their area label. (Moved from interactive/Tiles.tsx.) */
export function AreaModel({ a, b, shown, onReveal, lang }: { a: number; b: number; shown: string[]; onReveal?: (id: string) => void; lang: 'en' | 'es' }) {
  const es = lang === 'es'
  const W = XL + b * UL, H = XL + a * UL
  const regions = [
    { id: 'x2', x: AX0, y: AY0, cols: [XL], rows: [XL], text: 'x · x = x²', name: es ? 'x por x' : 'x times x' },
    { id: 'xb', x: AX0 + XL, y: AY0, cols: Array(b).fill(UL), rows: [XL], text: `x · ${b} = ${b}x`, name: es ? `x por ${b}` : `x times ${b}` },
    { id: 'ax', x: AX0, y: AY0 + XL, cols: [XL], rows: Array(a).fill(UL), text: `${a} · x = ${a}x`, name: es ? `${a} por x` : `${a} times x` },
    { id: 'ab', x: AX0 + XL, y: AY0 + XL, cols: Array(b).fill(UL), rows: Array(a).fill(UL), text: `${a} · ${b} = ${a * b}`, name: es ? `${a} por ${b}` : `${a} times ${b}` },
  ]
  const fill = (id: string) => id === 'x2' ? 'var(--info-soft)' : id === 'ab' ? 'var(--accent2-soft)' : 'var(--accent-soft)'
  const key = (id: string) => (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onReveal?.(id) } }
  return <svg viewBox={`0 0 ${AX0 + W + 16} ${AY0 + H + 12}`} className="figsvg ia-svg ia-area" role={onReveal ? 'group' : 'img'}
    aria-label={es ? `Rectángulo de área de (x + ${a})(x + ${b})` : `Area rectangle for (x + ${a})(x + ${b})`}>
    <g fontSize="15" fill="var(--ink)" textAnchor="middle">
      <text x={AX0 + XL / 2} y={AY0 - 12} fontStyle="italic">x</text>
      {Array.from({ length: b }, (_, i) => <text key={i} x={AX0 + XL + UL * i + UL / 2} y={AY0 - 12}>1</text>)}
      <text x={AX0 - 16} y={AY0 + XL / 2 + 5} fontStyle="italic">x</text>
      {Array.from({ length: a }, (_, i) => <text key={i} x={AX0 - 16} y={AY0 + XL + UL * i + UL / 2 + 5}>1</text>)}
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

/** Legacy figure (the per-skill switch in LessonFigure, removed in wave 4): groups of x + 2. */
export function TilesFig({ groups, groupLabel, result }: { groups: number; groupLabel: string; result: string }) {
  const ACC = 'var(--accent)', AMB = 'var(--accent2)'
  return <svg viewBox="0 0 400 140" className="figsvg ia-svg" role="img">
    {Array.from({ length: groups }, (_, g) => <g key={g}><rect x={10 + g * 130} y="10" width="120" height="78" rx="7" fill="var(--paper)" stroke="var(--line)" /><rect x={22 + g * 130} y="20" width="34" height="58" rx="3" fill="var(--accent-soft)" stroke={ACC} strokeWidth="1.5" /><text x={39 + g * 130} y="55" textAnchor="middle" fontSize="16" fontWeight="700" fontStyle="italic" fill="var(--ink)">x</text>{[0, 1].map(u => <g key={u}><rect x={64 + g * 130 + u * 30} y="20" width="26" height="26" rx="3" fill="var(--accent2-soft)" stroke={AMB} strokeWidth="1.5" /><text x={77 + g * 130 + u * 30} y="38" textAnchor="middle" fontSize="15" fill="var(--ink)">1</text></g>)}<text x={70 + g * 130} y="108" textAnchor="middle" fontSize="16" fill="var(--ink)">{groupLabel}</text></g>)}
    <text x="200" y="134" textAnchor="middle" fontSize="17" fontWeight="700" fill={ACC}>{result}</text>
  </svg>
}
