// Unit 13 (SAT Advanced Math 2): Polynomials & Equivalent Expressions (lessons 13.1–13.4).
import { L, type Example, type HistoryNote, type Lesson, type Question, type Scene, type Unit } from '../../../types'
import type { Rand } from '../../../assessmentLogic'
import { quiz } from '../part2/kit'
import { int, nonZero, n, term, par, coef, make } from '../practiceKit'

/* ---------- Shared helpers ---------- */
type PlaneScene = Extract<Scene, { kind: 'plane' }>
const no = (doEn: string, doEs: string, whyEn: string, whyEs: string) => ({ do: L(doEn, doEs), why: L(whyEn, whyEs) })
const plane = (x: [number, number], y: [number, number], more: Omit<PlaneScene, 'kind' | 'x' | 'y'> = {}): Scene => ({ kind: 'plane', x, y, ...more })
const pickOf = <T>(rand: Rand, xs: T[]) => xs[int(rand, 0, xs.length - 1)]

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

/* ---------- Lesson 13.1: Worked examples, figure & game ---------- */
const AREA131 = (missing?: [number, number][], focus?: [number, number][]): Scene => ({
  kind: 'area',
  rows: ['x', '−2'],
  cols: ['x²', '3x', '4'],
  cells: [['x³', '3x²', '4x'], ['−2x²', '−6x', '−8']],
  ...(missing ? { missing } : {}),
  ...(focus ? { focus } : {}),
})

const EX131: Example[] = [
  {
    title: L('Subtract (5x³ − 3x² + 4x − 1) − (2x³ + x² − 5x + 3)', 'Resta (5x³ − 3x² + 4x − 1) − (2x³ + x² − 5x + 3)'),
    start: '(5x³ − 3x² + 4x − 1) − (2x³ + x² − 5x + 3)',
    scene: {
      kind: 'table',
      head: [L('Poly', 'Pol.'), 'x³', 'x²', 'x', '1'],
      rows: [
        [L('First', 'Primero'), '5', '−3', '4', '−1'],
        [L('Second', 'Segundo'), '2', '1', '−5', '3'],
      ],
    },
    steps: [
      {
        op: 'distribute',
        do: L('Distribute −1 across the second polynomial', 'Distribuye −1 en el segundo polinomio'),
        focus: '− (2x³ + x² − 5x + 3)',
        math: '5x³ − 3x² + 4x − 1 − 2x³ − x² + 5x − 3',
        why: L('Subtracting a whole group flips every sign inside it: +2x³ becomes −2x³, −5x becomes +5x, and +3 becomes −3.', 'Restar un grupo entero cambia todos sus signos interiores: +2x³ pasa a −2x³, −5x pasa a +5x y +3 pasa a −3.'),
        scene: {
          kind: 'table',
          head: [L('Poly', 'Pol.'), 'x³', 'x²', 'x', '1'],
          rows: [
            [L('First', 'Primero'), '5', '−3', '4', '−1'],
            [L('Negated', 'Opuesto'), '−2', '−1', '5', '−3'],
          ],
          focus: { row: 1 },
        },
        alts: [
          no('Change only the sign of 2x³', 'Cambia solo el signo de 2x³', 'The minus outside the parentheses applies to all 4 terms inside, not just the leading term.', 'El menos fuera del paréntesis se aplica a los 4 términos interiores, no solo al primero.'),
          no('Add the polynomials instead', 'Suma los polinomios en su lugar', 'The operation between the groups is subtraction, so every term in the second group must change sign.', 'La operación entre los grupos es una resta, así que cada término del segundo grupo cambia de signo.'),
        ],
      },
      {
        op: 'rewrite',
        do: L('Group terms with matching powers of x', 'Agrupa términos con la misma potencia de x'),
        focus: '5x³',
        math: '(5x³ − 2x³) + (−3x² − x²) + (4x + 5x) + (−1 − 3)',
        why: L('Only terms with identical exponents combine: x³ with x³, x² with x², x with x, and constants together.', 'Solo se combinan términos con el mismo exponente: x³ con x³, x² con x², x con x y constantes juntas.'),
        alts: [
          no('Combine 5x³ with −3x²', 'Combina 5x³ con −3x²', 'x³ and x² are different powers of x, so they cannot be merged into one term.', 'x³ y x² son potencias distintas de x, así que no se pueden juntar en un solo término.'),
          no('Group 4x with −5x', 'Agrupa 4x con −5x', 'After distributing −1, the −5x turned into +5x, so 4x pairs with +5x.', 'Al distribuir −1, el término −5x pasó a +5x, así que 4x se junta con +5x.'),
        ],
      },
      {
        op: 'combine',
        do: L('Add the coefficients in each group', 'Suma los coeficientes de cada grupo'),
        focus: '−3x² − x²',
        math: '3x³ − 4x² + 9x − 4',
        why: L('5 − 2 = 3, −3 − 1 = −4, 4 + 5 = 9, and −1 − 3 = −4.', '5 − 2 = 3, −3 − 1 = −4, 4 + 5 = 9 y −1 − 3 = −4.'),
        scene: {
          kind: 'table',
          head: [L('Poly', 'Pol.'), 'x³', 'x²', 'x', '1'],
          rows: [
            [L('First', 'Primero'), '5', '−3', '4', '−1'],
            [L('Negated', 'Opuesto'), '−2', '−1', '5', '−3'],
            [L('Sum', 'Suma'), '3', '−4', '9', '−4'],
          ],
          focus: { row: 2 },
        },
        alts: [
          no('Write −3x² − x² as −2x²', 'Escribe −3x² − x² como −2x²', '−x² has coefficient −1, and −3 − 1 = −4, not −2.', '−x² tiene coeficiente −1, y −3 − 1 = −4, no −2.'),
          no('Add the exponents to get 3x⁶', 'Suma los exponentes para obtener 3x⁶', 'Combining like terms changes only the coefficient; the power x³ stays x³.', 'Combinar términos semejantes cambia solo el coeficiente; la potencia x³ sigue siendo x³.'),
        ],
      },
    ],
    check: {
      math: '5 − 1 = 3 − 4 + 9 − 4',
      why: L('Test at x = 1: the start is (5 − 3 + 4 − 1) − (2 + 1 − 5 + 3) = 5 − 1 = 4, and 3 − 4 + 9 − 4 = 4.', 'Prueba en x = 1: al inicio da (5 − 3 + 4 − 1) − (2 + 1 − 5 + 3) = 5 − 1 = 4, y 3 − 4 + 9 − 4 = 4.'),
    },
    answer: L('3x³ − 4x² + 9x − 4', '3x³ − 4x² + 9x − 4'),
  },
  {
    title: L('Multiply (x − 2)(x² + 3x + 4)', 'Multiplica (x − 2)(x² + 3x + 4)'),
    start: '(x − 2)(x² + 3x + 4)',
    scene: AREA131([[1, 0], [1, 1], [1, 2]]),
    steps: [
      {
        op: 'distribute',
        do: L('Split the binomial across the trinomial', 'Reparte el binomio sobre el trinomio'),
        focus: '(x − 2)',
        math: 'x(x² + 3x + 4) − 2(x² + 3x + 4)',
        why: L('Both x and −2 must multiply all 3 terms of the trinomial, producing 2 × 3 = 6 partial products.', 'Tanto x como −2 deben multiplicar los 3 términos del trinomio, produciendo 2 × 3 = 6 productos parciales.'),
        alts: [
          no('Multiply only x · x² and −2 · 4', 'Multiplica solo x · x² y −2 · 4', 'That misses 4 middle partial products (3x², 4x, −2x², and −6x).', 'Eso omite 4 productos parciales intermedios (3x², 4x, −2x² y −6x).'),
          no('Write + 2(x² + 3x + 4)', 'Escribe + 2(x² + 3x + 4)', 'The minus sign belongs to the 2 in (x − 2), so the second copy is subtracted.', 'El signo menos pertenece al 2 en (x − 2), así que la segunda copia se resta.'),
        ],
      },
      {
        op: 'distribute',
        do: L('Compute all 6 partial products', 'Calcula los 6 productos parciales'),
        focus: '− 2(x² + 3x + 4)',
        math: 'x³ + 3x² + 4x − 2x² − 6x − 8',
        why: L('Multiply each term carefully, carrying the −2 into every term of the second group.', 'Multiplica cada término con cuidado, llevando el −2 a cada término del segundo grupo.'),
        scene: AREA131(),
        alts: [
          no('Write −2x² + 6x + 8', 'Escribe −2x² + 6x + 8', '−2 multiplies +3x and +4 too, giving −6x and −8.', '−2 multiplica también a +3x y +4, dando −6x y −8.'),
          no('Write x · x² as 2x²', 'Escribe x · x² como 2x²', 'Multiplying powers of x adds exponents: x¹ · x² = x³, not 2x².', 'Multiplicar potencias de x suma exponentes: x¹ · x² = x³, no 2x².'),
        ],
      },
      {
        op: 'combine',
        do: L('Combine like terms along the diagonals', 'Combina los términos semejantes en diagonal'),
        focus: '3x²',
        math: 'x³ + x² − 2x − 8',
        why: L('3x² − 2x² = x² and 4x − 6x = −2x; x³ and −8 have no like partners.', '3x² − 2x² = x² y 4x − 6x = −2x; x³ y −8 no tienen términos semejantes.'),
        scene: AREA131(undefined, [[0, 1], [1, 0], [0, 2], [1, 1]]),
        alts: [
          no('Combine 3x² and 2x² to get 5x²', 'Combina 3x² y 2x² para obtener 5x²', 'The second x² term is −2x², so 3 − 2 = 1, leaving +x².', 'El segundo término en x² es −2x², así que 3 − 2 = 1 y queda +x².'),
          no('Combine 4x − 6x as +2x', 'Combina 4x − 6x como +2x', '4 − 6 = −2, so the linear term is −2x.', '4 − 6 = −2, así que el término lineal es −2x.'),
        ],
      },
    ],
    check: {
      math: '(3 − 2)(9 + 9 + 4) = 27 + 9 − 6 − 8',
      why: L('Test at x = 3: (3 − 2)(9 + 9 + 4) = 1 × 22 = 22, and 27 + 9 − 6 − 8 = 22.', 'Prueba en x = 3: (3 − 2)(9 + 9 + 4) = 1 × 22 = 22, y 27 + 9 − 6 − 8 = 22.'),
    },
    answer: L('x³ + x² − 2x − 8', 'x³ + x² − 2x − 8'),
  },
  {
    title: L('Find k and b if (2x + k)(x − 3) = 2x² + bx − 15 for all x', 'Halla k y b si (2x + k)(x − 3) = 2x² + bx − 15 para todo x'),
    start: '(2x + k)(x − 3) = 2x² + bx − 15',
    scene: {
      kind: 'area',
      rows: ['2x', 'k'],
      cols: ['x', '−3'],
      cells: [['2x²', '−6x'], ['kx', '−3k']],
    },
    steps: [
      {
        op: 'distribute',
        do: L('Expand the left side and group the x-terms', 'Desarrolla el lado izquierdo y agrupa los términos en x'),
        focus: '(2x + k)(x − 3)',
        math: '2x² + (k − 6)x − 3k = 2x² + bx − 15',
        why: L('Expanding gives 2x² − 6x + kx − 3k; factoring x out of −6x + kx shows the linear coefficient is k − 6.', 'Desarrollar da 2x² − 6x + kx − 3k; sacar factor común x en −6x + kx muestra que el coeficiente lineal es k − 6.'),
        alts: [
          no('Set k = −15 right away', 'Iguala k = −15 directamente', 'The constant product is k · (−3) = −3k, not k alone.', 'El producto constante es k · (−3) = −3k, no k solo.'),
          no('Plug in x = 0 to find b', 'Sustituye x = 0 para hallar b', 'x = 0 wipes out bx and gives −3k = −15, which finds k first, not b.', 'x = 0 anula bx y da −3k = −15, lo cual halla k primero, no b.'),
        ],
      },
      {
        op: 'rewrite',
        do: L('Match the constant and linear coefficients', 'Iguala los coeficientes constante y lineal'),
        focus: '− 3k',
        math: '−3k = −15, k − 6 = b',
        why: L('Polynomials equal for all x must match coefficient by coefficient on every power of x.', 'Dos polinomios iguales para todo x deben coincidir coeficiente a coeficiente en cada potencia de x.'),
        scene: {
          kind: 'table',
          head: [L('Power', 'Potencia'), L('Left', 'Izquierda'), L('Right', 'Derecha')],
          rows: [['x²', '2', '2'], ['x', 'k − 6', 'b'], ['1', '−3k', '−15']],
          focus: { row: 2 },
        },
        alts: [
          no('Match −3k with b', 'Iguala −3k con b', '−3k is the constant term (no x), while b is the coefficient of x.', '−3k es el término constante (sin x), mientras que b es el coeficiente de x.'),
          no('Drop the minus and write 3k = −15', 'Quita el menos y escribe 3k = −15', 'Both constant terms carry minus signs: −3k matches −15.', 'Ambos términos constantes llevan signo menos: −3k corresponde a −15.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Solve −3k = −15 for k', 'Resuelve −3k = −15 para k'),
        focus: '−3k = −15',
        math: 'k = 5, k − 6 = b',
        why: L('Divide both sides by −3: (−15)/(−3) = 5.', 'Divide ambos lados entre −3: (−15)/(−3) = 5.'),
        alts: [
          no('Write k = −5', 'Escribe k = −5', 'A negative divided by a negative is positive: (−15)/(−3) = 5.', 'Un negativo entre un negativo da positivo: (−15)/(−3) = 5.'),
          no('Add 3 to get k = −12', 'Suma 3 para obtener k = −12', '−3 multiplies k, so undo it by dividing by −3, not adding 3.', '−3 multiplica a k, así que se deshace dividiendo entre −3, no sumando 3.'),
        ],
      },
      {
        op: 'substitute',
        do: L('Substitute k = 5 into k − 6 = b', 'Sustituye k = 5 en k − 6 = b'),
        focus: 'k = 5',
        math: 'b = 5 − 6 = −1',
        why: L('With k = 5, the x-coefficient is 5 − 6 = −1.', 'Con k = 5, el coeficiente de x es 5 − 6 = −1.'),
        scene: {
          kind: 'table',
          head: [L('Power', 'Potencia'), L('Left', 'Izquierda'), L('Right', 'Derecha')],
          rows: [['x²', '2', '2'], ['x', '5 − 6 = −1', 'b = −1'], ['1', '−15', '−15']],
          focus: { row: 1 },
        },
        alts: [
          no('Compute b = 5 + 6 = 11', 'Calcula b = 5 + 6 = 11', '2x · (−3) = −6x, so the x-terms are 5x − 6x = −1x, not 5x + 6x.', '2x · (−3) = −6x, así que los términos en x son 5x − 6x = −1x, no 5x + 6x.'),
          no('Stop at k = 5 and report b = 5', 'Detente en k = 5 y responde b = 5', '5 is the value of k inside the factor; b is k − 6 = −1.', '5 es el valor de k dentro del factor; b vale k − 6 = −1.'),
        ],
      },
    ],
    check: {
      math: '(2 + 5)(1 − 3) = 2 − 1 − 15',
      why: L('Check at x = 1: (2 + 5)(1 − 3) = 7 × (−2) = −14, and 2 − 1 − 15 = −14.', 'Comprobación en x = 1: (2 + 5)(1 − 3) = 7 × (−2) = −14, y 2 − 1 − 15 = −14.'),
    },
    answer: L('k = 5 and b = −1', 'k = 5 y b = −1'),
  },
]

const FIG131: Lesson['figure'] = {
  scene: AREA131(undefined, [[0, 1], [1, 0]]),
  caption: L('A 2 by 3 area grid for (x − 2)(x² + 3x + 4) tracks all 6 partial products so like powers line up cleanly along diagonals.', 'Una cuadrícula de 2 por 3 para (x − 2)(x² + 3x + 4) organiza los 6 productos parciales para que las potencias iguales queden en diagonal.'),
}

const GAME131: Example = {
  title: L('Find a and b if (3x + a)(x − 4) = 3x² + bx − 20', 'Halla a y b si (3x + a)(x − 4) = 3x² + bx − 20'),
  start: '(3x + a)(x − 4) = 3x² + bx − 20',
  scene: {
    kind: 'area',
    rows: ['3x', 'a'],
    cols: ['x', '−4'],
    cells: [['3x²', '−12x'], ['ax', '−4a']],
  },
  steps: [
    {
      op: 'distribute',
      do: L('Expand (3x + a)(x − 4) and collect the x-terms', 'Desarrolla (3x + a)(x − 4) y agrupa los términos en x'),
      focus: '(3x + a)(x − 4)',
      parts: ['(3x + a)(x − 4)', '3x²', '− 20'],
      math: '3x² + (a − 12)x − 4a = 3x² + bx − 20',
      why: L('Expanding gives 3x² − 12x + ax − 4a, so the linear coefficient is a − 12 and the constant is −4a.', 'Desarrollar da 3x² − 12x + ax − 4a, así que el coeficiente lineal es a − 12 y la constante es −4a.'),
      alts: [
        no('Match 3x² first', 'Iguala 3x² primero', '3x² = 3x² is already true and reveals neither a nor b; expand the left product first.', '3x² = 3x² ya se cumple y no revela ni a ni b; desarrolla primero el producto izquierdo.'),
        no('Set a = −20 directly', 'Iguala a = −20 directamente', 'The constant on the left is −4a, not a alone; expand the product first.', 'La constante de la izquierda es −4a, no a sola; desarrolla primero el producto.'),
      ],
    },
    {
      op: 'rewrite',
      do: L('Match the constant term −4a with −20', 'Iguala el término constante −4a con −20'),
      focus: '− 4a',
      parts: ['3x²', '(a − 12)x', '− 4a'],
      math: '−4a = −20, a − 12 = b',
      why: L('Matching constants gives −4a = −20, which has only 1 unknown so you can solve for a immediately.', 'Igualar constantes da −4a = −20, que tiene solo 1 incógnita y permite hallar a de inmediato.'),
      scene: {
        kind: 'table',
        head: [L('Power', 'Potencia'), L('Left', 'Izquierda'), L('Right', 'Derecha')],
        rows: [['x²', '3', '3'], ['x', 'a − 12', 'b'], ['1', '−4a', '−20']],
        focus: { row: 2 },
      },
      alts: [
        no('Compare 3x² with 3x²', 'Compara 3x² con 3x²', 'The x² coefficients already match at 3; use the constant term −4a = −20 to find a.', 'Los coeficientes de x² ya coinciden en 3; usa el término constante −4a = −20 para hallar a.'),
        no('Start with a − 12 = b', 'Empieza por a − 12 = b', 'That equation still has 2 unknowns; solve the constant equation −4a = −20 first.', 'Esa ecuación todavía tiene 2 incógnitas; resuelve primero la ecuación constante −4a = −20.'),
      ],
    },
    {
      op: 'evaluate',
      do: L('Divide −4a = −20 by −4 to find a', 'Divide −4a = −20 entre −4 para hallar a'),
      focus: '−4a',
      parts: ['−4a', '−20', 'a − 12'],
      math: 'a = 5, b = a − 12',
      why: L('(−20)/(−4) = 5, so a = 5.', '(−20)/(−4) = 5, así que a = 5.'),
      alts: [
        no('Add 20 to both sides', 'Suma 20 en ambos lados', '−4 multiplies a, so divide by −4 instead of adding 20.', '−4 multiplica a a, así que divide entre −4 en lugar de sumar 20.'),
        no('Work on a − 12 before finding a', 'Trabaja en a − 12 antes de hallar a', 'Find a from −4a = −20 first, then plug it into a − 12.', 'Halla a en −4a = −20 primero y luego sustitúyelo en a − 12.'),
      ],
    },
    {
      op: 'substitute',
      do: L('Plug a = 5 into b = a − 12', 'Sustituye a = 5 en b = a − 12'),
      focus: 'a = 5',
      parts: ['a = 5', 'b', '− 12'],
      math: 'a = 5, b = −7',
      why: L('Substituting a = 5 gives b = 5 − 12 = −7.', 'Al sustituir a = 5 queda b = 5 − 12 = −7.'),
      scene: {
        kind: 'table',
        head: [L('Power', 'Potencia'), L('Left', 'Izquierda'), L('Right', 'Derecha')],
        rows: [['x²', '3', '3'], ['x', '5 − 12 = −7', 'b = −7'], ['1', '−20', '−20']],
        focus: { row: 1 },
      },
      alts: [
        no('Report b = 5', 'Responde b = 5', '5 is the value of a; substitute a = 5 into b = a − 12 to find b.', '5 es el valor de a; sustituye a = 5 en b = a − 12 para hallar b.'),
        no('Add 12 to get 17', 'Suma 12 para obtener 17', 'The x-coefficient is a − 12, so subtract 12 from 5 to get −7.', 'El coeficiente de x es a − 12, así que resta 12 a 5 para obtener −7.'),
      ],
    },
  ],
  check: {
    math: '(3 + 5)(1 − 4) = 3 − 7 − 20',
    why: L('Test at x = 1: (3 + 5)(1 − 4) = 8 × (−3) = −24, and 3 − 7 − 20 = −24.', 'Prueba en x = 1: (3 + 5)(1 − 4) = 8 × (−3) = −24, y 3 − 7 − 20 = −24.'),
  },
  answer: L('a = 5 and b = −7', 'a = 5 y b = −7'),
}

/* ---------- Lesson 13.2: Worked examples & figure ---------- */
const P132b = (label: string): Scene => plane([-4, 5], [-4, 15], {
  yScale: 3,
  fns: [{ f: { type: 'factored', a: -2, p: -2, q: 3 }, label }],
  points: [
    { x: -2, y: 0, label: '−2', tone: 'accent' },
    { x: 3, y: 0, label: '3', tone: 'accent' },
    { x: 0, y: 12, label: '(0, 12)', tone: 'accent2' },
  ],
})

const EX132: Example[] = [
  {
    title: L('Find zeros, multiplicities, and end behavior of f(x) = −2x(x − 3)²(x + 1)', 'Halla ceros, multiplicidades y extremos de f(x) = −2x(x − 3)²(x + 1)'),
    start: 'f(x) = −2x(x − 3)²(x + 1)',
    scene: {
      kind: 'table',
      head: [L('Factor', 'Factor'), L('Zero', 'Cero'), L('Mult.', 'Mult.'), L('x-axis', 'Eje x')],
      rows: [
        ['x', '?', '1', '?'],
        ['(x − 3)²', '?', '2', '?'],
        ['(x + 1)', '?', '1', '?'],
      ],
    },
    steps: [
      {
        op: 'split',
        do: L('Set each variable factor equal to 0', 'Iguala cada factor con variable a 0'),
        focus: 'x(x − 3)²(x + 1)',
        math: 'x = 0 | x − 3 = 0 | x + 1 = 0',
        why: L('A product equals 0 whenever any factor equals 0; the constant −2 is never 0.', 'Un producto vale 0 cuando algún factor vale 0; la constante −2 nunca es 0.'),
        alts: [
          no('Include the constant −2 as a zero', 'Incluye la constante −2 como cero', '−2 is a nonzero scaling constant, not a variable factor, so it creates no zero.', '−2 es una constante distinta de cero, no un factor variable, así que no crea ningún cero.'),
          no('Skip the lone x factor', 'Omite el factor x solo', 'A standalone x means (x − 0), which gives an x-intercept at x = 0.', 'Una x sola equivale a (x − 0), lo que da un corte con el eje x en x = 0.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Solve each factor for x and read its multiplicity', 'Despeja x en cada factor y lee su multiplicidad'),
        focus: 'x − 3 = 0',
        math: 'x = 0 | x = 3 | x = −1',
        why: L('x = 0 and x = −1 have odd multiplicity 1 (cross the axis); x = 3 has even multiplicity 2 (bounces).', 'x = 0 y x = −1 tienen multiplicidad impar 1 (cruzan el eje); x = 3 tiene multiplicidad par 2 (rebota).'),
        scene: {
          kind: 'table',
          head: [L('Factor', 'Factor'), L('Zero', 'Cero'), L('Mult.', 'Mult.'), L('x-axis', 'Eje x')],
          rows: [
            ['x', '0', '1', L('Cross', 'Cruza')],
            ['(x − 3)²', '3', '2', L('Bounce', 'Rebota')],
            ['(x + 1)', '−1', '1', L('Cross', 'Cruza')],
          ],
          focus: { row: 1 },
        },
        alts: [
          no('Read the zeros as −3 and +1', 'Lee los ceros como −3 y +1', 'Check signs by solving x − 3 = 0 (gives +3) and x + 1 = 0 (gives −1).', 'Comprueba los signos resolviendo x − 3 = 0 (da +3) y x + 1 = 0 (da −1).'),
          no('Say x = 3 crosses the x-axis', 'Di que x = 3 cruza el eje x', 'Because (x − 3)² has even exponent 2, its sign never flips across 3, so it bounces.', 'Como (x − 3)² tiene exponente par 2, su signo no cambia al pasar por 3 y rebota.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Add all multiplicities for degree n and read end behavior', 'Suma todas las multiplicidades para el grado n y lee los extremos'),
        math: 'n = 1 + 2 + 1 = 4',
        why: L('Degree 4 is even and the leading coefficient −2 is negative, so both ends of the graph fall.', 'El grado 4 es par y el coeficiente principal −2 es negativo, así que ambos extremos de la gráfica bajan.'),
        scene: {
          kind: 'flow',
          nodes: [
            { label: L('Total degree', 'Grado total'), value: '1 + 2 + 1 = 4', tone: 'accent' },
            { label: L('Leading sign', 'Signo principal'), value: '−2 < 0', tone: 'accent2' },
            { label: L('End behavior', 'Extremos'), value: L('Both fall (↓, ↓)', 'Ambos bajan (↓, ↓)'), tone: 'good' },
          ],
          focus: 2,
        },
        alts: [
          no('Count 3 factors and call the degree 3', 'Cuenta 3 factores y llama 3 al grado', 'Always sum the exponents: (x − 3)² contributes 2 to the degree, making 1 + 2 + 1 = 4.', 'Suma siempre los exponentes: (x − 3)² aporta 2 al grado, dando 1 + 2 + 1 = 4.'),
          no('Say both ends rise because degree 4 is even', 'Di que ambos extremos suben porque el grado 4 es par', 'Even degree makes both ends match, and the negative leading coefficient −2 points both down.', 'El grado par hace que coincidan, y el coeficiente principal negativo −2 apunta ambos hacia abajo.'),
        ],
      },
    ],
    check: {
      math: '−2(3)(3 − 3)²(3 + 1) = 0',
      why: L('At x = 3, the factor (3 − 3)² = 0 makes the entire product 0.', 'En x = 3, el factor (3 − 3)² = 0 hace que todo el producto valga 0.'),
    },
    answer: L('Zeros 0 (cross), 3 (bounce), −1 (cross); degree 4, both ends fall.', 'Ceros 0 (cruza), 3 (rebota), −1 (cruza); grado 4, ambos extremos bajan.'),
  },
  {
    title: L('Find a if f(x) = a(x + 2)(x − 3) passes through (0, 12)', 'Halla a si f(x) = a(x + 2)(x − 3) pasa por (0, 12)'),
    start: 'f(x) = a(x + 2)(x − 3)',
    scene: P132b('f(x) = a(x + 2)(x − 3)'),
    steps: [
      {
        op: 'substitute',
        do: L('Substitute x = 0 and f(0) = 12', 'Sustituye x = 0 y f(0) = 12'),
        focus: 'f(x)',
        math: '12 = a(0 + 2)(0 − 3)',
        why: L('The y-intercept (0, 12) gives one known input-output pair that pins down the scaling factor a.', 'El corte con el eje y (0, 12) da un par conocido de entrada y salida que fija el factor a.'),
        alts: [
          no('Substitute x = 12 and f(x) = 0', 'Sustituye x = 12 y f(x) = 0', 'In the ordered pair (0, 12), x is 0 and y is 12, not the reverse.', 'En el par ordenado (0, 12), x es 0 e y es 12, no al revés.'),
          no('Assume a = 12 because the y-intercept is 12', 'Supón a = 12 porque el corte en y es 12', 'In factored form, the y-intercept is a(2)(−3) = −6a, not a alone.', 'En forma factorizada, el corte en y es a(2)(−3) = −6a, no a sola.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Multiply the numerical factors (2)(−3)', 'Multiplica los factores numéricos (2)(−3)'),
        focus: '(0 + 2)(0 − 3)',
        math: '12 = −6a',
        why: L('2 × (−3) = −6, so the right side simplifies to −6a.', '2 × (−3) = −6, así que el lado derecho se simplifica a −6a.'),
        alts: [
          no('Add 2 + (−3) to get −1a', 'Suma 2 + (−3) para obtener −1a', 'Adjacent parentheses mean multiplication, so compute 2 × (−3) = −6.', 'Los paréntesis seguidos indican multiplicación, así que calcula 2 × (−3) = −6.'),
          no('Drop the minus and write 12 = 6a', 'Quita el menos y escribe 12 = 6a', '0 − 3 is −3, and positive times negative gives −6.', '0 − 3 es −3, y positivo por negativo da −6.'),
        ],
      },
      {
        op: 'both',
        do: L('Divide both sides by −6', 'Divide ambos lados entre −6'),
        sym: '÷(−6)',
        focus: '−6a',
        math: 'a = −2',
        why: L('12/(−6) = −2; the negative value of a matches a downward-opening parabola.', '12/(−6) = −2; el valor negativo de a coincide con una parábola que abre hacia abajo.'),
        scene: P132b('f(x) = −2(x + 2)(x − 3)'),
        alts: [
          no('Add 6 to both sides: a = 18', 'Suma 6 en ambos lados: a = 18', '−6 multiplies a, so undo it by dividing by −6.', '−6 multiplica a a, así que se deshace dividiendo entre −6.'),
          no('Write a = 2', 'Escribe a = 2', 'Dividing +12 by −6 gives −2; with a = 2, f(0) would be −12.', 'Dividir +12 entre −6 da −2; con a = 2, f(0) sería −12.'),
        ],
      },
    ],
    check: {
      math: '−2(0 + 2)(0 − 3) = 12',
      why: L('−2 × 2 × (−3) = 12, matching the point (0, 12).', '−2 × 2 × (−3) = 12, coincidiendo con el punto (0, 12).'),
    },
    answer: L('a = −2, so f(x) = −2(x + 2)(x − 3)', 'a = −2, así que f(x) = −2(x + 2)(x − 3)'),
  },
  {
    title: L('Count distinct real zeros of p(x) = (x − 4)²(x² + 9)(x + 2)³', 'Cuenta los ceros reales distintos de p(x) = (x − 4)²(x² + 9)(x + 2)³'),
    start: 'p(x) = (x − 4)²(x² + 9)(x + 2)³',
    scene: {
      kind: 'table',
      head: [L('Factor', 'Factor'), L('Equation', 'Ecuación'), L('Real zeros', 'Ceros reales')],
      rows: [
        ['(x − 4)²', 'x − 4 = 0', '?'],
        ['(x² + 9)', 'x² + 9 = 0', '?'],
        ['(x + 2)³', 'x + 2 = 0', '?'],
      ],
    },
    steps: [
      {
        op: 'split',
        do: L('Set each factor equal to 0', 'Iguala cada factor a 0'),
        focus: '(x − 4)²(x² + 9)(x + 2)³',
        math: '(x − 4)² = 0 | x² + 9 = 0 | (x + 2)³ = 0',
        why: L('Test every factor individually to see which ones produce real x-intercepts.', 'Prueba cada factor por separado para ver cuáles producen cortes reales con el eje x.'),
        alts: [
          no('Count the total degree 2 + 2 + 3 = 7', 'Cuenta el grado total 2 + 2 + 3 = 7', 'Degree 7 is the maximum possible count with multiplicity, not the number of distinct real zeros.', 'El grado 7 es el máximo con multiplicidad, no el número de ceros reales distintos.'),
          no('Factor x² + 9 as (x + 3)(x − 3)', 'Factoriza x² + 9 como (x + 3)(x − 3)', '(x + 3)(x − 3) equals x² − 9, not x² + 9; a sum of squares does not factor over the reals.', '(x + 3)(x − 3) vale x² − 9, no x² + 9; una suma de cuadrados no se factoriza en los reales.'),
        ],
      },
      {
        op: 'rewrite',
        do: L('Solve each branch', 'Resuelve cada rama'),
        focus: 'x² + 9 = 0',
        math: 'x = 4 | x² = −9 | x = −2',
        why: L('x − 4 = 0 gives x = 4, x + 2 = 0 gives x = −2, and subtracting 9 gives x² = −9.', 'x − 4 = 0 da x = 4, x + 2 = 0 da x = −2 y restar 9 da x² = −9.'),
        scene: {
          kind: 'table',
          head: [L('Factor', 'Factor'), L('Equation', 'Ecuación'), L('Real zeros', 'Ceros reales')],
          rows: [
            ['(x − 4)²', 'x = 4', '1'],
            ['(x² + 9)', 'x² = −9', '0'],
            ['(x + 2)³', 'x = −2', '1'],
          ],
          focus: { row: 1 },
        },
        alts: [
          no('Solve x² = −9 as x = ±3', 'Resuelve x² = −9 como x = ±3', 'Both 3² and (−3)² equal +9, never −9; no real square is negative.', 'Tanto 3² como (−3)² valen +9, nunca −9; ningún cuadrado real es negativo.'),
          no('Count x = 4 twice because of the square', 'Cuenta x = 4 dos veces por el cuadrado', 'Multiplicity 2 still hits the single x-intercept (4, 0); distinct real zeros count each x-value once.', 'La multiplicidad 2 toca un único corte (4, 0); los ceros reales distintos cuentan cada valor de x una vez.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Drop the branch with no real solution', 'Descarta la rama sin solución real'),
        focus: 'x² = −9',
        math: 'x = 4 | x = −2',
        why: L('Because x² ≥ 0 for every real x, x² + 9 ≥ 9 > 0, leaving exactly 2 distinct real zeros.', 'Como x² ≥ 0 para todo x real, x² + 9 ≥ 9 > 0, lo que deja exactamente 2 ceros reales distintos.'),
        alts: [
          no('Report 3 distinct real zeros', 'Responde 3 ceros reales distintos', 'The quadratic factor x² + 9 adds 0 real zeros, so only 2 distinct values remain.', 'El factor cuadrático x² + 9 aporta 0 ceros reales, así que solo quedan 2 valores distintos.'),
          no('Report 5 real zeros (2 + 3)', 'Responde 5 ceros reales (2 + 3)', '2 + 3 counts multiplicities; distinct x-intercepts are just x = 4 and x = −2, which is 2.', '2 + 3 cuenta multiplicidades; los cortes distintos son solo x = 4 y x = −2, es decir 2.'),
        ],
      },
    ],
    check: {
      math: '(4 − 4)²(4² + 9)(4 + 2)³ = 0',
      why: L('Both x = 4 and x = −2 make p(x) = 0, while x² + 9 stays at least 9 for every real x.', 'Tanto x = 4 como x = −2 hacen p(x) = 0, mientras que x² + 9 vale al menos 9 para todo x real.'),
    },
    answer: L('2 distinct real zeros: x = 4 and x = −2', '2 ceros reales distintos: x = 4 y x = −2'),
  },
]

const FIG132: Lesson['figure'] = {
  scene: plane([-4, 5], [-5, 6], {
    fns: [
      { f: { type: 'factored', a: 1, p: -1, q: 2 }, label: 'y = (x + 1)(x − 2)', tone: 'accent' },
      { f: { type: 'vertex', a: 1, h: 2, k: 0 }, label: 'y = (x − 2)²', tone: 'accent2' },
    ],
    points: [
      { x: -1, y: 0, label: '−1', tone: 'accent' },
      { x: 2, y: 0, label: '2', tone: 'accent2' },
    ],
  }),
  caption: L('At x = 2, the single factor (x − 2) crosses straight through the x-axis, while the squared factor (x − 2)² touches (2, 0) and bounces back up.', 'En x = 2, el factor simple (x − 2) cruza el eje x, mientras que el factor al cuadrado (x − 2)² toca (2, 0) y rebota hacia arriba.'),
}

/* ---------- Lesson 13.3: Worked examples, figure & game ---------- */
const FLOW133 = (focus?: number): Scene => ({
  kind: 'flow',
  focus,
  nodes: [
    { label: L('Set divisor to 0', 'Iguala el divisor a 0'), value: 'x + 2 = 0 → x = −2', tone: 'accent' },
    { label: L('Substitute into p(x)', 'Sustituye en p(x)'), value: '2(−2)³ − 5(−2) + 4', tone: 'accent2' },
    { label: L('Read remainder r', 'Lee el resto r'), value: 'r = −2', tone: 'good' },
  ],
})

const EX133: Example[] = [
  {
    title: L('Find the remainder of (2x³ − 5x + 4) ÷ (x + 2)', 'Halla el resto de (2x³ − 5x + 4) ÷ (x + 2)'),
    start: '(2x³ − 5x + 4)/(x + 2)',
    scene: FLOW133(0),
    steps: [
      {
        op: 'rewrite',
        do: L('Set the divisor equal to 0 to find c', 'Iguala el divisor a 0 para hallar c'),
        focus: 'x + 2',
        math: 'x = −2',
        why: L('The Remainder Theorem uses x − c; since x + 2 = x − (−2), plug in x = −2.', 'El teorema del resto usa x − c; como x + 2 = x − (−2), sustituye x = −2.'),
        scene: FLOW133(1),
        alts: [
          no('Plug in x = 2', 'Sustituye x = 2', 'x + 2 = 0 gives x = −2, not +2; using +2 tests the wrong divisor (x − 2).', 'x + 2 = 0 da x = −2, no +2; usar +2 prueba el divisor equivocado (x − 2).'),
          no('Divide only the constants 4 ÷ 2 = 2', 'Divide solo las constantes 4 ÷ 2 = 2', 'The remainder depends on all terms of the polynomial, not just the constant terms.', 'El resto depende de todos los términos del polinomio, no solo de las constantes.'),
        ],
      },
      {
        op: 'substitute',
        do: L('Substitute x = −2 into p(x) = 2x³ − 5x + 4', 'Sustituye x = −2 en p(x) = 2x³ − 5x + 4'),
        focus: '−2',
        math: 'r = 2(−2)³ − 5(−2) + 4',
        why: L('By the Remainder Theorem, r = p(−2).', 'Por el teorema del resto, r = p(−2).'),
        alts: [
          no('Insert 0 for x³', 'Pon 0 en lugar de x³', 'There is no missing x³ term; substitute −2 into both 2x³ and −5x.', 'No falta el término x³; sustituye −2 tanto en 2x³ como en −5x.'),
          no('Write −5(−2) as −10', 'Escribe −5(−2) como −10', 'Negative times negative is positive: −5(−2) = +10.', 'Negativo por negativo da positivo: −5(−2) = +10.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Evaluate the powers and combine', 'Calcula las potencias y combina'),
        focus: '2(−2)³',
        math: 'r = −16 + 10 + 4 = −2',
        why: L('(−2)³ = −8, so 2(−8) = −16, −5(−2) = +10, and −16 + 10 + 4 = −2.', '(−2)³ = −8, así que 2(−8) = −16, −5(−2) = +10 y −16 + 10 + 4 = −2.'),
        scene: FLOW133(2),
        alts: [
          no('Evaluate (−2)³ as +8', 'Evalúa (−2)³ como +8', 'An odd power keeps the minus sign: (−2)(−2)(−2) = −8, not +8.', 'Una potencia impar conserva el signo menos: (−2)(−2)(−2) = −8, no +8.'),
          no('Compute −16 − 10 + 4 = −22', 'Calcula −16 − 10 + 4 = −22', '−5(−2) is +10, not −10, so the sum is −16 + 10 + 4 = −2.', '−5(−2) vale +10, no −10, así que la suma es −16 + 10 + 4 = −2.'),
        ],
      },
    ],
    check: {
      math: '2(−2)³ − 5(−2) + 4 = −2',
      why: L('−16 + 10 + 4 = −2, confirming that dividing by (x + 2) leaves remainder −2.', '−16 + 10 + 4 = −2, lo que confirma que dividir entre (x + 2) deja resto −2.'),
    },
    answer: L('Remainder r = −2', 'Resto r = −2'),
  },
  {
    title: L('Find k if (x − 3) is a factor of p(x) = x³ − 4x² + kx + 6', 'Halla k si (x − 3) es factor de p(x) = x³ − 4x² + kx + 6'),
    start: 'p(x) = x³ − 4x² + kx + 6',
    scene: {
      kind: 'flow',
      focus: 0,
      nodes: [
        { label: L('Factor Theorem', 'Teorema del factor'), value: '(x − 3) → p(3) = 0', tone: 'accent' },
        { label: L('Substitute x = 3', 'Sustituye x = 3'), value: '3k − 3 = 0', tone: 'accent2' },
        { label: L('Solve for k', 'Despeja k'), value: 'k = 1', tone: 'good' },
      ],
    },
    steps: [
      {
        op: 'substitute',
        do: L('Set p(3) = 0 using the Factor Theorem', 'Plantea p(3) = 0 con el teorema del factor'),
        focus: 'p(x)',
        math: '3³ − 4(3)² + k(3) + 6 = 0',
        why: L('(x − 3) divides p(x) evenly if and only if p(3) = 0.', '(x − 3) divide exactamente a p(x) si y solo si p(3) = 0.'),
        alts: [
          no('Set p(3) = 3', 'Iguala p(3) = 3', 'A factor leaves remainder 0, never the divisor value 3.', 'Un factor deja resto 0, nunca el valor 3 del divisor.'),
          no('Substitute x = −3 instead', 'Sustituye x = −3 en su lugar', 'Solving x − 3 = 0 gives x = +3, not −3.', 'Resolver x − 3 = 0 da x = +3, no −3.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Compute the powers 3³ and 4(3)²', 'Calcula las potencias 3³ y 4(3)²'),
        focus: '3³ − 4(3)²',
        math: '27 − 36 + 3k + 6 = 0',
        why: L('3³ = 27 and 4 × 9 = 36.', '3³ = 27 y 4 × 9 = 36.'),
        alts: [
          no('Compute 4(3)² as 12² = 144', 'Calcula 4(3)² como 12² = 144', 'Exponents come before multiplication: 3² = 9 first, then 4 × 9 = 36.', 'Las potencias van antes que el producto: primero 3² = 9 y luego 4 × 9 = 36.'),
          no('Compute 3³ as 9', 'Calcula 3³ como 9', '3³ = 3 × 3 × 3 = 27, not 3 × 3.', '3³ = 3 × 3 × 3 = 27, no 3 × 3.'),
        ],
      },
      {
        op: 'combine',
        do: L('Combine the constant numbers', 'Combina los números constantes'),
        focus: '27 − 36',
        math: '3k − 3 = 0',
        why: L('27 − 36 = −9, and −9 + 6 = −3.', '27 − 36 = −9, y −9 + 6 = −3.'),
        scene: { kind: 'balance', left: ['3k', '−3'], right: ['0'] },
        alts: [
          no('Combine 27 − 36 + 6 as +3', 'Combina 27 − 36 + 6 como +3', '27 + 6 = 33, and 33 − 36 = −3, not +3.', '27 + 6 = 33, y 33 − 36 = −3, no +3.'),
          no('Add 3k + 6 to get 9k', 'Suma 3k + 6 para obtener 9k', '3k and 6 are not like terms; combine only the plain constants.', '3k y 6 no son términos semejantes; combina solo las constantes.'),
        ],
      },
      {
        op: 'both',
        do: L('Add 3 to both sides', 'Suma 3 en ambos lados'),
        sym: '+3',
        focus: '− 3',
        math: '3k = 3',
        why: L('Adding 3 cancels − 3 and isolates the 3k term.', 'Sumar 3 cancela − 3 y deja solo el término 3k.'),
        scene: { kind: 'balance', left: ['3k'], right: ['3'], arrive: [['3'], ['3']] },
        alts: [
          no('Subtract 3: 3k = −3', 'Resta 3: 3k = −3', '3 is subtracted from 3k, so undo it by adding 3 to both sides.', 'El 3 se resta a 3k, así que se deshace sumando 3 en ambos lados.'),
          no('Divide by 3 before adding: k − 3 = 0', 'Divide entre 3 antes de sumar: k − 3 = 0', 'Dividing by 3 divides every term, giving k − 1 = 0, not k − 3 = 0.', 'Dividir entre 3 divide cada término, dando k − 1 = 0, no k − 3 = 0.'),
        ],
      },
      {
        op: 'both',
        do: L('Divide both sides by 3', 'Divide ambos lados entre 3'),
        sym: '÷3',
        focus: '3k',
        math: 'k = 1',
        why: L('3 ÷ 3 = 1, so k = 1 makes (x − 3) an exact factor.', '3 ÷ 3 = 1, así que k = 1 hace que (x − 3) sea factor exacto.'),
        scene: { kind: 'balance', left: ['k'], right: ['1'] },
        alts: [
          no('Write k = 0', 'Escribe k = 0', '3 ÷ 3 = 1, not 0 (3 − 3 would be 0).', '3 ÷ 3 = 1, no 0 (3 − 3 sería 0).'),
          no('Multiply by 3 to get k = 9', 'Multiplica por 3 para obtener k = 9', '3 multiplies k, so divide by 3 to isolate k.', '3 multiplica a k, así que divide entre 3 para despejar k.'),
        ],
      },
    ],
    check: {
      math: '27 − 36 + 3 + 6 = 0',
      why: L('With k = 1, p(3) = 27 − 36 + 3 + 6 = 0, confirming (x − 3) is a factor.', 'Con k = 1, p(3) = 27 − 36 + 3 + 6 = 0, confirmando que (x − 3) es factor.'),
    },
    answer: L('k = 1', 'k = 1'),
  },
  {
    title: L('Rewrite (2x² + 5x − 1)/(x + 3) as quotient plus remainder', 'Reescribe (2x² + 5x − 1)/(x + 3) como cociente más resto'),
    start: '(2x² + 5x − 1)/(x + 3)',
    scene: {
      kind: 'table',
      head: [L('Step', 'Paso'), L('Quotient term', 'Término cociente'), L('Leftover', 'Resto parcial')],
      rows: [
        ['1', '2x', '−x − 1'],
        ['2', '−1', '2'],
      ],
      focus: { row: 0 },
    },
    steps: [
      {
        op: 'rewrite',
        do: L('Pull out 2x(x + 3) = 2x² + 6x from the numerator', 'Extrae 2x(x + 3) = 2x² + 6x del numerador'),
        focus: '2x² + 5x',
        math: '(2x(x + 3) − x − 1)/(x + 3)',
        why: L('2x(x + 3) gives 2x² + 6x, so subtracting x restores 2x² + 5x exactly.', '2x(x + 3) da 2x² + 6x, así que restar x devuelve exactamente 2x² + 5x.'),
        alts: [
          no('Write 2x(x + 3) + x − 1', 'Escribe 2x(x + 3) + x − 1', '2x(x + 3) + x = 2x² + 7x, not 2x² + 5x; you must subtract x.', '2x(x + 3) + x = 2x² + 7x, no 2x² + 5x; debes restar x.'),
          no('Cancel x from 2x² and x + 3 directly', 'Cancela x entre 2x² y x + 3 directamente', 'You can only divide out a factor of the entire numerator, not a single added term.', 'Solo puedes dividir un factor del numerador entero, no un término sumado.'),
        ],
      },
      {
        op: 'rewrite',
        do: L('Rewrite −x − 1 as −1(x + 3) + 2', 'Reescribe −x − 1 como −1(x + 3) + 2'),
        focus: '− x − 1',
        math: '(2x(x + 3) − 1(x + 3) + 2)/(x + 3)',
        why: L('−1(x + 3) = −x − 3, so adding 2 restores −x − 1; notice p(−3) = 18 − 15 − 1 = 2 matches!', '−1(x + 3) = −x − 3, así que sumar 2 devuelve −x − 1; ¡fíjate que p(−3) = 18 − 15 − 1 = 2 coincide!'),
        scene: {
          kind: 'table',
          head: [L('Step', 'Paso'), L('Quotient term', 'Término cociente'), L('Leftover', 'Resto parcial')],
          rows: [
            ['1', '2x', '−x − 1'],
            ['2', '−1', '2'],
          ],
          focus: { row: 1 },
        },
        alts: [
          no('Write −1(x + 3) − 4', 'Escribe −1(x + 3) − 4', '−x − 3 − 4 = −x − 7, not −x − 1; add 2 to go from −3 up to −1.', '−x − 3 − 4 = −x − 7, no −x − 1; suma 2 para pasar de −3 a −1.'),
          no('Stop with remainder −1', 'Detente con resto −1', 'The leftover −x − 1 still has degree 1, equal to (x + 3), so divide once more.', 'Lo que sobra, −x − 1, aún tiene grado 1, igual a (x + 3), así que divide una vez más.'),
        ],
      },
      {
        op: 'split',
        do: L('Divide each grouped piece by (x + 3)', 'Divide cada bloque agrupado entre (x + 3)'),
        focus: '/(x + 3)',
        math: '2x − 1 + 2/(x + 3)',
        why: L('The first two pieces cancel (x + 3), leaving quotient 2x − 1 plus remainder fraction 2/(x + 3).', 'Los dos primeros bloques cancelan (x + 3), dejando el cociente 2x − 1 más la fracción de resto 2/(x + 3).'),
        alts: [
          no('Drop the denominator on the 2', 'Quita el denominador del 2', '2 does not contain a factor of (x + 3), so it stays divided by (x + 3).', '2 no contiene el factor (x + 3), así que queda dividido entre (x + 3).'),
          no('Write 2x − 1 − 2/(x + 3)', 'Escribe 2x − 1 − 2/(x + 3)', 'The remainder is +2, confirmed by p(−3) = 2(9) + 5(−3) − 1 = 2.', 'El resto es +2, confirmado por p(−3) = 2(9) + 5(−3) − 1 = 2.'),
        ],
      },
    ],
    check: {
      math: '(2 + 5 − 1)/(1 + 3) = 2(1) − 1 + 2/4',
      why: L('Test at x = 1: left side is 6/4 = 1.5 and right side is 1 + 0.5 = 1.5.', 'Prueba en x = 1: a la izquierda da 6/4 = 1.5 y a la derecha 1 + 0.5 = 1.5.'),
    },
    answer: L('2x − 1 + 2/(x + 3)', '2x − 1 + 2/(x + 3)'),
  },
]

const FIG133: Lesson['figure'] = {
  scene: {
    kind: 'flow',
    nodes: [
      { label: L('Divisor (x − c)', 'Divisor (x − c)'), value: 'x − c = 0 → x = c', tone: 'accent' },
      { label: L('Remainder Theorem', 'Teorema del resto'), value: 'r = p(c)', tone: 'accent2' },
      { label: L('Factor Theorem', 'Teorema del factor'), value: 'p(c) = 0', tone: 'good' },
    ],
  },
  caption: L('To find the remainder of p(x) ÷ (x − c), evaluate p(c). When p(c) = 0, (x − c) divides p(x) cleanly with zero remainder.', 'Para hallar el resto de p(x) ÷ (x − c), evalúa p(c). Cuando p(c) = 0, (x − c) divide a p(x) exactamente con resto cero.'),
}

const GAME133: Example = {
  title: L('Find k so (x − 2) divides x³ − 3x² + kx + 10', 'Halla k para que (x − 2) divida a x³ − 3x² + kx + 10'),
  start: '2³ − 3(2)² + k(2) + 10 = 0',
  scene: { kind: 'balance', left: ['2k', '6'], right: ['0'] },
  steps: [
    {
      op: 'evaluate',
      do: L('Evaluate the powers 2³ − 3(2)² first', 'Calcula primero las potencias 2³ − 3(2)²'),
      focus: '2³ − 3(2)²',
      parts: ['2³ − 3(2)²', 'k(2)', '+ 10'],
      math: '8 − 12 + 2k + 10 = 0',
      why: L('2³ = 8 and 3(2)² = 3 × 4 = 12; simplifying powers first makes all constants easy to combine.', '2³ = 8 y 3(2)² = 3 × 4 = 12; simplificar primero las potencias facilita combinar las constantes.'),
      alts: [
        no('Divide by 2 first', 'Divide entre 2 primero', 'Evaluate 2³ = 8 and 3(2)² = 12 before isolating k so every number is simplified.', 'Calcula 2³ = 8 y 3(2)² = 12 antes de despejar k para tener todos los números simplificados.'),
        no('Subtract 10 before evaluating powers', 'Resta 10 antes de evaluar potencias', 'Work out 2³ and 3(2)² first so you combine all three constants in one step.', 'Calcula primero 2³ y 3(2)² para combinar las tres constantes en un solo paso.'),
      ],
    },
    {
      op: 'combine',
      do: L('Combine the constant terms 8 − 12 + 10', 'Combina los términos constantes 8 − 12 + 10'),
      focus: '8 − 12',
      parts: ['8 − 12', '+ 2k', '= 0'],
      math: '2k + 6 = 0',
      why: L('8 − 12 = −4, and −4 + 10 = 6, leaving 2k + 6 = 0.', '8 − 12 = −4, y −4 + 10 = 6, dejando 2k + 6 = 0.'),
      scene: { kind: 'balance', left: ['2k', '6'], right: ['0'] },
      alts: [
        no('Combine 2k with 10 to get 12k', 'Combina 2k con 10 para obtener 12k', '2k and 10 are not like terms; combine the constants 8 − 12 + 10 = 6.', '2k y 10 no son términos semejantes; combina las constantes 8 − 12 + 10 = 6.'),
        no('Replace 0 with 2', 'Cambia 0 por 2', 'By the Factor Theorem, a factor leaves remainder 0, not 2, so the right side stays 0.', 'Por el teorema del factor, un factor deja resto 0, no 2, así que el lado derecho sigue en 0.'),
      ],
    },
    {
      op: 'both',
      do: L('Subtract 6 from both sides', 'Resta 6 en ambos lados'),
      sym: '−6',
      focus: '+ 6',
      parts: ['2k', '+ 6', '0'],
      math: '2k = −6',
      why: L('Subtracting 6 removes + 6 from the left and keeps the equation balanced.', 'Restar 6 quita + 6 de la izquierda y mantiene equilibrada la ecuación.'),
      scene: { kind: 'balance', left: ['2k'], right: ['−6'], leave: [['6'], ['6']] },
      alts: [
        no('Divide by 2 first', 'Divide entre 2 primero', 'Peeling off + 6 first isolates 2k cleanly before dividing.', 'Quitar + 6 primero aísla 2k con claridad antes de dividir.'),
        no('Drop the minus and write 2k = 6', 'Quita el menos y escribe 2k = 6', '0 − 6 = −6, not +6; keep the negative sign.', '0 − 6 = −6, no +6; conserva el signo negativo.'),
      ],
    },
    {
      op: 'both',
      do: L('Divide both sides by 2', 'Divide ambos lados entre 2'),
      sym: '÷2',
      focus: '2k',
      parts: ['2k', '=', '−6'],
      math: 'k = −3',
      why: L('−6 ÷ 2 = −3, so k = −3 makes p(2) = 0.', '−6 ÷ 2 = −3, así que k = −3 hace que p(2) = 0.'),
      scene: { kind: 'balance', left: ['k'], right: ['−3'] },
      alts: [
        no('Flip the sign to k = 3', 'Cambia el signo a k = 3', 'Dividing by positive 2 keeps the sign negative: (−6) ÷ 2 = −3.', 'Dividir entre 2 positivo conserva el signo negativo: (−6) ÷ 2 = −3.'),
        no('Subtract 2 from −6', 'Resta 2 a −6', '2 multiplies k rather than adding to k; undo multiplication by dividing by 2.', '2 multiplica a k en lugar de sumarse; deshaz la multiplicación dividiendo entre 2.'),
      ],
    },
  ],
  check: {
    math: '8 − 12 + (−3)(2) + 10 = 0',
    why: L('8 − 12 − 6 + 10 = 0, so (x − 2) divides the cubic with remainder 0.', '8 − 12 − 6 + 10 = 0, así que (x − 2) divide al polinomio cúbico con resto 0.'),
  },
  answer: L('k = −3', 'k = −3'),
}

/* ---------- Lesson 13.4: Worked examples, figure & game ---------- */
const EX134: Example[] = [
  {
    title: L('Solve K = ½mv² for v (v > 0)', 'Despeja v en K = ½mv² (v > 0)'),
    start: 'K = ½mv²',
    scene: { kind: 'balance', left: ['K'], right: ['½mv²'] },
    steps: [
      {
        op: 'both',
        do: L('Multiply both sides by 2 to clear ½', 'Multiplica ambos lados por 2 para quitar ½'),
        sym: '×2',
        focus: '½',
        math: '2K = mv²',
        why: L('2 × ½ = 1, removing the fraction right away.', '2 × ½ = 1, eliminando la fracción de inmediato.'),
        scene: { kind: 'balance', left: ['2K'], right: ['mv²'] },
        alts: [
          no('Take the square root immediately', 'Saca la raíz cuadrada de inmediato', '½ and m sit outside the square; clear them before taking a root.', '½ y m están fuera del cuadrado; despéjalos antes de sacar la raíz.'),
          no('Divide both sides by 2', 'Divide ambos lados entre 2', 'Dividing by 2 turns ½ into ¼; multiplying by 2 clears ½.', 'Dividir entre 2 convierte ½ en ¼; multiplicar por 2 elimina ½.'),
        ],
      },
      {
        op: 'both',
        do: L('Divide both sides by m', 'Divide ambos lados entre m'),
        sym: '÷m',
        focus: 'm',
        math: '2K/m = v²',
        why: L('m multiplies v², so dividing by m leaves v² alone.', 'm multiplica a v², así que dividir entre m deja v² sola.'),
        scene: { kind: 'balance', left: ['2K/m'], right: ['v²'] },
        alts: [
          no('Subtract m from both sides', 'Resta m en ambos lados', 'm multiplies v², so undo multiplication by dividing, not subtracting.', 'm multiplica a v², así que deshaz la multiplicación dividiendo, no restando.'),
          no('Divide only K by m to get 2(K/m) = v²', 'Divide solo K entre m para obtener 2(K/m) = v²', 'While 2(K/m) equals 2K/m, always think of dividing the entire left side 2K by m.', 'Aunque 2(K/m) equivale a 2K/m, piensa siempre en dividir todo el lado izquierdo 2K entre m.'),
        ],
      },
      {
        op: 'both',
        do: L('Take the positive square root of both sides', 'Saca la raíz cuadrada positiva de ambos lados'),
        sym: '√',
        focus: 'v²',
        math: 'v = √(2K/m)',
        why: L('Because v > 0 is given, keep only the positive root.', 'Como se indica v > 0, conserva solo la raíz positiva.'),
        scene: {
          kind: 'flow',
          focus: 2,
          nodes: [
            { label: L('Clear ½', 'Quita ½'), value: '2K = mv²', tone: 'accent' },
            { label: L('Isolate v²', 'Aísla v²'), value: 'v² = 2K/m', tone: 'accent2' },
            { label: L('Positive root', 'Raíz positiva'), value: 'v = √(2K/m)', tone: 'good' },
          ],
        },
        alts: [
          no('Write v = (√2K)/m', 'Escribe v = (√2K)/m', 'The square root covers the entire fraction 2K/m, including m in the denominator.', 'La raíz cuadrada cubre toda la fracción 2K/m, incluida la m del denominador.'),
          no('Divide by 2 instead of taking a root', 'Divide entre 2 en vez de sacar raíz', 'Dividing by 2 undoes doubling, not squaring; use √ to undo v².', 'Dividir entre 2 deshace el doble, no el cuadrado; usa √ para deshacer v².'),
        ],
      },
    ],
    check: {
      math: '½(4)(3)² = 18',
      why: L('With K = 18 and m = 4, v = √(36/4) = √9 = 3. Check: ½(4)(3)² = 18.', 'Con K = 18 y m = 4, v = √(36/4) = √9 = 3. Comprobación: ½(4)(3)² = 18.'),
    },
    answer: L('v = √(2K/m)', 'v = √(2K/m)'),
  },
  {
    title: L('Solve T = 2π√(L/g) for L', 'Despeja L en T = 2π√(L/g)'),
    start: 'T = 2π√(L/g)',
    scene: {
      kind: 'flow',
      focus: 0,
      nodes: [
        { label: L('Isolate root', 'Aísla la raíz'), value: 'T/(2π) = √(L/g)', tone: 'accent' },
        { label: L('Square both sides', 'Eleva al cuadrado'), value: 'T²/(4π²) = L/g', tone: 'accent2' },
        { label: L('Multiply by g', 'Multiplica por g'), value: 'L = gT²/(4π²)', tone: 'good' },
      ],
    },
    steps: [
      {
        op: 'both',
        do: L('Divide both sides by 2π to isolate the root', 'Divide ambos lados entre 2π para aislar la raíz'),
        sym: '÷(2π)',
        focus: '2π',
        math: 'T/(2π) = √(L/g)',
        why: L('Isolate the square root cleanly before squaring both sides.', 'Aísla la raíz cuadrada con claridad antes de elevar ambos lados al cuadrado.'),
        alts: [
          no('Multiply by g first', 'Multiplica por g primero', 'g is trapped inside the square root, so multiplying by g does not clear it yet.', 'g está atrapada dentro de la raíz cuadrada, así que multiplicar por g aún no la quita.'),
          no('Subtract 2π from both sides', 'Resta 2π en ambos lados', '2π multiplies the root, so undo it by dividing by 2π.', '2π multiplica a la raíz, así que se deshace dividiendo entre 2π.'),
        ],
      },
      {
        op: 'both',
        do: L('Square both sides', 'Eleva ambos lados al cuadrado'),
        sym: '( )²',
        focus: '√(L/g)',
        math: 'T²/(4π²) = L/g',
        why: L('Squaring removes the root on the right and squares every factor on the left: (2π)² = 4π².', 'Elevar al cuadrado quita la raíz a la derecha y eleva cada factor a la izquierda: (2π)² = 4π².'),
        scene: {
          kind: 'flow',
          focus: 1,
          nodes: [
            { label: L('Isolate root', 'Aísla la raíz'), value: 'T/(2π) = √(L/g)', tone: 'accent' },
            { label: L('Square both sides', 'Eleva al cuadrado'), value: 'T²/(4π²) = L/g', tone: 'accent2' },
            { label: L('Multiply by g', 'Multiplica por g'), value: 'L = gT²/(4π²)', tone: 'good' },
          ],
        },
        alts: [
          no('Write T²/(2π²) = L/g', 'Escribe T²/(2π²) = L/g', 'Both 2 and π must be squared: (2π)² = 4π², not 2π².', 'Tanto 2 como π deben elevarse al cuadrado: (2π)² = 4π², no 2π².'),
          no('Square only the right side', 'Eleva al cuadrado solo el lado derecho', 'Whatever you do to the right side must also be done to the left side.', 'Lo que hagas en el lado derecho debes hacerlo también en el lado izquierdo.'),
        ],
      },
      {
        op: 'both',
        do: L('Multiply both sides by g', 'Multiplica ambos lados por g'),
        sym: '×g',
        focus: '/g',
        math: 'L = gT²/(4π²)',
        why: L('Multiplying by g cancels the denominator g and leaves L isolated.', 'Multiplicar por g cancela el denominador g y deja L despejada.'),
        scene: {
          kind: 'flow',
          focus: 2,
          nodes: [
            { label: L('Isolate root', 'Aísla la raíz'), value: 'T/(2π) = √(L/g)', tone: 'accent' },
            { label: L('Square both sides', 'Eleva al cuadrado'), value: 'T²/(4π²) = L/g', tone: 'accent2' },
            { label: L('Multiply by g', 'Multiplica por g'), value: 'L = gT²/(4π²)', tone: 'good' },
          ],
        },
        alts: [
          no('Divide both sides by g', 'Divide ambos lados entre g', 'L is divided by g, so undo division by multiplying by g.', 'L está dividida entre g, así que deshaz la división multiplicando por g.'),
          no('Write L = T²/(4π²g)', 'Escribe L = T²/(4π²g)', 'Multiplying by g places g in the numerator, not the denominator.', 'Multiplicar por g coloca g en el numerador, no en el denominador.'),
        ],
      },
    ],
    check: {
      math: '√(10/10) = 1',
      why: L('With g = 10 and L = 10, √(L/g) = √(10/10) = 1, giving T = 2π. Substituting back gives L = 10(4π²)/(4π²) = 10.', 'Con g = 10 y L = 10, √(L/g) = √(10/10) = 1, lo que da T = 2π. Al sustituir resulta L = 10(4π²)/(4π²) = 10.'),
    },
    answer: L('L = gT²/(4π²)', 'L = gT²/(4π²)'),
  },
  {
    title: L('Solve R = ab/(a + b) for a', 'Despeja a en R = ab/(a + b)'),
    start: 'R = ab/(a + b)',
    scene: {
      kind: 'flow',
      focus: 0,
      nodes: [
        { label: L('Clear denominator', 'Quita denominador'), value: 'R(a + b) = ab', tone: 'accent' },
        { label: L('Group a-terms', 'Agrupa términos en a'), value: 'Rb = ab − Ra', tone: 'accent2' },
        { label: L('Factor out a', 'Factoriza a'), value: 'Rb = a(b − R)', tone: 'accent' },
        { label: L('Divide', 'Divide'), value: 'a = Rb/(b − R)', tone: 'good' },
      ],
    },
    steps: [
      {
        op: 'both',
        do: L('Multiply both sides by (a + b)', 'Multiplica ambos lados por (a + b)'),
        sym: '×(a + b)',
        focus: '/(a + b)',
        math: 'R(a + b) = ab',
        why: L('Clearing the denominator gets a out of the bottom of the fraction.', 'Quitar el denominador saca a de la parte inferior de la fracción.'),
        alts: [
          no('Cancel a from ab and a + b', 'Cancela a entre ab y a + b', 'a is added to b in the denominator, not multiplied, so it cannot cancel.', 'a está sumada a b en el denominador, no multiplicada, así que no se cancela.'),
          no('Divide by b: a = R(a + b)/b', 'Divide entre b: a = R(a + b)/b', 'That still leaves a on both sides, so a is not isolated.', 'Eso deja a en ambos lados, así que a no está despejada.'),
        ],
      },
      {
        op: 'distribute',
        do: L('Distribute R across (a + b)', 'Distribuye R en (a + b)'),
        focus: 'R(a + b)',
        math: 'Ra + Rb = ab',
        why: L('Expanding frees the Ra term so you can move all a-terms to one side.', 'Desarrollar libera el término Ra para poder reunir todos los términos en a en un mismo lado.'),
        alts: [
          no('Write Ra + b = ab', 'Escribe Ra + b = ab', 'R multiplies both a and b inside the parentheses, giving Ra + Rb.', 'R multiplica tanto a a como a b dentro del paréntesis, dando Ra + Rb.'),
          no('Divide by a immediately', 'Divide entre a de inmediato', 'Dividing by a introduces b/a, making a harder to isolate.', 'Dividir entre a introduce b/a, lo que dificulta despejar a.'),
        ],
      },
      {
        op: 'both',
        do: L('Subtract Ra from both sides', 'Resta Ra en ambos lados'),
        sym: '−Ra',
        focus: 'Ra',
        math: 'Rb = ab − Ra',
        why: L('Now every term containing a sits on the right side, and Rb has no a.', 'Ahora todo término con a queda a la derecha, y Rb no contiene a.'),
        scene: {
          kind: 'flow',
          focus: 1,
          nodes: [
            { label: L('Clear denominator', 'Quita denominador'), value: 'R(a + b) = ab', tone: 'accent' },
            { label: L('Group a-terms', 'Agrupa términos en a'), value: 'Rb = ab − Ra', tone: 'accent2' },
            { label: L('Factor out a', 'Factoriza a'), value: 'Rb = a(b − R)', tone: 'accent' },
            { label: L('Divide', 'Divide'), value: 'a = Rb/(b − R)', tone: 'good' },
          ],
        },
        alts: [
          no('Subtract Rb from both sides', 'Resta Rb en ambos lados', 'That leaves Ra = ab − Rb, keeping a split across both sides.', 'Eso deja Ra = ab − Rb, manteniendo a repartida en ambos lados.'),
          no('Add Ra to both sides', 'Suma Ra en ambos lados', 'Adding Ra gives 2Ra + Rb = ab + Ra instead of cancelling Ra.', 'Sumar Ra da 2Ra + Rb = ab + Ra en lugar de cancelar Ra.'),
        ],
      },
      {
        op: 'factor',
        do: L('Factor out the common variable a', 'Saca factor común a'),
        focus: 'ab − Ra',
        math: 'Rb = a(b − R)',
        why: L('Factoring turns two appearances of a into a single factor of a.', 'Factorizar convierte dos apariciones de a en un único factor de a.'),
        scene: {
          kind: 'flow',
          focus: 2,
          nodes: [
            { label: L('Clear denominator', 'Quita denominador'), value: 'R(a + b) = ab', tone: 'accent' },
            { label: L('Group a-terms', 'Agrupa términos en a'), value: 'Rb = ab − Ra', tone: 'accent2' },
            { label: L('Factor out a', 'Factoriza a'), value: 'Rb = a(b − R)', tone: 'accent' },
            { label: L('Divide', 'Divide'), value: 'a = Rb/(b − R)', tone: 'good' },
          ],
        },
        alts: [
          no('Write a(b + R)', 'Escribe a(b + R)', 'The second term is −Ra, so factoring out a leaves b − R, not b + R.', 'El segundo término es −Ra, así que al factorizar a queda b − R, no b + R.'),
          no('Divide by b to isolate a', 'Divide entre b para despejar a', 'b only multiplies the first term ab, not Ra; factor out a first.', 'b solo multiplica al primer término ab, no a Ra; factoriza a primero.'),
        ],
      },
      {
        op: 'both',
        do: L('Divide both sides by (b − R)', 'Divide ambos lados entre (b − R)'),
        sym: '÷(b − R)',
        focus: '(b − R)',
        math: 'a = Rb/(b − R)',
        why: L('Dividing by (b − R) leaves a completely alone with no a on the other side.', 'Dividir entre (b − R) deja a completamente sola, sin ninguna a en el otro lado.'),
        scene: {
          kind: 'flow',
          focus: 3,
          nodes: [
            { label: L('Clear denominator', 'Quita denominador'), value: 'R(a + b) = ab', tone: 'accent' },
            { label: L('Group a-terms', 'Agrupa términos en a'), value: 'Rb = ab − Ra', tone: 'accent2' },
            { label: L('Factor out a', 'Factoriza a'), value: 'Rb = a(b − R)', tone: 'accent' },
            { label: L('Divide', 'Divide'), value: 'a = Rb/(b − R)', tone: 'good' },
          ],
        },
        alts: [
          no('Divide by (R − b) instead', 'Divide entre (R − b) en su lugar', 'The factor multiplying a is (b − R), not (R − b); flipping it flips the sign of a.', 'El factor que multiplica a a es (b − R), no (R − b); invertirlo cambia el signo de a.'),
          no('Subtract (b − R) from both sides', 'Resta (b − R) en ambos lados', '(b − R) multiplies a, so undo it by dividing, not subtracting.', '(b − R) multiplica a a, así que se deshace dividiendo, no restando.'),
        ],
      },
    ],
    check: {
      math: '(2)(3)/(3 − 2) = 6',
      why: L('Test a = 6 and b = 3: R = (6 · 3)/(6 + 3) = 18/9 = 2, and Rb/(b − R) = (2)(3)/(3 − 2) = 6.', 'Prueba a = 6 y b = 3: R = (6 · 3)/(6 + 3) = 18/9 = 2, y Rb/(b − R) = (2)(3)/(3 − 2) = 6.'),
    },
    answer: L('a = Rb/(b − R)', 'a = Rb/(b − R)'),
  },
]

const FIG134: Lesson['figure'] = {
  scene: {
    kind: 'flow',
    nodes: [
      { label: L('1 · Clear fractions', '1 · Quita fracciones'), value: L('Multiply by denominator', 'Multiplica por el denominador'), tone: 'accent' },
      { label: L('2 · Gather target', '2 · Reúne la variable'), value: L('All target terms on 1 side', 'Sus términos en 1 lado'), tone: 'accent2' },
      { label: L('3 · Factor or isolate', '3 · Factoriza o aísla'), value: L('1 copy of target', '1 sola copia'), tone: 'accent' },
      { label: L('4 · Undo last op', '4 · Deshaz última op.'), value: L('Divide, root, or square', 'Divide, raíz o cuadrado'), tone: 'good' },
    ],
  },
  caption: L('Every nonlinear SAT literal equation yields to the same sequence: clear denominators, group the target variable, reduce it to one copy, and undo the remaining operation.', 'Toda fórmula no lineal del SAT cede ante la misma secuencia: quita denominadores, agrupa la variable buscada, redúcela a una sola copia y deshaz la última operación.'),
}

const GAME134: Example = {
  title: L('Solve P = 3r ÷ (r + 5) for r', 'Despeja r en P = 3r ÷ (r + 5)'),
  start: 'P = 3r ÷ (r + 5)',
  scene: {
    kind: 'flow',
    focus: 0,
    nodes: [
      { label: L('Clear denominator', 'Quita denominador'), value: 'P(r + 5) = 3r', tone: 'accent' },
      { label: L('Distribute & group', 'Distribuye y agrupa'), value: '5P = 3r − Pr', tone: 'accent2' },
      { label: L('Factor out r', 'Factoriza r'), value: '5P = r · (3 − P)', tone: 'accent' },
      { label: L('Divide', 'Divide'), value: 'r = 5P/(3 − P)', tone: 'good' },
    ],
  },
  steps: [
    {
      op: 'both',
      do: L('Multiply both sides by (r + 5)', 'Multiplica ambos lados por (r + 5)'),
      sym: '×(r + 5)',
      focus: '(r + 5)',
      parts: ['P', '3r', '(r + 5)'],
      math: 'P(r + 5) = 3r',
      why: L('Clearing the denominator (r + 5) removes r from the bottom of the fraction.', 'Quitar el denominador (r + 5) saca a r de la parte inferior de la fracción.'),
      alts: [
        no('Divide both sides by P', 'Divide ambos lados entre P', 'That leaves r trapped in both numerator and denominator; clear (r + 5) first.', 'Eso deja a r atrapada en numerador y denominador; quita primero (r + 5).'),
        no('Divide both sides by 3', 'Divide ambos lados entre 3', 'Dividing by 3 still leaves r in the denominator; multiply by (r + 5) first.', 'Dividir entre 3 aún deja a r en el denominador; multiplica primero por (r + 5).'),
      ],
    },
    {
      op: 'distribute',
      do: L('Distribute P across (r + 5)', 'Distribuye P en (r + 5)'),
      focus: 'P(r + 5)',
      parts: ['P(r + 5)', '=', '3r'],
      math: 'Pr + 5P = 3r',
      why: L('Distributing separates the r-term Pr from the non-r term 5P.', 'Distribuir separa el término Pr con r del término 5P sin r.'),
      scene: {
        kind: 'flow',
        focus: 1,
        nodes: [
          { label: L('Clear denominator', 'Quita denominador'), value: 'P(r + 5) = 3r', tone: 'accent' },
          { label: L('Distribute & group', 'Distribuye y agrupa'), value: '5P = 3r − Pr', tone: 'accent2' },
          { label: L('Factor out r', 'Factoriza r'), value: '5P = r · (3 − P)', tone: 'accent' },
          { label: L('Divide', 'Divide'), value: 'r = 5P/(3 − P)', tone: 'good' },
        ],
      },
      alts: [
        no('Divide both sides by r', 'Divide ambos lados entre r', 'Dividing by r creates 5/r on the left; distribute P(r + 5) first.', 'Dividir entre r crea 5/r a la izquierda; distribuye primero P(r + 5).'),
        no('Subtract 3r before distributing', 'Resta 3r antes de distribuir', 'Distribute P(r + 5) first so every r-term is out in the open.', 'Distribuye P(r + 5) primero para que todos los términos con r queden libres.'),
      ],
    },
    {
      op: 'both',
      do: L('Subtract Pr from both sides', 'Resta Pr en ambos lados'),
      sym: '−Pr',
      focus: 'Pr',
      parts: ['Pr', '+ 5P', '3r'],
      math: '5P = 3r − Pr',
      why: L('Now both r-terms sit together on the right side, and 5P contains no r.', 'Ahora ambos términos con r quedan juntos a la derecha, y 5P no contiene r.'),
      alts: [
        no('Subtract 5P from both sides', 'Resta 5P en ambos lados', 'That leaves Pr = 3r − 5P, keeping r split across both sides; move Pr instead.', 'Eso deja Pr = 3r − 5P, manteniendo r repartida en ambos lados; mueve Pr en su lugar.'),
        no('Divide both sides by 3', 'Divide ambos lados entre 3', 'r still appears on both sides; subtract Pr first to gather all r-terms.', 'r aún aparece en ambos lados; resta Pr primero para reunir los términos en r.'),
      ],
    },
    {
      op: 'factor',
      do: L('Factor r out of 3r − Pr', 'Saca factor común r de 3r − Pr'),
      focus: '3r − Pr',
      parts: ['5P', '=', '3r − Pr'],
      math: '5P = r · (3 − P)',
      why: L('Factoring pulls r out into a single copy multiplying (3 − P).', 'Factorizar saca a r en una sola copia multiplicando a (3 − P).'),
      scene: {
        kind: 'flow',
        focus: 2,
        nodes: [
          { label: L('Clear denominator', 'Quita denominador'), value: 'P(r + 5) = 3r', tone: 'accent' },
          { label: L('Distribute & group', 'Distribuye y agrupa'), value: '5P = 3r − Pr', tone: 'accent2' },
          { label: L('Factor out r', 'Factoriza r'), value: '5P = r · (3 − P)', tone: 'accent' },
          { label: L('Divide', 'Divide'), value: 'r = 5P/(3 − P)', tone: 'good' },
        ],
      },
      alts: [
        no('Divide both sides by 5', 'Divide ambos lados entre 5', 'You are solving for r, not P; factor r out of 3r − Pr first.', 'Estás despejando r, no P; saca factor común r en 3r − Pr primero.'),
        no('Combine 3r − Pr as 2r', 'Combina 3r − Pr como 2r', 'The second coefficient is −P, not −1; factor out r to get r · (3 − P).', 'El segundo coeficiente es −P, no −1; factoriza r para obtener r · (3 − P).'),
      ],
    },
    {
      op: 'both',
      do: L('Divide both sides by (3 − P)', 'Divide ambos lados entre (3 − P)'),
      sym: '÷(3 − P)',
      focus: '(3 − P)',
      parts: ['5P', 'r', '(3 − P)'],
      math: 'r = 5P/(3 − P)',
      why: L('Dividing by (3 − P) isolates r completely.', 'Dividir entre (3 − P) deja r completamente despejada.'),
      scene: {
        kind: 'flow',
        focus: 3,
        nodes: [
          { label: L('Clear denominator', 'Quita denominador'), value: 'P(r + 5) = 3r', tone: 'accent' },
          { label: L('Distribute & group', 'Distribuye y agrupa'), value: '5P = 3r − Pr', tone: 'accent2' },
          { label: L('Factor out r', 'Factoriza r'), value: '5P = r · (3 − P)', tone: 'accent' },
          { label: L('Divide', 'Divide'), value: 'r = 5P/(3 − P)', tone: 'good' },
        ],
      },
      alts: [
        no('Divide both sides by 5P', 'Divide ambos lados entre 5P', 'That leaves 1 on the left instead of isolating r; divide by (3 − P).', 'Eso deja 1 a la izquierda en lugar de despejar r; divide entre (3 − P).'),
        no('Divide both sides by r', 'Divide ambos lados entre r', 'Dividing by r moves r back into a denominator; divide by (3 − P) instead.', 'Dividir entre r vuelve a meter r en un denominador; divide entre (3 − P).'),
      ],
    },
  ],
  check: {
    math: '5(2)/(3 − 2) = 10',
    why: L('When r = 10, P = 30/15 = 2, and 5(2)/(3 − 2) = 10/1 = 10.', 'Cuando r = 10, P = 30/15 = 2, y 5(2)/(3 − 2) = 10/1 = 10.'),
  },
  answer: L('r = 5P/(3 − P)', 'r = 5P/(3 − P)'),
}

/* ---------- Unit 13 definition ---------- */
export const U13: Unit = {
  id: 'u13',
  title: L('Polynomials & Equivalent Expressions', 'Polinomios y expresiones equivalentes'),
  summary: L(
    'Higher-degree polynomial operations, zeros and multiplicity, the Remainder and Factor Theorems, and isolating variables in nonlinear formulas.',
    'Operaciones con polinomios de grado superior, ceros y multiplicidad, teoremas del resto y del factor, y despeje en fórmulas no lineales.',
  ),
  lessons: [
    {
      id: '13.1',
      unitId: 'u13',
      skill: 'poly-equivalent-forms',
      minutes: 14,
      examples: EX131,
      figure: FIG131,
      title: L('Higher-Degree Polynomials & Equivalent Expressions', 'Polinomios de grado superior y expresiones equivalentes'),
      objective: L(
        'Add, subtract, and multiply higher-degree polynomials, and match coefficients in equivalent SAT expressions.',
        'Sumar, restar y multiplicar polinomios de grado superior e igualar coeficientes en expresiones equivalentes del SAT.',
      ),
      teach: [
        L(
          'A polynomial is a sum of powers of x arranged from highest exponent (its degree) down to the constant term. Adding or subtracting polynomials combines only like powers: x³ terms merge only with x³, x² only with x², x only with x, and plain numbers with plain numbers. Whenever you subtract a polynomial in parentheses, distribute −1 to every term inside first: (4x³ − 2x + 5) − (x³ + 3x − 2) becomes 4x³ − 2x + 5 − x³ − 3x + 2 = 3x³ − 5x + 7.',
          'Un polinomio es una suma de potencias de x ordenada desde el mayor exponente (su grado) hasta el término constante. Sumar o restar polinomios combina solo potencias iguales: los términos en x³ solo con x³, los x² con x², los x con x y las constantes entre sí. Al restar un polinomio entre paréntesis, distribuye primero −1 a cada término interior: (4x³ − 2x + 5) − (x³ + 3x − 2) pasa a 4x³ − 2x + 5 − x³ − 3x + 2 = 3x³ − 5x + 7.',
        ),
        L(
          'Multiplying a binomial by a trinomial distributes every term in the first factor across every term in the second. An area grid organizes all 6 partial products so nothing disappears: (x − 2)(x² + 3x + 4) builds x³ + 3x² + 4x − 2x² − 6x − 8, and combining like diagonals yields x³ + x² − 2x − 8.',
          'Multiplicar un binomio por un trinomio distribuye cada término del primer factor sobre cada término del segundo. Una cuadrícula de área ordena los 6 productos parciales sin perder ninguno: (x − 2)(x² + 3x + 4) genera x³ + 3x² + 4x − 2x² − 6x − 8, y combinar las diagonales semejantes da x³ + x² − 2x − 8.',
        ),
        L(
          'On harder SAT Module 2 questions, two polynomials are declared equal for all values of x, such as (2x + k)(x − 3) = 2x² + bx − 15. Expand the factored side, line up identical powers of x, and equate their coefficients: −3k = −15 gives k = 5, then b = 5 − 6 = −1. When a question asks for just one coefficient, multiply only the pairs that build that degree.',
          'En preguntas difíciles del Módulo 2 del SAT, dos polinomios son iguales para todo valor de x, como (2x + k)(x − 3) = 2x² + bx − 15. Desarrolla el lado factorizado, alinea potencias iguales de x e iguala coeficientes: −3k = −15 da k = 5, y luego b = 5 − 6 = −1. Si solo piden un coeficiente, multiplica solo los pares que forman ese grado.',
        ),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'arcs',
            title: L('Subtracting distributes −1 to every term inside', 'Restar distribuye −1 a cada término interior'),
            factor: '−1',
            terms: ['x³', '− 3x'],
            products: ['−1 · x³', '−1 · (−3x)'],
            result: '−x³ + 3x',
            caption: L('Distribute −1 across subtracted parentheses before combining: −(x³ − 3x) becomes −x³ + 3x.', 'Distribuye −1 en los paréntesis restados antes de combinar: −(x³ − 3x) pasa a −x³ + 3x.'),
          },
        },
        {
          after: 1,
          graphic: {
            kind: 'scene',
            title: L('2 by 3 area grid for (x − 2)(x² + 3x + 4)', 'Cuadrícula de 2 por 3 para (x − 2)(x² + 3x + 4)'),
            frames: [
              {
                scene: AREA131([[1, 0], [1, 1], [1, 2]]),
                caption: L('Multiply the top row by x: x³, 3x², and 4x.', 'Multiplica la fila superior por x: x³, 3x² y 4x.'),
              },
              {
                scene: AREA131(undefined, [[0, 1], [1, 0]]),
                caption: L('Fill the −2 row, then combine the x² diagonal: 3x² − 2x² = x².', 'Completa la fila de −2 y combina la diagonal en x²: 3x² − 2x² = x².'),
              },
              {
                scene: AREA131(undefined, [[0, 2], [1, 1]]),
                caption: L('Combine the x diagonal (4x − 6x = −2x) to finish: x³ + x² − 2x − 8.', 'Combina la diagonal en x (4x − 6x = −2x) para terminar: x³ + x² − 2x − 8.'),
              },
            ],
          },
        },
        {
          after: 2,
          graphic: {
            kind: 'compare',
            title: L('SAT speed: x² coefficient of (2x − 3)(x² + 4x − 1)', 'Velocidad SAT: coeficiente de x² en (2x − 3)(x² + 4x − 1)'),
            cols: [
              {
                heading: L('Full expansion', 'Desarrollo completo'),
                tone: 'accent',
                steps: [
                  { parts: ['2x³ + 8x² − 2x − 3x² − 12x + 3'] },
                  { parts: ['2x³ + 5x² − 14x + 3'], badge: { tone: 'info', text: L('6 products + combine', '6 productos y combinar') } },
                ],
                footer: L('Safe, yet slower on a timed test.', 'Seguro, pero más lento con tiempo límite.'),
              },
              {
                heading: L('Target-term shortcut', 'Atajo del término pedido'),
                tone: 'good',
                steps: [
                  { parts: ['2x · 4x = 8x²'], note: L('Degree 1 × degree 1', 'Grado 1 × grado 1') },
                  { parts: ['−3 · x² = −3x²'], note: L('Degree 0 × degree 2', 'Grado 0 × grado 2') },
                  { parts: ['8x² − 3x² = 5x²'], badge: { tone: 'good', text: L('Coefficient is 5', 'El coeficiente es 5') } },
                ],
                footer: L('Only 2 products needed for x².', 'Solo 2 productos necesarios para x².'),
              },
            ],
          },
        },
      ],
      keyPoints: [
        {
          label: L('Combine like powers only', 'Combina solo potencias iguales'),
          text: L('Merge coefficients only when variables and exponents match identically; exponents stay unchanged.', 'Une coeficientes solo si la variable y el exponente coinciden; los exponentes no cambian.'),
        },
        {
          label: L('Distribute the minus sign', 'Distribuye el signo menos'),
          text: L('Subtracting a polynomial flips the sign of every single term inside the second set of parentheses.', 'Restar un polinomio invierte el signo de cada término dentro del segundo paréntesis.'),
        },
        {
          label: L('Count partial products', 'Cuenta los productos parciales'),
          text: L('Multiplying an m-term polynomial by an n-term polynomial always creates m × n products before combining.', 'Multiplicar un polinomio de m términos por uno de n términos genera siempre m × n productos.'),
        },
        {
          label: L('Match degree by degree', 'Iguala grado a grado'),
          text: L('Polynomials equivalent for all x have identical coefficients on every power of x, letting you solve for hidden constants.', 'Dos polinomios equivalentes para todo x tienen iguales coeficientes en cada potencia de x.'),
        },
      ],
      watchOut: L(
        'Do not subtract only the first term inside parentheses. (5x² + 2x − 1) − (2x² − 4x + 3) is NOT 3x² − 2x + 2; distributing −1 gives 5x² + 2x − 1 − 2x² + 4x − 3 = 3x² + 6x − 4.',
        'No restes solo el primer término del paréntesis. (5x² + 2x − 1) − (2x² − 4x + 3) NO es 3x² − 2x + 2; distribuir −1 da 5x² + 2x − 1 − 2x² + 4x − 3 = 3x² + 6x − 4.',
      ),
      callout: L(
        'Equivalent polynomials match coefficient by coefficient on every power of x.',
        'Los polinomios equivalentes coinciden coeficiente a coeficiente en cada potencia de x.',
      ),
      interactive: {
        kind: 'steps',
        goal: L(
          'Expand the left side and match coefficients step by step to find a and b in (3x + a)(x − 4) = 3x² + bx − 20.',
          'Desarrolla el lado izquierdo e iguala coeficientes paso a paso para hallar a y b en (3x + a)(x − 4) = 3x² + bx − 20.',
        ),
        hint: L(
          'Start by expanding (3x + a)(x − 4), then match the constant term −4a with −20 before finding b.',
          'Empieza desarrollando (3x + a)(x − 4), luego iguala el término constante −4a con −20 antes de hallar b.',
        ),
        params: { example: GAME131 },
      },
      quiz: quiz('13.1', 'poly-equivalent-forms', [
        {
          q: ['Simplify (4x³ − 2x² + 5) − (x³ + 3x² − 4).', 'Simplifica (4x³ − 2x² + 5) − (x³ + 3x² − 4).'],
          choices: ['3x³ + x² + 1', '3x³ − 5x² + 9', '3x³ − 5x² + 1', '5x³ − 5x² + 9'],
          answer: 1,
          why: [
            'Distribute −1 across the second group: 4x³ − 2x² + 5 − x³ − 3x² + 4 = 3x³ − 5x² + 9.',
            'Distribuye −1 en el segundo grupo: 4x³ − 2x² + 5 − x³ − 3x² + 4 = 3x³ − 5x² + 9.',
          ],
        },
        {
          q: ['Expand (x − 3)(x² + 2x + 5).', 'Desarrolla (x − 3)(x² + 2x + 5).'],
          choices: ['x³ + 2x² − x − 15', 'x³ − x² + 11x − 15', 'x³ − x² − x − 15', 'x³ − 5x² − x − 15'],
          answer: 2,
          why: [
            'Multiply both terms across the trinomial: x³ + 2x² + 5x − 3x² − 6x − 15 = x³ − x² − x − 15.',
            'Multiplica ambos términos por el trinomio: x³ + 2x² + 5x − 3x² − 6x − 15 = x³ − x² − x − 15.',
          ],
        },
        {
          q: ['What is the coefficient of x² in the expanded form of (2x − 5)(x² + 3x − 1)?', '¿Cuál es el coeficiente de x² en la forma desarrollada de (2x − 5)(x² + 3x − 1)?'],
          choices: ['1', '11', '−1', '6'],
          answer: 0,
          why: [
            'Only 2x · 3x = 6x² and −5 · x² = −5x² produce x² terms, and 6 − 5 = 1.',
            'Solo 2x · 3x = 6x² y −5 · x² = −5x² producen términos en x², y 6 − 5 = 1.',
          ],
        },
        {
          q: ['If (4x + k)(x − 2) = 4x² + bx − 10 is true for all values of x, what is the value of b?', 'Si (4x + k)(x − 2) = 4x² + bx − 10 se cumple para todo valor de x, ¿cuánto vale b?'],
          choices: ['5', '13', '3', '−3'],
          answer: 3,
          why: [
            'Expanding gives 4x² + (k − 8)x − 2k. Matching constants gives −2k = −10, so k = 5, and b = 5 − 8 = −3.',
            'Desarrollar da 4x² + (k − 8)x − 2k. Igualar constantes da −2k = −10, así que k = 5, y b = 5 − 8 = −3.',
          ],
        },
        {
          q: ['Which value of c is possible if (ax + 2)(bx + 5) = 12x² + cx + 10 for all x and a + b = 7?', '¿Qué valor de c es posible si (ax + 2)(bx + 5) = 12x² + cx + 10 para todo x y a + b = 7?'],
          choices: ['19', '21', '23', '34'],
          answer: 2,
          why: [
            'Matching x² gives ab = 12 with a + b = 7, so a and b are 3 and 4. Then c = 5a + 2b is 5(3) + 2(4) = 23 or 5(4) + 2(3) = 26.',
            'Igualar x² da ab = 12 con a + b = 7, así que a y b son 3 y 4. Luego c = 5a + 2b vale 5(3) + 2(4) = 23 o 5(4) + 2(3) = 26.',
          ],
        },
      ]),
    },
    {
      id: '13.2',
      unitId: 'u13',
      skill: 'poly-zeros-graphs',
      minutes: 14,
      examples: EX132,
      figure: FIG132,
      title: L('Polynomial Zeros, Multiplicity & End Behavior', 'Ceros de polinomios, multiplicidad y comportamiento en los extremos'),
      objective: L(
        'Read zeros, multiplicities, x-intercept behavior, and end behavior from factored polynomials and graphs.',
        'Leer ceros, multiplicidades, cortes con el eje x y comportamiento en los extremos en polinomios factorizados y gráficas.',
      ),
      teach: [
        L(
          'When a polynomial is written in factored form, such as f(x) = a(x − r₁)(x − r₂)(x − r₃), its real zeros sit in plain sight: setting each factor to 0 gives the x-intercepts r₁, r₂, and r₃. Watch the sign flip closely: the factor (x + 4) produces the zero x = −4, while (x − 3) produces x = 3. A standalone x factor always creates a zero at x = 0.',
          'Cuando un polinomio está en forma factorizada, como f(x) = a(x − r₁)(x − r₂)(x − r₃), sus ceros reales saltan a la vista: igualar cada factor a 0 da los cortes r₁, r₂ y r₃. Vigila el cambio de signo: el factor (x + 4) produce el cero x = −4, mientras que (x − 3) produce x = 3. Un factor x solo siempre crea un cero en x = 0.',
        ),
        L(
          'The exponent on each factor is its multiplicity, and it controls how the curve meets the x-axis. An odd multiplicity (1, 3, or 5) flips sign across the zero, so the graph crosses cleanly through the axis. An even multiplicity (2 or 4) keeps the same sign on both sides, so the curve touches the axis and bounces back—just like y = (x − 2)² at (2, 0).',
          'El exponente de cada factor es su multiplicidad y controla cómo la curva toca el eje x. Una multiplicidad impar (1, 3 o 5) cambia de signo al pasar por el cero, así que la gráfica cruza el eje. Una multiplicidad par (2 o 4) mantiene el mismo signo a ambos lados, así que la curva toca el eje y rebota, como y = (x − 2)² en (2, 0).',
        ),
        L(
          'Adding all factor exponents gives the degree n, which with the sign of leading coefficient a sets end behavior: even degree sends both ends the same way (up if a > 0, down if a < 0), while odd degree sends the ends opposite ways. On SAT Module 2, watch for factors like (x² + 4): since x² + 4 ≥ 4, it adds 2 to the degree while contributing 0 real x-intercepts.',
          'Sumar todos los exponentes da el grado n, que junto al signo del coeficiente principal a fija los extremos: grado par envía ambos extremos igual (arriba si a > 0, abajo si a < 0), mientras que grado impar los envía en sentidos opuestos. En el Módulo 2 del SAT, vigila factores como (x² + 4): como x² + 4 ≥ 4, suma 2 al grado pero aporta 0 cortes reales.',
        ),
      ],
      visuals: [
        {
          after: 1,
          graphic: {
            kind: 'scene',
            title: L('Odd vs. even multiplicity at x = 2', 'Multiplicidad impar frente a par en x = 2'),
            frames: [
              {
                scene: plane([-4, 5], [-5, 6], {
                  fns: [{ f: { type: 'factored', a: 1, p: -1, q: 2 }, label: 'y = (x + 1)(x − 2)', tone: 'accent' }],
                  points: [{ x: -1, y: 0, label: '−1', tone: 'accent' }, { x: 2, y: 0, label: '2', tone: 'accent' }],
                }),
                caption: L('Multiplicity 1 (odd): the curve crosses straight through x = −1 and x = 2.', 'Multiplicidad 1 (impar): la curva cruza directamente por x = −1 y x = 2.'),
              },
              {
                scene: plane([-4, 5], [-5, 6], {
                  fns: [{ f: { type: 'vertex', a: 1, h: 2, k: 0 }, label: 'y = (x − 2)²', tone: 'accent2' }],
                  points: [{ x: 2, y: 0, label: '(2, 0)', tone: 'accent2' }],
                }),
                caption: L('Multiplicity 2 (even): the curve touches (2, 0) and bounces back without crossing.', 'Multiplicidad 2 (par): la curva toca (2, 0) y rebota sin cruzar.'),
              },
            ],
          },
        },
        {
          after: 2,
          graphic: {
            kind: 'compare',
            title: L('Even vs. odd degree and multiplicity', 'Grado y multiplicidad par frente a impar'),
            cols: [
              {
                heading: L('Even (n = 2, 4, …)', 'Par (n = 2, 4, …)'),
                tone: 'accent',
                steps: [
                  { parts: ['a > 0'], note: L('Both ends rise (↑, ↑)', 'Ambos extremos suben (↑, ↑)') },
                  { parts: ['a < 0'], note: L('Both ends fall (↓, ↓)', 'Ambos extremos bajan (↓, ↓)') },
                  { parts: ['(x − r)²'], badge: { tone: 'info', text: L('Bounces at x = r', 'Rebota en x = r') } },
                ],
                footer: L('Ends match; even factor bounces.', 'Extremos iguales; factor par rebota.'),
              },
              {
                heading: L('Odd (n = 1, 3, …)', 'Impar (n = 1, 3, …)'),
                tone: 'accent2',
                steps: [
                  { parts: ['a > 0'], note: L('Down left, up right (↓, ↑)', 'Baja izq., sube der. (↓, ↑)') },
                  { parts: ['a < 0'], note: L('Up left, down right (↑, ↓)', 'Sube izq., baja der. (↑, ↓)') },
                  { parts: ['(x − r)³'], badge: { tone: 'good', text: L('Crosses at x = r', 'Cruza en x = r') } },
                ],
                footer: L('Ends oppose; odd factor crosses.', 'Extremos opuestos; factor impar cruza.'),
              },
            ],
          },
        },
      ],
      keyPoints: [
        {
          label: L('Zero-factor sign flip', 'Cambio de signo cero-factor'),
          text: L('Each factor (x − r) gives a zero at x = r, while (x + r) gives x = −r; a lone x gives x = 0.', 'Cada factor (x − r) da un cero en x = r, mientras que (x + r) da x = −r; una x sola da x = 0.'),
        },
        {
          label: L('Cross vs. bounce', 'Cruza frente a rebota'),
          text: L('Odd multiplicity crosses the x-axis; even multiplicity touches the axis and turns back.', 'La multiplicidad impar cruza el eje x; la par toca el eje y regresa.'),
        },
        {
          label: L('Total degree & ends', 'Grado total y extremos'),
          text: L('Sum every factor’s exponent for degree n; even n sends both ends the same way, odd n sends them opposite ways.', 'Suma todos los exponentes para el grado n; par envía ambos extremos igual, impar en sentidos opuestos.'),
        },
        {
          label: L('No-real-zero factors', 'Factores sin ceros reales'),
          text: L('Factors like (x² + 9) raise the degree by 2 yet contribute 0 real x-intercepts.', 'Factores como (x² + 9) suben el grado en 2 pero aportan 0 cortes reales con el eje x.'),
        },
      ],
      watchOut: L(
        'Do not confuse total degree with distinct real x-intercepts. In f(x) = (x − 1)²(x + 3)(x² + 4), the degree is 2 + 1 + 2 = 5, yet there are only 2 distinct real zeros (x = 1 and x = −3) because x² + 4 = 0 has no real solution.',
        'No confundas el grado total con los cortes reales distintos. En f(x) = (x − 1)²(x + 3)(x² + 4), el grado es 2 + 1 + 2 = 5, pero solo hay 2 ceros reales distintos (x = 1 y x = −3) porque x² + 4 = 0 no tiene solución real.',
      ),
      callout: L(
        'Odd multiplicity crosses the x-axis; even multiplicity bounces; factors like x² + 1 add zero real intercepts.',
        'Multiplicidad impar cruza el eje x; multiplicidad par rebota; factores como x² + 1 añaden cero cortes reales.',
      ),
      interactive: {
        kind: 'graph',
        goal: L(
          'Adjust the zeros p and q so the factored polynomial passes through (−3, 0), (2, 0), and (0, −6).',
          'Ajusta los ceros p y q para que el polinomio factorizado pase por (−3, 0), (2, 0) y (0, −6).',
        ),
        hint: L(
          'In y = (x − p)(x − q), the x-intercepts are p and q directly. Set p = −3 and q = 2, then check (0 + 3)(0 − 2) = −6.',
          'En y = (x − p)(x − q), los cortes con el eje x son directamente p y q. Pon p = −3 y q = 2, y comprueba (0 + 3)(0 − 2) = −6.',
        ),
        params: {
          mode: 'curve',
          target: { type: 'factored', a: 1, p: -3, q: 2 },
          start: { type: 'factored', a: 1, p: -1, q: 4 },
          sliders: ['p', 'q'],
          points: [[-3, 0], [2, 0], [0, -6]],
        },
      },
      quiz: quiz('13.2', 'poly-zeros-graphs', [
        {
          q: ['What are the real zeros of f(x) = (x − 5)(x + 2)²?', '¿Cuáles son los ceros reales de f(x) = (x − 5)(x + 2)²?'],
          choices: [
            ['x = 5 and x = −2', 'x = 5 y x = −2'],
            ['x = −5 and x = 2', 'x = −5 y x = 2'],
            ['x = 5 and x = 4', 'x = 5 y x = 4'],
            ['x = −5 and x = −4', 'x = −5 y x = −4'],
          ],
          answer: 0,
          why: [
            'Set each factor to 0: x − 5 = 0 gives x = 5, and x + 2 = 0 gives x = −2.',
            'Iguala cada factor a 0: x − 5 = 0 da x = 5, y x + 2 = 0 da x = −2.',
          ],
        },
        {
          q: ['How does the graph of g(x) = 2(x + 3)²(x − 1) behave at x = −3?', '¿Cómo se comporta la gráfica de g(x) = 2(x + 3)²(x − 1) en x = −3?'],
          choices: [
            ['Crosses straight through the x-axis', 'Cruza directamente el eje x'],
            ['Stays strictly above the x-axis everywhere', 'Queda siempre por encima del eje x'],
            ['Touches the x-axis and bounces back', 'Toca el eje x y rebota'],
            ['Has a vertical break at the x-axis', 'Tiene un corte vertical en el eje x'],
          ],
          answer: 2,
          why: [
            'The factor (x + 3)² has even multiplicity 2, so the graph touches (−3, 0) and bounces without crossing.',
            'El factor (x + 3)² tiene multiplicidad par 2, así que la gráfica toca (−3, 0) y rebota sin cruzar.',
          ],
        },
        {
          q: ['How many distinct real zeros does p(x) = x³(x − 4)²(x² + 5) have?', '¿Cuántos ceros reales distintos tiene p(x) = x³(x − 4)²(x² + 5)?'],
          choices: ['7', '2', '3', '5'],
          answer: 1,
          why: [
            'x³ = 0 gives x = 0 and (x − 4)² = 0 gives x = 4, while x² + 5 = 0 has no real solution, leaving 2 distinct real zeros.',
            'x³ = 0 da x = 0 y (x − 4)² = 0 da x = 4, mientras que x² + 5 = 0 no tiene solución real, dejando 2 ceros reales distintos.',
          ],
        },
        {
          q: ['A polynomial f(x) = a(x + 1)(x − 2)(x − 3) has y-intercept (0, 18). What is the value of a?', 'Un polinomio f(x) = a(x + 1)(x − 2)(x − 3) corta el eje y en (0, 18). ¿Cuánto vale a?'],
          choices: ['−3', '6', '12', '3'],
          answer: 3,
          why: [
            'Plug in x = 0: f(0) = a(1)(−2)(−3) = 6a = 18, so a = 18 ÷ 6 = 3.',
            'Sustituye x = 0: f(0) = a(1)(−2)(−3) = 6a = 18, así que a = 18 ÷ 6 = 3.',
          ],
        },
        {
          q: ['A polynomial has degree 5 and a negative leading coefficient. Which describes its end behavior?', 'Un polinomio tiene grado 5 y coeficiente principal negativo. ¿Qué describe su comportamiento en los extremos?'],
          choices: [
            ['Rises on both the left and the right', 'Sube tanto a la izquierda como a la derecha'],
            ['Rises on the left and falls on the right', 'Sube a la izquierda y baja a la derecha'],
            ['Falls on the left and rises on the right', 'Baja a la izquierda y sube a la derecha'],
            ['Falls on both the left and the right', 'Baja tanto a la izquierda como a la derecha'],
          ],
          answer: 1,
          why: [
            'Odd degree 5 sends the ends in opposite directions; a negative leading coefficient makes large negative x positive (left rises) and large positive x negative (right falls).',
            'El grado impar 5 envía los extremos en sentidos opuestos; el coeficiente principal negativo hace que la izquierda suba y la derecha baje.',
          ],
        },
      ]),
    },
    {
      id: '13.3',
      unitId: 'u13',
      skill: 'remainder-factor-theorem',
      minutes: 15,
      examples: EX133,
      figure: FIG133,
      title: L('Polynomial Division, Remainder & Factor Theorems', 'División polinómica y teoremas del resto y del factor'),
      objective: L(
        'Divide polynomials into quotient-plus-remainder form and apply the Remainder and Factor Theorems to solve SAT parameter problems.',
        'Dividir polinomios en forma de cociente más resto y aplicar los teoremas del resto y del factor en problemas del SAT.',
      ),
      teach: [
        L(
          'Dividing a polynomial p(x) by a linear divisor (x − c) works just like whole-number long division: you get a quotient q(x) and a constant remainder r, linked by the identity p(x) = (x − c)·q(x) + r, or equivalently p(x)/(x − c) = q(x) + r/(x − c). Whenever the remainder r equals 0, the divisor (x − c) divides p(x) evenly.',
          'Dividir un polinomio p(x) entre un divisor lineal (x − c) funciona igual que la división de enteros: obtienes un cociente q(x) y un resto constante r, ligados por p(x) = (x − c)·q(x) + r, o bien p(x)/(x − c) = q(x) + r/(x − c). Cuando el resto r vale 0, el divisor (x − c) divide a p(x) exactamente.',
        ),
        L(
          'Now substitute x = c into p(x) = (x − c)·q(x) + r. Because c − c = 0, the entire (x − c)·q(x) piece vanishes instantly, leaving p(c) = r. That is the Remainder Theorem: dividing p(x) by (x − c) always leaves remainder p(c). Its immediate partner, the Factor Theorem, says (x − c) is a factor of p(x) if and only if p(c) = 0.',
          'Ahora sustituye x = c en p(x) = (x − c)·q(x) + r. Como c − c = 0, todo el término (x − c)·q(x) desaparece al instante, dejando p(c) = r. Ese es el teorema del resto: dividir p(x) entre (x − c) siempre deja resto p(c). Su socio directo, el teorema del factor, afirma que (x − c) es factor de p(x) si y solo si p(c) = 0.',
        ),
        L(
          'On SAT Module 2, these two theorems turn long division into a 10-second substitution whenever a question asks for a remainder or a hidden constant k. Always set the divisor equal to 0 first so the sign never tricks you: for (x + 3) evaluate p(−3), and for (2x − 1) evaluate p(1/2). Only perform division when the full quotient q(x) is explicitly requested.',
          'En el Módulo 2 del SAT, estos dos teoremas convierten la división larga en una sustitución de 10 segundos cuando piden un resto o una constante oculta k. Iguala siempre el divisor a 0 primero para no fallar el signo: para (x + 3) evalúa p(−3), y para (2x − 1) evalúa p(1/2). Solo divide por completo si te piden explícitamente el cociente q(x).',
        ),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'ladder',
            title: L('Why p(2) equals the remainder of (x³ − 2x² + 5) ÷ (x − 2)', 'Por qué p(2) es el resto de (x³ − 2x² + 5) ÷ (x − 2)'),
            steps: [
              { parts: ['p(x)', '(x − 2)·q(x) + r'], rel: '=', op: 'x = 2', note: L('Substitute x = 2', 'Sustituye x = 2') },
              { parts: ['p(2)', '(2 − 2)·q(2) + r'], rel: '=', note: L('(2 − 2) zeros out q(2)', '(2 − 2) anula q(2)') },
              { parts: ['2³ − 2(2)² + 5', '0 + r'], rel: '=', note: L('Evaluate 8 − 8 + 5', 'Calcula 8 − 8 + 5') },
              { parts: ['5', 'r'], rel: '=', badge: { tone: 'good', text: L('Remainder is 5', 'El resto es 5') } },
            ],
            check: L('8 − 8 + 5 = 5, so dividing by (x − 2) leaves remainder 5 without dividing.', '8 − 8 + 5 = 5, así que dividir entre (x − 2) deja resto 5 sin hacer la división.'),
          },
        },
        {
          after: 1,
          graphic: {
            kind: 'compare',
            title: L('Finding the remainder of (x³ + 2x − 7) ÷ (x + 1)', 'Hallar el resto de (x³ + 2x − 7) ÷ (x + 1)'),
            cols: [
              {
                heading: L('Long division', 'División larga'),
                tone: 'accent2',
                steps: [
                  { parts: ['x³ ÷ x = x²'], note: L('Subtract x³ + x²', 'Resta x³ + x²') },
                  { parts: ['−x² + 2x − 7'], note: L('Subtract −x² − x', 'Resta −x² − x') },
                  { parts: ['3x − 7 → r = −10'], badge: { tone: 'info', text: L('3 rounds needed', '3 rondas necesarias') } },
                ],
                footer: L('Also builds quotient x² − x + 3.', 'También halla el cociente x² − x + 3.'),
              },
              {
                heading: L('Remainder Theorem', 'Teorema del resto'),
                tone: 'good',
                steps: [
                  { parts: ['x + 1 = 0 → x = −1'], note: L('Flip divisor sign', 'Cambia el signo') },
                  { parts: ['(−1)³ + 2(−1) − 7'] },
                  { parts: ['−1 − 2 − 7 = −10'], badge: { tone: 'good', text: L('Remainder −10 in 1 line', 'Resto −10 en 1 línea') } },
                ],
                footer: L('Fastest SAT move for r or k.', 'El atajo más rápido del SAT para r o k.'),
              },
            ],
          },
        },
      ],
      keyPoints: [
        {
          label: L('Remainder Theorem', 'Teorema del resto'),
          text: L('The remainder when p(x) is divided by (x − c) is always the single number p(c).', 'El resto al dividir p(x) entre (x − c) es siempre el número p(c).'),
        },
        {
          label: L('Factor Theorem', 'Teorema del factor'),
          text: L('(x − c) is a factor of p(x) if and only if p(c) = 0, turning factor questions into quick equations.', '(x − c) es factor de p(x) si y solo si p(c) = 0, convirtiendo problemas de factores en ecuaciones rápidas.'),
        },
        {
          label: L('Set divisor to 0 first', 'Iguala el divisor a 0 primero'),
          text: L('Never guess the sign: x + 4 = 0 gives x = −4, and 2x − 3 = 0 gives x = 3/2.', 'Nunca adivines el signo: x + 4 = 0 da x = −4, y 2x − 3 = 0 da x = 3/2.'),
        },
        {
          label: L('Division identity check', 'Comprobación de la división'),
          text: L('Any rewrite p(x)/(x − c) = q(x) + r/(x − c) must satisfy (x − c)·q(x) + r = p(x).', 'Toda reescritura p(x)/(x − c) = q(x) + r/(x − c) debe cumplir (x − c)·q(x) + r = p(x).'),
        },
      ],
      watchOut: L(
        'Do not plug in +c when dividing by (x + c). For (x² + 3x + 1) ÷ (x + 2), using x = 2 gives 4 + 6 + 1 = 11 (wrong); setting x + 2 = 0 gives x = −2, and (−2)² + 3(−2) + 1 = 4 − 6 + 1 = −1.',
        'No sustituyas +c al dividir entre (x + c). En (x² + 3x + 1) ÷ (x + 2), usar x = 2 da 4 + 6 + 1 = 11 (incorrecto); igualar x + 2 = 0 da x = −2, y (−2)² + 3(−2) + 1 = 4 − 6 + 1 = −1.',
      ),
      callout: L(
        'Set the divisor to zero, plug that x into p(x), and you hold the exact remainder.',
        'Iguala el divisor a cero, sustituye esa x en p(x) y tendrás el resto exacto.',
      ),
      interactive: {
        kind: 'steps',
        goal: L(
          'Use the Factor Theorem equation p(2) = 0 to solve for k so that (x − 2) divides x³ − 3x² + kx + 10.',
          'Usa la ecuación del teorema del factor p(2) = 0 para hallar k de modo que (x − 2) divida a x³ − 3x² + kx + 10.',
        ),
        hint: L(
          'Evaluate the powers 2³ − 3(2)² first, then combine all three constants before isolating 2k.',
          'Calcula primero las potencias 2³ − 3(2)², luego combina las tres constantes antes de despejar 2k.',
        ),
        params: { example: GAME133 },
      },
      quiz: quiz('13.3', 'remainder-factor-theorem', [
        {
          q: ['What is the remainder when p(x) = x³ − 2x + 5 is divided by (x − 2)?', '¿Cuál es el resto al dividir p(x) = x³ − 2x + 5 entre (x − 2)?'],
          choices: ['1', '5', '9', '17'],
          answer: 2,
          why: [
            'By the Remainder Theorem, evaluate p(2) = 2³ − 2(2) + 5 = 8 − 4 + 5 = 9.',
            'Por el teorema del resto, evalúa p(2) = 2³ − 2(2) + 5 = 8 − 4 + 5 = 9.',
          ],
        },
        {
          q: ['What is the remainder when p(x) = 3x² + 4x − 2 is divided by (x + 2)?', '¿Cuál es el resto al dividir p(x) = 3x² + 4x − 2 entre (x + 2)?'],
          choices: ['2', '18', '−22', '−10'],
          answer: 0,
          why: [
            'Set x + 2 = 0 to get x = −2. Then p(−2) = 3(−2)² + 4(−2) − 2 = 12 − 8 − 2 = 2.',
            'Iguala x + 2 = 0 para obtener x = −2. Luego p(−2) = 3(−2)² + 4(−2) − 2 = 12 − 8 − 2 = 2.',
          ],
        },
        {
          q: ['For a polynomial p(x), p(−4) = 0. Which statement must be true?', 'Para un polinomio p(x), p(−4) = 0. ¿Qué afirmación debe ser cierta?'],
          choices: [
            ['(x − 4) is a factor of p(x)', '(x − 4) es un factor de p(x)'],
            ['The y-intercept of p(x) is −4', 'El corte con el eje y de p(x) es −4'],
            ['Dividing p(x) by x leaves remainder −4', 'Dividir p(x) entre x deja resto −4'],
            ['(x + 4) is a factor of p(x)', '(x + 4) es un factor de p(x)'],
          ],
          answer: 3,
          why: [
            'By the Factor Theorem, p(c) = 0 means (x − c) is a factor; here c = −4, so x − (−4) = (x + 4) is a factor.',
            'Por el teorema del factor, p(c) = 0 implica que (x − c) es factor; aquí c = −4, así que x − (−4) = (x + 4) es factor.',
          ],
        },
        {
          q: ['If (x − 1) is a factor of p(x) = 2x³ − 5x² + kx + 7, what is the value of k?', 'Si (x − 1) es factor de p(x) = 2x³ − 5x² + kx + 7, ¿cuánto vale k?'],
          choices: ['4', '−4', '−14', '10'],
          answer: 1,
          why: [
            'By the Factor Theorem, p(1) = 0: 2(1) − 5(1) + k + 7 = 0 gives k + 4 = 0, so k = −4.',
            'Por el teorema del factor, p(1) = 0: 2(1) − 5(1) + k + 7 = 0 da k + 4 = 0, así que k = −4.',
          ],
        },
        {
          q: ['Which expression is equivalent to (x² + 5x + 1)/(x + 2) for x ≠ −2?', '¿Qué expresión es equivalente a (x² + 5x + 1)/(x + 2) para x ≠ −2?'],
          choices: ['x + 3 + 5/(x + 2)', 'x + 3 + 1/(x + 2)', 'x + 3 − 5/(x + 2)', 'x + 7 − 13/(x + 2)'],
          answer: 2,
          why: [
            '(x + 2)(x + 3) = x² + 5x + 6, and subtracting 5 gives x² + 5x + 1; also p(−2) = 4 − 10 + 1 = −5 confirms the remainder is −5.',
            '(x + 2)(x + 3) = x² + 5x + 6, y restar 5 da x² + 5x + 1; además p(−2) = 4 − 10 + 1 = −5 confirma que el resto es −5.',
          ],
        },
      ]),
    },
    {
      id: '13.4',
      unitId: 'u13',
      skill: 'isolating-nonlinear-formulas',
      minutes: 15,
      examples: EX134,
      figure: FIG134,
      title: L('Isolating Variables in Nonlinear Formulas', 'Despeje de variables en fórmulas no lineales'),
      objective: L(
        'Rearrange physics, geometry, and finance formulas containing powers, roots, fractions, or repeated variables.',
        'Despejar variables en fórmulas de física, geometría y finanzas con potencias, raíces, fracciones o variables repetidas.',
      ),
      teach: [
        L(
          'Digital SAT Module 2 regularly gives a physics, finance, or geometry formula and asks you to express one variable in terms of the others—for example, solving kinetic energy K = ½mv² for v. Treat every other letter as an ordinary number and peel operations off from the outside in: clear fractions (2K = mv²), divide by multipliers (2K/m = v²), and take the root last (v = √(2K/m) for v > 0).',
          'El Módulo 2 del SAT suele dar una fórmula de física, finanzas o geometría y pedir despejar una variable en términos de las demás, como despejar v en la energía cinética K = ½mv². Trata cada otra letra como un número común y deshaz las operaciones de fuera hacia dentro: quita fracciones (2K = mv²), divide por factores (2K/m = v²) y saca la raíz al final (v = √(2K/m) si v > 0).',
        ),
        L(
          'When the target sits inside a square root or a denominator, isolate the root or clear the denominator first. In the pendulum formula T = 2π√(L/g), divide by 2π before squaring (T/(2π) = √(L/g)), square both sides carefully (T²/(4π²) = L/g), and multiply by g to get L = gT²/(4π²). Notice that squaring 2π yields 4π², not 2π².',
          'Cuando la variable buscada está dentro de una raíz cuadrada o un denominador, aísla primero la raíz o elimina el denominador. En la fórmula del péndulo T = 2π√(L/g), divide entre 2π antes de elevar (T/(2π) = √(L/g)), eleva ambos lados con cuidado (T²/(4π²) = L/g) y multiplica por g para obtener L = gT²/(4π²). Fíjate que elevar 2π al cuadrado da 4π², no 2π².',
        ),
        L(
          'The trickiest SAT rearrangements put the target variable in two places, like R = ab/(a + b) solved for a. You can never leave a on both sides. Clear the denominator (R(a + b) = ab), collect every a-term on one side (Rb = ab − Ra), factor out a once (Rb = a(b − R)), and divide by (b − R) to finish: a = Rb/(b − R).',
          'Los despejes más exigentes del SAT colocan la variable buscada en dos lugares, como despejar a en R = ab/(a + b). Nunca puedes dejar a en ambos lados. Quita el denominador (R(a + b) = ab), reúne todos los términos con a en un lado (Rb = ab − Ra), saca factor común a una sola vez (Rb = a(b − R)) y divide entre (b − R) para terminar: a = Rb/(b − R).',
        ),
      ],
      visuals: [
        {
          after: 1,
          graphic: {
            kind: 'ladder',
            title: L('Unwrapping a square root: solve T = 2π√(L/g) for L', 'Desenvolver una raíz cuadrada: despeja L en T = 2π√(L/g)'),
            steps: [
              { parts: ['T', '2π√(L/g)'], rel: '=', op: '÷(2π)', note: L('Isolate the root first', 'Aísla primero la raíz') },
              { parts: ['T/(2π)', '√(L/g)'], rel: '=', op: '( )²', note: L('Square both sides', 'Eleva ambos lados al cuadrado') },
              { parts: ['T²/(4π²)', 'L/g'], rel: '=', op: '×g', note: L('Multiply by g', 'Multiplica por g') },
              { parts: ['gT²/(4π²)', 'L'], rel: '=', badge: { tone: 'good', text: L('L isolated', 'L despejada') } },
            ],
            check: L('Check: (2π)² = 4π², so with g = 10 and L = 10, T = 2π gives L = 10(4π²)/(4π²) = 10.', 'Comprobación: (2π)² = 4π², así que con g = 10 y L = 10, T = 2π da L = 10(4π²)/(4π²) = 10.'),
          },
        },
        {
          after: 2,
          graphic: {
            kind: 'compare',
            title: L('One occurrence vs. repeated target variable', 'Una aparición frente a variable repetida'),
            cols: [
              {
                heading: L('Appears once: K = ½mv²', 'Aparece una vez: K = ½mv²'),
                tone: 'accent',
                steps: [
                  { parts: ['2K', 'mv²'], rel: '=', op: '÷m' },
                  { parts: ['2K/m', 'v²'], rel: '=', op: '√' },
                  { parts: ['√(2K/m)', 'v'], rel: '=', badge: { tone: 'good', text: L('Unwrap outside-in', 'De fuera a dentro') } },
                ],
                footer: L('Peel outer operations one by one.', 'Quita operaciones externas una a una.'),
              },
              {
                heading: L('Appears twice: R = ab/(a + b)', 'Aparece dos veces: R = ab/(a + b)'),
                tone: 'accent2',
                steps: [
                  { parts: ['Ra + Rb', 'ab'], rel: '=', op: '−Ra' },
                  { parts: ['Rb', 'a(b − R)'], rel: '=', op: '÷(b − R)' },
                  { parts: ['Rb/(b − R)', 'a'], rel: '=', badge: { tone: 'info', text: L('Factor out target', 'Saca factor común') } },
                ],
                footer: L('Group target terms, then factor once.', 'Agrupa sus términos y factoriza una vez.'),
              },
            ],
          },
        },
      ],
      keyPoints: [
        {
          label: L('Unwrap outside-in', 'Desenvuelve de fuera a dentro'),
          text: L('Clear denominators and outside multipliers before taking a square root or squaring.', 'Elimina denominadores y factores externos antes de sacar raíz o elevar al cuadrado.'),
        },
        {
          label: L('Square every factor', 'Eleva cada factor al cuadrado'),
          text: L('When squaring a product or fraction, square every piece: (2π)² = 4π² and (y/3)² = y²/9.', 'Al elevar un producto o fracción al cuadrado, eleva cada parte: (2π)² = 4π² y (y/3)² = y²/9.'),
        },
        {
          label: L('Repeated target → factor', 'Variable repetida → factoriza'),
          text: L('Move every term with the target variable to one side, factor it out once, and divide by the remaining parenthesis.', 'Lleva todos los términos con la variable a un lado, sácala factor común una vez y divide.'),
        },
        {
          label: L('Domain fixes the sign', 'El dominio fija el signo'),
          text: L('When the prompt states lengths, radii, or speeds are positive, keep only the positive square root.', 'Cuando el enunciado indica longitudes, radios o velocidades positivas, usa solo la raíz positiva.'),
        },
      ],
      watchOut: L(
        'Do not forget to square an outside coefficient before clearing a root. Solving y = 3√x for x does NOT give x = y²/3: divide by 3 first (y/3 = √x) and square all of y/3 to get x = y²/9 (at x = 4, y = 6 and 6²/9 = 4, while 6²/3 = 12).',
        'No olvides elevar al cuadrado un coeficiente externo antes de quitar una raíz. Despejar x en y = 3√x NO da x = y²/3: divide primero entre 3 (y/3 = √x) y eleva todo y/3 para obtener x = y²/9 (en x = 4, y = 6 y 6²/9 = 4, mientras que 6²/3 = 12).',
      ),
      callout: L(
        'Clear denominators first; isolate roots before squaring; if the target appears twice, collect and factor it out.',
        'Quita denominadores primero; aísla raíces antes de elevar; si la variable se repite, agrúpala y factorízala.',
      ),
      interactive: {
        kind: 'steps',
        goal: L(
          'Rearrange P = 3r ÷ (r + 5) step by step to isolate r in terms of P.',
          'Despeja r paso a paso en P = 3r ÷ (r + 5) en términos de P.',
        ),
        hint: L(
          'Multiply both sides by (r + 5) first, distribute P, then gather both r-terms on the right so you can factor out r.',
          'Multiplica primero ambos lados por (r + 5), distribuye P y reúne los dos términos en r a la derecha para sacar factor común r.',
        ),
        params: { example: GAME134 },
      },
      quiz: quiz('13.4', 'isolating-nonlinear-formulas', [
        {
          q: ['The area of a circle is A = πr² with r > 0. Which formula expresses r in terms of A?', 'El área de un círculo es A = πr² con r > 0. ¿Qué fórmula expresa r en términos de A?'],
          choices: ['r = A/(2π)', 'r = √(A/π)', 'r = (√A)/π', 'r = √(πA)'],
          answer: 1,
          why: [
            'Divide both sides by π to get r² = A/π, then take the positive square root of the whole fraction: r = √(A/π).',
            'Divide ambos lados entre π para obtener r² = A/π y saca la raíz cuadrada positiva de toda la fracción: r = √(A/π).',
          ],
        },
        {
          q: ['Which equation expresses m in terms of E and v from E = ½mv²?', '¿Qué ecuación expresa m en términos de E y v a partir de E = ½mv²?'],
          choices: ['m = 2E/v²', 'm = E/(2v²)', 'm = √(2E/v)', 'm = 2E − v²'],
          answer: 0,
          why: [
            'Multiply both sides by 2 to get 2E = mv², then divide by v² to isolate m = 2E/v².',
            'Multiplica ambos lados por 2 para obtener 2E = mv² y divide entre v² para despejar m = 2E/v².',
          ],
        },
        {
          q: ['Given y = 3√(x − 2) with y ≥ 0, which equation expresses x in terms of y?', 'Dada y = 3√(x − 2) con y ≥ 0, ¿qué ecuación expresa x en términos de y?'],
          choices: ['x = y²/3 + 2', 'x = y²/9 − 2', 'x = (y − 2)²/9', 'x = y²/9 + 2'],
          answer: 3,
          why: [
            'Divide by 3 (y/3 = √(x − 2)), square both sides (y²/9 = x − 2), and add 2 to get x = y²/9 + 2.',
            'Divide entre 3 (y/3 = √(x − 2)), eleva ambos lados al cuadrado (y²/9 = x − 2) y suma 2 para obtener x = y²/9 + 2.',
          ],
        },
        {
          q: ['If w = 4a/(a + b) with w ≠ 4, which equation expresses a in terms of b and w?', 'Si w = 4a/(a + b) con w ≠ 4, ¿qué ecuación expresa a en términos de b y w?'],
          choices: ['a = wb/(4 + w)', 'a = 4b/(4 − w)', 'a = wb/(4 − w)', 'a = (4 − w)/(wb)'],
          answer: 2,
          why: [
            'Clear the denominator: wa + wb = 4a, so wb = 4a − wa = a(4 − w), giving a = wb/(4 − w).',
            'Quita el denominador: wa + wb = 4a, así que wb = 4a − wa = a(4 − w), y resulta a = wb/(4 − w).',
          ],
        },
        {
          q: ['Kinetic energy follows K = ½mv² with v > 0. If K = 144 and m = 8, what is the value of v?', 'La energía cinética cumple K = ½mv² con v > 0. Si K = 144 y m = 8, ¿cuánto vale v?'],
          choices: ['36', '6', '3', '12'],
          answer: 1,
          why: [
            'Rearrange to v = √(2K/m) = √(288/8) = √36 = 6. Check: ½(8)(6)² = 4 × 36 = 144.',
            'Despeja v = √(2K/m) = √(288/8) = √36 = 6. Comprobación: ½(8)(6)² = 4 × 36 = 144.',
          ],
        },
      ]),
    },
  ],
}

/* ---------- Practice generators (P13): all cleanly numeric, canType === true ---------- */
const poly1 = (a: number, b: number) => `${coef(a)}x${term(b)}`
const poly2 = (a: number, b: number, c: number) => {
  const parts: string[] = []
  if (a) parts.push(`${coef(a)}x²`)
  if (b) parts.push(parts.length ? (b < 0 ? ` − ${coef(-b)}x` : ` + ${coef(b)}x`) : `${coef(b)}x`)
  if (c) parts.push(parts.length ? term(c) : n(c))
  return parts.join('') || '0'
}
const poly3k = (b: number, d: number) => `x³${b < 0 ? ` − ${coef(-b)}x²` : b ? ` + ${coef(b)}x²` : ''} + kx${term(d)}`

function polyEquivPractice(rand: Rand = Math.random): Question {
  const s = 'poly-equivalent-forms'
  if (int(rand, 0, 1) === 0) {
    const a = int(rand, 1, 4), b = nonZero(rand, -6, 6)
    const c = int(rand, 1, 3), d = nonZero(rand, -5, 5), e = nonZero(rand, -6, 6)
    const p1 = a * d, p2 = b * c, ans = p1 + p2
    const expr = `(${poly1(a, b)})(${poly2(c, d, e)})`
    return make(
      s,
      [`Find the coefficient of x² in the expanded form of ${expr}.`, `Halla el coeficiente de x² en la forma desarrollada de ${expr}.`],
      n(ans),
      [
        `Only ${coef(a)}x · ${par(d)}x = ${n(p1)}x² and ${n(b)} · ${coef(c)}x² = ${n(p2)}x² produce x². Combining gives ${n(p1)}${term(p2)} = ${n(ans)}.`,
        `Solo ${coef(a)}x · ${par(d)}x = ${n(p1)}x² y ${n(b)} · ${coef(c)}x² = ${n(p2)}x² producen x². Al combinar resulta ${n(p1)}${term(p2)} = ${n(ans)}.`,
      ],
    )
  }
  const a = int(rand, 2, 5), r = nonZero(rand, -6, 6), k = nonZero(rand, -7, 7)
  const C = r * k, b = a * r + k
  const lhs = `(${a}x + k)(x${term(r)})`, rhs = `${a}x² + bx${term(C)}`
  return make(
    s,
    [`If ${lhs} = ${rhs} for all values of x, what is the value of b?`, `Si ${lhs} = ${rhs} para todo valor de x, ¿cuánto vale b?`],
    n(b),
    [
      `Match constants: ${n(r)}k = ${n(C)}, so k = ${n(k)}. Then the x-coefficient is b = ${a} · ${par(r)}${term(k)} = ${n(a * r)}${term(k)} = ${n(b)}.`,
      `Iguala constantes: ${n(r)}k = ${n(C)}, así que k = ${n(k)}. Luego el coeficiente de x es b = ${a} · ${par(r)}${term(k)} = ${n(a * r)}${term(k)} = ${n(b)}.`,
    ],
  )
}

function polyZerosPractice(rand: Rand = Math.random): Question {
  const s = 'poly-zeros-graphs'
  if (int(rand, 0, 1) === 0) {
    const a = nonZero(rand, -3, 3), p = nonZero(rand, -4, 4)
    let q = p
    while (q === p) q = nonZero(rand, -3, 3)
    const y0 = a * (-p) * q * q
    const fn = `f(x) = ${coef(a)}(x${term(-p)})(x${term(-q)})²`
    return make(
      s,
      [`Find the y-intercept f(0) of ${fn}.`, `Halla el corte con el eje y f(0) de ${fn}.`],
      n(y0),
      [
        `Substitute x = 0: f(0) = ${n(a)} · ${par(-p)} · ${par(-q)}² = ${n(a)} · ${par(-p)} · ${q * q} = ${n(y0)}.`,
        `Sustituye x = 0: f(0) = ${n(a)} · ${par(-p)} · ${par(-q)}² = ${n(a)} · ${par(-p)} · ${q * q} = ${n(y0)}.`,
      ],
    )
  }
  const r1 = nonZero(rand, -6, 6)
  let r2 = r1
  while (r2 === r1) r2 = nonZero(rand, -6, 6)
  let r3 = r1
  while (r3 === r1 || r3 === r2) r3 = nonZero(rand, -6, 6)
  const sum = r1 + r2 + r3
  const fn = `f(x) = (x${term(-r1)})(x${term(-r2)})(x${term(-r3)})`
  return make(
    s,
    [`Find the sum of the real zeros of ${fn}.`, `Halla la suma de los ceros reales de ${fn}.`],
    n(sum),
    [
      `Set each factor to 0 to get the zeros ${n(r1)}, ${n(r2)}, and ${n(r3)}. Their sum is ${n(r1)}${term(r2)}${term(r3)} = ${n(sum)}.`,
      `Iguala cada factor a 0 para obtener los ceros ${n(r1)}, ${n(r2)} y ${n(r3)}. Su suma es ${n(r1)}${term(r2)}${term(r3)} = ${n(sum)}.`,
    ],
  )
}

function remainderFactorPractice(rand: Rand = Math.random): Question {
  const s = 'remainder-factor-theorem'
  if (int(rand, 0, 1) === 0) {
    const a = nonZero(rand, -3, 3), b = nonZero(rand, -6, 6), d = nonZero(rand, -9, 9), c = nonZero(rand, -4, 4)
    const rem = a * c * c + b * c + d
    const px = poly2(a, b, d), div = `(x${term(-c)})`
    return make(
      s,
      [`Find the remainder when p(x) = ${px} is divided by ${div}.`, `Halla el resto al dividir p(x) = ${px} entre ${div}.`],
      n(rem),
      [
        `By the Remainder Theorem, substitute x = ${n(c)}: p(${n(c)}) = ${n(a)} · ${par(c)}²${term(b * c)}${term(d)} = ${n(a * c * c)}${term(b * c)}${term(d)} = ${n(rem)}.`,
        `Por el teorema del resto, sustituye x = ${n(c)}: p(${n(c)}) = ${n(a)} · ${par(c)}²${term(b * c)}${term(d)} = ${n(a * c * c)}${term(b * c)}${term(d)} = ${n(rem)}.`,
      ],
    )
  }
  let c = 1, b = 1, k = 1, d = 0
  while (d === 0 || Math.abs(d) > 40) {
    c = nonZero(rand, -3, 3)
    b = nonZero(rand, -4, 4)
    k = nonZero(rand, -7, 7)
    d = -(c * c * c + b * c * c + k * c)
  }
  const sum = c * c * c + b * c * c + d
  const px = poly3k(b, d), div = `(x${term(-c)})`
  return make(
    s,
    [`If ${div} is a factor of p(x) = ${px}, what is the value of k?`, `Si ${div} es factor de p(x) = ${px}, ¿cuánto vale k?`],
    n(k),
    [
      `By the Factor Theorem, p(${n(c)}) = 0: ${n(c * c * c)}${term(b * c * c)} + ${par(c)}k${term(d)} = 0, so ${coef(c)}k${term(sum)} = 0 and k = ${n(k)}.`,
      `Por el teorema del factor, p(${n(c)}) = 0: ${n(c * c * c)}${term(b * c * c)} + ${par(c)}k${term(d)} = 0, así que ${coef(c)}k${term(sum)} = 0 y k = ${n(k)}.`,
    ],
  )
}

const PARALLEL_TRIPLES: [number, number, number][] = (() => {
  const out: [number, number, number][] = []
  for (const R of [2, 3, 4, 6, 8, 9, 10, 12]) {
    for (let d = 1; d <= 12; d++) {
      if ((R * R) % d === 0) {
        const b = R + d, a = R + (R * R) / d
        if (a <= 60 && b <= 24) out.push([R, b, a])
      }
    }
  }
  return out
})()

function nonlinearFormulaPractice(rand: Rand = Math.random): Question {
  const s = 'isolating-nonlinear-formulas'
  if (int(rand, 0, 1) === 0) {
    const v = int(rand, 2, 12), m = 2 * int(rand, 1, 6), K = (m * v * v) / 2
    return make(
      s,
      [`Using K = ½mv² with v > 0, find v when K = ${K} and m = ${m}.`, `Con K = ½mv² y v > 0, halla v cuando K = ${K} y m = ${m}.`],
      n(v),
      [
        `Rearrange to v = √(2K/m): v = √(${2 * K}/${m}) = √${v * v} = ${v}.`,
        `Despeja v = √(2K/m): v = √(${2 * K}/${m}) = √${v * v} = ${v}.`,
      ],
    )
  }
  const [R, b, a] = pickOf(rand, PARALLEL_TRIPLES)
  return make(
    s,
    [`Using R = ab/(a + b), find a when R = ${R} and b = ${b}.`, `Con R = ab/(a + b), halla a cuando R = ${R} y b = ${b}.`],
    n(a),
    [
      `Rearrange to a = Rb/(b − R): a = (${R} · ${b})/(${b} − ${R}) = ${R * b}/${b - R} = ${a}.`,
      `Despeja a = Rb/(b − R): a = (${R} · ${b})/(${b} − ${R}) = ${R * b}/${b - R} = ${a}.`,
    ],
  )
}

export const P13: Record<string, (rand?: Rand) => Question> = {
  'poly-equivalent-forms': polyEquivPractice,
  'poly-zeros-graphs': polyZerosPractice,
  'remainder-factor-theorem': remainderFactorPractice,
  'isolating-nonlinear-formulas': nonlinearFormulaPractice,
}

/* ---------- History sidebar notes (H13) ---------- */
export const H13: Record<string, HistoryNote> = {
  '13.1': note(
    ['Baghdad · c. 1172 CE', 'Bagdad · c. 1172 d. C.'],
    ['How Al-Samawal Built a Table for Multiplying Polynomials', 'Cómo Al-Samawal creó una tabla para multiplicar polinomios'],
    ['Al-Samawal al-Maghribi', 'Al-Samawal al-Maghribi'],
    [
      'At nineteen, Baghdad mathematician Al-Samawal al-Maghribi wrote Al-Bahir (“The Dazzling”), treating polynomials like multi-digit numbers. Instead of wrestling with long rhetorical sentences, he placed each power of the unknown in its own column of a chart and recorded only the coefficients—inventing the first systematic table for adding, subtracting, and multiplying higher-degree polynomials.',
      'A los diecinueve años, el matemático de Bagdad Al-Samawal al-Maghribi escribió Al-Bahir («El deslumbrante»), tratando los polinomios como números de varias cifras. En vez de enredarse en largas frases verbales, colocó cada potencia de la incógnita en una columna y anotó solo sus coeficientes, creando la primera tabla sistemática para sumar, restar y multiplicar polinomios de grado superior.',
    ],
    ['Polynomial', 'Polinomio'],
    ['Greek poly (“many”) + Latin nomen (“name, term”) — an expression built from many named powers', 'Del griego poly («muchos») + latín nomen («nombre, término»): expresión formada por muchas potencias'],
    [
      'Al-Samawal’s coefficient charts even tracked negative powers like x⁻¹ and x⁻² centuries before European algebra adopted negative exponents!',
      '¡Las tablas de coeficientes de Al-Samawal ya incluían potencias negativas como x⁻¹ y x⁻² siglos antes de que el álgebra europea adoptara exponentes negativos!',
    ],
  ),
  '13.2': note(
    ['Leiden, Netherlands · 1637', 'Leiden, Países Bajos · 1637'],
    ['Descartes and the Sign Changes That Count Roots', 'Descartes y los cambios de signo que cuentan raíces'],
    ['René Descartes', 'René Descartes'],
    [
      'In his 1637 appendix La Géométrie, René Descartes revealed two pillars of polynomial algebra: every root r corresponds to a linear factor (x − r), and counting how often coefficients switch between + and − bounds the number of positive real roots. That insight tied algebraic factoring directly to where a curve meets the x-axis.',
      'En su apéndice de 1637 La Géométrie, René Descartes reveló dos pilares del álgebra polinómica: cada raíz r corresponde a un factor lineal (x − r), y contar cuántas veces cambian de signo los coeficientes acota el número de raíces reales positivas. Esa idea unió la factorización algebraica directamente con los cortes en el eje x.',
    ],
    ['Multiplicity', 'Multiplicidad'],
    ['Latin multiplicitas (“foldness, being many times”), from multus (“many”) + plicare (“to fold”)', 'Del latín multiplicitas («repetición múltiple»), de multus («muchos») + plicare («doblar»)'],
    [
      'Descartes called negative roots “false roots” and positive ones “true roots,” yet proved that replacing x with −x turns one kind straight into the other!',
      'Descartes llamaba «raíces falsas» a las negativas y «verdaderas» a las positivas, ¡pero demostró que sustituir x por −x convierte unas en otras al instante!',
    ],
  ),
  '13.3': note(
    ['Paris · 1764–1779', 'París · 1764–1779'],
    ['Bézout’s Shortcut for Testing Factors Without Dividing', 'El atajo de Bézout para probar factores sin dividir'],
    ['Étienne Bézout', 'Étienne Bézout'],
    [
      'French mathematician Étienne Bézout trained naval engineers who needed fast, rock-solid algebra without pages of tedious polynomial long division. In his bestselling textbooks and 1779 treatise on algebraic equations, he popularized the little theorem bearing his name—now called the Polynomial Remainder Theorem—showing that plugging in one number c immediately reveals whether (x − c) divides evenly.',
      'El matemático francés Étienne Bézout formó a ingenieros navales que necesitaban álgebra rápida y fiable sin páginas de tediosa división larga de polinomios. En sus célebres manuales y su tratado de 1779 sobre ecuaciones algebraicas popularizó el pequeño teorema que lleva su nombre —hoy teorema del resto—, mostrando que sustituir un solo número c revela al instante si (x − c) divide exactamente.',
    ],
    ['Quotient & Remainder', 'Cociente y resto'],
    ['Latin quotiens (“how many times”) and remanere (“to stay behind”)', 'Del latín quotiens («cuántas veces») y remanere («quedar atrás»)'],
    [
      'Bézout’s four-volume mathematics course was so lucid that cadets at West Point and the French Navy studied from it for over half a century!',
      '¡El curso de matemáticas en cuatro tomos de Bézout era tan claro que los cadetes de West Point y la Marina francesa estudiaron con él más de medio siglo!',
    ],
  ),
  '13.4': note(
    ['Paris · 1811–1816', 'París · 1811–1816'],
    ['How Physics Formulas Turned Literal Equations Into Power Tools', 'Cómo las fórmulas de la física volvieron herramientas el despeje'],
    ['Sophie Germain', 'Sophie Germain'],
    [
      'When Napoleon’s Academy of Sciences offered a prize for explaining how vibrating metal plates form crisp geometric sand patterns, self-taught mathematician Sophie Germain answered by rearranging nonlinear equations linking thickness, tension, and vibration frequency. Isolating any chosen variable symbolically let scientists predict laboratory results before ever cutting a single sheet of metal.',
      'Cuando la Academia de Ciencias de Napoleón ofreció un premio por explicar cómo las placas metálicas vibrantes forman figuras geométricas con arena, la matemática autodidacta Sophie Germain respondió despejando ecuaciones no lineales entre espesor, tensión y frecuencia. Aislar simbólicamente cualquier variable permitió a los científicos predecir experimentos antes siquiera de cortar una lámina de metal.',
    ],
    ['Formula', 'Fórmula'],
    ['Latin formula (“small mold or pattern”), diminutive of forma (“shape”)', 'Del latín formula («pequeño molde o patrón»), diminutivo de forma («figura»)'],
    [
      'Barred from Paris’s École Polytechnique because she was a woman, Germain submitted lecture notes under a male student’s name until Lagrange insisted on meeting the real genius behind them!',
      'Vetada en la École Polytechnique de París por ser mujer, Germain entregó apuntes bajo el nombre de un alumno varón ¡hasta que Lagrange insistió en conocer a la verdadera autora!',
    ],
  ),
}
