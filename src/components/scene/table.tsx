import { useId } from 'react'
import type { Lang, Scene, Txt } from '../../types'
import Maths from '../ops/Maths'
import { toneVar, txt } from './logic'

/* Table, flow and mapping scenes. Wave 1 draws their main fields; the Number Line + Machine agent extends them. */

/** A picture label in HTML: maths for a plain string, words for {en, es}. */
export function TxtNode({ t, lang }: { t: Txt | undefined; lang: Lang }) {
  return t === undefined ? null : typeof t === 'string' ? <Maths text={t} /> : <>{t[lang]}</>
}

/** A sequence of steps, top to bottom, with the current one lit (dashed outline, soft fill and a marker). */
export function FlowScene({ scene, lang, alt }: { scene: Extract<Scene, { kind: 'flow' }>; lang: Lang; alt: string }) {
  const nodes = Array.isArray(scene.nodes) ? scene.nodes : []
  return <ol className="scn-flow" aria-label={alt}>
    {nodes.map((n, i) => <li key={i} className={`scn-node${i === scene.focus ? ' on' : ''}`} aria-current={i === scene.focus ? 'step' : undefined}
      style={n.tone ? { borderLeftColor: toneVar(n.tone, 'ink') } : undefined}>
      <span className="scn-node-label"><TxtNode t={n.label} lang={lang} /></span>
      {n.value !== undefined && <span className="scn-node-value"><TxtNode t={n.value} lang={lang} /></span>}
    </li>)}
  </ol>
}

export function TableScene({ scene, lang, alt }: { scene: Extract<Scene, { kind: 'table' }>; lang: Lang; alt: string }) {
  const on = (r: number | null, c: number) => (r !== null && r === scene.focus?.row) || c === scene.focus?.col ? 'on' : undefined
  return <div className="scn-tablewrap">
    <table className="scn-table" aria-label={alt}>
      <thead><tr>{(scene.head ?? []).map((h, c) => <th key={c} scope="col" className={on(null, c)}><TxtNode t={h} lang={lang} /></th>)}</tr></thead>
      <tbody>{(scene.rows ?? []).map((row, r) => <tr key={r}>{row.map((cell, c) => <td key={c} className={on(r, c)}><TxtNode t={cell} lang={lang} /></td>)}</tr>)}</tbody>
    </table>
    {(scene.diffs ?? []).map((d, i) => <p key={i} className="scn-diffs"><strong><TxtNode t={d.label} lang={lang} /></strong>{d.values.map((v, j) => <span key={j}><TxtNode t={v} lang={lang} /></span>)}</p>)}
  </div>
}

/** Inputs on the left, outputs on the right, an arrow for each pair; flagged inputs (two outputs) are drawn in red. */
export function MappingScene({ scene, lang, alt }: { scene: Extract<Scene, { kind: 'mapping' }>; lang: Lang; alt: string }) {
  const mk = 'm' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const ins = scene.inputs ?? [], outs = scene.outputs ?? []
  const n = Math.max(ins.length, outs.length, 1), H = 40 + n * 44
  const y = (i: number, len: number) => 20 + (H - 40) / 2 - ((len - 1) * 44) / 2 + i * 44 + 22
  const col = (items: Txt[], x: number) => <g>
    <ellipse cx={x} cy={H / 2} rx="62" ry={H / 2 - 8} className="scn-oval" />
    {items.map((t, i) => <text key={i} x={x} y={y(i, items.length) + 6} textAnchor="middle" className="scn-label">{txt(t, lang)}</text>)}
  </g>
  return <svg viewBox={`0 0 400 ${H}`} className="figsvg scn-svg" role="img" aria-label={alt}>
    <defs><marker id={mk} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke" /></marker></defs>
    {col(ins, 80)}{col(outs, 320)}
    {(scene.arrows ?? []).filter(([a, b]) => a < ins.length && b < outs.length).map(([a, b], i) =>
      <line key={i} x1={120} y1={y(a, ins.length)} x2={278} y2={y(b, outs.length)} markerEnd={`url(#${mk})`}
        className="scn-maparrow" stroke={scene.flag?.includes(a) ? 'var(--bad)' : 'var(--ink)'} strokeDasharray={scene.flag?.includes(a) ? '6 4' : undefined} />)}
  </svg>
}

/** Legacy figure (the per-skill switch in LessonFigure, removed in wave 4): numbered steps, each title above its bubble. */
export function FlowFig({ steps }: { steps: { title: string; body: string }[] }) {
  const ROW = 84, AMB = 'var(--accent2)', ACC = 'var(--accent)'
  return <svg viewBox={`0 0 400 ${steps.length * ROW}`} className="figsvg ia-svg" role="img">
    {steps.map((s, i) => <g key={i}>
      <text x="200" y={18 + i * ROW} textAnchor="middle" fontSize="16" fontWeight="700" fill={AMB}>{`${i + 1}. ${s.title}`}</text>
      <rect x="6" y={28 + i * ROW} width="388" height="42" rx="7" fill={i === steps.length - 1 ? 'var(--accent-soft)' : 'var(--paper)'} stroke={ACC} strokeWidth="1.8" />
      <text x="200" y={55 + i * ROW} textAnchor="middle" fontSize="16" fontWeight={i === steps.length - 1 ? 700 : 500} fill="var(--ink)">{s.body}</text>
      {i < steps.length - 1 && <path d={`M200 ${71 + i * ROW} v10 m0 0 l-5 -6 m5 6 l5 -6`} stroke={AMB} strokeWidth="2.5" fill="none" />}
    </g>)}
  </svg>
}
