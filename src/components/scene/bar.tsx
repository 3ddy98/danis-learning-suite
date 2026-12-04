import { useId } from 'react'
import type { Lang, Scene, Tone } from '../../types'
import { toneVar, txt } from './logic'
import { tappable } from './tileLogic'

/* Bar model (tape diagram). Every bar shares one scale, so bars compare by length. A part with a letter is teal, a
   number amber, an unknown part dashed. `total` is a brace over the bars; `limit` is a red line, and whatever crosses
   it is hatched red. The Bar Model game draws the same picture with parts that can be tapped. */

export interface BarPart {
  label: string
  size: number
  tone?: Tone
  unknown?: boolean
  /** Taken away (faded and struck), or only shown as where it would go (dashed, faded). */
  struck?: boolean
  ghost?: boolean
  take?: () => void
  name?: string
  shake?: boolean
  pulse?: boolean
}
export interface BarRow { label?: string; parts: BarPart[] }
export interface BarDrawProps {
  bars: BarRow[]
  /** A brace from `from` (default 0) to `size`. */
  total?: { size: number; label: string; from?: number }
  limit?: { size: number; label: string }
  alt: string
}

const X0 = 10, W = 400, BH = 56, CH = 8.6 // BH 56: a bar part stays a 44 px touch target when the picture shrinks to a phone // CH: width of one label character at 15px bold
const soft = (t: Tone) => (t === 'muted' || t === 'ink' ? 'var(--surface-2)' : `var(--${t}-soft)`)
const toneOf = (p: BarPart): Tone => p.tone ?? (/[A-Za-z]/.test(p.label) ? 'accent' : 'accent2')

export function BarDraw({ bars, total, limit, alt }: BarDrawProps) {
  const hatch = useId().replace(/:/g, '')
  const sum = (b: BarRow) => b.parts.reduce((s, p) => s + Math.max(0, p.size), 0)
  const max = Math.max(total?.size ?? 0, limit?.size ?? 0, ...bars.map(sum), 1)
  const sx = (v: number) => X0 + (v / max) * W
  // Where each part goes, and whether its label fits inside or drops below (alternating two rows).
  const laid = bars.map(b => {
    let at = 0, below = 0
    const parts = b.parts.map(p => {
      const x = sx(at), w = sx(at + Math.max(0, p.size)) - x
      at += Math.max(0, p.size)
      const inside = w >= [...p.label].length * CH + 8
      return { p, x, w, inside, row: inside ? 0 : (below++ % 2) + 1 }
    })
    return { parts, rows: Math.min(2, below), end: sx(at) }
  })
  const top = total || limit ? 44 : 6
  const ys: number[] = []
  let y = top
  laid.forEach((l, i) => {
    if (bars[i].label !== undefined) y += 24
    ys.push(y)
    y += BH + l.rows * 18 + 16
  })
  const H = y - 8
  const live = bars.some(b => b.parts.some(p => p.take))
  return <svg viewBox={`0 0 420 ${H}`} className="figsvg scn-svg scn-bar" role={live ? 'group' : 'img'} aria-label={alt}>
    <defs>
      <pattern id={hatch} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="8" stroke="var(--bad)" strokeWidth="3" />
      </pattern>
    </defs>
    {total && <g className="scn-total-brace">
      <path d={`M${sx(total.from ?? 0)} ${top - 8} v-8 H${sx(total.size)} v8`} className="scn-brace" />
      <text x={(sx(total.from ?? 0) + sx(total.size)) / 2} y={top - 22} textAnchor="middle" className="scn-label">{total.label}</text>
    </g>}
    {laid.map((l, i) => <g key={i}>
      {bars[i].label !== undefined && <text x={X0} y={ys[i] - 8} className="scn-label scn-barname">{bars[i].label}</text>}
      {l.parts.map(({ p, x, w, inside, row }, j) => {
        const t = toneOf(p)
        return <g key={j} className={`scn-part${p.unknown ? ' unknown' : ''}${p.struck ? ' struck' : ''}${p.ghost ? ' ghost' : ''}${p.pulse ? ' scn-pulse' : ''}${p.shake ? ' scn-shake' : ''}${p.take ? ' scn-take' : ''}`}
          {...tappable(p)}>
          <rect x={x} y={ys[i]} width={Math.max(w, 1)} height={BH} fill={p.unknown || p.ghost ? 'var(--card)' : soft(t)} stroke={toneVar(t, 'accent2')} />
          {p.ghost && <rect x={x} y={ys[i]} width={w} height={BH} fill={`url(#${hatch})`} opacity=".35" />}
          {inside
            ? <text x={x + w / 2} y={ys[i] + BH / 2 + 6} textAnchor="middle">{p.label}</text>
            : <>
              <line className="scn-leader" x1={x + w / 2} x2={x + w / 2} y1={ys[i] + BH} y2={ys[i] + BH + row * 18 - 12} />
              <text x={x + w / 2} y={ys[i] + BH + row * 18} textAnchor="middle" className="scn-below">{p.label}</text>
            </>}
          {p.struck && <line className="scn-strike" x1={x + 4} x2={x + w - 4} y1={ys[i] + BH - 8} y2={ys[i] + 8} />}
        </g>
      })}
      {limit && l.end > sx(limit.size) + 0.5 && <rect className="scn-over" x={sx(limit.size)} y={ys[i]} width={l.end - sx(limit.size)} height={BH} fill={`url(#${hatch})`} />}
    </g>)}
    {limit && <g className="scn-limit">
      <line x1={sx(limit.size)} x2={sx(limit.size)} y1={top - 12} y2={H - 4} stroke="var(--bad)" strokeWidth="3" />
      <text x={sx(limit.size)} y={top - 18} textAnchor={sx(limit.size) > 330 ? 'end' : sx(limit.size) < 80 ? 'start' : 'middle'} className="scn-label scn-limitlabel">{limit.label}</text>
    </g>}
  </svg>
}

export function BarScene({ scene, lang, alt }: { scene: Extract<Scene, { kind: 'bar' }>; lang: Lang; alt: string }) {
  const bars = (Array.isArray(scene.bars) ? scene.bars : []).map(b => ({
    label: b.label === undefined ? undefined : txt(b.label, lang),
    parts: (b.parts ?? []).map(p => ({ label: txt(p.label, lang), size: p.size, tone: p.tone, unknown: p.unknown })),
  }))
  const over = scene.limit && bars.some(b => b.parts.reduce((s, p) => s + p.size, 0) > scene.limit!.size)
  const more = over && !scene.label ? (lang === 'es' ? ' La barra cruza el límite.' : ' The bar crosses the limit.') : ''
  return <BarDraw bars={bars} alt={alt + more}
    total={scene.total && { size: scene.total.size, label: txt(scene.total.label, lang) }}
    limit={scene.limit && { size: scene.limit.size, label: txt(scene.limit.label, lang) }} />
}
