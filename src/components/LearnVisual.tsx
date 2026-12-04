import { useEffect, useState } from 'react'
import type { LadderStep, Lang, LearnGraphic } from '../types'
import MathText from './MathText'
import Icon from './Icon'
import SceneView from './scene/SceneView'

const ACC = 'var(--accent)', AMB = 'var(--accent2)', GOOD = 'var(--good)', BAD = 'var(--bad)', INK = 'var(--ink)', MUT = 'var(--muted)'

/** Loops `0 .. phases-1`, holds 2 beats on the completed graphic, then restarts. Pause shows the full graphic; Play restarts at step 0. */
function useLoop(phases: number, ms = 1100): [number, boolean, () => void] {
  const [tick, setTick] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
  const cycle = Math.max(1, phases) + 2
  useEffect(() => {
    if (paused || reduced || phases <= 1) return
    const id = setInterval(() => setTick(t => (t + 1) % cycle), ms)
    return () => clearInterval(id)
  }, [paused, reduced, phases, cycle, ms])
  const toggle = () => { if (paused) setTick(0); setPaused(p => !p) }
  const phase = (paused || reduced || phases <= 1) ? phases - 1 : Math.min(tick, phases - 1)
  return [phase, paused, toggle]
}

function ladderPhases(steps: LadderStep[], hasCheck = false): number {
  let p = 0
  for (const s of steps) {
    p += 1
    if (s.op || s.ops) p += 1
  }
  return p + (hasCheck ? 1 : 0)
}

function graphicPhases(g: LearnGraphic): number {
  switch (g.kind) {
    case 'ladder': return ladderPhases(g.steps, !!g.check)
    case 'compare': return Math.max(...g.cols.map(c => ladderPhases(c.steps)))
    case 'arcs': return 4
    case 'numline': return g.variant === 'distance' || g.variant === 'flip' ? 4 : 3
    case 'scene': return Math.max(1, g.frames.length)
    case 'diagram':
      return ({ translate: 3, 'sub-order': 4, quadrants: 5, slopes: 4, 'slope-int': 3, 'table-rate': 4, 'sys-cases': 3, breakeven: 4, 'exp-expand': 4, area: 5, vlt: 4, 'sci-move': 4, 'exp-anatomy': 4, 'parabola-parts': 5, 'vertex-shift': 4, discriminant: 4 })[g.variant]
  }
}

const st = (phase: number, at: number) => phase < at ? 'wait' : phase === at ? 'now' : 'done'

function ladderRows(steps: LadderStep[]) {
  let cursor = 0
  const rows = steps.map(s => {
    const hasOp = !!(s.op || s.ops)
    const rowAt = cursor++
    const opAt = hasOp ? cursor++ : -1
    return { s, hasOp, rowAt, opAt }
  })
  return { rows, checkAt: cursor }
}

function Ladder({ steps, check, lang, phase }: { steps: LadderStep[]; check?: { en: string; es: string }; lang: Lang; phase: number }) {
  const cols = Math.max(...steps.map(s => s.parts.length))
  const { rows, checkAt } = ladderRows(steps)

  return <div className={`ladder ladder-${cols}`}>
    {rows.map(({ s, hasOp, rowAt, opAt }, i) => {
      const rels = Array.isArray(s.rel) ? s.rel : [s.rel ?? '=']
      const chips = s.ops ?? (s.op ? s.parts.map(() => s.op!) : null)
      const ruleOn = phase >= (hasOp ? opAt : rowAt)
      return <div key={i} className="lad-block">
        <div className={`lad-row lad-${st(phase, rowAt)}`}>
          {s.parts.length === 1 && <span className="lad-expr"><MathText text={s.parts[0]} /></span>}
          {s.parts.length === 2 && <>
            <span className="lad-lhs">{s.stackOp && <span className="lad-stackop" aria-hidden="true">{s.stackOp}</span>}<MathText text={s.parts[0]} /></span>
            <span className="lad-rel">{rels[0]}</span>
            <span className="lad-rhs"><MathText text={s.parts[1]} /></span>
          </>}
          {s.parts.length === 3 && <>
            <span className="lad-c1"><MathText text={s.parts[0]} /></span>
            <span className="lad-rel">{rels[0]}</span>
            <span className="lad-c2"><MathText text={s.parts[1]} /></span>
            <span className="lad-rel">{rels[1] ?? rels[0]}</span>
            <span className="lad-c3"><MathText text={s.parts[2]} /></span>
          </>}
          {s.badge && <span className={`lad-badge ${s.badge.tone}`}>
            {s.badge.tone === 'good' && <Icon name="check" size={14} />}
            {s.badge.tone === 'bad' && <Icon name="x" size={14} />}
            <span>{s.badge.text[lang]}</span>
          </span>}
          {!hasOp && s.note && <span className="lad-note">{s.note[lang]}</span>}
        </div>
        {hasOp && chips && <div className={`lad-oprow lad-${st(phase, opAt)}`}>
          {s.parts.length === 1 && <span className="lad-expr"><span className="opchip">↓ {chips[0]}</span></span>}
          {s.parts.length === 2 && <>
            <span className="lad-lhs">{chips[0] && <span className="opchip">{chips[0]}</span>}</span>
            <span className="lad-rel" aria-hidden="true" />
            <span className="lad-rhs">{chips[1] && <span className="opchip">{chips[1]}</span>}</span>
          </>}
          {s.parts.length === 3 && <>
            <span className="lad-c1">{chips[0] && <span className="opchip">{chips[0]}</span>}</span>
            <span className="lad-rel" aria-hidden="true" />
            <span className="lad-c2">{chips[1] && <span className="opchip">{chips[1]}</span>}</span>
            <span className="lad-rel" aria-hidden="true" />
            <span className="lad-c3">{chips[2] && <span className="opchip">{chips[2]}</span>}</span>
          </>}
          {s.note && <span className="lad-note">{s.note[lang]}</span>}
        </div>}
        {(hasOp || s.rule) && i < steps.length - 1 && <hr className={`lad-rule ${ruleOn ? 'on' : ''}`} />}
      </div>
    })}
    {check && <p className={`lad-check lad-${st(phase, checkAt)}`}><Icon name="check" size={15} /> <MathText text={check[lang]} /></p>}
  </div>
}

function Arcs({ factor, terms, products, result, rest, caption, reverse, lang, phase }: Extract<LearnGraphic, { kind: 'arcs' }> & { lang: Lang; phase: number }) {
  const es = lang === 'es'
  const fade = (at: number) => `svg-step ${phase >= at ? 'on' : ''}`
  const draw = (at: number) => `svg-draw ${phase >= at ? 'on' : ''}`
  if (reverse) {
    return <div className="lvis-svgwrap">
      <svg viewBox="0 0 460 128" className="lvis-svg" role="img" aria-label={es ? `Factorizar ${factor} de ${terms.join(' ')}` : `Factor ${factor} from ${terms.join(' ')}`}>
        <defs><marker id="arr-t" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1l6 3-6 3z" fill={ACC} /></marker></defs>
        <g className={fade(0)}>
          <rect x="115" y="10" width="96" height="34" rx="7" fill="var(--accent-soft)" stroke={ACC} strokeWidth="1.8" />
          <text x="163" y="33" textAnchor="middle" fontSize="18" fontWeight="700" fill={INK}>{terms[0]}</text>
          <text x="230" y="33" textAnchor="middle" fontSize="18" fontWeight="700" fill={INK}>+</text>
          <rect x="248" y="10" width="96" height="34" rx="7" fill="var(--accent2-soft)" stroke={AMB} strokeWidth="1.8" />
          <text x="296" y="33" textAnchor="middle" fontSize="18" fontWeight="700" fill={INK}>{terms[1]}</text>
        </g>
        <path d="M163 44 V72" pathLength={100} stroke={ACC} strokeWidth="2" markerEnd="url(#arr-t)" className={draw(1)} />
        <g className={fade(1)}>
          <rect x="122" y="50" width="82" height="20" rx="10" fill="var(--tutor-bg)" />
          <text x="163" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--tutor-ink)">÷ {factor} → {products[0]}</text>
        </g>
        <path d="M296 44 V72" pathLength={100} stroke={ACC} strokeWidth="2" markerEnd="url(#arr-t)" className={draw(2)} />
        <g className={fade(2)}>
          <rect x="255" y="50" width="82" height="20" rx="10" fill="var(--tutor-bg)" />
          <text x="296" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--tutor-ink)">÷ {factor} → {products[1]}</text>
        </g>
        <g className={fade(3)}>
          <rect x="92" y="82" width="276" height="38" rx="8" fill="var(--card)" stroke={ACC} strokeWidth="2" />
          <text x="230" y="107" textAnchor="middle" fontSize="19" fontWeight="700" fill={INK}>{result}</text>
        </g>
      </svg>
      {caption && <p className="lvis-cap"><MathText text={caption[lang]} /></p>}
    </div>
  }
  const hasRest = !!rest
  return <div className="lvis-svgwrap">
    <svg viewBox="0 0 460 132" className="lvis-svg" role="img" aria-label={es ? `Propiedad distributiva: ${factor}(${terms.join(' ')}) = ${result}` : `Distributive property: ${factor}(${terms.join(' ')}) = ${result}`}>
      <defs><marker id="arr-a" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1l6 3-6 3z" fill={AMB} /></marker></defs>
      {/* First arc & pill */}
      <path d="M108 42 Q156 6 200 40" pathLength={100} fill="none" stroke={AMB} strokeWidth="2.2" markerEnd="url(#arr-a)" className={draw(1)} />
      <g className={fade(1)}>
        <rect x="130" y="12" width="60" height="18" rx="9" fill="var(--accent2-soft)" />
        <text x="160" y="25" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={AMB}>{products[0]}</text>
      </g>
      {/* Second arc & pill */}
      <path d="M108 42 Q204 -4 294 40" pathLength={100} fill="none" stroke={AMB} strokeWidth="2.2" markerEnd="url(#arr-a)" className={draw(2)} />
      <g className={fade(2)}>
        <rect x="218" y="4" width="68" height="18" rx="9" fill="var(--accent2-soft)" />
        <text x="252" y="17" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={AMB}>{products[1]}</text>
      </g>
      {/* Base expression boxes */}
      <g className={fade(0)}>
        <rect x="76" y="44" width="64" height="32" rx="7" fill="var(--accent2-soft)" stroke={AMB} strokeWidth="2" />
        <text x="108" y="66" textAnchor="middle" fontSize="18" fontWeight="700" fill={AMB}>{factor}</text>
        <text x="152" y="66" textAnchor="middle" fontSize="22" fontWeight="600" fill={MUT}>(</text>
        <rect x="166" y="44" width="68" height="32" rx="7" fill="var(--accent-soft)" stroke={ACC} strokeWidth={phase === 1 ? 2.8 : 1.8} />
        <text x="200" y="66" textAnchor="middle" fontSize="17" fontWeight="700" fill={INK}>{terms[0]}</text>
        <rect x="256" y="44" width="76" height="32" rx="7" fill="var(--accent-soft)" stroke={ACC} strokeWidth={phase === 2 ? 2.8 : 1.8} />
        <text x="294" y="66" textAnchor="middle" fontSize="17" fontWeight="700" fill={INK}>{terms[1]}</text>
        <text x="344" y="66" textAnchor="middle" fontSize="22" fontWeight="600" fill={MUT}>)</text>
        {hasRest && <text x="360" y="66" textAnchor="start" fontSize="17" fontWeight="700" fill={INK}>{rest}</text>}
      </g>
      {/* Result row */}
      <g className={fade(3)}>
        <path d="M230 80 v12 m0 0 l-5 -5 m5 5 l5 -5" stroke={ACC} strokeWidth="2.2" fill="none" />
        <rect x="76" y="94" width="308" height="32" rx="7" fill="var(--card)" stroke={ACC} strokeWidth="2" />
        <text x="230" y="116" textAnchor="middle" fontSize="18" fontWeight="700" fill={INK}>{result}</text>
      </g>
    </svg>
    {caption && <p className="lvis-cap"><MathText text={caption[lang]} /></p>}
  </div>
}

function NumLine({ variant, lang, phase }: { variant: 'distance' | 'ineq' | 'flip' | 'compound'; lang: Lang; phase: number }) {
  const es = lang === 'es'
  const fade = (at: number) => `svg-step ${phase >= at ? 'on' : ''}`
  const draw = (at: number) => `svg-draw ${phase >= at ? 'on' : ''}`

  if (variant === 'distance') {
    const x = (v: number) => 40 + ((v + 5) / 10) * 380
    return <svg viewBox="0 0 460 124" className="lvis-svg" role="img" aria-label={es ? 'Distancia de −2 a 3 cruzando el 0: 2 pasos + 3 pasos = 5' : 'Distance from −2 to 3 across 0: 2 steps + 3 steps = 5'}>
      <line x1="20" y1="78" x2="440" y2="78" stroke={INK} strokeWidth="2.2" />
      <path d="M440 78 l-9 -5 v10 z M20 78 l9 -5 v10 z" fill={INK} />
      {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map(v => <g key={v}>
        <line x1={x(v)} y1={v === 0 ? 68 : 72} x2={x(v)} y2={v === 0 ? 88 : 84} stroke={INK} strokeWidth={v === 0 ? 2.5 : 1.5} />
        <text x={x(v)} y="106" textAnchor="middle" fontSize="13.5" fontWeight={v === 0 || v === -2 || v === 3 ? 700 : 400} fill={v === -2 ? ACC : v === 3 ? AMB : INK}>{v < 0 ? `−${-v}` : v}</text>
      </g>)}
      <path d={`M${x(-2)} 72 Q${(x(-2) + x(0)) / 2} 34 ${x(0) - 2} 72`} pathLength={100} fill="none" stroke={ACC} strokeWidth="2.5" className={draw(1)} />
      <text x={(x(-2) + x(0)) / 2} y="44" textAnchor="middle" fontSize="13" fontWeight="700" fill={ACC} className={fade(1)}>{es ? '2 pasos' : '2 steps'}</text>
      <path d={`M${x(0) + 2} 72 Q${(x(0) + x(3)) / 2} 30 ${x(3)} 72`} pathLength={100} fill="none" stroke={AMB} strokeWidth="2.5" className={draw(2)} />
      <text x={(x(0) + x(3)) / 2} y="42" textAnchor="middle" fontSize="13" fontWeight="700" fill={AMB} className={fade(2)}>{es ? '3 pasos' : '3 steps'}</text>
      <circle cx={x(-2)} cy="78" r="6" fill={ACC} />
      <circle cx={x(3)} cy="78" r="6" fill={AMB} />
      <g className={fade(3)}>
        <rect x="148" y="4" width="164" height="24" rx="12" fill="var(--accent-soft)" />
        <text x="230" y="20" textAnchor="middle" fontSize="13" fontWeight="700" fill={ACC}>{es ? 'Total: 2 + 3 = 5 pasos' : 'Total: 2 + 3 = 5 steps'}</text>
      </g>
    </svg>
  }
  if (variant === 'ineq') {
    const x = (v: number) => 44 + ((v + 3) / 9) * 372
    return <svg viewBox="0 0 460 144" className="lvis-svg" role="img" aria-label={es ? 'Comparación de círculo abierto x > 3 y círculo cerrado x ≥ −1' : 'Comparison of open circle x > 3 and closed circle x ≥ −1'}>
      <text x="20" y="20" fontSize="13.5" fontWeight="700" fill={AMB}>{es ? 'Abierto (excluido): x > 3' : 'Open (excluded): x > 3'}</text>
      <rect x={x(3)} y="34" width={phase >= 1 ? 428 - x(3) : 0} height="10" fill={AMB} opacity="0.34" className="svg-wipe" />
      <line x1="22" y1="39" x2="438" y2="39" stroke={INK} strokeWidth="2" />
      {[-3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map(v => <g key={'a' + v}>
        <line x1={x(v)} y1="34" x2={x(v)} y2="44" stroke={INK} strokeWidth={v === 0 ? 2.2 : 1.2} />
        <text x={x(v)} y="60" textAnchor="middle" fontSize="12" fill={MUT}>{v < 0 ? `−${-v}` : v}</text>
      </g>)}
      <circle cx={x(3)} cy="39" r="7" fill="var(--card)" stroke={AMB} strokeWidth="3" />
      <text x={x(5)} y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill={GOOD} className={fade(2)}>5 ✓</text>

      <text x="20" y="92" fontSize="13.5" fontWeight="700" fill={ACC}>{es ? 'Cerrado (incluido): x ≥ −1' : 'Closed (included): x ≥ −1'}</text>
      <rect x={x(-1)} y="106" width={phase >= 1 ? 428 - x(-1) : 0} height="10" fill={ACC} opacity="0.34" className="svg-wipe" />
      <line x1="22" y1="111" x2="438" y2="111" stroke={INK} strokeWidth="2" />
      {[-3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map(v => <g key={'b' + v}>
        <line x1={x(v)} y1="106" x2={x(v)} y2="116" stroke={INK} strokeWidth={v === 0 ? 2.2 : 1.2} />
        <text x={x(v)} y="132" textAnchor="middle" fontSize="12" fill={MUT}>{v < 0 ? `−${-v}` : v}</text>
      </g>)}
      <circle cx={x(-1)} cy="111" r="7" fill={ACC} stroke={ACC} strokeWidth="3" />
      <text x={x(0)} y="96" textAnchor="middle" fontSize="12" fontWeight="700" fill={GOOD} className={fade(2)}>0 ✓</text>
    </svg>
  }
  if (variant === 'flip') {
    const x = (v: number) => 40 + ((v + 5) / 10) * 380
    return <svg viewBox="0 0 460 166" className="lvis-svg" role="img" aria-label={es ? 'Multiplicar por −1 refleja la recta: 2 < 4 se invierte a −2 > −4' : 'Multiplying by −1 mirrors the line: 2 < 4 flips to −2 > −4'}>
      <text x="230" y="18" textAnchor="middle" fontSize="14" fontWeight="700" fill={INK}>2 &lt; 4 <tspan fill={MUT} fontWeight="500">{es ? '(2 está a la izquierda de 4)' : '(2 sits left of 4)'}</tspan></text>
      <line x1="22" y1="42" x2="438" y2="42" stroke={INK} strokeWidth="2" />
      {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map(v => <g key={'t' + v}>
        <line x1={x(v)} y1="37" x2={x(v)} y2="47" stroke={INK} strokeWidth={v === 0 ? 2.4 : 1.2} />
        {v % 2 === 0 && <text x={x(v)} y="62" textAnchor="middle" fontSize="12" fill={MUT}>{v < 0 ? `−${-v}` : v}</text>}
      </g>)}
      <circle cx={x(2)} cy="42" r="7" fill={ACC} />
      <circle cx={x(4)} cy="42" r="7" fill={AMB} />
      {/* Crossing reflection beams */}
      <path d={`M${x(2)} 50 L${x(-2)} 114`} pathLength={100} stroke={ACC} strokeWidth="2.2" className={draw(1)} />
      <path d={`M${x(4)} 50 L${x(-4)} 114`} pathLength={100} stroke={AMB} strokeWidth="2.2" className={draw(1)} />
      <g className={fade(1)}>
        <rect x="132" y="72" width="196" height="24" rx="12" fill="var(--tutor-bg)" />
        <text x="230" y="88" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--tutor-ink)">{es ? '×(−1) ⇄ espejo respecto al 0' : '×(−1) ⇄ mirror across 0'}</text>
      </g>
      <line x1="22" y1="122" x2="438" y2="122" stroke={INK} strokeWidth="2" />
      {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map(v => <g key={'b' + v}>
        <line x1={x(v)} y1="117" x2={x(v)} y2="127" stroke={INK} strokeWidth={v === 0 ? 2.4 : 1.2} />
        {v % 2 === 0 && <text x={x(v)} y="142" textAnchor="middle" fontSize="12" fill={MUT}>{v < 0 ? `−${-v}` : v}</text>}
      </g>)}
      <circle cx={x(-2)} cy="122" r="7" fill={ACC} className={fade(2)} />
      <circle cx={x(-4)} cy="122" r="7" fill={AMB} className={fade(2)} />
      <text x="230" y="160" textAnchor="middle" fontSize="14" fontWeight="700" fill={BAD} className={fade(3)}>−2 &gt; −4 <tspan fill={MUT} fontWeight="500">{es ? '(¡ahora −2 está a la derecha!)' : '(now −2 sits to the right!)'}</tspan></text>
    </svg>
  }
  const x = (v: number) => 36 + ((v + 4) / 11) * 388
  return <svg viewBox="0 0 460 110" className="lvis-svg" role="img" aria-label={es ? 'Intervalo compuesto −2 < x ≤ 5: abierto en −2, cerrado en 5' : 'Compound interval −2 < x ≤ 5: open at −2, closed at 5'}>
    <rect x={x(-2)} y="54" width={phase >= 1 ? x(5) - x(-2) : 0} height="12" fill={ACC} opacity="0.35" className="svg-wipe" />
    <line x1="18" y1="60" x2="442" y2="60" stroke={INK} strokeWidth="2.2" />
    {[-4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7].map(v => <g key={v}>
      <line x1={x(v)} y1="54" x2={x(v)} y2="66" stroke={INK} strokeWidth={v === 0 ? 2.4 : 1.3} />
      <text x={x(v)} y="86" textAnchor="middle" fontSize="12.5" fill={v === -2 || v === 5 ? INK : MUT} fontWeight={v === -2 || v === 5 ? 700 : 400}>{v < 0 ? `−${-v}` : v}</text>
    </g>)}
    <circle cx={x(-2)} cy="60" r="7" fill="var(--card)" stroke={AMB} strokeWidth="3" />
    <circle cx={x(5)} cy="60" r="7" fill={ACC} stroke={ACC} strokeWidth="3" />
    <text x={x(-2)} y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill={AMB}>{es ? 'abierto' : 'open'}</text>
    <text x={x(5)} y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill={ACC}>{es ? 'cerrado' : 'closed'}</text>
    <g className={fade(2)}>
      <text x={(x(-2) + x(5)) / 2} y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={GOOD}>{es ? 'Ambos a la vez (ej. 0 ✓)' : 'Both bounds hold (e.g. 0 ✓)'}</text>
      <text x={x(-3.5)} y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill={BAD}>−4 ✗</text>
      <text x={x(6.5)} y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill={BAD}>6 ✗</text>
    </g>
  </svg>
}

function Diagram({ variant, lang, phase }: { variant: Extract<LearnGraphic, { kind: 'diagram' }>['variant']; lang: Lang; phase: number }) {
  const es = lang === 'es'
  const fade = (at: number) => `svg-step ${phase >= at ? 'on' : ''}`
  const draw = (at: number) => `svg-draw ${phase >= at ? 'on' : ''}`

  switch (variant) {
    case 'translate':
      return <svg viewBox="0 0 460 116" className="lvis-svg" role="img" aria-label={es ? 'Traducción de palabras a 4x = 86' : 'Translating everyday words to 4x = 86'}>
        {[
          { x: 14, w: 186, top: es ? '«Cuatro partes iguales»' : '"Four equal shares"', bot: '4x', fill: 'var(--accent-soft)', col: ACC },
          { x: 210, w: 100, top: es ? '«cubren»' : '"cover"', bot: '=', fill: 'var(--surface-2)', col: INK },
          { x: 320, w: 126, top: es ? '«cuenta de $86»' : '"$86 bill"', bot: '86', fill: 'var(--accent2-soft)', col: AMB },
        ].map((b, i) => <g key={i}>
          <rect x={b.x} y="10" width={b.w} height="34" rx="7" fill="var(--card)" stroke="var(--line)" strokeWidth="1.5" />
          <text x={b.x + b.w / 2} y="32" textAnchor="middle" fontSize="13.5" fontWeight="600" fill={INK}>{b.top}</text>
          <path d={`M${b.x + b.w / 2} 46 v16 m0 0 l-4 -5 m4 5 l4 -5`} pathLength={100} stroke={b.col} strokeWidth="2" fill="none" className={draw(i)} />
          <g className={fade(i)}>
            <rect x={b.x} y="68" width={b.w} height="38" rx="8" fill={b.fill} stroke={b.col} strokeWidth="2" />
            <text x={b.x + b.w / 2} y="93" textAnchor="middle" fontSize="20" fontWeight="700" fill={b.col}>{b.bot}</text>
          </g>
        </g>)}
      </svg>
    case 'sub-order':
      return <svg viewBox="0 0 460 118" className="lvis-svg" role="img" aria-label={es ? '«5 menos que un número» invierte el orden a x − 5, no 5 − x' : '"5 less than a number" reverses order to x − 5, not 5 − x'}>
        <rect x="26" y="10" width="90" height="32" rx="7" fill="var(--accent2-soft)" stroke={AMB} strokeWidth="1.8" />
        <text x="71" y="31" textAnchor="middle" fontSize="16" fontWeight="700" fill={AMB}>5</text>
        <text x="166" y="31" textAnchor="middle" fontSize="14" fontWeight="600" fill={MUT}>{es ? 'menos que' : 'less than'}</text>
        <rect x="216" y="10" width="128" height="32" rx="7" fill="var(--accent-soft)" stroke={ACC} strokeWidth="1.8" />
        <text x="280" y="31" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={ACC}>{es ? 'un número (x)' : 'a number (x)'}</text>
        <path d="M268 42 C240 62 120 56 100 74" pathLength={100} fill="none" stroke={ACC} strokeWidth="2.4" className={draw(1)} />
        <path d="M84 42 C110 62 216 58 232 74" pathLength={100} fill="none" stroke={AMB} strokeWidth="2.4" className={draw(2)} />
        <g className={fade(3)}>
          <rect x="64" y="76" width="204" height="34" rx="8" fill="var(--good-soft)" stroke={GOOD} strokeWidth="2" />
          <text x="166" y="99" textAnchor="middle" fontSize="17" fontWeight="700" fill={GOOD}>x − 5  ✓</text>
          <rect x="292" y="76" width="142" height="34" rx="8" fill="var(--bad-soft)" stroke={BAD} strokeWidth="1.8" />
          <text x="363" y="99" textAnchor="middle" fontSize="16" fontWeight="700" fill={BAD}>{es ? 'NO 5 − x ✗' : 'NOT 5 − x ✗'}</text>
        </g>
      </svg>
    case 'quadrants':
      return <svg viewBox="0 0 460 200" className="lvis-svg" role="img" aria-label={es ? 'Los cuatro cuadrantes y puntos sobre los ejes' : 'The four quadrants and points on the axes'}>
        <line x1="28" y1="102" x2="432" y2="102" stroke={INK} strokeWidth="2.2" />
        <line x1="230" y1="12" x2="230" y2="190" stroke={INK} strokeWidth="2.2" />
        <text x="438" y="106" fontSize="14" fontWeight="700" fill={INK}>x</text>
        <text x="238" y="20" fontSize="14" fontWeight="700" fill={INK}>y</text>
        <circle cx="230" cy="102" r="4.5" fill={INK} />
        <text x="220" y="118" textAnchor="end" fontSize="11.5" fill={MUT}>(0, 0)</text>
        <g className={fade(0)}>
          <rect x="312" y="12" width="118" height="44" rx="7" fill="var(--accent-soft)" />
          <text x="371" y="32" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={ACC}>I  (+, +)</text>
          <text x="371" y="48" textAnchor="middle" fontSize="11.5" fill={MUT}>{es ? 'der, arriba' : 'right, up'}</text>
        </g>
        <g className={fade(1)}>
          <rect x="30" y="12" width="118" height="44" rx="7" fill="var(--surface-2)" />
          <text x="89" y="32" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={INK}>II  (−, +)</text>
          <text x="89" y="48" textAnchor="middle" fontSize="11.5" fill={MUT}>{es ? 'izq, arriba' : 'left, up'}</text>
        </g>
        <g className={fade(2)}>
          <rect x="30" y="142" width="118" height="44" rx="7" fill="var(--surface-2)" />
          <text x="89" y="162" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={INK}>III  (−, −)</text>
          <text x="89" y="178" textAnchor="middle" fontSize="11.5" fill={MUT}>{es ? 'izq, abajo' : 'left, down'}</text>
        </g>
        <g className={fade(3)}>
          <rect x="312" y="142" width="118" height="44" rx="7" fill="var(--surface-2)" />
          <text x="371" y="162" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={INK}>IV  (+, −)</text>
          <text x="371" y="178" textAnchor="middle" fontSize="11.5" fill={MUT}>{es ? 'der, abajo' : 'right, down'}</text>
        </g>
        <g className={fade(4)}>
          <circle cx="338" cy="102" r="6" fill={AMB} />
          <text x="338" y="88" textAnchor="middle" fontSize="12" fontWeight="700" fill={AMB}>(4, 0) · y = 0</text>
          <circle cx="230" cy="72" r="6" fill={ACC} />
          <text x="218" y="76" textAnchor="end" fontSize="12" fontWeight="700" fill={ACC}>(0, 3) · x = 0</text>
        </g>
      </svg>
    case 'slopes':
      return <svg viewBox="0 0 460 128" className="lvis-svg" role="img" aria-label={es ? 'Cuatro tipos de pendiente: positiva, negativa, cero e indefinida' : 'Four slope types: positive, negative, zero, and undefined'}>
        {[
          { x: 10, t: es ? 'Positiva' : 'Positive', sub: 'm > 0', col: ACC, p: 'M24 72 L86 24' },
          { x: 122, t: es ? 'Negativa' : 'Negative', sub: 'm < 0', col: AMB, p: 'M24 24 L86 72' },
          { x: 234, t: es ? 'Cero' : 'Zero', sub: 'm = 0', col: GOOD, p: 'M20 48 L90 48' },
          { x: 346, t: es ? 'Indefinida' : 'Undefined', sub: es ? 'subida / 0' : 'rise / 0', col: BAD, p: 'M55 18 L55 78' },
        ].map((g, i) => <g key={i} transform={`translate(${g.x}, 6)`}>
          <rect width="104" height="114" rx="8" fill="var(--card)" stroke={phase === i ? g.col : 'var(--line)'} strokeWidth={phase === i ? 2 : 1.5} />
          <line x1="14" y1="48" x2="96" y2="48" stroke="var(--line)" strokeWidth="1.2" />
          <line x1="55" y1="14" x2="55" y2="82" stroke="var(--line)" strokeWidth="1.2" />
          <path d={g.p} pathLength={100} stroke={g.col} strokeWidth="3.5" strokeLinecap="round" className={draw(i)} />
          <text x="52" y="96" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={INK} className={fade(i)}>{g.t}</text>
          <text x="52" y="110" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={g.col} className={fade(i)}>{g.sub}</text>
        </g>)}
      </svg>
    case 'slope-int':
      return <svg viewBox="0 0 460 124" className="lvis-svg" role="img" aria-label={es ? 'Anatomía de y = 3x − 4: pendiente 3, intercepto en y es −4' : 'Anatomy of y = 3x − 4: slope 3, y-intercept −4'}>
        <text x="150" y="54" fontSize="28" fontWeight="700" fill={INK}>y  = </text>
        <rect x="212" y="24" width="38" height="38" rx="8" fill="var(--accent-soft)" stroke={ACC} strokeWidth={phase >= 1 ? 2.5 : 1.5} />
        <text x="231" y="52" textAnchor="middle" fontSize="28" fontWeight="700" fill={ACC}>3</text>
        <text x="258" y="54" fontSize="28" fontWeight="700" fill={INK}>x</text>
        <rect x="282" y="24" width="60" height="38" rx="8" fill="var(--accent2-soft)" stroke={AMB} strokeWidth={phase >= 2 ? 2.5 : 1.5} />
        <text x="312" y="52" textAnchor="middle" fontSize="28" fontWeight="700" fill={AMB}>− 4</text>
        <path d="M231 64 L166 90" pathLength={100} stroke={ACC} strokeWidth="2.2" className={draw(1)} />
        <text x="148" y="106" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={ACC} className={fade(1)}>{es ? 'Pendiente m = 3 (tasa)' : 'Slope m = 3 (rate)'}</text>
        <path d="M312 64 L350 90" pathLength={100} stroke={AMB} strokeWidth="2.2" className={draw(2)} />
        <text x="352" y="106" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={AMB} className={fade(2)}>{es ? 'Intercepto b = −4 (con signo)' : 'y-intercept b = −4 (keep sign)'}</text>
      </svg>
    case 'table-rate':
      return <svg viewBox="0 0 460 122" className="lvis-svg" role="img" aria-label={es ? 'Tabla donde x salta +2 e y salta +4, dando pendiente 4/2 = 2' : 'Table where x jumps +2 and y jumps +4, giving slope 4/2 = 2'}>
        <rect x="20" y="34" width="236" height="58" rx="7" fill="var(--card)" stroke="var(--line)" strokeWidth="1.5" />
        <line x1="20" y1="63" x2="256" y2="63" stroke="var(--line)" strokeWidth="1.5" />
        {[64, 128, 192].map(lx => <line key={lx} x1={lx} y1="34" x2={lx} y2="92" stroke="var(--line)" strokeWidth="1.5" />)}
        <text x="42" y="54" textAnchor="middle" fontSize="14" fontWeight="700" fill={ACC}>x</text>
        <text x="42" y="83" textAnchor="middle" fontSize="14" fontWeight="700" fill={AMB}>y</text>
        {[['0', '2'], ['2', '6'], ['4', '10']].map(([xv, yv], i) => <g key={i}>
          <text x={96 + i * 64} y="54" textAnchor="middle" fontSize="15" fontWeight="600" fill={INK}>{xv}</text>
          <text x={96 + i * 64} y="83" textAnchor="middle" fontSize="15" fontWeight="600" fill={INK}>{yv}</text>
        </g>)}
        <path d="M96 32 Q128 12 160 32" pathLength={100} fill="none" stroke={ACC} strokeWidth="2.2" className={draw(1)} />
        <text x="128" y="16" textAnchor="middle" fontSize="13" fontWeight="700" fill={ACC} className={fade(1)}>+2</text>
        <path d="M96 94 Q128 114 160 94" pathLength={100} fill="none" stroke={AMB} strokeWidth="2.2" className={draw(2)} />
        <text x="128" y="116" textAnchor="middle" fontSize="13" fontWeight="700" fill={AMB} className={fade(2)}>+4</text>
        <path d="M266 63 h20 m0 0 l-5 -5 m5 5 l-5 5" pathLength={100} stroke={INK} strokeWidth="2" fill="none" className={draw(3)} />
        <g className={fade(3)}>
          <rect x="294" y="32" width="150" height="62" rx="8" fill="var(--accent-soft)" stroke={ACC} strokeWidth="2" />
          <text x="369" y="58" textAnchor="middle" fontSize="15" fontWeight="700" fill={INK}>m = +4 / +2 = 2</text>
          <text x="369" y="80" textAnchor="middle" fontSize="12.5" fontWeight="600" fill={ACC}>{es ? 'b = 2 (en x = 0)' : 'b = 2 (at x = 0)'}</text>
        </g>
      </svg>
    case 'sys-cases':
      return <svg viewBox="0 0 460 130" className="lvis-svg" role="img" aria-label={es ? 'Tres casos de un sistema: 1 solución, sin solución o infinitas soluciones' : 'Three system outcomes: 1 solution, no solution, or infinite solutions'}>
        {[
          { x: 10, t: es ? '1 solución' : '1 solution', sub: es ? 'distinta m' : 'different m', col: ACC, l1: 'M22 72 L116 20', l2: 'M22 26 L116 74', dot: [69, 46] as [number, number] },
          { x: 162, t: es ? 'Sin solución' : 'No solution', sub: es ? 'paralelas (m = m)' : 'parallel (same m)', col: BAD, l1: 'M22 68 L116 20', l2: 'M22 86 L116 38', dot: null },
          { x: 314, t: es ? 'Infinitas' : 'Infinite', sub: es ? 'misma recta' : 'same line', col: GOOD, l1: 'M22 74 L116 22', l2: 'M22 74 L116 22', dot: null, same: true },
        ].map((g, i) => <g key={i} transform={`translate(${g.x}, 6)`}>
          <rect width="136" height="118" rx="8" fill="var(--card)" stroke={phase === i ? g.col : 'var(--line)'} strokeWidth={phase === i ? 2 : 1.5} />
          <path d={g.l1} pathLength={100} stroke={ACC} strokeWidth={g.same ? 6 : 3} strokeLinecap="round" opacity={g.same ? 0.4 : 1} className={draw(i)} />
          <path d={g.l2} pathLength={100} stroke={g.same ? GOOD : AMB} strokeWidth="2.8" strokeLinecap="round" className={draw(i)} />
          {g.dot && <circle cx={g.dot[0]} cy={g.dot[1]} r="5.5" fill={GOOD} stroke="var(--card)" strokeWidth="2" className={fade(i)} />}
          <text x="68" y="96" textAnchor="middle" fontSize="13" fontWeight="700" fill={g.col} className={fade(i)}>{g.t}</text>
          <text x="68" y="111" textAnchor="middle" fontSize="11.5" fill={MUT} className={fade(i)}>{g.sub}</text>
        </g>)}
      </svg>
    case 'breakeven':
      return <svg viewBox="0 0 460 144" className="lvis-svg" role="img" aria-label={es ? 'Equilibrio de dos planes en 400 minutos y $70' : 'Break-even of two plans at 400 minutes and $70'}>
        <g className={fade(3)}>
          <rect x="44" y="16" width="186" height="96" fill="var(--accent-soft)" opacity="0.48" />
          <rect x="230" y="16" width="196" height="96" fill="var(--accent2-soft)" opacity="0.48" />
          <text x="136" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={ACC}>{es ? 'Plan A más barato' : 'Plan A cheaper'}</text>
          <text x="328" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={AMB}>{es ? 'Plan B más barato' : 'Plan B cheaper'}</text>
        </g>
        <line x1="44" y1="112" x2="426" y2="112" stroke={INK} strokeWidth="2" />
        <line x1="44" y1="16" x2="44" y2="112" stroke={INK} strokeWidth="2" />
        <line x1="230" y1="16" x2="230" y2="112" stroke={MUT} strokeWidth="1.5" strokeDasharray="4 4" className={fade(2)} />
        <path d="M44 88 L426 22" pathLength={100} stroke={ACC} strokeWidth="3" className={draw(0)} />
        <path d="M44 72 L426 40" pathLength={100} stroke={AMB} strokeWidth="3" className={draw(1)} />
        <g className={fade(2)}>
          <circle cx="230" cy="56" r="6.5" fill={GOOD} stroke="var(--card)" strokeWidth="2" />
          <text x="230" y="132" textAnchor="middle" fontSize="13" fontWeight="700" fill={GOOD}>{es ? 'Equilibrio: 400 min ($70)' : 'Break-even: 400 min ($70)'}</text>
        </g>
      </svg>
    case 'exp-expand':
      return <svg viewBox="0 0 460 124" className="lvis-svg" role="img" aria-label={es ? 'Expansión de x² · x³ = x⁵ y x⁷ / x⁴ = x³' : 'Expanding x² · x³ = x⁵ and x⁷ / x⁴ = x³'}>
        <text x="20" y="32" fontSize="15" fontWeight="700" fill={INK}>x² · x³  =</text>
        <g className={fade(0)}>
          <rect x="98" y="12" width="76" height="28" rx="6" fill="var(--accent-soft)" stroke={ACC} strokeWidth="1.5" />
          <text x="136" y="31" textAnchor="middle" fontSize="15" fontWeight="700" fill={ACC}>x · x</text>
        </g>
        <g className={fade(1)}>
          <text x="184" y="32" textAnchor="middle" fontSize="16" fontWeight="700" fill={INK}>·</text>
          <rect x="194" y="12" width="110" height="28" rx="6" fill="var(--accent2-soft)" stroke={AMB} strokeWidth="1.5" />
          <text x="249" y="31" textAnchor="middle" fontSize="15" fontWeight="700" fill={AMB}>x · x · x</text>
          <text x="318" y="32" fontSize="16" fontWeight="700" fill={INK}>=  x⁵</text>
          <text x="368" y="31" fontSize="12.5" fontWeight="600" fill={MUT}>(2 + 3 = 5)</text>
        </g>
        <g className={fade(2)}>
          <text x="20" y="92" fontSize="15" fontWeight="700" fill={INK}>x⁷ / x⁴  =</text>
          {[0, 1, 2, 3].map(i => <g key={i}>
            <text x={112 + i * 26} y="80" textAnchor="middle" fontSize="14" fill={MUT}>x</text>
            <text x={112 + i * 26} y="106" textAnchor="middle" fontSize="14" fill={MUT}>x</text>
          </g>)}
          {[4, 5, 6].map(i => <text key={i} x={112 + i * 26} y="80" textAnchor="middle" fontSize="15" fontWeight="700" fill={ACC}>x</text>)}
          <line x1="98" y1="88" x2="284" y2="88" stroke={INK} strokeWidth="1.6" />
        </g>
        {[0, 1, 2, 3].map(i => <line key={'c' + i} x1={104 + i * 26} y1="108" x2={120 + i * 26} y2="68" pathLength={100} stroke={BAD} strokeWidth="2" className={draw(3)} />)}
        <g className={fade(3)}>
          <text x="300" y="93" fontSize="16" fontWeight="700" fill={ACC}>=  x³</text>
          <text x="358" y="92" fontSize="12.5" fontWeight="600" fill={MUT}>(7 − 4 = 3)</text>
        </g>
      </svg>
    case 'area':
      return <svg viewBox="0 0 460 144" className="lvis-svg" role="img" aria-label={es ? 'Modelo de área para (x + 2)(x + 3) = x² + 5x + 6' : 'Area model for (x + 2)(x + 3) = x² + 5x + 6'}>
        <text x="122" y="20" textAnchor="middle" fontSize="15" fontWeight="700" fill={ACC}>x</text>
        <text x="220" y="20" textAnchor="middle" fontSize="15" fontWeight="700" fill={AMB}>+ 3</text>
        <text x="58" y="58" textAnchor="middle" fontSize="15" fontWeight="700" fill={ACC}>x</text>
        <text x="54" y="106" textAnchor="middle" fontSize="15" fontWeight="700" fill={AMB}>+ 2</text>
        <g className={fade(0)}>
          <rect x="74" y="28" width="96" height="48" fill="var(--info-soft)" stroke={INK} strokeWidth="1.5" />
          <text x="122" y="57" textAnchor="middle" fontSize="16" fontWeight="700" fill={INK}>x²</text>
        </g>
        <g className={fade(1)}>
          <rect x="170" y="28" width="96" height="48" fill="var(--accent-soft)" stroke={INK} strokeWidth="1.5" />
          <text x="218" y="57" textAnchor="middle" fontSize="16" fontWeight="700" fill={ACC}>3x</text>
        </g>
        <g className={fade(2)}>
          <rect x="74" y="76" width="96" height="48" fill="var(--accent-soft)" stroke={INK} strokeWidth="1.5" />
          <text x="122" y="105" textAnchor="middle" fontSize="16" fontWeight="700" fill={ACC}>2x</text>
        </g>
        <g className={fade(3)}>
          <rect x="170" y="76" width="96" height="48" fill="var(--accent2-soft)" stroke={INK} strokeWidth="1.5" />
          <text x="218" y="105" textAnchor="middle" fontSize="16" fontWeight="700" fill={AMB}>6</text>
        </g>
        <g className={fade(4)}>
          <text x="286" y="54" fontSize="14.5" fontWeight="700" fill={INK}>(x + 2)(x + 3)</text>
          <text x="286" y="78" fontSize="14" fill={MUT}>= x² + 3x + 2x + 6</text>
          <text x="286" y="104" fontSize="16" fontWeight="700" fill={ACC}>= x² + 5x + 6</text>
          <text x="286" y="124" fontSize="12" fill={MUT}>{es ? 'Suma: 2 + 3 = 5 · Producto: 2 × 3 = 6' : 'Sum: 2 + 3 = 5 · Product: 2 × 3 = 6'}</text>
        </g>
      </svg>
    case 'vlt':
      return <svg viewBox="0 0 460 152" className="lvis-svg" role="img" aria-label={es ? 'Prueba de la recta vertical: y = x² tiene 1 corte (función); el círculo tiene 2 cortes (no es función)' : 'Vertical line test: y = x² has 1 hit (function); the circle has 2 hits (not a function)'}>
        {/* Left: y = x² passes */}
        <g transform="translate(12, 6)">
          <rect width="210" height="140" rx="8" fill="var(--card)" stroke={phase >= 2 ? GOOD : 'var(--line)'} strokeWidth={phase >= 2 ? 2 : 1.5} />
          <line x1="22" y1="84" x2="188" y2="84" stroke="var(--line)" strokeWidth="1.4" />
          <line x1="105" y1="14" x2="105" y2="96" stroke="var(--line)" strokeWidth="1.4" />
          <path d="M58 20 Q105 148 152 20" pathLength={100} fill="none" stroke={ACC} strokeWidth="3.2" strokeLinecap="round" className={draw(0)} />
          <line x1="132" y1="14" x2="132" y2="96" pathLength={100} stroke={AMB} strokeWidth="2.2" strokeDasharray="5 4" className={draw(1)} />
          <circle cx="132" cy="63" r="5.5" fill={GOOD} stroke="var(--card)" strokeWidth="2" className={fade(2)} />
          <text x="105" y="114" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={INK}>y = x²</text>
          <text x="105" y="131" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={GOOD} className={fade(3)}>{es ? '1 corte → función ✓' : '1 hit → function ✓'}</text>
        </g>
        {/* Right: circle fails */}
        <g transform="translate(238, 6)">
          <rect width="210" height="140" rx="8" fill="var(--card)" stroke={phase >= 2 ? BAD : 'var(--line)'} strokeWidth={phase >= 2 ? 2 : 1.5} />
          <line x1="22" y1="56" x2="188" y2="56" stroke="var(--line)" strokeWidth="1.4" />
          <line x1="105" y1="14" x2="105" y2="96" stroke="var(--line)" strokeWidth="1.4" />
          <circle cx="105" cy="56" r="32" pathLength={100} fill="none" stroke={ACC} strokeWidth="3.2" className={draw(0)} />
          <line x1="125" y1="14" x2="125" y2="96" pathLength={100} stroke={AMB} strokeWidth="2.2" strokeDasharray="5 4" className={draw(1)} />
          <circle cx="125" cy="31" r="5.5" fill={BAD} stroke="var(--card)" strokeWidth="2" className={fade(2)} />
          <circle cx="125" cy="81" r="5.5" fill={BAD} stroke="var(--card)" strokeWidth="2" className={fade(2)} />
          <text x="105" y="114" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={INK}>x² + y² = 25</text>
          <text x="105" y="131" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={BAD} className={fade(3)}>{es ? '2 cortes → no es función ✗' : '2 hits → not a function ✗'}</text>
        </g>
      </svg>
    case 'sci-move':
      return <svg viewBox="0 0 460 152" className="lvis-svg" role="img" aria-label={es ? 'Mover el punto decimal: 4500000 = 4.5 × 10⁶ y 0.00072 = 7.2 × 10⁻⁴' : 'Moving the decimal point: 4500000 = 4.5 × 10⁶ and 0.00072 = 7.2 × 10⁻⁴'}>
        {/* Top: large number */}
        <g className={fade(0)}>
          {['4', '5', '0', '0', '0', '0', '0'].map((d, i) => <text key={'l' + i} x={34 + i * 22} y="48" textAnchor="middle" fontSize="18" fontWeight="700" fill={i < 2 ? INK : MUT}>{d}</text>)}
          <circle cx="177" cy="48" r="2.8" fill={MUT} />
          <circle cx="45" cy="48" r="3.4" fill={ACC} className={fade(1)} />
        </g>
        <path d="M177 32 Q111 4 47 32" pathLength={100} fill="none" stroke={ACC} strokeWidth="2.2" className={draw(1)} />
        <g className={fade(1)}>
          <rect x="78" y="4" width="76" height="19" rx="9" fill="var(--accent-soft)" />
          <text x="116" y="18" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={ACC}>{es ? '6 lugares ←' : '6 left ←'}</text>
          <text x="206" y="48" textAnchor="middle" fontSize="18" fontWeight="700" fill={MUT}>=</text>
          <rect x="226" y="18" width="220" height="40" rx="8" fill="var(--accent-soft)" stroke={ACC} strokeWidth="1.8" />
          <text x="336" y="42" textAnchor="middle" fontSize="17" fontWeight="700" fill={ACC}>4.5 × 10⁶</text>
          <text x="336" y="70" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={MUT}>{es ? 'grande (≥ 10) → exponente positivo' : 'large (≥ 10) → positive exponent'}</text>
        </g>
        {/* Bottom: small number */}
        <g className={fade(2)}>
          {['0', '.', '0', '0', '0', '7', '2'].map((d, i) => <text key={'s' + i} x={34 + i * 22} y="122" textAnchor="middle" fontSize="18" fontWeight="700" fill={i >= 5 ? INK : MUT}>{d}</text>)}
          <circle cx="155" cy="122" r="3.4" fill={AMB} className={fade(3)} />
        </g>
        <path d="M56 106 Q105 78 153 106" pathLength={100} fill="none" stroke={AMB} strokeWidth="2.2" className={draw(3)} />
        <g className={fade(3)}>
          <rect x="68" y="78" width="80" height="19" rx="9" fill="var(--accent2-soft)" />
          <text x="108" y="92" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={AMB}>{es ? '→ 4 lugares' : '→ 4 right'}</text>
          <text x="206" y="122" textAnchor="middle" fontSize="18" fontWeight="700" fill={MUT}>=</text>
          <rect x="226" y="92" width="220" height="40" rx="8" fill="var(--accent2-soft)" stroke={AMB} strokeWidth="1.8" />
          <text x="336" y="116" textAnchor="middle" fontSize="17" fontWeight="700" fill={AMB}>7.2 × 10⁻⁴</text>
          <text x="336" y="146" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={MUT}>{es ? 'pequeño (< 1) → exponente negativo' : 'small (< 1) → negative exponent'}</text>
        </g>
      </svg>
    case 'exp-anatomy':
      return <svg viewBox="0 0 460 148" className="lvis-svg" role="img" aria-label={es ? 'Anatomía de y = a · bˣ: a valor inicial, b factor de crecimiento o decaimiento, x pasos' : 'Anatomy of y = a · bˣ: a starting amount, b growth or decay factor, x steps'}>
        <text x="150" y="50" fontSize="28" fontWeight="700" fill={INK}>y  =</text>
        <rect x="206" y="20" width="38" height="38" rx="8" fill="var(--accent-soft)" stroke={ACC} strokeWidth={phase >= 1 ? 2.5 : 1.5} />
        <text x="225" y="48" textAnchor="middle" fontSize="26" fontWeight="700" fill={ACC}>a</text>
        <text x="255" y="48" textAnchor="middle" fontSize="26" fontWeight="700" fill={MUT}>·</text>
        <rect x="266" y="20" width="38" height="38" rx="8" fill="var(--accent2-soft)" stroke={AMB} strokeWidth={phase >= 2 ? 2.5 : 1.5} />
        <text x="285" y="48" textAnchor="middle" fontSize="26" fontWeight="700" fill={AMB}>b</text>
        <rect x="308" y="8" width="28" height="28" rx="6" fill="var(--good-soft)" stroke={GOOD} strokeWidth={phase >= 3 ? 2.5 : 1.5} />
        <text x="322" y="28" textAnchor="middle" fontSize="19" fontWeight="700" fill={GOOD}>x</text>
        <path d="M225 60 L72 84" pathLength={100} stroke={ACC} strokeWidth="2.2" className={draw(1)} />
        <g className={fade(1)}>
          <rect x="6" y="86" width="132" height="54" rx="8" fill="var(--accent-soft)" />
          <text x="72" y="108" textAnchor="middle" fontSize="12" fontWeight="700" fill={ACC}>{es ? 'Valor inicial' : 'Starting amount'}</text>
          <text x="72" y="127" textAnchor="middle" fontSize="11" fill={MUT}>{es ? 'valor en x = 0' : 'value at x = 0'}</text>
        </g>
        <path d="M285 60 L234 84" pathLength={100} stroke={AMB} strokeWidth="2.2" className={draw(2)} />
        <g className={fade(2)}>
          <rect x="146" y="86" width="176" height="54" rx="8" fill="var(--accent2-soft)" />
          <text x="234" y="108" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={AMB}>{es ? 'b > 1: crece (1 + r)' : 'b > 1: growth (1 + r)'}</text>
          <text x="234" y="127" textAnchor="middle" fontSize="10.8" fontWeight="600" fill={MUT}>{es ? '0 < b < 1: decae (1 − r)' : '0 < b < 1: decay (1 − r)'}</text>
        </g>
        <path d="M322 38 L392 84" pathLength={100} stroke={GOOD} strokeWidth="2.2" className={draw(3)} />
        <g className={fade(3)}>
          <rect x="330" y="86" width="124" height="54" rx="8" fill="var(--good-soft)" />
          <text x="392" y="108" textAnchor="middle" fontSize="12" fontWeight="700" fill={GOOD}>{es ? 'Pasos / tiempo' : 'Steps / time'}</text>
          <text x="392" y="127" textAnchor="middle" fontSize="11" fill={MUT}>{es ? 'veces que × b' : 'times × b'}</text>
        </g>
      </svg>
    case 'parabola-parts': {
      // y = x² − 4x + 3 over x ∈ [-1, 5], y ∈ [-2, 4.5] mapped into x=26..258, y=16..166
      const px = (x: number) => 26 + ((x + 1) / 6) * 232
      const py = (y: number) => 164 - ((y + 2) / 6.5) * 144
      const pts = Array.from({ length: 47 }, (_, i) => {
        const x = -0.3 + i * 0.1
        return `${i === 0 ? 'M' : 'L'}${px(x).toFixed(1)} ${py(x * x - 4 * x + 3).toFixed(1)}`
      }).join(' ')
      return <svg viewBox="0 0 460 182" className="lvis-svg" role="img" aria-label={es ? 'Elementos de la parábola y = x² − 4x + 3: eje x = 2, intercepto (0, 3), ceros 1 y 3, vértice (2, −1)' : 'Features of the parabola y = x² − 4x + 3: axis x = 2, y-intercept (0, 3), zeros 1 and 3, vertex (2, −1)'}>
        <line x1="16" y1={py(0)} x2="262" y2={py(0)} stroke={INK} strokeWidth="1.8" />
        <line x1={px(0)} y1="14" x2={px(0)} y2="170" stroke={INK} strokeWidth="1.8" />
        <text x="266" y={py(0) + 4} fontSize="12.5" fontWeight="700" fill={MUT}>x</text>
        <text x={px(0) + 7} y="22" fontSize="12.5" fontWeight="700" fill={MUT}>y</text>
        <path d={pts} pathLength={100} fill="none" stroke={ACC} strokeWidth="3.2" strokeLinecap="round" className={draw(0)} />
        <line x1={px(2)} y1="16" x2={px(2)} y2="168" pathLength={100} stroke={MUT} strokeWidth="2" strokeDasharray="5 4" className={draw(1)} />
        <circle cx={px(0)} cy={py(3)} r="5.5" fill={AMB} stroke="var(--card)" strokeWidth="2" className={fade(2)} />
        <circle cx={px(1)} cy={py(0)} r="5.5" fill={GOOD} stroke="var(--card)" strokeWidth="2" className={fade(3)} />
        <circle cx={px(3)} cy={py(0)} r="5.5" fill={GOOD} stroke="var(--card)" strokeWidth="2" className={fade(3)} />
        <circle cx={px(2)} cy={py(-1)} r="6" fill={ACC} stroke="var(--card)" strokeWidth="2" className={fade(4)} />
        {/* Right-hand stacked feature cards */}
        <g className={fade(1)}>
          <rect x="280" y="14" width="174" height="32" rx="7" fill="var(--surface-2)" stroke="var(--line)" />
          <text x="367" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={INK}>{es ? 'Eje: x = −b/(2a) = 2' : 'Axis: x = −b/(2a) = 2'}</text>
        </g>
        <g className={fade(2)}>
          <rect x="280" y="54" width="174" height="32" rx="7" fill="var(--accent2-soft)" stroke={AMB} />
          <text x="367" y="74" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={AMB}>{es ? 'Intercepto y: (0, 3)' : 'y-intercept: (0, 3)'}</text>
        </g>
        <g className={fade(3)}>
          <rect x="280" y="94" width="174" height="32" rx="7" fill="var(--good-soft)" stroke={GOOD} />
          <text x="367" y="114" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={GOOD}>{es ? 'Ceros: (1, 0) y (3, 0)' : 'Zeros: (1, 0) & (3, 0)'}</text>
        </g>
        <g className={fade(4)}>
          <rect x="280" y="134" width="174" height="32" rx="7" fill="var(--accent-soft)" stroke={ACC} />
          <text x="367" y="154" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={ACC}>{es ? 'Vértice: (2, −1) mín.' : 'Vertex: (2, −1) min'}</text>
        </g>
      </svg>
    }
    case 'vertex-shift':
      return <svg viewBox="0 0 460 150" className="lvis-svg" role="img" aria-label={es ? 'Forma de vértice y = a(x − h)² + k: a cambia abertura y signo, h desplaza horizontalmente con signo opuesto, k desplaza verticalmente' : 'Vertex form y = a(x − h)² + k: a sets width and flip, h shifts horizontally with opposite sign, k shifts vertically'}>
        <text x="78" y="48" fontSize="26" fontWeight="700" fill={INK}>y  =</text>
        <rect x="132" y="18" width="36" height="38" rx="8" fill="var(--good-soft)" stroke={GOOD} strokeWidth={phase >= 1 ? 2.5 : 1.5} />
        <text x="150" y="46" textAnchor="middle" fontSize="25" fontWeight="700" fill={GOOD}>a</text>
        <text x="186" y="47" textAnchor="middle" fontSize="25" fontWeight="700" fill={INK}>(x</text>
        <rect x="206" y="18" width="56" height="38" rx="8" fill="var(--accent-soft)" stroke={ACC} strokeWidth={phase >= 2 ? 2.5 : 1.5} />
        <text x="234" y="46" textAnchor="middle" fontSize="24" fontWeight="700" fill={ACC}>− h</text>
        <text x="278" y="47" textAnchor="middle" fontSize="25" fontWeight="700" fill={INK}>)²</text>
        <rect x="302" y="18" width="56" height="38" rx="8" fill="var(--accent2-soft)" stroke={AMB} strokeWidth={phase >= 3 ? 2.5 : 1.5} />
        <text x="330" y="46" textAnchor="middle" fontSize="24" fontWeight="700" fill={AMB}>+ k</text>
        <path d="M150 58 L74 84" pathLength={100} stroke={GOOD} strokeWidth="2.2" className={draw(1)} />
        <g className={fade(1)}>
          <rect x="6" y="86" width="136" height="56" rx="8" fill="var(--good-soft)" />
          <text x="74" y="108" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={GOOD}>{es ? 'Forma y giro' : 'Width & flip'}</text>
          <text x="74" y="128" textAnchor="middle" fontSize="11" fill={MUT}>{es ? 'a < 0 invierte' : 'a < 0 flips down'}</text>
        </g>
        <path d="M234 58 L234 84" pathLength={100} stroke={ACC} strokeWidth="2.2" className={draw(2)} />
        <g className={fade(2)}>
          <rect x="150" y="86" width="168" height="56" rx="8" fill="var(--accent-soft)" />
          <text x="234" y="108" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={ACC}>{es ? 'Izq. / der. (¡opuesto!)' : 'Left / right (opposite!)'}</text>
          <text x="234" y="128" textAnchor="middle" fontSize="11" fill={MUT}>{es ? '(x − 3) → 3 derecha' : '(x − 3) → 3 right'}</text>
        </g>
        <path d="M330 58 L390 84" pathLength={100} stroke={AMB} strokeWidth="2.2" className={draw(3)} />
        <g className={fade(3)}>
          <rect x="326" y="86" width="128" height="56" rx="8" fill="var(--accent2-soft)" />
          <text x="390" y="108" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={AMB}>{es ? 'Arriba / abajo' : 'Up / down'}</text>
          <text x="390" y="128" textAnchor="middle" fontSize="11" fill={MUT}>{es ? 'vértice en (h, k)' : 'vertex at (h, k)'}</text>
        </g>
      </svg>
    case 'discriminant':
      return <svg viewBox="0 0 460 186" className="lvis-svg" role="img" aria-label={es ? 'Fórmula cuadrática y discriminante D = b² − 4ac: D > 0 da 2 soluciones, D = 0 da 1, D < 0 da 0' : 'Quadratic formula and discriminant D = b² − 4ac: D > 0 gives 2 solutions, D = 0 gives 1, D < 0 gives 0'}>
        <g className={fade(0)}>
          <rect x="16" y="6" width="428" height="46" rx="8" fill="var(--card)" stroke="var(--line)" strokeWidth="1.6" />
          <text x="148" y="35" textAnchor="middle" fontSize="17" fontWeight="700" fill={INK}>x  =  (−b ± √D) / (2a)</text>
          <rect x="274" y="14" width="154" height="30" rx="15" fill="var(--accent2-soft)" stroke={AMB} strokeWidth="1.6" />
          <text x="351" y="34" textAnchor="middle" fontSize="14" fontWeight="700" fill={AMB}>D = b² − 4ac</text>
        </g>
        {[
          { x: 12, t: 'D > 0', sub: es ? '2 soluciones reales' : '2 real solutions', col: GOOD, d: 'M32 16 Q69 102 106 16', dots: [[54, 52], [84, 52]] as [number, number][] },
          { x: 161, t: 'D = 0', sub: es ? '1 solución real' : '1 real solution', col: AMB, d: 'M32 12 Q69 92 106 12', dots: [[69, 52]] as [number, number][] },
          { x: 310, t: 'D < 0', sub: es ? '0 soluciones reales' : '0 real solutions', col: BAD, d: 'M32 10 Q69 62 106 10', dots: [] as [number, number][] },
        ].map((g, i) => <g key={i} transform={`translate(${g.x}, 64)`}>
          <rect width="138" height="116" rx="8" fill="var(--card)" stroke={phase === i + 1 ? g.col : 'var(--line)'} strokeWidth={phase === i + 1 ? 2 : 1.5} />
          <line x1="14" y1="52" x2="124" y2="52" stroke={INK} strokeWidth="1.6" />
          <path d={g.d} pathLength={100} fill="none" stroke={ACC} strokeWidth="3" strokeLinecap="round" className={draw(i + 1)} />
          {g.dots.map(([cx, cy], j) => <circle key={j} cx={cx} cy={cy} r="5" fill={g.col} stroke="var(--card)" strokeWidth="2" className={fade(i + 1)} />)}
          <text x="69" y="88" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={g.col} className={fade(i + 1)}>{g.t}</text>
          <text x="69" y="105" textAnchor="middle" fontSize="11.5" fill={MUT} className={fade(i + 1)}>{g.sub}</text>
        </g>)}
      </svg>
  }
}

export default function LearnVisual({ graphic, lang }: { graphic: LearnGraphic; lang: Lang }) {
  const es = lang === 'es'
  const phases = graphicPhases(graphic)
  const [phase, paused, toggle] = useLoop(phases, graphic.kind === 'scene' ? 1800 : 1100)

  return <figure className="lvis">
    <div className="lvis-bar">
      {graphic.title && <figcaption className="lvis-head"><MathText text={graphic.title[lang]} /></figcaption>}
      {phases > 1 && <button type="button" className="lvis-toggle" onClick={toggle}
        aria-pressed={paused}
        aria-label={paused ? (es ? 'Reanudar animación' : 'Play animation') : (es ? 'Pausar animación' : 'Pause animation')}
        title={paused ? (es ? 'Reanudar' : 'Play') : (es ? 'Pausar' : 'Pause')}>
        <Icon name={paused ? 'play' : 'pause'} size={13} />
      </button>}
    </div>
    {graphic.kind === 'ladder' && <Ladder steps={graphic.steps} check={graphic.check} lang={lang} phase={phase} />}
    {graphic.kind === 'compare' && <div className="lvis-cols">
      {graphic.cols.map((col, i) => {
        const colDone = phase >= ladderPhases(col.steps) - 1
        return <div key={i} className={`lvis-col ${col.tone ?? 'accent'}`}>
          <p className="lvis-colhead"><MathText text={col.heading[lang]} /></p>
          <Ladder steps={col.steps} lang={lang} phase={phase} />
          {col.footer && <p className={`lvis-foot ${colDone ? 'on' : ''}`}><MathText text={col.footer[lang]} /></p>}
        </div>
      })}
    </div>}
    {graphic.kind === 'arcs' && <Arcs {...graphic} lang={lang} phase={phase} />}
    {graphic.kind === 'numline' && <NumLine variant={graphic.variant} lang={lang} phase={phase} />}
    {graphic.kind === 'scene' && (() => {
      const idx = Math.min(phase, graphic.frames.length - 1)
      const frame = graphic.frames[idx]
      return <div className={`lvis-scene${paused ? ' lvis-paused' : ''}`}>
        <SceneView scene={frame.scene} lang={lang} />
        {frame.caption && <p className="lvis-cap"><MathText text={frame.caption[lang]} /></p>}
        {graphic.frames.length > 1 && <div className="lvis-dots" aria-hidden="true">
          {graphic.frames.map((_, i) => <span key={i} className={i === idx ? 'on' : undefined} />)}
        </div>}
      </div>
    })()}
    {graphic.kind === 'diagram' && <Diagram variant={graphic.variant} lang={lang} phase={phase} />}
  </figure>
}
