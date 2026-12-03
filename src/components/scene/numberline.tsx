import { useId, useRef, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react'
import type { Lang, Scene, Tone } from '../../types'
import { useNarrow } from '../interactive/util'
import { fmt, keyStep, labelStep } from '../../interactiveLogic'
import { Label } from './plane'
import { num, toneVar, txt } from './logic'

/* Number line scene: points, shading, hops (labelled arcs for + and −), spans (measured brackets), and the mirror for
   multiplying or dividing by a negative. `NumberLineDraw` is the drawing; the Number Line game passes it handles. */

export interface NLPoint { v: number; label?: string; open?: boolean; tone?: Tone; ring?: boolean }
export interface NLHop { from: number; to: number; label?: string; dashed?: boolean }
export interface NLHandle { v: number; name: string; tone?: Tone; onMove: (v: number) => void; onCommit?: (v: number) => void }
interface Draw {
  min: number; max: number; step?: number; alt: string
  points?: NLPoint[]; shade?: { from?: number; to?: number; tone?: Tone }[]; hops?: NLHop[]; spans?: { from: number; to: number; label: string }[]
  /** The picture before this one was old = k·new + d: everything animates from there (k = −1 is the mirror about 0). */
  from?: { k?: number; d?: number }
  /** Changes with every move, so the motion plays again. */
  moveKey?: string
  /** Draggable, keyboard-operable points (role slider). A tap on the line moves the nearest one. */
  handles?: NLHandle[]
}

const Y = 76

export function NumberLineDraw({ min, max, step: s, alt, points = [], shade = [], hops = [], spans = [], from, moveKey, handles }: Draw) {
  const narrow = useNarrow(), W = narrow ? 320 : 400
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const svg = useRef<SVGSVGElement>(null)
  const grab = useRef(-1) // the handle being dragged, by index, so it always calls this render's callbacks
  const last = useRef(0) // where the drag is now (state may not have re-rendered before the release)
  const step = s && s > 0 ? s : 1
  if (!(max > min)) return null
  const u = (W - 52) / (max - min)
  const x = (v: number) => 26 + (Math.max(min - 1, Math.min(max + 1, v)) - min) * u
  const n = Math.round((max - min) / step)
  const every = labelStep(0, n, narrow)
  const x0 = x(0)
  const live = !!handles?.length
  // A point's or handle's own value label (under the line) hides the tick labels it would cover.
  const crowded = (v: number) => points.some(p => p.label === undefined && Math.abs(x(p.v) - x(v)) < 22) // a handle on or beside a valued point leaves the label to the point
  // A labelled point where a hop starts or lands puts its label under the line: above it, the arc's arrowhead lands.
  const under = (p: NLPoint) => p.label !== undefined && hops.some(h => h.from === p.v || h.to === p.v)
  const valued = [...points.filter(p => p.label === undefined || under(p)), ...(handles ?? []).filter(h => !crowded(h.v))].map(p => x(p.v))

  // The tap or drag position as the nearest whole step on the line.
  const valueAt = (e: PointerEvent) => {
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.current!.getScreenCTM()!.inverse())
    return Math.max(min, Math.min(max, min + Math.round((p.x - 26) / u / step) * step))
  }
  const down = (e: PointerEvent<SVGElement>, i?: number) => {
    if (!handles?.length) return
    const v = valueAt(e)
    grab.current = i ?? handles.reduce((best, h, j) => (Math.abs(h.v - v) < Math.abs(handles[best].v - v) ? j : best), 0)
    e.currentTarget.setPointerCapture(e.pointerId)
    last.current = v
    handles[grab.current].onMove(v)
  }
  const drag = {
    onPointerMove: (e: PointerEvent<SVGElement>) => {
      if (!handles?.[grab.current] || !e.currentTarget.hasPointerCapture(e.pointerId)) return
      last.current = valueAt(e)
      handles[grab.current].onMove(last.current)
    },
    onPointerUp: () => { handles?.[grab.current]?.onCommit?.(last.current); grab.current = -1 },
  }
  const keys = (h: NLHandle) => (e: KeyboardEvent) => {
    if ((e.key === 'Enter' || e.key === ' ') && h.onCommit) { e.preventDefault(); h.onCommit(h.v); return }
    const v = keyStep(e.key, h.v, min, max)
    if (v !== null) { e.preventDefault(); h.onMove(v) }
  }

  const k = from?.k ?? 1, d = from?.d ?? 0
  const moving = (k !== 1 || d !== 0) && { '--lm-from': `translateX(${d * u}px) scaleX(${k})`, transformOrigin: `${x0}px ${Y}px` } as CSSProperties
  const mirror = k < 0 && min < 0 && max > 0

  return <svg ref={svg} viewBox={`0 0 ${W} 142`} className={`figsvg scn-svg scn-nl${live ? ' lm-live' : ''}`} role={live ? 'group' : 'img'} aria-label={alt}>
    <defs>
      <marker id={`a${id}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--accent2)" /></marker>
      <clipPath id={`c${id}`}><rect x="0" y="-40" width={W} height="220" /></clipPath>
    </defs>
    {mirror && <g className="lm-mirror" aria-hidden="true">
      <line x1={x0} y1={Y - 52} x2={x0} y2={Y + 14} />
      <path d={`M${x0 - 22} ${Y - 46} h44 M${x0 - 22} ${Y - 46} l6 -4 M${x0 - 22} ${Y - 46} l6 4 M${x0 + 22} ${Y - 46} l-6 -4 M${x0 + 22} ${Y - 46} l-6 4`} />
    </g>}
    <line x1="8" y1={Y} x2={W - 8} y2={Y} className="scn-nlaxis" />
    <path d={`M${W - 8} ${Y} l-10 -5 v10 z M8 ${Y} l10 -5 v10 z`} fill="var(--ink)" />
    {Array.from({ length: n + 1 }, (_, i) => min + i * step).map((v, i) => <g key={i}>
      <line x1={x(v)} y1={Y - 6} x2={x(v)} y2={Y + 6} stroke="var(--ink)" strokeWidth={v === 0 ? 2.5 : 1.5} />
      {i % every === 0 && !valued.some(a => Math.abs(a - x(v)) < 20) && <text x={x(v)} y={Y + 24} textAnchor="middle" className="scn-tick">{fmt(Math.round(v * 100) / 100)}</text>}
    </g>)}
    {live && <rect className="ia-hit lm-hit" fill="transparent" x="8" y={Y - 40} width={W - 16} height="78" onPointerDown={e => down(e)} {...drag} />}
    <g clipPath={`url(#c${id})`} className="lm-content">
      <g key={moveKey} className={moving ? 'lm-move' : undefined} style={moving || undefined}>
        {shade.map((r, i) => {
          const a = r.from === undefined ? 8 : x(r.from), b = r.to === undefined ? W - 8 : x(r.to)
          return <g key={i} fill={toneVar(r.tone, 'accent')} className="lm-shade">
            <rect x={a} y={Y - 7} width={Math.max(0, b - a)} height="14" opacity="0.35" />
            {r.from === undefined && <path d={`M${a - 2} ${Y} l14 -10 v20 z`} />}
            {r.to === undefined && <path d={`M${b + 2} ${Y} l-14 -10 v20 z`} />}
          </g>
        })}
        {points.map((p, i) => <g key={i} className="scn-pop">
          <circle cx={x(p.v)} cy={Y} r="8" fill={p.open || p.ring ? 'var(--card)' : toneVar(p.tone, 'accent')} stroke={toneVar(p.tone, 'accent')} strokeWidth="3" strokeDasharray={p.ring ? '4 3' : undefined} />
          {p.label !== undefined
            ? <Label x={x(p.v)} y={under(p) ? Y + 26 : Y - 18} anchor="middle" color={toneVar(p.tone, 'accent')}>{p.label}</Label>
            : <text x={x(p.v)} y={Y + 24} textAnchor="middle" className="lm-val" fill={toneVar(p.tone, 'accent')}>{num(p.v)}</text>}
        </g>)}
      </g>
      {hops.map((h, i) => {
        const a = x(h.from), b = x(h.to), top = Y - 34 - Math.min(22, Math.abs(b - a) / 3)
        return <g key={i} className={h.dashed ? 'lm-aim' : 'scn-pop'}>
          <path d={`M${a} ${Y - 9} Q${(a + b) / 2} ${top - 10} ${b} ${Y - 10}`} fill="none" stroke="var(--accent2)" strokeWidth="2.5"
            strokeDasharray={h.dashed ? '6 4' : undefined} markerEnd={`url(#a${id})`} className={h.dashed ? undefined : 'scn-draw'} pathLength={1} />
          {h.label !== undefined && <Label x={(a + b) / 2} y={top - 2} anchor="middle" color="var(--accent2)">{h.label}</Label>}
        </g>
      })}
    </g>
    {spans.map((r, i) => {
      const a = x(r.from), b = x(r.to)
      return <g key={i} className="scn-pop lm-span">
        <path d={`M${a} ${Y + 32} v8 H${b} v-8`} />
        <text x={(a + b) / 2} y={Y + 58} textAnchor="middle" className="scn-label">{r.label}</text>
      </g>
    })}
    {handles?.map((h, i) => <g key={i} className="ia-handle" role="slider" tabIndex={0} aria-label={h.name} aria-valuemin={min} aria-valuemax={max}
      aria-valuenow={h.v} aria-valuetext={num(h.v)} aria-orientation="horizontal" onKeyDown={keys(h)} onPointerDown={e => down(e, i)} {...drag}>
      <circle className="ia-ring" cx={x(h.v)} cy={Y} r="17" />
      <circle cx={x(h.v)} cy={Y} r="22" fill="transparent" />
      <circle cx={x(h.v)} cy={Y} r="11" fill="none" stroke={toneVar(h.tone, 'ink')} strokeWidth="3" strokeDasharray="4 3" />
      {!crowded(h.v) && <text x={x(h.v)} y={Y + 24} textAnchor="middle" className="lm-val" fill={toneVar(h.tone, 'ink')}>{num(h.v)}</text>}
    </g>)}
  </svg>
}

export function NumberLineScene({ scene, lang, alt }: { scene: Extract<Scene, { kind: 'numberline' }>; lang: Lang; alt: string }) {
  const key = JSON.stringify([scene.points, scene.shade, scene.hops])
  return <NumberLineDraw min={scene.min} max={scene.max} step={scene.step} alt={alt + (scene.mirror ? (lang === 'es' ? ' La recta se refleja respecto al 0.' : ' The line is mirrored about 0.') : '')}
    points={(scene.points ?? []).map(p => ({ ...p, label: p.label === undefined ? undefined : txt(p.label, lang) }))}
    shade={scene.shade} hops={(scene.hops ?? []).map(h => ({ ...h, label: h.label === undefined ? undefined : txt(h.label, lang) }))}
    spans={(scene.spans ?? []).map(r => ({ ...r, label: txt(r.label, lang) }))} from={scene.mirror ? { k: -1 } : undefined} moveKey={key} />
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
