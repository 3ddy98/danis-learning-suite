import type { Lang, Lesson } from '../types'
import MathText from './MathText'
import { Plane, Line, Label, LineLabel, RiseRunLabels } from './interactive/Graph'
import { BalanceSvg } from './interactive/Balance'
import { AreaModel } from './interactive/Tiles'
import { gx, gy, useNarrow } from './interactive/util'
import { fmt, labelStep } from '../interactiveLogic'

/**
 * Reference graphic for every lesson — a labeled SVG the learner can keep in view
 * while reading, playing, or answering the quiz. Each skill maps to a diagram
 * configured from that lesson's own numbers and example.
 */
const CAPTIONS: Record<string, { en: string; es: string }> = {
  'algebra-everyday': { en: 'The translation habit. A real situation, the unknown named, then the same sentence written in symbols.', es: 'El hábito de traducir. Una situación real, la incógnita nombrada y la misma frase escrita en símbolos.' },
  'integers-number-line': { en: 'Positions and distance on the number line. Farther right = greater; distance from 0 is absolute value.', es: 'Posiciones y distancia en la recta. Más a la derecha = mayor; la distancia desde 0 es el valor absoluto.' },
  'order-of-operations': { en: 'The PEMDAS ladder. Work top to bottom; × and ÷ (then + and −) go left to right.', es: 'La escalera PEMDAS. Trabaja de arriba abajo; × y ÷ (luego + y −) van de izquierda a derecha.' },
  'variables-expressions': { en: 'A plan is a starting fee plus a rate. Substitute g to get the cost.', es: 'Un plan es tarifa inicial más tasa. Sustituye g para obtener el costo.' },
  'like-terms-distributive': { en: 'The factor outside multiplies every tile inside each group.', es: 'El factor de fuera multiplica cada ficha dentro de cada grupo.' },
  'one-step-equations': { en: 'Keep the balance level — undo the +7 on both sides to free x.', es: 'Mantén la balanza nivelada: deshaz el +7 en ambos lados para liberar x.' },
  'two-step-equations': { en: 'Unwrap in reverse — remove the +5 first, then split the 3 groups.', es: 'Desenvuelve en reversa: quita primero el +5, luego divide los 3 grupos.' },
  'multi-step-equations': { en: 'Gather all x on one side of the balance first, then isolate.', es: 'Reúne toda x en un lado de la balanza primero, luego aísla.' },
  'equation-word-problems': { en: 'The four translation steps, words → symbols → solve → sentence.', es: 'Los cuatro pasos de traducción, palabras → símbolos → resolver → frase.' },
  'graph-inequalities': { en: 'Open circle = excluded, closed = included; shade every solution.', es: 'Círculo abierto = excluido, cerrado = incluido; sombrea cada solución.' },
  'solve-inequalities': { en: 'Dividing by a negative flips the arrow. Check a test value afterwards.', es: 'Dividir por un negativo invierte la flecha. Comprueba con un valor después.' },
  'compound-inequalities': { en: 'The overlap between the two ends — both conditions at once.', es: 'La intersección entre los dos extremos: ambas condiciones a la vez.' },
  'inequality-word-problems': { en: 'The budget ceiling. Stay on or under the line; whole items round down.', es: 'El techo del presupuesto. Mantente en la línea o debajo; los artículos enteros redondean hacia abajo.' },
  'coordinate-plane': { en: '(x, y) = right/left first, then up/down, starting from the origin (0, 0).', es: '(x, y) = primero derecha/izquierda, luego arriba/abajo, desde el origen (0, 0).' },
  'slope': { en: 'Slope is the rise over the run between two points on the line.', es: 'La pendiente es la subida entre el avance entre dos puntos de la recta.' },
  'slope-intercept': { en: 'Start at b on the y-axis, then climb by the slope m each step.', es: 'Empieza en b sobre el eje y, luego sube según la pendiente m en cada paso.' },
  'writing-equations': { en: 'Read the rate from the table’s pattern, and b from where x = 0.', es: 'Lee la tasa del patrón de la tabla y b desde donde x = 0.' },
  'systems-graphing': { en: 'The crossing point is the one (x, y) that satisfies both lines.', es: 'El punto de cruce es el (x, y) que cumple ambas rectas.' },
  'substitution': { en: 'Swap y for its equal expression, then one unknown remains.', es: 'Cambia y por su expresión equivalente y queda una sola incógnita.' },
  'elimination': { en: 'Add the equations so matching opposites cancel out.', es: 'Suma las ecuaciones para que los opuestos correspondientes se cancelen.' },
  'systems-word-problems': { en: 'The break-even point, where both plans cost exactly the same.', es: 'El punto de equilibrio, donde ambos planes cuestan exactamente lo mismo.' },
  'exponent-rules': { en: 'Growth multiplies by the same factor every step — exponents count the repeats.', es: 'El crecimiento multiplica por el mismo factor en cada paso; los exponentes cuentan las repeticiones.' },
  'polynomials': { en: 'The rectangle area model — every side term times every other side term.', es: 'El modelo de área del rectángulo: cada término de un lado por cada término del otro.' },
  'factor-gcf': { en: 'Pull the shared factor out front; what remains stays inside.', es: 'Saca el factor común al frente; lo que queda permanece dentro.' },
  'factor-trinomials': { en: 'The rectangle’s sides are the factors; their areas rebuild the trinomial.', es: 'Los lados del rectángulo son los factores; sus áreas reconstruyen el trinomio.' },
}

const ACC = 'var(--accent)', AMB = 'var(--accent2)'

function NumberLine({ min, max, marks, shadeFrom, shadeTo }: { min: number; max: number; marks: { v: number; label: string; closed?: boolean; color?: string }[]; shadeFrom?: number; shadeTo?: number }) {
  const narrow = useNarrow(), W = narrow ? 300 : 400
  const x = (v: number) => 26 + ((v - min) / (max - min)) * (W - 52)
  const step = labelStep(min, max, narrow)
  return <svg viewBox={`0 0 ${W} 96`} className="figsvg ia-svg ia-nl" role="img">
    {shadeFrom !== undefined && shadeTo !== undefined && <rect x={x(shadeFrom)} y="44" width={x(shadeTo) - x(shadeFrom)} height="12" fill={ACC} opacity="0.35" />}
    <line x1="8" y1="50" x2={W - 8} y2="50" stroke="var(--ink)" strokeWidth="2.5" /><path d={`M${W - 8} 50 l-10 -5 v10 z M8 50 l10 -5 v10 z`} fill="var(--ink)" />
    {Array.from({ length: max - min + 1 }, (_, i) => min + i).map(v => <g key={v}><line x1={x(v)} y1="44" x2={x(v)} y2="56" stroke="var(--ink)" strokeWidth={v === 0 ? 2.5 : 1.5} />{v % step === 0 && <text x={x(v)} y="80" textAnchor="middle" fontSize="15" fill="var(--ink)">{fmt(v)}</text>}</g>)}
    {marks.map((m, i) => <g key={i}><circle cx={x(m.v)} cy="50" r="8" fill={m.closed === false ? 'var(--card)' : (m.color || ACC)} stroke={m.color || ACC} strokeWidth="3" /><Label x={x(m.v)} y={30} anchor="middle" color={m.color || ACC}>{m.label}</Label></g>)}
  </svg>
}

function Graph({ lines, point, riseRun, table, yScale, lang }: { lines: { m: number; b: number; color?: string; label: string; at?: number }[]; point?: { x: number; y: number; label: string; pos?: 'left' | 'below' | 'upleft' | 'upright' }; riseRun?: boolean; table?: boolean; yScale?: number; lang: Lang }) {
  const l0 = lines[0], es = lang === 'es'
  return <Plane yScale={yScale} label={lines.map(l => l.label).join(', ') || (point?.label ?? '')} lines={<>
    {lines.map((l, i) => <Line key={i} m={l.m} b={l.b} color={l.color || ACC} />)}
    {riseRun && <path d={`M${gx(0)} ${gy(l0.b)} H${gx(1)} V${gy(l0.b + l0.m)}`} stroke={AMB} strokeWidth="3" fill="none" />}
  </>}>
    {lines.map((l, i) => <LineLabel key={i} m={l.m} b={l.b} at={l.at} color={l.color || ACC} text={l.label} />)}
    {riseRun && <RiseRunLabels m={l0.m} b={l0.b} es={es} />}
    {point && <g><circle cx={gx(point.x)} cy={gy(point.y)} r="7" fill={AMB} stroke="var(--card)" strokeWidth="2" /><Label x={gx(point.x) + ({ left: -12, upleft: -12, below: 0, upright: 12 }[point.pos!] ?? 12)} y={gy(point.y) + ({ left: 6, upleft: -10, below: 30, upright: -8 }[point.pos!] ?? 20)} anchor={point.pos === 'below' ? 'middle' : point.pos === 'left' || point.pos === 'upleft' ? 'end' : 'start'} color={AMB}>{point.label}</Label></g>}
    {table && <g fontSize="16"><rect x="24" y="24" width="130" height="84" rx="4" fill="var(--card)" stroke="var(--line)" />{[['x', '0', '1', '2'], ['y', '10', '25', '40']].map((r, ri) => r.map((c, ci) => <text key={ri + '-' + ci} x={36 + ci * 34} y={54 + ri * 34} fontWeight={ci === 0 ? 700 : 400} fill="var(--ink)">{c}</text>))}<Label x={24} y={132} color={AMB}>{es ? '+15 por paso' : '+15 each step'}</Label></g>}
  </Plane>
}

interface FlowStep { title: string; body: string }
// Sequence graphic: the numbered step title sits ABOVE its bubble; the bubble holds only the step's content.
function Flow({ steps }: { steps: FlowStep[] }) {
  const ROW = 84
  return <svg viewBox={`0 0 400 ${steps.length * ROW}`} className="figsvg ia-svg" role="img">
    {steps.map((s, i) => <g key={i}>
      <text x="200" y={18 + i * ROW} textAnchor="middle" fontSize="16" fontWeight="700" fill={AMB}>{`${i + 1}. ${s.title}`}</text>
      <rect x="6" y={28 + i * ROW} width="388" height="42" rx="7" fill={i === steps.length - 1 ? 'var(--accent-soft)' : 'var(--paper)'} stroke={ACC} strokeWidth="1.8" />
      <text x="200" y={55 + i * ROW} textAnchor="middle" fontSize="16" fontWeight={i === steps.length - 1 ? 700 : 500} fill="var(--ink)">{s.body}</text>
      {i < steps.length - 1 && <path d={`M200 ${71 + i * ROW} v10 m0 0 l-5 -6 m5 6 l5 -6`} stroke={AMB} strokeWidth="2.5" fill="none" />}
    </g>)}
  </svg>
}

function Tiles({ groups, groupLabel, result }: { groups: number; groupLabel: string; result: string }) {
  return <svg viewBox="0 0 400 140" className="figsvg ia-svg" role="img">
    {Array.from({ length: groups }, (_, g) => <g key={g}><rect x={10 + g * 130} y="10" width="120" height="78" rx="7" fill="var(--paper)" stroke="var(--line)" /><rect x={22 + g * 130} y="20" width="34" height="58" rx="3" fill="var(--accent-soft)" stroke={ACC} strokeWidth="1.5" /><text x={39 + g * 130} y="55" textAnchor="middle" fontSize="16" fontWeight="700" fontStyle="italic" fill="var(--ink)">x</text>{[0, 1].map(u => <g key={u}><rect x={64 + g * 130 + u * 30} y="20" width="26" height="26" rx="3" fill="var(--accent2-soft)" stroke={AMB} strokeWidth="1.5" /><text x={77 + g * 130 + u * 30} y="38" textAnchor="middle" fontSize="15" fill="var(--ink)">1</text></g>)}<text x={70 + g * 130} y="108" textAnchor="middle" fontSize="16" fill="var(--ink)">{groupLabel}</text></g>)}
    <text x="200" y="134" textAnchor="middle" fontSize="17" fontWeight="700" fill={ACC}>{result}</text>
  </svg>
}

export default function LessonFigure({ lesson, lang }: { lesson: Lesson; lang: Lang }) {
  const skill = lesson.skill; const p = lesson.interactive.params as Record<string, number>
  let fig: React.ReactNode
  switch (skill) {
    case 'algebra-everyday': fig = <Flow steps={lang === 'es'
      ? [{ title: 'La situación real', body: '«Cada uno paga lo mismo; entre 4 cubrimos $86»' }, { title: 'Nombra la incógnita', body: 'x = lo que paga cada persona' }, { title: 'La misma frase en símbolos', body: '4x = 86' }, { title: 'Resuelve y responde', body: 'x = $21.50 por persona' }]
      : [{ title: 'The real situation', body: '"Each of us pays the same; 4 of us cover $86"' }, { title: 'Name the unknown', body: 'x = what each person pays' }, { title: 'The same sentence in symbols', body: '4x = 86' }, { title: 'Solve & answer', body: 'x = $21.50 per person' }]} />; break
    case 'integers-number-line': fig = <NumberLine min={-8} max={8} marks={[{ v: -4, label: '−4' }, { v: 7, label: '|−7| = 7', color: AMB }, { v: -7, label: '−7', color: AMB }]} />; break
    case 'order-of-operations': fig = <Flow steps={lang === 'es'
      ? [{ title: 'Paréntesis', body: 'Resuelve primero lo que está dentro de ( )' }, { title: 'Exponentes', body: 'Evalúa potencias como 2² = 4' }, { title: 'Multiplicar / Dividir', body: 'De izquierda a derecha →' }, { title: 'Sumar / Restar', body: 'De izquierda a derecha →' }]
      : [{ title: 'Parentheses', body: 'Solve inside ( ) first' }, { title: 'Exponents', body: 'Evaluate powers such as 2² = 4' }, { title: 'Multiply / Divide', body: 'Work left to right →' }, { title: 'Add / Subtract', body: 'Work left to right →' }]} />; break
    case 'variables-expressions': fig = <Flow steps={lang === 'es'
      ? [{ title: 'La expresión', body: '50 + 0.10g' }, { title: 'Sustituye el valor', body: 'g = 20 → 50 + 0.10(20)' }, { title: 'Evalúa', body: '= $52' }]
      : [{ title: 'The expression', body: '50 + 0.10g' }, { title: 'Substitute the value', body: 'g = 20 → 50 + 0.10(20)' }, { title: 'Evaluate', body: '= $52' }]} />; break
    case 'like-terms-distributive': fig = <Tiles groups={3} groupLabel="x + 2" result="3(x + 2) = 3x + 6" />; break
    case 'one-step-equations': fig = <BalanceSvg left={['x', '7']} right={['15']} label={lang === 'es' ? 'Balanza: x + 7 = 15' : 'Balance scale: x + 7 = 15'} />; break
    case 'two-step-equations': fig = <Flow steps={lang === 'es'
      ? [{ title: 'El problema', body: '3x + 5 = 20' }, { title: 'Resta 5 en ambos lados', body: '3x = 15' }, { title: 'Divide entre 3 en ambos lados', body: 'x = 5' }]
      : [{ title: 'The problem', body: '3x + 5 = 20' }, { title: 'Subtract 5 from both sides', body: '3x = 15' }, { title: 'Divide both sides by 3', body: 'x = 5' }]} />; break
    case 'multi-step-equations': fig = <BalanceSvg left={['5x', '3']} right={['3x', '11']} label={lang === 'es' ? 'Balanza: 5x + 3 = 3x + 11' : 'Balance scale: 5x + 3 = 3x + 11'} />; break
    case 'equation-word-problems': fig = <Flow steps={lang === 'es'
      ? [{ title: 'Nombra la incógnita', body: 'Sea x = el número buscado' }, { title: 'Traduce las frases', body: '«el doble más 5» → 2x + 5' }, { title: 'Iguala y resuelve', body: '2x + 5 = 21 → x = 8' }, { title: 'Responde en una frase', body: '«El número es 8»' }]
      : [{ title: 'Name the unknown', body: 'Let x = the number you need' }, { title: 'Translate the phrases', body: '"twice a number plus 5" → 2x + 5' }, { title: 'Set equal & solve', body: '2x + 5 = 21 → x = 8' }, { title: 'Answer in a sentence', body: '"The number is 8"' }]} />; break
    case 'graph-inequalities': fig = <NumberLine min={-2} max={8} shadeFrom={3} shadeTo={8} marks={[{ v: 3, label: 'x > 3', closed: false }]} />; break
    case 'solve-inequalities': fig = <NumberLine min={-8} max={4} shadeFrom={-5} shadeTo={4} marks={[{ v: -5, label: 'x > −5', closed: false, color: AMB }]} />; break
    case 'compound-inequalities': fig = <NumberLine min={-6} max={6} shadeFrom={-2} shadeTo={2} marks={[{ v: -2, label: '−2 ≤', closed: true }, { v: 2, label: '< 2', closed: false, color: AMB }]} />; break
    case 'inequality-word-problems': fig = <Flow steps={lang === 'es'
      ? [{ title: 'El problema', body: '12x ≤ 60' }, { title: 'Divide entre 12 en ambos lados', body: 'x ≤ 5' }, { title: 'Interpreta en contexto', body: 'Máximo 5 artículos enteros' }]
      : [{ title: 'The problem', body: '12x ≤ 60' }, { title: 'Divide both sides by 12', body: 'x ≤ 5' }, { title: 'Interpret in context', body: 'At most 5 whole items' }]} />; break
    case 'coordinate-plane': fig = <Graph lines={[]} point={{ x: -2, y: 4, label: '(−2, 4)' }} lang={lang} />; break
    case 'slope': fig = <Graph lines={[{ m: 2, b: 0, label: 'm = 2' }]} riseRun point={{ x: 1, y: 2, label: '(1, 2)', pos: 'upright' }} lang={lang} />; break
    case 'slope-intercept': fig = <Graph lines={[{ m: 2, b: 1, label: 'y = 2x + 1' }]} point={{ x: 0, y: 1, label: 'b = 1', pos: 'left' }} lang={lang} />; break
    case 'writing-equations': fig = <Graph lines={[{ m: 3, b: 2, label: 'y = 15x + 10', at: 1 }]} table yScale={5} lang={lang} />; break
    case 'systems-graphing': fig = <Graph lines={[{ m: 1, b: 1, label: 'y = x + 1' }, { m: -1, b: 3, color: AMB, label: 'y = −x + 3' }]} point={{ x: 1, y: 2, label: '(1, 2)', pos: 'below' }} lang={lang} />; break
    case 'substitution': fig = <Flow steps={lang === 'es'
      ? [{ title: 'El sistema', body: 'y = x + 2,   x + y = 8' }, { title: 'Sustituye la expresión', body: 'x + (x + 2) = 8' }, { title: 'Resuelve para x, luego y', body: '2x + 2 = 8 → x = 3, y = 5' }]
      : [{ title: 'The system', body: 'y = x + 2,   x + y = 8' }, { title: 'Substitute the expression', body: 'x + (x + 2) = 8' }, { title: 'Solve for x, then y', body: '2x + 2 = 8 → x = 3, y = 5' }]} />; break
    case 'elimination': fig = <Flow steps={lang === 'es'
      ? [{ title: 'El sistema', body: 'x + y = 10,   x − y = 2' }, { title: 'Suma las ecuaciones', body: '(x + y) + (x − y) = 10 + 2' }, { title: 'Resuelve y sustituye de vuelta', body: '2x = 12 → x = 6, y = 4' }]
      : [{ title: 'The system', body: 'x + y = 10,   x − y = 2' }, { title: 'Add the equations', body: '(x + y) + (x − y) = 10 + 2' }, { title: 'Solve, then substitute back', body: '2x = 12 → x = 6, y = 4' }]} />; break
    case 'systems-word-problems': fig = <Graph lines={[{ m: 1, b: 1, label: 'Plan A', at: 1 }, { m: 0.5, b: 3, color: AMB, label: 'Plan B', at: -3 }]} point={{ x: 4, y: 5, label: lang === 'es' ? 'equilibrio' : 'break-even', pos: 'upleft' }} lang={lang} />; break
    case 'exponent-rules': fig = <Flow steps={lang === 'es'
      ? [{ title: 'Cantidad inicial', body: '$100' }, { title: 'Tras 1 año (×1.05)', body: '$105' }, { title: 'Tras 2 años (×1.05 otra vez)', body: '$110.25' }, { title: 'Tras 3 años (×1.05 otra vez)', body: '$115.76' }]
      : [{ title: 'Starting amount', body: '$100' }, { title: 'After 1 year (×1.05)', body: '$105' }, { title: 'After 2 years (×1.05 again)', body: '$110.25' }, { title: 'After 3 years (×1.05 again)', body: '$115.76' }]} />; break
    case 'polynomials': fig = <AreaModel a={2} b={3} shown={['x2', 'xb', 'ax', 'ab']} lang={lang} />; break
    case 'factor-gcf': fig = <Flow steps={lang === 'es'
      ? [{ title: 'La expresión', body: '6x + 9' }, { title: 'Halla el factor común', body: 'MCD(6x, 9) = 3' }, { title: 'Factoriza y comprueba', body: '3(2x + 3) → 6x + 9 ✓' }]
      : [{ title: 'The expression', body: '6x + 9' }, { title: 'Find the common factor', body: 'GCF(6x, 9) = 3' }, { title: 'Factor it out & check', body: '3(2x + 3) → 6x + 9 ✓' }]} />; break
    case 'factor-trinomials': fig = <AreaModel a={2} b={3} shown={['x2', 'xb', 'ax', 'ab']} lang={lang} />; break
    default: fig = lesson.interactive.kind === 'graph' ? <Graph lines={[{ m: Number(p.m ?? 1), b: Number(p.b ?? 0), label: 'y = mx + b' }]} lang={lang} />
      : lesson.interactive.kind === 'numberline' ? <NumberLine min={Number(p.min ?? -10)} max={Number(p.max ?? 10)} marks={[{ v: Number(p.target ?? 0), label: '★' }]} />
      : lesson.interactive.kind === 'balance' ? <BalanceSvg left={['ax', 'b']} right={['c']} label="ax + b = c" />
      : lesson.example ? <Flow steps={[{ title: lang === 'es' ? 'El problema' : 'The problem', body: lesson.example.title[lang] }, { title: lang === 'es' ? 'La solución' : 'The solution', body: lesson.example.answer[lang] }]} />
      : null
  }
  const cap = CAPTIONS[skill]
  return <figure className="lessonfig">
    {fig}
    {cap && <figcaption><strong>{lang === 'es' ? 'Cómo leerlo: ' : 'How to read it: '}</strong><MathText text={cap[lang]} /></figcaption>}
  </figure>
}
