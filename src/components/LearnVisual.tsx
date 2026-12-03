import type { LadderStep, Lang, LearnGraphic } from '../types'
import MathText from './MathText'
import Icon from './Icon'

const ACC = 'var(--accent)', AMB = 'var(--accent2)', GOOD = 'var(--good)', BAD = 'var(--bad)', INK = 'var(--ink)', MUT = 'var(--muted)'

function Ladder({ steps, check, lang }: { steps: LadderStep[]; check?: { en: string; es: string }; lang: Lang }) {
  const cols = Math.max(...steps.map(s => s.parts.length))
  return <div className={`ladder ladder-${cols}`}>
    {steps.map((s, i) => {
      const rels = Array.isArray(s.rel) ? s.rel : [s.rel ?? '=']
      const chips = s.ops ?? (s.op ? s.parts.map(() => s.op!) : null)
      const hasOp = !!chips
      return <div key={i} className="lad-block">
        <div className="lad-row">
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
        {hasOp && <div className="lad-oprow">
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
        {(hasOp || s.rule) && i < steps.length - 1 && <hr className="lad-rule" />}
      </div>
    })}
    {check && <p className="lad-check"><Icon name="check" size={15} /> <MathText text={check[lang]} /></p>}
  </div>
}

function Arcs({ factor, terms, products, result, rest, caption, reverse, lang }: Extract<LearnGraphic, { kind: 'arcs' }> & { lang: Lang }) {
  const es = lang === 'es'
  if (reverse) {
    // Factoring out GCF: show both terms divided by the GCF, lifting the GCF out front
    return <div className="lvis-svgwrap">
      <svg viewBox="0 0 460 128" className="lvis-svg" role="img" aria-label={es ? `Factorizar ${factor} de ${terms.join(' ')}` : `Factor ${factor} from ${terms.join(' ')}`}>
        <defs><marker id="arr-t" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1l6 3-6 3z" fill={ACC} /></marker></defs>
        <rect x="115" y="10" width="96" height="34" rx="7" fill="var(--accent-soft)" stroke={ACC} strokeWidth="1.8" />
        <text x="163" y="33" textAnchor="middle" fontSize="18" fontWeight="700" fill={INK}>{terms[0]}</text>
        <text x="230" y="33" textAnchor="middle" fontSize="18" fontWeight="700" fill={INK}>+</text>
        <rect x="248" y="10" width="96" height="34" rx="7" fill="var(--accent2-soft)" stroke={AMB} strokeWidth="1.8" />
        <text x="296" y="33" textAnchor="middle" fontSize="18" fontWeight="700" fill={INK}>{terms[1]}</text>
        <path d="M163 44 V72" stroke={ACC} strokeWidth="2" markerEnd="url(#arr-t)" />
        <path d="M296 44 V72" stroke={ACC} strokeWidth="2" markerEnd="url(#arr-t)" />
        <rect x="122" y="50" width="82" height="20" rx="10" fill="var(--tutor-bg)" />
        <text x="163" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--tutor-ink)">÷ {factor} → {products[0]}</text>
        <rect x="255" y="50" width="82" height="20" rx="10" fill="var(--tutor-bg)" />
        <text x="296" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--tutor-ink)">÷ {factor} → {products[1]}</text>
        <rect x="92" y="82" width="276" height="38" rx="8" fill="var(--card)" stroke={ACC} strokeWidth="2" />
        <text x="230" y="107" textAnchor="middle" fontSize="19" fontWeight="700" fill={INK}>{result}</text>
      </svg>
      {caption && <p className="lvis-cap"><MathText text={caption[lang]} /></p>}
    </div>
  }
  const hasRest = !!rest
  return <div className="lvis-svgwrap">
    <svg viewBox="0 0 460 132" className="lvis-svg" role="img" aria-label={es ? `Propiedad distributiva: ${factor}(${terms.join(' ')}) = ${result}` : `Distributive property: ${factor}(${terms.join(' ')}) = ${result}`}>
      <defs><marker id="arr-a" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1l6 3-6 3z" fill={AMB} /></marker></defs>
      {/* Curved distribution arcs from outside factor to each term inside */}
      <path d="M108 42 Q156 6 200 40" fill="none" stroke={AMB} strokeWidth="2.2" markerEnd="url(#arr-a)" />
      <path d="M108 42 Q204 -4 294 40" fill="none" stroke={AMB} strokeWidth="2.2" markerEnd="url(#arr-a)" />
      <rect x="130" y="12" width="60" height="18" rx="9" fill="var(--accent2-soft)" />
      <text x="160" y="25" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={AMB}>{products[0]}</text>
      <rect x="218" y="4" width="68" height="18" rx="9" fill="var(--accent2-soft)" />
      <text x="252" y="17" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={AMB}>{products[1]}</text>
      {/* Expression boxes */}
      <rect x="76" y="44" width="64" height="32" rx="7" fill="var(--accent2-soft)" stroke={AMB} strokeWidth="2" />
      <text x="108" y="66" textAnchor="middle" fontSize="18" fontWeight="700" fill={AMB}>{factor}</text>
      <text x="152" y="66" textAnchor="middle" fontSize="22" fontWeight="600" fill={MUT}>(</text>
      <rect x="166" y="44" width="68" height="32" rx="7" fill="var(--accent-soft)" stroke={ACC} strokeWidth="1.8" />
      <text x="200" y="66" textAnchor="middle" fontSize="17" fontWeight="700" fill={INK}>{terms[0]}</text>
      <rect x="256" y="44" width="76" height="32" rx="7" fill="var(--accent-soft)" stroke={ACC} strokeWidth="1.8" />
      <text x="294" y="66" textAnchor="middle" fontSize="17" fontWeight="700" fill={INK}>{terms[1]}</text>
      <text x="344" y="66" textAnchor="middle" fontSize="22" fontWeight="600" fill={MUT}>)</text>
      {hasRest && <text x="360" y="66" textAnchor="start" fontSize="17" fontWeight="700" fill={INK}>{rest}</text>}
      {/* Result row */}
      <path d="M230 80 v12 m0 0 l-5 -5 m5 5 l5 -5" stroke={ACC} strokeWidth="2.2" fill="none" />
      <rect x="76" y="94" width="308" height="32" rx="7" fill="var(--card)" stroke={ACC} strokeWidth="2" />
      <text x="230" y="116" textAnchor="middle" fontSize="18" fontWeight="700" fill={INK}>{result}</text>
    </svg>
    {caption && <p className="lvis-cap"><MathText text={caption[lang]} /></p>}
  </div>
}

function NumLine({ variant, lang }: { variant: 'distance' | 'ineq' | 'flip' | 'compound'; lang: Lang }) {
  const es = lang === 'es'
  if (variant === 'distance') {
    const x = (v: number) => 40 + ((v + 5) / 10) * 380
    return <svg viewBox="0 0 460 124" className="lvis-svg" role="img" aria-label={es ? 'Distancia de −2 a 3 cruzando el 0: 2 pasos + 3 pasos = 5' : 'Distance from −2 to 3 across 0: 2 steps + 3 steps = 5'}>
      <line x1="20" y1="78" x2="440" y2="78" stroke={INK} strokeWidth="2.2" />
      <path d="M440 78 l-9 -5 v10 z M20 78 l9 -5 v10 z" fill={INK} />
      {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map(v => <g key={v}>
        <line x1={x(v)} y1={v === 0 ? 68 : 72} x2={x(v)} y2={v === 0 ? 88 : 84} stroke={INK} strokeWidth={v === 0 ? 2.5 : 1.5} />
        <text x={x(v)} y="106" textAnchor="middle" fontSize="13.5" fontWeight={v === 0 || v === -2 || v === 3 ? 700 : 400} fill={v === -2 ? ACC : v === 3 ? AMB : INK}>{v < 0 ? `−${-v}` : v}</text>
      </g>)}
      <path d={`M${x(-2)} 72 Q${(x(-2) + x(0)) / 2} 34 ${x(0) - 2} 72`} fill="none" stroke={ACC} strokeWidth="2.5" />
      <text x={(x(-2) + x(0)) / 2} y="44" textAnchor="middle" fontSize="13" fontWeight="700" fill={ACC}>{es ? '2 pasos' : '2 steps'}</text>
      <path d={`M${x(0) + 2} 72 Q${(x(0) + x(3)) / 2} 30 ${x(3)} 72`} fill="none" stroke={AMB} strokeWidth="2.5" />
      <text x={(x(0) + x(3)) / 2} y="42" textAnchor="middle" fontSize="13" fontWeight="700" fill={AMB}>{es ? '3 pasos' : '3 steps'}</text>
      <circle cx={x(-2)} cy="78" r="6" fill={ACC} />
      <circle cx={x(3)} cy="78" r="6" fill={AMB} />
      <rect x="148" y="4" width="164" height="24" rx="12" fill="var(--accent-soft)" />
      <text x="230" y="20" textAnchor="middle" fontSize="13" fontWeight="700" fill={ACC}>{es ? 'Total: 2 + 3 = 5 pasos' : 'Total: 2 + 3 = 5 steps'}</text>
    </svg>
  }
  if (variant === 'ineq') {
    const x = (v: number) => 44 + ((v + 3) / 9) * 372
    return <svg viewBox="0 0 460 144" className="lvis-svg" role="img" aria-label={es ? 'Comparación de círculo abierto x > 3 y círculo cerrado x ≥ −1' : 'Comparison of open circle x > 3 and closed circle x ≥ −1'}>
      {/* Row 1: x > 3 open */}
      <text x="20" y="20" fontSize="13.5" fontWeight="700" fill={AMB}>{es ? 'Abierto (excluido): x > 3' : 'Open (excluded): x > 3'}</text>
      <rect x={x(3)} y="34" width={428 - x(3)} height="10" fill={AMB} opacity="0.32" />
      <line x1="22" y1="39" x2="438" y2="39" stroke={INK} strokeWidth="2" />
      {[-3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map(v => <g key={'a' + v}>
        <line x1={x(v)} y1="34" x2={x(v)} y2="44" stroke={INK} strokeWidth={v === 0 ? 2.2 : 1.2} />
        <text x={x(v)} y="60" textAnchor="middle" fontSize="12" fill={MUT}>{v < 0 ? `−${-v}` : v}</text>
      </g>)}
      <circle cx={x(3)} cy="39" r="7" fill="var(--card)" stroke={AMB} strokeWidth="3" />
      <text x={x(5)} y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill={GOOD}>5 ✓</text>
      {/* Row 2: x >= -1 closed */}
      <text x="20" y="92" fontSize="13.5" fontWeight="700" fill={ACC}>{es ? 'Cerrado (incluido): x ≥ −1' : 'Closed (included): x ≥ −1'}</text>
      <rect x={x(-1)} y="106" width={428 - x(-1)} height="10" fill={ACC} opacity="0.32" />
      <line x1="22" y1="111" x2="438" y2="111" stroke={INK} strokeWidth="2" />
      {[-3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map(v => <g key={'b' + v}>
        <line x1={x(v)} y1="106" x2={x(v)} y2="116" stroke={INK} strokeWidth={v === 0 ? 2.2 : 1.2} />
        <text x={x(v)} y="132" textAnchor="middle" fontSize="12" fill={MUT}>{v < 0 ? `−${-v}` : v}</text>
      </g>)}
      <circle cx={x(-1)} cy="111" r="7" fill={ACC} stroke={ACC} strokeWidth="3" />
      <text x={x(0)} y="96" textAnchor="middle" fontSize="12" fontWeight="700" fill={GOOD}>0 ✓</text>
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
      {/* Mirror arrows crossing through 0 */}
      <path d={`M${x(2)} 50 L${x(-2)} 114`} stroke={ACC} strokeWidth="2" strokeDasharray="5 4" />
      <path d={`M${x(4)} 50 L${x(-4)} 114`} stroke={AMB} strokeWidth="2" strokeDasharray="5 4" />
      <rect x="132" y="72" width="196" height="24" rx="12" fill="var(--tutor-bg)" />
      <text x="230" y="88" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--tutor-ink)">{es ? '×(−1) ⇄ espejo respecto al 0' : '×(−1) ⇄ mirror across 0'}</text>
      {/* Bottom reflected line */}
      <line x1="22" y1="122" x2="438" y2="122" stroke={INK} strokeWidth="2" />
      {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map(v => <g key={'b' + v}>
        <line x1={x(v)} y1="117" x2={x(v)} y2="127" stroke={INK} strokeWidth={v === 0 ? 2.4 : 1.2} />
        {v % 2 === 0 && <text x={x(v)} y="142" textAnchor="middle" fontSize="12" fill={MUT}>{v < 0 ? `−${-v}` : v}</text>}
      </g>)}
      <circle cx={x(-2)} cy="122" r="7" fill={ACC} />
      <circle cx={x(-4)} cy="122" r="7" fill={AMB} />
      <text x="230" y="160" textAnchor="middle" fontSize="14" fontWeight="700" fill={BAD}>−2 &gt; −4 <tspan fill={MUT} fontWeight="500">{es ? '(¡ahora −2 está a la derecha!)' : '(now −2 sits to the right!)'}</tspan></text>
    </svg>
  }
  // compound: -2 < x <= 5
  const x = (v: number) => 36 + ((v + 4) / 11) * 388
  return <svg viewBox="0 0 460 110" className="lvis-svg" role="img" aria-label={es ? 'Intervalo compuesto −2 < x ≤ 5: abierto en −2, cerrado en 5' : 'Compound interval −2 < x ≤ 5: open at −2, closed at 5'}>
    <rect x={x(-2)} y="54" width={x(5) - x(-2)} height="12" fill={ACC} opacity="0.35" />
    <line x1="18" y1="60" x2="442" y2="60" stroke={INK} strokeWidth="2.2" />
    {[-4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7].map(v => <g key={v}>
      <line x1={x(v)} y1="54" x2={x(v)} y2="66" stroke={INK} strokeWidth={v === 0 ? 2.4 : 1.3} />
      <text x={x(v)} y="86" textAnchor="middle" fontSize="12.5" fill={v === -2 || v === 5 ? INK : MUT} fontWeight={v === -2 || v === 5 ? 700 : 400}>{v < 0 ? `−${-v}` : v}</text>
    </g>)}
    <circle cx={x(-2)} cy="60" r="7" fill="var(--card)" stroke={AMB} strokeWidth="3" />
    <circle cx={x(5)} cy="60" r="7" fill={ACC} stroke={ACC} strokeWidth="3" />
    <text x={x(-2)} y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill={AMB}>{es ? 'abierto' : 'open'}</text>
    <text x={x(5)} y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill={ACC}>{es ? 'cerrado' : 'closed'}</text>
    <text x={(x(-2) + x(5)) / 2} y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={GOOD}>{es ? 'Ambos a la vez (ej. 0 ✓)' : 'Both bounds hold (e.g. 0 ✓)'}</text>
    <text x={x(-3.5)} y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill={BAD}>−4 ✗</text>
    <text x={x(6.5)} y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill={BAD}>6 ✗</text>
  </svg>
}

function Diagram({ variant, lang }: { variant: Extract<LearnGraphic, { kind: 'diagram' }>['variant']; lang: Lang }) {
  const es = lang === 'es'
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
          <path d={`M${b.x + b.w / 2} 46 v16 m0 0 l-4 -5 m4 5 l4 -5`} stroke={b.col} strokeWidth="2" fill="none" />
          <rect x={b.x} y="68" width={b.w} height="38" rx="8" fill={b.fill} stroke={b.col} strokeWidth="2" />
          <text x={b.x + b.w / 2} y="93" textAnchor="middle" fontSize="20" fontWeight="700" fill={b.col}>{b.bot}</text>
        </g>)}
      </svg>
    case 'sub-order':
      return <svg viewBox="0 0 460 118" className="lvis-svg" role="img" aria-label={es ? '«5 menos que un número» invierte el orden a x − 5, no 5 − x' : '"5 less than a number" reverses order to x − 5, not 5 − x'}>
        <rect x="26" y="10" width="90" height="32" rx="7" fill="var(--accent2-soft)" stroke={AMB} strokeWidth="1.8" />
        <text x="71" y="31" textAnchor="middle" fontSize="16" fontWeight="700" fill={AMB}>5</text>
        <text x="166" y="31" textAnchor="middle" fontSize="14" fontWeight="600" fill={MUT}>{es ? 'menos que' : 'less than'}</text>
        <rect x="216" y="10" width="128" height="32" rx="7" fill="var(--accent-soft)" stroke={ACC} strokeWidth="1.8" />
        <text x="280" y="31" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={ACC}>{es ? 'un número (x)' : 'a number (x)'}</text>
        <path d="M268 42 C240 62 120 56 100 74" fill="none" stroke={ACC} strokeWidth="2.2" />
        <path d="M84 42 C110 62 216 58 232 74" fill="none" stroke={AMB} strokeWidth="2.2" />
        <rect x="64" y="76" width="204" height="34" rx="8" fill="var(--good-soft)" stroke={GOOD} strokeWidth="2" />
        <text x="166" y="99" textAnchor="middle" fontSize="17" fontWeight="700" fill={GOOD}>x − 5  ✓</text>
        <rect x="292" y="76" width="142" height="34" rx="8" fill="var(--bad-soft)" stroke={BAD} strokeWidth="1.8" />
        <text x="363" y="99" textAnchor="middle" fontSize="16" fontWeight="700" fill={BAD}>{es ? 'NO 5 − x ✗' : 'NOT 5 − x ✗'}</text>
      </svg>
    case 'quadrants':
      return <svg viewBox="0 0 460 200" className="lvis-svg" role="img" aria-label={es ? 'Los cuatro cuadrantes y puntos sobre los ejes' : 'The four quadrants and points on the axes'}>
        <line x1="28" y1="102" x2="432" y2="102" stroke={INK} strokeWidth="2.2" />
        <line x1="230" y1="12" x2="230" y2="190" stroke={INK} strokeWidth="2.2" />
        <text x="438" y="106" fontSize="14" fontWeight="700" fill={INK}>x</text>
        <text x="238" y="20" fontSize="14" fontWeight="700" fill={INK}>y</text>
        {/* Quadrant cards tucked neatly into corners */}
        <rect x="30" y="18" width="118" height="44" rx="7" fill="var(--surface-2)" />
        <text x="89" y="38" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={INK}>II  (−, +)</text>
        <text x="89" y="54" textAnchor="middle" fontSize="11.5" fill={MUT}>{es ? 'izq, arriba' : 'left, up'}</text>
        <rect x="312" y="18" width="118" height="44" rx="7" fill="var(--accent-soft)" />
        <text x="371" y="38" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={ACC}>I  (+, +)</text>
        <text x="371" y="54" textAnchor="middle" fontSize="11.5" fill={MUT}>{es ? 'der, arriba' : 'right, up'}</text>
        <rect x="30" y="138" width="118" height="44" rx="7" fill="var(--surface-2)" />
        <text x="89" y="158" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={INK}>III  (−, −)</text>
        <text x="89" y="174" textAnchor="middle" fontSize="11.5" fill={MUT}>{es ? 'izq, abajo' : 'left, down'}</text>
        <rect x="312" y="138" width="118" height="44" rx="7" fill="var(--surface-2)" />
        <text x="371" y="158" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={INK}>IV  (+, −)</text>
        <text x="371" y="174" textAnchor="middle" fontSize="11.5" fill={MUT}>{es ? 'der, abajo' : 'right, down'}</text>
        {/* Highlighted axis points with clean space */}
        <circle cx="230" cy="102" r="4.5" fill={INK} />
        <text x="220" y="118" textAnchor="end" fontSize="11.5" fill={MUT}>(0, 0)</text>
        <circle cx="338" cy="102" r="6" fill={AMB} />
        <text x="338" y="88" textAnchor="middle" fontSize="12" fontWeight="700" fill={AMB}>(4, 0) · y = 0</text>
        <circle cx="230" cy="54" r="6" fill={ACC} />
        <text x="242" y="58" textAnchor="start" fontSize="12" fontWeight="700" fill={ACC}>(0, 3) · x = 0</text>
      </svg>
    case 'slopes':
      return <svg viewBox="0 0 460 128" className="lvis-svg" role="img" aria-label={es ? 'Cuatro tipos de pendiente: positiva, negativa, cero e indefinida' : 'Four slope types: positive, negative, zero, and undefined'}>
        {[
          { x: 10, t: es ? 'Positiva' : 'Positive', sub: 'm > 0', col: ACC, p: 'M24 72 L86 24' },
          { x: 122, t: es ? 'Negativa' : 'Negative', sub: 'm < 0', col: AMB, p: 'M24 24 L86 72' },
          { x: 234, t: es ? 'Cero' : 'Zero', sub: 'm = 0', col: GOOD, p: 'M20 48 L90 48' },
          { x: 346, t: es ? 'Indefinida' : 'Undefined', sub: es ? 'subida / 0' : 'rise / 0', col: BAD, p: 'M55 18 L55 78' },
        ].map((g, i) => <g key={i} transform={`translate(${g.x}, 6)`}>
          <rect width="104" height="114" rx="8" fill="var(--card)" stroke="var(--line)" strokeWidth="1.5" />
          <line x1="14" y1="48" x2="96" y2="48" stroke="var(--line)" strokeWidth="1.2" />
          <line x1="55" y1="14" x2="55" y2="82" stroke="var(--line)" strokeWidth="1.2" />
          <path d={g.p} stroke={g.col} strokeWidth="3.5" strokeLinecap="round" />
          <text x="52" y="96" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={INK}>{g.t}</text>
          <text x="52" y="110" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={g.col}>{g.sub}</text>
        </g>)}
      </svg>
    case 'slope-int':
      return <svg viewBox="0 0 460 124" className="lvis-svg" role="img" aria-label={es ? 'Anatomía de y = 3x − 4: pendiente 3, intercepto en y es −4' : 'Anatomy of y = 3x − 4: slope 3, y-intercept −4'}>
        <text x="150" y="54" fontSize="28" fontWeight="700" fill={INK}>y  = </text>
        <rect x="212" y="24" width="38" height="38" rx="8" fill="var(--accent-soft)" stroke={ACC} strokeWidth="2" />
        <text x="231" y="52" textAnchor="middle" fontSize="28" fontWeight="700" fill={ACC}>3</text>
        <text x="258" y="54" fontSize="28" fontWeight="700" fill={INK}>x</text>
        <rect x="282" y="24" width="60" height="38" rx="8" fill="var(--accent2-soft)" stroke={AMB} strokeWidth="2" />
        <text x="312" y="52" textAnchor="middle" fontSize="28" fontWeight="700" fill={AMB}>− 4</text>
        <path d="M231 64 L166 90" stroke={ACC} strokeWidth="2" />
        <path d="M312 64 L350 90" stroke={AMB} strokeWidth="2" />
        <text x="148" y="106" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={ACC}>{es ? 'Pendiente m = 3 (tasa)' : 'Slope m = 3 (rate)'}</text>
        <text x="352" y="106" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={AMB}>{es ? 'Intercepto b = −4 (con signo)' : 'y-intercept b = −4 (keep sign)'}</text>
      </svg>
    case 'table-rate':
      return <svg viewBox="0 0 460 122" className="lvis-svg" role="img" aria-label={es ? 'Tabla donde x salta +2 e y salta +4, dando pendiente 4/2 = 2' : 'Table where x jumps +2 and y jumps +4, giving slope 4/2 = 2'}>
        {/* Table */}
        <rect x="20" y="34" width="236" height="58" rx="7" fill="var(--card)" stroke="var(--line)" strokeWidth="1.5" />
        <line x1="20" y1="63" x2="256" y2="63" stroke="var(--line)" strokeWidth="1.5" />
        {[64, 128, 192].map(lx => <line key={lx} x1={lx} y1="34" x2={lx} y2="92" stroke="var(--line)" strokeWidth="1.5" />)}
        <text x="42" y="54" textAnchor="middle" fontSize="14" fontWeight="700" fill={ACC}>x</text>
        <text x="42" y="83" textAnchor="middle" fontSize="14" fontWeight="700" fill={AMB}>y</text>
        {[['0', '2'], ['2', '6'], ['4', '10']].map(([xv, yv], i) => <g key={i}>
          <text x={96 + i * 64} y="54" textAnchor="middle" fontSize="15" fontWeight="600" fill={INK}>{xv}</text>
          <text x={96 + i * 64} y="83" textAnchor="middle" fontSize="15" fontWeight="600" fill={INK}>{yv}</text>
        </g>)}
        {/* Brackets */}
        <path d="M96 32 Q128 12 160 32" fill="none" stroke={ACC} strokeWidth="2.2" />
        <text x="128" y="16" textAnchor="middle" fontSize="13" fontWeight="700" fill={ACC}>+2</text>
        <path d="M96 94 Q128 114 160 94" fill="none" stroke={AMB} strokeWidth="2.2" />
        <text x="128" y="116" textAnchor="middle" fontSize="13" fontWeight="700" fill={AMB}>+4</text>
        {/* Slope box */}
        <path d="M266 63 h20 m0 0 l-5 -5 m5 5 l-5 5" stroke={INK} strokeWidth="2" fill="none" />
        <rect x="294" y="32" width="150" height="62" rx="8" fill="var(--accent-soft)" stroke={ACC} strokeWidth="2" />
        <text x="369" y="58" textAnchor="middle" fontSize="15" fontWeight="700" fill={INK}>m = +4 / +2 = 2</text>
        <text x="369" y="80" textAnchor="middle" fontSize="12.5" fontWeight="600" fill={ACC}>{es ? 'b = 2 (en x = 0)' : 'b = 2 (at x = 0)'}</text>
      </svg>
    case 'sys-cases':
      return <svg viewBox="0 0 460 130" className="lvis-svg" role="img" aria-label={es ? 'Tres casos de un sistema: 1 solución, sin solución o infinitas soluciones' : 'Three system outcomes: 1 solution, no solution, or infinite solutions'}>
        {[
          { x: 10, t: es ? '1 solución' : '1 solution', sub: es ? 'distinta m' : 'different m', col: ACC, l1: 'M22 72 L116 20', l2: 'M22 26 L116 74', dot: [69, 46] as [number, number] },
          { x: 162, t: es ? 'Sin solución' : 'No solution', sub: es ? 'paralelas (m = m)' : 'parallel (same m)', col: BAD, l1: 'M22 68 L116 20', l2: 'M22 86 L116 38', dot: null },
          { x: 314, t: es ? 'Infinitas' : 'Infinite', sub: es ? 'misma recta' : 'same line', col: GOOD, l1: 'M22 74 L116 22', l2: 'M22 74 L116 22', dot: null, same: true },
        ].map((g, i) => <g key={i} transform={`translate(${g.x}, 6)`}>
          <rect width="136" height="118" rx="8" fill="var(--card)" stroke="var(--line)" strokeWidth="1.5" />
          <path d={g.l1} stroke={ACC} strokeWidth={g.same ? 6 : 3} strokeLinecap="round" opacity={g.same ? 0.4 : 1} />
          <path d={g.l2} stroke={g.same ? GOOD : AMB} strokeWidth="2.8" strokeLinecap="round" strokeDasharray={g.same ? '6 4' : undefined} />
          {g.dot && <circle cx={g.dot[0]} cy={g.dot[1]} r="5.5" fill={GOOD} stroke="var(--card)" strokeWidth="2" />}
          <text x="68" y="96" textAnchor="middle" fontSize="13" fontWeight="700" fill={g.col}>{g.t}</text>
          <text x="68" y="111" textAnchor="middle" fontSize="11.5" fill={MUT}>{g.sub}</text>
        </g>)}
      </svg>
    case 'breakeven':
      return <svg viewBox="0 0 460 144" className="lvis-svg" role="img" aria-label={es ? 'Equilibrio de dos planes en 400 minutos y $70' : 'Break-even of two plans at 400 minutes and $70'}>
        <rect x="44" y="16" width="186" height="96" fill="var(--accent-soft)" opacity="0.45" />
        <rect x="230" y="16" width="196" height="96" fill="var(--accent2-soft)" opacity="0.45" />
        <line x1="44" y1="112" x2="426" y2="112" stroke={INK} strokeWidth="2" />
        <line x1="44" y1="16" x2="44" y2="112" stroke={INK} strokeWidth="2" />
        <line x1="230" y1="16" x2="230" y2="112" stroke={MUT} strokeWidth="1.5" strokeDasharray="4 4" />
        {/* Plan A: starts lower (y=88), steeper -> crosses (230, 56) -> ends high (426, 22) */}
        <path d="M44 88 L426 22" stroke={ACC} strokeWidth="3" />
        {/* Plan B: starts higher (y=72), flatter -> crosses (230, 56) -> ends lower (426, 40) */}
        <path d="M44 72 L426 40" stroke={AMB} strokeWidth="3" />
        <circle cx="230" cy="56" r="6.5" fill={GOOD} stroke="var(--card)" strokeWidth="2" />
        <text x="136" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={ACC}>{es ? 'Plan A más barato' : 'Plan A cheaper'}</text>
        <text x="328" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={AMB}>{es ? 'Plan B más barato' : 'Plan B cheaper'}</text>
        <text x="230" y="132" textAnchor="middle" fontSize="13" fontWeight="700" fill={GOOD}>{es ? 'Equilibrio: 400 min ($70)' : 'Break-even: 400 min ($70)'}</text>
      </svg>
    case 'exp-expand':
      return <svg viewBox="0 0 460 124" className="lvis-svg" role="img" aria-label={es ? 'Expansión de x² · x³ = x⁵ y x⁷ / x⁴ = x³' : 'Expanding x² · x³ = x⁵ and x⁷ / x⁴ = x³'}>
        {/* Top: product expansion */}
        <text x="20" y="32" fontSize="15" fontWeight="700" fill={INK}>x² · x³  =</text>
        <rect x="98" y="12" width="76" height="28" rx="6" fill="var(--accent-soft)" stroke={ACC} strokeWidth="1.5" />
        <text x="136" y="31" textAnchor="middle" fontSize="15" fontWeight="700" fill={ACC}>x · x</text>
        <text x="184" y="32" textAnchor="middle" fontSize="16" fontWeight="700" fill={INK}>·</text>
        <rect x="194" y="12" width="110" height="28" rx="6" fill="var(--accent2-soft)" stroke={AMB} strokeWidth="1.5" />
        <text x="249" y="31" textAnchor="middle" fontSize="15" fontWeight="700" fill={AMB}>x · x · x</text>
        <text x="318" y="32" fontSize="16" fontWeight="700" fill={INK}>=  x⁵</text>
        <text x="368" y="31" fontSize="12.5" fontWeight="600" fill={MUT}>(2 + 3 = 5)</text>
        {/* Bottom: quotient cancellation */}
        <text x="20" y="92" fontSize="15" fontWeight="700" fill={INK}>x⁷ / x⁴  =</text>
        {[0, 1, 2, 3].map(i => <g key={i}>
          <text x={112 + i * 26} y="80" textAnchor="middle" fontSize="14" fill={MUT}>x</text>
          <text x={112 + i * 26} y="106" textAnchor="middle" fontSize="14" fill={MUT}>x</text>
          <line x1={104 + i * 26} y1="108" x2={120 + i * 26} y2="68" stroke={BAD} strokeWidth="1.8" opacity="0.7" />
        </g>)}
        {[4, 5, 6].map(i => <text key={i} x={112 + i * 26} y="80" textAnchor="middle" fontSize="15" fontWeight="700" fill={ACC}>x</text>)}
        <line x1="98" y1="88" x2="284" y2="88" stroke={INK} strokeWidth="1.6" />
        <text x="300" y="93" fontSize="16" fontWeight="700" fill={ACC}>=  x³</text>
        <text x="358" y="92" fontSize="12.5" fontWeight="600" fill={MUT}>(7 − 4 = 3)</text>
      </svg>
    case 'area':
      return <svg viewBox="0 0 460 144" className="lvis-svg" role="img" aria-label={es ? 'Modelo de área para (x + 2)(x + 3) = x² + 5x + 6' : 'Area model for (x + 2)(x + 3) = x² + 5x + 6'}>
        <text x="122" y="20" textAnchor="middle" fontSize="15" fontWeight="700" fill={ACC}>x</text>
        <text x="220" y="20" textAnchor="middle" fontSize="15" fontWeight="700" fill={AMB}>+ 3</text>
        <text x="58" y="58" textAnchor="middle" fontSize="15" fontWeight="700" fill={ACC}>x</text>
        <text x="54" y="106" textAnchor="middle" fontSize="15" fontWeight="700" fill={AMB}>+ 2</text>
        <rect x="74" y="28" width="96" height="48" fill="var(--info-soft)" stroke={INK} strokeWidth="1.5" />
        <text x="122" y="57" textAnchor="middle" fontSize="16" fontWeight="700" fill={INK}>x²</text>
        <rect x="170" y="28" width="96" height="48" fill="var(--accent-soft)" stroke={INK} strokeWidth="1.5" />
        <text x="218" y="57" textAnchor="middle" fontSize="16" fontWeight="700" fill={ACC}>3x</text>
        <rect x="74" y="76" width="96" height="48" fill="var(--accent-soft)" stroke={INK} strokeWidth="1.5" />
        <text x="122" y="105" textAnchor="middle" fontSize="16" fontWeight="700" fill={ACC}>2x</text>
        <rect x="170" y="76" width="96" height="48" fill="var(--accent2-soft)" stroke={INK} strokeWidth="1.5" />
        <text x="218" y="105" textAnchor="middle" fontSize="16" fontWeight="700" fill={AMB}>6</text>
        {/* Summary beside box */}
        <text x="286" y="54" fontSize="14.5" fontWeight="700" fill={INK}>(x + 2)(x + 3)</text>
        <text x="286" y="78" fontSize="14" fill={MUT}>= x² + 3x + 2x + 6</text>
        <text x="286" y="104" fontSize="16" fontWeight="700" fill={ACC}>= x² + 5x + 6</text>
        <text x="286" y="124" fontSize="12" fill={MUT}>{es ? 'Suma: 2 + 3 = 5 · Producto: 2 × 3 = 6' : 'Sum: 2 + 3 = 5 · Product: 2 × 3 = 6'}</text>
      </svg>
  }
}

export default function LearnVisual({ graphic, lang }: { graphic: LearnGraphic; lang: Lang }) {
  return <figure className="lvis">
    {graphic.title && <figcaption className="lvis-head"><MathText text={graphic.title[lang]} /></figcaption>}
    {graphic.kind === 'ladder' && <Ladder steps={graphic.steps} check={graphic.check} lang={lang} />}
    {graphic.kind === 'compare' && <div className="lvis-cols">
      {graphic.cols.map((col, i) => <div key={i} className={`lvis-col ${col.tone ?? 'accent'}`}>
        <p className="lvis-colhead"><MathText text={col.heading[lang]} /></p>
        <Ladder steps={col.steps} lang={lang} />
        {col.footer && <p className="lvis-foot"><MathText text={col.footer[lang]} /></p>}
      </div>)}
    </div>}
    {graphic.kind === 'arcs' && <Arcs {...graphic} lang={lang} />}
    {graphic.kind === 'numline' && <NumLine variant={graphic.variant} lang={lang} />}
    {graphic.kind === 'diagram' && <Diagram variant={graphic.variant} lang={lang} />}
  </figure>
}
