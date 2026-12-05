// Unit 21 (SAT Math · Geometry & Trigonometry): Coordinate Circles, Arcs, Area & 3D Volume.
// Authoring rules: docs/AUTHORING.md & src/data/AGENTS.md.
import { L, type Example, type HistoryNote, type Lesson, type Question, type Scene, type Tone, type Unit } from '../../../types'
import type { Rand } from '../../../assessmentLogic'
import { quiz } from '../part2/kit'
import { int, nonZero, n, term, par, make } from '../practiceKit'

type Pt = [number, number]
type Seg = { from: Pt; to: Pt; tone?: Tone }
type PlaneScene = Extract<Scene, { kind: 'plane' }>
type PlaneMore = Omit<PlaneScene, 'kind' | 'x' | 'y'>

const no = (doEn: string, doEs: string, whyEn: string, whyEs: string) => ({
  do: L(doEn, doEs),
  why: L(whyEn, whyEs),
})

const round3 = (v: number) => Math.round(v * 1000) / 1000

/** Draw circle (x − h)² + (y − k)² = r² on a plane scene as 36 short segments. */
const circleSegs = (h: number, k: number, r: number, tone: Tone = 'accent'): Seg[] =>
  Array.from({ length: 36 }, (_, i) => {
    const at = (j: number): Pt => [
      round3(h + r * Math.cos((j * Math.PI) / 18)),
      round3(k + r * Math.sin((j * Math.PI) / 18)),
    ]
    return { from: at(i), to: at(i + 1), tone }
  })

/** Draw a circular arc from deg0 to deg1 degrees around (h, k) with radius r. */
const arcSegs = (h: number, k: number, r: number, deg0: number, deg1: number, tone: Tone = 'accent2', steps = 14): Seg[] =>
  Array.from({ length: steps }, (_, i) => {
    const a0 = ((deg0 + (deg1 - deg0) * (i / steps)) * Math.PI) / 180
    const a1 = ((deg0 + (deg1 - deg0) * ((i + 1) / steps)) * Math.PI) / 180
    return {
      from: [round3(h + r * Math.cos(a0)), round3(k + r * Math.sin(a0))],
      to: [round3(h + r * Math.cos(a1)), round3(k + r * Math.sin(a1))],
      tone,
    }
  })

const plane = (x: [number, number], y: [number, number], more: PlaneMore = {}): PlaneScene => ({ kind: 'plane', x, y, ...more })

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

/* ===================== 21.1 · Circles in the Coordinate Plane ===================== */

const EX211: Example[] = [
  {
    title: L('Find the center, radius, and diameter of (x − 4)² + (y + 3)² = 25', 'Halla el centro, el radio y el diámetro de (x − 4)² + (y + 3)² = 25'),
    start: '(x − 4)² + (y + 3)² = 25',
    scene: plane([-2, 10], [-9, 3], {
      segments: circleSegs(4, -3, 5),
      points: [{ x: 4, y: -3, label: '(4, −3)', tone: 'accent' }],
    }),
    steps: [
      {
        op: 'rewrite',
        do: L('Rewrite (y + 3)² as (y − (−3))² to read (h, k)', 'Reescribe (y + 3)² como (y − (−3))² para leer (h, k)'),
        focus: '(y + 3)²',
        math: '(x − 4)² + (y − (−3))² = 25',
        why: L('Standard form is (x − h)² + (y − k)² = r², so opposite signs give center (4, −3).', 'La forma estándar es (x − h)² + (y − k)² = r², así que los signos opuestos dan el centro (4, −3).'),
        alts: [
          no('Read the center as (−4, 3)', 'Lee el centro como (−4, 3)', 'Standard form subtracts h and k: x − 4 means h = 4, and y + 3 means k = −3.', 'La forma estándar resta h y k: x − 4 da h = 4, y y + 3 da k = −3.'),
          no('Expand both squares first', 'Desarrolla ambos cuadrados primero', 'Standard form already displays the center and r² directly; expanding hides them.', 'La forma estándar ya muestra el centro y r² directamente; desarrollar los oculta.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Take the square root of r² = 25 to get r', 'Saca la raíz cuadrada de r² = 25 para hallar r'),
        focus: '25',
        math: 'r = √25 = 5',
        why: L('The right side is r², not r; the positive square root of 25 is 5.', 'El lado derecho es r², no r; la raíz cuadrada positiva de 25 es 5.'),
        scene: plane([-2, 10], [-9, 3], {
          segments: [...circleSegs(4, -3, 5), { from: [4, -3], to: [9, -3], tone: 'accent2' }],
          points: [{ x: 4, y: -3, label: '(4, −3)', tone: 'accent' }, { x: 9, y: -3, label: 'r = 5', tone: 'accent2' }],
        }),
        alts: [
          no('Say the radius is r = 25', 'Di que el radio es r = 25', '25 is r², not r. Always take √(right side) for the radius.', '25 es r², no r. Saca siempre √(lado derecho) para el radio.'),
          no('Divide 25 by 2 to get 12.5', 'Divide 25 entre 2 para obtener 12.5', 'Dividing by 2 undoes doubling, not squaring: √25 = 5 because 5² = 25.', 'Dividir entre 2 deshace el doble, no el cuadrado: √25 = 5 porque 5² = 25.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Double the radius to find the diameter', 'Duplica el radio para hallar el diámetro'),
        focus: '5',
        math: 'd = 2 · 5 = 10',
        why: L('A diameter spans two radii across the center: d = 2r = 10.', 'Un diámetro abarca dos radios pasando por el centro: d = 2r = 10.'),
        alts: [
          no('Say the diameter is 5', 'Di que el diámetro es 5', '5 is the radius; the diameter is twice as long, 2 × 5 = 10.', '5 es el radio; el diámetro mide el doble, 2 × 5 = 10.'),
          no('Square the radius to get 25', 'Eleva el radio al cuadrado a 25', 'r² = 25 appears in the equation, whereas diameter is 2r = 10.', 'r² = 25 aparece en la ecuación, mientras que el diámetro es 2r = 10.'),
        ],
      },
    ],
    check: {
      math: '(9 − 4)² + (−3 + 3)² = 25',
      why: L('Point (9, −3) sits 5 units right of center (4, −3) and satisfies 5² + 0² = 25.', 'El punto (9, −3) está 5 unidades a la derecha del centro (4, −3) y cumple 5² + 0² = 25.'),
    },
    answer: L('Center (4, −3), radius 5, diameter 10', 'Centro (4, −3), radio 5, diámetro 10'),
  },
  {
    title: L('Write the equation of a circle with center (−1, 2) through (2, 6)', 'Escribe la ecuación del círculo con centro (−1, 2) que pasa por (2, 6)'),
    start: '(x − (−1))² + (y − 2)² = r²',
    scene: plane([-7, 5], [-4, 8], {
      segments: [{ from: [-1, 2], to: [2, 6], tone: 'accent2' }],
      points: [{ x: -1, y: 2, label: '(−1, 2)', tone: 'accent' }, { x: 2, y: 6, label: '(2, 6)', tone: 'accent2' }],
    }),
    steps: [
      {
        op: 'rewrite',
        do: L('Simplify x − (−1) to x + 1', 'Simplifica x − (−1) a x + 1'),
        focus: '(x − (−1))²',
        math: '(x + 1)² + (y − 2)² = r²',
        why: L('Subtracting −1 is equivalent to adding 1.', 'Restar −1 equivale a sumar 1.'),
        alts: [
          no('Write (x − 1)² + (y + 2)² = r²', 'Escribe (x − 1)² + (y + 2)² = r²', 'That places the center at (1, −2) instead of (−1, 2).', 'Eso coloca el centro en (1, −2) en lugar de (−1, 2).'),
          no('Plug (−1, 2) in for x and y', 'Sustituye (−1, 2) en x e y', '(−1, 2) is the center (h, k), not a boundary point (x, y).', '(−1, 2) es el centro (h, k), no un punto del borde (x, y).'),
        ],
      },
      {
        op: 'substitute',
        do: L('Substitute boundary point (2, 6) for (x, y)', 'Sustituye el punto del borde (2, 6) en (x, y)'),
        focus: '(x + 1)² + (y − 2)²',
        math: '(2 + 1)² + (6 − 2)² = r²',
        why: L('Every point on the circle makes the equation true, letting us find r² directly.', 'Todo punto del círculo cumple la ecuación y permite hallar r² directamente.'),
        alts: [
          no('Swap coordinates and plug in (6, 2)', 'Intercambia coordenadas y usa (6, 2)', 'In (2, 6), x = 2 goes into (x + 1)² and y = 6 goes into (y − 2)².', 'En (2, 6), x = 2 va en (x + 1)² e y = 6 va en (y − 2)².'),
          no('Add 2 + 6 = 8 for r²', 'Suma 2 + 6 = 8 para r²', 'Distance squared requires subtracting center coordinates first and squaring each leg.', 'La distancia al cuadrado exige restar primero el centro y elevar al cuadrado cada cateto.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Compute 3² + 4² to get r²', 'Calcula 3² + 4² para obtener r²'),
        focus: '(2 + 1)² + (6 − 2)²',
        math: '9 + 16 = 25 = r²',
        why: L('Horizontal leg 3 and vertical leg 4 form a 3–4–5 triangle, so r² = 25 and r = 5.', 'El cateto horizontal 3 y el vertical 4 forman un triángulo 3–4–5, así que r² = 25 y r = 5.'),
        alts: [
          no('Compute (3 + 4)² = 49', 'Calcula (3 + 4)² = 49', 'Square each leg separately before adding: 3² + 4² = 9 + 16 = 25.', 'Eleva al cuadrado cada cateto por separado antes de sumar: 3² + 4² = 9 + 16 = 25.'),
          no('Stop at 3 + 4 = 7', 'Detente en 3 + 4 = 7', 'The legs must be squared in the Pythagorean theorem: 3² + 4² = 25.', 'Los catetos deben elevarse al cuadrado en Pitágoras: 3² + 4² = 25.'),
        ],
      },
      {
        op: 'rewrite',
        do: L('Write the standard equation using r² = 25', 'Escribe la ecuación estándar usando r² = 25'),
        focus: 'r²',
        math: '(x + 1)² + (y − 2)² = 25',
        why: L('The right side of standard form is r² = 25, not r = 5.', 'El lado derecho de la forma estándar es r² = 25, no r = 5.'),
        scene: plane([-7, 5], [-4, 8], {
          segments: [...circleSegs(-1, 2, 5), { from: [-1, 2], to: [2, 6], tone: 'accent2' }],
          points: [{ x: -1, y: 2, label: '(−1, 2)', tone: 'accent' }, { x: 2, y: 6, label: '(2, 6)', tone: 'good' }],
        }),
        alts: [
          no('Write 5 on the right side', 'Escribe 5 en el lado derecho', 'Standard form ends with r² = 25; writing 5 would make the radius √5.', 'La forma estándar termina en r² = 25; escribir 5 haría el radio √5.'),
          no('Write 625 on the right side', 'Escribe 625 en el lado derecho', '25 is already r², so do not square it a second time.', '25 ya es r², así que no lo eleves al cuadrado una segunda vez.'),
        ],
      },
    ],
    check: {
      math: '(2 + 1)² + (6 − 2)² = 25',
      why: L('3² + 4² = 9 + 16 = 25 confirms (2, 6) lies on the circle.', '3² + 4² = 9 + 16 = 25 confirma que (2, 6) está en el círculo.'),
    },
    answer: L('(x + 1)² + (y − 2)² = 25', '(x + 1)² + (y − 2)² = 25'),
  },
  {
    title: L('Find the circle equation from diameter endpoints (−2, 1) and (6, 7)', 'Halla la ecuación del círculo con extremos de diámetro (−2, 1) y (6, 7)'),
    start: '(−2, 1), (6, 7)',
    scene: plane([-4, 8], [-2, 10], {
      segments: [{ from: [-2, 1], to: [6, 7], tone: 'accent2' }],
      points: [{ x: -2, y: 1, label: '(−2, 1)', tone: 'accent2' }, { x: 6, y: 7, label: '(6, 7)', tone: 'accent2' }],
    }),
    steps: [
      {
        op: 'evaluate',
        do: L('Average the endpoints to find center (h, k)', 'Promedia los extremos para hallar el centro (h, k)'),
        focus: '(−2, 1), (6, 7)',
        math: 'h = (−2 + 6)/2 = 2, k = (1 + 7)/2 = 4',
        why: L('The center of a circle is the midpoint of any diameter.', 'El centro de un círculo es el punto medio de cualquier diámetro.'),
        scene: plane([-4, 8], [-2, 10], {
          segments: [{ from: [-2, 1], to: [6, 7], tone: 'accent2' }],
          points: [
            { x: -2, y: 1, label: '(−2, 1)', tone: 'accent2' },
            { x: 6, y: 7, label: '(6, 7)', tone: 'accent2' },
            { x: 2, y: 4, label: '(2, 4)', tone: 'accent' },
          ],
        }),
        alts: [
          no('Subtract coordinates instead of averaging', 'Resta coordenadas en vez de promediar', 'Subtracting finds the diameter span (8, 6), not the midpoint (2, 4).', 'Restar halla el desplazamiento del diámetro (8, 6), no el punto medio (2, 4).'),
          no('Use (−2, 1) as the center', 'Usa (−2, 1) como centro', '(−2, 1) is on the circle edge; the center sits halfway between both endpoints.', '(−2, 1) está en el borde; el centro queda a mitad de camino entre ambos extremos.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Find r² from center (2, 4) to endpoint (6, 7)', 'Halla r² desde el centro (2, 4) hasta el extremo (6, 7)'),
        focus: 'h = (−2 + 6)/2 = 2, k = (1 + 7)/2 = 4',
        math: 'r² = (6 − 2)² + (7 − 4)² = 25',
        why: L('Distance squared from center to one endpoint gives r² = 4² + 3² = 16 + 9 = 25.', 'La distancia al cuadrado del centro a un extremo da r² = 4² + 3² = 16 + 9 = 25.'),
        alts: [
          no('Use the distance between (−2, 1) and (6, 7) as r²', 'Usa la distancia entre (−2, 1) y (6, 7) como r²', '8² + 6² = 100 is the diameter squared (4r²), four times larger than r² = 25.', '8² + 6² = 100 es el diámetro al cuadrado (4r²), cuatro veces mayor que r² = 25.'),
          no('Take half of 100 to get r² = 50', 'Toma la mitad de 100 para r² = 50', 'Halving the diameter divides its square by 4, not by 2: 100 ÷ 4 = 25.', 'Dividir el diámetro a la mitad divide su cuadrado entre 4, no entre 2: 100 ÷ 4 = 25.'),
        ],
      },
      {
        op: 'rewrite',
        do: L('Substitute h = 2, k = 4, and r² = 25 into standard form', 'Sustituye h = 2, k = 4 y r² = 25 en forma estándar'),
        focus: 'r² = (6 − 2)² + (7 − 4)² = 25',
        math: '(x − 2)² + (y − 4)² = 25',
        why: L('Standard form uses (x − h)² + (y − k)² = r² with h = 2, k = 4, and r² = 25.', 'La forma estándar usa (x − h)² + (y − k)² = r² con h = 2, k = 4 y r² = 25.'),
        scene: plane([-4, 8], [-2, 10], {
          segments: [...circleSegs(2, 4, 5), { from: [-2, 1], to: [6, 7], tone: 'accent2' }],
          points: [
            { x: -2, y: 1, label: '(−2, 1)', tone: 'good' },
            { x: 6, y: 7, label: '(6, 7)', tone: 'good' },
            { x: 2, y: 4, label: '(2, 4)', tone: 'accent' },
          ],
        }),
        alts: [
          no('Write (x + 2)² + (y + 4)² = 25', 'Escribe (x + 2)² + (y + 4)² = 25', 'Positive center coordinates (2, 4) appear with minus signs: (x − 2)² + (y − 4)².', 'Las coordenadas positivas (2, 4) llevan signos menos: (x − 2)² + (y − 4)².'),
          no('Write (x − 2)² + (y − 4)² = 5', 'Escribe (x − 2)² + (y − 4)² = 5', 'The right side must be r² = 25, not r = 5.', 'El lado derecho debe ser r² = 25, no r = 5.'),
        ],
      },
    ],
    check: {
      math: '(−2 − 2)² + (1 − 4)² = 25',
      why: L('The other endpoint (−2, 1) also satisfies (−4)² + (−3)² = 16 + 9 = 25.', 'El otro extremo (−2, 1) también cumple (−4)² + (−3)² = 16 + 9 = 25.'),
    },
    answer: L('(x − 2)² + (y − 4)² = 25', '(x − 2)² + (y − 4)² = 25'),
  },
]

const FIG211: Lesson['figure'] = {
  scene: plane([-3, 7], [-5, 5], {
    segments: [...circleSegs(2, -1, 3), { from: [2, -1], to: [5, -1], tone: 'accent2' }],
    points: [{ x: 2, y: -1, label: '(2, −1)', tone: 'accent' }, { x: 5, y: -1, label: 'r = 3', tone: 'accent2' }],
  }),
  caption: L('Circle (x − 2)² + (y + 1)² = 9 has center (2, −1) and radius r = √9 = 3.', 'El círculo (x − 2)² + (y + 1)² = 9 tiene centro (2, −1) y radio r = √9 = 3.'),
}

/* ===================== 21.2 · Completing the Square for Circles ===================== */

const AREA_SQ = (h: string, corner: string, missing: boolean): Scene => ({
  kind: 'area',
  rows: ['x', h],
  cols: ['x', h],
  cells: [['x²', `${h}x`], [`${h}x`, corner]],
  ...(missing ? { missing: [[1, 1]] } : { focus: [[1, 1]] }),
})

const EX212: Example[] = [
  {
    title: L('Find the center and radius of x² + y² − 6x + 8y = 11', 'Halla el centro y el radio de x² + y² − 6x + 8y = 11'),
    start: 'x² + y² − 6x + 8y = 11',
    scene: AREA_SQ('−3', '9', true),
    steps: [
      {
        op: 'rewrite',
        do: L('Group the x-terms and y-terms together', 'Agrupa los términos en x y los términos en y'),
        focus: 'x² + y² − 6x + 8y',
        math: '(x² − 6x) + (y² + 8y) = 11',
        why: L('Grouping exposes two separate quadratics ready to complete the square.', 'Agrupar deja a la vista dos cuadráticas listas para completar el cuadrado.'),
        alts: [
          no('Factor x out of x² − 6x only', 'Factoriza x de x² − 6x solamente', 'x(x − 6) does not create a squared binomial (x − h)².', 'x(x − 6) no forma un binomio al cuadrado (x − h)².'),
          no('Take √11 immediately for the radius', 'Saca √11 de inmediato como radio', '11 is not r² until both missing squares are added to the right side.', '11 no es r² hasta sumar ambos cuadrados faltantes al lado derecho.'),
        ],
      },
      {
        op: 'both',
        do: L('Add (−6/2)² = 9 and (8/2)² = 16 to both sides', 'Suma (−6/2)² = 9 y (8/2)² = 16 a ambos lados'),
        sym: '+9 + 16',
        focus: '(x² − 6x) + (y² + 8y)',
        math: '(x² − 6x + 9) + (y² + 8y + 16) = 36',
        why: L('Adding 9 and 16 on the left completes both squares; adding 9 + 16 = 25 on the right keeps balance (11 + 25 = 36).', 'Sumar 9 y 16 a la izquierda completa ambos cuadrados; sumar 9 + 16 = 25 a la derecha mantiene la igualdad (11 + 25 = 36).'),
        scene: AREA_SQ('−3', '9', false),
        alts: [
          no('Add 9 and 16 on the left side only', 'Suma 9 y 16 solo en el lado izquierdo', 'Adding only on the left breaks equality and leaves the wrong r² = 11.', 'Sumar solo a la izquierda rompe la igualdad y deja un r² = 11 falso.'),
          no('Add (−6)² = 36 and 8² = 64', 'Suma (−6)² = 36 y 8² = 64', 'Divide each linear coefficient by 2 before squaring: (−6/2)² = 9 and (8/2)² = 16.', 'Divide cada coeficiente lineal entre 2 antes de elevar al cuadrado: (−6/2)² = 9 y (8/2)² = 16.'),
        ],
      },
      {
        op: 'factor',
        do: L('Factor each trinomial as a binomial square', 'Factoriza cada trinomio como un binomio al cuadrado'),
        focus: '(x² − 6x + 9) + (y² + 8y + 16)',
        math: '(x − 3)² + (y + 4)² = 36',
        why: L('x² − 6x + 9 = (x − 3)² and y² + 8y + 16 = (y + 4)², giving center (3, −4).', 'x² − 6x + 9 = (x − 3)² e y² + 8y + 16 = (y + 4)², dando centro (3, −4).'),
        scene: plane([-4, 10], [-11, 3], {
          segments: [...circleSegs(3, -4, 6), { from: [3, -4], to: [3, 2], tone: 'accent2' }],
          points: [{ x: 3, y: -4, label: '(3, −4)', tone: 'accent' }, { x: 3, y: 2, label: '(3, 2)', tone: 'good' }],
        }),
        alts: [
          no('Write (x − 9)² + (y + 16)² = 36', 'Escribe (x − 9)² + (y + 16)² = 36', 'Use the halves −3 and +4 inside the squares, not the squares 9 and 16.', 'Usa las mitades −3 y +4 dentro de los cuadrados, no 9 y 16.'),
          no('Write (x + 3)² + (y − 4)² = 36', 'Escribe (x + 3)² + (y − 4)² = 36', 'The middle signs stay the same when factoring: −6x gives (x − 3)² and +8y gives (y + 4)².', 'Los signos del medio se conservan al factorizar: −6x da (x − 3)² y +8y da (y + 4)².'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Take the square root of 36 to find radius r', 'Saca la raíz cuadrada de 36 para hallar el radio r'),
        focus: '36',
        math: 'r = √36 = 6',
        why: L('With r² = 36, the radius is √36 = 6.', 'Con r² = 36, el radio es √36 = 6.'),
        alts: [
          no('Report radius r = 36', 'Indica radio r = 36', '36 is r²; always take its square root to find r = 6.', '36 es r²; saca siempre su raíz cuadrada para obtener r = 6.'),
          no('Report center (−3, 4)', 'Indica centro (−3, 4)', 'Flip the signs in (x − 3)² + (y + 4)² to get center (3, −4).', 'Cambia los signos en (x − 3)² + (y + 4)² para obtener el centro (3, −4).'),
        ],
      },
    ],
    check: {
      math: '3² + 2² − 6(3) + 8(2) = 11',
      why: L('Point (3, 2) sits 6 units above center (3, −4) and satisfies 9 + 4 − 18 + 16 = 11.', 'El punto (3, 2) está 6 unidades sobre el centro (3, −4) y cumple 9 + 4 − 18 + 16 = 11.'),
    },
    answer: L('Center (3, −4), radius 6', 'Centro (3, −4), radio 6'),
  },
  {
    title: L('Find the center and radius of 2x² + 2y² − 8x + 12y − 6 = 0', 'Halla el centro y el radio de 2x² + 2y² − 8x + 12y − 6 = 0'),
    start: '2x² + 2y² − 8x + 12y − 6 = 0',
    scene: {
      kind: 'flow',
      focus: 0,
      nodes: [
        { label: L('1. Divide every term by 2', '1. Divide cada término entre 2'), value: 'x² + y² − 4x + 6y − 3 = 0' },
        { label: L('2. Move constant & complete', '2. Mueve constante y completa'), value: '+4, +9' },
        { label: L('3. Standard form', '3. Forma estándar'), value: '(x − 2)² + (y + 3)² = 16' },
      ],
    },
    steps: [
      {
        op: 'both',
        do: L('Divide every term by 2 so x² and y² have coefficient 1', 'Divide cada término entre 2 para que x² e y² tengan coeficiente 1'),
        sym: '÷2',
        focus: '2x² + 2y²',
        math: 'x² + y² − 4x + 6y − 3 = 0',
        why: L('Completing the square works directly once the leading coefficient on x² and y² is 1.', 'Completar el cuadrado funciona directamente cuando el coeficiente principal de x² e y² es 1.'),
        alts: [
          no('Complete the square using −8 and 12 directly', 'Completa el cuadrado usando −8 y 12 directamente', 'With 2x² and 2y² still present, (D/2)² gives wrong corners; divide by 2 first.', 'Con 2x² y 2y² aún presentes, (D/2)² da esquinas incorrectas; divide primero entre 2.'),
          no('Divide only 2x² and 2y² by 2', 'Divide solo 2x² y 2y² entre 2', 'To keep the equation equal, divide every single term by 2, including −8x, 12y, and −6.', 'Para conservar la igualdad, divide cada término entre 2, incluidos −8x, 12y y −6.'),
        ],
      },
      {
        op: 'both',
        do: L('Add 3 to both sides and group variables', 'Suma 3 a ambos lados y agrupa variables'),
        sym: '+3',
        focus: '− 3',
        math: '(x² − 4x) + (y² + 6y) = 3',
        why: L('Moving −3 clears the left side for completing both squares.', 'Mover −3 despeja el lado izquierdo para completar ambos cuadrados.'),
        alts: [
          no('Subtract 3 from both sides', 'Resta 3 a ambos lados', 'To undo − 3, add 3 to both sides, giving +3 on the right.', 'Para deshacer − 3, suma 3 a ambos lados y obtén +3 a la derecha.'),
          no('Drop the −3 term', 'Elimina el término −3', 'The constant shifts r² by 3; dropping it changes the radius.', 'La constante desplaza r² en 3; eliminarla cambia el radio.'),
        ],
      },
      {
        op: 'both',
        do: L('Add (−4/2)² = 4 and (6/2)² = 9 to both sides and factor', 'Suma (−4/2)² = 4 y (6/2)² = 9 a ambos lados y factoriza'),
        sym: '+4 + 9',
        focus: '(x² − 4x) + (y² + 6y)',
        math: '(x − 2)² + (y + 3)² = 16',
        why: L('3 + 4 + 9 = 16 on the right, and both trinomials factor into (x − 2)² + (y + 3)².', '3 + 4 + 9 = 16 a la derecha, y ambos trinomios se factorizan en (x − 2)² + (y + 3)².'),
        scene: plane([-3, 7], [-8, 2], {
          segments: [...circleSegs(2, -3, 4), { from: [2, -3], to: [6, -3], tone: 'accent2' }],
          points: [{ x: 2, y: -3, label: '(2, −3)', tone: 'accent' }, { x: 6, y: -3, label: '(6, −3)', tone: 'good' }],
        }),
        alts: [
          no('Add 4 and 9 on the left only', 'Suma 4 y 9 solo a la izquierda', 'Both sides must gain 4 + 9 = 13 to keep the equation balanced.', 'Ambos lados deben sumar 4 + 9 = 13 para mantener equilibrada la ecuación.'),
          no('Add 16 and 36 instead of 4 and 9', 'Suma 16 y 36 en vez de 4 y 9', 'Halve −4 and 6 first: (−2)² = 4 and 3² = 9.', 'Saca primero la mitad de −4 y 6: (−2)² = 4 y 3² = 9.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Take √16 to get the radius', 'Saca √16 para obtener el radio'),
        focus: '16',
        math: 'r = √16 = 4',
        why: L('Standard form gives center (2, −3) and radius r = √16 = 4.', 'La forma estándar da centro (2, −3) y radio r = √16 = 4.'),
        alts: [
          no('Double r back because we divided by 2 earlier', 'Duplica r porque antes dividimos entre 2', 'Dividing an equation by 2 does not shrink the circle; the graph stays identical.', 'Dividir una ecuación entre 2 no encoge el círculo; la gráfica es idéntica.'),
          no('Say r = 16', 'Di que r = 16', '16 equals r², so the radius is √16 = 4.', '16 es r², así que el radio es √16 = 4.'),
        ],
      },
    ],
    check: {
      math: '2(6)² + 2(−3)² − 8(6) + 12(−3) − 6 = 0',
      why: L('Point (6, −3) is 4 units right of (2, −3): 72 + 18 − 48 − 36 − 6 = 0.', 'El punto (6, −3) está 4 unidades a la derecha de (2, −3): 72 + 18 − 48 − 36 − 6 = 0.'),
    },
    answer: L('Center (2, −3), radius 4', 'Centro (2, −3), radio 4'),
  },
  {
    title: L('If x² + y² + 10x − 4y + c = 0 has radius 7, find c', 'Si x² + y² + 10x − 4y + c = 0 tiene radio 7, halla c'),
    start: 'x² + y² + 10x − 4y + c = 0',
    scene: {
      kind: 'flow',
      focus: 0,
      nodes: [
        { label: L('Move +c to the right', 'Mueve +c a la derecha'), value: '−c' },
        { label: L('Add (10/2)² and (−4/2)²', 'Suma (10/2)² y (−4/2)²'), value: '29 − c' },
        { label: L('Set equal to r² = 7²', 'Iguala a r² = 7²'), value: '29 − c = 49' },
      ],
    },
    steps: [
      {
        op: 'both',
        do: L('Subtract c from both sides and group x and y', 'Resta c a ambos lados y agrupa x e y'),
        sym: '−c',
        focus: '+ c',
        math: '(x² + 10x) + (y² − 4y) = −c',
        why: L('Isolating the quadratic groups prepares the equation for completing both squares.', 'Aislar los grupos cuadráticos prepara la ecuación para completar ambos cuadrados.'),
        alts: [
          no('Move c as +c on the right side', 'Mueve c como +c al lado derecho', 'Subtracting c from both sides changes +c on the left to −c on the right.', 'Restar c a ambos lados convierte +c de la izquierda en −c a la derecha.'),
          no('Set c = 49 immediately', 'Iguala c = 49 de inmediato', 'c is not r² until after you add both completed-square corners.', 'c no determina r² hasta después de sumar ambas esquinas al cuadrado.'),
        ],
      },
      {
        op: 'both',
        do: L('Add (10/2)² = 25 and (−4/2)² = 4 to both sides and factor', 'Suma (10/2)² = 25 y (−4/2)² = 4 a ambos lados y factoriza'),
        sym: '+25 + 4',
        focus: '(x² + 10x) + (y² − 4y)',
        math: '(x + 5)² + (y − 2)² = 29 − c',
        why: L('Adding 25 + 4 = 29 to both sides turns the right side into r² = 29 − c.', 'Sumar 25 + 4 = 29 a ambos lados convierte el lado derecho en r² = 29 − c.'),
        scene: {
          kind: 'flow',
          focus: 1,
          nodes: [
            { label: L('Move +c to the right', 'Mueve +c a la derecha'), value: '−c' },
            { label: L('Add (10/2)² and (−4/2)²', 'Suma (10/2)² y (−4/2)²'), value: '29 − c' },
            { label: L('Set equal to r² = 7²', 'Iguala a r² = 7²'), value: '29 − c = 49' },
          ],
        },
        alts: [
          no('Write 29 + c on the right side', 'Escribe 29 + c en el lado derecho', 'The right side started at −c, so adding 29 produces 29 − c.', 'El lado derecho empezaba en −c, así que al sumar 29 resulta 29 − c.'),
          no('Add only 25 and forget (−4/2)² = 4', 'Suma solo 25 y olvida (−4/2)² = 4', 'Both x and y need completing: 25 + 4 = 29, not 25.', 'Tanto x como y deben completarse: 25 + 4 = 29, no 25.'),
        ],
      },
      {
        op: 'substitute',
        do: L('Set the right side equal to r² = 7² = 49', 'Iguala el lado derecho a r² = 7² = 49'),
        focus: '29 − c',
        math: '29 − c = 49',
        why: L('A circle of radius 7 must have 7² = 49 on the right side of standard form.', 'Un círculo de radio 7 debe tener 7² = 49 en el lado derecho de la forma estándar.'),
        scene: {
          kind: 'flow',
          focus: 2,
          nodes: [
            { label: L('Move +c to the right', 'Mueve +c a la derecha'), value: '−c' },
            { label: L('Add (10/2)² and (−4/2)²', 'Suma (10/2)² y (−4/2)²'), value: '29 − c' },
            { label: L('Set equal to r² = 7²', 'Iguala a r² = 7²'), value: '29 − c = 49' },
          ],
        },
        alts: [
          no('Set 29 − c = 7', 'Iguala 29 − c = 7', 'The right side of standard form is r² = 7² = 49, not r = 7.', 'El lado derecho de la forma estándar es r² = 7² = 49, no r = 7.'),
          no('Set 29 + c = 49', 'Iguala 29 + c = 49', 'Moving +c across gave −c, so the expression is 29 − c.', 'Mover +c al otro lado dio −c, así que la expresión es 29 − c.'),
        ],
      },
      {
        op: 'both',
        do: L('Subtract 29 from both sides', 'Resta 29 a ambos lados'),
        sym: '−29',
        focus: '29',
        math: '−c = 20',
        why: L('49 − 29 = 20, leaving −c alone on the left.', '49 − 29 = 20, dejando solo −c a la izquierda.'),
        alts: [
          no('Drop the minus sign and stop at c = 20', 'Quita el signo menos y detente en c = 20', 'The negative stays attached to c: −c = 20 means c = −20.', 'El signo negativo acompaña a c: −c = 20 significa c = −20.'),
          no('Add 29 to get 78', 'Suma 29 para obtener 78', '29 is positive on the left, so undo it by subtracting 29.', '29 es positivo a la izquierda, así que se deshace restando 29.'),
        ],
      },
      {
        op: 'both',
        do: L('Multiply both sides by −1', 'Multiplica ambos lados por −1'),
        sym: '×(−1)',
        focus: '−c',
        math: 'c = −20',
        why: L('Multiplying by −1 flips −c to c and 20 to −20.', 'Multiplicar por −1 cambia −c a c y 20 a −20.'),
        alts: [
          no('Keep c = 20', 'Deja c = 20', 'With c = 20, r² = 29 − 20 = 9 gives radius 3, not 7.', 'Con c = 20, r² = 29 − 20 = 9 da radio 3, no 7.'),
          no('Divide 20 by 2 to get −10', 'Divide 20 entre 2 a −10', 'The coefficient of c is −1, not −2, so divide or multiply by −1.', 'El coeficiente de c es −1, no −2, así que divide o multiplica por −1.'),
        ],
      },
    ],
    check: {
      math: '29 − (−20) = 49',
      why: L('With c = −20, r² = 29 − (−20) = 49, so r = √49 = 7.', 'Con c = −20, r² = 29 − (−20) = 49, así que r = √49 = 7.'),
    },
    answer: L('c = −20', 'c = −20'),
  },
]

const FIG212: Lesson['figure'] = {
  scene: AREA_SQ('−3', '9', true),
  caption: L('To complete x² − 6x inside a circle equation, add the missing (−3) × (−3) = 9 corner to both sides.', 'Para completar x² − 6x en una ecuación de círculo, suma la esquina (−3) × (−3) = 9 a ambos lados.'),
}

/* ===================== 21.3 · Central & Inscribed Angles, Arc Length & Sector Area ===================== */

const CIRCLE_INSCRIBED: PlaneScene = plane([-6, 6], [-6, 6], {
  segments: [
    ...circleSegs(0, 0, 5, 'accent'),
    ...arcSegs(0, 0, 5, 0, 90, 'accent2'),
    { from: [0, 0], to: [5, 0], tone: 'accent2' },
    { from: [0, 0], to: [0, 5], tone: 'accent2' },
    { from: [-3, -4], to: [5, 0], tone: 'good' },
    { from: [-3, -4], to: [0, 5], tone: 'good' },
  ],
  points: [
    { x: 0, y: 0, label: 'O (90°)', tone: 'accent2' },
    { x: 5, y: 0, label: 'A', tone: 'accent' },
    { x: 0, y: 5, label: 'B', tone: 'accent' },
    { x: -3, y: -4, label: 'P (45°)', tone: 'good' },
  ],
})

const EX213: Example[] = [
  {
    title: L('Find arc length and sector area for r = 12 and central angle 60°', 'Halla longitud de arco y área del sector con r = 12 y ángulo central 60°'),
    start: 'r = 12, θ = 60°',
    scene: plane([-6, 6], [-6, 6], {
      segments: [
        ...circleSegs(0, 0, 4, 'accent'),
        ...arcSegs(0, 0, 4, 0, 60, 'accent2'),
        { from: [0, 0], to: [4, 0], tone: 'accent2' },
        { from: [0, 0], to: [2, 3.464], tone: 'accent2' },
      ],
      points: [{ x: 0, y: 0, label: '60°', tone: 'accent2' }, { x: 4, y: 0, label: 'r = 12', tone: 'accent' }],
    }),
    steps: [
      {
        op: 'evaluate',
        do: L('Find the fraction of the full 360° circle', 'Halla la fracción del círculo completo de 360°'),
        focus: 'θ = 60°',
        math: '60° / 360° = 1/6',
        why: L('Both arc length and sector area take the exact fraction θ / 360° of the whole circle.', 'Tanto la longitud de arco como el área del sector toman la fracción exacta θ / 360° del círculo.'),
        alts: [
          no('Divide 60° by 180° to get 1/3', 'Divide 60° entre 180° para obtener 1/3', 'A full circle is 360°, not 180°, so the fraction is 60° / 360° = 1/6.', 'Un círculo completo mide 360°, no 180°, así que la fracción es 60° / 360° = 1/6.'),
          no('Multiply 12 × 60 = 720', 'Multiplica 12 × 60 = 720', 'The formula s = r·θ requires radians; with degrees, use (θ / 360°) · 2π·r.', 'La fórmula s = r·θ exige radianes; con grados, usa (θ / 360°) · 2π·r.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Multiply 1/6 by circumference 2π·12 = 24π for arc length', 'Multiplica 1/6 por la circunferencia 2π·12 = 24π para la longitud de arco'),
        focus: '1/6',
        math: 's = (1/6) · 24π = 4π',
        why: L('Arc length is 1/6 of the full circumference 2π·12 = 24π.', 'La longitud de arco es 1/6 de la circunferencia completa 2π·12 = 24π.'),
        alts: [
          no('Use π·12² = 144π for arc length', 'Usa π·12² = 144π para la longitud de arco', 'π·r² is circle area; arc length is a piece of circumference 2π·r.', 'π·r² es el área del círculo; el arco es una parte de la circunferencia 2π·r.'),
          no('Use π·12 = 12π as the circumference', 'Usa π·12 = 12π como circunferencia', 'Circumference is 2π·r = 24π (π times diameter, not π times radius).', 'La circunferencia es 2π·r = 24π (π por diámetro, no π por radio).'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Multiply 1/6 by total area π·12² = 144π for sector area', 'Multiplica 1/6 por el área total π·12² = 144π para el área del sector'),
        focus: '1/6',
        math: 'A = (1/6) · 144π = 24π',
        why: L('Sector area is 1/6 of the circle area π·12² = 144π.', 'El área del sector es 1/6 del área del círculo π·12² = 144π.'),
        scene: {
          kind: 'table',
          head: [L('Part', 'Parte'), L('Angle', 'Ángulo'), L('Length', 'Longitud'), L('Area', 'Área')],
          rows: [
            [L('Full circle', 'Círculo'), '360°', '24π', '144π'],
            [L('Sector (1/6)', 'Sector (1/6)'), '60°', '4π', '24π'],
          ],
          focus: { row: 1 },
        },
        alts: [
          no('Square the fraction: (1/6)² · 144π = 4π', 'Eleva la fracción al cuadrado: (1/6)² · 144π = 4π', 'Only the radius is squared in π·r²; the angle fraction stays 1/6.', 'Solo el radio se eleva al cuadrado en π·r²; la fracción del ángulo sigue siendo 1/6.'),
          no('Multiply 1/6 by 24π again', 'Multiplica 1/6 por 24π otra vez', '24π is the circumference; sector area takes 1/6 of π·r² = 144π.', '24π es la circunferencia; el área del sector toma 1/6 de π·r² = 144π.'),
        ],
      },
    ],
    check: {
      math: '6 · 4 = 24, 6 · 24 = 144',
      why: L('Six 60° slices rebuild the full 24π circumference (6 × 4 = 24) and 144π area (6 × 24 = 144).', 'Seis rebanadas de 60° reconstruyen la circunferencia 24π (6 × 4 = 24) y el área 144π (6 × 24 = 144).'),
    },
    answer: L('Arc length 4π and sector area 24π', 'Longitud de arco 4π y área del sector 24π'),
  },
  {
    title: L('Find θ in radians and sector area when r = 8 and arc length s = 6π', 'Halla θ en radianes y el área del sector cuando r = 8 y el arco es s = 6π'),
    start: 'r = 8, s = 6π',
    scene: {
      kind: 'flow',
      focus: 0,
      nodes: [
        { label: L('1. Use s = r·θ', '1. Usa s = r·θ'), value: '6π = 8·θ' },
        { label: L('2. Solve for θ', '2. Despeja θ'), value: 'θ = 3π/4' },
        { label: L('3. Use A = (1/2)·r²·θ', '3. Usa A = (1/2)·r²·θ'), value: 'A = 24π' },
      ],
    },
    steps: [
      {
        op: 'substitute',
        do: L('Substitute r = 8 and s = 6π into s = r·θ', 'Sustituye r = 8 y s = 6π en s = r·θ'),
        focus: 'r = 8, s = 6π',
        math: '6π = 8·θ',
        why: L('In radians, arc length equals radius times central angle.', 'En radianes, la longitud de arco es el radio por el ángulo central.'),
        alts: [
          no('Write 8 = 6π·θ', 'Escribe 8 = 6π·θ', 'Arc length s = 6π is on the left and radius r = 8 multiplies θ.', 'La longitud de arco s = 6π va a la izquierda y el radio r = 8 multiplica a θ.'),
          no('Multiply 8 × 6π = 48π for θ', 'Multiplica 8 × 6π = 48π para θ', 'Since s = r·θ, divide s by r instead of multiplying.', 'Como s = r·θ, divide s entre r en lugar de multiplicar.'),
        ],
      },
      {
        op: 'both',
        do: L('Divide both sides by 8 and simplify', 'Divide ambos lados entre 8 y simplifica'),
        sym: '÷8',
        focus: '8·θ',
        math: 'θ = 3π/4',
        why: L('6π / 8 reduces by 2 to 3π/4 radians.', '6π / 8 se simplifica entre 2 a 3π/4 radianes.'),
        scene: {
          kind: 'flow',
          focus: 1,
          nodes: [
            { label: L('1. Use s = r·θ', '1. Usa s = r·θ'), value: '6π = 8·θ' },
            { label: L('2. Solve for θ', '2. Despeja θ'), value: 'θ = 3π/4' },
            { label: L('3. Use A = (1/2)·r²·θ', '3. Usa A = (1/2)·r²·θ'), value: 'A = 24π' },
          ],
        },
        alts: [
          no('Write θ = 4π/3', 'Escribe θ = 4π/3', 'Divide arc by radius (6π / 8 = 3π/4), not radius by arc.', 'Divide el arco entre el radio (6π / 8 = 3π/4), no el radio entre el arco.'),
          no('Drop π and write θ = 3/4', 'Quita π y escribe θ = 3/4', 'The arc length is 6π, so π stays in the radian angle 3π/4.', 'La longitud de arco es 6π, así que π permanece en el ángulo 3π/4.'),
        ],
      },
      {
        op: 'substitute',
        do: L('Plug r = 8 and θ = 3π/4 into A = (1/2)·r²·θ', 'Sustituye r = 8 y θ = 3π/4 en A = (1/2)·r²·θ'),
        focus: '3π/4',
        math: 'A = (1/2) · 8² · (3π/4)',
        why: L('In radians, sector area is half of r² times θ.', 'En radianes, el área del sector es la mitad de r² por θ.'),
        alts: [
          no('Omit the factor 1/2', 'Omite el factor 1/2', 'Without 1/2, r²·θ gives twice the true sector area.', 'Sin 1/2, r²·θ da el doble del área real del sector.'),
          no('Use 8 instead of 8²', 'Usa 8 en vez de 8²', 'Sector area scales with r² = 64, whereas arc length uses r = 8.', 'El área del sector usa r² = 64, mientras que el arco usa r = 8.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Compute (1/2) · 64 · (3π/4)', 'Calcula (1/2) · 64 · (3π/4)'),
        focus: '(1/2) · 8² · (3π/4)',
        math: 'A = 24π',
        why: L('(1/2) × 64 = 32, and 32 × 3 ÷ 4 = 24, giving A = 24π.', '(1/2) × 64 = 32, y 32 × 3 ÷ 4 = 24, dando A = 24π.'),
        scene: {
          kind: 'flow',
          focus: 2,
          nodes: [
            { label: L('1. Use s = r·θ', '1. Usa s = r·θ'), value: '6π = 8·θ' },
            { label: L('2. Solve for θ', '2. Despeja θ'), value: 'θ = 3π/4' },
            { label: L('3. Use A = (1/2)·r²·θ', '3. Usa A = (1/2)·r²·θ'), value: 'A = 24π' },
          ],
        },
        alts: [
          no('Get 48π by forgetting 1/2', 'Obtén 48π al olvidar 1/2', '64 × 3/4 = 48 must still be multiplied by 1/2 to give 24π.', '64 × 3/4 = 48 aún debe multiplicarse por 1/2 para dar 24π.'),
          no('Multiply 32 by 4/3 instead of 3/4', 'Multiplica 32 por 4/3 en vez de 3/4', 'Keep the fraction 3/4 upright: 32 × 3/4 = 24.', 'Mantén la fracción 3/4 sin invertir: 32 × 3/4 = 24.'),
        ],
      },
    ],
    check: {
      math: '(3/4) · 8 = 6, (1/2) · 64 · (3/4) = 24',
      why: L('Coefficients of π check: (3/4) × 8 = 6 gives arc 6π, and (1/2) × 64 × (3/4) = 24 gives area 24π.', 'Los coeficientes de π coinciden: (3/4) × 8 = 6 da arco 6π, y (1/2) × 64 × (3/4) = 24 da área 24π.'),
    },
    answer: L('θ = 3π/4 radians and sector area 24π', 'θ = 3π/4 radianes y área del sector 24π'),
  },
  {
    title: L('Inscribed ∠C = 32° and tangent AT meets OB at T: find central ∠O and ∠T', 'Ángulo inscrito ∠C = 32° y tangente AT corta OB en T: halla ∠O central y ∠T'),
    start: '∠C = 32°, ∠A = 90°',
    scene: plane([-4, 6], [-4, 4], {
      segments: [
        ...circleSegs(0, 0, 2.5, 'accent'),
        { from: [0, 0], to: [0, 2.5], tone: 'accent2' },
        { from: [0, 2.5], to: [5.126, 2.5], tone: 'accent2' },
        { from: [0, 0], to: [5.126, 2.5], tone: 'accent2' },
        { from: [-2.5, 0], to: [0, 2.5], tone: 'good' },
        { from: [-2.5, 0], to: [2.247, 1.096], tone: 'good' },
      ],
      points: [
        { x: 0, y: 0, label: 'O', tone: 'accent' },
        { x: 0, y: 2.5, label: 'A', tone: 'accent2' },
        { x: 2.247, y: 1.096, label: 'B', tone: 'accent2' },
        { x: -2.5, y: 0, label: 'C (32°)', tone: 'good' },
        { x: 5.126, y: 2.5, label: 'T', tone: 'accent2' },
      ],
    }),
    steps: [
      {
        op: 'evaluate',
        do: L('Double inscribed angle ∠C to get central angle ∠O', 'Duplica el ángulo inscrito ∠C para hallar el ángulo central ∠O'),
        focus: '∠C = 32°',
        math: '∠O = 2 · 32° = 64°',
        why: L('By the Inscribed Angle Theorem, the central angle is twice the inscribed angle on the same arc.', 'Por el teorema del ángulo inscrito, el ángulo central mide el doble del ángulo inscrito sobre el mismo arco.'),
        alts: [
          no('Divide 32° by 2 to get 16°', 'Divide 32° entre 2 para obtener 16°', 'The inscribed angle is the smaller half; the central angle is twice as large, 64°.', 'El ángulo inscrito es la mitad menor; el ángulo central es el doble, 64°.'),
          no('Keep ∠O = 32°', 'Deja ∠O = 32°', 'Only two inscribed angles on the same arc are equal; the central angle is 2 × 32° = 64°.', 'Solo dos ángulos inscritos sobre el mismo arco son iguales; el central vale 2 × 32° = 64°.'),
        ],
      },
      {
        op: 'substitute',
        do: L('Sum the angles in right triangle OAT to 180°', 'Suma los ángulos del triángulo rectángulo OAT a 180°'),
        focus: '∠O = 2 · 32° = 64°',
        math: '64° + 90° + ∠T = 180°',
        why: L('A tangent is perpendicular to the radius at A (∠A = 90°), and angles in a triangle sum to 180°.', 'Una tangente es perpendicular al radio en A (∠A = 90°), y los ángulos de un triángulo suman 180°.'),
        alts: [
          no('Use 32° inside triangle OAT', 'Usa 32° dentro del triángulo OAT', 'At center O, the triangle angle is central angle ∠O = 64°, not inscribed angle 32°.', 'En el centro O, el ángulo del triángulo es el central ∠O = 64°, no el inscrito 32°.'),
          no('Set the sum equal to 360°', 'Iguala la suma a 360°', 'Triangle interior angles sum to 180°, not 360°.', 'Los ángulos interiores de un triángulo suman 180°, no 360°.'),
        ],
      },
      {
        op: 'both',
        do: L('Subtract 64° + 90° = 154° from both sides', 'Resta 64° + 90° = 154° a ambos lados'),
        sym: '−154°',
        focus: '64° + 90°',
        math: '∠T = 26°',
        why: L('180° − 154° = 26° gives the acute angle at tangent intersection T.', '180° − 154° = 26° da el ángulo agudo en el cruce T con la tangente.'),
        alts: [
          no('Compute 180° − 64° = 116°', 'Calcula 180° − 64° = 116°', 'You must also subtract the 90° tangent-radius angle: 90° − 64° = 26°.', 'También debes restar el ángulo de 90° entre radio y tangente: 90° − 64° = 26°.'),
          no('Compute 90° − 32° = 58°', 'Calcula 90° − 32° = 58°', '∠O is 64°, not 32°, so ∠T = 90° − 64° = 26°.', '∠O vale 64°, no 32°, así que ∠T = 90° − 64° = 26°.'),
        ],
      },
    ],
    check: {
      math: '64 + 90 + 26 = 180, 64 / 2 = 32',
      why: L('Triangle angles add to 64 + 90 + 26 = 180, and half the 64° central angle equals 32°.', 'Los ángulos del triángulo suman 64 + 90 + 26 = 180, y la mitad del ángulo central de 64° es 32°.'),
    },
    answer: L('∠O = 64° and ∠T = 26°', '∠O = 64° y ∠T = 26°'),
  },
]

const FIG213: Lesson['figure'] = {
  scene: CIRCLE_INSCRIBED,
  caption: L('Central angle ∠AOB = 90° cuts 1/4 of the circle, while inscribed angle ∠APB sharing arc AB measures half as much: 45°.', 'El ángulo central ∠AOB = 90° corta 1/4 del círculo, mientras que el ángulo inscrito ∠APB en el arco AB mide la mitad: 45°.'),
}

const STEPS213: Example = {
  title: L('Find sector area A and inscribed angle θ for r = 9 and central angle 120°', 'Halla el área del sector A y el ángulo inscrito θ con r = 9 y ángulo central 120°'),
  start: 'A = (120° / 360°) · 9² · π, θ = 120° / 2',
  scene: plane([-6, 6], [-6, 6], {
    segments: [
      ...circleSegs(0, 0, 4, 'accent'),
      ...arcSegs(0, 0, 4, 0, 120, 'accent2'),
      { from: [0, 0], to: [4, 0], tone: 'accent2' },
      { from: [0, 0], to: [-2, 3.464], tone: 'accent2' },
    ],
    points: [{ x: 0, y: 0, label: '120°', tone: 'accent2' }, { x: 4, y: 0, label: 'r = 9', tone: 'accent' }],
  }),
  steps: [
    {
      op: 'evaluate',
      do: L('Reduce the central-angle fraction 120° / 360° to 1/3', 'Reduce la fracción del ángulo central 120° / 360° a 1/3'),
      focus: '(120° / 360°)',
      parts: ['(120° / 360°)', '9²', '120° / 2'],
      math: 'A = (1/3) · 9² · π, θ = 120° / 2',
      why: L('120° is 1/3 of a 360° circle, simplifying the sector formula immediately.', '120° es 1/3 de un círculo de 360°, lo que simplifica la fórmula del sector de inmediato.'),
      alts: [
        no('Square 9 before finding the circle fraction', 'Eleva 9 al cuadrado antes de hallar la fracción del círculo', 'Simplify 120° / 360° = 1/3 first so you know what slice of the circle you are measuring.', 'Simplifica primero 120° / 360° = 1/3 para saber qué fracción del círculo estás midiendo.'),
        no('Compute the inscribed angle before simplifying the sector fraction', 'Calcula el ángulo inscrito antes de simplificar la fracción del sector', 'Reduce 120° / 360° = 1/3 first to unlock the sector calculation cleanly.', 'Reduce primero 120° / 360° = 1/3 para destrabar el cálculo del sector.'),
      ],
    },
    {
      op: 'evaluate',
      do: L('Evaluate the squared radius: 9² = 81', 'Calcula el radio al cuadrado: 9² = 81'),
      focus: '9²',
      parts: ['(1/3)', '9²', '120° / 2'],
      math: 'A = (1/3) · 81 · π, θ = 120° / 2',
      why: L('Exponents come before multiplication, so square r = 9 to get 81.', 'Las potencias van antes que la multiplicación, así que eleva r = 9 al cuadrado para obtener 81.'),
      alts: [
        no('Multiply 1/3 by 9 before squaring', 'Multiplica 1/3 por 9 antes de elevar al cuadrado', 'Squaring comes first: (1/3) · 9² = 27, whereas (9/3)² = 9 is three times too small.', 'Elevar al cuadrado va primero: (1/3) · 9² = 27, mientras que (9/3)² = 9 es tres veces menor.'),
        no('Jump to the inscribed angle before evaluating 9²', 'Salta al ángulo inscrito antes de evaluar 9²', 'Finish squaring r = 9 first so the sector area only needs one multiplication.', 'Termina primero de elevar r = 9 al cuadrado para que el área solo necesite un producto.'),
      ],
    },
    {
      op: 'evaluate',
      do: L('Multiply (1/3) · 81 = 27 to finish the sector area', 'Multiplica (1/3) · 81 = 27 para terminar el área del sector'),
      focus: '(1/3) · 81',
      parts: ['(1/3) · 81', 'π', '120° / 2'],
      math: 'A = 27π, θ = 120° / 2',
      why: L('One-third of 81π is 27π.', 'Un tercio de 81π es 27π.'),
      alts: [
        no('Replace π with a rounded decimal now', 'Sustituye π por un decimal aproximado ahora', 'Keep π exact and multiply (1/3) · 81 = 27 first.', 'Mantén π exacto y multiplica primero (1/3) · 81 = 27.'),
        no('Leave (1/3) · 81 unfinished', 'Deja (1/3) · 81 sin calcular', 'Finish (1/3) · 81 = 27 to lock in sector area A = 27π.', 'Completa (1/3) · 81 = 27 para fijar el área del sector A = 27π.'),
      ],
    },
    {
      op: 'evaluate',
      do: L('Divide 120° by 2 for the inscribed angle', 'Divide 120° entre 2 para el ángulo inscrito'),
      focus: '120° / 2',
      parts: ['A = 27π', 'θ', '120° / 2'],
      math: 'A = 27π, θ = 60°',
      why: L('Any inscribed angle on the same arc measures half the central angle: 120° ÷ 2 = 60°.', 'Todo ángulo inscrito sobre el mismo arco mide la mitad del ángulo central: 120° ÷ 2 = 60°.'),
      alts: [
        no('Change the completed sector area A = 27π', 'Cambia el área ya resuelta A = 27π', 'A = 27π is finished; now compute 120° / 2.', 'A = 27π ya está lista; ahora calcula 120° / 2.'),
        no('Leave θ unevaluated', 'Deja θ sin evaluar', 'Evaluate 120° / 2 = 60° to find the inscribed angle.', 'Evalúa 120° / 2 = 60° para hallar el ángulo inscrito.'),
      ],
    },
  ],
  check: {
    math: '3 · 27 = 81, 2 · 60 = 120',
    why: L('Three 120° sectors rebuild the 81π circle (3 × 27 = 81), and twice the 60° inscribed angle gives 120°.', 'Tres sectores de 120° reconstruyen el círculo de 81π (3 × 27 = 81), y el doble del ángulo inscrito de 60° da 120°.'),
  },
  answer: L('Sector area 27π and inscribed angle 60°', 'Área del sector 27π y ángulo inscrito 60°'),
}

/* ===================== 21.4 · 2D Area, 3D Volume & Dimension Scaling ===================== */

const SCALE_TABLE = (focusRow: number, vB = '?'): Scene => ({
  kind: 'table',
  head: [L('Measure', 'Medida'), 'A', 'B', L('Factor', 'Factor')],
  rows: [
    [L('Area', 'Área'), '24', '216', 'k² = 9'],
    [L('Length', 'Longitud'), '1', '3', 'k = 3'],
    [L('Volume', 'Volumen'), '15', vB, 'k³ = 27'],
  ],
  focus: { row: focusRow },
})

const EX214: Example[] = [
  {
    title: L('A cone has diameter 12 and volume 96π. Find its height h', 'Un cono tiene diámetro 12 y volumen 96π. Halla su altura h'),
    start: 'd = 12, V = 96π',
    scene: {
      kind: 'flow',
      focus: 0,
      nodes: [
        { label: L('1. Divide diameter by 2', '1. Divide diámetro entre 2'), value: 'r = 6' },
        { label: L('2. Plug into cone V', '2. Sustituye en V del cono'), value: '(1/3)·π·6²·h = 96π' },
        { label: L('3. Divide by 12π', '3. Divide entre 12π'), value: 'h = 8' },
      ],
    },
    steps: [
      {
        op: 'evaluate',
        do: L('Divide diameter d = 12 by 2 to find radius r', 'Divide el diámetro d = 12 entre 2 para hallar el radio r'),
        focus: 'd = 12',
        math: 'r = 12 / 2 = 6',
        why: L('Volume formulas require the radius r, which is half the diameter.', 'Las fórmulas de volumen usan el radio r, que es la mitad del diámetro.'),
        alts: [
          no('Plug d = 12 directly in for r', 'Sustituye d = 12 directamente en r', 'Using diameter instead of radius makes r² four times too large (144 instead of 36).', 'Usar el diámetro en vez del radio hace r² cuatro veces mayor (144 en lugar de 36).'),
          no('Double 12 to get 24', 'Duplica 12 a 24', 'Diameter is already 2r, so divide by 2 rather than multiplying.', 'El diámetro ya es 2r, así que divide entre 2 en vez de multiplicar.'),
        ],
      },
      {
        op: 'substitute',
        do: L('Substitute r = 6 and V = 96π into V = (1/3)·π·r²·h', 'Sustituye r = 6 y V = 96π en V = (1/3)·π·r²·h'),
        focus: 'r = 12 / 2 = 6',
        math: '(1/3)·π·6²·h = 96π',
        why: L('A cone holds one-third the volume of a cylinder with the same base and height.', 'Un cono tiene un tercio del volumen de un cilindro con la misma base y altura.'),
        scene: {
          kind: 'flow',
          focus: 1,
          nodes: [
            { label: L('1. Divide diameter by 2', '1. Divide diámetro entre 2'), value: 'r = 6' },
            { label: L('2. Plug into cone V', '2. Sustituye en V del cono'), value: '(1/3)·π·6²·h = 96π' },
            { label: L('3. Divide by 12π', '3. Divide entre 12π'), value: 'h = 8' },
          ],
        },
        alts: [
          no('Use cylinder formula π·6²·h = 96π', 'Usa la fórmula del cilindro π·6²·h = 96π', 'A cone tapers to a point, so you must include the 1/3 factor.', 'Un cono termina en punta, así que debes incluir el factor 1/3.'),
          no('Use 6 instead of 6²', 'Usa 6 en vez de 6²', 'The circular base has area π·r² = 36π, not 6π.', 'La base circular tiene área π·r² = 36π, no 6π.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Evaluate (1/3)·6² = 12', 'Calcula (1/3)·6² = 12'),
        focus: '(1/3)·π·6²·h',
        math: '12π·h = 96π',
        why: L('6² = 36, and one-third of 36 is 12.', '6² = 36, y un tercio de 36 es 12.'),
        alts: [
          no('Compute (6/3)² = 4', 'Calcula (6/3)² = 4', 'Square 6 first (36), then take 1/3 of 36 to get 12.', 'Eleva 6 al cuadrado primero (36) y luego toma 1/3 de 36 para obtener 12.'),
          no('Multiply 3 × 36 = 108', 'Multiplica 3 × 36 = 108', 'The formula multiplies by 1/3 (dividing by 3), not by 3.', 'La fórmula multiplica por 1/3 (divide entre 3), no multiplica por 3.'),
        ],
      },
      {
        op: 'both',
        do: L('Divide both sides by 12π to isolate h', 'Divide ambos lados entre 12π para aislar h'),
        sym: '÷12π',
        focus: '12π',
        math: 'h = 8',
        why: L('π cancels cleanly on both sides, and 96 ÷ 12 = 8.', 'π se cancela limpiamente en ambos lados, y 96 ÷ 12 = 8.'),
        scene: {
          kind: 'flow',
          focus: 2,
          nodes: [
            { label: L('1. Divide diameter by 2', '1. Divide diámetro entre 2'), value: 'r = 6' },
            { label: L('2. Plug into cone V', '2. Sustituye en V del cono'), value: '(1/3)·π·6²·h = 96π' },
            { label: L('3. Divide by 12π', '3. Divide entre 12π'), value: 'h = 8' },
          ],
        },
        alts: [
          no('Leave π in the height: h = 8π', 'Deja π en la altura: h = 8π', 'Since π appears on both sides, π / π = 1 cancels out completely.', 'Como π aparece en ambos lados, π / π = 1 se cancela por completo.'),
          no('Subtract 12 from 96 to get 84', 'Resta 12 a 96 para obtener 84', '12π multiplies h, so undo multiplication by dividing.', '12π multiplica a h, así que se deshace dividiendo.'),
        ],
      },
    ],
    check: {
      math: '(1/3) · 36 · 8 = 96',
      why: L('Checking coefficients of π: (1/3) × 6² × 8 = 12 × 8 = 96, matching V = 96π.', 'Comprobando coeficientes de π: (1/3) × 6² × 8 = 12 × 8 = 96, igual a V = 96π.'),
    },
    answer: L('h = 8', 'h = 8'),
  },
  {
    title: L('Find the volume of a hollow pipe with R = 5, r = 3, and height h = 10', 'Halla el volumen de un tubo hueco con R = 5, r = 3 y altura h = 10'),
    start: 'V = π·R²·h − π·r²·h',
    scene: plane([-6, 6], [-6, 6], {
      segments: [
        ...circleSegs(0, 0, 5, 'accent'),
        ...circleSegs(0, 0, 3, 'accent2'),
        { from: [0, 0], to: [5, 0], tone: 'accent' },
        { from: [0, 0], to: [0, 3], tone: 'accent2' },
      ],
      points: [
        { x: 0, y: 0, label: 'O', tone: 'ink' },
        { x: 5, y: 0, label: 'R = 5', tone: 'accent' },
        { x: 0, y: 3, label: 'r = 3', tone: 'accent2' },
      ],
    }),
    steps: [
      {
        op: 'factor',
        do: L('Factor out π·h to isolate the ring area', 'Factoriza π·h para aislar el área del anillo'),
        focus: 'π·R²·h − π·r²·h',
        math: 'V = π·h·(R² − r²)',
        why: L('Outer cylinder minus inner cylinder equals ring base area π·(R² − r²) times height h.', 'Cilindro exterior menos cilindro interior equivale al área del anillo π·(R² − r²) por la altura h.'),
        alts: [
          no('Rewrite as π·h·(R − r)²', 'Reescribe como π·h·(R − r)²', 'R² − r² is not (R − r)²: 5² − 3² = 16, whereas (5 − 3)² = 4.', 'R² − r² no es (R − r)²: 5² − 3² = 16, mientras que (5 − 3)² = 4.'),
          no('Add the two volumes instead of subtracting', 'Suma ambos volúmenes en vez de restar', 'A hollow pipe removes the inner core, so subtract the inner volume.', 'Un tubo hueco quita el núcleo interior, así que resta el volumen interior.'),
        ],
      },
      {
        op: 'substitute',
        do: L('Substitute R = 5, r = 3, and h = 10', 'Sustituye R = 5, r = 3 y h = 10'),
        focus: 'π·h·(R² − r²)',
        math: 'V = π·10·(5² − 3²)',
        why: L('Place the outer radius 5 first and inner radius 3 second.', 'Coloca primero el radio exterior 5 y segundo el radio interior 3.'),
        alts: [
          no('Use 5 − 3 = 2 without squaring', 'Usa 5 − 3 = 2 sin elevar al cuadrado', 'Circular areas depend on squared radii: 5² − 3² = 25 − 9 = 16.', 'Las áreas circulares dependen de radios al cuadrado: 5² − 3² = 25 − 9 = 16.'),
          no('Swap R and r to get 3² − 5²', 'Intercambia R y r para obtener 3² − 5²', 'Volume must be positive: subtract smaller inner radius squared from outer radius squared.', 'El volumen debe ser positivo: resta el radio interior al cuadrado del exterior al cuadrado.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Compute 5² − 3² = 16 and multiply by 10π', 'Calcula 5² − 3² = 16 y multiplica por 10π'),
        focus: '(5² − 3²)',
        math: 'V = π·10·16 = 160π',
        why: L('25 − 9 = 16, and 10 × 16 = 160 gives 160π.', '25 − 9 = 16, y 10 × 16 = 160 da 160π.'),
        scene: {
          kind: 'bar',
          bars: [{
            label: L('Outer 250π', 'Exterior 250π'),
            parts: [
              { label: L('Metal 160π', 'Metal 160π'), size: 160, tone: 'accent' },
              { label: L('Hole 90π', 'Hueco 90π'), size: 90, tone: 'accent2' },
            ],
          }],
        },
        alts: [
          no('Get 40π from (5 − 3)² = 4', 'Obtén 40π usando (5 − 3)² = 4', 'The hollow ring area is 25π − 9π = 16π, not 4π.', 'El área del anillo hueco es 25π − 9π = 16π, no 4π.'),
          no('Forget to multiply by height h = 10', 'Olvida multiplicar por la altura h = 10', '16π is only the 2D ring cross-section; multiply by h = 10 for 3D volume 160π.', '16π es solo la sección 2D del anillo; multiplica por h = 10 para el volumen 3D de 160π.'),
        ],
      },
    ],
    check: {
      math: '250 − 90 = 160',
      why: L('Outer cylinder 250π minus inner cylinder 90π equals 160π (250 − 90 = 160).', 'Cilindro exterior 250π menos interior 90π da 160π (250 − 90 = 160).'),
    },
    answer: L('160π', '160π'),
  },
  {
    title: L('Similar prisms A and B have surface areas 24 and 216. If A has volume 15, find B’s volume', 'Dos prismas semejantes A y B tienen áreas 24 y 216. Si A tiene volumen 15, halla el volumen de B'),
    start: 'A₁ = 24, A₂ = 216, V₁ = 15',
    scene: SCALE_TABLE(0),
    steps: [
      {
        op: 'evaluate',
        do: L('Divide the surface areas to get k²', 'Divide las áreas superficiales para obtener k²'),
        focus: 'A₁ = 24, A₂ = 216',
        math: 'k² = 216 / 24 = 9',
        why: L('For similar solids with linear scale factor k, the ratio of areas equals k².', 'En sólidos semejantes con factor lineal k, la razón de áreas equivale a k².'),
        alts: [
          no('Set linear scale factor k = 9', 'Toma el factor lineal k = 9', '216 / 24 = 9 is the area ratio k², so take √9 = 3 to find k.', '216 / 24 = 9 es la razón de áreas k², así que saca √9 = 3 para hallar k.'),
          no('Multiply volume 15 by 9 directly', 'Multiplica el volumen 15 por 9 directamente', '9 is k² (for area), whereas volume scales by k³ = 27.', '9 es k² (para área), mientras que el volumen escala por k³ = 27.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Take √9 to find the linear scale factor k', 'Saca √9 para hallar el factor lineal k'),
        focus: 'k² = 216 / 24 = 9',
        math: 'k = √9 = 3',
        why: L('Taking the square root moves from 2D area scale k² back to 1D length scale k.', 'Sacar la raíz cuadrada pasa de la escala 2D de área k² a la escala 1D de longitud k.'),
        scene: SCALE_TABLE(1),
        alts: [
          no('Divide 9 by 2 to get k = 4.5', 'Divide 9 entre 2 para k = 4.5', 'Undo squaring with a square root, not division by 2: √9 = 3.', 'Deshaz el cuadrado con raíz cuadrada, no dividiendo entre 2: √9 = 3.'),
          no('Square 9 to get 81', 'Eleva 9 al cuadrado a 81', '9 is already k²; find k first before cubing to k³.', '9 ya es k²; halla k primero antes de elevar al cubo a k³.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Cube k = 3 to get the volume scale factor k³', 'Eleva k = 3 al cubo para hallar el factor de volumen k³'),
        focus: 'k = √9 = 3',
        math: 'k³ = 3³ = 27',
        why: L('Multiplying all three dimensions by 3 multiplies volume by 3³ = 27.', 'Multiplicar las tres dimensiones por 3 multiplica el volumen por 3³ = 27.'),
        alts: [
          no('Compute 3 × 3 = 9', 'Calcula 3 × 3 = 9', '3³ is 3 × 3 × 3 = 27, not 3 × 3 = 9.', '3³ es 3 × 3 × 3 = 27, no 3 × 3 = 9.'),
          no('Keep k = 3 for volume', 'Usa k = 3 para el volumen', 'Volume has three dimensions (length, width, height), so it scales by k³ = 27.', 'El volumen tiene tres dimensiones (largo, ancho, alto), así que escala por k³ = 27.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Multiply Prism A’s volume 15 by k³ = 27', 'Multiplica el volumen 15 del prisma A por k³ = 27'),
        focus: 'k³ = 3³ = 27',
        math: 'V₂ = 15 · 27 = 405',
        why: L('15 × 27 = 405 gives the exact volume of similar Prism B.', '15 × 27 = 405 da el volumen exacto del prisma semejante B.'),
        scene: SCALE_TABLE(2, '405'),
        alts: [
          no('Multiply 15 by 9 to get 135', 'Multiplica 15 por 9 para obtener 135', '135 uses the area factor k² = 9 instead of the volume factor k³ = 27.', '135 usa el factor de área k² = 9 en lugar del factor de volumen k³ = 27.'),
          no('Add 27 to 15 to get 42', 'Suma 27 a 15 para obtener 42', 'Scaling multiplies volume by k³ = 27 rather than adding.', 'El escalado multiplica el volumen por k³ = 27 en vez de sumar.'),
        ],
      },
    ],
    check: {
      math: '24 · 3² = 216, 15 · 3³ = 405',
      why: L('Linear factor k = 3 scales area by 9 (24 × 9 = 216) and volume by 27 (15 × 27 = 405).', 'El factor lineal k = 3 escala el área por 9 (24 × 9 = 216) y el volumen por 27 (15 × 27 = 405).'),
    },
    answer: L('405', '405'),
  },
]

const FIG214: Lesson['figure'] = {
  scene: {
    kind: 'table',
    head: ['k', L('Length (k)', 'Longitud (k)'), L('Area (k²)', 'Área (k²)'), L('Volume (k³)', 'Volumen (k³)')],
    rows: [
      ['2', '×2', '×4', '×8'],
      ['3', '×3', '×9', '×27'],
      ['4', '×4', '×16', '×64'],
    ],
    focus: { row: 1 },
  },
  caption: L('The Scaling Power Law: multiplying all linear dimensions by k scales 2D area by k² and 3D volume by k³.', 'La ley de potencias de escala: multiplicar cada dimensión lineal por k escala el área 2D por k² y el volumen 3D por k³.'),
}

const STEPS214: Example = {
  title: L('Solve for height h of a cone with radius 6 and volume 120π', 'Halla la altura h de un cono con radio 6 y volumen 120π'),
  start: '(1/3) · 6² · π · h = 120π',
  scene: {
    kind: 'flow',
    focus: 0,
    nodes: [
      { label: L('1. Square radius 6', '1. Eleva radio 6 al cuadrado'), value: '6² = 36' },
      { label: L('2. Multiply (1/3) · 36', '2. Multiplica (1/3) · 36'), value: '12π · h = 120π' },
      { label: L('3. Divide by 12π', '3. Divide entre 12π'), value: 'h = 10' },
    ],
  },
  steps: [
    {
      op: 'evaluate',
      do: L('Evaluate the squared radius: 6² = 36', 'Evalúa el radio al cuadrado: 6² = 36'),
      focus: '6²',
      parts: ['(1/3)', '6²', '120π'],
      math: '(1/3) · 36 · π · h = 120π',
      why: L('Exponents come before multiplication, so evaluate 6² = 36 first.', 'Las potencias van antes que la multiplicación, así que evalúa primero 6² = 36.'),
      alts: [
        no('Multiply 1/3 by 6 before squaring', 'Multiplica 1/3 por 6 antes de elevar al cuadrado', 'Squaring comes first: (1/3) · 6² = 12, whereas (6/3)² = 4 is three times too small.', 'Elevar al cuadrado va primero: (1/3) · 6² = 12, mientras que (6/3)² = 4 es tres veces menor.'),
        no('Divide 120π by 6 right away', 'Divide 120π entre 6 de inmediato', 'The left coefficient is (1/3) · 6² = 12, not 6; square 6 first.', 'El coeficiente izquierdo es (1/3) · 6² = 12, no 6; eleva 6 al cuadrado primero.'),
      ],
    },
    {
      op: 'evaluate',
      do: L('Multiply (1/3) · 36 = 12 to simplify the left coefficient', 'Multiplica (1/3) · 36 = 12 para simplificar el coeficiente izquierdo'),
      focus: '(1/3) · 36',
      parts: ['(1/3) · 36', 'π · h', '120π'],
      math: '12π · h = 120π',
      why: L('One-third of 36 is 12, leaving a clean one-step equation.', 'Un tercio de 36 es 12, dejando una ecuación limpia de un paso.'),
      scene: {
        kind: 'flow',
        focus: 1,
        nodes: [
          { label: L('1. Square radius 6', '1. Eleva radio 6 al cuadrado'), value: '6² = 36' },
          { label: L('2. Multiply (1/3) · 36', '2. Multiplica (1/3) · 36'), value: '12π · h = 120π' },
          { label: L('3. Divide by 12π', '3. Divide entre 12π'), value: 'h = 10' },
        ],
      },
      alts: [
        no('Leave (1/3) · 36 unsimplified', 'Deja (1/3) · 36 sin simplificar', 'Combine the numeric factors (1/3) · 36 = 12 before dividing.', 'Combina los factores numéricos (1/3) · 36 = 12 antes de dividir.'),
        no('Subtract 36 from 120π', 'Resta 36 a 120π', '36 multiplies π · h; simplify (1/3) · 36 = 12 and divide instead.', '36 multiplica a π · h; simplifica (1/3) · 36 = 12 y divide en su lugar.'),
      ],
    },
    {
      op: 'both',
      do: L('Divide both sides by 12π to isolate h', 'Divide ambos lados entre 12π para aislar h'),
      sym: '÷12π',
      focus: '12π',
      parts: ['12π', 'h', '120π'],
      math: 'h = 10',
      why: L('Both π factors cancel, and 120 ÷ 12 = 10.', 'Ambos factores π se cancelan, y 120 ÷ 12 = 10.'),
      scene: {
        kind: 'flow',
        focus: 2,
        nodes: [
          { label: L('1. Square radius 6', '1. Eleva radio 6 al cuadrado'), value: '6² = 36' },
          { label: L('2. Multiply (1/3) · 36', '2. Multiplica (1/3) · 36'), value: '12π · h = 120π' },
          { label: L('3. Divide by 12π', '3. Divide entre 12π'), value: 'h = 10' },
        ],
      },
      alts: [
        no('Divide both sides by h', 'Divide ambos lados entre h', 'We want h alone, so divide by its coefficient 12π, not by h.', 'Queremos aislar h, así que divide entre su coeficiente 12π, no entre h.'),
        no('Divide both sides by 120π', 'Divide ambos lados entre 120π', 'Dividing by 120π leaves h/10 = 1; divide by 12π to isolate h = 10.', 'Dividir entre 120π deja h/10 = 1; divide entre 12π para aislar h = 10.'),
      ],
    },
  ],
  check: {
    math: '(1/3) · 36 · 10 = 120',
    why: L('(1/3) × 6² × 10 = 12 × 10 = 120, matching V = 120π.', '(1/3) × 6² × 10 = 12 × 10 = 120, igual a V = 120π.'),
  },
  answer: L('h = 10', 'h = 10'),
}

/* ===================== UNIT 21 DEFINITION ===================== */

export const U21: Unit = {
  id: 'u21',
  title: L('Coordinate Circles, Arcs, Area & 3D Volume', 'Círculos en el plano, arcos, áreas y volumen 3D'),
  summary: L(
    'Circle equations in the coordinate plane, completing the square for center and radius, central/inscribed angles and sectors, and 2D area & 3D volume scaling.',
    'Ecuaciones del círculo en el plano, completar el cuadrado para centro y radio, ángulos centrales/inscritos y sectores, y áreas 2D y volúmenes 3D.',
  ),
  lessons: [
    /* ---------- 21.1 ---------- */
    {
      id: '21.1',
      unitId: 'u21',
      skill: 'circle-equations',
      minutes: 13,
      title: L('Circles in the Coordinate Plane', 'Círculos en el plano de coordenadas'),
      objective: L(
        'Write and interpret standard circle equations, read centers and radii cleanly, and test point positions.',
        'Escribir e interpretar ecuaciones estándar de círculos, leer centros y radios con precisión y probar posiciones de puntos.',
      ),
      teach: [
        L(
          'A circle is the set of all points (x, y) at a fixed radius r from center (h, k). Drawing legs |x − h| and |y − k| with hypotenuse r turns the Pythagorean theorem into the standard equation (x − h)² + (y − k)² = r². For example, (x − 2)² + (y + 1)² = 9 has center (2, −1) and radius r = √9 = 3.',
          'Un círculo es el conjunto de todos los puntos (x, y) a un radio fijo r del centro (h, k). Trazar catetos |x − h| y |y − k| con hipotenusa r convierte Pitágoras en la ecuación estándar (x − h)² + (y − k)² = r². Así, (x − 2)² + (y + 1)² = 9 tiene centro (2, −1) y radio r = √9 = 3.',
        ),
        L(
          'Because the formula subtracts h and k, flip both signs inside the parentheses to read the center: (x − 2)² gives h = 2, and (y + 1)² gives k = −1. The right side is r², never r, so always take √(r²) for radius and double r for diameter 2r. Shifting a circle changes only (h, k): moving 4 right adds 4 to h, and moving 3 down subtracts 3 from k.',
          'Como la fórmula resta h y k, cambia ambos signos dentro de los paréntesis para leer el centro: (x − 2)² da h = 2 y (y + 1)² da k = −1. El lado derecho es r², nunca r, así que saca √(r²) para el radio y duplica r para el diámetro 2r. Trasladar el círculo solo cambia (h, k): mover 4 a la derecha suma 4 a h, y bajar 3 resta 3 a k.',
        ),
        L(
          'To test whether a point (x₀, y₀) sits inside, on, or outside a circle, compute d² = (x₀ − h)² + (y₀ − k)² and compare against r²: d² < r² is inside, d² = r² is on, and d² > r² is outside. Given two diameter endpoints on the SAT, average them for center (h, k) and compute r² to either endpoint.',
          'Para probar si un punto (x₀, y₀) queda dentro, sobre o fuera, calcula d² = (x₀ − h)² + (y₀ − k)² y compáralo con r²: d² < r² está dentro, d² = r² sobre y d² > r² fuera. Con dos extremos de diámetro en el SAT, promédialos para el centro (h, k) y calcula r² hasta un extremo.',
        ),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'scene',
            title: L('Circle (x − 2)² + (y + 1)² = 9 and testing point positions', 'Círculo (x − 2)² + (y + 1)² = 9 y prueba de posición de puntos'),
            frames: [
              {
                scene: plane([-3, 7], [-5, 5], {
                  segments: [...circleSegs(2, -1, 3), { from: [2, -1], to: [2, 2], tone: 'accent2' }],
                  points: [{ x: 2, y: -1, label: '(2, −1)', tone: 'accent' }, { x: 2, y: 2, label: 'r = 3', tone: 'accent2' }],
                }),
                caption: L('Center (2, −1) and radius r = √9 = 3 define (x − 2)² + (y + 1)² = 9.', 'El centro (2, −1) y el radio r = √9 = 3 definen (x − 2)² + (y + 1)² = 9.'),
              },
              {
                scene: plane([-3, 7], [-5, 5], {
                  segments: [
                    ...circleSegs(2, -1, 3),
                    { from: [2, -1], to: [4, -1], tone: 'good' },
                    { from: [4, -1], to: [4, 1], tone: 'good' },
                    { from: [2, -1], to: [4, 1], tone: 'good' },
                  ],
                  points: [{ x: 2, y: -1, label: '(2, −1)', tone: 'accent' }, { x: 4, y: 1, label: '(4, 1)', tone: 'good' }],
                }),
                caption: L('Test (4, 1): 2² + 2² = 8 < 9, so (4, 1) lies inside the circle.', 'Prueba (4, 1): 2² + 2² = 8 < 9, así que (4, 1) queda dentro del círculo.'),
              },
              {
                scene: plane([-3, 7], [-5, 5], {
                  segments: [...circleSegs(2, -1, 3), { from: [2, -1], to: [5, 2], tone: 'bad' }],
                  points: [{ x: 2, y: -1, label: '(2, −1)', tone: 'accent' }, { x: 5, y: 2, label: '(5, 2)', tone: 'bad' }],
                }),
                caption: L('Test (5, 2): 3² + 3² = 18 > 9, so (5, 2) lies outside the circle.', 'Prueba (5, 2): 3² + 3² = 18 > 9, así que (5, 2) queda fuera del círculo.'),
              },
            ],
          },
        },
        {
          after: 1,
          graphic: {
            kind: 'compare',
            title: L('Reading (x − 2)² + (y + 1)² = 9 without SAT traps', 'Leer (x − 2)² + (y + 1)² = 9 sin caer en trampas del SAT'),
            cols: [
              {
                heading: L('Trap: keeping signs & r²', 'Trampa: conservar signos y r²'),
                tone: 'bad',
                steps: [
                  { parts: ['(x − 2)² + (y + 1)² = 9'] },
                  { parts: ['h = −2, k = 1'], badge: { tone: 'bad', text: L('Unflipped signs', 'Signos sin cambiar') } },
                  { parts: ['r', '9'], badge: { tone: 'bad', text: L('Forgot √', 'Olvidó √') } },
                ],
                footer: L('Both the center and radius are wrong.', 'Tanto el centro como el radio están mal.'),
              },
              {
                heading: L('Rule: opposite signs & √(r²)', 'Regla: signos opuestos y √(r²)'),
                tone: 'good',
                steps: [
                  { parts: ['(x − 2)² + (y − (−1))² = 3²'] },
                  { parts: ['h = 2, k = −1'], badge: { tone: 'good', text: L('Opposite signs', 'Signos opuestos') } },
                  { parts: ['r', '√9 = 3'], badge: { tone: 'good', text: L('Radius r = 3', 'Radio r = 3') } },
                ],
                footer: L('Matches (x − h)² + (y − k)² = r² cleanly.', 'Coincide con (x − h)² + (y − k)² = r² con claridad.'),
              },
            ],
          },
        },
      ],
      keyPoints: [
        { label: L('Standard equation', 'Ecuación estándar'), text: L('(x − h)² + (y − k)² = r² represents a circle with center (h, k) and radius r > 0.', '(x − h)² + (y − k)² = r² representa un círculo con centro (h, k) y radio r > 0.') },
        { label: L('Flip signs for (h, k)', 'Cambia signos para (h, k)'), text: L('(x − 5)² gives h = 5, while (y + 4)² gives k = −4.', '(x − 5)² da h = 5, mientras que (y + 4)² da k = −4.') },
        { label: L('Radius vs. diameter', 'Radio vs. diámetro'), text: L('The right side is r², so r = √(r²) and diameter d = 2r.', 'El lado derecho es r², así que r = √(r²) y diámetro d = 2r.') },
        { label: L('Point position test', 'Prueba de posición'), text: L('Evaluate d² = (x₀ − h)² + (y₀ − k)²: < r² is inside, = r² is on, > r² is outside.', 'Calcula d² = (x₀ − h)² + (y₀ − k)²: < r² está dentro, = r² sobre, > r² fuera.') },
      ],
      watchOut: L(
        'In (x + 4)² + (y − 7)² = 36, never read center (4, −7) or radius 36. Flip both signs inside the parentheses to get center (−4, 7), take √36 = 6 for the radius, and double it to 2 × 6 = 12 if asked for the diameter.',
        'En (x + 4)² + (y − 7)² = 36, nunca leas centro (4, −7) ni radio 36. Cambia ambos signos dentro de los paréntesis para obtener centro (−4, 7), saca √36 = 6 para el radio y duplícalo a 2 × 6 = 12 si piden el diámetro.',
      ),
      callout: L('Opposite signs give center (h, k), and √(right side) gives radius r.', 'Los signos opuestos dan el centro (h, k), y √(lado derecho) da el radio r.'),
      examples: EX211,
      figure: FIG211,
      interactive: {
        kind: 'graph',
        goal: L('Plot the center of the circle (x − 3)² + (y + 2)² = 25 on the coordinate plane.', 'Ubica el centro del círculo (x − 3)² + (y + 2)² = 25 en el plano de coordenadas.'),
        hint: L('Compare (x − 3)² + (y + 2)² with (x − h)² + (y − k)²: flip both signs inside the parentheses to find (h, k).', 'Compara (x − 3)² + (y + 2)² con (x − h)² + (y − k)²: cambia ambos signos dentro de los paréntesis para hallar (h, k).'),
        params: { mode: 'point', x: 3, y: -2 },
      },
      quiz: quiz('21.1', 'circle-equations', [
        {
          q: ['What is the radius of the circle (x − 5)² + (y + 2)² = 49?', '¿Cuál es el radio del círculo (x − 5)² + (y + 2)² = 49?'],
          choices: ['49', '7', '14', '5'],
          answer: 1,
          why: [
            'The right side is r² = 49, so the radius is r = √49 = 7.',
            'El lado derecho es r² = 49, así que el radio es r = √49 = 7.',
          ],
        },
        {
          q: ['What is the center of the circle (x + 6)² + (y − 4)² = 16?', '¿Cuál es el centro del círculo (x + 6)² + (y − 4)² = 16?'],
          choices: ['(6, −4)', '(6, 4)', '(−6, 4)', '(−6, −4)'],
          answer: 2,
          why: [
            'Rewrite as (x − (−6))² + (y − 4)² = 16: opposite signs give center (−6, 4).',
            'Reescribe como (x − (−6))² + (y − 4)² = 16: los signos opuestos dan el centro (−6, 4).',
          ],
        },
        {
          q: ['A circle has equation (x − 1)² + (y + 8)² = 64. What is its diameter?', 'Un círculo tiene ecuación (x − 1)² + (y + 8)² = 64. ¿Cuál es su diámetro?'],
          choices: ['16', '8', '32', '64'],
          answer: 0,
          why: [
            'From r² = 64, the radius is r = √64 = 8, so the diameter is 2 × 8 = 16.',
            'De r² = 64, el radio es r = √64 = 8, así que el diámetro es 2 × 8 = 16.',
          ],
        },
        {
          q: ['Which point lies outside the circle (x − 2)² + (y − 1)² = 25?', '¿Qué punto queda fuera del círculo (x − 2)² + (y − 1)² = 25?'],
          choices: ['(5, 5)', '(2, 5)', '(−1, −3)', '(6, 5)'],
          answer: 3,
          why: [
            'Plug (6, 5) into the left side: (6 − 2)² + (5 − 1)² = 16 + 16 = 32 > 25, so it lies outside.',
            'Sustituye (6, 5) en el lado izquierdo: (6 − 2)² + (5 − 1)² = 16 + 16 = 32 > 25, así que queda fuera.',
          ],
        },
        {
          q: ['The circle (x − 3)² + (y + 5)² = 36 shifts 4 units left and 7 units up. What is the new equation?', 'El círculo (x − 3)² + (y + 5)² = 36 se traslada 4 unidades a la izquierda y 7 hacia arriba. ¿Cuál es la nueva ecuación?'],
          choices: [
            '(x − 7)² + (y + 12)² = 36',
            '(x + 1)² + (y − 2)² = 36',
            '(x − 1)² + (y + 2)² = 36',
            '(x + 1)² + (y − 2)² = 6',
          ],
          answer: 1,
          why: [
            'Center (3, −5) shifts to (3 − 4, −5 + 7) = (−1, 2) while r² = 36 stays fixed, giving (x + 1)² + (y − 2)² = 36.',
            'El centro (3, −5) pasa a (3 − 4, −5 + 7) = (−1, 2) mientras r² = 36 sigue igual, dando (x + 1)² + (y − 2)² = 36.',
          ],
        },
      ]),
    },

    /* ---------- 21.2 ---------- */
    {
      id: '21.2',
      unitId: 'u21',
      skill: 'circle-complete-square',
      minutes: 14,
      title: L('Completing the Square for Circles', 'Completar el cuadrado para círculos'),
      objective: L(
        'Convert general-form circle equations to standard form by completing the square twice to find center and radius.',
        'Convertir ecuaciones generales de círculos a forma estándar completando el cuadrado dos veces para hallar centro y radio.',
      ),
      teach: [
        L(
          'On Harder Module 2 of the SAT, circles often appear in general form x² + y² + Dx + Ey + F = 0 — like x² + y² − 4x + 6y − 12 = 0 — hiding center and radius. To uncover (x − h)² + (y − k)² = r², group the x-terms, group the y-terms, and move the constant across: (x² − 4x) + (y² + 6y) = 12.',
          'En el Módulo 2 difícil del SAT, los círculos suelen aparecer en forma general x² + y² + Dx + Ey + F = 0 —como x² + y² − 4x + 6y − 12 = 0—, ocultando centro y radio. Para revelar (x − h)² + (y − k)² = r², agrupa x, agrupa y, y mueve la constante al otro lado: (x² − 4x) + (y² + 6y) = 12.',
        ),
        L(
          'Now complete the square twice — once for x and once for y. Square half of each linear coefficient: (−4/2)² = 4 and (6/2)² = 9. Add BOTH values to BOTH sides: (x² − 4x + 4) + (y² + 6y + 9) = 12 + 4 + 9 = 25. Factoring gives (x − 2)² + (y + 3)² = 25, with center (2, −3) and r = √25 = 5.',
          'Ahora completa el cuadrado dos veces: una para x y otra para y. Eleva al cuadrado la mitad de cada coeficiente lineal: (−4/2)² = 4 y (6/2)² = 9. Suma AMBOS valores en AMBOS lados: (x² − 4x + 4) + (y² + 6y + 9) = 12 + 4 + 9 = 25. Factorizar da (x − 2)² + (y + 3)² = 25, con centro (2, −3) y r = √25 = 5.',
        ),
        L(
          'Watch two SAT Module 2 twists. If x² and y² share a coefficient a ≠ 1 — like 2x² + 2y² − 8x + 12y − 6 = 0 — divide EVERY term by a BEFORE completing the square. Finally, check r²: r² > 0 gives a real circle, r² = 0 is a single point (h, k), and r² < 0 has no real graph.',
          'Cuida dos giros del Módulo 2 del SAT. Si x² e y² comparten un coeficiente a ≠ 1 —como 2x² + 2y² − 8x + 12y − 6 = 0—, divide CADA término entre a ANTES de completar el cuadrado. Luego revisa r²: r² > 0 da un círculo real, r² = 0 es un punto (h, k), y r² < 0 no tiene gráfica real.',
        ),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'ladder',
            title: L('Completing the square twice: x² + y² − 4x + 6y − 12 = 0', 'Completar el cuadrado dos veces: x² + y² − 4x + 6y − 12 = 0'),
            steps: [
              { parts: ['x² + y² − 4x + 6y − 12', '0'], op: '+12', note: L('Group x and y; move −12', 'Agrupa x e y; mueve −12') },
              { parts: ['(x² − 4x) + (y² + 6y)', '12'], ops: ['+4, +9', '+4 + 9'], note: L('Add (−4/2)² = 4 and (6/2)² = 9', 'Suma (−4/2)² = 4 y (6/2)² = 9') },
              { parts: ['(x − 2)² + (y + 3)²', '25'], badge: { tone: 'good', text: L('Center (2, −3), r = 5', 'Centro (2, −3), r = 5') } },
            ],
            check: L('Right side: 12 + 4 + 9 = 25, so r = √25 = 5.', 'Lado derecho: 12 + 4 + 9 = 25, así que r = √25 = 5.'),
          },
        },
        {
          after: 1,
          graphic: {
            kind: 'compare',
            title: L('Balancing both sides when completing two squares', 'Equilibrar ambos lados al completar dos cuadrados'),
            cols: [
              {
                heading: L('Trap: adding on the left only', 'Trampa: sumar solo a la izquierda'),
                tone: 'bad',
                steps: [
                  { parts: ['(x² − 4x + 4) + (y² + 6y + 9)', '12'] },
                  { parts: ['(x − 2)² + (y + 3)²', '12'], badge: { tone: 'bad', text: L('Unbalanced', 'Desequilibrada') } },
                ],
                footer: L('Missing +4 + 9 leaves the wrong r² = 12.', 'Omitir +4 + 9 deja un r² = 12 falso.'),
              },
              {
                heading: L('Balanced: add 4 and 9 on both sides', 'Equilibrada: suma 4 y 9 a ambos lados'),
                tone: 'good',
                steps: [
                  { parts: ['(x² − 4x + 4) + (y² + 6y + 9)', '12 + 4 + 9'] },
                  { parts: ['(x − 2)² + (y + 3)²', '25'], badge: { tone: 'good', text: L('r = √25 = 5', 'r = √25 = 5') } },
                ],
                footer: L('Both sides gain 4 + 9 = 13, keeping equality.', 'Ambos lados ganan 4 + 9 = 13, conservando la igualdad.'),
              },
            ],
          },
        },
      ],
      keyPoints: [
        { label: L('Divide by a first', 'Divide entre a primero'), text: L('If the equation starts with a·x² + a·y², divide every term by a before completing the square.', 'Si la ecuación empieza con a·x² + a·y², divide cada término entre a antes de completar el cuadrado.') },
        { label: L('Complete twice & balance', 'Completa dos veces y equilibra'), text: L('Add both (D/2)² and (E/2)² to the left AND the right side.', 'Suma tanto (D/2)² como (E/2)² en el lado izquierdo Y en el derecho.') },
        { label: L('Fast center shortcut', 'Atajo para el centro'), text: L('Once a = 1, center is (−D/2, −E/2) and r² = (D/2)² + (E/2)² − F.', 'Con a = 1, el centro es (−D/2, −E/2) y r² = (D/2)² + (E/2)² − F.') },
        { label: L('Real circle check', 'Condición de círculo real'), text: L('A real circle requires r² > 0; r² = 0 is a single point and r² < 0 has no graph.', 'Un círculo real exige r² > 0; r² = 0 es un punto y r² < 0 no tiene gráfica.') },
      ],
      watchOut: L(
        'For 2x² + 2y² − 8x + 12y = 6, never complete the square with the 2 still attached — (−8/2)² = 16 is wrong here. Divide every term by 2 first to get x² + y² − 4x + 6y = 3, then add 4 and 9 to both sides for (x − 2)² + (y + 3)² = 16 (r = 4).',
        'En 2x² + 2y² − 8x + 12y = 6, nunca completes el cuadrado dejando el 2 delante: (−8/2)² = 16 aquí es falso. Divide primero cada término entre 2 para obtener x² + y² − 4x + 6y = 3, luego suma 4 y 9 a ambos lados para lograr (x − 2)² + (y + 3)² = 16 (r = 4).',
      ),
      callout: L('Divide by a first, then add (D/2)² and (E/2)² to BOTH sides.', 'Divide primero entre a, luego suma (D/2)² y (E/2)² a AMBOS lados.'),
      examples: EX212,
      figure: FIG212,
      interactive: {
        kind: 'tiles',
        goal: L('Complete the square for the x-terms x² + 8x of a circle equation by adding the missing corner tiles.', 'Completa el cuadrado para los términos x² + 8x de una ecuación de círculo añadiendo las fichas de la esquina que faltan.'),
        hint: L('Split the 8 x-tiles into two equal strips of 4 along x², then fill the 4 × 4 corner with 16 unit tiles.', 'Reparte las 8 fichas x en dos tiras iguales de 4 junto a x², y llena la esquina de 4 × 4 con 16 fichas de unidad.'),
        params: { mode: 'complete', b: 8 },
      },
      quiz: quiz('21.2', 'circle-complete-square', [
        {
          q: ['What is the center of the circle x² + y² − 10x + 4y + 13 = 0?', '¿Cuál es el centro del círculo x² + y² − 10x + 4y + 13 = 0?'],
          choices: ['(−5, 2)', '(10, −4)', '(5, −2)', '(−10, 4)'],
          answer: 2,
          why: [
            'Completing both squares gives (x − 5)² + (y + 2)² = 25 + 4 − 13 = 16, so the center is (5, −2).',
            'Al completar ambos cuadrados resulta (x − 5)² + (y + 2)² = 25 + 4 − 13 = 16, así que el centro es (5, −2).',
          ],
        },
        {
          q: ['What is the radius of the circle x² + y² + 6x − 8y = 0?', '¿Cuál es el radio del círculo x² + y² + 6x − 8y = 0?'],
          choices: ['5', '25', '7', '10'],
          answer: 0,
          why: [
            'Add (6/2)² = 9 and (−8/2)² = 16 to both sides: (x + 3)² + (y − 4)² = 25, so r = √25 = 5.',
            'Suma (6/2)² = 9 y (−8/2)² = 16 a ambos lados: (x + 3)² + (y − 4)² = 25, así que r = √25 = 5.',
          ],
        },
        {
          q: ['What is the radius of the circle 2x² + 2y² − 12x + 16y = 22?', '¿Cuál es el radio del círculo 2x² + 2y² − 12x + 16y = 22?'],
          choices: ['11', '36', '10', '6'],
          answer: 3,
          why: [
            'Divide by 2 first: x² + y² − 6x + 8y = 11. Add 9 and 16 to both sides: r² = 11 + 9 + 16 = 36, so r = 6.',
            'Divide primero entre 2: x² + y² − 6x + 8y = 11. Suma 9 y 16 a ambos lados: r² = 11 + 9 + 16 = 36, así que r = 6.',
          ],
        },
        {
          q: ['The equation x² + y² − 8x + 2y + k = 0 defines a circle of radius 5. Find k.', 'La ecuación x² + y² − 8x + 2y + k = 0 define un círculo de radio 5. Halla k.'],
          choices: ['8', '−8', '12', '−12'],
          answer: 1,
          why: [
            '(x − 4)² + (y + 1)² = 16 + 1 − k = 17 − k. Setting 17 − k = 5² = 25 gives k = 17 − 25 = −8.',
            '(x − 4)² + (y + 1)² = 16 + 1 − k = 17 − k. Igualar 17 − k = 5² = 25 da k = 17 − 25 = −8.',
          ],
        },
        {
          q: ['For which value of c does x² + y² − 4x + 6y + c = 0 represent a circle with positive radius?', '¿Para qué valor de c representa x² + y² − 4x + 6y + c = 0 un círculo con radio positivo?'],
          choices: ['13', '15', '9', '20'],
          answer: 2,
          why: [
            'Completing both squares gives (x − 2)² + (y + 3)² = 13 − c. We need 13 − c > 0, and only c = 9 gives 13 − 9 = 4 > 0.',
            'Completar ambos cuadrados da (x − 2)² + (y + 3)² = 13 − c. Necesitamos 13 − c > 0, y solo c = 9 da 13 − 9 = 4 > 0.',
          ],
        },
      ]),
    },

    /* ---------- 21.3 ---------- */
    {
      id: '21.3',
      unitId: 'u21',
      skill: 'arcs-sectors-angles',
      minutes: 14,
      title: L('Central & Inscribed Angles, Arc Length & Sector Area', 'Ángulos centrales e inscritos, longitud de arco y área de sector'),
      objective: L(
        'Calculate arc lengths, sector areas, and circle angles in degrees or radians using circle proportions and angle theorems.',
        'Calcular longitudes de arco, áreas de sectores y ángulos en círculos en grados o radianes usando proporciones y teoremas de ángulos.',
      ),
      teach: [
        L(
          'Every arc and pie-slice sector is a fraction of the full circle. A central angle θ carves the fraction θ / 360° of circumference 2π·r and area π·r², giving one master proportion: θ / 360° = arc / (2π·r) = sector / (π·r²). With r = 6 and θ = 90°, the slice is 90° / 360° = 1/4, giving arc (1/4)·12π = 3π and sector area (1/4)·36π = 9π.',
          'Cada arco y cada sector es una fracción del círculo completo. Un ángulo central θ corta la fracción θ / 360° de la circunferencia 2π·r y del área π·r², dando una proporción maestra: θ / 360° = arco / (2π·r) = sector / (π·r²). Con r = 6 y θ = 90°, la fracción es 90° / 360° = 1/4, dando arco (1/4)·12π = 3π y área (1/4)·36π = 9π.',
        ),
        L(
          'On SAT Module 2, angles often come in radians, where a full circle is 2π radians (180° = π). Replacing 360° with 2π simplifies both formulas to arc length s = r·θ and sector area A = (1/2)·r²·θ. Always check the angle unit first — plugging 60° straight into s = r·θ without converting 60° = π/3 radians is a classic trap.',
          'En el Módulo 2 del SAT, los ángulos suelen venir en radianes, donde el círculo completo mide 2π radianes (180° = π). Cambiar 360° por 2π simplifica las fórmulas a arco s = r·θ y área A = (1/2)·r²·θ. Revisa siempre la unidad: meter 60° directo en s = r·θ sin convertir 60° = π/3 radianes es una trampa clásica.',
        ),
        L(
          'Two angle theorems complete your SAT circle toolkit. First, the Inscribed Angle Theorem says an angle whose vertex lies ON the circle equals half its central angle: if the central angle is 90°, the inscribed angle is 45°, and any angle inscribed in a semicircle (180°) is 90°. Second, a tangent line meets the radius at a 90° right angle.',
          'Dos teoremas completan la caja de herramientas del SAT. Primero, el teorema del ángulo inscrito dice que un ángulo con vértice SOBRE el círculo vale la mitad de su ángulo central: si el central mide 90°, el inscrito mide 45°, y todo ángulo en un semicírculo (180°) mide 90°. Segundo, una tangente forma 90° con el radio.',
        ),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'scene',
            title: L('Central angle, inscribed angle, and semicircle right angle', 'Ángulo central, ángulo inscrito y ángulo recto en semicírculo'),
            frames: [
              {
                scene: plane([-6, 6], [-6, 6], {
                  segments: [
                    ...circleSegs(0, 0, 5, 'accent'),
                    ...arcSegs(0, 0, 5, 0, 90, 'accent2'),
                    { from: [0, 0], to: [5, 0], tone: 'accent2' },
                    { from: [0, 0], to: [0, 5], tone: 'accent2' },
                  ],
                  points: [
                    { x: 0, y: 0, label: 'O (90°)', tone: 'accent2' },
                    { x: 5, y: 0, label: 'A', tone: 'accent' },
                    { x: 0, y: 5, label: 'B', tone: 'accent' },
                  ],
                }),
                caption: L('Central angle ∠AOB = 90° carves 90° / 360° = 1/4 of the circle.', 'El ángulo central ∠AOB = 90° recorta 90° / 360° = 1/4 del círculo.'),
              },
              {
                scene: CIRCLE_INSCRIBED,
                caption: L('Inscribed angle ∠APB shares arc AB, so ∠APB = 90° / 2 = 45°.', 'El ángulo inscrito ∠APB comparte el arco AB, así que ∠APB = 90° / 2 = 45°.'),
              },
              {
                scene: plane([-6, 6], [-6, 6], {
                  segments: [
                    ...circleSegs(0, 0, 5, 'accent'),
                    { from: [-5, 0], to: [5, 0], tone: 'accent2' },
                    { from: [-5, 0], to: [3, 4], tone: 'good' },
                    { from: [3, 4], to: [5, 0], tone: 'good' },
                  ],
                  points: [
                    { x: -5, y: 0, label: 'C', tone: 'accent2' },
                    { x: 5, y: 0, label: 'A', tone: 'accent2' },
                    { x: 3, y: 4, label: 'Q (90°)', tone: 'good' },
                  ],
                }),
                caption: L('Any angle inscribed in a semicircle (180° diameter) is always 90°.', 'Todo ángulo inscrito en un semicírculo (diámetro de 180°) mide siempre 90°.'),
              },
            ],
          },
        },
        {
          after: 1,
          graphic: {
            kind: 'compare',
            title: L('Arc length vs. sector area for r = 6 and θ = 60°', 'Longitud de arco vs. área de sector con r = 6 y θ = 60°'),
            cols: [
              {
                heading: L('Arc length (fraction of 2π·r)', 'Longitud de arco (fracción de 2π·r)'),
                tone: 'accent',
                steps: [
                  { parts: ['60° / 360°', '1/6'] },
                  { parts: ['C', '2π·6 = 12π'] },
                  { parts: ['s', '(1/6)·12π = 2π'], badge: { tone: 'good', text: L('Linear 2π·r', 'Lineal 2π·r') } },
                ],
                footer: L('Radians (θ = π/3): s = 6·(π/3) = 2π.', 'Radianes (θ = π/3): s = 6·(π/3) = 2π.'),
              },
              {
                heading: L('Sector area (fraction of π·r²)', 'Área de sector (fracción de π·r²)'),
                tone: 'accent2',
                steps: [
                  { parts: ['60° / 360°', '1/6'] },
                  { parts: ['A', 'π·6² = 36π'] },
                  { parts: ['A', '(1/6)·36π = 6π'], badge: { tone: 'good', text: L('Area π·r²', 'Área π·r²') } },
                ],
                footer: L('Radians (θ = π/3): A = (1/2)·6²·(π/3) = 6π.', 'Radianes (θ = π/3): A = (1/2)·6²·(π/3) = 6π.'),
              },
            ],
          },
        },
      ],
      keyPoints: [
        { label: L('Circle proportion', 'Proporción del círculo'), text: L('θ / 360° = arc / (2π·r) = sector / (π·r²) connects angle, arc length, and sector area.', 'θ / 360° = arco / (2π·r) = sector / (π·r²) conecta ángulo, longitud de arco y área de sector.') },
        { label: L('Radian shortcuts', 'Atajos en radianes'), text: L('When θ is in radians (180° = π), arc length is s = r·θ and sector area is A = (1/2)·r²·θ.', 'Con θ en radianes (180° = π), el arco es s = r·θ y el área del sector es A = (1/2)·r²·θ.') },
        { label: L('Inscribed Angle Theorem', 'Teorema del ángulo inscrito'), text: L('An inscribed angle equals half its central angle; an angle on a diameter is 90°.', 'Un ángulo inscrito mide la mitad de su ángulo central; uno sobre un diámetro mide 90°.') },
        { label: L('Tangent ⊥ radius', 'Tangente ⊥ radio'), text: L('A tangent line always forms a 90° right angle with the radius at the point of tangency.', 'Una recta tangente siempre forma un ángulo recto de 90° con el radio en el punto de tangencia.') },
      ],
      watchOut: L(
        'Do not confuse 2π·r with π·r², and never plug degrees directly into s = r·θ. With r = 6 and θ = 60°, using π·r² for arc length wrongly gives (1/6)·36π = 6π instead of (1/6)·12π = 2π, and computing 6 × 60 = 360 forgets to convert 60° = π/3 radians.',
        'No confundas 2π·r con π·r², ni metas grados directo en s = r·θ. Con r = 6 y θ = 60°, usar π·r² para el arco da erróneamente (1/6)·36π = 6π en vez de (1/6)·12π = 2π, y calcular 6 × 60 = 360 olvida convertir 60° = π/3 radianes.',
      ),
      callout: L('Same slice θ / 360°: multiply by 2π·r for arc, π·r² for sector.', 'Misma fracción θ / 360°: multiplica por 2π·r para arco y π·r² para sector.'),
      examples: EX213,
      figure: FIG213,
      interactive: {
        kind: 'steps',
        goal: L('Tap each part in order to find the sector area A and inscribed angle θ for a circle of radius 9 and central angle 120°.', 'Toca cada parte en orden para hallar el área del sector A y el ángulo inscrito θ de un círculo de radio 9 y ángulo central 120°.'),
        hint: L('First simplify the angle fraction 120° / 360°, then square the radius 9², multiply by the fraction, and finally divide 120° by 2 for the inscribed angle.', 'Primero simplifica la fracción 120° / 360°, luego eleva 9² al cuadrado, multiplica por la fracción y al final divide 120° entre 2 para el ángulo inscrito.'),
        params: { example: STEPS213 },
      },
      quiz: quiz('21.3', 'arcs-sectors-angles', [
        {
          q: ['A circle has radius 10 and central angle 72°. What is the arc length?', 'Un círculo tiene radio 10 y ángulo central 72°. ¿Cuál es la longitud de arco?'],
          choices: ['2π', '20π', '4π', '10π'],
          answer: 2,
          why: [
            'The fraction is 72° / 360° = 1/5, and circumference is 2π·10 = 20π, so arc length is (1/5)·20π = 4π.',
            'La fracción es 72° / 360° = 1/5 y la circunferencia es 2π·10 = 20π, así que el arco es (1/5)·20π = 4π.',
          ],
        },
        {
          q: ['An inscribed angle intercepts an arc whose central angle is 136°. What is the measure, in degrees, of the inscribed angle?', 'Un ángulo inscrito intercepta un arco cuyo ángulo central mide 136°. ¿Cuánto mide, en grados, el ángulo inscrito?'],
          choices: ['68', '136', '272', '44'],
          answer: 0,
          why: [
            'An inscribed angle equals half its central angle: 136 ÷ 2 = 68.',
            'Un ángulo inscrito vale la mitad de su ángulo central: 136 ÷ 2 = 68.',
          ],
        },
        {
          q: ['A circle has radius 6 and central angle 2π/3 radians. What is the area of the sector?', 'Un círculo tiene radio 6 y ángulo central 2π/3 radianes. ¿Cuál es el área del sector?'],
          choices: ['4π', '24π', '6π', '12π'],
          answer: 3,
          why: [
            'Use A = (1/2)·r²·θ: (1/2) × 36 = 18, and 18 × 2/3 = 12, giving sector area 12π.',
            'Usa A = (1/2)·r²·θ: (1/2) × 36 = 18, y 18 × 2/3 = 12, dando un área de sector de 12π.',
          ],
        },
        {
          q: ['Segment AB is a diameter of a circle, and point C lies on the circle. If ∠CAB = 34°, what is ∠CBA in degrees?', 'El segmento AB es un diámetro de un círculo y el punto C está sobre el círculo. Si ∠CAB = 34°, ¿cuánto mide ∠CBA en grados?'],
          choices: ['34', '56', '68', '146'],
          answer: 1,
          why: [
            'Because AB is a diameter, ∠ACB = 90°. Therefore ∠CBA = 180 − 90 − 34 = 56.',
            'Como AB es un diámetro, ∠ACB = 90°. Por tanto ∠CBA = 180 − 90 − 34 = 56.',
          ],
        },
        {
          q: ['A sector of a circle with radius 12 has area 36π. What is the measure, in degrees, of its central angle?', 'Un sector de un círculo de radio 12 tiene área 36π. ¿Cuánto mide, en grados, su ángulo central?'],
          choices: ['45', '60', '90', '120'],
          answer: 2,
          why: [
            'Full area is π·12² = 144π, so the sector fraction is 36 / 144 = 1/4, and (1/4) × 360 = 90.',
            'El área total es π·12² = 144π, así que la fracción del sector es 36 / 144 = 1/4, y (1/4) × 360 = 90.',
          ],
        },
      ]),
    },

    /* ---------- 21.4 ---------- */
    {
      id: '21.4',
      unitId: 'u21',
      skill: 'area-volume-3d',
      minutes: 15,
      title: L('2D Area, 3D Volume & Dimension Scaling', 'Área 2D, volumen 3D y escalado de dimensiones'),
      objective: L(
        'Calculate 2D areas and 3D volumes, solve backwards for missing dimensions, and apply k² area and k³ volume scaling laws.',
        'Calcular áreas 2D y volúmenes 3D, despejar dimensiones faltantes y aplicar las leyes de escala k² en área y k³ en volumen.',
      ),
      teach: [
        L(
          'SAT 3D volume formulas belong to three reference-sheet families. Prisms and cylinders use V = B·h, giving a cylinder V = π·r²·h. Pyramids and cones hold one-third as much: V = (1/3)·B·h, so a cone is V = (1/3)·π·r²·h. A sphere holds V = (4/3)·π·r³. Always check whether diameter d is given so you divide it into radius r = d/2 first.',
          'Las fórmulas de volumen 3D del SAT siguen tres familias de la hoja de referencia. Prismas y cilindros usan V = B·h (cilindro: V = π·r²·h). Pirámides y conos guardan un tercio: V = (1/3)·B·h (cono: V = (1/3)·π·r²·h). Una esfera mide V = (4/3)·π·r³. Si dan diámetro d, divídelo primero a radio r = d/2.',
        ),
        L(
          'Many SAT problems work backwards — giving V to find missing height h or radius r — or combine shapes into hollow solids and shaded rings. Plug in known values, cancel π from both sides when both include π, and isolate the unknown. For hollow regions, subtract inner from outer: a circular ring has area π·R² − π·r² = π·(R² − r²), never π·(R − r)².',
          'Muchos problemas del SAT trabajan al revés —dan V para hallar altura h o radio r— o combinan figuras en sólidos huecos y anillos. Sustituye datos, cancela π en ambos lados cuando aparezca en ambos y despeja la incógnita. En regiones huecas, resta lo interior a lo exterior: un anillo mide π·R² − π·r² = π·(R² − r²), nunca π·(R − r)².',
        ),
        L(
          'For Harder Module 2, master the Scaling Power Law: multiplying EVERY linear dimension by k scales length by k, 2D area by k², and 3D volume by k³. Doubling every edge of a box (k = 2) scales area by 2² = 4 and volume by 2³ = 8. Watch partial scaling: tripling radius (3² = 9) while halving height (1/2) scales volume by 9 × (1/2) = 4.5.',
          'Para el Módulo 2 difícil, domina la ley de escala: multiplicar CADA dimensión lineal por k escala longitud por k, área 2D por k² y volumen 3D por k³. Duplicar cada arista (k = 2) escala área por 2² = 4 y volumen por 2³ = 8. En escalado parcial, triplicar el radio (3² = 9) y dividir la altura a la mitad (1/2) escala el volumen por 9 × (1/2) = 4.5.',
        ),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'compare',
            title: L('Cylinder vs. cone with the same radius r = 3 and height h = 6', 'Cilindro vs. cono con el mismo radio r = 3 y altura h = 6'),
            cols: [
              {
                heading: L('Cylinder (full B·h)', 'Cilindro (completo B·h)'),
                tone: 'accent',
                steps: [
                  { parts: ['V', 'π·r²·h'] },
                  { parts: ['V', 'π·3²·6 = 54π'], badge: { tone: 'info', text: L('3× cone volume', '3× volumen cono') } },
                ],
                footer: L('Base area 9π stacked across height 6.', 'Área de base 9π apilada a altura 6.'),
              },
              {
                heading: L('Cone (1/3 of cylinder)', 'Cono (1/3 del cilindro)'),
                tone: 'accent2',
                steps: [
                  { parts: ['V', '(1/3)·π·r²·h'] },
                  { parts: ['V', '(1/3)·54π = 18π'], badge: { tone: 'good', text: L('Exact 1/3', 'Exacto 1/3') } },
                ],
                footer: L('Three matching cones fill one cylinder.', 'Tres conos iguales llenan un cilindro.'),
              },
            ],
          },
        },
        {
          after: 1,
          graphic: {
            kind: 'ladder',
            title: L('Solving backwards: cylinder with V = 108π and r = 3', 'Despeje inverso: cilindro con V = 108π y r = 3'),
            steps: [
              { parts: ['π·3²·h', '108π'], op: '÷9π', note: L('Evaluate 3² = 9, then divide by 9π', 'Calcula 3² = 9 y divide entre 9π') },
              { parts: ['h', '12'], badge: { tone: 'good', text: L('Height h = 12', 'Altura h = 12') } },
            ],
            check: L('Check: π·3²·12 = π·9·12 = 108π.', 'Comprobación: π·3²·12 = π·9·12 = 108π.'),
          },
        },
        {
          after: 2,
          graphic: {
            kind: 'compare',
            title: L('Scaling Power Law when every length triples (k = 3)', 'Ley de potencias de escala cuando cada longitud se triplica (k = 3)'),
            cols: [
              {
                heading: L('1D Length (×k)', '1D Longitud (×k)'),
                tone: 'accent',
                steps: [{ parts: ['k = 3'] }],
                footer: L('Perimeter scales ×3.', 'Perímetro escala ×3.'),
              },
              {
                heading: L('2D Area (×k²)', '2D Área (×k²)'),
                tone: 'accent2',
                steps: [{ parts: ['k² = 3² = 9'] }],
                footer: L('Area scales ×9.', 'Área escala ×9.'),
              },
              {
                heading: L('3D Volume (×k³)', '3D Volumen (×k³)'),
                tone: 'good',
                steps: [{ parts: ['k³ = 3³ = 27'] }],
                footer: L('Volume scales ×27.', 'Volumen escala ×27.'),
              },
            ],
          },
        },
      ],
      keyPoints: [
        { label: L('Prism & cylinder', 'Prisma y cilindro'), text: L('V = B·h; for a cylinder, V = π·r²·h (always halve diameter d to r = d/2).', 'V = B·h; para un cilindro, V = π·r²·h (divide siempre diámetro d a r = d/2).') },
        { label: L('Pyramid & cone', 'Pirámide y cono'), text: L('V = (1/3)·B·h; a cone V = (1/3)·π·r²·h holds 1/3 of the matching cylinder.', 'V = (1/3)·B·h; un cono V = (1/3)·π·r²·h contiene 1/3 del cilindro equivalente.') },
        { label: L('Sphere & circular rings', 'Esfera y anillos circulares'), text: L('Sphere V = (4/3)·π·r³; circular ring area is π·(R² − r²), not π·(R − r)².', 'Esfera V = (4/3)·π·r³; el área de un anillo es π·(R² − r²), no π·(R − r)².') },
        { label: L('Scaling Power Law', 'Ley de potencias de escala'), text: L('Multiplying all linear dimensions by k multiplies area by k² and volume by k³.', 'Multiplicar toda dimensión lineal por k multiplica el área por k² y el volumen por k³.') },
      ],
      watchOut: L(
        'Do not multiply volume by k instead of k³ when all dimensions scale. If a solid of volume 20 has every edge doubled (k = 2), its new volume is 20 × 2³ = 20 × 8 = 160 — not 20 × 2 = 40 and not 20 × 4 = 80.',
        'No multipliques el volumen por k en vez de k³ cuando escalan todas las dimensiones. Si un sólido de volumen 20 duplica cada arista (k = 2), su nuevo volumen es 20 × 2³ = 20 × 8 = 160 —no 20 × 2 = 40 ni 20 × 4 = 80.',
      ),
      callout: L('Multiply all lengths by k: area scales by k² and volume by k³.', 'Multiplica cada longitud por k: el área escala por k² y el volumen por k³.'),
      examples: EX214,
      figure: FIG214,
      interactive: {
        kind: 'steps',
        goal: L('Tap each part in order to solve backwards for the height h of a cone with radius 6 and volume 120π.', 'Toca cada parte en orden para despejar la altura h de un cono de radio 6 y volumen 120π.'),
        hint: L('Evaluate the squared radius 6² first, multiply by 1/3 to simplify the coefficient on h, then divide both sides by 12π.', 'Evalúa primero el radio al cuadrado 6², multiplica por 1/3 para simplificar el coeficiente de h y luego divide ambos lados entre 12π.'),
        params: { example: STEPS214 },
      },
      quiz: quiz('21.4', 'area-volume-3d', [
        {
          q: ['A cylinder has radius 4 and height 7. What is its volume?', 'Un cilindro tiene radio 4 y altura 7. ¿Cuál es su volumen?'],
          choices: ['28π', '112π', '56π', '196π'],
          answer: 1,
          why: [
            'Use V = π·r²·h: 4² = 16, and 16 × 7 = 112, so V = 112π.',
            'Usa V = π·r²·h: 4² = 16, y 16 × 7 = 112, así que V = 112π.',
          ],
        },
        {
          q: ['A square pyramid has base edge 6 and height 10. What is its volume?', 'Una pirámide cuadrada tiene arista de base 6 y altura 10. ¿Cuál es su volumen?'],
          choices: ['360', '60', '180', '120'],
          answer: 3,
          why: [
            'Base area is 6² = 36, so V = (1/3) × 36 × 10 = 12 × 10 = 120.',
            'El área de la base es 6² = 36, así que V = (1/3) × 36 × 10 = 12 × 10 = 120.',
          ],
        },
        {
          q: ['A solid prism has volume 25. If every linear dimension is tripled, what is the new volume?', 'Un prisma sólido tiene volumen 25. Si cada dimensión lineal se triplica, ¿cuál es el nuevo volumen?'],
          choices: ['675', '75', '225', '150'],
          answer: 0,
          why: [
            'Tripling every linear dimension scales volume by 3³ = 27, so 25 × 27 = 675.',
            'Triplicar cada dimensión lineal escala el volumen por 3³ = 27, así que 25 × 27 = 675.',
          ],
        },
        {
          q: ['A sphere has volume 36π. What is its radius?', 'Una esfera tiene volumen 36π. ¿Cuál es su radio?'],
          choices: ['9', '6', '3', '27'],
          answer: 2,
          why: [
            'From (4/3)·π·r³ = 36π, divide by π and multiply by 3/4: r³ = 36 × 3 / 4 = 27, so r = 3.',
            'De (4/3)·π·r³ = 36π, divide entre π y multiplica por 3/4: r³ = 36 × 3 / 4 = 27, así que r = 3.',
          ],
        },
        {
          q: ['A cylinder has volume 40. A new cylinder has twice the radius and half the height. What is the new volume?', 'Un cilindro tiene volumen 40. Un nuevo cilindro tiene el doble de radio y la mitad de altura. ¿Cuál es el nuevo volumen?'],
          choices: ['40', '80', '160', '320'],
          answer: 1,
          why: [
            'Doubling radius scales r² by 2² = 4, and halving height multiplies by 1/2: 4 × (1/2) = 2, so 40 × 2 = 80.',
            'Duplicar el radio escala r² por 2² = 4, y reducir la altura a la mitad multiplica por 1/2: 4 × (1/2) = 2, así que 40 × 2 = 80.',
          ],
        },
      ]),
    },
  ],
}

/* ===================== PRACTICE GENERATORS (P21) ===================== */

const pickOf = <T>(rand: Rand, xs: T[]) => xs[int(rand, 0, xs.length - 1)]
const sqBinom = (v: string, c: number) => `(${v}${term(-c)})²`

function genCircleEquations(rand: Rand = Math.random): Question {
  const s = 'circle-equations'
  const h = nonZero(rand, -9, 9)
  const k = nonZero(rand, -9, 9)
  const r = int(rand, 2, 12)
  const eq = `${sqBinom('x', h)} + ${sqBinom('y', k)} = ${r * r}`
  switch (int(rand, 0, 2)) {
    case 0:
      return make(
        s,
        [`A circle has equation ${eq}. Find its radius.`, `Un círculo tiene ecuación ${eq}. Halla su radio.`],
        `${r}`,
        [
          `In standard form, the right side equals r² = ${r * r}, so r = √${r * r} = ${r}.`,
          `En forma estándar, el lado derecho vale r² = ${r * r}, así que r = √${r * r} = ${r}.`,
        ],
      )
    case 1:
      return make(
        s,
        [`A circle has equation ${eq}. Find its diameter.`, `Un círculo tiene ecuación ${eq}. Halla su diámetro.`],
        `${2 * r}`,
        [
          `From r² = ${r * r}, the radius is r = √${r * r} = ${r}, so the diameter is 2 × ${r} = ${2 * r}.`,
          `De r² = ${r * r}, el radio es r = √${r * r} = ${r}, así que el diámetro es 2 × ${r} = ${2 * r}.`,
        ],
      )
    default: {
      const sum = h + k
      return make(
        s,
        [`The circle ${eq} has center (h, k). Find h + k.`, `El círculo ${eq} tiene centro (h, k). Halla h + k.`],
        `${n(sum)}`,
        [
          `Flipping the signs inside the parentheses gives center (${n(h)}, ${n(k)}), so h + k = ${n(h)} + ${par(k)} = ${n(sum)}.`,
          `Cambiar los signos dentro de los paréntesis da el centro (${n(h)}, ${n(k)}), así que h + k = ${n(h)} + ${par(k)} = ${n(sum)}.`,
        ],
      )
    }
  }
}

function genCircleCompleteSquare(rand: Rand = Math.random): Question {
  const s = 'circle-complete-square'
  if (int(rand, 0, 1) === 0) {
    const h = nonZero(rand, -8, 8)
    const k = nonZero(rand, -8, 8)
    const r = int(rand, 2, 11)
    const D = -2 * h
    const E = -2 * k
    const C = r * r - h * h - k * k
    const eq = `x² + y²${term(D)}x${term(E)}y = ${n(C)}`
    return make(
      s,
      [`A circle has equation ${eq}. Find its radius.`, `Un círculo tiene ecuación ${eq}. Halla su radio.`],
      `${r}`,
      [
        `Add (${n(D)}/2)² = ${h * h} and (${n(E)}/2)² = ${k * k} to both sides: r² = ${n(C)} + ${h * h} + ${k * k} = ${r * r}, so r = √${r * r} = ${r}.`,
        `Suma (${n(D)}/2)² = ${h * h} y (${n(E)}/2)² = ${k * k} a ambos lados: r² = ${n(C)} + ${h * h} + ${k * k} = ${r * r}, así que r = √${r * r} = ${r}.`,
      ],
    )
  }
  const h = nonZero(rand, -6, 6)
  const k = nonZero(rand, -6, 6)
  const r = int(rand, 2, 9)
  const D = -2 * h
  const E = -2 * k
  const C = r * r - h * h - k * k
  const eq2 = `2x² + 2y²${term(2 * D)}x${term(2 * E)}y = ${n(2 * C)}`
  const eq1 = `x² + y²${term(D)}x${term(E)}y = ${n(C)}`
  return make(
    s,
    [`A circle has equation ${eq2}. Find its radius.`, `Un círculo tiene ecuación ${eq2}. Halla su radio.`],
    `${r}`,
    [
      `Divide every term by 2 to get ${eq1}. Adding ${h * h} and ${k * k} to both sides gives r² = ${n(C)} + ${h * h} + ${k * k} = ${r * r}, so r = ${r}.`,
      `Divide cada término entre 2 para obtener ${eq1}. Sumar ${h * h} y ${k * k} a ambos lados da r² = ${n(C)} + ${h * h} + ${k * k} = ${r * r}, así que r = ${r}.`,
    ],
  )
}

function genArcsSectorsAngles(rand: Rand = Math.random): Question {
  const s = 'arcs-sectors-angles'
  switch (int(rand, 0, 2)) {
    case 0: {
      const ins = int(rand, 18, 84)
      const cen = 2 * ins
      if (int(rand, 0, 1) === 0) {
        return make(
          s,
          [
            `A central angle of a circle measures ${cen}°. Find the measure, in degrees, of an inscribed angle on the same arc.`,
            `Un ángulo central de un círculo mide ${cen}°. Halla la medida, en grados, de un ángulo inscrito sobre el mismo arco.`,
          ],
          `${ins}`,
          [
            `An inscribed angle equals half its central angle: ${cen} ÷ 2 = ${ins}.`,
            `Un ángulo inscrito mide la mitad de su ángulo central: ${cen} ÷ 2 = ${ins}.`,
          ],
        )
      }
      return make(
        s,
        [
          `An inscribed angle of a circle measures ${ins}°. Find the measure, in degrees, of the central angle on the same arc.`,
          `Un ángulo inscrito de un círculo mide ${ins}°. Halla la medida, en grados, del ángulo central sobre el mismo arco.`,
        ],
        `${cen}`,
        [
          `A central angle is twice the inscribed angle on the same arc: 2 × ${ins} = ${cen}.`,
          `Un ángulo central es el doble del ángulo inscrito sobre el mismo arco: 2 × ${ins} = ${cen}.`,
        ],
      )
    }
    case 1: {
      const d = pickOf(rand, [2, 3, 4, 6])
      const m = int(rand, 1, 5)
      const r = d * m
      const ang = 360 / d
      const k = 2 * m
      return make(
        s,
        [
          `A circle with radius ${r} has a central angle of ${ang}°. Its arc length is k·π. Find k.`,
          `Un círculo de radio ${r} tiene un ángulo central de ${ang}°. Su longitud de arco es k·π. Halla k.`,
        ],
        `${k}`,
        [
          `The fraction is ${ang} ÷ 360 = 1/${d} and circumference is 2π·${r} = ${2 * r}π, so k = ${2 * r} ÷ ${d} = ${k}.`,
          `La fracción es ${ang} ÷ 360 = 1/${d} y la circunferencia es 2π·${r} = ${2 * r}π, así que k = ${2 * r} ÷ ${d} = ${k}.`,
        ],
      )
    }
    default: {
      const [d, step, maxM] = pickOf(rand, [[2, 2, 8], [3, 3, 5], [4, 2, 8], [6, 6, 3], [9, 3, 5]] as [number, number, number][])
      const r = step * int(rand, 1, maxM)
      const ang = 360 / d
      const k = (r * r) / d
      return make(
        s,
        [
          `A circle with radius ${r} has a central angle of ${ang}°. Its sector area is k·π. Find k.`,
          `Un círculo de radio ${r} tiene un ángulo central de ${ang}°. El área de su sector es k·π. Halla k.`,
        ],
        `${k}`,
        [
          `The fraction is ${ang} ÷ 360 = 1/${d} and total area is π·${r}² = ${r * r}π, so k = ${r * r} ÷ ${d} = ${k}.`,
          `La fracción es ${ang} ÷ 360 = 1/${d} y el área total es π·${r}² = ${r * r}π, así que k = ${r * r} ÷ ${d} = ${k}.`,
        ],
      )
    }
  }
}

function genAreaVolume3d(rand: Rand = Math.random): Question {
  const s = 'area-volume-3d'
  switch (int(rand, 0, 2)) {
    case 0: {
      if (int(rand, 0, 1) === 0) {
        const l = int(rand, 3, 12)
        const w = int(rand, 2, 10)
        const h = int(rand, 2, 8)
        const v = l * w * h
        return make(
          s,
          [
            `Find the volume of a rectangular prism with length ${l}, width ${w}, and height ${h}.`,
            `Halla el volumen de un prisma rectangular de largo ${l}, ancho ${w} y altura ${h}.`,
          ],
          `${v}`,
          [
            `For a rectangular prism, V = l·w·h = ${l} × ${w} × ${h} = ${v}.`,
            `Para un prisma rectangular, V = l·w·h = ${l} × ${w} × ${h} = ${v}.`,
          ],
        )
      }
      const side = int(rand, 3, 12)
      const h = 3 * int(rand, 1, 6)
      const v = (side * side * h) / 3
      return make(
        s,
        [
          `Find the volume of a square pyramid with base edge ${side} and height ${h}.`,
          `Halla el volumen de una pirámide cuadrada con arista de base ${side} y altura ${h}.`,
        ],
        `${v}`,
        [
          `Base area is ${side}² = ${side * side}, so V = (1/3) × ${side * side} × ${h} = ${v}.`,
          `El área de la base es ${side}² = ${side * side}, así que V = (1/3) × ${side * side} × ${h} = ${v}.`,
        ],
      )
    }
    case 1: {
      const k = int(rand, 2, 4)
      const v0 = int(rand, 2, 15)
      const scale = k * k * k
      const v1 = v0 * scale
      return make(
        s,
        [
          `A solid has volume ${v0}. Every linear dimension is multiplied by ${k}. Find the new volume.`,
          `Un sólido tiene volumen ${v0}. Cada dimensión lineal se multiplica por ${k}. Halla el nuevo volumen.`,
        ],
        `${v1}`,
        [
          `Scaling every length by ${k} scales volume by ${k}³ = ${scale}, so the new volume is ${v0} × ${scale} = ${v1}.`,
          `Escalar cada longitud por ${k} escala el volumen por ${k}³ = ${scale}, así que el nuevo volumen es ${v0} × ${scale} = ${v1}.`,
        ],
      )
    }
    default: {
      const r = int(rand, 2, 9)
      const h = int(rand, 2, 12)
      const c = r * r * h
      return make(
        s,
        [
          `A cylinder has radius ${r} and volume ${c}π. Find its height.`,
          `Un cilindro tiene radio ${r} y volumen ${c}π. Halla su altura.`,
        ],
        `${h}`,
        [
          `Using V = π·r²·h gives π·${r}²·h = ${c}π, so ${r * r}·h = ${c} and h = ${c} ÷ ${r * r} = ${h}.`,
          `Con V = π·r²·h resulta π·${r}²·h = ${c}π, así que ${r * r}·h = ${c} y h = ${c} ÷ ${r * r} = ${h}.`,
        ],
      )
    }
  }
}

export const P21: Record<string, (rand?: Rand) => Question> = {
  'circle-equations': genCircleEquations,
  'circle-complete-square': genCircleCompleteSquare,
  'arcs-sectors-angles': genArcsSectorsAngles,
  'area-volume-3d': genAreaVolume3d,
}

/* ===================== HISTORY SIDEBAR NOTES (H21) ===================== */

export const H21: Record<string, HistoryNote> = {
  '21.1': note(
    ['Leiden, Netherlands · 1637', 'Leiden, Países Bajos · 1637'],
    ['Turning a Compass Circle Into One Pythagorean Equation', 'Convertir el círculo de compás en una ecuación pitagórica'],
    ['René Descartes', 'René Descartes'],
    [
      'In La Géométrie (1637), René Descartes showed that a circle drawn with a physical compass and straightedge could be captured by a single algebraic equation linking horizontal and vertical coordinates. Instead of tracing arcs on parchment, mathematicians could now test points, shift centers, and intersect circles with lines using pure arithmetic built directly from the Pythagorean theorem.',
      'En La Géométrie (1637), René Descartes demostró que un círculo trazado con compás y regla podía describirse con una sola ecuación algebraica entre coordenadas horizontales y verticales. En lugar de dibujar arcos en pergamino, los matemáticos pudieron probar puntos, trasladar centros y cruzar círculos con rectas usando aritmética nacida directamente del teorema de Pitágoras.',
    ],
    ['Radius', 'Radio'],
    ['Latin radius — “spoke of a wheel” or “ray of light”', 'Del latín radius: «rayo de una rueda» o «haz de luz»'],
    [
      'Descartes published La Géométrie not as a standalone textbook, but as a 106-page appendix illustrating his famous Discourse on the Method!',
      'Descartes no publicó La Géométrie como un libro independiente, ¡sino como un apéndice de 106 páginas dentro de su famoso Discurso del método!',
    ],
  ),
  '21.2': note(
    ['Perga & Alexandria · c. 200 BCE', 'Perge y Alejandría · c. 200 a. C.'],
    ['From Apollonius’s Conics to Completing Two Squares at Once', 'De las cónicas de Apolonio a completar dos cuadrados a la vez'],
    ['Apollonius of Perga', 'Apolonio de Perge'],
    [
      'Ancient Greek geometer Apollonius of Perga earned the title “the Great Geometer” by proving hundreds of theorems about circles, ellipses, parabolas, and hyperbolas sliced from cones. Centuries later, coordinate algebra compressed his geometric proportions into expanded equations like x² + y² + Dx + Ey + F = 0, where completing the square twice recovers a circle’s hidden center and radius in seconds.',
      'El geómetra griego Apolonio de Perge se ganó el apodo de «el Gran Geómetra» al demostrar cientos de teoremas sobre círculos, elipses, parábolas e hipérbolas cortados en conos. Siglos después, el álgebra de coordenadas resumió sus proporciones en ecuaciones como x² + y² + Dx + Ey + F = 0, donde completar el cuadrado dos veces revela centro y radio al instante.',
    ],
    ['Diameter & Concentric', 'Diámetro y concéntrico'],
    [
      'Greek dia (“across”) + metron (“measure”); Latin con- (“together”) + centrum (“center”)',
      'Del griego dia («a través») + metron («medida»); del latín con- («junto») + centrum («centro»)',
    ],
    [
      'Apollonius also posed the celebrated Problem of Apollonius: drawing a circle tangent to three given circles, a challenge that inspired mathematicians for 18 centuries!',
      'Apolonio también planteó el célebre problema de Apolonio: trazar un círculo tangente a otros tres, ¡un reto que inspiró a los matemáticos durante 18 siglos!',
    ],
  ),
  '21.3': note(
    ['Syracuse, Sicily · c. 250 BCE', 'Siracusa, Sicilia · c. 250 a. C.'],
    ['How Archimedes Trapped Pi Between Two 96-Sided Polygons', 'Cómo Arquímedes atrapó a pi entre dos polígonos de 96 lados'],
    ['Archimedes of Syracuse', 'Arquímedes de Siracusa'],
    [
      'In Measurement of a Circle, Archimedes proved that a circle’s area equals a right triangle whose base is the circumference 2π·r and whose height is the radius r, giving A = π·r². To trap π with precision, he inscribed and circumscribed regular polygons starting from hexagons and doubling sides four times up to 96-sided polygons, proving 3 + 10/71 < π < 3 + 1/7.',
      'En Medida del círculo, Arquímedes demostró que el área de un círculo equivale a un triángulo rectángulo de base igual a la circunferencia 2π·r y altura igual al radio r, obteniendo A = π·r². Para acotar π con precisión, inscribió y circunscribió polígonos regulares desde hexágonos duplicando lados cuatro veces hasta 96 lados, probando 3 + 10/71 < π < 3 + 1/7.',
    ],
    ['Sector & Arc', 'Sector y arco'],
    [
      'Latin sector (“cutter”, from secare “to cut”) and arcus (“bow, curved arch”)',
      'Del latín sector («cortador», de secare «cortar») y arcus («arco»)',
    ],
    [
      'Archimedes’s upper bound 22/7 (about 3.1429) stays within 0.04% of the true value of π—and he computed it entirely without decimals or trigonometry tables!',
      'La cota superior de Arquímedes, 22/7 (unos 3.1429), se mantiene a menos de 0.04% del valor real de π, ¡y la calculó sin decimales ni tablas trigonométricas!',
    ],
  ),
  '21.4': note(
    ['Syracuse, Sicily · c. 225 BCE', 'Siracusa, Sicilia · c. 225 a. C.'],
    ['The Cylinder-and-Sphere Discovery Carved on Archimedes’s Tomb', 'El hallazgo del cilindro y la esfera grabado en la tumba de Arquímedes'],
    ['Archimedes of Syracuse', 'Arquímedes de Siracusa'],
    [
      'Of all his proofs and inventions, Archimedes treasured one 3D volume theorem above all others: when a sphere fits snugly inside a cylinder of radius r and height 2r, the sphere fills exactly 2/3 of the cylinder’s volume and 2/3 of its total surface area. Together with a matching cone (1/3), the cone, sphere, and cylinder volumes lock into the timeless ratio 1 : 2 : 3.',
      'De todas sus pruebas e inventos, Arquímedes valoró un teorema de volumen 3D sobre cualquier otro: cuando una esfera encaja justa dentro de un cilindro de radio r y altura 2r, la esfera ocupa exactamente 2/3 del volumen del cilindro y 2/3 de su área total. Junto a un cono igual (1/3), los volúmenes de cono, esfera y cilindro guardan la razón eterna 1 : 2 : 3.',
    ],
    ['Volume & Sphere', 'Volumen y esfera'],
    [
      'Latin volumen (“roll of parchment, bulk”) and Greek sphaira (“ball, globe”)',
      'Del latín volumen («rollo de pergamino, bulto») y del griego sphaira («bola, globo»)',
    ],
    [
      'In 75 BCE, Roman statesman Cicero searched an overgrown cemetery in Syracuse and identified Archimedes’s lost tomb solely by the sphere-inside-a-cylinder diagram carved on its stone!',
      'En el 75 a. C., el estadista romano Cicerón buscó en un cementerio cubierto de maleza en Siracusa y halló la tumba perdida de Arquímedes ¡solo por el grabado de la esfera dentro del cilindro en la piedra!',
    ],
  ),
}
