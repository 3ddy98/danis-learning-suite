// Unit 11: lessons 11.x. Spec: docs/NEXT-COURSE-PLAN.md section 5; format: docs/AUTHORING.md.
import { L, type Example, type Fn, type Lesson, type LText, type Question, type Scene, type Unit } from '../../../types'
import type { Rand } from '../../../assessmentLogic'
import { quiz } from './kit'
import { int, nonZero, n, term, par, coef, make } from '../practiceKit'

/* ---------- Shared pieces for the worked examples of units 11 and 12 ---------- */
type PlaneScene = Extract<Scene, { kind: 'plane' }>
/** A tempting wrong move and why it fails. */
export const no = (doEn: string, doEs: string, whyEn: string, whyEs: string) => ({ do: L(doEn, doEs), why: L(whyEn, whyEs) })
export const plane = (x: [number, number], y: [number, number], more: Omit<PlaneScene, 'kind' | 'x' | 'y'> = {}): Scene => ({ kind: 'plane', x, y, ...more })
export const quad = (a: number, b: number, c: number): Fn => ({ type: 'quad', a, b, c })
export const line = (m: number, b: number): Fn => ({ type: 'line', m, b })
const PARENT = quad(1, 0, 0)
const ZERO_RULE = L('If a product is 0, at least one of its factors is 0.', 'Si un producto es 0, al menos uno de sus factores es 0.')
const EACH_FACTOR = L('Set each factor to 0', 'Iguala cada factor a 0')
const READ_ABC = L('Read a, b and c', 'Lee a, b y c')

/* 11.1: features of a parabola */
const Q111 = quad(1, -6, 5)
const P111 = (more: Omit<PlaneScene, 'kind' | 'x' | 'y' | 'fns'> = {}) => plane([-1, 7], [-5, 6], { fns: [{ f: Q111, label: 'y = x² − 6x + 5' }], ...more })
const AXIS111 = { segments: [{ from: [3, -5] as [number, number], to: [3, 6] as [number, number], tone: 'muted' as const }] }
const TABLE111 = (ys: string[], row?: number): Scene => ({ kind: 'table', head: ['x', 'f(x)'], rows: ['−3', '−2', '−1', '0', '1'].map((x, i) => [x, ys[i]]), focus: row === undefined ? undefined : { row } })
const Q111c = quad(-1, 0, 4)
const P111c = (more: Omit<PlaneScene, 'kind' | 'x' | 'y' | 'fns'> = {}) => plane([-4, 4], [-5, 5], { fns: [{ f: Q111c, label: 'y = −x² + 4' }], ...more })
const EX111: Example[] = [
  {
    title: L('Features of y = x² − 6x + 5', 'Elementos de y = x² − 6x + 5'),
    start: 'y = x² − 6x + 5',
    scene: P111(),
    steps: [
      {
        op: 'substitute', do: L('Find the axis: x = −b/(2a)', 'Halla el eje: x = −b/(2a)'), focus: '− 6x', math: 'x = −(−6)/2 = 3',
        why: L('Here a = 1 and b = −6, and the axis of symmetry of y = ax² + bx + c is the line x = −b/(2a).', 'Aquí a = 1 y b = −6, y el eje de simetría de y = ax² + bx + c es la recta x = −b/(2a).'),
        scene: P111(AXIS111),
        alts: [
          no('Use x = −6/2 = −3', 'Usa x = −6/2 = −3', 'That drops the minus in −b. b is −6, so −b is +6 and the axis is x = 3.', 'Eso pierde el menos de −b. b es −6, así que −b es +6 y el eje es x = 3.'),
          no('Use x = −b/a = 6', 'Usa x = −b/a = 6', 'That drops the 2 in the denominator: the axis formula divides by 2a, giving 6/2 = 3.', 'Eso olvida el 2 del denominador: la fórmula del eje divide entre 2a, dando 6/2 = 3.'),
        ],
      },
      {
        op: 'evaluate', do: L('Put x = 3 into the equation', 'Pon x = 3 en la ecuación'), focus: '3', math: 'y = 9 − 18 + 5 = −4',
        why: L('The vertex sits on the axis, so its height is the value of y at x = 3.', 'El vértice está sobre el eje, así que su altura es el valor de y en x = 3.'),
        scene: P111({ ...AXIS111, points: [{ x: 3, y: -4, label: '(3, −4)' }] }),
        alts: [
          no('Work out 3² as 6', 'Calcula 3² como 6', 'Squaring multiplies a number by itself: 3² = 3 · 3 = 9, not 3 · 2.', 'Elevar al cuadrado multiplica un número por sí mismo: 3² = 3 · 3 = 9, no 3 · 2.'),
          no('Read the vertex as (3, 5)', 'Lee el vértice como (3, 5)', '5 is the y-intercept at x = 0, not the vertex height at x = 3; substitute x = 3 to get y = −4.', '5 es la intersección con el eje y en x = 0, no la altura del vértice en x = 3; sustituye x = 3 para obtener y = −4.'),
        ],
      },
      {
        op: 'factor', do: L('Back to the equation: factor to find the zeros', 'Vuelve a la ecuación: factoriza para hallar los ceros'), math: 'y = (x − 1)(x − 5)',
        why: L('−1 and −5 multiply to 5 and add to −6, so y = 0 at x = 1 and at x = 5.', '−1 y −5 multiplicados dan 5 y sumados dan −6, así que y = 0 en x = 1 y en x = 5.'),
        scene: P111({ ...AXIS111, points: [{ x: 3, y: -4, label: '(3, −4)' }, { x: 1, y: 0, label: '1', tone: 'accent' }, { x: 5, y: 0, label: '5', tone: 'accent' }] }),
        alts: [
          no('Factor as (x + 1)(x + 5)', 'Factoriza como (x + 1)(x + 5)', 'That expands to x² + 6x + 5. The pair must add to −6, so both numbers are negative.', 'Eso da x² + 6x + 5. La pareja debe sumar −6, así que los dos números son negativos.'),
          no('Factor as (x − 6)(x + 5)', 'Factoriza como (x − 6)(x + 5)', '−6 and 5 have product −30 and sum −1, not product 5 and sum −6.', '−6 y 5 tienen producto −30 y suma −1, no producto 5 y suma −6.'),
        ],
      },
      {
        op: 'evaluate', do: L('Check: the axis is halfway between the zeros', 'Comprueba: el eje está a medio camino entre los ceros'), math: '(1 + 5)/2 = 3',
        why: L('A parabola is symmetric, so its axis sits exactly halfway between its two zeros.', 'La parábola es simétrica, así que su eje está justo a medio camino entre sus dos ceros.'),
        alts: [
          no('Take 5 − 1 = 4 as the axis', 'Toma 5 − 1 = 4 como eje', 'That is the distance between the zeros. Halfway is the average: (1 + 5)/2 = 3.', 'Esa es la distancia entre los ceros. El punto medio es el promedio: (1 + 5)/2 = 3.'),
          no('Add the zeros without dividing: 1 + 5 = 6', 'Suma los ceros sin dividir: 1 + 5 = 6', '1 + 5 = 6 is the sum of the zeros; divide by 2 to land halfway at x = 3.', '1 + 5 = 6 es la suma de los ceros; divide entre 2 para caer a medio camino en x = 3.'),
        ],
      },
    ],
    check: { math: '−4 = 3² − 6(3) + 5', why: L('Put x = 3 into the equation: 9 − 18 + 5 = −4, so the vertex (3, −4) is on the graph.', 'Pon x = 3 en la ecuación: 9 − 18 + 5 = −4, así que el vértice (3, −4) está en la gráfica.') },
    answer: L('Axis x = 3, vertex (3, −4), zeros 1 and 5.', 'Eje x = 3, vértice (3, −4), ceros 1 y 5.'),
  },
  {
    title: L('Spot the mirror in a table of values', 'Descubre el espejo en una tabla de valores'),
    start: 'f(x) = x² + 2x − 3',
    scene: TABLE111(['?', '?', '?', '?', '?']),
    steps: [
      {
        op: 'evaluate', do: L('Work out f(0) and f(−2)', 'Calcula f(0) y f(−2)'), math: 'f(0) = −3, f(−2) = −3',
        why: L('0 + 0 − 3 = −3 and 4 − 4 − 3 = −3: two inputs give the same output.', '0 + 0 − 3 = −3 y 4 − 4 − 3 = −3: dos entradas dan la misma salida.'),
        scene: TABLE111(['?', '−3', '?', '−3', '?']),
        alts: [
          no('Work out f(−2) as −4 − 4 − 3', 'Calcula f(−2) como −4 − 4 − 3', '(−2)² is +4: squaring a negative number gives a positive one.', '(−2)² es +4: un número negativo al cuadrado da positivo.'),
          no('Compute 2(−2) as +4', 'Calcula 2(−2) como +4', 'A positive times a negative is negative: 2(−2) = −4, so f(−2) = 4 − 4 − 3 = −3.', 'Un positivo por un negativo da negativo: 2(−2) = −4, así que f(−2) = 4 − 4 − 3 = −3.'),
        ],
      },
      {
        op: 'evaluate', do: L('Work out f(1) and f(−3)', 'Calcula f(1) y f(−3)'), math: 'f(1) = 0, f(−3) = 0',
        why: L('1 + 2 − 3 = 0 and 9 − 6 − 3 = 0: another matching pair, so these are the zeros.', '1 + 2 − 3 = 0 y 9 − 6 − 3 = 0: otra pareja igual, y son los ceros.'),
        scene: TABLE111(['0', '−3', '?', '−3', '0']),
        alts: [
          no('Write (−3)² as −9', 'Escribe (−3)² como −9', '(−3)² = (−3)(−3) = 9: the square of a negative number is positive.', '(−3)² = (−3)(−3) = 9: el cuadrado de un número negativo es positivo.'),
          no('Read f(0) = −3 as a zero', 'Lee f(0) = −3 como un cero', 'f(0) = −3 is the y-intercept; zeros are inputs x where the output f(x) equals 0.', 'f(0) = −3 es el corte con el eje y; los ceros son entradas x donde la salida f(x) vale 0.'),
        ],
      },
      {
        op: 'evaluate', do: L('Find the middle of a matching pair', 'Halla el punto medio de una pareja'), math: 'x = (0 − 2)/2 = −1',
        why: L('Equal outputs sit the same distance either side of the axis, so the axis is halfway; (1 − 3)/2 is −1 as well.', 'Las salidas iguales quedan a la misma distancia del eje, a cada lado, así que el eje está en medio; (1 − 3)/2 también es −1.'),
        scene: TABLE111(['0', '−3', '?', '−3', '0'], 2),
        alts: [
          no('Say the axis is x = 0', 'Di que el eje es x = 0', 'x = 0 is the y-axis. Here the equal values pair up around x = −1.', 'x = 0 es el eje y. Aquí los valores iguales se emparejan en torno a x = −1.'),
          no('Average the outputs: (−3 − 3)/2 = −3', 'Promedia las salidas: (−3 − 3)/2 = −3', 'The axis is an x-value, so average the matching inputs 0 and −2, not the shared output −3.', 'El eje es un valor de x, así que promedia las entradas 0 y −2, no la salida común −3.'),
        ],
      },
      {
        op: 'evaluate', do: L('Work out f(−1), the vertex', 'Calcula f(−1), el vértice'), math: 'f(−1) = 1 − 2 − 3 = −4',
        why: L('The axis passes through the vertex, so the vertex is (−1, f(−1)), the lowest value in the table.', 'El eje pasa por el vértice, así que el vértice es (−1, f(−1)), el valor más bajo de la tabla.'),
        scene: TABLE111(['0', '−3', '−4', '−3', '0'], 2),
        alts: [
          no('Work out f(−1) as 1 + 2 − 3', 'Calcula f(−1) como 1 + 2 − 3', '2x at x = −1 is −2, so it is 1 − 2 − 3 = −4.', '2x en x = −1 vale −2, así que es 1 − 2 − 3 = −4.'),
          no('Write (−1)² as −1', 'Escribe (−1)² como −1', '(−1)² = (−1)(−1) = 1, so f(−1) = 1 − 2 − 3 = −4, not −6.', '(−1)² = (−1)(−1) = 1, así que f(−1) = 1 − 2 − 3 = −4, no −6.'),
        ],
      },
    ],
    check: { math: '−4 = (−1)² + 2(−1) − 3', why: L('1 − 2 − 3 = −4: the vertex (−1, −4) is on the graph.', '1 − 2 − 3 = −4: el vértice (−1, −4) está en la gráfica.') },
    answer: L('The values mirror around x = −1: axis x = −1, vertex (−1, −4).', 'Los valores se reflejan en torno a x = −1: eje x = −1, vértice (−1, −4).'),
  },
  {
    title: L('Features of y = −x² + 4', 'Elementos de y = −x² + 4'),
    start: 'y = −x² + 4',
    scene: P111c(),
    steps: [
      {
        op: 'rewrite', do: READ_ABC, focus: '−x² + 4', math: 'a = −1, b = 0, c = 4',
        why: L('−x² is −1 times x², there is no x term, and 4 is the constant.', '−x² es −1 por x², no hay término en x, y 4 es la constante.'),
        alts: [
          no('Read a = 1', 'Lee a = 1', 'The minus belongs to x²: a = −1, so the parabola opens down.', 'El menos pertenece a x²: a = −1, así que la parábola abre hacia abajo.'),
          no('Read b = 4 and c = 0', 'Lee b = 4 y c = 0', '4 has no x attached, so it is the constant c = 4, and the missing x-term means b = 0.', '4 no lleva x, así que es la constante c = 4, y la falta de término en x indica b = 0.'),
        ],
      },
      {
        op: 'evaluate', do: L('Find the vertex: b = 0 puts the axis at x = 0', 'Halla el vértice: b = 0 pone el eje en x = 0'), focus: 'b = 0', math: 'x = 0, y = 4',
        why: L('−b/(2a) = 0, so the vertex is the y-intercept (0, 4); as a < 0, it is the highest point.', '−b/(2a) = 0, así que el vértice es el corte con el eje y, (0, 4); como a < 0, es el punto más alto.'),
        scene: P111c({ points: [{ x: 0, y: 4, label: '(0, 4)' }] }),
        alts: [
          no('Say the vertex is (4, 0)', 'Di que el vértice es (4, 0)', 'x and y are swapped: the vertex is on the y-axis, at height 4.', 'x e y están al revés: el vértice está en el eje y, a altura 4.'),
          no('Call (0, 4) a minimum', 'Llama a (0, 4) un mínimo', 'Because a = −1 is negative, the parabola opens down, making (0, 4) its maximum.', 'Como a = −1 es negativo, la parábola abre hacia abajo, haciendo de (0, 4) su máximo.'),
        ],
      },
      {
        op: 'substitute', do: L('Back to the equation: set y = 0 to find the zeros', 'Vuelve a la ecuación: pon y = 0 para hallar los ceros'), math: '−x² + 4 = 0',
        why: L('The zeros are where the graph meets the x-axis, and there y = 0.', 'Los ceros están donde la gráfica corta el eje x, y ahí y = 0.'),
        alts: [
          no('Set x = 0', 'Pon x = 0', 'x = 0 gives the y-intercept, 4. Zeros need y = 0.', 'x = 0 da el corte con el eje y, 4. Los ceros necesitan y = 0.'),
          no('Set y = 4 to find the zeros', 'Pon y = 4 para hallar los ceros', 'y = 4 gives only the vertex (0, 4); the x-axis is at height y = 0.', 'y = 4 solo da el vértice (0, 4); el eje x está a la altura y = 0.'),
        ],
      },
      {
        op: 'split', do: L('Get x² = 4, then take both roots', 'Deja x² = 4 y saca las dos raíces'), math: 'x = 2 | x = −2',
        why: L('Adding x² to both sides gives x² = 4, and both 2² and (−2)² are 4.', 'Sumar x² en ambos lados da x² = 4, y tanto 2² como (−2)² valen 4.'),
        scene: P111c({ points: [{ x: 0, y: 4, label: '(0, 4)' }, { x: 2, y: 0, label: '2', tone: 'accent' }, { x: -2, y: 0, label: '−2', tone: 'accent' }] }),
        alts: [
          no('Keep only x = 2', 'Quédate solo con x = 2', '(−2)² is 4 as well: the parabola crosses the x-axis on both sides of its axis.', '(−2)² también vale 4: la parábola corta el eje x a ambos lados de su eje.'),
          no('Say there are no real zeros because of −x²', 'Di que no hay ceros reales por el −x²', 'Adding x² to both sides of −x² + 4 = 0 gives x² = 4, which is positive and has 2 real roots.', 'Sumar x² a ambos lados de −x² + 4 = 0 da x² = 4, que es positivo y tiene 2 raíces reales.'),
        ],
      },
    ],
    check: { math: '−(±2)² + 4 = 0', why: L('2² and (−2)² are both 4, and −4 + 4 = 0.', '2² y (−2)² valen 4, y −4 + 4 = 0.') },
    answer: L('It opens down; the vertex (0, 4) is the maximum; the zeros are 2 and −2.', 'Abre hacia abajo; el vértice (0, 4) es el máximo; los ceros son 2 y −2.'),
  },
]
const FIG111: Lesson['figure'] = {
  scene: P111({ ...AXIS111, points: [{ x: 3, y: -4, label: '(3, −4)' }, { x: 1, y: 0, label: '1', tone: 'accent' }, { x: 5, y: 0, label: '5', tone: 'accent' }] }),
  caption: L('The axis x = 3 splits the parabola into mirror halves. The vertex (3, −4) sits on it, halfway between the zeros 1 and 5.', 'El eje x = 3 divide la parábola en dos mitades simétricas. El vértice (3, −4) está sobre él, a medio camino entre los ceros 1 y 5.'),
}

/* 11.2: vertex form */
const V112 = { type: 'vertex', a: -2, h: -1, k: 5 } as const
const SHIFT112 = { segments: [{ from: [0, 0] as [number, number], to: [-1, 5] as [number, number], tone: 'muted' as const }] }
const P112 = (more: Omit<PlaneScene, 'kind' | 'x' | 'y' | 'fns'> = {}, main = true) =>
  plane([-4, 3], [-3, 7], { fns: [{ f: PARENT, ghost: true, label: 'y = x²' }, ...(main ? [{ f: V112 }] : [])], ...more })
const P112b = (more: Omit<PlaneScene, 'kind' | 'x' | 'y'> = {}) => plane([-2, 5], [-4, 5], {
  points: [{ x: 2, y: -3, label: '(2, −3)' }, { x: 3, y: -1, label: '(3, −1)', tone: 'accent' }], ...more,
  fns: [{ f: PARENT, ghost: true }, ...(more.fns ?? [])] })
const P112c = (more: Omit<PlaneScene, 'kind' | 'x' | 'y' | 'fns'> = {}) => plane([-5, 2], [-2, 5], { fns: [{ f: PARENT, ghost: true }, { f: { type: 'vertex', a: 1, h: -2, k: -1 } }], ...more })
const EX112: Example[] = [
  {
    title: L('Describe y = −2(x + 1)² + 5', 'Describe y = −2(x + 1)² + 5'),
    start: 'y = −2(x + 1)² + 5',
    scene: P112(),
    steps: [
      {
        op: 'rewrite', do: L('Read a: its sign and its size', 'Lee a: su signo y su tamaño'), focus: '−2', math: 'a = −2',
        why: L('a is negative, so it opens down; 2 is more than 1, so it is narrower than y = x².', 'a es negativo, así que abre hacia abajo; 2 es mayor que 1, así que es más estrecha que y = x².'),
        alts: [
          no('Call it wider, because −2 is less than 1', 'Di que es más ancha, porque −2 es menor que 1', 'The sign only flips it. The width depends on the size: 2 is more than 1, so it is narrower.', 'El signo solo la voltea. El ancho depende del tamaño: 2 es mayor que 1, así que es más estrecha.'),
          no('Say it opens up because +5 is positive', 'Di que abre hacia arriba porque +5 es positivo', '+5 only shifts the graph up; the sign of a = −2 controls the direction, so it opens down.', '+5 solo sube la gráfica; el signo de a = −2 controla la dirección, así que abre hacia abajo.'),
        ],
      },
      {
        op: 'rewrite', do: L('Read the vertex (h, k)', 'Lee el vértice (h, k)'), math: 'h = −1, k = 5',
        why: L('Vertex form is a(x − h)² + k, and x + 1 is x − (−1): so h = −1 and k = 5.', 'La forma de vértice es a(x − h)² + k, y x + 1 es x − (−1): así que h = −1 y k = 5.'),
        scene: P112({ ...SHIFT112, points: [{ x: 0, y: 0, hollow: true, tone: 'muted' }, { x: -1, y: 5, label: '(−1, 5)' }] }),
        alts: [
          no('Read h = 1', 'Lee h = 1', 'The sign inside the bracket is the opposite of h: (x + 1) moves the graph 1 to the left.', 'El signo dentro del paréntesis es el contrario de h: (x + 1) mueve la gráfica 1 a la izquierda.'),
          no('Read k = −5', 'Lee k = −5', 'Only h flips sign inside (x − h)²; the outside number k keeps its sign, so k = 5.', 'Solo h cambia de signo dentro de (x − h)²; el número exterior k conserva su signo, así que k = 5.'),
        ],
      },
      {
        op: 'evaluate', do: L('Name the highest point', 'Nombra el punto más alto'), math: 'x = −1, y = 5',
        why: L('It opens down, so the vertex is the top: y is at most 5, reached at x = −1.', 'Abre hacia abajo, así que el vértice es la cima: y vale como mucho 5, y lo alcanza en x = −1.'),
        alts: [
          no('Call 5 the minimum', 'Di que 5 es el mínimo', 'A parabola that opens down has no lowest point; its vertex is the top, so 5 is the maximum.', 'Una parábola que abre hacia abajo no tiene punto más bajo; su vértice es la cima, así que 5 es el máximo.'),
          no('Say the maximum value is −1', 'Di que el valor máximo es −1', '−1 is the x-location of the peak; the maximum value itself is the height, y = 5.', '−1 es la posición x de la cima; el valor máximo en sí es la altura, y = 5.'),
        ],
      },
    ],
    check: { math: '5 = −2(−1 + 1)² + 5', why: L('At x = −1 the bracket is 0, so y = 5: the vertex is on the graph.', 'En x = −1 el paréntesis vale 0, así que y = 5: el vértice está en la gráfica.') },
    answer: L('Vertex (−1, 5); it opens down and is narrower than y = x²; maximum 5 at x = −1.', 'Vértice (−1, 5); abre hacia abajo y es más estrecha que y = x²; máximo 5 en x = −1.'),
  },
  {
    title: L('Find a from the vertex (2, −3) and the point (3, −1)', 'Halla a con el vértice (2, −3) y el punto (3, −1)'),
    start: 'y = a(x − 2)² − 3',
    scene: P112b(),
    steps: [
      {
        op: 'substitute', do: L('Put in the point (3, −1)', 'Sustituye el punto (3, −1)'), math: '−1 = a(3 − 2)² − 3',
        why: L('A point on the graph makes the equation true, so x = 3 and y = −1 go in.', 'Un punto de la gráfica cumple la ecuación, así que se sustituyen x = 3 e y = −1.'),
        alts: [
          no('Put in x = −1 and y = 3', 'Sustituye x = −1 e y = 3', 'Swapped: in (3, −1) the x-value comes first.', 'Al revés: en (3, −1) el valor de x va primero.'),
          no('Put in the vertex (2, −3)', 'Sustituye el vértice (2, −3)', 'At the vertex the bracket is 0, so −3 = −3 for every a: it tells you nothing about a.', 'En el vértice el paréntesis vale 0, así que −3 = −3 para cualquier a: no dice nada de a.'),
        ],
      },
      {
        op: 'evaluate', do: L('Work out the bracket', 'Calcula el paréntesis'), focus: '(3 − 2)²', math: '−1 = a − 3',
        why: L('(3 − 2)² = 1² = 1, and a times 1 is a.', '(3 − 2)² = 1² = 1, y a por 1 es a.'),
        alts: [
          no('Square each number first: 3² − 2² = 5', 'Eleva cada número primero: 3² − 2² = 5', 'Brackets come first: 3 − 2 = 1, then 1² = 1.', 'Primero el paréntesis: 3 − 2 = 1, y luego 1² = 1.'),
          no('Combine a and −3 into −3a', 'Junta a y −3 en −3a', '−3 is subtracted after a(1), not multiplied by a; keep it as a − 3.', '−3 se resta después de a(1), no multiplica a a; déjalo como a − 3.'),
        ],
      },
      {
        op: 'both', do: L('Add 3 to both sides', 'Suma 3 a ambos lados'), sym: '+3', focus: '− 3', math: '2 = a',
        why: L('Adding 3 undoes the − 3 and keeps both sides equal.', 'Sumar 3 deshace el − 3 y mantiene la igualdad.'),
        alts: [
          no('Subtract 3: −4 = a', 'Resta 3: −4 = a', 'The 3 is being subtracted, so add 3 to undo it: −1 + 3 = 2.', 'El 3 se está restando, así que suma 3 para deshacerlo: −1 + 3 = 2.'),
          no('Divide both sides by −3', 'Divide ambos lados entre −3', '−3 is subtracted from a, not multiplying it, so undo it by adding 3.', '−3 se resta de a, no lo multiplica, así que se deshace sumando 3.'),
        ],
      },
      {
        op: 'substitute', do: L('Write the equation with a = 2', 'Escribe la ecuación con a = 2'), math: 'y = 2(x − 2)² − 3',
        why: L('Put a back into vertex form, with the same vertex.', 'Vuelve a poner a en la forma de vértice, con el mismo vértice.'),
        scene: P112b({ fns: [{ f: { type: 'vertex', a: 2, h: 2, k: -3 }, label: 'y = 2(x − 2)² − 3' }] }),
        alts: [
          no('Write y = 2(x + 2)² − 3', 'Escribe y = 2(x + 2)² − 3', 'The vertex is at x = 2, so the bracket is (x − 2): its sign is the opposite of h.', 'El vértice está en x = 2, así que el paréntesis es (x − 2): su signo es el contrario de h.'),
          no('Use (3, −1) as the vertex: y = 2(x − 3)² − 1', 'Usa (3, −1) como vértice: y = 2(x − 3)² − 1', '(3, −1) is just an extra point on the curve; the vertex stays (2, −3).', '(3, −1) es solo otro punto de la curva; el vértice sigue siendo (2, −3).'),
        ],
      },
    ],
    check: { math: '−1 = 2(3 − 2)² − 3', why: L('At x = 3: 2 · 1 − 3 = −1, so the graph passes through (3, −1).', 'En x = 3: 2 · 1 − 3 = −1, así que la gráfica pasa por (3, −1).') },
    answer: L('y = 2(x − 2)² − 3', 'y = 2(x − 2)² − 3'),
  },
  {
    title: L('Write y = (x + 2)² − 1 in standard form', 'Escribe y = (x + 2)² − 1 en forma estándar'),
    start: 'y = (x + 2)² − 1',
    scene: P112c({ points: [{ x: -2, y: -1, label: '(−2, −1)' }] }),
    steps: [
      {
        op: 'distribute', do: L('Expand the square', 'Desarrolla el cuadrado'), focus: '(x + 2)²', math: 'y = x² + 4x + 4 − 1',
        why: L('(x + 2)² means (x + 2)(x + 2), which is x² + 2x + 2x + 4.', '(x + 2)² significa (x + 2)(x + 2), que es x² + 2x + 2x + 4.'),
        alts: [
          no('Write (x + 2)² as x² + 4', 'Escribe (x + 2)² como x² + 4', 'That drops the middle term: (x + 2)(x + 2) gives 2x twice, which is 4x.', 'Eso pierde el término del medio: (x + 2)(x + 2) da 2x dos veces, es decir 4x.'),
          no('Subtract 1 inside the square: (x + 1)²', 'Resta 1 dentro del cuadrado: (x + 1)²', '−1 sits outside the parentheses, so expand the square first before combining constants.', '−1 está fuera del paréntesis, así que desarrolla primero el cuadrado antes de juntar constantes.'),
        ],
      },
      {
        op: 'combine', do: L('Combine the numbers', 'Junta los números'), focus: '+ 4 − 1', math: 'y = x² + 4x + 3',
        why: L('Only like terms combine: 4 − 1 = 3, which is the y-intercept.', 'Solo se juntan términos semejantes: 4 − 1 = 3, que es el corte con el eje y.'),
        scene: P112c({ points: [{ x: -2, y: -1, label: '(−2, −1)' }, { x: 0, y: 3, label: '(0, 3)', tone: 'accent' }] }),
        alts: [
          no('Combine 4x and 4 into 8x', 'Junta 4x y 4 en 8x', '4x and 4 are not like terms; only the numbers 4 and −1 combine.', '4x y 4 no son términos semejantes; solo se juntan los números 4 y −1.'),
          no('Add 4 and 1 to get + 5', 'Suma 4 y 1 para obtener + 5', 'Keep the minus sign in front of 1: 4 − 1 = 3, not 5.', 'Conserva el signo menos delante de 1: 4 − 1 = 3, no 5.'),
        ],
      },
    ],
    check: { math: '1 + 4 + 3 = (1 + 2)² − 1', why: L('At x = 1 both forms give 8, as they should for the same parabola.', 'En x = 1 las dos formas dan 8, como debe ser para la misma parábola.') },
    answer: L('y = x² + 4x + 3: the same parabola, with vertex (−2, −1) and y-intercept 3.', 'y = x² + 4x + 3: la misma parábola, con vértice (−2, −1) y corte con el eje y en 3.'),
  },
]
const FIG112: Lesson['figure'] = {
  scene: P112({ ...SHIFT112, points: [{ x: 0, y: 0, hollow: true, tone: 'muted' }, { x: -1, y: 5, label: '(−1, 5)' }] }),
  caption: L('The faint curve is y = x². In y = −2(x + 1)² + 5 its vertex moves from (0, 0) to (h, k) = (−1, 5), and a = −2 flips it and makes it narrower.', 'La curva tenue es y = x². En y = −2(x + 1)² + 5 su vértice pasa de (0, 0) a (h, k) = (−1, 5), y a = −2 la voltea y la hace más estrecha.'),
}

/* 11.3: solving by factoring */
const P113 = (more: Omit<PlaneScene, 'kind' | 'x' | 'y'> = {}) => plane([-5, 6], [-14, 14], more)
const F113: Fn = { type: 'factored', a: 1, p: 4, q: -3 }
const F113b: Fn = { type: 'factored', a: 2, p: -0.5, q: -3 }
const RECT113 = (w: string, a: string, b: string): Scene => ({ kind: 'area', rows: [w], cols: [w, '3'], cells: [[a, b]] })
const EX113: Example[] = [
  {
    title: L('Solve x² − x = 12', 'Resuelve x² − x = 12'),
    start: 'x² − x = 12',
    scene: P113({ fns: [{ f: quad(1, -1, 0), label: 'y = x² − x' }, { f: line(0, 12), tone: 'accent2', label: 'y = 12' }] }),
    steps: [
      {
        op: 'both', do: L('Subtract 12 from both sides', 'Resta 12 a ambos lados'), sym: '−12', focus: '12', math: 'x² − x − 12 = 0',
        why: L('The zero-product rule needs 0 on one side.', 'La regla del producto cero necesita un 0 en un lado.'),
        scene: P113({ fns: [{ f: F113, label: 'y = x² − x − 12' }] }),
        alts: [
          no('Factor now: x(x − 1) = 12', 'Factoriza ya: x(x − 1) = 12', 'A product equal to 12 tells you little (3 · 4 and 2 · 6 are both 12). Only a product equal to 0 forces a factor to be 0.', 'Un producto igual a 12 dice poco (3 · 4 y 2 · 6 dan 12). Solo un producto igual a 0 obliga a que un factor sea 0.'),
          no('Add 12 to both sides: x² − x + 12 = 0', 'Suma 12 a ambos lados: x² − x + 12 = 0', 'Adding 12 gives 24 on the right, not 0; subtract 12 to undo +12.', 'Sumar 12 da 24 a la derecha, no 0; resta 12 para deshacer +12.'),
        ],
      },
      {
        op: 'factor', do: L('Factor the left side', 'Factoriza el lado izquierdo'), focus: 'x² − x − 12', math: '(x − 4)(x + 3) = 0',
        why: L('−4 and 3 multiply to −12 and add to −1.', '−4 y 3 multiplicados dan −12 y sumados dan −1.'),
        alts: [
          no('Factor as (x + 4)(x − 3)', 'Factoriza como (x + 4)(x − 3)', 'Those add to +1, which gives +x. The pair must add to −1: −4 and 3.', 'Esos suman +1, lo que da +x. La pareja debe sumar −1: −4 y 3.'),
          no('Factor as (x − 6)(x + 2)', 'Factoriza como (x − 6)(x + 2)', '−6 and 2 have product −12, but they add to −4 instead of −1.', '−6 y 2 tienen producto −12, pero suman −4 en lugar de −1.'),
        ],
      },
      {
        op: 'split', do: EACH_FACTOR, focus: '(x − 4)(x + 3)', math: 'x − 4 = 0 | x + 3 = 0', why: ZERO_RULE,
        alts: [
          no('Divide both sides by x − 4', 'Divide ambos lados entre x − 4', 'That loses the solution x = 4, where x − 4 is 0 and dividing by it is not allowed.', 'Eso pierde la solución x = 4, donde x − 4 vale 0 y no se puede dividir entre él.'),
          no('Expand the product back out', 'Vuelve a desarrollar el producto', 'Expanding just returns to x² − x − 12 = 0; set each factor equal to 0 instead.', 'Desarrollar solo te devuelve a x² − x − 12 = 0; iguala cada factor a 0 en su lugar.'),
        ],
      },
      {
        op: 'both', do: L('Solve each branch', 'Resuelve cada rama'), focus: 'x', math: 'x = 4 | x = −3',
        why: L('Add 4 in one branch and subtract 3 in the other.', 'Suma 4 en una rama y resta 3 en la otra.'),
        scene: P113({ fns: [{ f: F113, label: 'y = x² − x − 12' }], points: [{ x: 4, y: 0, label: '4', tone: 'accent' }, { x: -3, y: 0, label: '−3', tone: 'accent' }] }),
        alts: [
          no('Read the roots as −4 and 3', 'Lee las raíces como −4 y 3', 'x − 4 = 0 gives x = 4: the sign changes when the number moves across.', 'x − 4 = 0 da x = 4: el signo cambia al pasar el número al otro lado.'),
          no('Keep only the positive root x = 4', 'Quédate solo con la raíz positiva x = 4', 'No context rules out negative numbers here, and (−3)² − (−3) = 9 + 3 = 12 checks out.', 'Ningún contexto descarta negativos aquí, y (−3)² − (−3) = 9 + 3 = 12 se cumple.'),
        ],
      },
    ],
    check: { math: '4² − 4 = 12 | (−3)² + 3 = 12', why: L('16 − 4 = 12 and 9 + 3 = 12: both work.', '16 − 4 = 12 y 9 + 3 = 12: las dos sirven.') },
    answer: L('x = 4 or x = −3', 'x = 4 o x = −3'),
  },
  {
    title: L('Solve 2x² + 7x + 3 = 0', 'Resuelve 2x² + 7x + 3 = 0'),
    start: '2x² + 7x + 3 = 0',
    scene: plane([-5, 2], [-4, 6], { fns: [{ f: F113b, label: 'y = 2x² + 7x + 3' }] }),
    steps: [
      {
        op: 'factor', do: L('Factor: a · c = 6, and 6 + 1 = 7', 'Factoriza: a · c = 6, y 6 + 1 = 7'), focus: '2x² + 7x + 3', math: '(2x + 1)(x + 3) = 0',
        why: L('Split 7x into 6x + x: 2x² + 6x + x + 3 groups as 2x(x + 3) + 1(x + 3).', 'Separa 7x en 6x + x: 2x² + 6x + x + 3 se agrupa como 2x(x + 3) + 1(x + 3).'),
        alts: [
          no('Try (2x + 3)(x + 1)', 'Prueba (2x + 3)(x + 1)', 'That expands to 2x² + 5x + 3: the middle term must be 7x.', 'Eso da 2x² + 5x + 3: el término del medio debe ser 7x.'),
          no('Divide everything by 2 first', 'Divide todo entre 2 primero', 'Allowed, but it gives x² + 3.5x + 1.5 = 0, with decimals to factor.', 'Se puede, pero da x² + 3.5x + 1.5 = 0, con decimales que factorizar.'),
        ],
      },
      {
        op: 'split', do: EACH_FACTOR, focus: '(2x + 1)(x + 3)', math: '2x + 1 = 0 | x + 3 = 0', why: ZERO_RULE,
        alts: [
          no('Read the roots straight off as −1 and −3', 'Lee las raíces directamente como −1 y −3', 'The 2 matters: 2x + 1 = 0 needs x = −1/2, not −1.', 'El 2 importa: 2x + 1 = 0 pide x = −1/2, no −1.'),
          no('Set 2x + 1 = 1 and x + 3 = 1', 'Iguala 2x + 1 = 1 y x + 3 = 1', 'The right side is 0, so the zero-product property sets each factor equal to 0, not 1.', 'El lado derecho es 0, así que la propiedad del producto cero iguala cada factor a 0, no a 1.'),
        ],
      },
      {
        op: 'both', do: L('Solve each branch', 'Resuelve cada rama'), focus: 'x', math: 'x = −1/2 | x = −3',
        why: L('2x = −1, so x = −1/2; and x + 3 = 0 gives x = −3.', '2x = −1, así que x = −1/2; y x + 3 = 0 da x = −3.'),
        scene: plane([-5, 2], [-4, 6], { fns: [{ f: F113b, label: 'y = 2x² + 7x + 3' }], points: [{ x: -0.5, y: 0, label: '−1/2', tone: 'accent' }, { x: -3, y: 0, label: '−3', tone: 'accent' }] }),
        alts: [
          no('Write x = 1/2', 'Escribe x = 1/2', '2x + 1 = 0 gives 2x = −1: the minus stays, so x = −1/2.', '2x + 1 = 0 da 2x = −1: el menos se queda, así que x = −1/2.'),
          no('Write x = −2 from 2x + 1 = 0', 'Escribe x = −2 de 2x + 1 = 0', 'From 2x = −1, divide by 2 to get x = −1/2, not −2.', 'De 2x = −1, divide entre 2 para obtener x = −1/2, no −2.'),
        ],
      },
    ],
    check: { math: '1/2 − 7/2 + 3 = 0 | 18 − 21 + 3 = 0', why: L('x = −1/2: 2 · 1/4 − 7/2 + 3 = 0. x = −3: 18 − 21 + 3 = 0.', 'x = −1/2: 2 · 1/4 − 7/2 + 3 = 0. x = −3: 18 − 21 + 3 = 0.') },
    answer: L('x = −1/2 or x = −3', 'x = −1/2 o x = −3'),
  },
  {
    title: L('A rectangle is 3 m longer than it is wide and has area 40 m². How wide is it?', 'Un rectángulo mide 3 m más de largo que de ancho y su área es 40 m². ¿Cuánto mide de ancho?'),
    start: 'w(w + 3) = 40',
    scene: RECT113('w', 'w²', '3w'),
    steps: [
      {
        op: 'distribute', do: L('Multiply out the bracket', 'Quita el paréntesis'), focus: 'w(w + 3)', math: 'w² + 3w = 40',
        why: L('w times w is w², and w times 3 is 3w.', 'w por w es w², y w por 3 es 3w.'),
        alts: [
          no('Split now: w = 40 or w + 3 = 40', 'Separa ya: w = 40 o w + 3 = 40', 'The zero-product rule only works when the product is 0, and here it is 40.', 'La regla del producto cero solo vale si el producto es 0, y aquí es 40.'),
          no('Distribute only to w: w² + 3 = 40', 'Distribuye solo a w: w² + 3 = 40', 'w multiplies both terms inside the bracket: w · w + w · 3 = w² + 3w.', 'w multiplica los dos términos del paréntesis: w · w + w · 3 = w² + 3w.'),
        ],
      },
      {
        op: 'both', do: L('Subtract 40 from both sides', 'Resta 40 a ambos lados'), sym: '−40', focus: '40', math: 'w² + 3w − 40 = 0',
        why: L('Get 0 on one side, so the factors can be set to 0.', 'Deja 0 en un lado para poder igualar los factores a 0.'),
        alts: [
          no('Divide both sides by w', 'Divide ambos lados entre w', 'That gives w + 3 = 40/w, with w still on both sides: no closer.', 'Eso da w + 3 = 40/w, con w aún en ambos lados: no te acerca.'),
          no('Add 40 to both sides: w² + 3w + 40 = 0', 'Suma 40 a ambos lados: w² + 3w + 40 = 0', 'Adding 40 makes the right side 80, not 0; subtract 40 from both sides.', 'Sumar 40 deja 80 a la derecha, no 0; resta 40 a ambos lados.'),
        ],
      },
      {
        op: 'factor', do: L('Factor the left side', 'Factoriza el lado izquierdo'), focus: 'w² + 3w − 40', math: '(w + 8)(w − 5) = 0',
        why: L('8 and −5 multiply to −40 and add to 3.', '8 y −5 multiplicados dan −40 y sumados dan 3.'),
        alts: [
          no('Factor as (w − 8)(w + 5)', 'Factoriza como (w − 8)(w + 5)', 'Those add to −3, which gives −3w. You need +3: 8 and −5.', 'Esos suman −3, lo que da −3w. Necesitas +3: 8 y −5.'),
          no('Factor as (w + 10)(w − 4)', 'Factoriza como (w + 10)(w − 4)', '10 and −4 have product −40, but their sum is 6, not 3.', '10 y −4 tienen producto −40, pero su suma es 6, no 3.'),
        ],
      },
      {
        op: 'split', do: EACH_FACTOR, focus: '(w + 8)(w − 5)', math: 'w = −8 | w = 5', why: ZERO_RULE,
        alts: [
          no('Take w = 8 and w = −5', 'Toma w = 8 y w = −5', 'w + 8 = 0 gives w = −8, and w − 5 = 0 gives w = 5: each sign flips.', 'w + 8 = 0 da w = −8, y w − 5 = 0 da w = 5: cada signo cambia.'),
          no('Skip w + 8 = 0 and solve only w − 5 = 0', 'Salta w + 8 = 0 y resuelve solo w − 5 = 0', 'Solve both branches first, then inspect both solutions against the geometry context.', 'Resuelve primero ambas ramas y luego revisa las dos soluciones en el contexto geométrico.'),
        ],
      },
      {
        op: 'rewrite', do: L('Keep the answer that fits the problem', 'Quédate con la respuesta que encaja con el problema'), math: 'w = 5',
        why: L('A width cannot be negative, so w = −8 is rejected.', 'Un ancho no puede ser negativo, así que w = −8 se descarta.'),
        scene: RECT113('5', '25', '15'),
        alts: [
          no('Keep w = −8 as well', 'Quédate también con w = −8', '−8 solves the equation, but no rectangle has a side of −8 m.', '−8 resuelve la ecuación, pero ningún rectángulo tiene un lado de −8 m.'),
          no('Flip −8 to +8 and report w = 8', 'Cambia −8 a +8 y da w = 8', '8 does not solve the equation: 8(8 + 3) = 88, not 40; only w = 5 fits.', '8 no resuelve la ecuación: 8(8 + 3) = 88, no 40; solo w = 5 sirve.'),
        ],
      },
    ],
    check: { math: '5(5 + 3) = 40', why: L('5 m wide and 8 m long: 5 · 8 = 40 m².', '5 m de ancho y 8 m de largo: 5 · 8 = 40 m².') },
    answer: L('The width is 5 m, and the length 8 m.', 'El ancho es 5 m, y el largo 8 m.'),
  },
]
const FIG113: Lesson['figure'] = {
  scene: plane([-7, 4], [-14, 6], { fns: [{ f: { type: 'factored', a: 1, p: -5, q: 2 }, label: 'y = (x + 5)(x − 2)' }], points: [{ x: -5, y: 0, label: '−5', tone: 'accent' }, { x: 2, y: 0, label: '2', tone: 'accent' }] }),
  caption: L('y = x² + 3x − 10 is (x + 5)(x − 2). It meets the x-axis where a factor is 0: at x = −5 and x = 2.', 'y = x² + 3x − 10 es (x + 5)(x − 2). Corta el eje x donde un factor vale 0: en x = −5 y x = 2.'),
}

/* 11.4: maximum and minimum problems */
const H114 = quad(-5, 20, 1)
const P114 = (more: Omit<PlaneScene, 'kind' | 'x' | 'y' | 'fns' | 'yScale'> = {}) => plane([0, 5], [0, 25], { yScale: 5, fns: [{ f: H114, from: 0, to: 4.05 }], ...more })
const A114 = { type: 'factored', a: -1, p: 0, q: 20 } as const
const P114b = (more: Omit<PlaneScene, 'kind' | 'x' | 'y' | 'yScale'> = {}) => plane([0, 20], [0, 110], { yScale: 20, ...more })
const R114 = { type: 'factored', a: -10, p: 0, q: 20 } as const
const P114c = (more: Omit<PlaneScene, 'kind' | 'x' | 'y' | 'fns' | 'yScale'> = {}) => plane([0, 20], [0, 1100], { yScale: 200, fns: [{ f: R114, label: 'R = p(200 − 10p)' }], ...more })
const TOP: LText = L('Take the midpoint of the zeros', 'Toma el punto medio de los ceros')
const EX114: Example[] = [
  {
    title: L('A ball is h = −5t² + 20t + 1 metres high after t seconds. When is it highest?', 'Una pelota está a h = −5t² + 20t + 1 metros de altura a los t segundos. ¿Cuándo está más alta?'),
    start: 'h = −5t² + 20t + 1',
    scene: P114(),
    steps: [
      {
        op: 'substitute', do: L('Find the time of the top: t = −b/(2a)', 'Halla el momento de la cima: t = −b/(2a)'), focus: '−5t² + 20t', math: 't = −20/(−10) = 2',
        why: L('a = −5 is negative, so the vertex is the highest point, and it is at t = −b/(2a).', 'a = −5 es negativo, así que el vértice es el punto más alto, y está en t = −b/(2a).'),
        scene: P114({ trace: { f: H114, x: 2 }, segments: [{ from: [2, 0], to: [2, 21], tone: 'muted' }] }),
        alts: [
          no('Use 2a = 10', 'Usa 2a = 10', 'a is −5, so 2a = −10. −20/10 = −2 would be a time before the throw.', 'a es −5, así que 2a = −10. −20/10 = −2 sería un momento antes del lanzamiento.'),
          no('Divide by a instead of 2a: t = −20/(−5) = 4', 'Divide entre a en vez de 2a: t = −20/(−5) = 4', 'The vertex formula is t = −b/(2a); forgetting the factor 2 doubles the peak time to 4 s.', 'La fórmula del vértice es t = −b/(2a); olvidar el factor 2 duplica el tiempo de cima a 4 s.'),
        ],
      },
      {
        op: 'evaluate', do: L('Put t = 2 into h', 'Pon t = 2 en h'), focus: '2', math: 'h = −20 + 40 + 1 = 21',
        why: L('−5 · 2² = −20 (square first, then multiply), and 20 · 2 = 40.', '−5 · 2² = −20 (primero el cuadrado, luego la multiplicación), y 20 · 2 = 40.'),
        scene: P114({ trace: { f: H114, x: 2 }, segments: [{ from: [2, 0], to: [2, 21], tone: 'muted' }], points: [{ x: 2, y: 21, label: '(2, 21)' }] }),
        alts: [
          no('Work out −5 · 2² as 100', 'Calcula −5 · 2² como 100', 'Only the 2 is squared: 2² = 4 and −5 · 4 = −20. (−5 · 2)² = 100 squares the −5 too.', 'Solo el 2 va al cuadrado: 2² = 4 y −5 · 4 = −20. (−5 · 2)² = 100 eleva también el −5.'),
          no('Drop the constant + 1 and get h = 20', 'Omite la constante + 1 y obtén h = 20', 'The ball starts at height 1 m, so include + 1: −20 + 40 + 1 = 21 m.', 'La pelota parte de 1 m de altura, así que incluye + 1: −20 + 40 + 1 = 21 m.'),
        ],
      },
      {
        op: 'rewrite', do: L('Answer the question', 'Responde a la pregunta'), math: 't = 2, h = 21',
        why: L('The vertex (2, 21) says the ball is highest, 21 m up, after 2 s.', 'El vértice (2, 21) dice que la pelota está más alta, a 21 m, a los 2 s.'),
        alts: [
          no('Answer 2 m', 'Responde 2 m', '2 is the time, in seconds; the height is the h-value, 21 m.', '2 es el tiempo, en segundos; la altura es el valor de h, 21 m.'),
          no('Answer after 21 s', 'Responde a los 21 s', '21 is the maximum height in metres; the time of the peak is t = 2 s.', '21 es la altura máxima en metros; el tiempo de la cima es t = 2 s.'),
        ],
      },
    ],
    check: { math: '21 = −5(2)² + 20(2) + 1', why: L('−20 + 40 + 1 = 21: the point (2, 21) is on the curve.', '−20 + 40 + 1 = 21: el punto (2, 21) está en la curva.') },
    answer: L('The ball is highest after 2 s, 21 m up.', 'La pelota está más alta a los 2 s, a 21 m.'),
  },
  {
    title: L('40 m of fence goes round a rectangle. Which width gives the most area?', 'Con 40 m de valla se rodea un rectángulo. ¿Qué ancho da la mayor área?'),
    start: '2w + 2l = 40',
    scene: P114b(),
    steps: [
      {
        op: 'both', do: L('Divide both sides by 2', 'Divide ambos lados entre 2'), sym: '÷2', focus: '2w + 2l', math: 'w + l = 20',
        why: L('Half of the fence is one width plus one length.', 'La mitad de la valla es un ancho más un largo.'),
        alts: [
          no('Divide only 2w by 2', 'Divide solo 2w entre 2', 'Every term must be divided: 2w + 2l = 40 becomes w + l = 20.', 'Hay que dividir cada término: 2w + 2l = 40 pasa a w + l = 20.'),
          no('Divide the left side by 2 only: w + l = 40', 'Divide solo la izquierda entre 2: w + l = 40', '40 must be divided by 2 as well: half of 40 m of fence is 20 m.', 'También hay que dividir 40 entre 2: la mitad de 40 m de valla es 20 m.'),
        ],
      },
      {
        op: 'both', do: L('Subtract w from both sides', 'Resta w a ambos lados'), sym: '−w', focus: 'w', math: 'l = 20 − w',
        why: L('Writing the length in terms of w leaves one variable.', 'Escribir el largo en función de w deja una sola variable.'),
        alts: [
          no('Write l = w − 20', 'Escribe l = w − 20', 'Taking w from both sides of w + l = 20 leaves 20 − w; with subtraction the order matters.', 'Quitar w a ambos lados de w + l = 20 deja 20 − w; en la resta el orden importa.'),
          no('Divide by w: l = 20/w', 'Divide entre w: l = 20/w', 'w is added to l, not multiplied by it, so subtract w from both sides.', 'w se suma a l, no lo multiplica, así que resta w a ambos lados.'),
        ],
      },
      {
        op: 'substitute', do: L('Write the area A = w · l', 'Escribe el área A = w · l'), focus: '20 − w', math: 'A = w(20 − w)',
        why: L('Area is width times length, and the length is 20 − w.', 'El área es ancho por largo, y el largo es 20 − w.'),
        scene: P114b({ fns: [{ f: A114, label: 'A = w(20 − w)' }], points: [{ x: 0, y: 0, tone: 'accent' }, { x: 20, y: 0, tone: 'accent' }] }),
        alts: [
          no('Use A = 2w + 2l', 'Usa A = 2w + 2l', 'That is the perimeter, the fence. Area is width times length.', 'Ese es el perímetro, la valla. El área es ancho por largo.'),
          no('Write A = w(40 − w)', 'Escribe A = w(40 − w)', '40 is the full perimeter 2w + 2l; one length is 20 − w, not 40 − w.', '40 es el perímetro entero 2w + 2l; un largo es 20 − w, no 40 − w.'),
        ],
      },
      {
        op: 'evaluate', do: TOP, math: 'w = (0 + 20)/2 = 10',
        why: L('A is 0 when w = 0 or w = 20, and the parabola peaks halfway between.', 'A vale 0 cuando w = 0 o w = 20, y la parábola tiene su cima a medio camino.'),
        scene: P114b({ fns: [{ f: A114, label: 'A = w(20 − w)' }], points: [{ x: 0, y: 0, tone: 'accent' }, { x: 20, y: 0, tone: 'accent' }], trace: { f: A114, x: 10 } }),
        alts: [
          no('Take w = 20, the biggest width', 'Toma w = 20, el mayor ancho', 'A width of 20 leaves a length of 0: no area at all.', 'Un ancho de 20 deja un largo de 0: nada de área.'),
          no('Take w = 40/2 = 20 from the full perimeter', 'Toma w = 40/2 = 20 del perímetro total', 'The zeros of A = w(20 − w) are 0 and 20, so the midpoint is (0 + 20)/2 = 10.', 'Los ceros de A = w(20 − w) son 0 y 20, así que el punto medio es (0 + 20)/2 = 10.'),
        ],
      },
      {
        op: 'evaluate', do: L('Work out the area at w = 10', 'Calcula el área en w = 10'), focus: '10', math: 'A = 10(20 − 10) = 100',
        why: L('The best rectangle is a 10 m by 10 m square.', 'El mejor rectángulo es un cuadrado de 10 m por 10 m.'),
        scene: P114b({ fns: [{ f: A114, label: 'A = w(20 − w)' }], trace: { f: A114, x: 10 }, points: [{ x: 10, y: 100, label: '(10, 100)' }] }),
        alts: [
          no('Answer 10 m²', 'Responde 10 m²', '10 is the width; the area is 10 · 10 = 100 m².', '10 es el ancho; el área es 10 · 10 = 100 m².'),
          no('Multiply 10 by 20 to get 200 m²', 'Multiplica 10 por 20 para obtener 200 m²', 'The length is 20 − w = 20 − 10 = 10 m, not 20 m, so the area is 10 · 10 = 100 m².', 'El largo es 20 − w = 20 − 10 = 10 m, no 20 m, así que el área es 10 · 10 = 100 m².'),
        ],
      },
    ],
    check: { math: '2(10) + 2(10) = 40', why: L('A 10 by 10 square uses exactly the 40 m of fence.', 'Un cuadrado de 10 por 10 usa justo los 40 m de valla.') },
    answer: L('A width of 10 m: a 10 m square, with area 100 m².', 'Un ancho de 10 m: un cuadrado de 10 m, con 100 m² de área.'),
  },
  {
    title: L('At price p, revenue is R = p(200 − 10p). Which price earns the most?', 'Con el precio p, los ingresos son R = p(200 − 10p). ¿Qué precio da más?'),
    start: 'R = p(200 − 10p)',
    scene: P114c(),
    steps: [
      {
        op: 'split', do: L('Find the zeros, where R = 0', 'Halla los ceros, donde R = 0'), focus: 'p(200 − 10p)', math: 'p = 0 | p = 20',
        why: L('R = 0 when p = 0 or when 200 − 10p = 0, which is p = 20.', 'R = 0 cuando p = 0 o cuando 200 − 10p = 0, es decir p = 20.'),
        scene: P114c({ points: [{ x: 0, y: 0, tone: 'accent' }, { x: 20, y: 0, label: '20', tone: 'accent' }] }),
        alts: [
          no('Expand and use −b/(2a)', 'Desarrolla y usa −b/(2a)', 'That works too (−200/(−20) = 10), but the factored form already shows the zeros.', 'También sirve (−200/(−20) = 10), pero la forma factorizada ya muestra los ceros.'),
          no('Take p = 200 as a zero', 'Toma p = 200 como cero', '200 − 10p = 0 means 10p = 200, so p = 20.', '200 − 10p = 0 significa 10p = 200, así que p = 20.'),
        ],
      },
      {
        op: 'evaluate', do: TOP, math: 'p = (0 + 20)/2 = 10',
        why: L('The parabola opens down and peaks halfway between its zeros.', 'La parábola abre hacia abajo y tiene su cima a medio camino entre sus ceros.'),
        scene: P114c({ points: [{ x: 0, y: 0, tone: 'accent' }, { x: 20, y: 0, label: '20', tone: 'accent' }], trace: { f: R114, x: 10 } }),
        alts: [
          no('Take p = 100, half of 200', 'Toma p = 100, la mitad de 200', '200 is not a zero of R; the zeros are 0 and 20, so the middle is 10.', '200 no es un cero de R; los ceros son 0 y 20, así que el medio es 10.'),
          no('Pick p = 20, the highest price', 'Elige p = 20, el precio más alto', 'At p = 20 nobody buys: 200 − 10(20) = 0, so revenue drops to 0.', 'A p = 20 nadie compra: 200 − 10(20) = 0, así que los ingresos caen a 0.'),
        ],
      },
      {
        op: 'evaluate', do: L('Work out R at p = 10', 'Calcula R en p = 10'), focus: '10', math: 'R = 10(200 − 100) = 1000',
        why: L('10p is 10 · 10 = 100, so R = 10 · 100.', '10p es 10 · 10 = 100, así que R = 10 · 100.'),
        scene: P114c({ trace: { f: R114, x: 10 }, points: [{ x: 10, y: 1000, label: '(10, 1000)' }] }),
        alts: [
          no('Write R = 10(200 − 10)', 'Escribe R = 10(200 − 10)', '10p means 10 times p: 10 · 10 = 100, not 10.', '10p significa 10 por p: 10 · 10 = 100, no 10.'),
          no('Answer that the best price is 1000', 'Responde que el mejor precio es 1000', '1000 is the maximum revenue R; the price that earns it is p = 10.', '1000 son los ingresos máximos R; el precio que los logra es p = 10.'),
        ],
      },
    ],
    check: { math: '1000 = 10(200 − 10 · 10)', why: L('200 − 100 = 100, and 10 · 100 = 1000.', '200 − 100 = 100, y 10 · 100 = 1000.') },
    answer: L('A price of 10 earns the most: 1000.', 'Un precio de 10 da los mayores ingresos: 1000.'),
  },
]
const FIG114: Lesson['figure'] = {
  scene: P114b({ fns: [{ f: A114, label: 'A = w(20 − w)' }], trace: { f: A114, x: 10 }, points: [{ x: 10, y: 100, label: '(10, 100)' }] }),
  caption: L('Each width w gives a rectangle of area w(20 − w). The curve peaks at w = 10: the 10 by 10 square, 100 m².', 'Cada ancho w da un rectángulo de área w(20 − w). La curva llega a su cima en w = 10: el cuadrado de 10 por 10, 100 m².'),
}

export const U11: Unit = {
  id: 'u11',
  title: L('Quadratic Functions', 'Funciones cuadráticas'),
  summary: L('Parabolas, vertex form, zeros by factoring, and maximum and minimum problems.', 'Parábolas, forma de vértice, ceros por factorización, y problemas de máximos y mínimos.'),
  lessons: [
    {
      id: '11.1', unitId: 'u11', skill: 'quadratic-graphs', minutes: 14,
      examples: EX111, figure: FIG111,
      title: L('Parabolas & Their Features', 'La parábola y sus elementos'),
      objective: L('Identify a parabola’s vertex, axis of symmetry, zeros, y-intercept and direction.', 'Identificar el vértice, el eje de simetría, los ceros, la intersección con el eje y y la dirección de una parábola.'),
      teach: [
        L('A quadratic function y = ax² + bx + c draws a symmetric U-shaped curve called a parabola. The simplest parabola, y = x², passes through (−2, 4), (−1, 1), (0, 0), (1, 1), and (2, 4): every height on the left mirrors the exact same height on the right across a vertical line — the axis of symmetry — running straight through its turning point, the vertex.',
          'Una función cuadrática y = ax² + bx + c dibuja una curva simétrica en forma de U llamada parábola. La parábola más simple, y = x², pasa por (−2, 4), (−1, 1), (0, 0), (1, 1) y (2, 4): cada altura a la izquierda se refleja igual a la derecha respecto a una recta vertical — el eje de simetría — que pasa justo por su punto de giro, el vértice.'),
        L('Each coefficient in y = ax² + bx + c shows up directly on the graph. The sign of a sets the direction: a > 0 opens up (vertex is a minimum) and a < 0 opens down (vertex is a maximum). Setting x = 0 leaves y = c, so (0, c) is always the y-intercept. Together with a, b shifts the axis horizontally via x = −b/(2a) — when b = 0, the vertex sits right on the y-axis.',
          'Cada coeficiente en y = ax² + bx + c se ve directamente en la gráfica. El signo de a fija la dirección: a > 0 abre hacia arriba (vértice mínimo) y a < 0 abre hacia abajo (vértice máximo). Poner x = 0 deja y = c, así que (0, c) es siempre la intersección con el eje y. Junto con a, b desplaza el eje en horizontal mediante x = −b/(2a): si b = 0, el vértice cae justo sobre el eje y.'),
        L('Whenever you know two equal-height points — such as x-intercepts r₁ and r₂, or a matching pair like (−2, −3) and (0, −3) — use the midpoint symmetry shortcut: the vertex sits halfway at x = (r₁ + r₂)/2. Otherwise compute x = −b/(2a), then plug that x back in for the vertex y-coordinate: in y = x² − 4x + 3, x = −(−4)/2 = 2 and y(2) = 4 − 8 + 3 = −1, placing the vertex at (2, −1).',
          'Cuando conozcas dos puntos a igual altura — como los ceros r₁ y r₂, o una pareja como (−2, −3) y (0, −3) — usa el atajo del punto medio por simetría: el vértice queda en medio, en x = (r₁ + r₂)/2. Si no, calcula x = −b/(2a) y sustituye esa x para la coordenada y: en y = x² − 4x + 3, x = −(−4)/2 = 2 e y(2) = 4 − 8 + 3 = −1, situando el vértice en (2, −1).'),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'diagram',
            title: L('Key features of y = x² − 4x + 3', 'Elementos clave de y = x² − 4x + 3'),
            variant: 'parabola-parts',
          },
        },
        {
          after: 2,
          graphic: {
            kind: 'ladder',
            title: L('Finding the axis and vertex of y = x² − 4x + 3', 'Hallar el eje y el vértice de y = x² − 4x + 3'),
            steps: [
              { parts: ['a = 1, b = −4, c = 3'], note: L('Read a, b, and c with their signs', 'Lee a, b y c con sus signos') },
              { parts: ['x', '−(−4) / (2 · 1)'], op: '÷2', note: L('Axis formula: x = −b/(2a)', 'Fórmula del eje: x = −b/(2a)') },
              { parts: ['x', '2'], note: L('Substitute x = 2 to find the y-coordinate', 'Sustituye x = 2 para hallar la coordenada y') },
              { parts: ['y', '2² − 4(2) + 3 = −1'], badge: { tone: 'good', text: L('Vertex (2, −1)', 'Vértice (2, −1)') } },
            ],
            check: L('Zeros are 1 and 3; halfway between them is (1 + 3)/2 = 2 ✓', 'Los ceros son 1 y 3; el punto medio es (1 + 3)/2 = 2 ✓'),
          },
        },
      ],
      keyPoints: [
        { label: L('Direction & min/max', 'Dirección y mín./máx.'), text: L('a > 0 opens up (vertex is a minimum); a < 0 opens down (vertex is a maximum).', 'a > 0 abre hacia arriba (vértice mínimo); a < 0 abre hacia abajo (vértice máximo).') },
        { label: L('y-intercept = c', 'Intercepto en y = c'), text: L('Substituting x = 0 eliminates every x-term, leaving (0, c) — keep its sign.', 'Sustituir x = 0 anula los términos con x y deja (0, c), con su signo.') },
        { label: L('Axis & midpoint shortcut', 'Eje y atajo del punto medio'), text: L('Use x = −b/(2a), or average any two equal-height points x = (r₁ + r₂)/2: halfway between −1 and 5 is x = 2.', 'Usa x = −b/(2a), o promedia dos puntos a igual altura x = (r₁ + r₂)/2: entre −1 y 5 está x = 2.') },
        { label: L('Vertex coordinates', 'Coordenadas del vértice'), text: L('The axis gives the x-coordinate; plug that x back into y = ax² + bx + c to get the y-coordinate.', 'El eje da la coordenada x; sustituye esa x en y = ax² + bx + c para hallar la coordenada y.') },
      ],
      watchOut: L('Do not drop the minus sign in x = −b/(2a) or in c. For y = x² + 8x + 1, b = 8 gives x = −8/2 = −4 (not +4); and for y = x² + 5x − 7, the y-intercept is −7, not 7.',
        'No olvides el signo menos en x = −b/(2a) ni en c. Para y = x² + 8x + 1, b = 8 da x = −8/2 = −4 (no +4); y para y = x² + 5x − 7, la intersección con el eje y es −7, no 7.'),
      callout: L('The vertex sits exactly halfway between the two zeros, so the axis is their average.', 'El vértice queda justo a medio camino entre los dos ceros, así que el eje es su promedio.'),
      interactive: {
        kind: 'graph',
        goal: L('Use the a, b and c sliders to match the target parabola: it opens down, has its vertex at (1, 4), crosses the x-axis at −1 and 3, and meets the y-axis at 3. The features panel shows what your curve is doing.',
          'Usa los controles a, b y c para igualar la parábola objetivo: abre hacia abajo, tiene el vértice en (1, 4), corta el eje x en −1 y 3, y corta el eje y en 3. El panel de elementos muestra lo que hace tu curva.'),
        hint: L('Set a first: a negative a opens down. Then c is the y-intercept, so c = 3. Last, move b until the axis x = −b/(2a) lands on x = 1.',
          'Ajusta primero a: una a negativa abre hacia abajo. Luego c es la intersección con el eje y, así que c = 3. Por último, mueve b hasta que el eje x = −b/(2a) caiga en x = 1.'),
        params: { mode: 'curve', target: { type: 'quad', a: -1, b: 2, c: 3 }, start: { type: 'quad', a: 1, b: 0, c: 0 }, sliders: ['a', 'b', 'c'] },
      },
      quiz: quiz('11.1', 'quadratic-graphs', [
        { q: ['Does y = −2x² + 3 open up or down, and what does its vertex give?', '¿y = −2x² + 3 abre hacia arriba o hacia abajo, y qué da su vértice?'],
          choices: [['Down, with a maximum', 'Hacia abajo, con un máximo'], ['Up, with a minimum', 'Hacia arriba, con un mínimo'], ['Down, with a minimum', 'Hacia abajo, con un mínimo'], ['Up, with a maximum', 'Hacia arriba, con un máximo']], answer: 0,
          why: ['The sign of a decides it: a = −2 is negative, so the parabola opens down and the vertex is its highest point, a maximum. The + 3 only lifts the curve; it does not flip it.',
            'Lo decide el signo de a: a = −2 es negativo, así que la parábola abre hacia abajo y el vértice es su punto más alto, un máximo. El + 3 solo sube la curva; no le da la vuelta.'] },
        { q: ['What is the y-intercept of y = x² + 5x − 7?', '¿Cuál es la intersección con el eje y de y = x² + 5x − 7?'],
          choices: ['−7', '7', '5', '1'], answer: 0,
          why: ['On the y-axis x = 0, so every x-term vanishes: y = 0 + 0 − 7 = −7. The y-intercept is c, sign included.',
            'En el eje y, x = 0, así que todos los términos con x desaparecen: y = 0 + 0 − 7 = −7. La intersección con el eje y es c, con su signo.'] },
        { q: ['Find the axis of symmetry of y = x² + 8x + 1.', 'Halla el eje de simetría de y = x² + 8x + 1.'],
          choices: ['x = −4', 'x = 4', 'x = −8', 'x = 1'], answer: 0,
          why: ['x = −b/(2a) = −8/2 = −4. Check the symmetry: y(−3) = 9 − 24 + 1 = −14 and y(−5) = 25 − 40 + 1 = −14 match.',
            'x = −b/(2a) = −8/2 = −4. Comprueba la simetría: y(−3) = 9 − 24 + 1 = −14 e y(−5) = 25 − 40 + 1 = −14 coinciden.'] },
        { q: ['A parabola crosses the x-axis at −1 and 5. What is its axis of symmetry?', 'Una parábola corta el eje x en −1 y 5. ¿Cuál es su eje de simetría?'],
          choices: ['x = 2', 'x = 3', 'x = 4', 'x = 6'], answer: 0,
          why: ['The axis sits halfway between the zeros, at their average: (−1 + 5)/2 = 4/2 = 2. The gap between the zeros is 6, and half of it, 3, is how far each zero is from the axis, not where the axis is.',
            'El eje está a medio camino entre los ceros, en su promedio: (−1 + 5)/2 = 4/2 = 2. La distancia entre los ceros es 6, y su mitad, 3, es lo que dista cada cero del eje, no dónde está el eje.'] },
        { q: ['Find the vertex of y = x² − 2x − 3.', 'Halla el vértice de y = x² − 2x − 3.'],
          choices: ['(1, −4)', '(−1, 0)', '(1, −3)', '(1, 0)'], answer: 0,
          why: ['The axis is x = −(−2)/2 = 1, and y(1) = 1 − 2 − 3 = −4, so the vertex is (1, −4). Check: y = (x + 1)(x − 3) has zeros −1 and 3, and 1 is halfway between them.',
            'El eje es x = −(−2)/2 = 1, e y(1) = 1 − 2 − 3 = −4, así que el vértice es (1, −4). Comprobación: y = (x + 1)(x − 3) tiene ceros −1 y 3, y 1 está a medio camino entre ellos.'] },
      ]),
    },
    {
      id: '11.2', unitId: 'u11', skill: 'vertex-form', minutes: 14,
      examples: EX112, figure: FIG112,
      title: L('Vertex Form & Transformations', 'Forma de vértice y transformaciones'),
      objective: L('Read and use y = a(x − h)² + k, and describe shifts, stretches and reflections.', 'Leer y usar y = a(x − h)² + k, y describir traslaciones, estiramientos y reflexiones.'),
      teach: [
        L('Vertex form writes a parabola as y = a(x − h)² + k so you can read its vertex (h, k) immediately without calculating −b/(2a). Think of it as moving the parent curve y = x²: h slides the graph left or right, and k slides it up or down.',
          'La forma de vértice escribe una parábola como y = a(x − h)² + k para que leas su vértice (h, k) al instante sin calcular −b/(2a). Piénsalo como mover la curva base y = x²: h desplaza la gráfica horizontalmente y k la desplaza verticalmente.'),
        L('Watch the sign inside the parentheses: because the form is (x − h), (x − 3)² shifts 3 units RIGHT (h = 3), whereas (x + 2)² = (x − (−2))² shifts 2 units LEFT (h = −2). The outside number k keeps its sign: +1 shifts up 1, and −7 shifts down 7.',
          'Vigila el signo dentro del paréntesis: como la forma lleva (x − h), (x − 3)² desplaza 3 unidades a la DERECHA (h = 3), mientras que (x + 2)² = (x − (−2))² desplaza 2 unidades a la IZQUIERDA (h = −2). El número exterior k conserva su signo: +1 sube 1 y −7 baja 7.'),
        L('The factor a controls steepness and direction: |a| > 1 makes the parabola narrower than y = x², 0 < |a| < 1 makes it wider, and a < 0 flips it upside down. To find a from the vertex and one extra point, substitute that point into y = a(x − h)² + k and solve for a; to return to standard form, expand the square and simplify.',
          'El factor a controla la abertura y dirección: |a| > 1 hace la parábola más estrecha que y = x², 0 < |a| < 1 la ensancha, y a < 0 la invierte. Para hallar a con el vértice y otro punto, sustituye ese punto en y = a(x − h)² + k y despeja a; para volver a forma estándar, desarrolla el cuadrado y simplifica.'),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'diagram',
            title: L('Anatomy of vertex form: y = a(x − h)² + k', 'Anatomía de la forma de vértice: y = a(x − h)² + k'),
            variant: 'vertex-shift',
          },
        },
        {
          after: 1,
          graphic: {
            kind: 'scene',
            title: L('Shifting, stretching, and flipping y = x²', 'Desplazar, estrechar e invertir y = x²'),
            frames: [
              {
                scene: plane([-4, 6], [-2, 8], { fns: [{ f: PARENT, label: 'y = x²' }], points: [{ x: 0, y: 0, label: '(0, 0)', tone: 'accent' }] }),
                caption: L('Start with the parent parabola y = x², vertex at (0, 0).', 'Empieza con la parábola base y = x², vértice en (0, 0).'),
              },
              {
                scene: plane([-4, 6], [-2, 8], { fns: [{ f: PARENT, ghost: true }, { f: { type: 'vertex', a: 1, h: 3, k: 2 }, label: 'y = (x − 3)² + 2' }],
                  points: [{ x: 3, y: 2, label: '(3, 2)', tone: 'accent2' }] }),
                caption: L('(x − 3)² + 2 slides 3 right and 2 up → vertex (3, 2).', '(x − 3)² + 2 mueve 3 a la derecha y 2 arriba → vértice (3, 2).'),
              },
              {
                scene: plane([-4, 6], [-2, 8], { fns: [{ f: PARENT, ghost: true }, { f: { type: 'vertex', a: -2, h: -1, k: 5 }, from: -3.2, to: 1.2 }],
                  points: [{ x: -1, y: 5, label: '(−1, 5)', tone: 'accent2' }] }),
                caption: L('−2(x + 1)² + 5 moves 1 left, 5 up, flips down, and narrows.', '−2(x + 1)² + 5 mueve 1 a la izquierda, 5 arriba, invierte y estrecha.'),
              },
            ],
          },
        },
        {
          after: 2,
          graphic: {
            kind: 'ladder',
            title: L('Expanding vertex form back to standard form', 'Pasar de forma de vértice a forma estándar'),
            steps: [
              { parts: ['y', '(x − 3)² + 2'], note: L('Expand (x − 3)² = x² − 6x + 9 first', 'Desarrolla primero (x − 3)² = x² − 6x + 9') },
              { parts: ['y', 'x² − 6x + 9 + 2'], op: '9 + 2', note: L('Combine the constant terms', 'Combina los términos constantes') },
              { parts: ['y', 'x² − 6x + 11'], badge: { tone: 'good', text: L('Standard form', 'Forma estándar') } },
            ],
          },
        },
      ],
      keyPoints: [
        { label: L('Vertex (h, k)', 'Vértice (h, k)'), text: L('Flip the sign inside the parentheses for h, and keep the sign outside for k: y = (x + 2)² − 7 has vertex (−2, −7).', 'Invierte el signo dentro del paréntesis para h y mantén el de fuera para k: y = (x + 2)² − 7 tiene vértice (−2, −7).') },
        { label: L('Width & reflection', 'Abertura y reflexión'), text: L('a = 3 makes y = 3x² narrower than y = x²; a = 0.5 makes it wider; a < 0 flips it down.', 'a = 3 hace y = 3x² más estrecha que y = x²; a = 0.5 la ensancha; a < 0 la invierte.') },
        { label: L('Find a from a point', 'Hallar a con un punto'), text: L('Substitute the vertex (h, k) and one point (x, y) into y = a(x − h)² + k, then solve for a.', 'Sustituye el vértice (h, k) y un punto (x, y) en y = a(x − h)² + k y despeja a.') },
        { label: L('Works for other graphs', 'Sirve en otras gráficas'), text: L('The exact same shift rules apply to absolute value V-graphs: y = a|x − h| + k.', 'Las mismas reglas de traslación valen para la V del valor absoluto: y = a|x − h| + k.') },
      ],
      watchOut: L('Do not shift right when you see a plus sign inside the parentheses. Shifting y = x² left 5 and down 3 puts h = −5, so x − (−5) becomes (x + 5): y = (x + 5)² − 3, not (x − 5)² − 3.',
        'No desplaces a la derecha al ver un signo más dentro del paréntesis. Mover y = x² 5 a la izquierda y 3 abajo fija h = −5, así que x − (−5) pasa a (x + 5): y = (x + 5)² − 3, no (x − 5)² − 3.'),
      callout: L('y = (x + 4)² moves left, not right: its vertex is at x = −4.', 'y = (x + 4)² se mueve a la izquierda, no a la derecha: su vértice está en x = −4.'),
      interactive: {
        kind: 'graph',
        goal: L('Drag the vertex and set a so that your parabola matches the target, y = −2(x + 1)² + 5.', 'Arrastra el vértice y ajusta a para que tu parábola coincida con la objetivo, y = −2(x + 1)² + 5.'),
        hint: L('The vertex is (h, k) = (−1, 5): x + 1 means 1 to the left. Then a = −2: the minus flips it, and the 2 makes it narrower.', 'El vértice es (h, k) = (−1, 5): x + 1 significa 1 a la izquierda. Luego a = −2: el signo menos le da la vuelta y el 2 la estrecha.'),
        params: { mode: 'curve', target: { type: 'vertex', a: -2, h: -1, k: 5 }, start: { type: 'vertex', a: 1, h: 0, k: 0 }, sliders: ['a', 'h', 'k'] },
      },
      quiz: quiz('11.2', 'vertex-form', [
        { q: ['What is the vertex of y = (x − 4)² + 1?', '¿Cuál es el vértice de y = (x − 4)² + 1?'],
          choices: ['(4, 1)', '(−4, 1)', '(1, 4)', '(4, −1)'], answer: 0,
          why: ['Match it with y = a(x − h)² + k: h = 4 and k = 1, so the vertex is (4, 1). The minus in (x − 4) belongs to the form; h itself is 4.',
            'Compárala con y = a(x − h)² + k: h = 4 y k = 1, así que el vértice es (4, 1). El signo menos de (x − 4) es parte de la forma; h vale 4.'] },
        { q: ['What is the vertex of y = (x + 2)² − 7?', '¿Cuál es el vértice de y = (x + 2)² − 7?'],
          choices: ['(−2, −7)', '(2, −7)', '(−2, 7)', '(2, 7)'], answer: 0,
          why: ['x + 2 is x − (−2), so h = −2, and k = −7. The vertex is (−2, −7): y = x² moved 2 left and 7 down.',
            'x + 2 es x − (−2), así que h = −2, y k = −7. El vértice es (−2, −7): y = x² desplazada 2 a la izquierda y 7 hacia abajo.'] },
        { q: ['Move y = x² 5 units left and 3 units down. What is the new equation?', 'Desplaza y = x² 5 unidades a la izquierda y 3 hacia abajo. ¿Cuál es la nueva ecuación?'],
          choices: ['y = (x + 5)² − 3', 'y = (x − 5)² − 3', 'y = (x + 3)² − 5', 'y = (x − 5)² + 3'], answer: 0,
          why: ['Left 5 puts the vertex at x = −5, so the bracket is x − (−5) = x + 5. Down 3 means k = −3. Together: y = (x + 5)² − 3, with vertex (−5, −3).',
            '5 a la izquierda pone el vértice en x = −5, así que el paréntesis es x − (−5) = x + 5. 3 hacia abajo significa k = −3. Juntos: y = (x + 5)² − 3, con vértice (−5, −3).'] },
        { q: ['Which of these parabolas is narrower than y = x²?', '¿Cuál de estas parábolas es más estrecha que y = x²?'],
          choices: ['y = 3x²', 'y = 0.5x²', 'y = x² + 3', 'y = (x − 3)²'], answer: 0,
          why: ['a = 3 stretches every height by 3, so the curve climbs faster and looks narrower: at x = 1 it is already at 3, where y = x² is at 1. a = 0.5 makes it wider, and + 3 or x − 3 only move the graph without changing its shape.',
            'a = 3 multiplica cada altura por 3, así que la curva sube más rápido y se ve más estrecha: en x = 1 ya está en 3, donde y = x² está en 1. a = 0.5 la ensancha, y + 3 o x − 3 solo mueven la gráfica sin cambiar su forma.'] },
        { q: ['A parabola has vertex (2, −3) and passes through (3, −1). What is a in y = a(x − 2)² − 3?', 'Una parábola tiene vértice (2, −3) y pasa por (3, −1). ¿Cuánto vale a en y = a(x − 2)² − 3?'],
          choices: ['2', '−1', '−4', '1'], answer: 0,
          why: ['Put the point (3, −1) into the equation: −1 = a(3 − 2)² − 3 = a − 3. Add 3 to both sides: a = 2. Check: 2(1)² − 3 = −1.',
            'Sustituye el punto (3, −1) en la ecuación: −1 = a(3 − 2)² − 3 = a − 3. Suma 3 a ambos lados: a = 2. Comprobación: 2(1)² − 3 = −1.'] },
      ]),
    },
    {
      id: '11.3', unitId: 'u11', skill: 'solve-by-factoring', minutes: 14,
      examples: EX113, figure: FIG113,
      title: L('Zeros: Solving by Factoring', 'Ceros: resolver factorizando'),
      objective: L('Solve quadratic equations by factoring with the zero product property, and connect the solutions to x-intercepts.', 'Resolver ecuaciones cuadráticas factorizando con la propiedad del producto cero, y relacionar las soluciones con los cortes con el eje x.'),
      teach: [
        L('The zero product property is simple and powerful: if two factors multiply to 0 (A·B = 0), at least one factor MUST be 0 (A = 0 or B = 0). That turns a factored quadratic like (x − 2)(x + 5) = 0 into two easy linear equations: x − 2 = 0 (x = 2) or x + 5 = 0 (x = −5). On the graph of y = (x − 2)(x + 5), those solutions are the x-intercepts (zeros) where y = 0.',
          'La propiedad del producto cero es sencilla y potente: si dos factores multiplicados dan 0 (A·B = 0), al menos uno DEBE valer 0 (A = 0 o B = 0). Eso convierte una cuadrática factorizada como (x − 2)(x + 5) = 0 en dos ecuaciones lineales fáciles: x − 2 = 0 (x = 2) o x + 5 = 0 (x = −5). En la gráfica de y = (x − 2)(x + 5), esas soluciones son los ceros donde y = 0.'),
        L('Because this property ONLY works when the product equals 0, first collect every term onto one side so ax² + bx + c = 0: in x² + 3x = 10, subtract 10 to get x² + 3x − 10 = 0, then factor (x + 5)(x − 2) = 0. Once in standard form, Vieta’s formulas give a huge shortcut: the sum of solutions is r₁ + r₂ = −b/a and their product is r₁ · r₂ = c/a. For 2x² − 7x + 3 = 0, the sum is 7/2 and the product is 3/2 in seconds, without factoring.',
          'Como esta propiedad SOLO funciona cuando el producto vale 0, reúne primero todos los términos en un lado para dejar ax² + bx + c = 0: en x² + 3x = 10, resta 10 para obtener x² + 3x − 10 = 0 y factoriza (x + 5)(x − 2) = 0. En forma estándar, las fórmulas de Vieta dan un gran atajo: la suma de soluciones es r₁ + r₂ = −b/a y su producto es r₁ · r₂ = c/a. En 2x² − 7x + 3 = 0, la suma es 7/2 y el producto es 3/2 en segundos, sin factorizar.'),
        L('Watch out for two real-world and algebraic traps. First, never divide both sides by x in an equation like x² = 4x — you would delete the valid root x = 0; instead subtract 4x and factor x(x − 4) = 0. Second, in geometry problems like a rug with area w(w + 4) = 45, check both roots and discard any negative length.',
          'Atención a dos trampas algebraicas y reales. Primero, nunca dividas ambos lados entre x en una ecuación como x² = 4x, porque borrarías la solución válida x = 0; resta 4x y factoriza x(x − 4) = 0. Segundo, en problemas de geometría como una alfombra con área w(w + 4) = 45, revisa ambas raíces y descarta cualquier longitud negativa.'),
      ],
      visuals: [
        {
          after: 1,
          graphic: {
            kind: 'ladder',
            title: L('Set equal to 0 first, then factor: x² + 3x = 10', 'Iguala a 0 primero y luego factoriza: x² + 3x = 10'),
            steps: [
              { parts: ['x² + 3x', '10'], op: '−10', note: L('Subtract 10 from both sides to make 0', 'Resta 10 a ambos lados para dejar 0') },
              { parts: ['x² + 3x − 10', '0'], note: L('Factor: 5 · (−2) = −10 and 5 − 2 = 3', 'Factoriza: 5 · (−2) = −10 y 5 − 2 = 3') },
              { parts: ['(x + 5)(x − 2)', '0'], note: L('Set each factor equal to 0', 'Iguala cada factor a 0') },
              { parts: ['x + 5 = 0  |  x − 2 = 0'], op: '−5 / +2' },
              { parts: ['x = −5  |  x = 2'], badge: { tone: 'good', text: L('2 zeros', '2 ceros') } },
            ],
            check: L('Check: (−5)² + 3(−5) = 10 and 2² + 3(2) = 10 ✓', 'Comprueba: (−5)² + 3(−5) = 10 y 2² + 3(2) = 10 ✓'),
          },
        },
        {
          after: 2,
          graphic: {
            kind: 'compare',
            title: L('Why you never divide both sides by x: x² = 4x', 'Por qué nunca divides ambos lados entre x: x² = 4x'),
            cols: [
              {
                heading: L('Factor out x (keeps all roots ✓)', 'Saca factor común x (conserva todo ✓)'),
                tone: 'good',
                steps: [
                  { parts: ['x²', '4x'], op: '−4x' },
                  { parts: ['x² − 4x', '0'] },
                  { parts: ['x(x − 4)', '0'] },
                  { parts: ['x = 0  |  x = 4'], badge: { tone: 'good', text: L('Both roots found', 'Ambas raíces') } },
                ],
                footer: L('Check x = 0: 0² = 4(0) ✓', 'Comprueba x = 0: 0² = 4(0) ✓'),
              },
              {
                heading: L('Divide by x (loses x = 0 ✗)', 'Dividir entre x (pierde x = 0 ✗)'),
                tone: 'bad',
                steps: [
                  { parts: ['x²', '4x'], op: '÷x' },
                  { parts: ['x', '4'], badge: { tone: 'bad', text: L('Missing x = 0!', '¡Falta x = 0!') } },
                ],
                footer: L('Dividing by x forbids x = 0.', 'Dividir entre x prohíbe x = 0.'),
              },
            ],
          },
        },
      ],
      keyPoints: [
        { label: L('Zero product & 0 first', 'Producto cero y 0 primero'), text: L('Collect every term onto one side to make 0 first; then A·B = 0 splits into A = 0 or B = 0 (opposite signs of the bracket constants).', 'Reúne primero todo en un lado para dejar 0; luego A·B = 0 se separa en A = 0 o B = 0 (signos opuestos a las constantes del paréntesis).') },
        { label: L('Vieta’s formulas', 'Fórmulas de Vieta'), text: L('In ax² + bx + c = 0, the sum of solutions is r₁ + r₂ = −b/a and their product is r₁ · r₂ = c/a — no factoring needed.', 'En ax² + bx + c = 0, la suma de soluciones es r₁ + r₂ = −b/a y su producto es r₁ · r₂ = c/a, sin factorizar.') },
        { label: L('Factor GCF x, never ÷x', 'Factoriza x, nunca ÷x'), text: L('Equations like x² = 9x rewrite as x(x − 9) = 0, giving both x = 0 and x = 9.', 'Ecuaciones como x² = 9x se escriben x(x − 9) = 0 y dan tanto x = 0 como x = 9.') },
        { label: L('Check context', 'Revisa el contexto'), text: L('Reject negative roots when solving for a physical length or time.', 'Descarta raíces negativas al buscar una longitud o un tiempo físico.') },
      ],
      watchOut: L('Do not read the solutions straight off the brackets without flipping signs. In (x − 3)(x + 8) = 0, solving x − 3 = 0 gives x = 3 and solving x + 8 = 0 gives x = −8 — not −3 and 8.',
        'No leas las soluciones directamente del paréntesis sin cambiar el signo. En (x − 3)(x + 8) = 0, resolver x − 3 = 0 da x = 3 y resolver x + 8 = 0 da x = −8, no −3 y 8.'),
      callout: L('Set the equation to 0 before you factor, and never divide both sides by x.', 'Iguala la ecuación a 0 antes de factorizar, y nunca dividas ambos lados entre x.'),
      interactive: {
        kind: 'graph',
        goal: L('Solve x² − 2x = 3 on the graph: drag the two zeros along the x-axis until your curve is y = x² − 2x − 3. Where it crosses the axis are the solutions.',
          'Resuelve x² − 2x = 3 en la gráfica: arrastra los dos ceros por el eje x hasta que tu curva sea y = x² − 2x − 3. Donde corta el eje están las soluciones.'),
        hint: L('First move the 3 across: x² − 2x − 3 = 0. Two numbers that multiply to −3 and add to −2 are −3 and 1, so (x − 3)(x + 1) = 0.',
          'Primero pasa el 3 al otro lado: x² − 2x − 3 = 0. Dos números que multiplicados dan −3 y sumados dan −2 son −3 y 1, así que (x − 3)(x + 1) = 0.'),
        params: { mode: 'curve', target: { type: 'factored', a: 1, p: -1, q: 3 }, start: { type: 'factored', a: 1, p: 0, q: 1 }, sliders: ['p', 'q'] },
      },
      quiz: quiz('11.3', 'solve-by-factoring', [
        { q: ['Solve (x − 3)(x + 8) = 0.', 'Resuelve (x − 3)(x + 8) = 0.'],
          choices: [['x = 3 or x = −8', 'x = 3 o x = −8'], ['x = −3 or x = 8', 'x = −3 o x = 8'], ['x = 3 or x = 8', 'x = 3 o x = 8'], 'x = −24'], answer: 0,
          why: ['Set each factor to 0: x − 3 = 0 gives x = 3, and x + 8 = 0 gives x = −8. Each solution has the opposite sign of the number in its bracket.',
            'Iguala cada factor a 0: x − 3 = 0 da x = 3, y x + 8 = 0 da x = −8. Cada solución tiene el signo contrario al número de su paréntesis.'] },
        { q: ['Solve x² + 5x + 6 = 0.', 'Resuelve x² + 5x + 6 = 0.'],
          choices: [['x = −2 or x = −3', 'x = −2 o x = −3'], ['x = 2 or x = 3', 'x = 2 o x = 3'], ['x = −1 or x = −6', 'x = −1 o x = −6'], ['x = −2 or x = 3', 'x = −2 o x = 3']], answer: 0,
          why: ['Two numbers that multiply to 6 and add to 5 are 2 and 3, so (x + 2)(x + 3) = 0 and x = −2 or x = −3. Check: (−2)² + 5(−2) + 6 = 4 − 10 + 6 = 0.',
            'Dos números que multiplicados dan 6 y sumados dan 5 son 2 y 3, así que (x + 2)(x + 3) = 0 y x = −2 o x = −3. Comprobación: (−2)² + 5(−2) + 6 = 4 − 10 + 6 = 0.'] },
        { q: ['Solve x² = 9x.', 'Resuelve x² = 9x.'],
          choices: [['x = 0 or x = 9', 'x = 0 o x = 9'], 'x = 9', ['x = 3 or x = −3', 'x = 3 o x = −3'], ['x = 0 or x = −9', 'x = 0 o x = −9']], answer: 0,
          why: ['Bring everything to one side: x² − 9x = 0. Factor out x: x(x − 9) = 0, so x = 0 or x = 9. Dividing by x would lose x = 0, which works: 0² = 9 · 0.',
            'Pasa todo a un lado: x² − 9x = 0. Saca factor común x: x(x − 9) = 0, así que x = 0 o x = 9. Dividir entre x perdería x = 0, que sí funciona: 0² = 9 · 0.'] },
        { q: ['Solve x² − 2x = 15.', 'Resuelve x² − 2x = 15.'],
          choices: [['x = 5 or x = −3', 'x = 5 o x = −3'], ['x = −5 or x = 3', 'x = −5 o x = 3'], ['x = 15 or x = 17', 'x = 15 o x = 17'], ['x = 3 or x = 5', 'x = 3 o x = 5']], answer: 0,
          why: ['First get 0 on one side: x² − 2x − 15 = 0. Two numbers that multiply to −15 and add to −2 are −5 and 3, so (x − 5)(x + 3) = 0 and x = 5 or x = −3. Check: 25 − 10 = 15 and 9 + 6 = 15.',
            'Primero deja 0 en un lado: x² − 2x − 15 = 0. Dos números que multiplicados dan −15 y sumados dan −2 son −5 y 3, así que (x − 5)(x + 3) = 0 y x = 5 o x = −3. Comprobación: 25 − 10 = 15 y 9 + 6 = 15.'] },
        { q: ['A rectangular rug is 4 m longer than it is wide, and its area is 45 m². How wide is it, in metres?', 'Una alfombra rectangular mide 4 m más de largo que de ancho, y su área es 45 m². ¿Cuánto mide de ancho, en metros?'],
          choices: ['5', '9', '−9', '11.25'], answer: 0,
          why: ['Call the width w, so the length is w + 4 and w(w + 4) = 45. Then w² + 4w − 45 = 0, which factors as (w + 9)(w − 5) = 0. A width cannot be −9, so w = 5 m, and the length is 9 m: 5 × 9 = 45.',
            'Llama w al ancho, así que el largo es w + 4 y w(w + 4) = 45. Entonces w² + 4w − 45 = 0, que se factoriza como (w + 9)(w − 5) = 0. Un ancho no puede ser −9, así que w = 5 m, y el largo es 9 m: 5 × 9 = 45.'] },
      ]),
    },
    {
      id: '11.4', unitId: 'u11', skill: 'quadratic-optimization', minutes: 15,
      examples: EX114, figure: FIG114,
      title: L('Maximum & Minimum Problems', 'Problemas de máximos y mínimos'),
      objective: L('Use the vertex to find the highest or lowest value in a situation.', 'Usar el vértice para hallar el valor más alto o más bajo en una situación.'),
      teach: [
        L('Whenever a real-world quantity follows a downward-opening parabola (a < 0), its greatest possible value sits at the vertex — and for an upward-opening parabola (a > 0), the vertex gives the lowest possible value. For a thrown ball at height h = −5t² + 20t + 1 metres after t seconds, t = −b/(2a) = −20/(−10) = 2 seconds gives the peak time, and substituting t = 2 gives the peak height h(2) = −20 + 40 + 1 = 21 m.',
          'Cuando una cantidad real sigue una parábola que abre hacia abajo (a < 0), su valor máximo está en el vértice; si abre hacia arriba (a > 0), el vértice da el mínimo. Para una pelota lanzada a altura h = −5t² + 20t + 1 metros tras t segundos, t = −b/(2a) = −20/(−10) = 2 segundos indica cuándo llega arriba, y sustituir t = 2 da la altura máxima h(2) = −20 + 40 + 1 = 21 m.'),
        L('When a quadratic starts in factored form, you do not even need to expand it first — just find the two zeros and average them to get the vertex’s x-coordinate! With 40 m of fence around a rectangle of width w, the length is 20 − w, so area A = w(20 − w) has zeros 0 and 20, peaking right halfway at w = 10 (a 10 × 10 square of area 100 m²).',
          'Cuando una cuadrática viene factorizada, ni siquiera necesitas desarrollarla primero: halla los dos ceros y promédialos para obtener la x del vértice. Con 40 m de valla para un rectángulo de ancho w, el largo es 20 − w, así que el área A = w(20 − w) tiene ceros 0 y 20, con cima justo en medio, en w = 10 (un cuadrado de 10 × 10 con área 100 m²).'),
        L('The same midpoint trick optimizes prices and revenue: if daily revenue at price p is R = p(200 − 10p), its zeros are p = 0 and p = 20, so the best price sits halfway at p = 10, earning R = 10 × 100 = 1000. Always check which coordinate of the vertex the question asks for: x tells WHEN or WHICH value is best, and y tells HOW MUCH the maximum or minimum is.',
          'El mismo truco del punto medio optimiza precios e ingresos: si los ingresos diarios a precio p son R = p(200 − 10p), sus ceros son p = 0 y p = 20, así que el mejor precio queda a mitad de camino en p = 10, ingresando R = 10 × 100 = 1000. Revisa siempre qué coordenada del vértice pide la pregunta: x dice CUÁNDO o CUÁL valor conviene, e y dice CUÁNTO vale el máximo o mínimo.'),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'scene',
            title: L('Two coordinates of the vertex: when (t) and how high (h)', 'Las dos coordenadas del vértice: cuándo (t) y qué altura (h)'),
            frames: [
              {
                scene: plane([0, 5], [0, 25], { yScale: 5, fns: [{ f: quad(-5, 20, 1), label: 'h = −5t² + 20t + 1' }], points: [{ x: 0, y: 1, label: '(0, 1)', tone: 'accent' }] }),
                caption: L('A ball leaves the hand at t = 0, h = 1 m, and arcs upward.', 'Una pelota sale de la mano en t = 0, h = 1 m, y sube en arco.'),
              },
              {
                scene: plane([0, 5], [0, 25], { yScale: 5, fns: [{ f: quad(-5, 20, 1), label: 'h = −5t² + 20t + 1' }], segments: [{ from: [2, 0], to: [2, 25], tone: 'muted' }], points: [{ x: 2, y: 21, tone: 'accent2' }] }),
                caption: L('Axis t = −20/(−10) = 2 s answers WHEN the ball peaks.', 'El eje t = −20/(−10) = 2 s responde CUÁNDO llega arriba.'),
              },
              {
                scene: plane([0, 5], [0, 25], { yScale: 5, fns: [{ f: quad(-5, 20, 1), label: 'h = −5t² + 20t + 1' }], trace: { f: quad(-5, 20, 1), x: 2 }, points: [{ x: 2, y: 21, label: '(2, 21)', tone: 'good' }] }),
                caption: L('h(2) = −5(4) + 40 + 1 = 21 m answers HOW HIGH it climbs.', 'h(2) = −5(4) + 40 + 1 = 21 m responde QUÉ ALTURA alcanza.'),
              },
            ],
          },
        },
        {
          after: 1,
          graphic: {
            kind: 'ladder',
            title: L('Midpoint shortcut for factored models: A = w(20 − w)', 'Atajo del punto medio en forma factorizada: A = w(20 − w)'),
            steps: [
              { parts: ['w(20 − w)', '0'], note: L('Find where the expression equals 0', 'Halla dónde la expresión vale 0') },
              { parts: ['w = 0  |  w = 20'], op: '÷2', note: L('Average the 2 zeros for the vertex x', 'Promedia los 2 ceros para la x del vértice') },
              { parts: ['w', '(0 + 20)/2 = 10'], note: L('Substitute w = 10 back into A', 'Sustituye w = 10 de vuelta en A') },
              { parts: ['A(10)', '10(20 − 10) = 100'], badge: { tone: 'good', text: L('Max area 100 m²', 'Área máx. 100 m²') } },
            ],
          },
        },
      ],
      keyPoints: [
        { label: L('Vertex = optimum', 'Vértice = óptimo'), text: L('A downward parabola (a < 0) reaches its maximum at the vertex; an upward one (a > 0) reaches its minimum.', 'Una parábola hacia abajo (a < 0) logra su máximo en el vértice; hacia arriba (a > 0), su mínimo.') },
        { label: L('Two ways to find x', 'Dos formas de hallar x'), text: L('Use x = −b/(2a) in standard form, or average the two zeros in factored form.', 'Usa x = −b/(2a) en forma estándar, o promedia los dos ceros en forma factorizada.') },
        { label: L('Plug back for y', 'Sustituye para hallar y'), text: L('Once you know x, evaluate the function at that x to find the maximum or minimum output.', 'Cuando conozcas x, evalúa la función en esa x para hallar la salida máxima o mínima.') },
        { label: L('Perimeter fence trick', 'Truco del perímetro'), text: L('Half the fence perimeter equals width + length: 60 m of fence means length = 30 − w, peaking at a 15 × 15 square.', 'La mitad de la valla es ancho + largo: 60 m de valla dan largo = 30 − w, máximo en un cuadrado de 15 × 15.') },
      ],
      watchOut: L('Do not answer with the x-coordinate when the question asks for the maximum value (y), or vice versa. For h = −5t² + 30t, t = 3 is WHEN the ball reaches the top, while h(3) = 45 m is HOW HIGH it gets.',
        'No respondas con la coordenada x cuando la pregunta pide el valor máximo (y), ni al revés. Para h = −5t² + 30t, t = 3 indica CUÁNDO llega arriba la pelota, mientras que h(3) = 45 m indica QUÉ ALTURA alcanza.'),
      callout: L('The vertex answers two questions: its x says when or which, and its y says how much.', 'El vértice responde dos preguntas: su x dice cuándo o cuál, y su y dice cuánto.'),
      interactive: {
        kind: 'graph',
        goal: L('40 m of fence makes a rectangle with area A = w(20 − w). On the graph, x is the width w and y is the area A. Slide the point along the curve to find the width that gives the largest area.', 'Con 40 m de valla se forma un rectángulo de área A = w(20 − w). En la gráfica, x es el ancho w e y es el área A. Desliza el punto por la curva hasta hallar el ancho que da el área máxima.'),
        hint: L('The curve is symmetric: its top is halfway between the zeros w = 0 and w = 20.', 'La curva es simétrica: su punto más alto está a medio camino entre los ceros w = 0 y w = 20.'),
        params: { mode: 'trace', f: { type: 'factored', a: -1, p: 0, q: 20 }, ask: 'max', panel: 'rectangle', x: [0, 20], y: [0, 110] },
      },
      quiz: quiz('11.4', 'quadratic-optimization', [
        { q: ['For a parabola that opens down, what does the vertex give?', 'En una parábola que abre hacia abajo, ¿qué da el vértice?'],
          choices: [['The maximum value', 'El valor máximo'], ['The minimum value', 'El valor mínimo'], ['The y-intercept', 'La intersección con el eje y'], ['A zero', 'Un cero']], answer: 0,
          why: ['Opening down, the curve rises to the vertex and falls after it, so the vertex is the highest point: the maximum. The y-intercept is c, and the zeros are where the height is 0.',
            'Al abrir hacia abajo, la curva sube hasta el vértice y baja después, así que el vértice es el punto más alto: el máximo. La intersección con el eje y es c, y los ceros son donde la altura vale 0.'] },
        { q: ['A ball is h = −5t² + 30t metres high after t seconds. After how many seconds is it highest?', 'Una pelota está a h = −5t² + 30t metros de altura a los t segundos. ¿A los cuántos segundos está más alta?'],
          choices: ['3', '6', '−3', '45'], answer: 0,
          why: ['t = −b/(2a) = −30/(−10) = 3. The ball lands when h = 0 again, at t = 6, and the top is halfway between t = 0 and t = 6.',
            't = −b/(2a) = −30/(−10) = 3. La pelota vuelve a h = 0 en t = 6, y el punto más alto está a medio camino entre t = 0 y t = 6.'] },
        { q: ['A ball is h = −5t² + 30t metres high after t seconds. What is its greatest height, in metres?', 'Una pelota está a h = −5t² + 30t metros de altura a los t segundos. ¿Cuál es su altura máxima, en metros?'],
          choices: ['45', '3', '135', '90'], answer: 0,
          why: ['Put the time of the top, t = 3, into the formula: h(3) = −5(3)² + 30(3), which is −45 + 90 = 45 m. The 3 is when; the 45 is how high.',
            'Sustituye el instante del punto más alto, t = 3, en la fórmula: h(3) = −5(3)² + 30(3), es decir, −45 + 90 = 45 m. El 3 es cuándo; el 45 es a qué altura.'] },
        { q: ['You have 60 m of fence for a rectangular pen. What is the largest area it can enclose, in m²?', 'Tienes 60 m de valla para un corral rectangular. ¿Cuál es el área máxima que puede encerrar, en m²?'],
          choices: ['225', '900', '15', '200'], answer: 0,
          why: ['The fence covers two widths and two lengths, so a width of w leaves 30 − w for the length and A = w(30 − w). Its zeros are 0 and 30, so the top is at w = 15: a 15 × 15 square with A = 225 m².',
            'La valla cubre dos anchos y dos largos, así que un ancho w deja 30 − w para el largo y A = w(30 − w). Sus ceros son 0 y 30, así que el máximo está en w = 15: un cuadrado de 15 × 15 con A = 225 m².'] },
        { q: ['At a price of p dollars, a stall’s daily revenue is R = p(100 − 5p). What price gives the most revenue, in dollars?', 'Con un precio de p dólares, los ingresos diarios de un puesto son R = p(100 − 5p). ¿Qué precio da los mayores ingresos, en dólares?'],
          choices: ['10', '20', '500', '50'], answer: 0,
          why: ['R is 0 at p = 0 and when 100 − 5p = 0, at p = 20. The top is halfway, at p = 10, where R = 10 × 50 = 500 dollars. Check with −b/(2a): R = −5p² + 100p, so p = −100/(−10) = 10.',
            'R vale 0 en p = 0 y cuando 100 − 5p = 0, en p = 20. El máximo está a medio camino, en p = 10, donde R = 10 × 50 = 500 dólares. Comprueba con −b/(2a): R = −5p² + 100p, así que p = −100/(−10) = 10.'] },
      ]),
    },
  ],
}

/* ---------- Practice generators: typed answers only (a number, or x = number) ---------- */

const pickOf = <T>(rand: Rand, xs: T[]) => xs[int(rand, 0, xs.length - 1)]
/** ax² + bx + c in the lessons' style: "−x² + 6x − 5", "2x² − 8", "x² + x". */
export const poly = (a: number, b: number, c: number) =>
  `${coef(a)}x²${b === 1 ? ' + x' : b === -1 ? ' − x' : b ? `${term(b)}x` : ''}${term(c)}`

function axisVertex(rand: Rand = Math.random): Question {
  const a = pickOf(rand, [1, 1, -1, 2, -2, 3]), h = nonZero(rand, -5, 5), k = int(rand, -9, 9)
  const b = -2 * a * h, c = a * h * h + k, f = `y = ${poly(a, b, c)}`, axis = `x = −b/(2a) = ${n(-b)}/${par(2 * a)} = ${n(h)}`
  if (int(rand, 0, 1)) return make('quadratic-graphs', [`Find the axis of symmetry of ${f}.`, `Halla el eje de simetría de ${f}.`], `x = ${n(h)}`,
    [`The axis is ${axis}.`, `El eje es ${axis}.`])
  const at = `y(${n(h)}) = ${n(a * h * h)}${term(b * h)}${term(c)} = ${n(k)}`
  return make('quadratic-graphs', [`Find the y-coordinate of the vertex of ${f}.`, `Halla la coordenada y del vértice de ${f}.`], n(k), [
    `The axis is ${axis}. Put that x back in: ${at}, so the vertex is (${n(h)}, ${n(k)}).`,
    `El eje es ${axis}. Sustituye esa x: ${at}, así que el vértice es (${n(h)}, ${n(k)}).`])
}

function vertexRead(rand: Rand = Math.random): Question {
  const a = pickOf(rand, [1, 1, -1, 2, -2, 3, -3]), h = nonZero(rand, -6, 6), k = int(rand, -9, 9)
  const f = `y = ${coef(a)}(x${term(-h)})²${term(k)}`, s = 'vertex-form', v = `(${n(h)}, ${n(k)})`
  const [hEn, hEs] = h > 0 ? [`(x − ${h}) means h = ${h}`, `(x − ${h}) significa h = ${h}`] : [`x + ${-h} is x − (${n(h)}), so h = ${n(h)}`, `x + ${-h} es x − (${n(h)}), así que h = ${n(h)}`]
  const why: [string, string] = [`In y = a(x − h)² + k the vertex is (h, k). Here ${hEn} and k = ${n(k)}: the vertex is ${v}.`,
    `En y = a(x − h)² + k el vértice es (h, k). Aquí ${hEs} y k = ${n(k)}: el vértice es ${v}.`]
  switch (int(rand, 0, 2)) {
    case 0: return make(s, [`What is the x-coordinate of the vertex of ${f}?`, `¿Cuál es la coordenada x del vértice de ${f}?`], n(h), why)
    case 1: return make(s, [`What is the y-coordinate of the vertex of ${f}?`, `¿Cuál es la coordenada y del vértice de ${f}?`], n(k), why)
    default: return make(s, [`Find the axis of symmetry of ${f}.`, `Halla el eje de simetría de ${f}.`], `x = ${n(h)}`,
      [`${why[0]} The axis is the vertical line through it: x = ${n(h)}.`, `${why[1]} El eje es la recta vertical que pasa por él: x = ${n(h)}.`])
  }
}

/** Solve x² + bx + c = 0 (sometimes with c moved across) built from two whole-number roots; asks for one root so it can be typed. */
export function factorSolve(rand: Rand = Math.random): Question {
  let r1 = int(rand, -9, 9), r2 = int(rand, -9, 9)
  while (r2 === r1) r2 = int(rand, -9, 9)
  if (r2 === 0) [r1, r2] = [r2, r1] // a zero root goes first: x(x − 4)
  const b = -(r1 + r2), c = r1 * r2, fac = (r: number) => (r === 0 ? 'x' : `(x${term(-r)})`), product = `${fac(r1)}${fac(r2)} = 0`
  const moved = c !== 0 && int(rand, 0, 1) === 1, eq = moved ? `${poly(1, b, 0)} = ${n(-c)}` : `${poly(1, b, c)} = 0`
  const big = int(rand, 0, 1) === 1, ans = big ? Math.max(r1, r2) : Math.min(r1, r2)
  const [zEn, zEs] = moved ? [`Get 0 on one side: ${poly(1, b, c)} = 0. `, `Deja 0 en un lado: ${poly(1, b, c)} = 0. `] : ['', '']
  const [fEn, fEs] = c === 0 ? [`Factor out x: ${product}`, `Saca factor común x: ${product}`]
    : [`Two numbers that multiply to ${n(c)} and add to ${n(b)} are ${n(-r1)} and ${n(-r2)}, so ${product}`, `Dos números que multiplicados dan ${n(c)} y sumados dan ${n(b)} son ${n(-r1)} y ${n(-r2)}, así que ${product}`]
  return make('solve-by-factoring', [`Solve ${eq}. Give the ${big ? 'larger' : 'smaller'} solution.`, `Resuelve ${eq}. Da la solución ${big ? 'mayor' : 'menor'}.`], `x = ${n(ans)}`, [
    `${zEn}${fEn}, and x = ${n(r1)} or x = ${n(r2)}. The ${big ? 'larger' : 'smaller'} is ${n(ans)}.`,
    `${zEs}${fEs}, y x = ${n(r1)} o x = ${n(r2)}. La ${big ? 'mayor' : 'menor'} es ${n(ans)}.`])
}

function vertexInContext(rand: Rand = Math.random): Question {
  const s = 'quadratic-optimization'
  switch (int(rand, 0, 3)) {
    case 0: case 1: {
      const t = int(rand, 1, 4), b = 10 * t, c = int(rand, 0, 3), top = 5 * t * t + c, f = `h = −5t² + ${b}t${term(c)}`
      const when = `t = −b/(2a) = −${b}/(−10) = ${t}`
      const ball: [string, string] = [`A ball is ${f} metres high after t seconds.`, `Una pelota está a ${f} metros de altura a los t segundos.`]
      if (int(rand, 0, 1)) return make(s, [`${ball[0]} After how many seconds is it highest?`, `${ball[1]} ¿A los cuántos segundos está más alta?`], n(t),
        [`The top is at the vertex: ${when}.`, `Lo más alto está en el vértice: ${when}.`])
      const at = `h(${t}) = −5(${t})² + ${b}(${t})${term(c)}`, sum = `${n(-5 * t * t)} + ${b * t}${term(c)} = ${top}`
      return make(s, [`${ball[0]} What is its greatest height, in metres?`, `${ball[1]} ¿Cuál es su altura máxima, en metros?`], n(top),
        [`The top is at ${when}. Then ${at}, which is ${sum} m.`, `Lo más alto está en ${when}. Entonces ${at}, es decir, ${sum} m.`])
    }
    case 2: {
      const side = int(rand, 3, 25), half = 2 * side
      return make(s, [`You have ${4 * side} m of fence for a rectangular pen. What is the largest area it can enclose, in m²?`, `Tienes ${4 * side} m de valla para un corral rectangular. ¿Cuál es el área máxima que puede encerrar, en m²?`], n(side * side), [
        `A width of w leaves ${half} − w for the length, so A = w(${half} − w). Its zeros are 0 and ${half}, so the top is at w = ${side}: a ${side} × ${side} square with area ${side * side} m².`,
        `Un ancho w deja ${half} − w para el largo, así que A = w(${half} − w). Sus ceros son 0 y ${half}, así que el máximo está en w = ${side}: un cuadrado de ${side} × ${side} con área ${side * side} m².`])
    }
    default: {
      const m = pickOf(rand, [2, 4, 5, 10]), p = int(rand, 2, 15), A = 2 * m * p
      return make(s, [`At a price of p dollars, a stall’s daily revenue is R = p(${A} − ${m}p). What price gives the most revenue, in dollars?`, `Con un precio de p dólares, los ingresos diarios de un puesto son R = p(${A} − ${m}p). ¿Qué precio da los mayores ingresos, en dólares?`], n(p), [
        `R is 0 at p = 0 and when ${A} − ${m}p = 0, at p = ${2 * p}. The top is halfway, at p = ${p}, where R = ${p} × ${A - m * p} = ${m * p * p} dollars.`,
        `R vale 0 en p = 0 y cuando ${A} − ${m}p = 0, en p = ${2 * p}. El máximo está a medio camino, en p = ${p}, donde R = ${p} × ${A - m * p} = ${m * p * p} dólares.`])
    }
  }
}

/** Practice generators for this unit, keyed by lesson skill. */
export const P11: Partial<Record<string, (rand?: Rand) => Question>> = {
  'quadratic-graphs': axisVertex,
  'vertex-form': vertexRead,
  'solve-by-factoring': factorSolve,
  'quadratic-optimization': vertexInContext,
}
