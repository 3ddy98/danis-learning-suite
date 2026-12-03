import { useId } from 'react'
import type { Lang, Scene } from '../../types'
import { useNarrow } from '../interactive/util'
import { fmt, labelStep } from '../../interactiveLogic'
import { Label } from './plane'
import { toneVar, txt } from './logic'

/* Number line scene: points, shading, hops and spans. Wave 1 draws the main fields; the Number Line agent adds the
   mirror for dividing by a negative and the motion. */

export function NumberLineScene({ scene, lang, alt }: { scene: Extract<Scene, { kind: 'numberline' }>; lang: Lang; alt: string }) {
  const narrow = useNarrow(), W = narrow ? 320 : 400
  const mk = 'h' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const { min, max } = scene
  const step = scene.step && scene.step > 0 ? scene.step : 1
  if (!(max > min)) return null
  const x = (v: number) => 26 + ((Math.max(min, Math.min(max, v)) - min) / (max - min)) * (W - 52)
  const n = Math.round((max - min) / step)
  const every = labelStep(0, n, narrow)
  const Y = 64
  return <svg viewBox={`0 0 ${W} 128`} className="figsvg scn-svg scn-nl" role="img" aria-label={alt}>
    <defs><marker id={mk} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--accent2)" /></marker></defs>
    {(scene.shade ?? []).map((s, i) => {
      const a = x(s.from ?? min), b = x(s.to ?? max)
      return <g key={i} fill={toneVar(s.tone, 'accent')}>
        <rect x={a} y={Y - 7} width={Math.max(0, b - a)} height="14" opacity="0.35" />
        {s.from === undefined && <path d={`M${a - 14} ${Y} l12 -9 v18 z`} />}
        {s.to === undefined && <path d={`M${b + 14} ${Y} l-12 -9 v18 z`} />}
      </g>
    })}
    <line x1="8" y1={Y} x2={W - 8} y2={Y} className="scn-nlaxis" />
    <path d={`M${W - 8} ${Y} l-10 -5 v10 z M8 ${Y} l10 -5 v10 z`} fill="var(--ink)" />
    {Array.from({ length: n + 1 }, (_, i) => min + i * step).map((v, i) => <g key={i}>
      <line x1={x(v)} y1={Y - 6} x2={x(v)} y2={Y + 6} stroke="var(--ink)" strokeWidth={v === 0 ? 2.5 : 1.5} />
      {i % every === 0 && <text x={x(v)} y={Y + 24} textAnchor="middle" className="scn-tick">{fmt(Math.round(v * 100) / 100)}</text>}
    </g>)}
    {(scene.hops ?? []).map((h, i) => {
      const a = x(h.from), b = x(h.to), top = Y - 16 - Math.min(36, Math.abs(b - a) / 3)
      return <g key={i} className="scn-pop">
        <path d={`M${a} ${Y - 8} Q${(a + b) / 2} ${top - 10} ${b} ${Y - 8}`} fill="none" stroke="var(--accent2)" strokeWidth="2.5" markerEnd={`url(#${mk})`} />
        {h.label !== undefined && <Label x={(a + b) / 2} y={top - 2} anchor="middle" color="var(--accent2)">{txt(h.label, lang)}</Label>}
      </g>
    })}
    {(scene.spans ?? []).map((s, i) => {
      const a = x(s.from), b = x(s.to)
      return <g key={i} className="scn-pop">
        <path d={`M${a} ${Y + 30} v6 H${b} v-6`} fill="none" stroke="var(--ink)" strokeWidth="2" />
        <text x={(a + b) / 2} y={Y + 54} textAnchor="middle" className="scn-label">{txt(s.label, lang)}</text>
      </g>
    })}
    {(scene.points ?? []).map((p, i) => <g key={i} className="scn-pop">
      <circle cx={x(p.v)} cy={Y} r="8" fill={p.open ? 'var(--card)' : toneVar(p.tone, 'accent')} stroke={toneVar(p.tone, 'accent')} strokeWidth="3" />
      {p.label !== undefined && <Label x={x(p.v)} y={Y - 16} anchor="middle" color={toneVar(p.tone, 'accent')}>{txt(p.label, lang)}</Label>}
    </g>)}
  </svg>
}

/** Legacy figure (the per-skill switch in LessonFigure, removed in wave 4). */
export function NumberLineFig({ min, max, marks, shadeFrom, shadeTo }: { min: number; max: number; marks: { v: number; label: string; closed?: boolean; color?: string }[]; shadeFrom?: number; shadeTo?: number }) {
  const narrow = useNarrow(), W = narrow ? 300 : 400, ACC = 'var(--accent)'
  const x = (v: number) => 26 + ((v - min) / (max - min)) * (W - 52)
  const step = labelStep(min, max, narrow)
  return <svg viewBox={`0 0 ${W} 96`} className="figsvg ia-svg ia-nl" role="img">
    {shadeFrom !== undefined && shadeTo !== undefined && <rect x={x(shadeFrom)} y="44" width={x(shadeTo) - x(shadeFrom)} height="12" fill={ACC} opacity="0.35" />}
    <line x1="8" y1="50" x2={W - 8} y2="50" stroke="var(--ink)" strokeWidth="2.5" /><path d={`M${W - 8} 50 l-10 -5 v10 z M8 50 l10 -5 v10 z`} fill="var(--ink)" />
    {Array.from({ length: max - min + 1 }, (_, i) => min + i).map(v => <g key={v}><line x1={x(v)} y1="44" x2={x(v)} y2="56" stroke="var(--ink)" strokeWidth={v === 0 ? 2.5 : 1.5} />{v % step === 0 && <text x={x(v)} y="80" textAnchor="middle" fontSize="15" fill="var(--ink)">{fmt(v)}</text>}</g>)}
    {marks.map((m, i) => <g key={i}><circle cx={x(m.v)} cy="50" r="8" fill={m.closed === false ? 'var(--card)' : (m.color || ACC)} stroke={m.color || ACC} strokeWidth="3" /><Label x={x(m.v)} y={30} anchor="middle" color={m.color || ACC}>{m.label}</Label></g>)}
  </svg>
}
