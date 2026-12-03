import type { KeyboardEvent, ReactNode } from 'react'
import type { Lang, Scene, Txt } from '../../types'
import { parseTerm, starts, txt } from './logic'

/* The balance scale. x-blocks are teal, weights amber, a negative term is a dashed "balloon".
   Small positive letter terms are drawn as separate blocks (3x is three x-blocks), so sharing into groups is visible.
   Above each pan, items leaving (struck, floating off), arriving (dropping in) or held in the learner's hand. */

/** One term on a pan. Engines add `take` (it becomes a button), `pulse` (the match to take next) and `shake`. */
export interface PanItem { text: string; take?: () => void; name?: string; pulse?: boolean; shake?: boolean }
export type Above = { text: string; kind: 'leave' | 'arrive' | 'held' }

const PX = 220, PY = 40, ARM = 140, RIM = 150, FIT = 150, GAP = 4, DIV = 16
const CX = [PX - ARM, PX + ARM]

interface Block { w: number; h: number; label: string; x: boolean; neg: boolean }
function blocks(text: string): Block[] {
  const t = parseTerm(text)
  if (t?.v && Number.isInteger(t.c) && t.c >= 2 && t.c <= 6) return Array.from({ length: t.c }, () => ({ w: 30, h: 40, label: t.v, x: true, neg: false }))
  const x = /[A-Za-z]/.test(text)
  return [{ w: Math.max(x ? 30 : 34, 14 + 11.5 * [...text].length), h: x ? 40 : 34, label: text, x, neg: /^[−-]/.test(text) }]
}
const width = (bs: Block[]) => bs.reduce((s, b) => s + b.w + GAP, -GAP)

function Blocks({ bs, x0, cls = '' }: { bs: Block[]; x0: number; cls?: string }) {
  const xs = starts(bs.map(b => b.w), GAP, x0)
  return <>{bs.map((b, i) => {
    const bx = xs[i]
    return <g key={i} className={`scn-block ${b.x ? 'x' : 'k'}${b.neg ? ' neg' : ''} ${cls}`}>
      <rect x={bx} y={-b.h} width={b.w} height={b.h} rx={b.x ? 4 : 7} />
      <text x={bx + b.w / 2} y={-b.h / 2 + 7} textAnchor="middle" fontStyle={b.x && b.label.length === 1 ? 'italic' : undefined}>{b.label}</text>
    </g>
  })}</>
}

/** A row of things centred at x = 0 on the current baseline, shrunk to fit `fit` units. */
function Row({ units, fit }: { units: ({ bs: Block[]; node: (x: number) => ReactNode } | 'div')[]; fit: number }) {
  const ws = units.map(u => (u === 'div' ? DIV : width(u.bs)))
  const total = ws.reduce((s, w) => s + w, 0) + GAP * (units.length - 1)
  const scale = Math.min(1, fit / Math.max(total, 1))
  const xs = starts(ws, GAP, -total / 2)
  return <g transform={`scale(${scale})`}>{units.map((u, i) => {
    const x0 = xs[i]
    return u === 'div'
      ? <line key={i} className="scn-divider" x1={x0 + DIV / 2} x2={x0 + DIV / 2} y1={-54} y2={4} />
      : <g key={i}>{u.node(x0)}</g>
  })}</g>
}

const key = (go: () => void) => (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go() } }

function Pan({ items, above, groups, rest, total }: { items: PanItem[]; above: Above[]; groups: number; rest: string[]; total?: string }) {
  const units: Parameters<typeof Row>[0]['units'] = []
  for (let g = 0; g < groups; g++) {
    if (g) units.push('div')
    for (const it of items) {
      const bs = blocks(it.text)
      // Only the kept group (the first) can be tapped; the others are what splitting set aside.
      units.push({ bs, node: x0 => g === 0 && it.take
        ? <g className={`scn-take${it.pulse ? ' scn-pulse' : ''}${it.shake ? ' scn-shake' : ''}`} role="button" tabIndex={0} aria-label={it.name ?? it.text}
          onClick={it.take} onKeyDown={key(it.take)}>
          <rect className="scn-hit" x={x0 - 8} y={-60} width={Math.max(width(bs) + 16, 56)} height={68} rx={8} />
          <Blocks bs={bs} x0={x0} />
        </g>
        : <Blocks bs={bs} x0={x0} cls={`${g ? 'scn-ghost' : ''}${it.pulse ? ' scn-pulse' : ''}`} /> })
    }
  }
  for (const r of rest) units.push({ bs: blocks(r), node: x0 => <Blocks bs={blocks(r)} x0={x0} cls="scn-rest" /> })
  const aboveUnits = above.map(a => {
    const shown = a.kind === 'arrive' && !/^[+−-]/.test(a.text) ? `+${a.text}` : a.text
    const bs = blocks(shown).slice(0, 1).map(b => ({ ...b, label: shown, w: Math.max(b.w, 14 + 11.5 * [...shown].length) }))
    return { bs, node: (x0: number) => <g className={`scn-${a.kind}`}><Blocks bs={bs} x0={x0} />{a.kind === 'leave' && <line className="scn-strike" x1={x0 - 3} x2={x0 + width(bs) + 3} y1={-8} y2={-bs[0].h + 8} />}</g> }
  })
  return <>
    <g transform={`translate(0 ${RIM - 2})`}><Row units={units} fit={FIT} /></g>
    {aboveUnits.length > 0 && <g transform={`translate(0 ${RIM - 62})`}><Row units={aboveUnits} fit={110} /></g>}
    {total && <text className="scn-total" x={0} y={RIM + 46} textAnchor="middle">{total}</text>}
  </>
}

export interface BalanceDrawProps {
  left: PanItem[]; right: PanItem[]
  above?: [Above[], Above[]]
  groups?: number
  /** What did not share evenly into the groups, per pan (games). */
  rest?: [string[], string[]]
  /** −1 left pan down, 1 right pan down. */
  tilt?: number
  /** Written under each pan, e.g. the totals when checking. */
  totals?: [string, string]
  alt: string
}

/** The drawing itself; engines pass interactive items, scenes pass plain ones. */
export function BalanceDraw({ left, right, above = [[], []], groups = 1, rest = [[], []], tilt = 0, totals, alt }: BalanceDrawProps) {
  const deg = Math.max(-1, Math.min(1, tilt)) * 6
  const drop = ARM * Math.sin((deg * Math.PI) / 180)
  const live = [...left, ...right].some(i => i.take)
  return <svg viewBox="0 0 440 236" className="figsvg scn-svg scn-balance" role={live ? 'group' : 'img'} aria-label={alt}>
    <path d={`M${PX} ${PY} V206`} className="scn-post" />
    <path d={`M${PX} 202 l-40 26 h80 z`} className="scn-foot" />
    <g className="scn-beam" style={{ transform: `rotate(${deg}deg)`, transformOrigin: `${PX}px ${PY}px` }}>
      <path d={`M${CX[0]} ${PY} H${CX[1]}`} />
    </g>
    <circle cx={PX} cy={PY} r="6" className="scn-pivot" />
    {([left, right] as const).map((items, s) => <g key={s} className="scn-pan" style={{ transform: `translate(${CX[s]}px, ${s ? drop : -drop}px)` }}>
      <path d={`M0 ${PY} L-66 ${RIM} M0 ${PY} L66 ${RIM}`} className="scn-hanger" />
      <path d={`M-78 ${RIM} a78 22 0 0 0 156 0 z`} className={`scn-bowl ${s ? 'r' : 'l'}`} />
      <Pan items={items} above={above[s]} groups={Math.max(1, Math.round(groups))} rest={rest[s]} total={totals?.[s]} />
    </g>)}
  </svg>
}

/** A balance scene: `leave` items float off, `arrive` items drop in, `groups` shares both pans and keeps one group. */
export function BalanceScene({ scene, lang, alt }: { scene: Extract<Scene, { kind: 'balance' }>; lang: Lang; alt: string }) {
  const list = (l: unknown): Txt[] => (Array.isArray(l) ? l : [])
  const items = (l: unknown) => list(l).map(t => ({ text: txt(t, lang) }))
  const words = (s: 0 | 1, kind: 'leave' | 'arrive') => list(scene[kind]?.[s]).map(t => ({ text: txt(t, lang), kind }))
  return <BalanceDraw left={items(scene.left)} right={items(scene.right)} groups={scene.groups} tilt={scene.tilt} alt={alt}
    above={[[...words(0, 'leave'), ...words(0, 'arrive')], [...words(1, 'leave'), ...words(1, 'arrive')]]} />
}
