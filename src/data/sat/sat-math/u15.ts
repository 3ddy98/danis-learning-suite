// Unit 15 (SAT Advanced Math — Nonlinear Systems & Function Transformations): lessons 15.1–15.4.
// Exports U15 (Unit), P15 (seeded practice generators), and H15 (bilingual math-history notes).
import { L, type Example, type Fn, type HistoryNote, type Lesson, type Question, type Scene, type Unit } from '../../../types'
import type { Rand } from '../../../assessmentLogic'
import { quiz } from '../part2/kit'
import { int, nonZero, n, term, par, coef, make } from '../practiceKit'

/* ---------- Shared helpers for worked examples, scenes, and history notes ---------- */
type PlaneScene = Extract<Scene, { kind: 'plane' }>
type More = Omit<PlaneScene, 'kind' | 'x' | 'y' | 'fns'>

const no = (doEn: string, doEs: string, whyEn: string, whyEs: string) => ({ do: L(doEn, doEs), why: L(whyEn, whyEs) })
const plane = (x: [number, number], y: [number, number], more: Omit<PlaneScene, 'kind' | 'x' | 'y'> = {}): Scene => ({ kind: 'plane', x, y, ...more })
const quad = (a: number, b: number, c: number): Fn => ({ type: 'quad', a, b, c })
const line = (m: number, b: number): Fn => ({ type: 'line', m, b })
const vertex = (a: number, h: number, k: number): Fn => ({ type: 'vertex', a, h, k })
const absFn = (a: number, h: number, k: number): Fn => ({ type: 'abs', a, h, k })
const pickOf = <T>(rand: Rand, xs: readonly T[]) => xs[int(rand, 0, xs.length - 1)]

/** Format ax² + bx + c cleanly with Unicode minus and no 0-terms or 1x. */
function poly(a: number, b: number, c: number): string {
  const parts: string[] = []
  if (a) parts.push(`${coef(a)}x²`)
  if (b) parts.push(parts.length ? (b < 0 ? `− ${coef(-b)}x` : `+ ${coef(b)}x`) : `${coef(b)}x`)
  if (c || !parts.length) parts.push(parts.length ? (c < 0 ? `− ${-c}` : `+ ${c}`) : n(c))
  return parts.join(' ')
}

/** Format mx + b cleanly for nonzero m. */
const lin = (m: number, b: number) => `${coef(m)}x${term(b)}`

const note = (
  era: [string, string],
  title: [string, string],
  figure: [string, string],
  story: [string, string],
  termWord: [string, string],
  roots: [string, string],
  funFact: [string, string],
): HistoryNote => ({
  era: L(...era),
  title: L(...title),
  figure: L(...figure),
  story: L(...story),
  wordOrigin: { term: L(...termWord), roots: L(...roots) },
  funFact: L(...funFact),
})

/* ---------- Worked examples & figures: 15.1 Line–Parabola Systems ---------- */
const P151a = (more: More = {}) => plane([-3, 6], [-5, 8], {
  fns: [{ f: quad(1, -2, -3), label: 'y = x² − 2x − 3' }, { f: line(1, 1), tone: 'accent2', label: 'y = x + 1' }],
  ...more,
})
const P151b = (more: More = {}) => plane([-1, 6], [-2, 7], {
  fns: [{ f: quad(-1, 4, 1), label: 'y = −x² + 4x + 1' }, { f: line(-1, 5), tone: 'accent2', label: 'y = −x + 5' }],
  ...more,
})
const P151c = (k: number, dashed: boolean, more: More = {}) => plane([-1, 6], [-5, 10], {
  fns: [
    { f: quad(1, -4, 5), label: 'y = x² − 4x + 5' },
    { f: line(2, k), tone: dashed ? 'muted' : 'accent2', dashed, label: dashed ? 'y = 2x + k' : `y = 2x${term(k)}` },
  ],
  ...more,
})

const EX151: Example[] = [
  {
    title: L('Solve y = x² − 2x − 3 and y = x + 1', 'Resuelve y = x² − 2x − 3 con y = x + 1'),
    start: 'y = x² − 2x − 3, y = x + 1',
    scene: P151a(),
    steps: [
      {
        op: 'substitute', do: L('Set the two y-expressions equal', 'Iguala las dos expresiones de y'), focus: 'y = x + 1',
        math: 'x² − 2x − 3 = x + 1',
        why: L('At any intersection, both equations produce the same y-value.', 'En cualquier corte, ambas ecuaciones dan el mismo valor de y.'),
        alts: [
          no('Set x² − 2x − 3 = 0 first', 'Iguala primero x² − 2x − 3 = 0', 'That finds the parabola’s x-intercepts, not where it meets y = x + 1.', 'Eso halla los cortes con el eje x, no dónde corta a y = x + 1.'),
          no('Add both equations: 2y = x² − x − 2', 'Suma ambas ecuaciones: 2y = x² − x − 2', 'Adding keeps both x and y; substituting eliminates y in one move.', 'Sumar mantiene x e y; sustituir elimina y en un solo paso.'),
        ],
      },
      {
        op: 'both', do: L('Subtract x and 1 from both sides', 'Resta x y 1 en ambos lados'), sym: '−x − 1', focus: 'x + 1',
        math: 'x² − 3x − 4 = 0',
        why: L('Move every term to one side so the quadratic equals 0.', 'Reúne todos los términos en un lado para igualar la cuadrática a 0.'),
        alts: [
          no('Add x + 1: x² − x − 2 = 0', 'Suma x + 1: x² − x − 2 = 0', 'To clear +x and +1 on the right, subtract them from both sides.', 'Para quitar +x y +1 a la derecha, réstalos en ambos lados.'),
          no('Subtract only x: x² − 3x − 3 = 1', 'Resta solo x: x² − 3x − 3 = 1', 'Factoring requires 0 on the right side, so subtract 1 as well.', 'Factorizar exige 0 a la derecha, así que resta 1 también.'),
        ],
      },
      {
        op: 'factor', do: L('Factor x² − 3x − 4', 'Factoriza x² − 3x − 4'), focus: 'x² − 3x − 4',
        math: '(x − 4)(x + 1) = 0',
        why: L('−4 and 1 multiply to −4 and add to −3.', '−4 y 1 multiplicados dan −4 y sumados dan −3.'),
        alts: [
          no('Factor as (x + 4)(x − 1) = 0', 'Factoriza como (x + 4)(x − 1) = 0', '4 + (−1) = 3, not −3; put the minus on the larger factor.', '4 + (−1) = 3, no −3; pon el menos en el factor mayor.'),
          no('Factor out x from the first two terms', 'Saca factor común x en los primeros dos términos', 'Writing x(x − 3) − 4 leaves − 4 outside the product, so the zero product rule cannot apply.', 'Escribir x(x − 3) − 4 deja − 4 fuera del producto y no sirve la regla del producto cero.'),
        ],
      },
      {
        op: 'split', do: L('Set each factor to 0', 'Iguala cada factor a 0'), focus: '(x − 4)(x + 1)',
        math: 'x = 4 | x = −1',
        why: L('A product is 0 when either factor equals 0.', 'Un producto es 0 cuando alguno de sus factores vale 0.'),
        alts: [
          no('Read x = −4 | x = 1', 'Lee x = −4 | x = 1', 'Solving x − 4 = 0 gives x = 4; each sign flips.', 'Al resolver x − 4 = 0 sale x = 4; cada signo cambia.'),
          no('Keep only x = 4', 'Quédate solo con x = 4', 'A line can cross a parabola twice; x = −1 gives a second valid intersection.', 'Una recta puede cortar la parábola dos veces; x = −1 da el segundo corte.'),
        ],
      },
      {
        op: 'substitute', do: L('Plug each x into y = x + 1', 'Sustituye cada x en y = x + 1'), focus: 'x',
        math: '(4, 5) | (−1, 0)',
        why: L('4 + 1 = 5 and −1 + 1 = 0, completing both intersection pairs.', '4 + 1 = 5 y −1 + 1 = 0, completando los dos pares de corte.'),
        scene: P151a({ points: [{ x: 4, y: 5, label: '(4, 5)', tone: 'good' }, { x: -1, y: 0, label: '(−1, 0)', tone: 'good' }] }),
        alts: [
          no('Stop at x = 4 and x = −1', 'Detente en x = 4 y x = −1', 'A two-variable system has ordered-pair solutions (x, y); substitute back for y.', 'Un sistema con dos variables tiene pares ordenados (x, y); halla también y.'),
          no('Plug into y = x − 1 instead', 'Sustituye en y = x − 1', 'The given line is y = x + 1, so add 1 rather than subtracting 1.', 'La recta dada es y = x + 1, así que suma 1 en vez de restar 1.'),
        ],
      },
    ],
    check: {
      math: '4² − 2(4) − 3 = 5 | (−1)² − 2(−1) − 3 = 0',
      why: L('At x = 4: 16 − 8 − 3 = 5 and 4 + 1 = 5. At x = −1: 1 + 2 − 3 = 0 and −1 + 1 = 0.', 'En x = 4: 16 − 8 − 3 = 5 y 4 + 1 = 5. En x = −1: 1 + 2 − 3 = 0 y −1 + 1 = 0.'),
    },
    answer: L('(4, 5) and (−1, 0)', '(4, 5) y (−1, 0)'),
  },
  {
    title: L('Solve y = −x² + 4x + 1 and y = −x + 5', 'Resuelve y = −x² + 4x + 1 con y = −x + 5'),
    start: 'y = −x² + 4x + 1, y = −x + 5',
    scene: P151b(),
    steps: [
      {
        op: 'substitute', do: L('Set the two expressions for y equal', 'Iguala las dos expresiones de y'), focus: 'y = −x + 5',
        math: '−x² + 4x + 1 = −x + 5',
        why: L('Both rules equal y, so equating them removes y.', 'Ambas reglas valen y, así que igualarlas elimina y.'),
        alts: [
          no('Drop the minus on −x²', 'Quita el menos de −x²', 'The leading minus flips the parabola downward and must stay.', 'El menos inicial invierte la parábola hacia abajo y debe quedarse.'),
          no('Set −x + 5 = 0 first', 'Iguala primero −x + 5 = 0', 'That finds where the line hits the x-axis, not where it meets the parabola.', 'Eso halla dónde la recta corta el eje x, no dónde corta la parábola.'),
        ],
      },
      {
        op: 'both', do: L('Add x and subtract 5 on both sides', 'Suma x y resta 5 en ambos lados'), sym: '+x − 5', focus: '−x + 5',
        math: '−x² + 5x − 4 = 0',
        why: L('4x + x = 5x and 1 − 5 = −4, leaving 0 on the right.', '4x + x = 5x y 1 − 5 = −4, dejando 0 a la derecha.'),
        alts: [
          no('Subtract x: −x² + 3x − 4 = 0', 'Resta x: −x² + 3x − 4 = 0', 'To undo −x on the right, add x to both sides.', 'Para deshacer −x a la derecha, suma x en ambos lados.'),
          no('Add 5: −x² + 5x + 6 = 0', 'Suma 5: −x² + 5x + 6 = 0', 'To clear + 5 on the right, subtract 5 from both sides.', 'Para quitar + 5 a la derecha, resta 5 en ambos lados.'),
        ],
      },
      {
        op: 'both', do: L('Multiply both sides by −1', 'Multiplica ambos lados por −1'), sym: '×(−1)', focus: '−x²',
        math: 'x² − 5x + 4 = 0',
        why: L('Making the x² coefficient positive makes factoring clean and error-free.', 'Hacer positivo el coeficiente de x² permite factorizar sin errores de signo.'),
        alts: [
          no('Flip only the sign of −x²', 'Cambia solo el signo de −x²', 'Multiplying by −1 flips every term: +5x becomes −5x and −4 becomes +4.', 'Multiplicar por −1 cambia todos los términos: +5x pasa a −5x y −4 a +4.'),
          no('Move −4 to the right: −x² + 5x = 4', 'Pasa −4 a la derecha: −x² + 5x = 4', 'That loses the = 0 form needed for factoring.', 'Eso rompe la forma = 0 necesaria para factorizar.'),
        ],
      },
      {
        op: 'factor', do: L('Factor x² − 5x + 4', 'Factoriza x² − 5x + 4'), focus: 'x² − 5x + 4',
        math: '(x − 1)(x − 4) = 0',
        why: L('−1 and −4 multiply to +4 and add to −5.', '−1 y −4 multiplicados dan +4 y sumados dan −5.'),
        alts: [
          no('Factor as (x + 1)(x + 4) = 0', 'Factoriza como (x + 1)(x + 4) = 0', 'That expands to x² + 5x + 4; the middle term is −5x.', 'Eso da x² + 5x + 4; el término medio es −5x.'),
          no('Factor as (x − 2)(x − 2) = 0', 'Factoriza como (x − 2)(x − 2) = 0', '(x − 2)² gives −4x, not −5x.', '(x − 2)² da −4x, no −5x.'),
        ],
      },
      {
        op: 'substitute', do: L('Find y = −x + 5 at x = 1 and x = 4', 'Halla y = −x + 5 en x = 1 y x = 4'), focus: '(x − 1)(x − 4)',
        math: '(1, 4) | (4, 1)',
        why: L('At x = 1, y = −1 + 5 = 4; at x = 4, y = −4 + 5 = 1.', 'En x = 1, y = −1 + 5 = 4; en x = 4, y = −4 + 5 = 1.'),
        scene: P151b({ points: [{ x: 1, y: 4, label: '(1, 4)', tone: 'good' }, { x: 4, y: 1, label: '(4, 1)', tone: 'good' }] }),
        alts: [
          no('Plug into y = x + 5', 'Sustituye en y = x + 5', 'Watch the minus in y = −x + 5: at x = 4, y = −4 + 5 = 1, not 9.', 'Vigila el menos en y = −x + 5: en x = 4, y = −4 + 5 = 1, no 9.'),
          no('Report (−1, 6) and (−4, 9)', 'Responde (−1, 6) y (−4, 9)', 'The roots of (x − 1)(x − 4) = 0 are positive 1 and 4.', 'Las raíces de (x − 1)(x − 4) = 0 son 1 y 4 positivos.'),
        ],
      },
    ],
    check: {
      math: '−(1)² + 4(1) + 1 = 4 | −(4)² + 4(4) + 1 = 1',
      why: L('−1 + 4 + 1 = 4 and −16 + 16 + 1 = 1, matching y = −x + 5 at both points.', '−1 + 4 + 1 = 4 y −16 + 16 + 1 = 1, coincidiendo con y = −x + 5 en ambos puntos.'),
    },
    answer: L('(1, 4) and (4, 1)', '(1, 4) y (4, 1)'),
  },
  {
    title: L('Find k so y = x² − 4x + 5 and y = 2x + k have 1 solution', 'Halla k para que y = x² − 4x + 5 con y = 2x + k tenga 1 solución'),
    start: 'y = x² − 4x + 5, y = 2x + k',
    scene: P151c(-2, true),
    steps: [
      {
        op: 'substitute', do: L('Set the two y-expressions equal', 'Iguala las dos expresiones de y'), focus: 'y = 2x + k',
        math: 'x² − 4x + 5 = 2x + k',
        why: L('Intersections satisfy both equations simultaneously.', 'Los cortes cumplen ambas ecuaciones al mismo tiempo.'),
        alts: [
          no('Set D = 0 on x² − 4x + 5 alone', 'Haz D = 0 solo con x² − 4x + 5', 'That checks x-axis crossings, ignoring the line y = 2x + k.', 'Eso revisa los cortes con el eje x e ignora la recta y = 2x + k.'),
          no('Plug x = 0 to get 5 = k', 'Sustituye x = 0 para sacar 5 = k', 'The tangent point does not have to lie on the y-axis.', 'El punto de tangencia no tiene por qué estar sobre el eje y.'),
        ],
      },
      {
        op: 'both', do: L('Subtract 2x and k from both sides', 'Resta 2x y k en ambos lados'), sym: '−2x − k', focus: '2x + k',
        math: 'x² − 6x + 5 − k = 0',
        why: L('Now a = 1, b = −6, and the constant term is c = 5 − k.', 'Ahora a = 1, b = −6 y el término constante es c = 5 − k.'),
        alts: [
          no('Read c = 5 and ignore − k', 'Lee c = 5 e ignora − k', 'Everything without x belongs to c, so c = 5 − k.', 'Todo lo que no lleva x pertenece a c, así que c = 5 − k.'),
          no('Write x² − 2x + 5 − k = 0', 'Escribe x² − 2x + 5 − k = 0', '−4x − 2x = −6x, not −2x.', '−4x − 2x = −6x, no −2x.'),
        ],
      },
      {
        op: 'evaluate', do: L('Set D = b² − 4ac = 0 and expand', 'Iguala D = b² − 4ac = 0 y desarrolla'), focus: 'x² − 6x + 5 − k',
        math: '36 − 20 + 4k = 0',
        why: L('Exactly 1 solution means D = 0: (−6)² − 4(1)(5 − k) = 36 − 20 + 4k = 0.', 'Exactamente 1 solución exige D = 0: (−6)² − 4(1)(5 − k) = 36 − 20 + 4k = 0.'),
        alts: [
          no('Write 36 − 20 − 4k = 0', 'Escribe 36 − 20 − 4k = 0', 'Distributing −4 across (5 − k) gives −4(−k) = +4k.', 'Distribuir −4 en (5 − k) da −4(−k) = +4k.'),
          no('Set D = 1 instead of D = 0', 'Iguala D = 1 en vez de D = 0', 'D = 1 still gives 2 solutions; 1 tangent touch happens strictly at D = 0.', 'D = 1 sigue dando 2 soluciones; 1 toque tangente ocurre justo en D = 0.'),
        ],
      },
      {
        op: 'both', do: L('Combine 36 − 20 = 16 and subtract 16', 'Combina 36 − 20 = 16 y resta 16'), sym: '−16', focus: '36 − 20',
        math: '4k = −16',
        why: L('Isolating 4k prepares the final division.', 'Aislar 4k prepara la división final.'),
        alts: [
          no('Add 16: 4k = 16', 'Suma 16: 4k = 16', '36 − 20 = +16 on the left, so subtract 16 to move it.', '36 − 20 = +16 a la izquierda, así que resta 16 para moverlo.'),
          no('Combine 20 + 4k = 24k', 'Combina 20 + 4k = 24k', '20 is a constant and 4k has k, so they are not like terms.', '20 es constante y 4k lleva k, así que no son términos semejantes.'),
        ],
      },
      {
        op: 'both', do: L('Divide both sides by 4', 'Divide ambos lados entre 4'), sym: '÷4', focus: '4k',
        math: 'k = −4',
        why: L('−16 ÷ 4 = −4 makes the line y = 2x − 4 tangent at (3, 2).', '−16 ÷ 4 = −4 hace tangente a y = 2x − 4 en (3, 2).'),
        scene: P151c(-4, false, { points: [{ x: 3, y: 2, label: '(3, 2)', tone: 'good' }] }),
        alts: [
          no('Subtract 4: k = −20', 'Resta 4: k = −20', '4 multiplies k, so undo multiplication by dividing by 4.', '4 multiplica a k, así que deshazlo dividiendo entre 4.'),
          no('Drop the minus: k = 4', 'Quita el menos: k = 4', 'Negative divided by positive is negative: −16 ÷ 4 = −4.', 'Negativo entre positivo da negativo: −16 ÷ 4 = −4.'),
        ],
      },
    ],
    check: {
      math: '(−6)² − 4(1)(9) = 0',
      why: L('With k = −4, c = 5 − (−4) = 9, so D = 36 − 36 = 0 and (x − 3)² = 0 gives the single point (3, 2).', 'Con k = −4, c = 5 − (−4) = 9, así que D = 36 − 36 = 0 y (x − 3)² = 0 da el único punto (3, 2).'),
    },
    answer: L('k = −4', 'k = −4'),
  },
]

const FIG151: Lesson['figure'] = {
  scene: P151c(-4, false, { points: [{ x: 3, y: 2, label: '(3, 2)', tone: 'good' }] }),
  caption: L('A line touches a parabola at 1 tangent point when the combined quadratic has discriminant D = 0.', 'Una recta toca una parábola en 1 punto tangente cuando la cuadrática combinada tiene discriminante D = 0.'),
}

/* ---------- Worked examples, interactive steps game & figure: 15.2 Circle–Line Systems ---------- */
const P152a = (done = false): Scene => plane([-4, 4], [-4, 4], {
  fns: [{ f: line(1, -2), tone: 'accent2', label: 'y = x − 2' }],
  points: [
    { x: 0, y: 0, label: '(0, 0)', tone: 'muted' },
    ...(done ? [{ x: 3, y: 1, label: '(3, 1)', tone: 'good' as const }, { x: -1, y: -3, label: '(−1, −3)', tone: 'good' as const }] : []),
  ],
  segments: done ? [{ from: [0, 0], to: [3, 1], tone: 'accent' }, { from: [0, 0], to: [-1, -3], tone: 'accent' }] : [],
})

const P152b = (done = false): Scene => plane([-1, 7], [-6, 6], {
  points: [
    { x: 1, y: 0, label: '(1, 0)', tone: 'muted' },
    ...(done ? [{ x: 4, y: 4, label: '(4, 4)', tone: 'good' as const }, { x: 4, y: -4, label: '(4, −4)', tone: 'good' as const }] : []),
  ],
  segments: [
    { from: [4, -6], to: [4, 6], tone: 'accent2' },
    ...(done ? [{ from: [1, 0] as [number, number], to: [4, 4] as [number, number], tone: 'accent' as const }, { from: [1, 0] as [number, number], to: [4, -4] as [number, number], tone: 'accent' as const }] : []),
  ],
})

const AREA152 = (hi = false): Scene => ({
  kind: 'area', rows: ['x', 'y'], cols: ['x', 'y'],
  cells: [['x²', 'xy'], ['xy', 'y²']],
  ...(hi ? { focus: [[0, 1], [1, 0]] as [number, number][] } : {}),
})

const EX152: Example[] = [
  {
    title: L('Solve x² + y² = 10 and y = x − 2', 'Resuelve x² + y² = 10 con y = x − 2'),
    start: 'x² + y² = 10, y = x − 2',
    scene: P152a(false),
    steps: [
      {
        op: 'substitute', do: L('Replace y with x − 2 in the circle', 'Sustituye y por x − 2 en el círculo'), focus: 'y = x − 2',
        math: 'x² + (x − 2)² = 10',
        why: L('Parentheses keep the whole binomial x − 2 squared.', 'Los paréntesis aseguran que todo el binomio x − 2 se eleve al cuadrado.'),
        alts: [
          no('Take square roots: x + y = √10', 'Saca raíz: x + y = √10', 'Square roots do not split over sums: √(x² + y²) is not x + y.', 'La raíz no se reparte sobre sumas: √(x² + y²) no es x + y.'),
          no('Write x² + x − 2² = 10', 'Escribe x² + x − 2² = 10', 'y² means (x − 2)², so wrap x − 2 in parentheses before squaring.', 'y² es (x − 2)², así que encierra x − 2 entre paréntesis antes de elevar.'),
        ],
      },
      {
        op: 'distribute', do: L('Expand (x − 2)² and combine like terms', 'Desarrolla (x − 2)² y agrupa semejantes'), focus: '(x − 2)²',
        math: '2x² − 4x + 4 = 10',
        why: L('(x − 2)² = x² − 4x + 4, and x² + x² = 2x².', '(x − 2)² = x² − 4x + 4, y x² + x² = 2x².'),
        alts: [
          no('Expand (x − 2)² as x² + 4', 'Desarrolla (x − 2)² como x² + 4', 'Squaring a binomial produces the middle term −4x too.', 'Elevar un binomio al cuadrado también produce el término medio −4x.'),
          no('Expand (x − 2)² as x² − 4', 'Desarrolla (x − 2)² como x² − 4', '(−2)² = +4 and the cross term is −4x.', '(−2)² = +4 y el término cruzado es −4x.'),
        ],
      },
      {
        op: 'both', do: L('Subtract 10 from both sides', 'Resta 10 en ambos lados'), sym: '−10', focus: '10',
        math: '2x² − 4x − 6 = 0',
        why: L('4 − 10 = −6 puts the quadratic in standard = 0 form.', '4 − 10 = −6 deja la cuadrática en forma estándar = 0.'),
        alts: [
          no('Add 10: 2x² − 4x + 14 = 0', 'Suma 10: 2x² − 4x + 14 = 0', 'Undo +10 on the right by subtracting 10 from both sides.', 'Deshaz +10 a la derecha restando 10 en ambos lados.'),
          no('Subtract 4: 2x² − 4x = 6', 'Resta 4: 2x² − 4x = 6', 'Keeping 6 on the right prevents using the zero product rule.', 'Dejar 6 a la derecha impide usar la regla del producto cero.'),
        ],
      },
      {
        op: 'factor', do: L('Factor out 2 and factor the trinomial', 'Saca factor común 2 y factoriza el trinomio'), focus: '2x² − 4x − 6',
        math: '2(x − 3)(x + 1) = 0',
        why: L('2(x² − 2x − 3) factors cleanly since −3 and 1 add to −2.', '2(x² − 2x − 3) factoriza limpio porque −3 y 1 suman −2.'),
        alts: [
          no('Factor as 2(x + 3)(x − 1) = 0', 'Factoriza como 2(x + 3)(x − 1) = 0', '3 + (−1) = +2, whereas the middle term inside is −2x.', '3 + (−1) = +2, mientras que el término interior es −2x.'),
          no('Divide only 2x² by 2: x² − 4x − 6 = 0', 'Divide solo 2x² entre 2: x² − 4x − 6 = 0', 'Dividing by 2 must divide every term, giving x² − 2x − 3 = 0.', 'Dividir entre 2 afecta a todos los términos: queda x² − 2x − 3 = 0.'),
        ],
      },
      {
        op: 'substitute', do: L('Solve for x and find y = x − 2', 'Halla x y sustituye en y = x − 2'), focus: '(x − 3)(x + 1)',
        math: '(3, 1) | (−1, −3)',
        why: L('x = 3 gives y = 3 − 2 = 1; x = −1 gives y = −1 − 2 = −3.', 'x = 3 da y = 3 − 2 = 1; x = −1 da y = −1 − 2 = −3.'),
        scene: P152a(true),
        alts: [
          no('Write (3, 5) and (−1, 1)', 'Escribe (3, 5) y (−1, 1)', 'y = x − 2 subtracts 2 from each x, rather than adding 2.', 'y = x − 2 resta 2 a cada x, en vez de sumar 2.'),
          no('Swap coordinates: (1, 3) and (−3, −1)', 'Intercambia: (1, 3) y (−3, −1)', 'Always write (x, y) with the x-root first.', 'Escribe siempre (x, y) con el valor de x primero.'),
        ],
      },
    ],
    check: {
      math: '3² + 1² = 10 | (−1)² + (−3)² = 10',
      why: L('Both pairs give 9 + 1 = 10 and 1 + 9 = 10, and satisfy y = x − 2.', 'Ambos pares dan 9 + 1 = 10 y 1 + 9 = 10, y cumplen y = x − 2.'),
    },
    answer: L('(3, 1) and (−1, −3)', '(3, 1) y (−1, −3)'),
  },
  {
    title: L('Solve (x − 1)² + y² = 25 and x = 4', 'Resuelve (x − 1)² + y² = 25 con x = 4'),
    start: '(x − 1)² + y² = 25, x = 4',
    scene: P152b(false),
    steps: [
      {
        op: 'substitute', do: L('Substitute x = 4 into the circle', 'Sustituye x = 4 en el círculo'), focus: 'x = 4',
        math: '(4 − 1)² + y² = 25',
        why: L('A vertical line fixes x everywhere along it, leaving only y.', 'Una recta vertical fija x en todo su recorrido, dejando solo y.'),
        alts: [
          no('Expand (x − 1)² first', 'Desarrolla (x − 1)² primero', 'Allowed, but plugging x = 4 directly skips extra algebra.', 'Se puede, pero poner x = 4 directo ahorra álgebra.'),
          no('Plug 4 in for y instead', 'Pon 4 en lugar de y', 'The line says x = 4, not y = 4.', 'La recta dice x = 4, no y = 4.'),
        ],
      },
      {
        op: 'evaluate', do: L('Evaluate (4 − 1)²', 'Calcula (4 − 1)²'), focus: '(4 − 1)²',
        math: '9 + y² = 25',
        why: L('4 − 1 = 3 and 3² = 9.', '4 − 1 = 3 y 3² = 9.'),
        alts: [
          no('Compute 4² − 1² = 15', 'Calcula 4² − 1² = 15', 'Subtract inside the parentheses first: (4 − 1)² = 3² = 9.', 'Resta dentro del paréntesis primero: (4 − 1)² = 3² = 9.'),
          no('Multiply 3 × 2 = 6', 'Multiplica 3 × 2 = 6', 'Squaring multiplies 3 by itself: 3 × 3 = 9.', 'Elevar al cuadrado multiplica 3 por sí mismo: 3 × 3 = 9.'),
        ],
      },
      {
        op: 'both', do: L('Subtract 9 from both sides', 'Resta 9 en ambos lados'), sym: '−9', focus: '9',
        math: 'y² = 16',
        why: L('Isolating y² lets you finish with square roots.', 'Aislar y² permite terminar con raíces cuadradas.'),
        alts: [
          no('Add 9: y² = 34', 'Suma 9: y² = 34', '9 is added to y², so subtract 9 from 25 to undo it.', '9 se suma a y², así que resta 9 a 25 para deshacerlo.'),
          no('Take √ now: 3 + y = 5', 'Saca √ ya: 3 + y = 5', 'You cannot take square roots term by term across a plus sign.', 'No se puede sacar raíz término a término sobre una suma.'),
        ],
      },
      {
        op: 'split', do: L('Take ±√16 and pair with x = 4', 'Saca ±√16 y empareja con x = 4'), focus: 'y²',
        math: '(4, 4) | (4, −4)',
        why: L('Both 4 and −4 square to 16, giving symmetric points above and below the center.', 'Tanto 4 como −4 al cuadrado dan 16, dando puntos simétricos arriba y abajo.'),
        scene: P152b(true),
        alts: [
          no('Keep only (4, 4)', 'Quédate solo con (4, 4)', 'A circle extends below the x-axis too; y = −4 gives the second intersection.', 'El círculo también baja del eje x; y = −4 da el segundo corte.'),
          no('Write (4, 8) and (4, −8)', 'Escribe (4, 8) y (4, −8)', '√16 = 4, not half of 16.', '√16 = 4, no la mitad de 16.'),
        ],
      },
    ],
    check: {
      math: '(4 − 1)² + 4² = 25 | (4 − 1)² + (−4)² = 25',
      why: L('Both points satisfy 9 + 16 = 25 and x = 4.', 'Ambos puntos cumplen 9 + 16 = 25 y x = 4.'),
    },
    answer: L('(4, 4) and (4, −4)', '(4, 4) y (4, −4)'),
  },
  {
    title: L('Given x + y = 8 and x² + y² = 34, find xy', 'Si x + y = 8 y x² + y² = 34, halla xy'),
    start: 'x + y = 8, x² + y² = 34',
    scene: AREA152(false),
    steps: [
      {
        op: 'rewrite', do: L('Square both sides of x + y = 8', 'Eleva al cuadrado ambos lados de x + y = 8'), focus: 'x + y = 8',
        math: '(x + y)² = 64',
        why: L('Squaring x + y links x² + y² directly to the product xy.', 'Elevar x + y al cuadrado conecta x² + y² directamente con xy.'),
        alts: [
          no('Write x² + y² = 64', 'Escribe x² + y² = 64', 'Squaring a sum includes the middle term 2xy; it already says x² + y² = 34.', 'El cuadrado de una suma incluye 2xy; ya sabemos que x² + y² = 34.'),
          no('Solve y = 8 − x and expand', 'Despeja y = 8 − x y desarrolla', 'Allowed, but squaring the identity reaches xy faster without solving for x.', 'Se puede, pero la identidad llega a xy más rápido sin hallar x.'),
        ],
      },
      {
        op: 'distribute', do: L('Expand (x + y)²', 'Desarrolla (x + y)²'), focus: '(x + y)²',
        math: 'x² + 2xy + y² = 64',
        why: L('The area square splits into x², y², and two xy rectangles.', 'El cuadrado de área se divide en x², y² y dos rectángulos xy.'),
        scene: AREA152(true),
        alts: [
          no('Write x² + xy + y² = 64', 'Escribe x² + xy + y² = 64', 'There are two cross terms, xy + yx = 2xy.', 'Hay dos términos cruzados: xy + yx = 2xy.'),
          no('Write x² − 2xy + y² = 64', 'Escribe x² − 2xy + y² = 64', 'With a plus in (x + y)², the middle term is +2xy.', 'Con signo más en (x + y)², el término medio es +2xy.'),
        ],
      },
      {
        op: 'substitute', do: L('Substitute x² + y² = 34', 'Sustituye x² + y² = 34'), focus: 'x² + 2xy + y²',
        math: '34 + 2xy = 64',
        why: L('Replacing x² + y² as a single block leaves only 2xy.', 'Reemplazar x² + y² en bloque deja solo 2xy.'),
        alts: [
          no('Substitute 34 for xy', 'Sustituye 34 en lugar de xy', '34 equals x² + y², whereas xy is the unknown we want.', '34 es x² + y², mientras que xy es la incógnita buscada.'),
          no('Double 34 to 68', 'Duplica 34 a 68', 'The coefficient 2 multiplies xy only, not x² + y².', 'El coeficiente 2 multiplica solo a xy, no a x² + y².'),
        ],
      },
      {
        op: 'both', do: L('Subtract 34 from both sides', 'Resta 34 en ambos lados'), sym: '−34', focus: '34',
        math: '2xy = 30',
        why: L('64 − 34 = 30 isolates 2xy.', '64 − 34 = 30 aísla 2xy.'),
        alts: [
          no('Add 34: 2xy = 98', 'Suma 34: 2xy = 98', '34 is added on the left, so subtract 34 from both sides.', '34 suma a la izquierda, así que resta 34 en ambos lados.'),
          no('Stop at 30', 'Detente en 30', '30 equals 2xy; divide by 2 to get xy.', '30 es 2xy; falta dividir entre 2 para hallar xy.'),
        ],
      },
      {
        op: 'both', do: L('Divide both sides by 2', 'Divide ambos lados entre 2'), sym: '÷2', focus: '2xy',
        math: 'xy = 15',
        why: L('30 ÷ 2 = 15 gives the target product directly.', '30 ÷ 2 = 15 da el producto buscado directamente.'),
        alts: [
          no('Multiply by 2: xy = 60', 'Multiplica por 2: xy = 60', '2 multiplies xy, so divide by 2 rather than multiplying.', '2 multiplica a xy, así que divide entre 2 en vez de multiplicar.'),
          no('Take √30', 'Saca √30', '2xy means 2 times xy, not (xy)².', '2xy es 2 por xy, no (xy)².'),
        ],
      },
    ],
    check: {
      math: '3 + 5 = 8, 3² + 5² = 34, 3 × 5 = 15',
      why: L('The real pair (3, 5) satisfies 3 + 5 = 8, 9 + 25 = 34, and xy = 15 — reached without ever solving for x or y.', 'El par real (3, 5) cumple 3 + 5 = 8, 9 + 25 = 34 y xy = 15, logrado sin despejar x ni y.'),
    },
    answer: L('xy = 15', 'xy = 15'),
  },
]

const P152_GAME = (done = false): Scene => plane([-5, 5], [-5, 5], {
  fns: [{ f: line(1, 1), tone: 'accent2', label: 'y = x + 1' }],
  points: [
    { x: 0, y: 0, label: '(0, 0)', tone: 'muted' },
    ...(done ? [{ x: 3, y: 4, label: '(3, 4)', tone: 'good' as const }, { x: -4, y: -3, label: '(−4, −3)', tone: 'good' as const }] : []),
  ],
  segments: done ? [{ from: [0, 0], to: [3, 4], tone: 'accent' }, { from: [0, 0], to: [-4, -3], tone: 'accent' }] : [],
})

/** Interactive Steps Lab game for 15.2: every step has 3 non-overlapping parts and 2 position-matched alts. */
const circleStepsGame: Example = {
  title: L('Solve x² + y² = 25 and y = x + 1', 'Resuelve x² + y² = 25 con y = x + 1'),
  start: 'x² + y² = 25, y = x + 1',
  scene: P152_GAME(false),
  steps: [
    {
      op: 'substitute', do: L('Substitute y = x + 1 into the circle', 'Sustituye y = x + 1 en el círculo'),
      focus: 'y = x + 1', parts: ['x²', '25', 'y = x + 1'],
      math: 'x² + (x + 1)² = 25',
      why: L('Replacing y with x + 1 turns the system into one quadratic in x.', 'Sustituir y por x + 1 convierte el sistema en una cuadrática en x.'),
      alts: [
        no('Take the square root of x² first', 'Saca la raíz de x² primero', '√(x² + y²) does not split into x + y. Substitute y = x + 1 first.', '√(x² + y²) no se separa en x + y. Sustituye primero y = x + 1.'),
        no('Take √25 = 5 before substituting', 'Saca √25 = 5 antes de sustituir', 'Square roots cannot split across x² + y². Replace y with x + 1 first.', 'La raíz no se reparte en x² + y². Reemplaza y por x + 1 primero.'),
      ],
    },
    {
      op: 'distribute', do: L('Expand (x + 1)² and combine x² terms', 'Desarrolla (x + 1)² y agrupa términos x²'),
      focus: '(x + 1)²', parts: ['x²', '(x + 1)²', '25'],
      math: '2x² + 2x + 1 = 25',
      why: L('(x + 1)² = x² + 2x + 1, and adding the first x² gives 2x² + 2x + 1.', '(x + 1)² = x² + 2x + 1, y al sumar el primer x² queda 2x² + 2x + 1.'),
      alts: [
        no('Combine x² with x inside the bracket', 'Combina x² con x dentro del paréntesis', 'The exponent 2 acts on (x + 1) first — expand it before combining.', 'El exponente 2 actúa primero sobre (x + 1): desarróllalo antes de combinar.'),
        no('Take √25 on the right side', 'Saca √25 en el lado derecho', 'The left side is a sum of two squares, not one square. Expand (x + 1)² first.', 'El lado izquierdo es suma de dos cuadrados, no uno solo. Desarrolla (x + 1)² primero.'),
      ],
    },
    {
      op: 'both', do: L('Subtract 25 from both sides', 'Resta 25 en ambos lados'), sym: '−25',
      focus: '25', parts: ['2x²', '+ 2x', '25'],
      math: '2x² + 2x − 24 = 0',
      why: L('1 − 25 = −24 puts 0 on the right and makes every coefficient even.', '1 − 25 = −24 deja 0 a la derecha y hace pares todos los coeficientes.'),
      alts: [
        no('Divide by 2 now to clear 2x²', 'Divide entre 2 ahora para despejar 2x²', '25 is odd, so dividing now creates 25/2. Subtract 25 first.', '25 es impar, así que dividir ahora crea 25/2. Resta 25 primero.'),
        no('Factor x from 2x² + 2x now', 'Saca factor común x de 2x² + 2x ahora', 'Factoring needs 0 on the right side. Subtract 25 from both sides first.', 'Factorizar requiere 0 a la derecha. Resta 25 en ambos lados primero.'),
      ],
    },
    {
      op: 'both', do: L('Divide every term by 2', 'Divide todos los términos entre 2'), sym: '÷2',
      focus: '2x²', parts: ['2x²', '+ 2x', '− 24'],
      math: 'x² + x − 12 = 0',
      why: L('Dividing out the leading 2 leaves a clean monic quadratic.', 'Dividir entre el 2 principal deja una cuadrática mónica limpia.'),
      alts: [
        no('Subtract 2x from both sides', 'Resta 2x en ambos lados', 'Moving 2x breaks = 0 form. Divide every term by 2 instead.', 'Mover 2x rompe la forma = 0. Mejor divide todos los términos entre 2.'),
        no('Add 24 back to the right side', 'Suma 24 de nuevo a la derecha', 'Keep 0 on the right for factoring. Divide out the common factor 2.', 'Mantén 0 a la derecha para factorizar. Divide entre el factor común 2.'),
      ],
    },
    {
      op: 'factor', do: L('Factor with pairs of −12 and plug into y = x + 1', 'Factoriza con pares de −12 y sustituye en y = x + 1'),
      focus: '− 12', parts: ['x²', '+ x', '− 12'],
      math: '(3, 4) | (−4, −3)',
      why: L('(x + 4)(x − 3) = 0 gives x = 3 (y = 4) and x = −4 (y = −3).', '(x + 4)(x − 3) = 0 da x = 3 (y = 4) y x = −4 (y = −3).'),
      scene: P152_GAME(true),
      alts: [
        no('Take √(x²) directly', 'Saca √(x²) directamente', 'The + x term is still there, so factor using two numbers that multiply to −12 and add to 1.', 'El término + x sigue ahí, así que factoriza con dos números que multipliquen −12 y sumen 1.'),
        no('Subtract x from both sides', 'Resta x en ambos lados', 'Keep = 0 on the right and look for factors of −12 that add to 1.', 'Mantén = 0 a la derecha y busca factores de −12 que sumen 1.'),
      ],
    },
  ],
  check: {
    math: '3² + 4² = 25 | (−4)² + (−3)² = 25',
    why: L('Both (3, 4) and (−4, −3) lie on x² + y² = 25 and satisfy y = x + 1.', 'Tanto (3, 4) como (−4, −3) están en x² + y² = 25 y cumplen y = x + 1.'),
  },
  answer: L('(3, 4) and (−4, −3)', '(3, 4) y (−4, −3)'),
}

const FIG152: Lesson['figure'] = {
  scene: P152_GAME(true),
  caption: L('Both (3, 4) and (−4, −3) sit at distance 5 from (0, 0) on x² + y² = 25 and lie on the line y = x + 1.', 'Tanto (3, 4) como (−4, −3) quedan a distancia 5 de (0, 0) en x² + y² = 25 y están sobre la recta y = x + 1.'),
}

/* ---------- Worked examples & figure: 15.3 Function Transformations ---------- */
const P153a = (f: Fn, label: string, pts: { x: number; y: number; label: string; tone?: 'good' | 'accent' | 'muted' }[], ghost = true): Scene =>
  plane([-3, 7], [-4, 5], {
    fns: [...(ghost ? [{ f: absFn(1, 0, 0), tone: 'muted' as const, ghost: true }] : []), { f, label }],
    points: pts,
  })

const FLOW153 = (focus: number): Scene => ({
  kind: 'flow', focus,
  nodes: [
    { label: L('Start point on f', 'Punto inicial en f'), value: '(−1, 3)' },
    { label: L('Horizontal: x + 4', 'Horizontal: x + 4'), value: 'x = 3' },
    { label: L('Vertical: −2y + 5', 'Vertical: −2y + 5'), value: 'y = −1' },
  ],
})

const P153c = (done = false): Scene => plane([-4, 4], [-5, 10], {
  fns: [
    { f: quad(1, 0, -1), tone: 'muted', ghost: true, label: 'f(x) = x² − 1' },
    { f: vertex(3, -2, -4), label: 'g(x) = 3f(x + 2) − 1' },
  ],
  ...(done ? { points: [{ x: 0, y: 8, label: '(0, 8)', tone: 'good' as const }] } : {}),
})

const EX153: Example[] = [
  {
    title: L('Shift f(x) = |x| right 3, reflect over x-axis, and shift up 2', 'Mueve f(x) = |x| 3 a la derecha, refleja en eje x y sube 2'),
    start: 'f(x) = |x|',
    scene: P153a(absFn(1, 0, 0), 'f(x) = |x|', [{ x: 0, y: 0, label: '(0, 0)' }], false),
    steps: [
      {
        op: 'rewrite', do: L('Shift right 3: replace x with x − 3', 'Mueve 3 a la derecha: sustituye x por x − 3'), focus: '|x|',
        math: 'y = |x − 3|',
        why: L('Horizontal shifts act opposite the sign: x − 3 moves the vertex to x = 3.', 'Las traslaciones horizontales actúan al revés: x − 3 lleva el vértice a x = 3.'),
        scene: P153a(absFn(1, 3, 0), 'y = |x − 3|', [{ x: 3, y: 0, label: '(3, 0)', tone: 'accent' }]),
        alts: [
          no('Write y = |x + 3|', 'Escribe y = |x + 3|', 'Adding 3 inside shifts LEFT to x = −3, not right.', 'Sumar 3 dentro mueve a la IZQUIERDA hacia x = −3, no a la derecha.'),
          no('Write y = |x| − 3', 'Escribe y = |x| − 3', 'Subtracting 3 outside shifts DOWN 3 instead of right 3.', 'Restar 3 fuera baja 3 unidades en vez de mover 3 a la derecha.'),
        ],
      },
      {
        op: 'rewrite', do: L('Reflect across the x-axis: multiply outside by −1', 'Refleja en el eje x: multiplica fuera por −1'), focus: '|x − 3|',
        math: 'y = −|x − 3|',
        why: L('A minus outside negates every y-value, flipping the V downward.', 'Un menos fuera cambia el signo de cada y e invierte la V hacia abajo.'),
        scene: P153a(absFn(-1, 3, 0), 'y = −|x − 3|', [{ x: 3, y: 0, label: '(3, 0)', tone: 'accent' }]),
        alts: [
          no('Write y = |−x − 3|', 'Escribe y = |−x − 3|', 'Putting the minus inside reflects across the y-axis instead of the x-axis.', 'Poner el menos dentro refleja en el eje y en vez del eje x.'),
          no('Write y = |x + 3|', 'Escribe y = |x + 3|', 'Flipping the sign inside shifts horizontally rather than reflecting vertically.', 'Cambiar el signo dentro traslada horizontalmente en vez de reflejar.'),
        ],
      },
      {
        op: 'rewrite', do: L('Shift up 2: add 2 outside', 'Sube 2: suma 2 fuera'), focus: '−|x − 3|',
        math: 'y = −|x − 3| + 2',
        why: L('Adding 2 outside raises every y-value by 2, placing the peak at (3, 2).', 'Sumar 2 fuera sube cada y en 2, situando el pico en (3, 2).'),
        scene: P153a(absFn(-1, 3, 2), 'y = −|x − 3| + 2', [{ x: 3, y: 2, label: '(3, 2)', tone: 'good' }, { x: 1, y: 0, label: '(1, 0)', tone: 'accent' }, { x: 5, y: 0, label: '(5, 0)', tone: 'accent' }]),
        alts: [
          no('Write y = −(|x − 3| + 2)', 'Escribe y = −(|x − 3| + 2)', 'That puts the shift before the flip, ending at −|x − 3| − 2 (down 2).', 'Eso aplica la subida antes del giro y acaba en −|x − 3| − 2 (2 abajo).'),
          no('Write y = −|x − 1|', 'Escribe y = −|x − 1|', 'Vertical shifts stay outside the bars; changing inside moves horizontally.', 'Las traslaciones verticales van fuera de las barras, no dentro.'),
        ],
      },
    ],
    check: {
      math: '−|3 − 3| + 2 = 2 | −|5 − 3| + 2 = 0',
      why: L('The vertex lands at (3, 2) and the arms open downward through (1, 0) and (5, 0).', 'El vértice cae en (3, 2) y los brazos bajan por (1, 0) y (5, 0).'),
    },
    answer: L('g(x) = −|x − 3| + 2', 'g(x) = −|x − 3| + 2'),
  },
  {
    title: L('Point (−1, 3) is on f. Find its image on g(x) = −2f(x − 4) + 5', 'El punto (−1, 3) está en f. Halla su imagen en g(x) = −2f(x − 4) + 5'),
    start: 'g(x) = −2f(x − 4) + 5',
    scene: FLOW153(0),
    steps: [
      {
        op: 'evaluate', do: L('Shift x₀ = −1 right by 4', 'Mueve x₀ = −1 4 unidades a la derecha'), focus: 'x − 4',
        math: 'x = −1 + 4 = 3',
        why: L('Setting x − 4 = −1 gives x = 3 so f receives the known input −1.', 'Al igualar x − 4 = −1 sale x = 3 para que f reciba la entrada conocida −1.'),
        scene: FLOW153(1),
        alts: [
          no('Subtract 4: x = −5', 'Resta 4: x = −5', 'Inside f(x − 4), minus 4 shifts RIGHT, so add 4 to x₀.', 'Dentro de f(x − 4), menos 4 mueve a la DERECHA, así que suma 4 a x₀.'),
          no('Multiply x by −2', 'Multiplica x por −2', '−2 sits outside f, so it scales y, never x.', '−2 está fuera de f, así que escala y, nunca x.'),
        ],
      },
      {
        op: 'substitute', do: L('Substitute x = 3 and f(−1) = 3', 'Sustituye x = 3 y f(−1) = 3'), focus: '3',
        math: 'g(3) = −2(3) + 5',
        why: L('Since f(3 − 4) = f(−1) = 3, replace the whole f(x − 4) block with 3.', 'Como f(3 − 4) = f(−1) = 3, reemplaza todo el bloque f(x − 4) por 3.'),
        alts: [
          no('Plug x = −1 into −2x + 5', 'Pon x = −1 en −2x + 5', 'Replace f(−1) with the y-value 3, not the x-value −1.', 'Sustituye f(−1) por el valor y = 3, no por x = −1.'),
          no('Add 5 before multiplying by −2', 'Suma 5 antes de multiplicar por −2', 'Order of operations multiplies by −2 before adding 5.', 'La jerarquía multiplica por −2 antes de sumar 5.'),
        ],
      },
      {
        op: 'evaluate', do: L('Scale by −2, then add 5', 'Escala por −2 y luego suma 5'), focus: '−2(3) + 5',
        math: 'g(3) = −6 + 5 = −1',
        why: L('Vertical reflection and stretch happen first (−6), then the + 5 shift lands at −1.', 'Primero se refleja y estira (−6), y luego + 5 lleva a −1.'),
        scene: FLOW153(2),
        alts: [
          no('Compute −2(3 + 5) = −16', 'Calcula −2(3 + 5) = −16', '5 is outside the product −2f(...); multiply first, then add 5.', '5 está fuera del producto −2f(...); multiplica primero y luego suma 5.'),
          no('Drop the minus: 6 + 5 = 11', 'Quita el menos: 6 + 5 = 11', 'The negative in −2 flips the sign: −2 × 3 = −6.', 'El signo negativo en −2 invierte el signo: −2 × 3 = −6.'),
        ],
      },
    ],
    check: {
      math: '−2(3) + 5 = −1',
      why: L('At x = 3, the input 3 − 4 = −1 gives f(−1) = 3, and −2 × 3 + 5 = −1, so the new point is (3, −1).', 'En x = 3, la entrada 3 − 4 = −1 da f(−1) = 3, y −2 × 3 + 5 = −1, así que el nuevo punto es (3, −1).'),
    },
    answer: L('(3, −1)', '(3, −1)'),
  },
  {
    title: L('Find the y-intercept of g(x) = 3f(x + 2) − 1 when f(x) = x² − 1', 'Halla el corte y de g(x) = 3f(x + 2) − 1 si f(x) = x² − 1'),
    start: 'g(x) = 3f(x + 2) − 1, f(x) = x² − 1',
    scene: P153c(false),
    steps: [
      {
        op: 'substitute', do: L('Plug x = 0 into g(x)', 'Sustituye x = 0 en g(x)'), focus: 'g(x) = 3f(x + 2) − 1',
        math: 'g(0) = 3f(2) − 1',
        why: L('The y-intercept sits at x = 0, which feeds 0 + 2 = 2 into f.', 'El corte con el eje y está en x = 0, lo que mete 0 + 2 = 2 en f.'),
        alts: [
          no('Use g(0) = 3f(0) − 1', 'Usa g(0) = 3f(0) − 1', 'That ignores the horizontal shift x + 2, which pulls f(2) onto the y-axis.', 'Eso ignora el desplazamiento x + 2, que trae f(2) al eje y.'),
          no('Plug x = −2 to get g(−2) = 3f(0) − 1', 'Pon x = −2 para sacar g(−2) = 3f(0) − 1', 'That finds the new vertex at x = −2, not the y-intercept at x = 0.', 'Eso halla el nuevo vértice en x = −2, no el corte en x = 0.'),
        ],
      },
      {
        op: 'evaluate', do: L('Evaluate f(2) = 2² − 1', 'Calcula f(2) = 2² − 1'), focus: 'f(2)',
        math: 'f(2) = 4 − 1 = 3',
        why: L('Substitute 2 into f(x) = x² − 1 before scaling by 3.', 'Sustituye 2 en f(x) = x² − 1 antes de escalar por 3.'),
        alts: [
          no('Evaluate f(−2) instead', 'Calcula f(−2) en su lugar', 'Here x + 2 at x = 0 is +2; while (−2)² matches here, always plug 0 + 2 = 2.', 'Aquí x + 2 en x = 0 vale +2; aunque (−2)² coincida, usa siempre 0 + 2 = 2.'),
          no('Compute f(2) = 2² = 4', 'Calcula f(2) = 2² = 4', 'Keep the − 1 in f(x) = x² − 1: 4 − 1 = 3.', 'Conserva el − 1 en f(x) = x² − 1: 4 − 1 = 3.'),
        ],
      },
      {
        op: 'substitute', do: L('Substitute f(2) = 3 into g(0) = 3f(2) − 1', 'Sustituye f(2) = 3 en g(0) = 3f(2) − 1'), focus: '3',
        math: 'g(0) = 3(3) − 1 = 8',
        why: L('3 × 3 − 1 = 9 − 1 = 8, placing the y-intercept at (0, 8).', '3 × 3 − 1 = 9 − 1 = 8, situando el corte en (0, 8).'),
        scene: P153c(true),
        alts: [
          no('Multiply 3 × 2 − 1 = 5', 'Multiplica 3 × 2 − 1 = 5', 'Substitute the output f(2) = 3, not the input 2.', 'Sustituye la salida f(2) = 3, no la entrada 2.'),
          no('Compute 3(3 − 1) = 6', 'Calcula 3(3 − 1) = 6', 'The − 1 is outside the multiplication: 3(3) − 1 = 8.', 'El − 1 queda fuera del producto: 3(3) − 1 = 8.'),
        ],
      },
    ],
    check: {
      math: '3((0 + 2)² − 1) − 1 = 8',
      why: L('(0 + 2)² − 1 = 3, and 3 × 3 − 1 = 8, confirming (0, 8).', '(0 + 2)² − 1 = 3, y 3 × 3 − 1 = 8, confirmando (0, 8).'),
    },
    answer: L('(0, 8)', '(0, 8)'),
  },
]

const FIG153: Lesson['figure'] = {
  scene: plane([-4, 6], [-3, 6], {
    fns: [
      { f: quad(1, 0, 0), tone: 'muted', ghost: true, label: 'y = x²' },
      { f: vertex(-1, 2, 4), label: 'y = −(x − 2)² + 4' },
    ],
    points: [
      { x: 0, y: 0, label: '(0, 0)', tone: 'muted' },
      { x: 2, y: 4, label: '(2, 4)', tone: 'good' },
    ],
  }),
  caption: L('Moving y = x² right 2, flipping across the x-axis, and shifting up 4 sends the vertex from (0, 0) to (2, 4).', 'Mover y = x² 2 a la derecha, reflejar en el eje x y subir 4 lleva el vértice de (0, 0) a (2, 4).'),
}

/* ---------- Worked examples & figure: 15.4 Interpreting Constants & Equivalent Forms ---------- */
const P154a = (done = false): Scene => plane([0, 10], [-5, 12], {
  fns: [{ f: quad(1, -10, 21), label: done ? 'f(x) = (x − 5)² − 4' : 'f(x) = x² − 10x + 21' }],
  ...(done ? { points: [{ x: 5, y: -4, label: '(5, −4)', tone: 'good' as const }] } : {}),
})

const T154b = (v0: string, focusRow?: number): Scene => ({
  kind: 'table', head: ['t', 'V(t)'],
  rows: [['0', v0], ['1', '800'], ['2', '1600']],
  ...(focusRow !== undefined ? { focus: { row: focusRow } } : {}),
})

const FLOW154 = (focus: number): Scene => ({
  kind: 'flow', focus,
  nodes: [
    { label: L('Half-year factor', 'Factor semestral'), value: '1.1 (+10%)' },
    { label: L('Square for 1 year', 'Cuadrado (1 año)'), value: '1.1² = 1.21' },
    { label: L('Annual increase', 'Aumento anual'), value: '+21%' },
  ],
})

const EX154: Example[] = [
  {
    title: L('Rewrite f(x) = x² − 10x + 21 to display its minimum value', 'Reescribe f(x) = x² − 10x + 21 para mostrar su valor mínimo'),
    start: 'f(x) = x² − 10x + 21',
    scene: P154a(false),
    steps: [
      {
        op: 'evaluate', do: L('Find the square corner: (half of −10)²', 'Halla la esquina: (mitad de −10)²'), focus: '− 10x',
        math: '(−10/2)² = 25',
        why: L('Half of −10 is −5, and (−5)² = 25 completes (x − 5)².', 'La mitad de −10 es −5, y (−5)² = 25 completa (x − 5)².'),
        alts: [
          no('Factor as (x − 3)(x − 7)', 'Factoriza como (x − 3)(x − 7)', 'Factored form is equivalent, but it displays the zeros (3 and 7), not the minimum value.', 'La forma factorizada es equivalente, pero muestra los ceros (3 y 7), no el mínimo.'),
          no('Use (−10)² = 100', 'Usa (−10)² = 100', 'Always square HALF of b: (−5)² = 25, not b².', 'Eleva siempre la MITAD de b: (−5)² = 25, no b².'),
        ],
      },
      {
        op: 'rewrite', do: L('Add 25 and subtract 25 to keep f unchanged', 'Suma 25 y resta 25 para no cambiar f'), focus: '25',
        math: 'f(x) = (x² − 10x + 25) − 25 + 21',
        why: L('Adding and subtracting 25 on the same side adds 0, preserving equivalence.', 'Sumar y restar 25 en el mismo lado suma 0 y mantiene la equivalencia.'),
        alts: [
          no('Add 25 without subtracting 25', 'Suma 25 sin restar 25', 'Adding 25 alone shifts the graph up 25 units, creating a different function.', 'Sumar 25 sin restarlo sube la gráfica 25 unidades y cambia la función.'),
          no('Add 25 to 21: (x − 5)² + 46', 'Suma 25 a 21: (x − 5)² + 46', 'To balance +25 inside the square, subtract 25 outside: −25 + 21 = −4.', 'Para compensar +25 dentro, resta 25 fuera: −25 + 21 = −4.'),
        ],
      },
      {
        op: 'factor', do: L('Write the perfect square and combine constants', 'Escribe el cuadrado perfecto y combina constantes'), focus: 'x² − 10x + 25',
        math: 'f(x) = (x − 5)² − 4',
        why: L('Since (x − 5)² ≥ 0, the minimum value −4 now appears directly as a constant.', 'Como (x − 5)² ≥ 0, el valor mínimo −4 aparece ahora directamente como constante.'),
        scene: P154a(true),
        alts: [
          no('Write f(x) = (x + 5)² − 4', 'Escribe f(x) = (x + 5)² − 4', 'The middle term is −10x, so the binomial is (x − 5)².', 'El término medio es −10x, así que el binomio es (x − 5)².'),
          no('Say the minimum value is 5', 'Di que el valor mínimo es 5', 'x = 5 is WHERE the minimum occurs; the minimum VALUE is k = −4.', 'x = 5 es DÓNDE ocurre el mínimo; el VALOR mínimo es k = −4.'),
        ],
      },
    ],
    check: {
      math: '(5 − 5)² − 4 = −4 | 5² − 10(5) + 21 = −4',
      why: L('Both forms equal −4 at x = 5, and vertex form displays −4 as an explicit constant.', 'Ambas formas valen −4 en x = 5, y la forma de vértice muestra −4 como constante explícita.'),
    },
    answer: L('f(x) = (x − 5)² − 4 (minimum value −4)', 'f(x) = (x − 5)² − 4 (valor mínimo −4)'),
  },
  {
    title: L('Rewrite V(t) = 50(2)ᵗ⁺³ to display the initial value V(0)', 'Reescribe V(t) = 50(2)ᵗ⁺³ para mostrar el valor inicial V(0)'),
    start: 'V(t) = 50(2)ᵗ⁺³',
    scene: T154b('?'),
    steps: [
      {
        op: 'rewrite', do: L('Split the exponent using bᵗ⁺³ = b³ · bᵗ', 'Separa el exponente con bᵗ⁺³ = b³ · bᵗ'), focus: '(2)ᵗ⁺³',
        math: 'V(t) = 50(2³)(2)ᵗ',
        why: L('Separating the +3 isolates a pure (2)ᵗ factor so the coefficient shows V(0).', 'Separar el +3 aísla un factor puro (2)ᵗ para que el coeficiente muestre V(0).'),
        alts: [
          no('Read the initial value as 50', 'Lee el valor inicial como 50', 'At t = 0 the exponent is 0 + 3 = 3, not 0, so V(0) ≠ 50.', 'En t = 0 el exponente es 0 + 3 = 3, no 0, así que V(0) ≠ 50.'),
          no('Split as 50(2)ᵗ + 2³', 'Separa como 50(2)ᵗ + 2³', 'Adding exponents means multiplying powers, not adding them.', 'Sumar exponentes equivale a multiplicar potencias, no a sumarlas.'),
        ],
      },
      {
        op: 'evaluate', do: L('Evaluate 2³', 'Calcula 2³'), focus: '2³',
        math: 'V(t) = 50(8)(2)ᵗ',
        why: L('2 × 2 × 2 = 8.', '2 × 2 × 2 = 8.'),
        alts: [
          no('Compute 2 × 3 = 6', 'Calcula 2 × 3 = 6', '2³ multiplies three factors of 2: 2 × 2 × 2 = 8.', '2³ multiplica tres factores de 2: 2 × 2 × 2 = 8.'),
          no('Multiply 50 × 2 first to get 100³', 'Multiplica 50 × 2 primero para sacar 100³', 'The exponent applies only to 2, not to 50.', 'El exponente actúa solo sobre el 2, no sobre 50.'),
        ],
      },
      {
        op: 'evaluate', do: L('Multiply 50 × 8', 'Multiplica 50 × 8'), focus: '50(8)',
        math: 'V(t) = 400(2)ᵗ',
        why: L('Now the coefficient 400 displays V(0) directly.', 'Ahora el coeficiente 400 muestra V(0) directamente.'),
        scene: T154b('400', 0),
        alts: [
          no('Multiply 8 × 2 to get 50(16)ᵗ', 'Multiplica 8 × 2 para sacar 50(16)ᵗ', 'Only the second 2 has exponent t; 8 combines with 50, not with 2ᵗ.', 'Solo el segundo 2 lleva exponente t; 8 se junta con 50, no con 2ᵗ.'),
          no('Add 50 + 8 = 58', 'Suma 50 + 8 = 58', '50(8) is multiplication: 50 × 8 = 400.', '50(8) es multiplicación: 50 × 8 = 400.'),
        ],
      },
    ],
    check: {
      math: '50(2)³ = 400',
      why: L('At t = 0, both forms give 400; at t = 1, both give 800.', 'En t = 0 ambas formas dan 400; en t = 1 ambas dan 800.'),
    },
    answer: L('V(t) = 400(2)ᵗ (initial value 400)', 'V(t) = 400(2)ᵗ (valor inicial 400)'),
  },
  {
    title: L('Rewrite A(t) = 200(1.1)²ᵗ to display the annual percent increase', 'Reescribe A(t) = 200(1.1)²ᵗ para mostrar el aumento anual'),
    start: 'A(t) = 200(1.1)²ᵗ',
    scene: FLOW154(0),
    steps: [
      {
        op: 'rewrite', do: L('Rewrite (1.1)²ᵗ as (1.1²)ᵗ', 'Reescribe (1.1)²ᵗ como (1.1²)ᵗ'), focus: '(1.1)²ᵗ',
        math: 'A(t) = 200(1.1²)ᵗ',
        why: L('By the power-of-a-power rule, moving 2 inside leaves a pure exponent t (years).', 'Por potencia de potencia, meter el 2 deja un exponente puro t (años).'),
        scene: FLOW154(1),
        alts: [
          no('Multiply 200 by 2 to write 400(1.1)ᵗ', 'Multiplica 200 por 2 para escribir 400(1.1)ᵗ', 'The 2 is an exponent on 1.1, not a factor multiplying 200.', 'El 2 es exponente de 1.1, no un factor que multiplica a 200.'),
          no('Multiply 1.1 by 2 to write 2.2', 'Multiplica 1.1 por 2 para escribir 2.2', 'Exponent 2 squares the base (1.1²), rather than doubling it.', 'El exponente 2 eleva la base al cuadrado (1.1²), no la duplica.'),
        ],
      },
      {
        op: 'evaluate', do: L('Compute 1.1²', 'Calcula 1.1²'), focus: '1.1²',
        math: 'A(t) = 200(1.21)ᵗ',
        why: L('1.1 × 1.1 = 1.21 is the exact 1-year growth factor.', '1.1 × 1.1 = 1.21 es el factor exacto de crecimiento en 1 año.'),
        scene: FLOW154(2),
        alts: [
          no('Double 10% to 1.20', 'Duplica 10% a 1.20', 'Two 10% increases compound: 1.1 × 1.1 = 1.21, not 1.20.', 'Dos aumentos del 10% se acumulan: 1.1 × 1.1 = 1.21, no 1.20.'),
          no('Keep 1.1 as the annual base', 'Deja 1.1 como base anual', '1.1 is the half-year factor because the exponent is 2t.', '1.1 es el factor semestral porque el exponente es 2t.'),
        ],
      },
      {
        op: 'evaluate', do: L('Subtract 1 to read the annual rate', 'Resta 1 para leer la tasa anual'), focus: '1.21',
        math: '1.21 − 1 = 0.21',
        why: L('A growth factor of 1.21 means +0.21, or a 21% increase each year.', 'Un factor de 1.21 significa +0.21, o un 21% de aumento cada año.'),
        alts: [
          no('Read 1.21 as 121% increase', 'Lee 1.21 como 121% de aumento', '1.21 is 121% of the previous value — an increase of 21%, not 121%.', '1.21 es el 121% del valor previo: un aumento de 21%, no de 121%.'),
          no('Read 0.21 as 2.1%', 'Lee 0.21 como 2.1%', 'Multiply the decimal by 100 to convert to percent: 0.21 = 21%.', 'Multiplica el decimal por 100 para pasar a porcentaje: 0.21 = 21%.'),
        ],
      },
    ],
    check: {
      math: '200(1.1)² = 200(1.21) = 242',
      why: L('After 1 year, both forms equal 242, which is 21% above 200.', 'Tras 1 año, ambas formas dan 242, que es un 21% por encima de 200.'),
    },
    answer: L('A(t) = 200(1.21)ᵗ (21% annual increase)', 'A(t) = 200(1.21)ᵗ (21% de aumento anual)'),
  },
]

const FIG154: Lesson['figure'] = {
  scene: plane([-1, 7], [-9, 12], {
    fns: [{ f: quad(2, -12, 10), label: 'f(x) = 2(x − 3)² − 8' }],
    points: [
      { x: 0, y: 10, label: '(0, 10)', tone: 'accent' },
      { x: 1, y: 0, label: '(1, 0)', tone: 'accent2' },
      { x: 5, y: 0, label: '(5, 0)', tone: 'accent2' },
      { x: 3, y: -8, label: '(3, −8)', tone: 'good' },
    ],
  }),
  caption: L('One parabola, three forms: standard displays (0, 10), factored displays x = 1 and x = 5, and vertex displays minimum −8.', 'Una parábola, tres formas: la estándar muestra (0, 10), la factorizada muestra x = 1 y x = 5, y la de vértice muestra el mínimo −8.'),
}

/* ---------- Unit 15: 4 SAT Advanced Math Lessons ---------- */
export const U15: Unit = {
  id: 'u15',
  title: L('Nonlinear Systems & Function Transformations', 'Sistemas no lineales y transformaciones'),
  summary: L('Solving line–parabola and line–circle systems, graphing function shifts and stretches, and decoding constants in SAT nonlinear models.', 'Resolver sistemas recta-parábola y recta-círculo, graficar traslaciones y estiramientos, e interpretar constantes en modelos no lineales del SAT.'),
  lessons: [
    {
      id: '15.1', unitId: 'u15', skill: 'linear-quadratic-systems', minutes: 14,
      examples: EX151, figure: FIG151,
      title: L('Line–Parabola Systems & Discriminant Intersections', 'Sistemas recta-parábola y cortes con el discriminante'),
      objective: L('Solve linear–quadratic systems by substitution and use the discriminant to count line–parabola intersections.', 'Resolver sistemas lineal-cuadráticos por sustitución y usar el discriminante para contar cortes entre recta y parábola.'),
      teach: [
        L('A linear–quadratic system pairs a parabola y = ax² + bx + c with a line y = mx + k; every solution (x, y) is a crossing or tangent point. Set ax² + bx + c = mx + k and collect every term on one side to build Ax² + Bx + C = 0. For y = x² − 2x − 3 and y = x + 1, equating gives x² − 3x − 4 = 0, factoring as (x − 4)(x + 1) = 0 for x = 4 and x = −1.',
          'Un sistema lineal-cuadrático une una parábola y = ax² + bx + c con una recta y = mx + k; cada solución (x, y) es un corte o tangencia. Iguala ax² + bx + c = mx + k y reúne todo en un lado: Ax² + Bx + C = 0. Con y = x² − 2x − 3 frente a y = x + 1, queda x² − 3x − 4 = 0, factorizado en (x − 4)(x + 1) = 0 para x = 4 y x = −1.'),
        L('Plug each x back into y = mx + k to finish the pairs (4, 5) and (−1, 0). Better yet, the combined discriminant D = B² − 4AC (also Δ) counts intersections instantly: D > 0 means 2 crossings, D = 0 means 1 tangent touch, and D < 0 means 0 real intersections.',
          'Sustituye cada x en y = mx + k para completar (4, 5) y (−1, 0). Además, el discriminante combinado D = B² − 4AC (o Δ) cuenta cortes al instante: D > 0 indica 2 cortes, D = 0 indica 1 toque tangente y D < 0 indica 0 cortes reales.'),
        L('SAT Module 2 often asks for a constant k forcing 1 solution. For y = x² − 4x + 5 and y = 2x + k, rearrange to x² − 6x + 5 − k = 0, set D = (−6)² − 4(1)(5 − k) = 16 + 4k = 0, and get k = −4. Always verify whether the prompt asks for x, y, or the sum −B/A.',
          'El Módulo 2 del SAT suele pedir k para lograr 1 solución. Con y = x² − 4x + 5 frente a y = 2x + k, pasa a x² − 6x + 5 − k = 0, iguala D = (−6)² − 4(1)(5 − k) = 16 + 4k = 0 y halla k = −4. Revisa si piden x, y o la suma −B/A.'),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'ladder',
            title: L('Substitute y = x + 1 into y = x² − 2x − 3', 'Sustituye y = x + 1 en y = x² − 2x − 3'),
            steps: [
              { parts: ['x² − 2x − 3', 'x + 1'], op: '−x − 1', note: L('Equate both y-rules and gather terms left', 'Iguala ambas reglas de y y reúne a la izquierda') },
              { parts: ['x² − 3x − 4', '0'], note: L('Factor the standard quadratic', 'Factoriza la cuadrática estándar') },
              { parts: ['(x − 4)(x + 1)', '0'], note: L('Solve each factor for x', 'Resuelve cada factor para x') },
              { parts: ['x = 4  |  x = −1'], note: L('Plug each x into y = x + 1', 'Sustituye cada x en y = x + 1') },
              { parts: ['(4, 5)  |  (−1, 0)'], badge: { tone: 'good', text: L('2 intersection points', '2 puntos de corte') } },
            ],
            check: L('Check at (4, 5): 4² − 2(4) − 3 = 5 and 4 + 1 = 5', 'Comprueba en (4, 5): 4² − 2(4) − 3 = 5 y 4 + 1 = 5'),
          },
        },
        {
          after: 1,
          graphic: {
            kind: 'scene',
            title: L('Sliding y = 2x + k across y = x² − 4x + 5: D > 0, D = 0, D < 0', 'Deslizar y = 2x + k sobre y = x² − 4x + 5: D > 0, D = 0, D < 0'),
            frames: [
              {
                scene: plane([-1, 6], [-2, 12], {
                  fns: [{ f: quad(1, -4, 5), label: 'y = x² − 4x + 5' }, { f: line(2, -3), tone: 'accent2', label: 'y = 2x − 3' }],
                  points: [{ x: 2, y: 1, label: '(2, 1)', tone: 'good' }, { x: 4, y: 5, label: '(4, 5)', tone: 'good' }],
                }),
                caption: L('k = −3 gives D = 4 > 0: 2 intersections at (2, 1) and (4, 5).', 'k = −3 da D = 4 > 0: 2 cortes en (2, 1) y (4, 5).'),
              },
              {
                scene: plane([-1, 6], [-2, 12], {
                  fns: [{ f: quad(1, -4, 5), label: 'y = x² − 4x + 5' }, { f: line(2, -4), tone: 'accent2', label: 'y = 2x − 4' }],
                  points: [{ x: 3, y: 2, label: '(3, 2)', tone: 'good' }],
                }),
                caption: L('k = −4 gives D = 0: 1 tangent touch at (3, 2).', 'k = −4 da D = 0: 1 toque tangente en (3, 2).'),
              },
              {
                scene: plane([-1, 6], [-2, 12], {
                  fns: [{ f: quad(1, -4, 5), label: 'y = x² − 4x + 5' }, { f: line(2, -5), tone: 'bad', label: 'y = 2x − 5' }],
                }),
                caption: L('k = −5 gives D = −4 < 0: 0 real intersections.', 'k = −5 da D = −4 < 0: 0 cortes reales.'),
              },
            ],
          },
        },
      ],
      keyPoints: [
        { label: L('Equate and set to 0', 'Iguala y lleva a 0'), text: L('Set ax² + bx + c = mx + k and rearrange to Ax² + Bx + C = 0 before solving or computing D.', 'Plantea ax² + bx + c = mx + k y reordena a Ax² + Bx + C = 0 antes de resolver o calcular D.') },
        { label: L('Discriminant counts hits', 'El discriminante cuenta cortes'), text: L('Use D = B² − 4AC on the combined equation: D > 0 → 2 hits, D = 0 → 1 tangent, D < 0 → 0 hits.', 'Usa D = B² − 4AC en la ecuación combinada: D > 0 → 2 cortes, D = 0 → 1 tangente, D < 0 → 0 cortes.') },
        { label: L('Substitute back for y', 'Sustituye de vuelta para y'), text: L('Plug every valid x into the linear equation y = mx + k — it is faster and less error-prone than the quadratic.', 'Mete cada x válida en la ecuación lineal y = mx + k: es más rápido y seguro que la cuadrática.') },
        { label: L('Sum of x-coordinates', 'Suma de coordenadas x'), text: L('When 2 intersections exist, the sum of their x-values is directly −B/A from Ax² + Bx + C = 0.', 'Cuando hay 2 cortes, la suma de sus x es directamente −B/A en Ax² + Bx + C = 0.') },
      ],
      watchOut: L('Do not compute D on the parabola alone — subtract the line first! For y = x² + 5 and y = 4x + 1, the parabola alone has D = −20, yet setting them equal gives x² − 4x + 4 = 0 with D = 0, so the graphs DO touch at (2, 9).',
        'No calcules D solo con la parábola: resta primero la recta. En y = x² + 5 con y = 4x + 1, la parábola sola tiene D = −20, pero al igualar queda x² − 4x + 4 = 0 con D = 0, así que SÍ se tocan en (2, 9).'),
      callout: L('Subtract the line from the parabola first, then let D = B² − 4AC count the intersections.', 'Resta primero la recta a la parábola y luego deja que D = B² − 4AC cuente los cortes.'),
      interactive: {
        kind: 'graph',
        goal: L('Adjust a, b, and c on the combined quadratic y = x² − 4x + c to hit all 3 intersection cases: 2 crossings (D > 0), 1 touch (D = 0), and 0 misses (D < 0).', 'Ajusta a, b y c en la cuadrática combinada y = x² − 4x + c para lograr los 3 casos de corte: 2 cruces (D > 0), 1 toque (D = 0) y 0 cortes (D < 0).'),
        hint: L('Start at c = 5 (D = −4). Lower c to 3 for 2 crossings (D = 4), set c = 4 for 1 tangent touch (D = 0), then return c to 5 for 0 crossings.', 'Empieza en c = 5 (D = −4). Baja c a 3 para 2 cortes (D = 4), pon c = 4 para 1 toque tangente (D = 0) y vuelve a c = 5 para 0 cortes.'),
        params: { mode: 'discriminant', start: { type: 'quad', a: 1, b: -4, c: 5 } },
      },
      quiz: quiz('15.1', 'linear-quadratic-systems', [
        {
          q: ['The system y = x² − 5 and y = 4x has two solutions. What is the positive x-coordinate of intersection?', 'El sistema y = x² − 5 con y = 4x tiene dos soluciones. ¿Cuál es la coordenada x positiva del corte?'],
          choices: ['1', '4', '5', '20'], answer: 2,
          why: ['Set x² − 5 = 4x to get x² − 4x − 5 = 0, which factors as (x − 5)(x + 1) = 0. The positive root is x = 5 (20 is the y-value).', 'Iguala x² − 5 = 4x para obtener x² − 4x − 5 = 0, que factoriza en (x − 5)(x + 1) = 0. La raíz positiva es x = 5 (20 es el valor de y).'],
        },
        {
          q: ['Where do the parabola y = x² + 1 and the line y = 2x + 4 intersect?', '¿Dónde se cortan la parábola y = x² + 1 y la recta y = 2x + 4?'],
          choices: [['(−3, −2) and (1, 6)', '(−3, −2) y (1, 6)'], ['(3, 10) and (−1, 2)', '(3, 10) y (−1, 2)'], ['(3, 4) and (−1, 0)', '(3, 4) y (−1, 0)'], ['(3, 10) only', 'Solo (3, 10)']], answer: 1,
          why: ['x² + 1 = 2x + 4 gives x² − 2x − 3 = (x − 3)(x + 1) = 0, so x = 3 or x = −1. Plugging into y = 2x + 4 gives (3, 10) and (−1, 2).', 'x² + 1 = 2x + 4 da x² − 2x − 3 = (x − 3)(x + 1) = 0, así que x = 3 o x = −1. En y = 2x + 4 salen (3, 10) y (−1, 2).'],
        },
        {
          q: ['How many real solutions does the system y = x² + 3x + 6 and y = x + 2 have?', '¿Cuántas soluciones reales tiene el sistema y = x² + 3x + 6 con y = x + 2?'],
          choices: ['0', '1', '2'], answer: 0,
          why: ['Equating gives x² + 2x + 4 = 0. Its discriminant is D = 2² − 4(1)(4) = 4 − 16 = −12, which is negative, so there are 0 real solutions.', 'Al igualar queda x² + 2x + 4 = 0. Su discriminante es D = 2² − 4(1)(4) = 4 − 16 = −12, negativo, así que hay 0 soluciones reales.'],
        },
        {
          q: ['For what value of k is the line y = 4x + k tangent to y = x² + 2x + 5 (exactly 1 intersection)?', '¿Para qué valor de k la recta y = 4x + k es tangente a y = x² + 2x + 5 (exactamente 1 corte)?'],
          choices: ['−4', '1', '5', '4'], answer: 3,
          why: ['x² + 2x + 5 = 4x + k gives x² − 2x + 5 − k = 0. Setting D = (−2)² − 4(1)(5 − k) = 4 − 20 + 4k = 0 yields 4k = 16, so k = 4.', 'x² + 2x + 5 = 4x + k da x² − 2x + 5 − k = 0. Igualar D = (−2)² − 4(1)(5 − k) = 4 − 20 + 4k = 0 da 4k = 16, así que k = 4.'],
        },
        {
          q: ['If (x, y) is the unique solution to y = x² − 6x + 11 and y = −2x + 7, what is the value of y?', 'Si (x, y) es la única solución de y = x² − 6x + 11 con y = −2x + 7, ¿cuál es el valor de y?'],
          choices: ['2', '3', '7', '11'], answer: 1,
          why: ['x² − 6x + 11 = −2x + 7 gives x² − 4x + 4 = (x − 2)² = 0, so x = 2. Substituting into y = −2(2) + 7 gives y = 3.', 'x² − 6x + 11 = −2x + 7 da x² − 4x + 4 = (x − 2)² = 0, así que x = 2. Al sustituir en y = −2(2) + 7 resulta y = 3.'],
        },
      ]),
    },
    {
      id: '15.2', unitId: 'u15', skill: 'circle-line-systems', minutes: 14,
      examples: EX152, figure: FIG152,
      title: L('Nonlinear Systems With Circles & Substitution Shortcuts', 'Sistemas no lineales con círculos y atajos de sustitución'),
      objective: L('Solve line–circle systems by substitution and evaluate target expressions directly using algebraic identities.', 'Resolver sistemas recta-círculo por sustitución y hallar expresiones objetivo directamente con identidades algebraicas.'),
      teach: [
        L('A circle centered at the origin with radius r satisfies x² + y² = r². Like a parabola, a line cuts a circle at 2 points, touches it at 1 tangent point, or misses it. Substitute the line into the circle: plugging y = x + 1 into x² + y² = 25 gives x² + (x + 1)² = 25, simplifying to 2x² + 2x − 24 = 0, then x² + x − 12 = 0, giving (3, 4) and (−4, −3).',
          'Un círculo centrado en el origen de radio r cumple x² + y² = r². Como con una parábola, una recta lo corta en 2 puntos, lo toca en 1 punto tangente o no lo toca. Sustituye la recta en el círculo: poner y = x + 1 en x² + y² = 25 da x² + (x + 1)² = 25, luego 2x² + 2x − 24 = 0 y x² + x − 12 = 0, dando (3, 4) y (−4, −3).'),
        L('Vertical lines (x = c) or horizontal lines (y = c) solve even faster: x = 3 in x² + y² = 25 yields 9 + y² = 25, so y² = 16 and y = ±4, giving (3, 4) and (3, −4). For slanted lines, expand the full binomial (x + 1)² = x² + 2x + 1 and divide out common factors like 2 first.',
          'Las rectas verticales (x = c) u horizontales (y = c) salen aún más rápido: x = 3 en x² + y² = 25 da 9 + y² = 25, así que y² = 16 e y = ±4, dando (3, 4) y (3, −4). En rectas inclinadas, desarrolla (x + 1)² = x² + 2x + 1 y divide entre factores comunes como 2.'),
        L('SAT Module 2 often asks directly for xy or x² + y² without needing x and y separately. Given x + y = 7 and x² + y² = 29, square the line to get x² + 2xy + y² = 49, plug in 29 to get 29 + 2xy = 49, and solve xy = 10 — even when x and y are irrational.',
          'El Módulo 2 del SAT suele pedir xy o x² + y² sin hallar x e y aparte. Con x + y = 7 y x² + y² = 29, eleva la recta al cuadrado: x² + 2xy + y² = 49, sustituye 29 para obtener 29 + 2xy = 49 y halla xy = 10, incluso si x e y son irracionales.'),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'ladder',
            title: L('Substitute y = x + 1 into x² + y² = 25', 'Sustituye y = x + 1 en x² + y² = 25'),
            steps: [
              { parts: ['x² + (x + 1)²', '25'], note: L('Replace y with (x + 1) and expand', 'Reemplaza y por (x + 1) y desarrolla') },
              { parts: ['2x² + 2x + 1', '25'], op: '−25', note: L('Subtract 25 to equal 0', 'Resta 25 para igualar a 0') },
              { parts: ['2x² + 2x − 24', '0'], op: '÷2', note: L('Divide by 2 before factoring', 'Divide entre 2 antes de factorizar') },
              { parts: ['x² + x − 12', '0'], note: L('Factor as (x + 4)(x − 3) = 0', 'Factoriza en (x + 4)(x − 3) = 0') },
              { parts: ['(3, 4)  |  (−4, −3)'], badge: { tone: 'good', text: L('2 points on the circle', '2 puntos en el círculo') } },
            ],
            check: L('Check: 3² + 4² = 25 and (−4)² + (−3)² = 25', 'Comprueba: 3² + 4² = 25 y (−4)² + (−3)² = 25'),
          },
        },
        {
          after: 2,
          graphic: {
            kind: 'compare',
            title: L('Find xy from x + y = 7 and x² + y² = 29', 'Halla xy con x + y = 7 y x² + y² = 29'),
            cols: [
              {
                heading: L('Long way: solve for x and y', 'Vía larga: despejar x e y'),
                tone: 'accent2',
                steps: [
                  { parts: ['y = 7 − x'] },
                  { parts: ['x² + (7 − x)² = 29'] },
                  { parts: ['2x² − 14x + 20 = 0'] },
                  { parts: ['x = 5, y = 2 → xy = 10'] },
                ],
                footer: L('Slow if roots involve square roots.', 'Lento si las raíces llevan radicales.'),
              },
              {
                heading: L('SAT shortcut: square x + y', 'Atajo SAT: eleva x + y al cuadrado'),
                tone: 'good',
                steps: [
                  { parts: ['(x + y)²', '49'] },
                  { parts: ['x² + 2xy + y²', '49'] },
                  { parts: ['29 + 2xy', '49'], op: '−29' },
                  { parts: ['xy', '10'], badge: { tone: 'good', text: L('Direct in 3 lines', 'Directo en 3 líneas') } },
                ],
                footer: L('Works even when x and y are irrational!', '¡Sirve incluso con x e y irracionales!'),
              },
            ],
          },
        },
      ],
      keyPoints: [
        { label: L('Circle equation', 'Ecuación del círculo'), text: L('x² + y² = r² puts every point at distance r from (0, 0); shifted circles use (x − h)² + (y − k)² = r².', 'x² + y² = r² sitúa cada punto a distancia r de (0, 0); los trasladados usan (x − h)² + (y − k)² = r².') },
        { label: L('Keep the middle term', 'Conserva el término medio'), text: L('When substituting y = x + k into y², expand (x + k)² = x² + 2kx + k², never x² + k².', 'Al sustituir y = x + k en y², desarrolla (x + k)² = x² + 2kx + k², nunca x² + k².') },
        { label: L('Divide out GCF early', 'Divide el factor común antes'), text: L('Slanted-line substitutions often yield 2x² + 2bx + 2c = 0; dividing by 2 makes factoring fast.', 'Sustituir rectas inclinadas suele dar 2x² + 2bx + 2c = 0; dividir entre 2 agiliza factorizar.') },
        { label: L('Square-identity shortcut', 'Atajo de identidad cuadrada'), text: L('Use (x ± y)² = x² ± 2xy + y² to jump straight between x ± y, x² + y², and xy.', 'Usa (x ± y)² = x² ± 2xy + y² para saltar directo entre x ± y, x² + y² y xy.') },
      ],
      watchOut: L('Never take the square root of a circle term by term: x² + y² = 25 does NOT become x + y = 5! At (3, 4), 3² + 4² = 25 is true, yet 3 + 4 = 7 ≠ 5. Substitute first, then solve the quadratic.',
        'Nunca saques raíz término a término a un círculo: ¡x² + y² = 25 NO se convierte en x + y = 5! En (3, 4), 3² + 4² = 25 es cierto, pero 3 + 4 = 7 ≠ 5. Sustituye primero y resuelve la cuadrática.'),
      callout: L('Never split √(x² + y²): substitute the line, or square x ± y to unlock xy directly.', 'Nunca separes √(x² + y²): sustituye la recta o eleva x ± y al cuadrado para hallar xy directo.'),
      interactive: {
        kind: 'steps',
        goal: L('Solve the circle–line system x² + y² = 25 and y = x + 1 step by step by tapping the exact part to act on next.', 'Resuelve el sistema círculo-recta x² + y² = 25 con y = x + 1 paso a paso tocando la parte sobre la que actuar primero.'),
        hint: L('Start by tapping y = x + 1 to substitute it into the circle, then expand (x + 1)², clear 25, divide out the 2, and factor.', 'Empieza tocando y = x + 1 para sustituirlo en el círculo, luego desarrolla (x + 1)², quita 25, divide entre 2 y factoriza.'),
        params: { example: circleStepsGame },
      },
      quiz: quiz('15.2', 'circle-line-systems', [
        {
          q: ['The circle x² + y² = 169 intersects the vertical line x = 5. What is the positive value of y?', 'El círculo x² + y² = 169 corta la recta vertical x = 5. ¿Cuál es el valor positivo de y?'],
          choices: ['8', '13', '144', '12'], answer: 3,
          why: ['Substitute x = 5: 25 + y² = 169, so y² = 144 and y = ±12. The positive value is 12.', 'Sustituye x = 5: 25 + y² = 169, así que y² = 144 e y = ±12. El valor positivo es 12.'],
        },
        {
          q: ['Which ordered pair is a solution to the system x² + y² = 20 and y = x − 2?', '¿Qué par ordenado es solución del sistema x² + y² = 20 con y = x − 2?'],
          choices: ['(4, 2)', '(4, 6)', '(2, 4)', '(−4, −2)'], answer: 0,
          why: ['Substituting gives x² + (x − 2)² = 20, which simplifies to x² − 2x − 8 = (x − 4)(x + 2) = 0. At x = 4, y = 4 − 2 = 2, and 4² + 2² = 20.', 'Sustituir da x² + (x − 2)² = 20, que se reduce a x² − 2x − 8 = (x − 4)(x + 2) = 0. En x = 4, y = 4 − 2 = 2, y 4² + 2² = 20.'],
        },
        {
          q: ['How many real solutions does the system x² + y² = 16 and y = 4 have?', '¿Cuántas soluciones reales tiene el sistema x² + y² = 16 con y = 4?'],
          choices: ['0', '1', '2'], answer: 1,
          why: ['Substituting y = 4 gives x² + 16 = 16, so x² = 0 and x = 0. The horizontal line is tangent to the top of the circle at 1 point, (0, 4).', 'Sustituir y = 4 da x² + 16 = 16, así que x² = 0 y x = 0. La recta horizontal es tangente arriba del círculo en 1 punto, (0, 4).'],
        },
        {
          q: ['If x + y = 9 and x² + y² = 41, what is the value of xy?', 'Si x + y = 9 y x² + y² = 41, ¿cuál es el valor de xy?'],
          choices: ['10', '40', '20', '32'], answer: 2,
          why: ['Square x + y = 9: x² + 2xy + y² = 81. Substitute x² + y² = 41 to get 41 + 2xy = 81, so 2xy = 40 and xy = 20.', 'Eleva x + y = 9 al cuadrado: x² + 2xy + y² = 81. Sustituye x² + y² = 41 para obtener 41 + 2xy = 81, así que 2xy = 40 y xy = 20.'],
        },
        {
          q: ['If x − y = 3 and xy = 10, what is the value of x² + y²?', 'Si x − y = 3 y xy = 10, ¿cuál es el valor de x² + y²?'],
          choices: ['29', '19', '9', '−11'], answer: 0,
          why: ['Square x − y = 3: x² − 2xy + y² = 9. Substitute xy = 10 to get x² + y² − 20 = 9, so x² + y² = 29.', 'Eleva x − y = 3 al cuadrado: x² − 2xy + y² = 9. Sustituye xy = 10 para obtener x² + y² − 20 = 9, así que x² + y² = 29.'],
        },
      ]),
    },
    {
      id: '15.3', unitId: 'u15', skill: 'function-transformations', minutes: 14,
      examples: EX153, figure: FIG153,
      title: L('Shifts, Reflections & Stretches of Functions', 'Traslaciones, reflexiones y estiramientos de funciones'),
      objective: L('Predict graphs, equations, and transformed coordinates under shifts, reflections, and vertical scaling of any function f(x).', 'Predecir gráficas, ecuaciones y coordenadas transformadas bajo traslaciones, reflexiones y escalados verticales de cualquier función f(x).'),
      teach: [
        L('Every function — quadratic, absolute value, exponential, or any unnamed SAT curve y = f(x) — follows one transformation blueprint: g(x) = a·f(x − h) + k. Changes OUTSIDE f(...) act directly on y: + k shifts up by k (down if k < 0), while multiplying by a stretches when |a| > 1, compresses when 0 < |a| < 1, and reflects across the x-axis when a < 0.',
          'Toda función — cuadrática, valor absoluto, exponencial o cualquier curva y = f(x) del SAT — sigue una sola receta: g(x) = a·f(x − h) + k. Los cambios FUERA de f(...) actúan directo en y: + k sube k unidades (baja si k < 0), mientras multiplicar por a estira si |a| > 1, comprime si 0 < |a| < 1 y refleja en el eje x si a < 0.'),
        L('Changes INSIDE f(...) act horizontally and opposite the visible sign: f(x − 2) shifts RIGHT by 2, while f(x + 3) shifts LEFT by 3. Likewise, f(−x) reflects across the y-axis, whereas −f(x) reflects across the x-axis. Track any point (x₀, y₀) on f cleanly: on g(x) = a·f(x − h) + k it lands at (x₀ + h, a·y₀ + k).',
          'Los cambios DENTRO de f(...) actúan en horizontal y al revés del signo: f(x − 2) mueve 2 a la DERECHA y f(x + 3) mueve 3 a la IZQUIERDA. Además, f(−x) refleja en el eje y, mientras −f(x) refleja en el eje x. Todo punto (x₀, y₀) de f pasa directo a (x₀ + h, a·y₀ + k) en g.'),
        L('On SAT Module 2, transformations often test a single feature of an unknown graph. If y = f(x) has vertex (−1, 3), then g(x) = −2f(x − 4) + 5 moves x₀ = −1 right 4 to 3, scales y₀ = 3 by −2 to −6, and adds 5 to place the vertex at (3, −1). Always scale and reflect BEFORE shifting vertically.',
          'En el Módulo 2 del SAT, las transformaciones suelen aplicarse a un solo punto de una curva desconocida. Si y = f(x) tiene vértice (−1, 3), g(x) = −2f(x − 4) + 5 mueve x₀ = −1 en 4 hasta 3, escala y₀ = 3 por −2 a −6 y suma 5 hasta (3, −1). Escala y refleja SIEMPRE antes de desplazar.'),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'scene',
            title: L('Transforming y = x² into y = −(x − 2)² + 4', 'Transformar y = x² en y = −(x − 2)² + 4'),
            frames: [
              {
                scene: plane([-4, 6], [-3, 6], {
                  fns: [{ f: quad(1, 0, 0), label: 'y = x²' }],
                  points: [{ x: 0, y: 0, label: '(0, 0)', tone: 'accent' }, { x: 2, y: 4, label: '(2, 4)', tone: 'accent' }],
                }),
                caption: L('Start with the parent y = x² at vertex (0, 0).', 'Empieza con la función madre y = x² en el vértice (0, 0).'),
              },
              {
                scene: plane([-4, 6], [-3, 6], {
                  fns: [{ f: quad(1, 0, 0), tone: 'muted', ghost: true }, { f: vertex(1, 2, 0), label: 'y = (x − 2)²' }],
                  points: [{ x: 2, y: 0, label: '(2, 0)', tone: 'accent2' }, { x: 4, y: 4, label: '(4, 4)', tone: 'accent2' }],
                }),
                caption: L('Replace x with x − 2: shifts right 2 units.', 'Sustituye x por x − 2: desplaza 2 unidades a la derecha.'),
              },
              {
                scene: plane([-4, 6], [-3, 6], {
                  fns: [{ f: quad(1, 0, 0), tone: 'muted', ghost: true }, { f: vertex(-1, 2, 4), label: 'y = −(x − 2)² + 4' }],
                  points: [{ x: 2, y: 4, label: '(2, 4)', tone: 'good' }, { x: 0, y: 0, label: '(0, 0)', tone: 'accent' }, { x: 4, y: 0, label: '(4, 0)', tone: 'accent' }],
                }),
                caption: L('Flip across x-axis (−) and shift up 4 (+ 4): peak at (2, 4).', 'Refleja en el eje x (−) y sube 4 (+ 4): cima en (2, 4).'),
              },
            ],
          },
        },
        {
          after: 1,
          graphic: {
            kind: 'compare',
            title: L('Inside f(x) vs. Outside f(x)', 'Dentro de f(x) frente a fuera de f(x)'),
            cols: [
              {
                heading: L('Inside: horizontal (opposite)', 'Dentro: horizontal (opuesto)'),
                tone: 'accent',
                steps: [
                  { parts: ['f(x − 3)'], note: L('Right 3 (+3 to x)', 'Derecha 3 (+3 a x)') },
                  { parts: ['f(x + 2)'], note: L('Left 2 (−2 to x)', 'Izquierda 2 (−2 a x)') },
                  { parts: ['f(−x)'], badge: { tone: 'info', text: L('Flip across y-axis', 'Refleja en eje y') } },
                ],
                footer: L('Changes x only; signs act backward.', 'Cambia solo x; el signo va al revés.'),
              },
              {
                heading: L('Outside: vertical (direct)', 'Fuera: vertical (directo)'),
                tone: 'accent2',
                steps: [
                  { parts: ['f(x) + 4'], note: L('Up 4 (+4 to y)', 'Arriba 4 (+4 a y)') },
                  { parts: ['2·f(x)'], note: L('Stretch y by ×2', 'Estira y por ×2') },
                  { parts: ['−f(x)'], badge: { tone: 'info', text: L('Flip across x-axis', 'Refleja en eje x') } },
                ],
                footer: L('Changes y only; acts as written.', 'Cambia solo y; actúa tal como se ve.'),
              },
            ],
          },
        },
      ],
      keyPoints: [
        { label: L('Universal blueprint', 'Receta universal'), text: L('In g(x) = a·f(x − h) + k, h shifts right, k shifts up, |a| stretches/compresses y, and a < 0 flips over the x-axis.', 'En g(x) = a·f(x − h) + k, h mueve a la derecha, k hacia arriba, |a| estira o comprime y, y a < 0 refleja en el eje x.') },
        { label: L('Point mapping rule', 'Regla punto a punto'), text: L('Every point (x₀, y₀) on y = f(x) maps to (x₀ + h, a·y₀ + k) on y = a·f(x − h) + k.', 'Todo punto (x₀, y₀) en y = f(x) pasa a (x₀ + h, a·y₀ + k) en y = a·f(x − h) + k.') },
        { label: L('Two reflections', 'Dos reflexiones'), text: L('−f(x) flips top-to-bottom across the x-axis; f(−x) flips left-to-right across the y-axis.', '−f(x) gira de arriba abajo en el eje x; f(−x) gira de izquierda a derecha en el eje y.') },
        { label: L('New y-intercept check', 'Nuevo corte con eje y'), text: L('Never assume g(0) equals f(0) + k when there is a horizontal shift — always plug x = 0 into g(x) directly.', 'Nunca supongas que g(0) es f(0) + k si hay traslación horizontal: pon siempre x = 0 directo en g(x).') },
      ],
      watchOut: L('Do not shift f(x − 4) left! The minus inside moves RIGHT: to feed 0 into f, x must be +4. And when finding g(0) for g(x) = f(x − 3) + 4, compute f(−3) + 4, NOT f(0) + 4.',
        '¡No muevas f(x − 4) a la izquierda! El menos dentro mueve a la DERECHA: para meter 0 en f, x debe valer +4. Y al hallar g(0) en g(x) = f(x − 3) + 4, calcula f(−3) + 4, NO f(0) + 4.'),
      callout: L('Inside moves x the opposite way; outside scales and shifts y directly.', 'Dentro mueve x al revés; fuera escala y desplaza y directamente.'),
      interactive: {
        kind: 'graph',
        goal: L('Transform y = x² with a, h, and k until the parabola passes through (0, 0), vertex (2, 4), and (4, 0).', 'Transforma y = x² con a, h y k hasta que la parábola pase por (0, 0), el vértice (2, 4) y (4, 0).'),
        hint: L('Set h = 2 and k = 4 to move the vertex to (2, 4), then make a = −1 so the parabola flips downward through (0, 0) and (4, 0).', 'Pon h = 2 y k = 4 para llevar el vértice a (2, 4), y luego pon a = −1 para que la parábola abra hacia abajo por (0, 0) y (4, 0).'),
        params: { mode: 'curve', target: { type: 'vertex', a: -1, h: 2, k: 4 }, start: { type: 'vertex', a: 1, h: 0, k: 0 }, sliders: ['a', 'h', 'k'], points: [[2, 4], [0, 0], [4, 0]] },
      },
      quiz: quiz('15.3', 'function-transformations', [
        {
          q: ['How does the graph of y = f(x + 5) − 3 compare to the graph of y = f(x)?', '¿Cómo se compara la gráfica de y = f(x + 5) − 3 con la gráfica de y = f(x)?'],
          choices: [
            ['Right 5 units, down 3 units', '5 unidades a la derecha y 3 abajo'],
            ['Left 5 units, down 3 units', '5 unidades a la izquierda y 3 abajo'],
            ['Left 5 units, up 3 units', '5 unidades a la izquierda y 3 arriba'],
            ['Right 5 units, up 3 units', '5 unidades a la derecha y 3 arriba'],
          ], answer: 1,
          why: ['Inside f(x + 5), + 5 shifts 5 units LEFT; outside, − 3 shifts 3 units DOWN.', 'Dentro de f(x + 5), + 5 traslada 5 unidades a la IZQUIERDA; fuera, − 3 baja 3 unidades.'],
        },
        {
          q: ['Which equation reflects the graph of y = f(x) across the y-axis?', '¿Qué ecuación refleja la gráfica de y = f(x) respecto al eje y?'],
          choices: ['y = −f(x)', 'y = f(x) − 1', 'y = −f(−x)', 'y = f(−x)'], answer: 3,
          why: ['Replacing x with −x inside f(−x) swaps every point (x, y) to (−x, y), reflecting across the y-axis.', 'Sustituir x por −x en f(−x) cambia cada punto (x, y) a (−x, y), reflejando respecto al eje y.'],
        },
        {
          q: ['The point (2, −4) lies on y = f(x). What is the y-coordinate of the matching point on g(x) = −3f(x − 1) + 2?', 'El punto (2, −4) está en y = f(x). ¿Cuál es la coordenada y del punto correspondiente en g(x) = −3f(x − 1) + 2?'],
          choices: ['14', '−10', '−14', '6'], answer: 0,
          why: ['Outside changes map y₀ = −4 to a·y₀ + k = −3(−4) + 2 = 12 + 2 = 14.', 'Los cambios externos llevan y₀ = −4 a a·y₀ + k = −3(−4) + 2 = 12 + 2 = 14.'],
        },
        {
          q: ['The parabola y = x² is shifted 4 units right and 6 units down to form g(x). What is the value of g(7)?', 'La parábola y = x² se traslada 4 unidades a la derecha y 6 abajo para formar g(x). ¿Cuánto vale g(7)?'],
          choices: ['115', '15', '3', '−3'], answer: 2,
          why: ['Right 4 and down 6 gives g(x) = (x − 4)² − 6. At x = 7: (7 − 4)² − 6 = 9 − 6 = 3.', '4 a la derecha y 6 abajo da g(x) = (x − 4)² − 6. En x = 7: (7 − 4)² − 6 = 9 − 6 = 3.'],
        },
        {
          q: ['Let f(x) = 2x² − 5 and g(x) = f(x − 3) + 4. What is the y-intercept value g(0)?', 'Sean f(x) = 2x² − 5 y g(x) = f(x − 3) + 4. ¿Cuál es el valor del corte con el eje y, g(0)?'],
          choices: ['−1', '17', '13', '−19'], answer: 1,
          why: ['Plug x = 0 directly: g(0) = f(−3) + 4. Since f(−3) = 2(−3)² − 5 = 18 − 5 = 13, we get g(0) = 13 + 4 = 17.', 'Sustituye x = 0 directo: g(0) = f(−3) + 4. Como f(−3) = 2(−3)² − 5 = 18 − 5 = 13, queda g(0) = 13 + 4 = 17.'],
        },
      ]),
    },
    {
      id: '15.4', unitId: 'u15', skill: 'nonlinear-constants', minutes: 15,
      examples: EX154, figure: FIG154,
      title: L('Interpreting Constants & Equivalent Forms', 'Interpretar constantes y formas equivalentes'),
      objective: L('Match equivalent quadratic and exponential forms to the vertex, intercepts, or growth period each constant displays.', 'Relacionar formas cuadráticas y exponenciales equivalentes con el vértice, los cortes o el periodo de crecimiento que muestra cada constante.'),
      teach: [
        L('A signature SAT Module 2 prompt asks: “Which equivalent form displays the minimum value — or y-intercept, or zeros — as a constant or coefficient?” Equivalent formulas draw the exact same curve, yet each form spotlights a different clue. For f(x) = 2x² − 12x + 10, standard form displays y-intercept 10, factored form 2(x − 1)(x − 5) displays zeros 1 and 5, and vertex form 2(x − 3)² − 8 displays minimum value −8.',
          'Una pregunta clásica del SAT Módulo 2 dice: «¿Qué forma equivalente muestra el valor mínimo — o el corte y, o los ceros — como constante o coeficiente?» Las formas equivalentes trazan la misma curva, pero cada una resalta una pista distinta. En f(x) = 2x² − 12x + 10, la estándar muestra corte y = 10, la factorizada 2(x − 1)(x − 5) muestra ceros 1 y 5, y la de vértice 2(x − 3)² − 8 muestra el mínimo −8.'),
        L('Exponential models P(t) = a·bᵗ work identically: a is the value at t = 0 and b is the factor per 1 unit of the exponent. Rewrite P(t) = 100(1.08)²ᵗ as 100(1.08²)ᵗ = 100(1.1664)ᵗ so 1.1664 displays the annual factor (16.64% per year). Likewise, 500(1.2)ᵗ⁺¹ = 500(1.2)(1.2)ᵗ = 600(1.2)ᵗ displays the true t = 0 value 600, not 500.',
          'Los modelos exponenciales P(t) = a·bᵗ funcionan igual: a es el valor en t = 0 y b es el factor por cada 1 unidad del exponente. Reescribe P(t) = 100(1.08)²ᵗ como 100(1.08²)ᵗ = 100(1.1664)ᵗ para mostrar el factor anual 1.1664 (16.64% al año). Asimismo, 500(1.2)ᵗ⁺¹ = 500(1.2)(1.2)ᵗ = 600(1.2)ᵗ muestra el inicio real 600 en t = 0, no 500.'),
        L('Always check BOTH rules: the choice must be algebraically equivalent AND display the target explicitly as a constant or coefficient. With n = t/2 in P(t) = 500(1.44)ⁿ, 1.44 displays the 2-year growth factor (+44% every 2 years), whereas substituting 1.44 = 1.2² yields 500(1.2)ᵗ, displaying the 1-year factor 1.2 (+20% per year).',
          'Comprueba SIEMPRE ambas reglas: la opción debe ser equivalente Y mostrar el valor pedido como constante o coeficiente explícito. Con n = t/2 en P(t) = 500(1.44)ⁿ, 1.44 muestra el factor de 2 años (+44% cada 2 años), mientras sustituir 1.44 = 1.2² da 500(1.2)ᵗ, mostrando el factor de 1 año, 1.2 (+20% anual).'),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'compare',
            title: L('3 equivalent forms of one parabola and what each displays', '3 formas equivalentes de una parábola y qué muestra cada una'),
            cols: [
              {
                heading: L('Standard', 'Estándar'),
                tone: 'accent',
                steps: [
                  { parts: ['2x² − 12x + 10'] },
                  { parts: ['c = 10'], badge: { tone: 'info', text: L('y-intercept', 'Corte eje y') } },
                ],
                footer: L('Shows (0, 10) directly.', 'Muestra (0, 10) directo.'),
              },
              {
                heading: L('Factored', 'Factorizada'),
                tone: 'accent2',
                steps: [
                  { parts: ['2(x − 1)(x − 5)'] },
                  { parts: ['x = 1, x = 5'], badge: { tone: 'info', text: L('x-intercepts', 'Cortes eje x') } },
                ],
                footer: L('Shows zeros 1 and 5.', 'Muestra ceros 1 y 5.'),
              },
              {
                heading: L('Vertex', 'De vértice'),
                tone: 'good',
                steps: [
                  { parts: ['2(x − 3)² − 8'] },
                  { parts: ['k = −8'], badge: { tone: 'good', text: L('Minimum −8', 'Mínimo −8') } },
                ],
                footer: L('Shows lowest value −8.', 'Muestra el mínimo −8.'),
              },
            ],
          },
        },
        {
          after: 1,
          graphic: {
            kind: 'ladder',
            title: L('Convert 2-year factor to 1-year factor: P(t) = 500(1.44)ⁿ, n = t/2', 'Pasa factor de 2 años a 1 año: P(t) = 500(1.44)ⁿ, n = t/2'),
            steps: [
              { parts: ['P(t)', '500(1.44)ⁿ'], note: L('1.44 is the 2-year growth factor (n = t/2)', '1.44 es el factor de 2 años (n = t/2)') },
              { parts: ['1.44', '1.2²'], note: L('Take √(1.44) = 1.2 for the 1-year factor', 'Saca √(1.44) = 1.2 para el factor de 1 año') },
              { parts: ['P(t)', '500(1.2)²ⁿ'], note: L('Apply power rule: 2n = 2(t/2) = t', 'Aplica regla de potencia: 2n = 2(t/2) = t') },
              { parts: ['P(t)', '500(1.2)ᵗ'], badge: { tone: 'good', text: L('+20% per year, start 500', '+20% anual, inicio 500') } },
            ],
            check: L('At t = 2 (n = 1): 500(1.44) = 720 and 500(1.2)² = 720', 'En t = 2 (n = 1): 500(1.44) = 720 y 500(1.2)² = 720'),
          },
        },
      ],
      keyPoints: [
        { label: L('Quadratic form map', 'Mapa de formas cuadráticas'), text: L('Standard ax² + bx + c shows y-intercept c; factored a(x − p)(x − q) shows zeros p and q; vertex a(x − h)² + k shows min/max k.', 'Estándar ax² + bx + c muestra corte y = c; factorizada a(x − p)(x − q) muestra ceros p y q; vértice a(x − h)² + k muestra mín./máx. k.') },
        { label: L('Check t = 0 for initial value', 'Revisa t = 0 para valor inicial'), text: L('In a·bᵗ⁺ˢ, the value at t = 0 is a·bˢ — rewrite it as (a·bˢ)·bᵗ to display the true starting value.', 'En a·bᵗ⁺ˢ, el valor en t = 0 es a·bˢ: reescríbelo como (a·bˢ)·bᵗ para mostrar el inicio real.') },
        { label: L('Change growth period', 'Cambia el periodo'), text: L('Rewrite bᵐᵗ as (bᵐ)ᵗ to read the factor per 1 unit; if n = t/p, b is the factor every p units.', 'Reescribe bᵐᵗ como (bᵐ)ᵗ para leer el factor por 1 unidad; si n = t/p, b es el factor cada p unidades.') },
        { label: L('Equivalence + visibility', 'Equivalencia + visibilidad'), text: L('Eliminate choices that fail algebra first, then pick the equivalent form where the asked value literally appears.', 'Descarta primero opciones no equivalentes y luego elige la forma donde el valor pedido aparece literalmente.') },
      ],
      watchOut: L('Do not multiply the growth rate linearly or misread a shifted exponent! In 400(1.2)²ᵗ, the annual base is 1.2² = 1.44, a 44% increase — NOT 1.40 or 40%. And in 250(2)ᵗ⁺², the value at t = 0 is 250 × 4 = 1000, NOT 250.',
        '¡No multipliques la tasa de forma lineal ni leas mal un exponente desplazado! En 400(1.2)²ᵗ, la base anual es 1.2² = 1.44, un 44% de aumento — NO 1.40 ni 40%. Y en 250(2)ᵗ⁺², el valor en t = 0 es 250 × 4 = 1000, NO 250.'),
      callout: L('Equivalent forms draw the exact same curve — each one simply puts a different constant on display.', 'Las formas equivalentes dibujan la misma curva; cada una solo exhibe una constante distinta.'),
      interactive: {
        kind: 'graph',
        goal: L('Adjust the initial value a and growth factor b in y = a·bˣ so the exponential curve passes through (0, 2) and (2, 4.5).', 'Ajusta el valor inicial a y el factor de crecimiento b en y = a·bˣ para que la curva exponencial pase por (0, 2) y (2, 4.5).'),
        hint: L('The point (0, 2) sets a = 2 directly. Then at x = 2, 2·b² = 4.5 gives b² = 2.25, so set b = 1.5.', 'El punto (0, 2) fija a = 2 directamente. Luego en x = 2, 2·b² = 4.5 da b² = 2.25, así que pon b = 1.5.'),
        params: { mode: 'curve', target: { type: 'exp', a: 2, b: 1.5 }, start: { type: 'exp', a: 1, b: 2 }, sliders: ['a', 'b'], x: [-2, 4], y: [-1, 10], points: [[0, 2], [2, 4.5]] },
      },
      quiz: quiz('15.4', 'nonlinear-constants', [
        {
          q: ['Which equivalent form of f(x) = x² − 6x + 5 displays the minimum value of f as a constant?', '¿Qué forma equivalente de f(x) = x² − 6x + 5 muestra el valor mínimo de f como constante?'],
          choices: ['f(x) = (x − 1)(x − 5)', 'f(x) = x(x − 6) + 5', 'f(x) = (x − 3)² − 4', 'f(x) = (x − 3)² + 5'], answer: 2,
          why: ['Completing the square gives (x² − 6x + 9) − 9 + 5 = (x − 3)² − 4, which is equivalent and displays the minimum −4 directly.', 'Completar el cuadrado da (x² − 6x + 9) − 9 + 5 = (x − 3)² − 4, que es equivalente y muestra el mínimo −4 directo.'],
        },
        {
          q: ['A town’s population is modeled by P(t) = 250(2)ᵗ⁺², where t is years since 2020. What was the population in 2020 (t = 0)?', 'La población de un pueblo se modela con P(t) = 250(2)ᵗ⁺², donde t son los años desde 2020. ¿Cuál era la población en 2020 (t = 0)?'],
          choices: ['1000', '250', '500', '2000'], answer: 0,
          why: ['Rewrite P(t) = 250(2²)(2)ᵗ = 1000(2)ᵗ. At t = 0, P(0) = 250 × 4 = 1000.', 'Reescribe P(t) = 250(2²)(2)ᵗ = 1000(2)ᵗ. En t = 0, P(0) = 250 × 4 = 1000.'],
        },
        {
          q: ['A balance grows as B(t) = 400(1.2)²ᵗ, where t is years. Which equivalent form displays the annual growth factor as the base?', 'Un saldo crece como B(t) = 400(1.2)²ᵗ, con t en años. ¿Qué forma equivalente muestra el factor anual como base?'],
          choices: ['B(t) = 400(1.4)ᵗ', 'B(t) = 400(2.4)ᵗ', 'B(t) = 800(1.2)ᵗ', 'B(t) = 400(1.44)ᵗ'], answer: 3,
          why: ['Apply (1.2)²ᵗ = (1.2²)ᵗ = (1.44)ᵗ, giving B(t) = 400(1.44)ᵗ (a 44% annual increase, not 40%).', 'Aplica (1.2)²ᵗ = (1.2²)ᵗ = (1.44)ᵗ, dando B(t) = 400(1.44)ᵗ (un 44% anual, no 40%).'],
        },
        {
          q: ['A lab sample decays according to M(t) = 120(0.5)ⁿ with n = t/4, where t is hours. What does the 4 represent?', 'Una muestra decae según M(t) = 120(0.5)ⁿ con n = t/4, donde t son horas. ¿Qué representa el 4?'],
          choices: [
            ['The sample loses 4 grams every hour', 'La muestra pierde 4 gramos cada hora'],
            ['The sample halves in mass every 4 hours', 'La muestra reduce su masa a la mitad cada 4 horas'],
            ['The sample starts at 4 grams at t = 0', 'La muestra empieza con 4 gramos en t = 0'],
            ['The sample halves 4 times every hour', 'La muestra se reduce a la mitad 4 veces por hora'],
          ], answer: 1,
          why: ['When t increases by 4 hours, n = t/4 increases by 1, multiplying the mass by 0.5 once — a half-life of 4 hours.', 'Cuando t aumenta 4 horas, n = t/4 aumenta en 1 y multiplica la masa por 0.5 una vez: semivida de 4 horas.'],
        },
        {
          q: ['The quadratic f(x) = 3x² − 12x + 19 is rewritten as a(x − h)² + k to show its minimum value k. What is the value of k?', 'La cuadrática f(x) = 3x² − 12x + 19 se reescribe como a(x − h)² + k para mostrar su valor mínimo k. ¿Cuál es el valor de k?'],
          choices: ['19', '15', '7', '2'], answer: 2,
          why: ['Factor 3 from the x-terms: 3(x² − 4x + 4) − 12 + 19 = 3(x − 2)² + 7. Check at x = 2: 3(4) − 24 + 19 = 7, so k = 7.', 'Saca 3 de los términos en x: 3(x² − 4x + 4) − 12 + 19 = 3(x − 2)² + 7. En x = 2: 3(4) − 24 + 19 = 7, así que k = 7.'],
        },
      ]),
    },
  ],
}

/* ---------- Seeded Practice Generators: every question is cleanly typed (canType === true) ---------- */
const SUP_DIG: Record<number, string> = { 1: '¹', 2: '²', 3: '³', 4: '⁴' }

function practiceLinearQuadratic(rand: Rand = Math.random): Question {
  const s = 'linear-quadratic-systems'
  switch (int(rand, 0, 2)) {
    case 0: {
      const r1 = int(rand, -5, 2), r2 = r1 + int(rand, 2, 7)
      const m = nonZero(rand, -3, 3), k = int(rand, -6, 6)
      const b = m - (r1 + r2), c = k + r1 * r2
      const big = int(rand, 0, 1) === 1
      const ans = big ? r2 : r1
      const [wEn, wEs] = big ? ['larger', 'mayor'] : ['smaller', 'menor']
      const comb = poly(1, -(r1 + r2), r1 * r2)
      return make(s, [
        `The graphs of y = ${poly(1, b, c)} and y = ${lin(m, k)} intersect at two points. Find the ${wEn} x-coordinate of intersection.`,
        `Las gráficas de y = ${poly(1, b, c)} con y = ${lin(m, k)} se cortan en dos puntos. Halla la coordenada x ${wEs} de los cortes.`,
      ], n(ans), [
        `Set them equal and rearrange to ${comb} = 0, which factors as (x${term(-r1)})(x${term(-r2)}) = 0. The x-values are ${n(r1)} and ${n(r2)}, so the ${wEn} is ${n(ans)}.`,
        `Iguala y reordena a ${comb} = 0, que factoriza en (x${term(-r1)})(x${term(-r2)}) = 0. Los valores de x son ${n(r1)} y ${n(r2)}, así que el ${wEs} es ${n(ans)}.`,
      ])
    }
    case 1: {
      const r = nonZero(rand, -5, 5), m = nonZero(rand, -4, 4), c = int(rand, -5, 9)
      const b = m - 2 * r, k = c - r * r, B = -2 * r
      const bSq = B * B, rhs = 4 * c - bSq
      return make(s, [
        `Find the value of k so that y = ${poly(1, b, c)} and y = ${coef(m)}x + k intersect at exactly 1 point.`,
        `Halla el valor de k para que y = ${poly(1, b, c)} con y = ${coef(m)}x + k tenga exactamente 1 corte.`,
      ], n(k), [
        `Equating gives x²${B < 0 ? ` − ${-B}x` : ` + ${B}x`}${term(c)} − k = 0. Setting D = ${par(B)}² − 4(1)(${n(c)} − k) = 0 gives ${bSq}${term(-4 * c)} + 4k = 0, so 4k = ${n(rhs)} and k = ${n(k)}.`,
        `Al igualar queda x²${B < 0 ? ` − ${-B}x` : ` + ${B}x`}${term(c)} − k = 0. Igualar D = ${par(B)}² − 4(1)(${n(c)} − k) = 0 da ${bSq}${term(-4 * c)} + 4k = 0, así que 4k = ${n(rhs)} y k = ${n(k)}.`,
      ])
    }
    default: {
      const r1 = int(rand, -5, 4), r2 = r1 + int(rand, 1, 6)
      const m = nonZero(rand, -4, 4), k = int(rand, -6, 6)
      const b = m - (r1 + r2), c = k + r1 * r2, sum = r1 + r2
      const comb = poly(1, -sum, r1 * r2)
      return make(s, [
        `The graphs of y = ${poly(1, b, c)} and y = ${lin(m, k)} intersect at two points. Find the sum of their x-coordinates.`,
        `Las gráficas de y = ${poly(1, b, c)} con y = ${lin(m, k)} se cortan en dos puntos. Halla la suma de sus coordenadas x.`,
      ], n(sum), [
        `Set them equal to get ${comb} = 0, where B = ${n(-sum)} and A = 1. The sum of roots is −B/A = ${n(sum)} (roots ${n(r1)} and ${n(r2)}).`,
        `Al igualar queda ${comb} = 0, con B = ${n(-sum)} y A = 1. La suma de raíces es −B/A = ${n(sum)} (raíces ${n(r1)} y ${n(r2)}).`,
      ])
    }
  }
}

const PYTH_TRIPLES: readonly [number, number, number][] = [
  [3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10],
  [8, 15, 17], [15, 8, 17], [9, 12, 15], [12, 9, 15], [7, 24, 25], [24, 7, 25],
]

function practiceCircleLine(rand: Rand = Math.random): Question {
  const s = 'circle-line-systems'
  switch (int(rand, 0, 2)) {
    case 0: {
      const [cAbs, y, r] = pickOf(rand, PYTH_TRIPLES)
      const c = int(rand, 0, 1) ? cAbs : -cAbs
      return make(s, [
        `The circle x² + y² = ${r * r} intersects the vertical line x = ${n(c)}. Find the positive value of y.`,
        `El círculo x² + y² = ${r * r} corta la recta vertical x = ${n(c)}. Halla el valor positivo de y.`,
      ], n(y), [
        `Substitute x = ${n(c)}: ${par(c)}² + y² = ${r * r}, so ${c * c} + y² = ${r * r} and y² = ${y * y}. The positive value is ${y}.`,
        `Sustituye x = ${n(c)}: ${par(c)}² + y² = ${r * r}, así que ${c * c} + y² = ${r * r} e y² = ${y * y}. El valor positivo es ${y}.`,
      ])
    }
    case 1: {
      const u = int(rand, 1, 8), v = int(rand, 1, 8)
      const sum = u + v, q = u * u + v * v, prod = u * v
      return make(s, [
        `Given x + y = ${sum} and x² + y² = ${q}, find the value of xy.`,
        `Si x + y = ${sum} y x² + y² = ${q}, halla el valor de xy.`,
      ], n(prod), [
        `Square x + y = ${sum}: x² + 2xy + y² = ${sum * sum}. Substitute x² + y² = ${q} to get ${q} + 2xy = ${sum * sum}, so 2xy = ${2 * prod} and xy = ${prod}.`,
        `Eleva x + y = ${sum} al cuadrado: x² + 2xy + y² = ${sum * sum}. Sustituye x² + y² = ${q} para obtener ${q} + 2xy = ${sum * sum}, así que 2xy = ${2 * prod} y xy = ${prod}.`,
      ])
    }
    default: {
      const v = int(rand, 1, 6), u = v + int(rand, 1, 5)
      const diff = u - v, prod = u * v, q = u * u + v * v
      return make(s, [
        `Given x − y = ${diff} and xy = ${prod}, find the value of x² + y².`,
        `Si x − y = ${diff} y xy = ${prod}, halla el valor de x² + y².`,
      ], n(q), [
        `Square x − y = ${diff}: x² − 2xy + y² = ${diff * diff}. Substitute xy = ${prod} to get x² + y² − ${2 * prod} = ${diff * diff}, so x² + y² = ${q}.`,
        `Eleva x − y = ${diff} al cuadrado: x² − 2xy + y² = ${diff * diff}. Sustituye xy = ${prod} para obtener x² + y² − ${2 * prod} = ${diff * diff}, así que x² + y² = ${q}.`,
      ])
    }
  }
}

function practiceTransformations(rand: Rand = Math.random): Question {
  const s = 'function-transformations'
  const a = pickOf(rand, [-3, -2, -1, 2, 3])
  const h = nonZero(rand, -6, 6), k = nonZero(rand, -8, 8)
  const x0 = int(rand, -5, 5), y0 = nonZero(rand, -6, 6)
  const rule = `g(x) = ${coef(a)}f(x${term(-h)})${term(k)}`
  if (int(rand, 0, 1) === 0) {
    const prod = a * y0, ans = prod + k
    return make(s, [
      `The point (${n(x0)}, ${n(y0)}) lies on y = f(x). Find the y-coordinate of the corresponding point on ${rule}.`,
      `El punto (${n(x0)}, ${n(y0)}) está en y = f(x). Halla la coordenada y del punto correspondiente en ${rule}.`,
    ], n(ans), [
      `Outside transformations act directly on y₀ = ${n(y0)}: ${n(a)} × ${par(y0)}${term(k)} = ${n(prod)}${term(k)} = ${n(ans)}.`,
      `Las transformaciones externas actúan directo sobre y₀ = ${n(y0)}: ${n(a)} × ${par(y0)}${term(k)} = ${n(prod)}${term(k)} = ${n(ans)}.`,
    ])
  }
  const ans = x0 + h
  return make(s, [
    `The point (${n(x0)}, ${n(y0)}) lies on y = f(x). Find the x-coordinate of the corresponding point on ${rule}.`,
    `El punto (${n(x0)}, ${n(y0)}) está en y = f(x). Halla la coordenada x del punto correspondiente en ${rule}.`,
  ], n(ans), [
    `Set the input equal to x₀ = ${n(x0)}: x${term(-h)} = ${n(x0)}, so x = ${n(x0)}${term(h)} = ${n(ans)}.`,
    `Iguala la entrada a x₀ = ${n(x0)}: x${term(-h)} = ${n(x0)}, así que x = ${n(x0)}${term(h)} = ${n(ans)}.`,
  ])
}

function practiceNonlinearConstants(rand: Rand = Math.random): Question {
  const s = 'nonlinear-constants'
  switch (int(rand, 0, 2)) {
    case 0: {
      const a = pickOf(rand, [20, 25, 30, 40, 50, 60, 80, 100])
      const b = pickOf(rand, [2, 3])
      const shift = b === 2 ? int(rand, 1, 3) : int(rand, 1, 2)
      const factor = b ** shift, ans = a * factor
      const sup = SUP_DIG[shift]
      return make(s, [
        `A quantity is modeled by P(t) = ${a}(${b})ᵗ⁺${sup}, where t is time in years. Find the initial value P(0).`,
        `Una cantidad se modela con P(t) = ${a}(${b})ᵗ⁺${sup}, donde t es el tiempo en años. Halla el valor inicial P(0).`,
      ], n(ans), [
        `Rewrite P(t) = ${a}(${b}${sup})(${b})ᵗ = ${a}(${factor})(${b})ᵗ = ${ans}(${b})ᵗ. At t = 0, P(0) = ${a} × ${factor} = ${ans}.`,
        `Reescribe P(t) = ${a}(${b}${sup})(${b})ᵗ = ${a}(${factor})(${b})ᵗ = ${ans}(${b})ᵗ. En t = 0, P(0) = ${a} × ${factor} = ${ans}.`,
      ])
    }
    case 1: {
      const a = pickOf(rand, [1, 2, 3]), h = nonZero(rand, -5, 5), k = int(rand, -12, 15)
      const b = -2 * a * h, c = a * h * h + k
      const std = poly(a, b, c)
      const vForm = `${coef(a)}(x${term(-h)})²${term(k)}`
      return make(s, [
        `The function f(x) = ${std} is rewritten in vertex form a(x − h)² + k to display its minimum value k. Find k.`,
        `La función f(x) = ${std} se reescribe en forma de vértice a(x − h)² + k para mostrar su valor mínimo k. Halla k.`,
      ], n(k), [
        `The vertex occurs at x = −b/(2a) = ${n(h)}. Completing the square gives f(x) = ${vForm}, so the minimum value is k = ${n(k)}.`,
        `El vértice está en x = −b/(2a) = ${n(h)}. Al completar el cuadrado queda f(x) = ${vForm}, así que el valor mínimo es k = ${n(k)}.`,
      ])
    }
    default: {
      const b = pickOf(rand, [2, 3])
      const cycles = b === 2 ? int(rand, 2, 4) : int(rand, 2, 3)
      const a = b === 3 && cycles === 3 ? pickOf(rand, [10, 15, 20, 25, 30]) : pickOf(rand, [10, 15, 20, 25, 30, 40, 50])
      const period = int(rand, 2, 5), t = period * cycles
      const pow = b ** cycles, ans = a * pow
      return make(s, [
        `A population follows M(t) = ${a}(${b})ⁿ with n = t/${period}, where t is in hours. Find M(${t}).`,
        `Una población sigue M(t) = ${a}(${b})ⁿ con n = t/${period}, donde t está en horas. Halla M(${t}).`,
      ], n(ans), [
        `At t = ${t}, n = ${t}/${period} = ${cycles}. Then M(${t}) = ${a}(${b})${SUP_DIG[cycles]} = ${a} × ${pow} = ${ans}.`,
        `En t = ${t}, n = ${t}/${period} = ${cycles}. Entonces M(${t}) = ${a}(${b})${SUP_DIG[cycles]} = ${a} × ${pow} = ${ans}.`,
      ])
    }
  }
}

export const P15: Record<string, (rand?: Rand) => Question> = {
  'linear-quadratic-systems': practiceLinearQuadratic,
  'circle-line-systems': practiceCircleLine,
  'function-transformations': practiceTransformations,
  'nonlinear-constants': practiceNonlinearConstants,
}

/* ---------- Bilingual Math-History Sidebar Notes (15.1–15.4) ---------- */
export const H15: Record<string, HistoryNote> = {
  '15.1': note(
    ['Ancient Greece · c. 380–320 BCE', 'Antigua Grecia · c. 380–320 a. C.'],
    ['Menaechmus Solved Equations by Crossing Curves', 'Menecmo resolvió ecuaciones cruzando curvas'],
    ['Menaechmus (tutor to Alexander the Great)', 'Menecmo (tutor de Alejandro Magno)'],
    [
      'Nearly 2000 years before coordinate algebra existed, Greek geometer Menaechmus discovered parabolas and hyperbolas as slices of a cone while trying to double the volume of a cube. Instead of manipulating symbols, he realized an equation’s unknown length sits right at the point where two curves intersect—the exact principle behind solving line–parabola systems today.',
      'Casi 2000 años antes de que existiera el álgebra de coordenadas, el geómetra griego Menecmo descubrió parábolas e hipérbolas al cortar un cono mientras intentaba duplicar el volumen de un cubo. Sin símbolos algebraicos, comprendió que la solución de una ecuación vive justo donde se cruzan dos curvas: el mismo principio de los sistemas recta-parábola actuales.',
    ],
    ['Tangent & Secant', 'Tangente y secante'],
    ['Latin tangere (“to touch”, 1 point where D = 0) and secare (“to cut”, 2 points where D > 0)', 'Del latín tangere («tocar», 1 punto con D = 0) y secare («cortar», 2 puntos con D > 0)'],
    [
      'When his royal pupil Alexander the Great asked for a faster shortcut to learn geometry, Menaechmus famously replied: “There is no royal road to geometry!”',
      'Cuando su alumno Alejandro Magno le pidió un atajo rápido para aprender geometría, Menecmo respondió célebremente: «¡No existe un camino real hacia la geometría!»',
    ],
  ),
  '15.2': note(
    ['Toulouse, France · 1629–1636', 'Toulouse, Francia · 1629–1636'],
    ['Fermat’s Bridge Between Circle Equations and Intersections', 'El puente de Fermat entre ecuaciones de círculos y cortes'],
    ['Pierre de Fermat', 'Pierre de Fermat'],
    [
      'Years before Descartes published La Géométrie in 1637, French lawyer and mathematician Pierre de Fermat drafted his Introduction to Plane and Solid Loci around 1629. Fermat proved that a quadratic equation of degree 2 like x² + y² = r² traces a circle and that substituting a linear equation directly pinpoints every coordinate where a straight line crosses that circle.',
      'Años antes de que Descartes publicara La Géométrie en 1637, el jurista y matemático francés Pierre de Fermat redactó hacia 1629 su Introducción a los lugares planos y sólidos. Fermat demostró que una ecuación cuadrática de grado 2 como x² + y² = r² traza un círculo y que sustituir una ecuación lineal localiza cada punto donde una recta lo cruza.',
    ],
    ['Radius & Locus', 'Radio y lugar geométrico'],
    ['Latin radius (“spoke of a chariot wheel”) and locus (“place”, the set of points fitting an equation)', 'Del latín radius («rayo de una rueda de carro») y locus («lugar», el conjunto de puntos de una ecuación)'],
    [
      'Fermat practiced law full-time and treated math as an evening hobby—he refused to print most of his discoveries, sharing them only in letters and book margins!',
      'Fermat ejercía como magistrado a tiempo completo y hacía matemáticas en su tiempo libre: evitaba publicar sus hallazgos y los compartía solo en cartas y márgenes de libros.',
    ],
  ),
  '15.3': note(
    ['Erlangen, Germany · 1872', 'Erlangen, Alemania · 1872'],
    ['Felix Klein and Seeing Every Curve as a Moved Parent', 'Felix Klein y ver cada curva como una madre trasladada'],
    ['Felix Klein', 'Felix Klein'],
    [
      'At just 23 years old, German mathematician Felix Klein stood before the University of Erlangen in 1872 and reshaped modern mathematics with his Erlangen Program. Rather than treating every shifted or reflected curve as a brand-new object, Klein urged mathematicians to study the transformations—shifts, reflections, and stretches—and track what stays unchanged underneath.',
      'Con apenas 23 años, el matemático alemán Felix Klein pronunció en 1872 su célebre Programa de Erlangen y transformó las matemáticas modernas. En lugar de tratar cada curva movida o reflejada como un objeto distinto, Klein propuso estudiar las transformaciones —traslaciones, reflexiones y estiramientos— y observar qué propiedades permanecen intactas.',
    ],
    ['Transform & Translate', 'Transformar y trasladar'],
    ['Latin trans- (“across”) + formare (“to shape”) and translatus (“carried across”)', 'Del latín trans- («al otro lado») + formare («dar forma») y translatus («llevado a otro lugar»)'],
    [
      'Klein also dreamed up the famous Klein bottle—a closed 3D surface with only 1 side and no separate inside or outside, like a 3D cousin of the Möbius strip!',
      'Klein ideó también la famosa botella de Klein: una superficie cerrada en 3D con solo 1 cara y sin interior ni exterior separados, prima en 3D de la banda de Möbius.',
    ],
  ),
  '15.4': note(
    ['St. Petersburg & Berlin · 1734–1748', 'San Petersburgo y Berlín · 1734–1748'],
    ['Why Rewriting One Formula Reveals Different Real-World Clues', 'Por qué reescribir una fórmula revela pistas distintas'],
    ['Leonhard Euler', 'Leonhard Euler'],
    [
      'Swiss mathematician Leonhard Euler introduced the modern notation f(x) in 1734 and made functions the centerpiece of mathematics in his 1748 Introductio in analysin infinitorum. Euler showed scientists that rewriting a single formula into equivalent algebraic forms lets them read growth factors, starting values, and turning points straight off the constants without recomputing tables.',
      'El matemático suizo Leonhard Euler introdujo la notación moderna f(x) en 1734 y convirtió a las funciones en el centro de las matemáticas con su obra de 1748 Introductio in analysin infinitorum. Euler mostró que reescribir una misma fórmula en formas equivalentes permite leer factores de crecimiento, valores iniciales y vértices directamente en las constantes.',
    ],
    ['Equivalent & Parameter', 'Equivalente y parámetro'],
    ['Latin aequus (“equal”) + valere (“to be worth”); Greek para- (“beside”) + metron (“measure”)', 'Del latín aequus («igual») + valere («valer»); del griego para- («junto a») + metron («medida»)'],
    [
      'Euler wrote over 800 papers and books—and produced nearly half of his life’s mathematical work AFTER losing his eyesight, dictating entire equations from memory!',
      'Euler escribió más de 800 artículos y libros, ¡y produjo casi la mitad de toda su obra matemática DESPUÉS de quedar ciego, dictando ecuaciones enteras de memoria!',
    ],
  ),
}
