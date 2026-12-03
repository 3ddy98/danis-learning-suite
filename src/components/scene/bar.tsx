import type { Lang, Scene, Tone } from '../../types'
import { toneVar, txt } from './logic'

/* Bar model (tape diagram). Wave 1 draws its main fields; the Bar Model agent adds motion and compare mode. */

const soft = (t: Tone | undefined) => (t === 'muted' || t === 'ink' ? 'var(--surface-2)' : `var(--${t ?? 'accent2'}-soft)`)

export function BarScene({ scene, lang, alt }: { scene: Extract<Scene, { kind: 'bar' }>; lang: Lang; alt: string }) {
  const bars = Array.isArray(scene.bars) ? scene.bars : []
  const sum = (b: (typeof bars)[number]) => (b.parts ?? []).reduce((s, p) => s + Math.max(0, p.size), 0)
  const max = Math.max(scene.total?.size ?? 0, scene.limit?.size ?? 0, ...bars.map(sum), 1)
  const X0 = 10, W = 380, BH = 40, top = scene.total || scene.limit ? 40 : 8
  const sx = (v: number) => X0 + (v / max) * W
  const y = (i: number) => top + i * (BH + 30) + (bars.some(b => b.label !== undefined) ? 22 : 0)
  const H = y(bars.length) + 4
  return <svg viewBox={`0 0 400 ${H}`} className="figsvg scn-svg scn-bar" role="img" aria-label={alt}>
    {scene.total && <g>
      <path d={`M${sx(0)} ${top - 6} v-8 H${sx(scene.total.size)} v8`} fill="none" stroke="var(--ink)" strokeWidth="2" />
      <text x={(sx(0) + sx(scene.total.size)) / 2} y={top - 20} textAnchor="middle" className="scn-label">{txt(scene.total.label, lang)}</text>
    </g>}
    {bars.map((b, i) => {
      let at = 0
      return <g key={i}>
        {b.label !== undefined && <text x={X0} y={y(i) - 8} className="scn-label">{txt(b.label, lang)}</text>}
        {(b.parts ?? []).map((p, j) => {
          const x = sx(at), w = sx(at + Math.max(0, p.size)) - x
          at += Math.max(0, p.size)
          return <g key={j} className={`scn-part${p.unknown ? ' unknown' : ''}`}>
            <rect x={x} y={y(i)} width={w} height={BH} fill={p.unknown ? 'var(--card)' : soft(p.tone)} stroke={toneVar(p.tone, 'accent2')} />
            <text x={x + w / 2} y={y(i) + BH / 2 + 6} textAnchor="middle">{txt(p.label, lang)}</text>
          </g>
        })}
      </g>
    })}
    {scene.limit && <g>
      <line x1={sx(scene.limit.size)} x2={sx(scene.limit.size)} y1={top - 10} y2={H - 4} stroke="var(--bad)" strokeWidth="3" />
      <text x={sx(scene.limit.size)} y={top - 16} textAnchor={sx(scene.limit.size) > 300 ? 'end' : 'middle'} className="scn-label" fill="var(--bad)">{txt(scene.limit.label, lang)}</text>
    </g>}
  </svg>
}
