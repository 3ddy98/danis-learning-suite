// Unit 20: Right-Triangle Trigonometry & Radians (lessons 20.1–20.4).
// SAT Math · Topic Step 5 (sat-geometry-trig). Authoring guide: docs/AUTHORING.md.
import { L, type Example, type HistoryNote, type Lesson, type Question, type Scene, type Unit } from '../../../types'
import type { Rand } from '../../../assessmentLogic'
import { quiz } from '../part2/kit'
import { coef, gcd, int, make, term } from '../practiceKit'

/* ---------- Shared helpers ---------- */
const alt = (enDo: string, esDo: string, enWhy: string, esWhy: string) => ({
  do: L(enDo, esDo),
  why: L(enWhy, esWhy),
})

const note = (
  era: [string, string],
  title: [string, string],
  figure: [string, string],
  story: [string, string],
  wordTerm: [string, string],
  roots: [string, string],
  funFact: [string, string],
): HistoryNote => ({
  era: L(...era),
  title: L(...title),
  figure: L(...figure),
  story: L(...story),
  wordOrigin: { term: L(...wordTerm), roots: L(...roots) },
  funFact: L(...funFact),
})

/* ---------- Scenes & Figures ---------- */
const TRI_345_LEGS: Scene = {
  kind: 'plane',
  x: [-1, 6],
  y: [-1, 5],
  segments: [
    { from: [0, 0], to: [4, 0], tone: 'accent' },
    { from: [4, 0], to: [4, 3], tone: 'accent2' },
  ],
  points: [
    { x: 0, y: 0, label: 'θ', tone: 'accent' },
    { x: 4, y: 0, label: '90°', tone: 'muted' },
    { x: 4, y: 3, label: 'O = 3', tone: 'accent2' },
  ],
  label: L('Legs A = 4 and O = 3 meet at the 90° corner.', 'Los catetos A = 4 y O = 3 forman el ángulo de 90°.'),
}

const TRI_345_FULL: Scene = {
  kind: 'plane',
  x: [-1, 6],
  y: [-1, 5],
  segments: [
    { from: [0, 0], to: [4, 0], tone: 'accent' },
    { from: [4, 0], to: [4, 3], tone: 'accent2' },
    { from: [0, 0], to: [4, 3], tone: 'good' },
  ],
  points: [
    { x: 0, y: 0, label: 'θ', tone: 'accent' },
    { x: 4, y: 0, label: 'A = 4', tone: 'accent' },
    { x: 4, y: 3, label: 'O = 3, H = 5', tone: 'good' },
  ],
  label: L('A 3–4–5 right triangle with angle θ at (0, 0), opposite 3, adjacent 4, and hypotenuse 5.', 'Triángulo rectángulo 3–4–5 con ángulo θ en (0, 0), opuesto 3, adyacente 4 e hipotenusa 5.'),
}

const TRI_6810 = (withHyp: boolean): Scene => ({
  kind: 'plane',
  x: [-1, 10],
  y: [-1, 8],
  segments: [
    { from: [0, 0], to: [8, 0], tone: 'accent' },
    { from: [8, 0], to: [8, 6], tone: 'accent2' },
    ...(withHyp ? [{ from: [0, 0] as [number, number], to: [8, 6] as [number, number], tone: 'good' as const }] : []),
  ],
  points: [
    { x: 0, y: 0, label: 'θ', tone: 'accent' },
    { x: 8, y: 0, label: 'A = 8', tone: 'accent' },
    { x: 8, y: 6, label: withHyp ? 'O = 6, H = 10' : 'O = 6', tone: withHyp ? 'good' : 'accent2' },
  ],
})

const TRI_15_20_25 = (found: boolean): Scene => ({
  kind: 'plane',
  x: [-2, 24],
  y: [-2, 18],
  segments: [
    { from: [0, 0], to: [20, 0], tone: found ? 'good' : 'accent' },
    { from: [20, 0], to: [20, 15], tone: 'muted' },
    { from: [0, 0], to: [20, 15], tone: 'accent2' },
  ],
  points: [
    { x: 0, y: 0, label: 'θ', tone: 'accent' },
    { x: 20, y: 0, label: found ? 'x = 20' : 'x = ?', tone: found ? 'good' : 'accent' },
    { x: 20, y: 15, label: 'H = 25', tone: 'accent2' },
  ],
})

const TRI_5_12_13 = (hyp: boolean): Scene => ({
  kind: 'plane',
  x: [-1, 14],
  y: [-1, 7],
  segments: [
    { from: [0, 0], to: [12, 0], tone: 'accent' },
    { from: [12, 0], to: [12, 5], tone: 'accent2' },
    { from: [0, 0], to: [12, 5], tone: hyp ? 'good' : 'muted' },
  ],
  points: [
    { x: 0, y: 0, label: 'θ', tone: 'accent' },
    { x: 12, y: 0, label: 'A = 12', tone: 'accent' },
    { x: 12, y: 5, label: hyp ? 'O = 5, c = 13' : 'O = 5', tone: hyp ? 'good' : 'accent2' },
  ],
})

const SIMILAR_345: Scene = {
  kind: 'plane',
  x: [-1, 10],
  y: [-1, 8],
  segments: [
    { from: [0, 0], to: [8, 0], tone: 'accent' },
    { from: [4, 0], to: [4, 3], tone: 'accent2' },
    { from: [8, 0], to: [8, 6], tone: 'good' },
    { from: [0, 0], to: [8, 6], tone: 'ink' },
  ],
  points: [
    { x: 0, y: 0, label: 'θ', tone: 'accent' },
    { x: 4, y: 3, label: '3/5', tone: 'accent2' },
    { x: 8, y: 6, label: '6/10 = 3/5', tone: 'good' },
  ],
  label: L('Two similar right triangles share angle θ and have the exact same ratio: 3/5 = 6/10.', 'Dos triángulos rectángulos semejantes comparten θ y tienen la misma razón: 3/5 = 6/10.'),
}

const RAD_TABLE = (row?: number): Scene => ({
  kind: 'table',
  head: [L('Degrees', 'Grados'), L('Radians', 'Radianes'), L('Circle', 'Círculo')],
  rows: [
    ['30°', 'π/6', '1/12'],
    ['45°', 'π/4', '1/8'],
    ['60°', 'π/3', '1/6'],
    ['90°', 'π/2', '1/4'],
    ['180°', 'π', '1/2'],
    ['360°', '2π', '1'],
  ],
  ...(row !== undefined ? { focus: { row } } : {}),
  label: L('Benchmark conversions between degrees and radians anchored to 180° = π.', 'Conversiones clave entre grados y radianes ancladas en 180° = π.'),
})

const SPECIAL_TABLE = (row?: number): Scene => ({
  kind: 'table',
  head: ['θ', 'sin(θ)', 'cos(θ)', 'tan(θ)'],
  rows: [
    ['30° (π/6)', '1/2', '√3/2', '√3/3'],
    ['45° (π/4)', '√2/2', '√2/2', '1'],
    ['60° (π/3)', '√3/2', '1/2', '√3'],
  ],
  ...(row !== undefined ? { focus: { row } } : {}),
  label: L('Exact sine, cosine, and tangent values for 30°, 45°, and 60°.', 'Valores exactos de seno, coseno y tangente para 30°, 45° y 60°.'),
})

const JOINED_TRIS = (step: number): Scene => ({
  kind: 'plane',
  x: [-1, 18],
  y: [-1, 8],
  segments: [
    { from: [0, 0], to: [16, 0], tone: 'accent' },
    { from: [0, 0], to: [8, 6], tone: 'accent2' },
    { from: [8, 0], to: [8, 6], tone: step >= 1 ? 'good' : 'muted' },
    { from: [8, 6], to: [16, 0], tone: step >= 2 ? 'good' : 'accent' },
  ],
  points: [
    { x: 0, y: 0, label: 'A', tone: 'accent2' },
    { x: 8, y: 0, label: 'D (90°)', tone: 'muted' },
    { x: 8, y: 6, label: step >= 1 ? 'B (h = 6)' : 'B (h = ?)', tone: step >= 1 ? 'good' : 'accent2' },
    { x: 16, y: 0, label: step >= 2 ? 'C (BC = 10)' : 'C (CD = 8)', tone: step >= 2 ? 'good' : 'accent' },
  ],
})

/* ---------- Worked Examples ---------- */
const EX201: Example[] = [
  {
    title: L('Find sin(θ) and tan(θ) when O = 6 and A = 8', 'Halla sin(θ) y tan(θ) cuando O = 6 y A = 8'),
    start: '6² + 8² = H²',
    scene: TRI_6810(false),
    steps: [
      {
        op: 'evaluate',
        do: L('Square both legs and add', 'Eleva ambos catetos al cuadrado y suma'),
        focus: '6² + 8²',
        math: '100 = H²',
        why: L('6² = 36 and 8² = 64, and 36 + 64 = 100.', '6² = 36 y 8² = 64, y 36 + 64 = 100.'),
        alts: [
          alt('Add first, then square: 14² = 196', 'Suma primero y luego eleva: 14² = 196', 'In a² + b², square each leg separately before adding.', 'En a² + b², eleva cada cateto al cuadrado antes de sumar.'),
          alt('Subtract the squares: 64 − 36 = 28', 'Resta los cuadrados: 64 − 36 = 28', 'You are finding the longest side H, so add the squared legs.', 'Buscas el lado más largo H, así que suma los catetos al cuadrado.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Take the positive square root', 'Saca la raíz cuadrada positiva'),
        focus: 'H²',
        math: 'H = 10',
        why: L('Side lengths are positive, and √100 = 10.', 'Las longitudes son positivas, y √100 = 10.'),
        scene: TRI_6810(true),
        alts: [
          alt('Divide 100 by 2 to get H = 50', 'Divide 100 entre 2 para obtener H = 50', 'Dividing by 2 undoes doubling, not squaring; √100 = 10.', 'Dividir entre 2 deshace el doble, no el cuadrado; √100 = 10.'),
          alt('Keep H = 100 without taking a root', 'Deja H = 100 sin sacar raíz', '100 equals H², not H; take √100 = 10.', '100 equivale a H², no a H; calcula √100 = 10.'),
        ],
      },
      {
        op: 'substitute',
        do: L('Compute sin(θ) = O/H and reduce', 'Calcula sin(θ) = O/H y simplifica'),
        focus: 'H = 10',
        math: 'sin(θ) = 6/10 = 3/5',
        why: L('Opposite is 6 and hypotenuse is 10; dividing top and bottom by 2 gives 3/5.', 'El opuesto es 6 y la hipotenusa es 10; dividir arriba y abajo entre 2 da 3/5.'),
        alts: [
          alt('Use A/H = 8/10 = 4/5', 'Usa A/H = 8/10 = 4/5', 'A/H is cos(θ), not sin(θ); SOH uses Opposite over Hypotenuse.', 'A/H es cos(θ), no sin(θ); SOH usa Opuesto sobre Hipotenusa.'),
          alt('Invert to H/O = 10/6 = 5/3', 'Invierte a H/O = 10/6 = 5/3', 'Sine of an acute angle must be less than 1 because H > O.', 'El seno de un ángulo agudo siempre es menor que 1 porque H > O.'),
        ],
      },
      {
        op: 'substitute',
        do: L('Compute tan(θ) = O/A and reduce', 'Calcula tan(θ) = O/A y simplifica'),
        math: 'tan(θ) = 6/8 = 3/4',
        why: L('TOA gives Opposite over Adjacent: 6/8 simplifies by 2 to 3/4.', 'TOA da Opuesto sobre Adyacente: 6/8 se simplifica entre 2 a 3/4.'),
        alts: [
          alt('Use A/O = 8/6 = 4/3', 'Usa A/O = 8/6 = 4/3', 'Tangent puts Opposite on top and Adjacent on the bottom.', 'La tangente coloca el Opuesto arriba y el Adyacente abajo.'),
          alt('Use O/H = 6/10 = 3/5 again', 'Usa otra vez O/H = 6/10 = 3/5', 'Tangent compares the two legs (O/A), not the hypotenuse.', 'La tangente compara los dos catetos (O/A), no la hipotenusa.'),
        ],
      },
    ],
    check: {
      math: '6² + 8² = 10²',
      why: L('36 + 64 = 100 = 10², and sin(θ) = 3/5 < 1 confirms H is the longest side.', '36 + 64 = 100 = 10², y sin(θ) = 3/5 < 1 confirma que H es el lado mayor.'),
    },
    answer: L('sin(θ) = 3/5, tan(θ) = 3/4', 'sin(θ) = 3/5, tan(θ) = 3/4'),
  },
  {
    title: L('If cos(θ) = 4/5 and H = 25, find adjacent leg x', 'Si cos(θ) = 4/5 y H = 25, halla el cateto adyacente x'),
    start: 'cos(θ) = x/25',
    scene: TRI_15_20_25(false),
    steps: [
      {
        op: 'substitute',
        do: L('Substitute cos(θ) = 4/5', 'Sustituye cos(θ) = 4/5'),
        focus: 'cos(θ)',
        math: '4/5 = x/25',
        why: L('CAH links cos(θ) to Adjacent over Hypotenuse, giving a clean proportion.', 'CAH relaciona cos(θ) con Adyacente sobre Hipotenusa en una proporción.'),
        alts: [
          alt('Flip the ratio to 5/4 = x/25', 'Invierte la razón a 5/4 = x/25', 'Cosine is A/H = 4/5, which must stay below 1.', 'El coseno es A/H = 4/5 y siempre debe ser menor que 1.'),
          alt('Put H on top: 4/5 = 25/x', 'Pon H arriba: 4/5 = 25/x', 'The hypotenuse 25 belongs in the denominator of A/H.', 'La hipotenusa 25 va en el denominador de A/H.'),
        ],
      },
      {
        op: 'both',
        do: L('Multiply both sides by 25', 'Multiplica ambos lados por 25'),
        sym: '×25',
        focus: 'x/25',
        math: '100/5 = x',
        why: L('Multiplying by 25 undoes dividing x by 25, and 4 × 25 = 100.', 'Multiplicar por 25 deshace la división entre 25, y 4 × 25 = 100.'),
        alts: [
          alt('Divide both sides by 25', 'Divide ambos lados entre 25', 'x is already divided by 25; undo division with multiplication.', 'x ya está dividida entre 25; deshaz la división multiplicando.'),
          alt('Add 25 to both sides', 'Suma 25 en ambos lados', '25 divides x, not subtracts from x, so adding does not isolate x.', '25 divide a x, no le resta, así que sumar no despeja x.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Divide 100 by 5', 'Divide 100 entre 5'),
        focus: '100/5',
        math: 'x = 20',
        why: L('100 ÷ 5 = 20, so the adjacent leg has length 20.', '100 ÷ 5 = 20, así que el cateto adyacente mide 20.'),
        scene: TRI_15_20_25(true),
        alts: [
          alt('Subtract 100 − 5 = 95', 'Resta 100 − 5 = 95', 'A fraction bar means division, not subtraction; 100 ÷ 5 = 20.', 'La barra de fracción indica división, no resta; 100 ÷ 5 = 20.'),
          alt('Report 25 ÷ 5 = 5 as x', 'Da 25 ÷ 5 = 5 como x', '5 is the scale factor, so multiply by the numerator 4: 4 × 5 = 20.', '5 es el factor de escala; multiplícalo por el numerador 4: 4 × 5 = 20.'),
        ],
      },
    ],
    check: {
      math: '20/25 = 4/5',
      why: L('Dividing numerator and denominator of 20/25 by 5 gives 4/5.', 'Dividir numerador y denominador de 20/25 entre 5 da 4/5.'),
    },
    answer: L('x = 20', 'x = 20'),
  },
  {
    title: L('If tan(θ) = 8/15 and opposite leg O = 16, find hypotenuse H', 'Si tan(θ) = 8/15 y el opuesto es O = 16, halla la hipotenusa H'),
    start: '8/15 = 16/A',
    scene: {
      kind: 'table',
      head: [L('Triangle', 'Triángulo'), 'O', 'A', 'H'],
      rows: [
        [L('Base', 'Base'), '8', '15', '17'],
        [L('Scaled', 'Escalado'), '16', '?', '?'],
      ],
      focus: { row: 1 },
    },
    steps: [
      {
        op: 'both',
        do: L('Cross-multiply to clear fractions', 'Multiplica en cruz para quitar denominadores'),
        sym: '×15A',
        focus: '16/A',
        math: '8A = 240',
        why: L('15 × 16 = 240, clearing A out of the denominator.', '15 × 16 = 240, sacando A del denominador.'),
        alts: [
          alt('Multiply straight across: 8 × 16 = 128', 'Multiplica de frente: 8 × 16 = 128', 'In a proportion a/b = c/d, cross-multiply a·d = b·c.', 'En una proporción a/b = c/d, multiplica en cruz a·d = b·c.'),
          alt('Assume A = 15 directly', 'Asume directamente que A = 15', '8/15 is a reduced ratio; since O doubled from 8 to 16, A must double too.', '8/15 es una razón simplificada; si O se duplicó de 8 a 16, A también se duplica.'),
        ],
      },
      {
        op: 'both',
        do: L('Divide both sides by 8', 'Divide ambos lados entre 8'),
        sym: '÷8',
        focus: '8A',
        math: 'A = 30',
        why: L('240 ÷ 8 = 30, giving the adjacent leg.', '240 ÷ 8 = 30, lo que da el cateto adyacente.'),
        alts: [
          alt('Subtract 8: A = 232', 'Resta 8: A = 232', '8 multiplies A, so undo it by dividing by 8.', '8 multiplica a A, así que se deshace dividiendo entre 8.'),
          alt('Stop here and report 30 as H', 'Detente aquí y da 30 como H', '30 is the adjacent leg A; the question asks for hypotenuse H.', '30 es el cateto adyacente A; la pregunta pide la hipotenusa H.'),
        ],
      },
      {
        op: 'substitute',
        do: L('Apply Pythagoras with O = 16 and A = 30', 'Aplica Pitágoras con O = 16 y A = 30'),
        focus: 'A = 30',
        math: 'H² = 16² + 30² = 1156',
        why: L('16² = 256 and 30² = 900, and 256 + 900 = 1156.', '16² = 256 y 30² = 900, y 256 + 900 = 1156.'),
        alts: [
          alt('Add the legs without squaring: 16 + 30 = 46', 'Suma los catetos sin elevar: 16 + 30 = 46', 'Right-triangle sides satisfy a² + b² = c², never a + b = c.', 'Los lados cumplen a² + b² = c², nunca a + b = c.'),
          alt('Subtract squares: 900 − 256 = 644', 'Resta los cuadrados: 900 − 256 = 644', 'H is the hypotenuse, so add both squared legs.', 'H es la hipotenusa, así que suma ambos catetos al cuadrado.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Take the positive square root', 'Saca la raíz cuadrada positiva'),
        focus: '1156',
        math: 'H = 34',
        why: L('√1156 = 34, matching 2 × 17 from the 8–15–17 triple.', '√1156 = 34, igual a 2 × 17 en la terna 8–15–17.'),
        scene: {
          kind: 'table',
          head: [L('Triangle', 'Triángulo'), 'O', 'A', 'H'],
          rows: [
            [L('Base', 'Base'), '8', '15', '17'],
            [L('Scaled (×2)', 'Escalado (×2)'), '16', '30', '34'],
          ],
          focus: { row: 1, col: 3 },
        },
        alts: [
          alt('Use base hypotenuse H = 17', 'Usa la hipotenusa base H = 17', 'Every side scaled by 2, so H = 2 × 17 = 34.', 'Cada lado se escaló por 2, así que H = 2 × 17 = 34.'),
          alt('Divide 1156 by 2 to get 578', 'Divide 1156 entre 2 para obtener 578', 'Take the square root of 1156, not half of it: 34² = 1156.', 'Saca la raíz cuadrada de 1156, no su mitad: 34² = 1156.'),
        ],
      },
    ],
    check: {
      math: '16² + 30² = 34²',
      why: L('256 + 900 = 1156 = 34², and 16/30 = 8/15 matches tan(θ).', '256 + 900 = 1156 = 34², y 16/30 = 8/15 coincide con tan(θ).'),
    },
    answer: L('H = 34', 'H = 34'),
  },
]

const GAME201: Example = {
  title: L('Find c, sin(θ), and tan(θ) when O = 5 and A = 12', 'Halla c, sin(θ) y tan(θ) cuando O = 5 y A = 12'),
  start: 'c² = 5² + 12², sin(θ) = O/c, tan(θ) = O/A',
  scene: TRI_5_12_13(false),
  steps: [
    {
      op: 'evaluate',
      do: L('Compute 5² + 12² = 169', 'Calcula 5² + 12² = 169'),
      focus: '5² + 12²',
      parts: ['5² + 12²', 'sin(θ) = O/c', 'tan(θ) = O/A'],
      math: 'c² = 169, sin(θ) = O/c, tan(θ) = O/A',
      why: L('5² = 25 and 12² = 144, and 25 + 144 = 169.', '5² = 25 y 12² = 144, y 25 + 144 = 169.'),
      alts: [
        alt('Fill sin(θ) = O/c right now', 'Llena sin(θ) = O/c ahora', 'Hypotenuse c is still unknown; evaluate 5² + 12² first.', 'La hipotenusa c aún es desconocida; calcula 5² + 12² primero.'),
        alt('Jump straight to tan(θ) = O/A', 'Salta directo a tan(θ) = O/A', 'Finish finding the missing hypotenuse c first so all 3 sides are ready.', 'Termina de hallar la hipotenusa c primero para tener los 3 lados listos.'),
      ],
    },
    {
      op: 'evaluate',
      do: L('Take √169 to find c = 13', 'Saca √169 para hallar c = 13'),
      focus: 'c² = 169',
      parts: ['c² = 169', 'sin(θ) = O/c', 'tan(θ) = O/A'],
      math: 'c = 13, sin(θ) = O/c, tan(θ) = O/A',
      why: L('13² = 169 and lengths are positive, so hypotenuse c = 13.', '13² = 169 y las longitudes son positivas, así que la hipotenusa es c = 13.'),
      scene: TRI_5_12_13(true),
      alts: [
        alt('Plug 169 into sin(θ) = O/c', 'Sustituye 169 en sin(θ) = O/c', '169 is c², not c; take √169 = 13 before computing sin(θ).', '169 es c², no c; saca √169 = 13 antes de calcular sin(θ).'),
        alt('Compute tan(θ) = O/A before taking √169', 'Calcula tan(θ) = O/A antes de sacar √169', 'Finish solving c² = 169 → c = 13 first.', 'Termina de resolver c² = 169 → c = 13 primero.'),
      ],
    },
    {
      op: 'substitute',
      do: L('Substitute O = 5 and c = 13 into sin(θ)', 'Sustituye O = 5 y c = 13 en sin(θ)'),
      focus: 'sin(θ) = O/c',
      parts: ['c = 13', 'sin(θ) = O/c', 'tan(θ) = O/A'],
      math: 'c = 13, sin(θ) = 5/13, tan(θ) = O/A',
      why: L('SOH gives sin(θ) = Opposite/Hypotenuse = 5/13.', 'SOH da sin(θ) = Opuesto/Hipotenusa = 5/13.'),
      alts: [
        alt('Change c = 13 again', 'Cambia c = 13 otra vez', 'c = 13 is already solved; now use it inside sin(θ) = O/c.', 'c = 13 ya está resuelta; úsala ahora en sin(θ) = O/c.'),
        alt('Skip sin(θ) and do tan(θ) first', 'Salta sin(θ) y haz tan(θ) primero', 'Compute sin(θ) = 5/13 next while c = 13 is fresh.', 'Calcula sin(θ) = 5/13 ahora que c = 13 está listo.'),
      ],
    },
    {
      op: 'substitute',
      do: L('Substitute O = 5 and A = 12 into tan(θ)', 'Sustituye O = 5 y A = 12 en tan(θ)'),
      focus: 'tan(θ) = O/A',
      parts: ['c = 13', 'sin(θ) = 5/13', 'tan(θ) = O/A'],
      math: 'c = 13, sin(θ) = 5/13, tan(θ) = 5/12',
      why: L('TOA gives tan(θ) = Opposite/Adjacent = 5/12.', 'TOA da tan(θ) = Opuesto/Adyacente = 5/12.'),
      alts: [
        alt('Rework c = 13', 'Vuelve a calcular c = 13', 'c = 13 is finished; compute tan(θ) = O/A to complete the problem.', 'c = 13 ya está lista; calcula tan(θ) = O/A para terminar.'),
        alt('Rework sin(θ) = 5/13', 'Vuelve a calcular sin(θ) = 5/13', 'sin(θ) = 5/13 is already reduced; now substitute O = 5 and A = 12 into tan(θ).', 'sin(θ) = 5/13 ya está simplificado; sustituye O = 5 y A = 12 en tan(θ).'),
      ],
    },
  ],
  check: {
    math: '5² + 12² = 13²',
    why: L('25 + 144 = 169 = 13², confirming c = 13, sin(θ) = 5/13, and tan(θ) = 5/12.', '25 + 144 = 169 = 13², confirmando c = 13, sin(θ) = 5/13 y tan(θ) = 5/12.'),
  },
  answer: L('c = 13, sin(θ) = 5/13, tan(θ) = 5/12', 'c = 13, sin(θ) = 5/13, tan(θ) = 5/12'),
}

const EX202: Example[] = [
  {
    title: L('Solve sin(4x − 12°) = cos(2x + 18°) for acute angles', 'Resuelve sin(4x − 12°) = cos(2x + 18°) para ángulos agudos'),
    start: 'sin(4x − 12°) = cos(2x + 18°)',
    scene: {
      kind: 'bar',
      bars: [{ parts: [{ label: '4x − 12°', size: 44, tone: 'accent' }, { label: '2x + 18°', size: 46, tone: 'accent2' }] }],
      total: { size: 90, label: '90°' },
    },
    steps: [
      {
        op: 'rewrite',
        do: L('Set the complementary angles to sum to 90', 'Iguala la suma de los ángulos complementarios a 90'),
        focus: 'sin(4x − 12°) = cos(2x + 18°)',
        math: '(4x − 12) + (2x + 18) = 90',
        why: L('Because sin(A) = cos(B) for acute angles when A + B = 90°.', 'Porque sin(A) = cos(B) en ángulos agudos cuando A + B = 90°.'),
        alts: [
          alt('Set them equal: 4x − 12 = 2x + 18', 'Iguálalos: 4x − 12 = 2x + 18', 'Sine equals cosine when angles sum to 90°, not when they are equal (except at 45°).', 'Seno iguala a coseno cuando suman 90°, no cuando son iguales (salvo en 45°).'),
          alt('Set their sum to 180', 'Iguala su suma a 180', 'Complementary angles in a right triangle sum to 90°, not 180°.', 'Los ángulos complementarios de un triángulo rectángulo suman 90°, no 180°.'),
        ],
      },
      {
        op: 'combine',
        do: L('Combine like terms on the left', 'Combina términos semejantes a la izquierda'),
        focus: '(4x − 12) + (2x + 18)',
        math: '6x + 6 = 90',
        why: L('4x + 2x = 6x and −12 + 18 = 6.', '4x + 2x = 6x y −12 + 18 = 6.'),
        alts: [
          alt('Write 6x + 30 = 90', 'Escribe 6x + 30 = 90', 'Keep the minus sign on 12: −12 + 18 = 6, not 30.', 'Conserva el signo menos en 12: −12 + 18 = 6, no 30.'),
          alt('Subtract x-terms: 2x + 6 = 90', 'Resta los términos en x: 2x + 6 = 90', 'We are adding the two angles, so 4x + 2x = 6x.', 'Estamos sumando ambos ángulos, así que 4x + 2x = 6x.'),
        ],
      },
      {
        op: 'both',
        do: L('Subtract 6 from both sides', 'Resta 6 en ambos lados'),
        sym: '−6',
        focus: '+ 6',
        math: '6x = 84',
        why: L('Undoing + 6 isolates 6x, and 90 − 6 = 84.', 'Deshacer + 6 aísla 6x, y 90 − 6 = 84.'),
        alts: [
          alt('Add 6 to both sides: 6x = 96', 'Suma 6 en ambos lados: 6x = 96', 'Undo + 6 by subtracting 6, not adding 6.', 'Deshaz + 6 restando 6, no sumando 6.'),
          alt('Divide 90 by 6 without dividing + 6', 'Divide 90 entre 6 sin dividir + 6', 'Dividing before subtracting requires dividing every term; clear + 6 first.', 'Dividir antes de restar obliga a dividir cada término; quita + 6 primero.'),
        ],
      },
      {
        op: 'both',
        do: L('Divide both sides by 6', 'Divide ambos lados entre 6'),
        sym: '÷6',
        focus: '6x',
        math: 'x = 14',
        why: L('84 ÷ 6 = 14, giving angles 44° and 46°.', '84 ÷ 6 = 14, lo que da ángulos de 44° y 46°.'),
        scene: {
          kind: 'bar',
          bars: [{ parts: [{ label: '44°', size: 44, tone: 'good' }, { label: '46°', size: 46, tone: 'good' }] }],
          total: { size: 90, label: '90°' },
        },
        alts: [
          alt('Subtract 6: x = 78', 'Resta 6: x = 78', '6 multiplies x, so undo it by dividing by 6.', '6 multiplica a x, así que se deshace dividiendo entre 6.'),
          alt('Multiply 84 × 6 = 504', 'Multiplica 84 × 6 = 504', 'Multiplying makes 6x bigger; divide by 6 to isolate x.', 'Multiplicar agranda 6x; divide entre 6 para despejar x.'),
        ],
      },
    ],
    check: {
      math: '4(14) − 12 + 2(14) + 18 = 90',
      why: L('44 + 46 = 90, so sin(44°) = cos(46°).', '44 + 46 = 90, así que sin(44°) = cos(46°).'),
    },
    answer: L('x = 14', 'x = 14'),
  },
  {
    title: L('Triangle DEF scales right triangle ABC (C = 90°) by 3. If sin(A) = 5/13, find cos(E)', 'El triángulo DEF escala por 3 al triángulo rectángulo ABC (C = 90°). Si sin(A) = 5/13, halla cos(E)'),
    start: 'sin(A) = 5/13, A + B = 90°',
    scene: {
      kind: 'table',
      head: [L('Triangle', 'Triángulo'), 'O(A)', 'A(A)', 'H'],
      rows: [
        ['ABC', '5', '12', '13'],
        ['DEF (×3)', '15', '36', '39'],
      ],
      focus: { row: 1 },
    },
    steps: [
      {
        op: 'rewrite',
        do: L('Use the complementary identity cos(B) = sin(A)', 'Usa la identidad complementaria cos(B) = sin(A)'),
        focus: 'sin(A) = 5/13',
        math: 'cos(B) = 5/13',
        why: L('Since A + B = 90°, the leg opposite A is adjacent to B, so cos(B) = sin(A) = 5/13.', 'Como A + B = 90°, el cateto opuesto a A es adyacente a B, así que cos(B) = sin(A) = 5/13.'),
        alts: [
          alt('Use sin(B) = 12/13 instead', 'Usa sin(B) = 12/13 en su lugar', '12/13 is cos(A) and sin(B), whereas cos(B) equals sin(A) = 5/13.', '12/13 es cos(A) y sin(B), mientras que cos(B) equivale a sin(A) = 5/13.'),
          alt('Subtract from 1: cos(B) = 8/13', 'Resta de 1: cos(B) = 8/13', 'Complementary angles swap sine and cosine directly; they do not subtract from 1.', 'Los ángulos complementarios intercambian seno y coseno; no se restan de 1.'),
        ],
      },
      {
        op: 'rewrite',
        do: L('Transfer cos(B) to corresponding angle E', 'Transfiere cos(B) al ángulo correspondiente E'),
        focus: 'cos(B) = 5/13',
        math: 'cos(E) = 5/13',
        why: L('Similar triangles have equal angles and identical trig ratios: 15/39 = 5/13.', 'Los triángulos semejantes tienen ángulos iguales e idénticas razones: 15/39 = 5/13.'),
        scene: {
          kind: 'table',
          head: [L('Triangle', 'Triángulo'), 'sin(A) / sin(D)', 'cos(B) / cos(E)'],
          rows: [
            ['ABC', '5/13', '5/13'],
            ['DEF (×3)', '15/39 = 5/13', '15/39 = 5/13'],
          ],
          focus: { row: 1, col: 2 },
        },
        alts: [
          alt('Multiply by 3: cos(E) = 15/13', 'Multiplica por 3: cos(E) = 15/13', 'Scaling multiplies both sides of the fraction by 3, which cancels: 15/39 = 5/13.', 'Escalar multiplica arriba y abajo por 3, y ese factor se cancela: 15/39 = 5/13.'),
          alt('Divide by 3: cos(E) = 5/39', 'Divide entre 3: cos(E) = 5/39', 'Both leg and hypotenuse scale by 3, leaving the ratio unchanged.', 'Tanto el cateto como la hipotenusa escalan por 3, dejando la razón igual.'),
        ],
      },
    ],
    check: {
      math: '15/39 = 5/13',
      why: L('In triangle DEF, adjacent leg 15 over hypotenuse 39 reduces by 3 to 5/13.', 'En DEF, el adyacente 15 sobre la hipotenusa 39 se simplifica entre 3 a 5/13.'),
    },
    answer: L('cos(E) = 5/13', 'cos(E) = 5/13'),
  },
  {
    title: L('Given sin(A) = 7/25 and A + B = 90°, evaluate 3·cos(B) − sin(A)', 'Si sin(A) = 7/25 y A + B = 90°, calcula 3·cos(B) − sin(A)'),
    start: '3·cos(B) − sin(A)',
    scene: {
      kind: 'bar',
      bars: [
        { label: '3·cos(B)', parts: [{ label: 'sin(A)', size: 7, tone: 'accent' }, { label: 'sin(A)', size: 7, tone: 'accent' }, { label: 'sin(A)', size: 7, tone: 'accent' }] },
        { label: '−sin(A)', parts: [{ label: 'sin(A)', size: 7, tone: 'accent2' }] },
      ],
    },
    steps: [
      {
        op: 'substitute',
        do: L('Replace cos(B) with sin(A)', 'Reemplaza cos(B) por sin(A)'),
        focus: 'cos(B)',
        math: '3·sin(A) − sin(A)',
        why: L('Because A + B = 90°, cos(B) = sin(A) lets both terms match.', 'Como A + B = 90°, cos(B) = sin(A) hace que ambos términos coincidan.'),
        alts: [
          alt('Replace cos(B) with 24/25', 'Reemplaza cos(B) por 24/25', '24/25 is cos(A) and sin(B), not cos(B); cos(B) equals sin(A) = 7/25.', '24/25 es cos(A) y sin(B), no cos(B); cos(B) equivale a sin(A) = 7/25.'),
          alt('Replace cos(B) with 1 − sin(A)', 'Reemplaza cos(B) por 1 − sin(A)', 'Complementary angles satisfy cos(B) = sin(A), not 1 − sin(A).', 'Los ángulos complementarios cumplen cos(B) = sin(A), no 1 − sin(A).'),
        ],
      },
      {
        op: 'combine',
        do: L('Combine like trig terms', 'Combina términos trigonométricos semejantes'),
        focus: '3·sin(A) − sin(A)',
        math: '2·sin(A)',
        why: L('3 copies of sin(A) minus 1 copy leaves 2·sin(A).', '3 veces sin(A) menos 1 vez deja 2·sin(A).'),
        scene: {
          kind: 'bar',
          bars: [{ label: '2·sin(A)', parts: [{ label: '7/25', size: 7, tone: 'good' }, { label: '7/25', size: 7, tone: 'good' }] }],
        },
        alts: [
          alt('Cancel sin(A) completely, leaving 3', 'Cancela sin(A) por completo dejando 3', 'Subtracting 1·sin(A) from 3·sin(A) subtracts coefficients: 3 − 1 = 2.', 'Restar 1·sin(A) de 3·sin(A) resta los coeficientes: 3 − 1 = 2.'),
          alt('Add coefficients: 4·sin(A)', 'Suma coeficientes: 4·sin(A)', 'The operation between the terms is subtraction, so 3 − 1 = 2.', 'La operación entre los términos es resta, así que 3 − 1 = 2.'),
        ],
      },
      {
        op: 'substitute',
        do: L('Substitute sin(A) = 7/25 and multiply', 'Sustituye sin(A) = 7/25 y multiplica'),
        focus: 'sin(A)',
        math: '2(7/25) = 14/25',
        why: L('Multiplying numerator 7 by 2 gives 14/25.', 'Multiplicar el numerador 7 por 2 da 14/25.'),
        alts: [
          alt('Multiply top and bottom by 2: 14/50', 'Multiplica arriba y abajo por 2: 14/50', 'Multiplying by 2/2 equals 1 and does not double the fraction.', 'Multiplicar por 2/2 equivale a 1 y no duplica la fracción.'),
          alt('Square the fraction: 49/625', 'Eleva al cuadrado: 49/625', '2·sin(A) means 2 times sin(A), not (sin(A))².', '2·sin(A) significa 2 por sin(A), no (sin(A))².'),
        ],
      },
    ],
    check: {
      math: '3(7/25) − 7/25 = 14/25',
      why: L('21/25 − 7/25 = 14/25, matching 2(7/25) = 14/25.', '21/25 − 7/25 = 14/25, que coincide con 2(7/25) = 14/25.'),
    },
    answer: L('14/25', '14/25'),
  },
]

const GAME202: Example = {
  title: L('Solve sin(3x − 6°) = cos(2x + 16°)', 'Resuelve sin(3x − 6°) = cos(2x + 16°)'),
  start: 'sin(3x − 6°) = cos(2x + 16°)',
  scene: {
    kind: 'bar',
    bars: [{ parts: [{ label: '3x − 6°', size: 42, tone: 'accent' }, { label: '2x + 16°', size: 48, tone: 'accent2' }] }],
    total: { size: 90, label: '90°' },
  },
  steps: [
    {
      op: 'rewrite',
      do: L('Set the two complementary angles to sum to 90', 'Iguala la suma de los dos ángulos complementarios a 90'),
      focus: '=',
      parts: ['sin(3x − 6°)', '=', 'cos(2x + 16°)'],
      math: '(3x − 6) + (2x + 16) = 90',
      why: L('When sin(A) = cos(B) for acute angles, link both sides with A + B = 90.', 'Cuando sin(A) = cos(B) en ángulos agudos, une ambos lados con A + B = 90.'),
      alts: [
        alt('Solve 3x − 6 = 90 alone', 'Resuelve 3x − 6 = 90 por separado', 'Neither acute angle is 90° alone; tap = to add both angles to 90.', 'Ningún ángulo agudo vale 90° solo; toca = para sumar ambos a 90.'),
        alt('Solve 2x + 16 = 90 alone', 'Resuelve 2x + 16 = 90 por separado', 'Both angles share the 90° total; tap = to link them together.', 'Ambos ángulos comparten el total de 90°; toca = para unirlos.'),
      ],
    },
    {
      op: 'combine',
      do: L('Combine like terms on the left side', 'Combina términos semejantes a la izquierda'),
      focus: '(3x − 6) + (2x + 16)',
      parts: ['(3x − 6) + (2x + 16)', '=', '90'],
      math: '5x + 10 = 90',
      why: L('3x + 2x = 5x and −6 + 16 = 10.', '3x + 2x = 5x y −6 + 16 = 10.'),
      alts: [
        alt('Divide both sides before simplifying', 'Divide ambos lados antes de simplificar', 'Combine 3x + 2x and −6 + 16 first so the equation is compact.', 'Combina primero 3x + 2x y −6 + 16 para compactar la ecuación.'),
        alt('Change 90 on the right first', 'Cambia primero el 90 de la derecha', '90 is already simplified; simplify the left expression first.', '90 ya está simplificado; simplifica primero la expresión izquierda.'),
      ],
    },
    {
      op: 'both',
      do: L('Subtract 10 from both sides', 'Resta 10 en ambos lados'),
      sym: '−10',
      focus: '+ 10',
      parts: ['5x', '+ 10', '90'],
      math: '5x = 80',
      why: L('Removing + 10 leaves 5x alone, and 90 − 10 = 80.', 'Quitar + 10 deja solo a 5x, y 90 − 10 = 80.'),
      alts: [
        alt('Divide by 5 before removing + 10', 'Divide entre 5 antes de quitar + 10', 'Clear the constant + 10 first to avoid dividing every term separately.', 'Quita primero la constante + 10 para evitar dividir cada término aparte.'),
        alt('Subtract 90 from both sides', 'Resta 90 en ambos lados', 'That leaves 5x − 80 = 0 instead of isolating 5x; undo + 10.', 'Eso deja 5x − 80 = 0 en vez de aislar 5x; deshaz + 10.'),
      ],
    },
    {
      op: 'both',
      do: L('Divide both sides by 5', 'Divide ambos lados entre 5'),
      sym: '÷5',
      focus: '5x',
      parts: ['5x', '=', '80'],
      math: 'x = 16',
      why: L('80 ÷ 5 = 16, giving acute angles 42° and 48°.', '80 ÷ 5 = 16, dando los ángulos agudos 42° y 48°.'),
      scene: {
        kind: 'bar',
        bars: [{ parts: [{ label: '42°', size: 42, tone: 'good' }, { label: '48°', size: 48, tone: 'good' }] }],
        total: { size: 90, label: '90°' },
      },
      alts: [
        alt('Subtract 5 instead of dividing', 'Resta 5 en vez de dividir', '5 multiplies x in 5x, so divide both sides by 5.', '5 multiplica a x en 5x, así que divide ambos lados entre 5.'),
        alt('Stop at 80', 'Detente en 80', '80 equals 5x, not x; divide 80 by 5 to find x = 16.', '80 equivale a 5x, no a x; divide 80 entre 5 para hallar x = 16.'),
      ],
    },
  ],
  check: {
    math: '3(16) − 6 + 2(16) + 16 = 90',
    why: L('42 + 48 = 90, so sin(42°) = cos(48°).', '42 + 48 = 90, así que sin(42°) = cos(48°).'),
  },
  answer: L('x = 16', 'x = 16'),
}

const EX203: Example[] = [
  {
    title: L('Convert 240° to exact radians', 'Convierte 240° a radianes exactos'),
    start: '240° × π/180°',
    scene: {
      kind: 'flow',
      nodes: [
        { label: L('Start', 'Inicio'), value: '240°', tone: 'accent' },
        { label: L('Multiply by π/180°', 'Multiplica por π/180°'), value: '240π/180', tone: 'accent2' },
        { label: L('Reduce', 'Simplifica'), value: '?', tone: 'muted' },
      ],
      focus: 0,
    },
    steps: [
      {
        op: 'rewrite',
        do: L('Cancel degrees and write one fraction', 'Cancela los grados y escribe una sola fracción'),
        focus: '240° × π/180°',
        math: '240π/180',
        why: L('Degree symbols cancel top and bottom, leaving 240π over 180.', 'Los símbolos de grados se cancelan arriba y abajo, dejando 240π sobre 180.'),
        scene: {
          kind: 'flow',
          nodes: [
            { label: L('Start', 'Inicio'), value: '240°', tone: 'accent' },
            { label: L('Multiply by π/180°', 'Multiplica por π/180°'), value: '240π/180', tone: 'accent2' },
            { label: L('Reduce by 60', 'Simplifica entre 60'), value: '?', tone: 'muted' },
          ],
          focus: 1,
        },
        alts: [
          alt('Multiply by 180°/π instead', 'Multiplica por 180°/π en su lugar', 'To cancel degrees, 180° must sit in the denominator, not the numerator.', 'Para cancelar grados, 180° debe ir en el denominador, no en el numerador.'),
          alt('Drop π and compute 240/180', 'Quita π y calcula 240/180', 'Radian measures keep π as part of the exact angle value.', 'La medida en radianes conserva π como parte del valor exacto.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Divide numerator and denominator by 60', 'Divide numerador y denominador entre 60'),
        focus: '240π/180',
        math: '4π/3',
        why: L('240 ÷ 60 = 4 and 180 ÷ 60 = 3, giving 4π/3.', '240 ÷ 60 = 4 y 180 ÷ 60 = 3, lo que da 4π/3.'),
        scene: {
          kind: 'flow',
          nodes: [
            { label: L('Start', 'Inicio'), value: '240°', tone: 'accent' },
            { label: L('Multiply by π/180°', 'Multiplica por π/180°'), value: '240π/180', tone: 'accent2' },
            { label: L('Exact radians', 'Radianes exactos'), value: '4π/3', tone: 'good' },
          ],
          focus: 2,
        },
        alts: [
          alt('Stop at 24π/18', 'Detente en 24π/18', '24 and 18 still share a factor of 6; divide by 6 to reach 4π/3.', '24 y 18 aún comparten factor 6; divide entre 6 para llegar a 4π/3.'),
          alt('Invert to 3π/4', 'Invierte a 3π/4', '240° is greater than 180° (π), so the fraction must exceed 1π.', '240° es mayor que 180° (π), así que la fracción debe superar 1π.'),
        ],
      },
    ],
    check: {
      math: '4(180)/3 = 240',
      why: L('Replacing π with 180 gives 4 × 60 = 240, matching 240°.', 'Al cambiar π por 180 queda 4 × 60 = 240, que coincide con 240°.'),
    },
    answer: L('4π/3 radians', '4π/3 radianes'),
  },
  {
    title: L('Convert 11π/6 radians to degrees and find its reference angle', 'Convierte 11π/6 radianes a grados y halla su ángulo de referencia'),
    start: '11π/6 × 180°/π',
    scene: {
      kind: 'numberline',
      min: 0,
      max: 360,
      step: 90,
      points: [{ v: 360, label: '360°', tone: 'muted' }],
    },
    steps: [
      {
        op: 'evaluate',
        do: L('Cancel π and simplify 180° ÷ 6 = 30°', 'Cancela π y simplifica 180° ÷ 6 = 30°'),
        focus: '180°/π',
        math: '11 × 30°',
        why: L('π cancels top and bottom, and π/6 = 30°.', 'π se cancela arriba y abajo, y π/6 = 30°.'),
        alts: [
          alt('Multiply 11 × 6 = 66°', 'Multiplica 11 × 6 = 66°', '6 is in the denominator; divide 180° by 6 first to get 30°.', '6 está en el denominador; divide primero 180° entre 6 para obtener 30°.'),
          alt('Use π = 360° to get 11 × 60°', 'Usa π = 360° para obtener 11 × 60°', 'A full circle is 2π = 360°, so π equals 180°, not 360°.', 'Una vuelta completa es 2π = 360°, así que π vale 180°, no 360°.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Multiply 11 × 30°', 'Multiplica 11 × 30°'),
        focus: '11 × 30°',
        math: '330°',
        why: L('11 × 30 = 330, placing the terminal ray in Quadrant IV.', '11 × 30 = 330, ubicando el lado terminal en el cuadrante IV.'),
        scene: {
          kind: 'numberline',
          min: 0,
          max: 360,
          step: 90,
          points: [
            { v: 330, label: '330°', tone: 'accent' },
            { v: 360, label: '360°', tone: 'muted' },
          ],
        },
        alts: [
          alt('Add 11 + 30 = 41°', 'Suma 11 + 30 = 41°', '11π/6 means 11 times π/6, so multiply 11 × 30 = 330.', '11π/6 significa 11 por π/6, así que multiplica 11 × 30 = 330.'),
          alt('Subtract 180° − 30° = 150°', 'Resta 180° − 30° = 150°', '150° is 5π/6; here the numerator is 11, giving 330°.', '150° es 5π/6; aquí el numerador es 11, lo que da 330°.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Find the reference angle to the x-axis (360°)', 'Halla el ángulo de referencia hasta el eje x (360°)'),
        focus: '330°',
        math: '360° − 330° = 30°',
        why: L('In Quadrant IV, the shortest gap to the x-axis is 360° − 330° = 30°.', 'En el cuadrante IV, la distancia más corta al eje x es 360° − 330° = 30°.'),
        scene: {
          kind: 'numberline',
          min: 0,
          max: 360,
          step: 90,
          points: [
            { v: 330, label: '330°', tone: 'accent' },
            { v: 360, label: '360°', tone: 'good' },
          ],
          hops: [{ from: 330, to: 360, label: '30°' }],
        },
        alts: [
          alt('Measure to the y-axis: 330° − 270° = 60°', 'Mide hasta el eje y: 330° − 270° = 60°', 'Reference angles always measure to the horizontal x-axis (180° or 360°).', 'Los ángulos de referencia siempre se miden hasta el eje x horizontal (180° o 360°).'),
          alt('Subtract 180°: 330° − 180° = 150°', 'Resta 180°: 330° − 180° = 150°', 'A reference angle must be acute (between 0° and 90°); 150° is obtuse.', 'Un ángulo de referencia debe ser agudo (entre 0° y 90°); 150° es obtuso.'),
        ],
      },
    ],
    check: {
      math: '330 + 30 = 360',
      why: L('330° sits 30° below 360°, matching π/6 = 30°.', '330° está 30° por debajo de 360°, igual que π/6 = 30°.'),
    },
    answer: L('330°, reference angle 30°', '330°, ángulo de referencia 30°'),
  },
  {
    title: L('Find the coterminal angle in [0, 2π) for 17π/6, in degrees', 'Halla el ángulo coterminal en [0, 2π) de 17π/6, en grados'),
    start: '17π/6 − 2π',
    scene: {
      kind: 'numberline',
      min: 0,
      max: 540,
      step: 90,
      points: [{ v: 510, label: '17π/6 (510°)', tone: 'accent2' }],
    },
    steps: [
      {
        op: 'rewrite',
        do: L('Rewrite 2π with denominator 6', 'Reescribe 2π con denominador 6'),
        focus: '2π',
        math: '17π/6 − 12π/6',
        why: L('One full rotation is 2π = 12π/6, matching the denominator 6.', 'Una vuelta completa es 2π = 12π/6, igualando el denominador 6.'),
        alts: [
          alt('Subtract π = 6π/6 instead of 2π', 'Resta π = 6π/6 en vez de 2π', 'Subtracting π reverses the ray by 180°; coterminal angles differ by 2π.', 'Restar π invierte el rayo 180°; los coterminales difieren en 2π.'),
          alt('Subtract 2 from the numerator: 15π/6', 'Resta 2 al numerador: 15π/6', '2π equals 12π/6, not 2π/6, so subtract 12 in the numerator.', '2π equivale a 12π/6, no a 2π/6, así que resta 12 al numerador.'),
        ],
      },
      {
        op: 'combine',
        do: L('Subtract the fractions', 'Resta las fracciones'),
        focus: '17π/6 − 12π/6',
        math: '5π/6',
        why: L('17 − 12 = 5, and 5π/6 lies cleanly between 0 and 2π.', '17 − 12 = 5, y 5π/6 queda limpio entre 0 y 2π.'),
        scene: {
          kind: 'numberline',
          min: 0,
          max: 540,
          step: 90,
          points: [
            { v: 150, label: '5π/6 (150°)', tone: 'good' },
            { v: 510, label: '510°', tone: 'muted' },
          ],
          hops: [{ from: 510, to: 150, label: '−360°' }],
        },
        alts: [
          alt('Add instead: 29π/6', 'Suma en vez de restar: 29π/6', '17π/6 already exceeds 2π, so subtract 12π/6 to bring it below 2π.', '17π/6 ya supera 2π, así que resta 12π/6 para bajarlo de 2π.'),
          alt('Subtract denominators too', 'Resta también los denominadores', 'Keep the common denominator 6 when subtracting fractions.', 'Mantén el denominador común 6 al restar fracciones.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Convert 5π/6 to degrees', 'Convierte 5π/6 a grados'),
        focus: '5π/6',
        math: '5(180°)/6 = 150°',
        why: L('180° ÷ 6 = 30°, and 5 × 30° = 150°.', '180° ÷ 6 = 30°, y 5 × 30° = 150°.'),
        alts: [
          alt('Multiply 5 × 6 = 30°', 'Multiplica 5 × 6 = 30°', 'π/6 is 30°, so 5π/6 is 5 times 30°, which is 150°.', 'π/6 es 30°, así que 5π/6 es 5 por 30°, es decir 150°.'),
          alt('Replace π with 360° to get 300°', 'Cambia π por 360° para obtener 300°', 'π equals 180°, not 360°; 5(180°)/6 = 150°.', 'π equivale a 180°, no a 360°; 5(180°)/6 = 150°.'),
        ],
      },
    ],
    check: {
      math: '150 + 360 = 510',
      why: L('17 × 30 = 510, and 150 + 360 = 510 confirms 5π/6 and 17π/6 are coterminal.', '17 × 30 = 510, y 150 + 360 = 510 confirma que 5π/6 y 17π/6 son coterminales.'),
    },
    answer: L('5π/6 radians (150°)', '5π/6 radianes (150°)'),
  },
]

const GAME203: Example = {
  title: L('Convert 5π/6 radians to degrees and find its reference angle r', 'Convierte 5π/6 radianes a grados y halla su ángulo de referencia r'),
  start: 'θ = 5π/6 × 180°/π, r = 180° − θ',
  scene: {
    kind: 'numberline',
    min: 0,
    max: 180,
    step: 30,
    points: [{ v: 180, label: '180°', tone: 'muted' }],
  },
  steps: [
    {
      op: 'evaluate',
      do: L('Cancel π and simplify 180° ÷ 6 = 30°', 'Cancela π y simplifica 180° ÷ 6 = 30°'),
      focus: '5π/6 × 180°/π',
      parts: ['θ', '5π/6 × 180°/π', 'r = 180° − θ'],
      math: 'θ = 5 × 30°, r = 180° − θ',
      why: L('π cancels top and bottom, and 180° ÷ 6 = 30°.', 'π se cancela arriba y abajo, y 180° ÷ 6 = 30°.'),
      alts: [
        alt('Leave θ in radians', 'Deja θ en radianes', 'Evaluate 5π/6 × 180°/π first to convert θ into degrees.', 'Evalúa 5π/6 × 180°/π primero para convertir θ a grados.'),
        alt('Compute r = 180° − θ first', 'Calcula r = 180° − θ primero', 'Convert θ to degrees before subtracting it from 180°.', 'Convierte θ a grados antes de restarlo de 180°.'),
      ],
    },
    {
      op: 'evaluate',
      do: L('Multiply 5 × 30° = 150°', 'Multiplica 5 × 30° = 150°'),
      focus: '5 × 30°',
      parts: ['θ', '5 × 30°', 'r = 180° − θ'],
      math: 'θ = 150°, r = 180° − θ',
      why: L('5 × 30 = 150, so 5π/6 radians equals 150°.', '5 × 30 = 150, así que 5π/6 radianes equivale a 150°.'),
      scene: {
        kind: 'numberline',
        min: 0,
        max: 180,
        step: 30,
        points: [
          { v: 150, label: '150°', tone: 'accent' },
          { v: 180, label: '180°', tone: 'muted' },
        ],
      },
      alts: [
        alt('Stop without multiplying', 'Detente sin multiplicar', 'Multiply 5 × 30° to find θ = 150°.', 'Multiplica 5 × 30° para hallar θ = 150°.'),
        alt('Subtract before multiplying', 'Resta antes de multiplicar', 'Finish 5 × 30° = 150° first so you can plug 150° into r.', 'Termina 5 × 30° = 150° primero para sustituir 150° en r.'),
      ],
    },
    {
      op: 'substitute',
      do: L('Substitute θ = 150° into r = 180° − θ', 'Sustituye θ = 150° en r = 180° − θ'),
      focus: '− θ',
      parts: ['θ = 150°', '180°', '− θ'],
      math: 'θ = 150°, r = 180° − 150°',
      why: L('In Quadrant II, the reference angle measures the gap from 150° to 180°.', 'En el cuadrante II, el ángulo de referencia mide la distancia de 150° a 180°.'),
      alts: [
        alt('Change θ = 150° again', 'Cambia θ = 150° otra vez', 'θ = 150° is complete; substitute 150° into − θ next.', 'θ = 150° está lista; sustituye 150° en − θ ahora.'),
        alt('Replace 180° with 90°', 'Reemplaza 180° por 90°', 'Keep 180° as the x-axis anchor; measuring to 90° uses the wrong axis.', 'Mantén 180° como ancla del eje x; medir hasta 90° usa el eje incorrecto.'),
      ],
    },
    {
      op: 'evaluate',
      do: L('Subtract 180° − 150° = 30°', 'Resta 180° − 150° = 30°'),
      focus: '180° − 150°',
      parts: ['θ = 150°', 'r', '180° − 150°'],
      math: 'θ = 150°, r = 30°',
      why: L('180 − 150 = 30, so the reference angle is 30°.', '180 − 150 = 30, así que el ángulo de referencia es 30°.'),
      scene: {
        kind: 'numberline',
        min: 0,
        max: 180,
        step: 30,
        points: [
          { v: 150, label: '150°', tone: 'accent' },
          { v: 180, label: '180°', tone: 'good' },
        ],
        hops: [{ from: 150, to: 180, label: 'r = 30°' }],
      },
      alts: [
        alt('Report 150° as the reference angle', 'Da 150° como ángulo de referencia', 'Reference angles are always acute (below 90°); compute 180° − 150°.', 'Los ángulos de referencia siempre son agudos (menores que 90°); calcula 180° − 150°.'),
        alt('Guess r = 60°', 'Estima r = 60°', 'Compute 180° − 150° = 30° directly to the x-axis.', 'Calcula 180° − 150° = 30° directo al eje x.'),
      ],
    },
  ],
  check: {
    math: '150 + 30 = 180',
    why: L('5π/6 is 150°, and 150 + 30 = 180 confirms the Quadrant II reference angle is 30°.', '5π/6 es 150°, y 150 + 30 = 180 confirma que el ángulo de referencia en el cuadrante II es 30°.'),
  },
  answer: L('150°, reference angle 30°', '150°, ángulo de referencia 30°'),
}

const EX204: Example[] = [
  {
    title: L('If sin(θ) = 5/13 for acute θ, find cos(θ) and tan(θ)', 'Si sin(θ) = 5/13 para θ agudo, halla cos(θ) y tan(θ)'),
    start: 'sin²(θ) + cos²(θ) = 1',
    scene: {
      kind: 'bar',
      bars: [{ parts: [{ label: 'sin²(θ)', size: 25, tone: 'accent' }, { label: 'cos²(θ)', size: 144, tone: 'muted', unknown: true }] }],
      total: { size: 169, label: '1 = 169/169' },
    },
    steps: [
      {
        op: 'substitute',
        do: L('Substitute sin(θ) = 5/13 and square', 'Sustituye sin(θ) = 5/13 y eleva al cuadrado'),
        focus: 'sin²(θ)',
        math: '25/169 + cos²(θ) = 1',
        why: L('(5/13)² = 25/169, squaring both numerator and denominator.', '(5/13)² = 25/169, elevando numerador y denominador al cuadrado.'),
        alts: [
          alt('Plug in 5/13 without squaring', 'Pon 5/13 sin elevar al cuadrado', 'The identity uses sin²(θ), so square 5/13 to 25/169 before subtracting.', 'La identidad usa sin²(θ), así que eleva 5/13 a 25/169 antes de restar.'),
          alt('Square only the top: 25/13', 'Eleva solo arriba: 25/13', 'Squaring a fraction squares both parts: 5² = 25 and 13² = 169.', 'Al elevar una fracción se elevan ambas partes: 5² = 25 y 13² = 169.'),
        ],
      },
      {
        op: 'both',
        do: L('Subtract 25/169 from both sides', 'Resta 25/169 en ambos lados'),
        sym: '−25/169',
        focus: '25/169',
        math: 'cos²(θ) = 144/169',
        why: L('Write 1 as 169/169; then 169 − 25 = 144, giving 144/169.', 'Escribe 1 como 169/169; luego 169 − 25 = 144, dando 144/169.'),
        scene: {
          kind: 'bar',
          bars: [{ parts: [{ label: '25/169', size: 25, tone: 'accent' }, { label: '144/169', size: 144, tone: 'good' }] }],
          total: { size: 169, label: '169/169 = 1' },
        },
        alts: [
          alt('Add 25/169: cos²(θ) = 194/169', 'Suma 25/169: cos²(θ) = 194/169', 'Undo + 25/169 by subtracting; cos²(θ) can never exceed 1.', 'Deshaz + 25/169 restando; cos²(θ) nunca puede superar 1.'),
          alt('Subtract 169 − 5 = 164', 'Resta 169 − 5 = 164', 'Subtract the squared numerator 25, not 5: 169 − 25 = 144.', 'Resta el numerador al cuadrado 25, no 5: 169 − 25 = 144.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Take the positive square root', 'Saca la raíz cuadrada positiva'),
        focus: '144/169',
        math: 'cos(θ) = 12/13',
        why: L('√144 = 12 and √169 = 13, and acute cosine is positive.', '√144 = 12 y √169 = 13, y el coseno agudo es positivo.'),
        alts: [
          alt('Stop at cos(θ) = 144/169', 'Detente en cos(θ) = 144/169', '144/169 is cos²(θ); take the square root to get 12/13.', '144/169 es cos²(θ); saca la raíz cuadrada para obtener 12/13.'),
          alt('Write cos(θ) = 8/13', 'Escribe cos(θ) = 8/13', '1 − 5/13 = 8/13 skips squaring; √(144/169) = 12/13.', '1 − 5/13 = 8/13 omite los cuadrados; √(144/169) = 12/13.'),
        ],
      },
      {
        op: 'substitute',
        do: L('Compute tan(θ) = sin(θ)/cos(θ)', 'Calcula tan(θ) = sin(θ)/cos(θ)'),
        focus: '12/13',
        math: 'tan(θ) = (5/13)/(12/13) = 5/12',
        why: L('Both fractions share denominator 13, which cancels cleanly to 5/12.', 'Ambas fracciones comparten denominador 13, que se cancela y deja 5/12.'),
        alts: [
          alt('Flip to cos(θ)/sin(θ) = 12/5', 'Invierte a cos(θ)/sin(θ) = 12/5', 'Tangent is always sine divided by cosine, so 5 goes on top.', 'La tangente es siempre seno dividido entre coseno, así que 5 va arriba.'),
          alt('Multiply (5/13)(12/13) = 60/169', 'Multiplica (5/13)(12/13) = 60/169', 'Tangent divides sine by cosine rather than multiplying them.', 'La tangente divide seno entre coseno en lugar de multiplicarlos.'),
        ],
      },
    ],
    check: {
      math: '(5/13)² + (12/13)² = 1',
      why: L('25/169 + 144/169 = 169/169 = 1, and (5/13)/(12/13) = 5/12.', '25/169 + 144/169 = 169/169 = 1, y (5/13)/(12/13) = 5/12.'),
    },
    answer: L('cos(θ) = 12/13, tan(θ) = 5/12', 'cos(θ) = 12/13, tan(θ) = 5/12'),
  },
  {
    title: L('Evaluate 4·sin(π/6) + 2·tan(π/4) − 2·cos(π/3)', 'Evalúa 4·sin(π/6) + 2·tan(π/4) − 2·cos(π/3)'),
    start: '4·sin(π/6) + 2·tan(π/4) − 2·cos(π/3)',
    scene: SPECIAL_TABLE(),
    steps: [
      {
        op: 'rewrite',
        do: L('Convert each radian angle to degrees', 'Convierte cada ángulo en radianes a grados'),
        focus: 'π/6',
        math: '4·sin(30°) + 2·tan(45°) − 2·cos(60°)',
        why: L('π/6 = 30°, π/4 = 45°, and π/3 = 60° from the core benchmarks.', 'π/6 = 30°, π/4 = 45° y π/3 = 60° según los valores de referencia.'),
        alts: [
          alt('Swap π/6 and π/3 as 60° and 30°', 'Intercambia π/6 y π/3 como 60° y 30°', 'Larger denominator means smaller slice: 180°/6 = 30° and 180°/3 = 60°.', 'Mayor denominador da porción menor: 180°/6 = 30° y 180°/3 = 60°.'),
          alt('Read π/4 as 90°', 'Lee π/4 como 90°', '90° is π/2; dividing 180° by 4 gives 45°.', '90° es π/2; dividir 180° entre 4 da 45°.'),
        ],
      },
      {
        op: 'substitute',
        do: L('Substitute the exact special-angle values', 'Sustituye los valores exactos de ángulos notables'),
        focus: 'sin(30°)',
        math: '4(1/2) + 2(1) − 2(1/2)',
        why: L('sin(30°) = 1/2, tan(45°) = 1, and cos(60°) = 1/2.', 'sin(30°) = 1/2, tan(45°) = 1 y cos(60°) = 1/2.'),
        scene: SPECIAL_TABLE(1),
        alts: [
          alt('Use cos(60°) = √3/2', 'Usa cos(60°) = √3/2', '√3/2 is sin(60°) and cos(30°); cos(60°) equals sin(30°) = 1/2.', '√3/2 es sin(60°) y cos(30°); cos(60°) equivale a sin(30°) = 1/2.'),
          alt('Use tan(45°) = √2/2', 'Usa tan(45°) = √2/2', 'In a 45°–45°–90° triangle both legs are equal, so tan(45°) = 1.', 'En un triángulo 45°–45°–90° ambos catetos son iguales, así que tan(45°) = 1.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Multiply each term and combine', 'Multiplica cada término y combina'),
        focus: '4(1/2) + 2(1) − 2(1/2)',
        math: '2 + 2 − 1 = 3',
        why: L('4(1/2) = 2, 2(1) = 2, and 2(1/2) = 1; then 2 + 2 − 1 = 3.', '4(1/2) = 2, 2(1) = 2 y 2(1/2) = 1; luego 2 + 2 − 1 = 3.'),
        alts: [
          alt('Add the final term: 2 + 2 + 1 = 5', 'Suma el último término: 2 + 2 + 1 = 5', 'Keep the minus sign in front of 2·cos(π/3): 2 + 2 − 1 = 3.', 'Conserva el signo menos delante de 2·cos(π/3): 2 + 2 − 1 = 3.'),
          alt('Drop the multipliers: 1/2 + 1 − 1/2 = 1', 'Omite los coeficientes: 1/2 + 1 − 1/2 = 1', 'Multiply each trig value by its coefficient before adding and subtracting.', 'Multiplica cada valor trigonométrico por su coeficiente antes de sumar y restar.'),
        ],
      },
    ],
    check: {
      math: '2 + 2 − 1 = 3',
      why: L('Each exact value checks out cleanly: 2 + 2 − 1 = 3.', 'Cada valor exacto se verifica limpio: 2 + 2 − 1 = 3.'),
    },
    answer: L('3', '3'),
  },
  {
    title: L('Joined right triangles: AB = 10, sin(A) = 3/5, and CD = 8. Find BC', 'Triángulos rectángulos unidos: AB = 10, sin(A) = 3/5 y CD = 8. Halla BC'),
    start: '3/5 = h/10',
    scene: JOINED_TRIS(0),
    steps: [
      {
        op: 'both',
        do: L('Multiply both sides by 10 to find shared altitude h', 'Multiplica ambos lados por 10 para hallar la altura común h'),
        sym: '×10',
        focus: 'h/10',
        math: 'h = 6',
        why: L('In left triangle ABD, sin(A) = h/10 = 3/5, so h = 30/5 = 6.', 'En el triángulo izquierdo ABD, sin(A) = h/10 = 3/5, así que h = 30/5 = 6.'),
        scene: JOINED_TRIS(1),
        alts: [
          alt('Use cos(A) = 4/5 to get h = 8', 'Usa cos(A) = 4/5 para obtener h = 8', 'Altitude h sits opposite angle A, so use sin(A) = 3/5, giving h = 6.', 'La altura h está opuesta al ángulo A, así que usa sin(A) = 3/5, dando h = 6.'),
          alt('Divide 3/5 by 10 to get 3/50', 'Divide 3/5 entre 10 para obtener 3/50', 'h is divided by 10, so undo division by multiplying both sides by 10.', 'h está dividida entre 10, así que deshaz la división multiplicando por 10.'),
        ],
      },
      {
        op: 'substitute',
        do: L('Pass h = 6 into right triangle BCD with CD = 8', 'Pasa h = 6 al triángulo derecho BCD con CD = 8'),
        focus: 'h = 6',
        math: 'c² = 6² + 8²',
        why: L('Triangle BCD has right angle at D, legs 6 and 8, and hypotenuse c = BC.', 'El triángulo BCD tiene ángulo recto en D, catetos 6 y 8, e hipotenusa c = BC.'),
        alts: [
          alt('Use AB = 10 as a leg of BCD', 'Usa AB = 10 como cateto de BCD', '10 is the outer hypotenuse on the left; only altitude h = 6 is shared.', '10 es la hipotenusa exterior izquierda; solo la altura h = 6 se comparte.'),
          alt('Subtract squares: c² = 8² − 6²', 'Resta cuadrados: c² = 8² − 6²', 'BC lies across from the 90° corner D, so add both squared legs.', 'BC está frente al ángulo de 90° en D, así que suma los catetos al cuadrado.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Square both legs and add', 'Eleva ambos catetos al cuadrado y suma'),
        focus: '6² + 8²',
        math: 'c² = 100',
        why: L('6² = 36 and 8² = 64, and 36 + 64 = 100.', '6² = 36 y 8² = 64, y 36 + 64 = 100.'),
        alts: [
          alt('Add legs without squaring: c = 14', 'Suma catetos sin elevar: c = 14', 'Pythagoras adds squares of legs, not raw lengths: 36 + 64 = 100.', 'Pitágoras suma los cuadrados de los catetos, no las longitudes: 36 + 64 = 100.'),
          alt('Square the sum: (6 + 8)² = 196', 'Eleva la suma: (6 + 8)² = 196', 'Square 6 and 8 separately before adding.', 'Eleva 6 y 8 por separado antes de sumar.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Take the positive square root', 'Saca la raíz cuadrada positiva'),
        focus: 'c² = 100',
        math: 'c = 10',
        why: L('√100 = 10, so BC = 10.', '√100 = 10, así que BC = 10.'),
        scene: JOINED_TRIS(2),
        alts: [
          alt('Take half of 100: c = 50', 'Toma la mitad de 100: c = 50', 'Undo squaring with √100 = 10, not division by 2.', 'Deshaz el cuadrado con √100 = 10, no dividiendo entre 2.'),
          alt('Stop at c = 100', 'Detente en c = 100', '100 equals c², not c; take √100 = 10.', '100 equivale a c², no a c; saca √100 = 10.'),
        ],
      },
    ],
    check: {
      math: '6² + 8² = 10²',
      why: L('6/10 = 3/5 checks left triangle ABD, and 36 + 64 = 100 = 10² checks right triangle BCD.', '6/10 = 3/5 comprueba el triángulo izquierdo ABD, y 36 + 64 = 100 = 10² comprueba BCD.'),
    },
    answer: L('BC = 10', 'BC = 10'),
  },
]

const GAME204: Example = {
  title: L('Given sin(θ) = 3/5 for acute θ, find cos(θ) via sin²(θ) + cos²(θ) = 1', 'Si sin(θ) = 3/5 para θ agudo, halla cos(θ) usando sin²(θ) + cos²(θ) = 1'),
  start: '(3/5)² + cos²(θ) = 1',
  scene: {
    kind: 'bar',
    bars: [{ parts: [{ label: '(3/5)²', size: 9, tone: 'accent' }, { label: 'cos²(θ)', size: 16, tone: 'muted', unknown: true }] }],
    total: { size: 25, label: '1 = 25/25' },
  },
  steps: [
    {
      op: 'evaluate',
      do: L('Square 3/5 to get 9/25', 'Eleva 3/5 al cuadrado para obtener 9/25'),
      focus: '(3/5)²',
      parts: ['(3/5)²', 'cos²(θ)', '1'],
      math: '9/25 + cos²(θ) = 1',
      why: L('3² = 9 and 5² = 25, so (3/5)² = 9/25.', '3² = 9 y 5² = 25, así que (3/5)² = 9/25.'),
      alts: [
        alt('Take √ of cos²(θ) right now', 'Saca √ de cos²(θ) ahora', 'Evaluate (3/5)² and isolate cos²(θ) before taking any square root.', 'Calcula (3/5)² y aísla cos²(θ) antes de sacar ninguna raíz.'),
        alt('Subtract 3/5 from 1 directly', 'Resta 3/5 de 1 directamente', 'Square 3/5 to 9/25 first before subtracting from 1.', 'Eleva 3/5 a 9/25 primero antes de restarlo de 1.'),
      ],
    },
    {
      op: 'both',
      do: L('Subtract 9/25 from both sides', 'Resta 9/25 en ambos lados'),
      sym: '−9/25',
      focus: '9/25',
      parts: ['9/25', 'cos²(θ)', '1'],
      math: 'cos²(θ) = 16/25',
      why: L('Rewrite 1 = 25/25; then 25/25 − 9/25 = 16/25.', 'Reescribe 1 = 25/25; luego 25/25 − 9/25 = 16/25.'),
      scene: {
        kind: 'bar',
        bars: [{ parts: [{ label: '9/25', size: 9, tone: 'accent' }, { label: '16/25', size: 16, tone: 'good' }] }],
        total: { size: 25, label: '25/25 = 1' },
      },
      alts: [
        alt('Take √ before isolating cos²(θ)', 'Saca √ antes de aislar cos²(θ)', 'Square roots do not split over addition; clear 9/25 first.', 'La raíz no se reparte sobre una suma; quita 9/25 primero.'),
        alt('Subtract 1 from both sides', 'Resta 1 en ambos lados', 'Subtracting 1 leaves cos²(θ) mixed with a constant; subtract 9/25 instead.', 'Restar 1 deja cos²(θ) junto a una constante; resta 9/25 en su lugar.'),
      ],
    },
    {
      op: 'evaluate',
      do: L('Take the positive square root of 16/25', 'Saca la raíz cuadrada positiva de 16/25'),
      focus: '16/25',
      parts: ['cos²(θ)', '=', '16/25'],
      math: 'cos(θ) = 4/5',
      why: L('√16 = 4 and √25 = 5, so cos(θ) = 4/5.', '√16 = 4 y √25 = 5, así que cos(θ) = 4/5.'),
      alts: [
        alt('Drop the square without taking √16/25', 'Quita el cuadrado sin sacar √16/25', 'To undo cos²(θ), take √(16/25) = 4/5 on the right side too.', 'Para deshacer cos²(θ), saca √(16/25) = 4/5 también a la derecha.'),
        alt('Divide 16/25 by 2', 'Divide 16/25 entre 2', 'Dividing by 2 undoes doubling, not squaring; take √(16/25) = 4/5.', 'Dividir entre 2 deshace el doble, no el cuadrado; calcula √(16/25) = 4/5.'),
      ],
    },
  ],
  check: {
    math: '(3/5)² + (4/5)² = 1',
    why: L('9/25 + 16/25 = 25/25 = 1, confirming cos(θ) = 4/5.', '9/25 + 16/25 = 25/25 = 1, lo que confirma cos(θ) = 4/5.'),
  },
  answer: L('cos(θ) = 4/5', 'cos(θ) = 4/5'),
}

/* ---------- Lessons (20.1–20.4) ---------- */
const L201: Lesson = {
  id: '20.1',
  unitId: 'u20',
  title: L('Right-Triangle Ratios: sin, cos & tan', 'Razones en triángulos rectángulos: sin, cos y tan'),
  objective: L(
    'Compute sine, cosine, and tangent ratios from a right triangle and use them to solve for unknown side lengths.',
    'Calcula las razones seno, coseno y tangente en un triángulo rectángulo y úsalas para hallar lados desconocidos.',
  ),
  minutes: 13,
  skill: 'soh-cah-toa',
  teach: [
    L(
      'In any right triangle, the 3 sides receive fixed roles once you pick an acute target angle θ. The hypotenuse H is always the longest side, directly across from the 90° corner. The opposite leg O sits straight across the triangle from θ, while the adjacent leg A touches θ alongside H. In a 3–4–5 right triangle with horizontal base 4, vertical leg 3, and θ at the origin corner, we read O = 3, A = 4, and H = 5.',
      'En cualquier triángulo rectángulo, los 3 lados toman papeles fijos al elegir un ángulo agudo θ. La hipotenusa H es siempre el lado más largo, justo frente al ángulo de 90°. El cateto opuesto O queda del lado contrario a θ, mientras el cateto adyacente A toca a θ junto con H. En un triángulo rectángulo 3–4–5 con base horizontal 4, altura 3 y θ en el origen, leemos O = 3, A = 4 y H = 5.',
    ),
    L(
      'The mnemonic SOH-CAH-TOA encodes all 3 trigonometric ratios cleanly: sin(θ) = O/H, cos(θ) = A/H, and tan(θ) = O/A. For our 3–4–5 triangle, those ratios are sin(θ) = 3/5, cos(θ) = 4/5, and tan(θ) = 3/4. Because H is always strictly longer than either leg, both sin(θ) and cos(θ) stay between 0 and 1 for every acute angle, whereas tan(θ) compares the 2 legs and can be below, equal to, or above 1.',
      'La regla SOH-CAH-TOA resume las 3 razones trigonométricas: sin(θ) = O/H, cos(θ) = A/H y tan(θ) = O/A. En nuestro triángulo 3–4–5, esas razones son sin(θ) = 3/5, cos(θ) = 4/5 y tan(θ) = 3/4. Como H es siempre mayor que cada cateto, tanto sin(θ) como cos(θ) quedan entre 0 y 1 para todo ángulo agudo, mientras tan(θ) compara los 2 catetos y puede ser menor, igual o mayor que 1.',
    ),
    L(
      'On the Digital SAT, 1 side is often missing. Apply the Pythagorean theorem a² + b² = c² first before forming a ratio—spotting triples such as 3–4–5, 5–12–13, and 8–15–17 saves valuable time. When a problem gives a ratio and 1 length, write a proportion like cos(θ) = x/25 and solve for x. Always double-check which acute corner is named, because switching corners swaps O and A immediately.',
      'En el SAT digital suele faltar 1 lado. Aplica primero el teorema de Pitágoras a² + b² = c² antes de armar la razón: reconocer ternas como 3–4–5, 5–12–13 y 8–15–17 ahorra tiempo valioso. Cuando te dan una razón y 1 longitud, plantea una proporción como cos(θ) = x/25 y despeja x. Verifica siempre qué ángulo agudo piden, pues cambiar de vértice intercambia O y A al instante.',
    ),
  ],
  visuals: [
    {
      after: 0,
      graphic: {
        kind: 'scene',
        title: L('Labeling O, A, and H on a 3–4–5 triangle', 'Etiquetando O, A y H en un triángulo 3–4–5'),
        frames: [
          { scene: TRI_345_LEGS, caption: L('Start at θ: A = 4 touches θ and O = 3 sits straight across.', 'Empieza en θ: A = 4 toca a θ y O = 3 está enfrente.') },
          { scene: TRI_345_FULL, caption: L('Connect hypotenuse H = 5 across from 90°: sin(θ) = 3/5, cos(θ) = 4/5, tan(θ) = 3/4.', 'Une la hipotenusa H = 5 frente a 90°: sin(θ) = 3/5, cos(θ) = 4/5, tan(θ) = 3/4.') },
        ],
      },
    },
    {
      after: 1,
      graphic: {
        kind: 'compare',
        title: L('SOH-CAH-TOA on the same 3–4–5 triangle', 'SOH-CAH-TOA en el mismo triángulo 3–4–5'),
        cols: [
          {
            heading: L('SOH · sin(θ)', 'SOH · sin(θ)'),
            tone: 'accent',
            steps: [
              { parts: ['sin(θ)', 'O/H'], note: L('Opposite / Hypotenuse', 'Opuesto / Hipotenusa') },
              { parts: ['sin(θ)', '3/5'], badge: { tone: 'good', text: L('Always < 1', 'Siempre < 1') } },
            ],
          },
          {
            heading: L('CAH · cos(θ)', 'CAH · cos(θ)'),
            tone: 'accent2',
            steps: [
              { parts: ['cos(θ)', 'A/H'], note: L('Adjacent / Hypotenuse', 'Adyacente / Hipotenusa') },
              { parts: ['cos(θ)', '4/5'], badge: { tone: 'good', text: L('Always < 1', 'Siempre < 1') } },
            ],
          },
          {
            heading: L('TOA · tan(θ)', 'TOA · tan(θ)'),
            tone: 'good',
            steps: [
              { parts: ['tan(θ)', 'O/A'], note: L('Opposite / Adjacent', 'Opuesto / Adyacente') },
              { parts: ['tan(θ)', '3/4'], badge: { tone: 'info', text: L('Any positive ratio', 'Cualquier razón positiva') } },
            ],
          },
        ],
      },
    },
  ],
  keyPoints: [
    { label: L('Anchor to θ', 'Ancla en θ'), text: L('H is across from 90°, O faces θ, and A touches θ alongside H.', 'H está frente a 90°, O mira hacia θ y A toca a θ junto con H.') },
    { label: L('SOH-CAH-TOA', 'SOH-CAH-TOA'), text: L('sin(θ) = O/H, cos(θ) = A/H, and tan(θ) = O/A.', 'sin(θ) = O/H, cos(θ) = A/H y tan(θ) = O/A.') },
    { label: L('Pythagoras first', 'Pitágoras primero'), text: L('When only 2 sides are given, solve a² + b² = c² before computing the ratio.', 'Cuando solo dan 2 lados, resuelve a² + b² = c² antes de calcular la razón.') },
    { label: L('Sanity bounds', 'Límites de control'), text: L('For acute θ, 0 < sin(θ) < 1 and 0 < cos(θ) < 1, while tan(θ) can exceed 1.', 'Para θ agudo, 0 < sin(θ) < 1 y 0 < cos(θ) < 1, mientras tan(θ) puede superar 1.') },
  ],
  watchOut: L(
    'Swapping Opposite and Adjacent when θ sits at the top vertex! In a 3–4–5 triangle, the angle facing 3 has sin(θ) = 3/5, not 4/5—4/5 is cos(θ). Always point straight across from the named angle to label O first.',
    '¡Confundir Opuesto y Adyacente cuando θ está en el vértice superior! En un triángulo 3–4–5, el ángulo frente a 3 tiene sin(θ) = 3/5, no 4/5: 4/5 es cos(θ). Señala siempre hacia enfrente del ángulo pedido para ubicar O primero.',
  ),
  callout: L(
    'Find the 90° corner for H, shoot across from θ for O, and SOH-CAH-TOA writes itself.',
    'Ubica el ángulo de 90° para H, cruza desde θ para O, y SOH-CAH-TOA sale solo.',
  ),
  figure: {
    scene: TRI_345_FULL,
    caption: L('Relative to angle θ at (0, 0), the opposite leg is 3, the adjacent leg is 4, and the hypotenuse is 5.', 'Respecto al ángulo θ en (0, 0), el opuesto mide 3, el adyacente mide 4 y la hipotenusa mide 5.'),
  },
  examples: EX201,
  interactive: {
    kind: 'steps',
    goal: L('Find hypotenuse c, then sin(θ) and tan(θ) for a right triangle with O = 5 and A = 12.', 'Halla la hipotenusa c, luego sin(θ) y tan(θ) en un triángulo rectángulo con O = 5 y A = 12.'),
    hint: L('Evaluate 5² + 12² first so you can take the square root and unlock hypotenuse c.', 'Calcula 5² + 12² primero para sacar la raíz cuadrada y obtener la hipotenusa c.'),
    params: { example: GAME201 },
  },
  quiz: quiz('20.1', 'soh-cah-toa', [
    {
      q: ['In a right triangle, angle θ has opposite leg 3, adjacent leg 4, and hypotenuse 5. What is sin(θ)?', 'En un triángulo rectángulo, el ángulo θ tiene cateto opuesto 3, adyacente 4 e hipotenusa 5. ¿Cuánto vale sin(θ)?'],
      choices: ['4/5', '3/5', '3/4', '5/3'],
      answer: 1,
      why: ['SOH gives sin(θ) = O/H = 3/5.', 'SOH da sin(θ) = O/H = 3/5.'],
    },
    {
      q: ['In a right triangle, the leg opposite θ is 8 and the leg adjacent to θ is 15. What is cos(θ)?', 'En un triángulo rectángulo, el cateto opuesto a θ mide 8 y el adyacente mide 15. ¿Cuánto vale cos(θ)?'],
      choices: ['8/17', '8/15', '15/17', '17/15'],
      answer: 2,
      why: ['First find H: 8² + 15² = 64 + 225 = 289, so H = 17. Then cos(θ) = A/H = 15/17.', 'Primero halla H: 8² + 15² = 64 + 225 = 289, así que H = 17. Luego cos(θ) = A/H = 15/17.'],
    },
    {
      q: ['Which value is impossible for an acute angle θ in a right triangle?', '¿Cuál valor es imposible para un ángulo agudo θ en un triángulo rectángulo?'],
      choices: ['sin(θ) = 5/4', 'tan(θ) = 5/4', 'cos(θ) = 4/5', 'tan(θ) = 4/5'],
      answer: 0,
      why: ['The hypotenuse is longer than every leg, so sin(θ) = O/H must be less than 1; 5/4 > 1 is impossible.', 'La hipotenusa supera a cada cateto, así que sin(θ) = O/H debe ser menor que 1; 5/4 > 1 es imposible.'],
    },
    {
      q: ['In a right triangle, tan(θ) = 5/12 and the side adjacent to θ has length 36. What is the length of the side opposite θ?', 'En un triángulo rectángulo, tan(θ) = 5/12 y el cateto adyacente a θ mide 36. ¿Cuánto mide el cateto opuesto a θ?'],
      choices: ['12', '24', '39', '15'],
      answer: 3,
      why: ['Set O/36 = 5/12 and multiply by 36: O = 36 × 5/12 = 15.', 'Plantea O/36 = 5/12 y multiplica por 36: O = 36 × 5/12 = 15.'],
    },
    {
      q: ['A ramp rises vertically 7 feet across a horizontal base of 24 feet, forming acute angle θ with the ground. What is sin(θ)?', 'Una rampa sube 7 pies verticalmente sobre una base horizontal de 24 pies, formando un ángulo agudo θ con el suelo. ¿Cuánto vale sin(θ)?'],
      choices: ['24/25', '7/25', '7/24', '25/7'],
      answer: 1,
      why: ['Ramp length H satisfies 7² + 24² = 49 + 576 = 625, so H = 25, giving sin(θ) = 7/25.', 'El largo H cumple 7² + 24² = 49 + 576 = 625, así que H = 25 y sin(θ) = 7/25.'],
    },
  ]),
}

const L202: Lesson = {
  id: '20.2',
  unitId: 'u20',
  title: L('Complementary Angles & Similar-Triangle Trig', 'Ángulos complementarios y trigonometría en triángulos semejantes'),
  objective: L(
    'Apply the complementary angle identity sin(A) = cos(B) and triangle similarity to solve SAT trigonometry equations rapidly.',
    'Aplica la identidad de ángulos complementarios sin(A) = cos(B) y la semejanza de triángulos para resolver ecuaciones trigonométricas estilo SAT.',
  ),
  minutes: 13,
  skill: 'complementary-trig',
  teach: [
    L(
      'Every right triangle uses 90° at its right corner, leaving 180° − 90° = 90° for the 2 acute angles A and B—meaning A and B are always complementary. Now view the legs from both corners: the leg opposite A is the exact same segment adjacent to B. Dividing that shared leg by the same hypotenuse H proves the top-yield Digital SAT trig identity: whenever A + B = 90°, sin(A) = cos(B) and cos(A) = sin(B).',
      'Todo triángulo rectángulo usa 90° en su ángulo recto, dejando 180° − 90° = 90° para los 2 ángulos agudos A y B: siempre son complementarios. Mira los catetos desde ambos vértices: el lado opuesto a A es el mismo segmento adyacente a B. Dividir ese lado común entre la hipotenusa H demuestra la identidad más rentable del SAT digital: si A + B = 90°, entonces sin(A) = cos(B) y cos(A) = sin(B).',
    ),
    L(
      'Written with 1 variable, any acute angle x° pairs with complement 90° − x°, so sin(x°) = cos(90° − x°). Whenever an SAT question equates a sine and a cosine, such as sin(2x + 10°) = cos(x + 20°), skip inverse trig completely: set the 2 angle expressions to sum to 90. Here (2x + 10) + (x + 20) = 90 simplifies to 3x + 30 = 90, yielding 3x = 60 and x = 20 in seconds.',
      'Con 1 sola variable, cada ángulo agudo x° se empareja con su complemento 90° − x°, dando sin(x°) = cos(90° − x°). Cuando el SAT iguala un seno y un coseno, como sin(2x + 10°) = cos(x + 20°), olvida las funciones inversas: iguala la suma de los 2 ángulos a 90. Aquí (2x + 10) + (x + 20) = 90 se reduce a 3x + 30 = 90, dando 3x = 60 y x = 20 en segundos.',
    ),
    L(
      'Another favorite SAT move scales a right triangle by a factor k—say tripling every side of triangle ABC to build similar triangle DEF. Because scaling multiplies both numerator and denominator of O/H, A/H, or O/A by the exact same k, that factor cancels completely: (k·O)/(k·H) = O/H. Similar right triangles therefore share identical trig ratios, and in any right triangle with C = 90°, sin(A) − cos(B) = 0 immediately.',
      'Otra jugada clásica del SAT escala un triángulo rectángulo por un factor k, como triplicar cada lado de ABC para formar el triángulo semejante DEF. Como escalar multiplica numerador y denominador de O/H, A/H o O/A por el mismo k, ese factor se cancela: (k·O)/(k·H) = O/H. Así, triángulos rectángulos semejantes tienen razones trigonométricas idénticas, y si C = 90°, sin(A) − cos(B) = 0 al instante.',
    ),
  ],
  visuals: [
    {
      after: 0,
      graphic: {
        kind: 'compare',
        title: L('Opposite of A is Adjacent to B (A + B = 90°)', 'El opuesto de A es el adyacente de B (A + B = 90°)'),
        cols: [
          {
            heading: L('From angle A', 'Desde el ángulo A'),
            tone: 'accent',
            steps: [
              { parts: ['O(A) = 3, A(A) = 4, H = 5'], note: L('3 faces A', '3 está frente a A') },
              { parts: ['sin(A)', '3/5'], badge: { tone: 'good', text: L('Matches cos(B)', 'Iguala a cos(B)') } },
              { parts: ['cos(A)', '4/5'], note: L('Matches sin(B)', 'Iguala a sin(B)') },
            ],
          },
          {
            heading: L('From angle B = 90° − A', 'Desde el ángulo B = 90° − A'),
            tone: 'accent2',
            steps: [
              { parts: ['O(B) = 4, A(B) = 3, H = 5'], note: L('3 touches B', '3 toca a B') },
              { parts: ['cos(B)', '3/5'], badge: { tone: 'good', text: L('Matches sin(A)', 'Iguala a sin(A)') } },
              { parts: ['sin(B)', '4/5'], note: L('Matches cos(A)', 'Iguala a cos(A)') },
            ],
          },
        ],
      },
    },
    {
      after: 1,
      graphic: {
        kind: 'ladder',
        title: L('2-step SAT move: sin(2x + 10°) = cos(x + 20°)', 'Jugada SAT en 2 pasos: sin(2x + 10°) = cos(x + 20°)'),
        steps: [
          { parts: ['sin(2x + 10°)', 'cos(x + 20°)'], note: L('Angles must add to 90°', 'Los ángulos deben sumar 90°') },
          { parts: ['(2x + 10) + (x + 20)', '90'], op: 'combine', note: L('Collect like terms', 'Agrupa términos semejantes') },
          { parts: ['3x + 30', '90'], op: '−30', note: L('Subtract 30 from both sides', 'Resta 30 en ambos lados') },
          { parts: ['3x', '60'], op: '÷3', note: L('Divide both sides by 3', 'Divide ambos lados entre 3') },
          { parts: ['x', '20'], badge: { tone: 'good', text: L('50° + 40° = 90°', '50° + 40° = 90°') } },
        ],
        check: L('Check: sin(50°) = cos(40°) because 50 + 40 = 90.', 'Comprobación: sin(50°) = cos(40°) porque 50 + 40 = 90.'),
      },
    },
  ],
  keyPoints: [
    { label: L('Complementary rule', 'Regla complementaria'), text: L('If A + B = 90° (or π/2 rad), then sin(A) = cos(B) and cos(A) = sin(B).', 'Si A + B = 90° (o π/2 rad), entonces sin(A) = cos(B) y cos(A) = sin(B).') },
    { label: L('Zero difference', 'Diferencia cero'), text: L('In any right triangle with C = 90°, sin(A) − cos(B) = 0 with zero calculation.', 'En todo triángulo rectángulo con C = 90°, sin(A) − cos(B) = 0 sin calcular nada.') },
    { label: L('Equation shortcut', 'Atajo en ecuaciones'), text: L('From sin(p) = cos(q) for acute angles, write p + q = 90 and solve the linear equation.', 'De sin(p) = cos(q) en ángulos agudos, escribe p + q = 90 y resuelve la ecuación lineal.') },
    { label: L('Scale invariance', 'Invarianza de escala'), text: L('Multiplying every side of a triangle by k never changes sin, cos, or tan.', 'Multiplicar todos los lados de un triángulo por k nunca cambia sin, cos ni tan.') },
  ],
  watchOut: L(
    'Setting the 2 angles equal instead of summing them to 90°! For sin(2x + 10°) = cos(x + 20°), setting 2x + 10 = x + 20 wrongly gives x = 10, where sin(30°) = 1/2 does not equal cos(30°) = √3/2. Sum to 90° instead to get x = 20.',
    '¡Igualar los 2 ángulos en vez de sumarlos a 90°! En sin(2x + 10°) = cos(x + 20°), escribir 2x + 10 = x + 20 da el error x = 10, donde sin(30°) = 1/2 no equivale a cos(30°) = √3/2. Suma a 90° para hallar x = 20.',
  ),
  callout: L(
    'When sine meets cosine, the angles add to 90°; when a triangle scales by k, trig ratios stay untouched.',
    'Cuando seno iguala a coseno, los ángulos suman 90°; si el triángulo se escala por k, las razones no cambian.',
  ),
  figure: {
    scene: SIMILAR_345,
    caption: L('Scaling a 3–4–5 triangle by 2 gives 6–8–10, yet sin(θ) stays 6/10 = 3/5 because angle θ is unchanged.', 'Escalar un triángulo 3–4–5 por 2 da 6–8–10, pero sin(θ) sigue siendo 6/10 = 3/5 porque θ no cambia.'),
  },
  examples: EX202,
  interactive: {
    kind: 'steps',
    goal: L('Solve sin(3x − 6°) = cos(2x + 16°) for acute angles step by step.', 'Resuelve paso a paso sin(3x − 6°) = cos(2x + 16°) para ángulos agudos.'),
    hint: L('Tap = first to link both complementary angles so their sum equals 90.', 'Toca primero = para unir ambos ángulos complementarios e igualar su suma a 90.'),
    params: { example: GAME202 },
  },
  quiz: quiz('20.2', 'complementary-trig', [
    {
      q: ['If sin(34°) = cos(k°) for acute angles, what is the value of k?', 'Si sin(34°) = cos(k°) para ángulos agudos, ¿cuál es el valor de k?'],
      choices: ['34', '146', '56', '66'],
      answer: 2,
      why: ['Complementary angles satisfy 34 + k = 90, so k = 90 − 34 = 56.', 'Los ángulos complementarios cumplen 34 + k = 90, así que k = 90 − 34 = 56.'],
    },
    {
      q: ['In right triangle ABC, angle C = 90° and sin(A) = 5/13. What is cos(B)?', 'En el triángulo rectángulo ABC, el ángulo C = 90° y sin(A) = 5/13. ¿Cuánto vale cos(B)?'],
      choices: ['5/13', '12/13', '5/12', '8/13'],
      answer: 0,
      why: ['Because A + B = 90°, cos(B) = sin(A) = 5/13.', 'Como A + B = 90°, cos(B) = sin(A) = 5/13.'],
    },
    {
      q: ['For acute angles, sin(2x + 15°) = cos(3x − 5°). What is the value of x?', 'Para ángulos agudos, sin(2x + 15°) = cos(3x − 5°). ¿Cuál es el valor de x?'],
      choices: ['20', '34', '14', '16'],
      answer: 3,
      why: ['Set (2x + 15) + (3x − 5) = 90, giving 5x + 10 = 90, 5x = 80, and x = 16.', 'Plantea (2x + 15) + (3x − 5) = 90, lo que da 5x + 10 = 90, 5x = 80 y x = 16.'],
    },
    {
      q: ['Right triangle UVW is similar to right triangle RST, with every side of UVW equal to 4 times the corresponding side of RST. If tan(R) = 3/4 and angle U corresponds to R, what is tan(U)?', 'El triángulo rectángulo UVW es semejante a RST, y cada lado de UVW mide 4 veces el lado correspondiente de RST. Si tan(R) = 3/4 y el ángulo U corresponde a R, ¿cuánto vale tan(U)?'],
      choices: ['3', '3/4', '4/3', '3/16'],
      answer: 1,
      why: ['Scaling every side by 4 multiplies numerator and denominator by 4, so tan(U) = tan(R) = 3/4.', 'Escalar cada lado por 4 multiplica numerador y denominador por 4, así que tan(U) = tan(R) = 3/4.'],
    },
    {
      q: ['In right triangle XYZ with Z = 90°, sin(X) = 8/17. What is the value of sin(X) − cos(Y)?', 'En el triángulo rectángulo XYZ con Z = 90°, sin(X) = 8/17. ¿Cuál es el valor de sin(X) − cos(Y)?'],
      choices: ['7/17', '16/17', '0', '1'],
      answer: 2,
      why: ['Since X + Y = 90°, cos(Y) = sin(X) = 8/17, so 8/17 − 8/17 = 0.', 'Como X + Y = 90°, cos(Y) = sin(X) = 8/17, así que 8/17 − 8/17 = 0.'],
    },
  ]),
}

const L203: Lesson = {
  id: '20.3',
  unitId: 'u20',
  title: L('Radians, Degrees & Reference Angles', 'Radianes, grados y ángulos de referencia'),
  objective: L(
    'Convert fluently between degrees and radians, recall key π-fraction benchmarks, and determine coterminal and reference angles.',
    'Convierte con soltura entre grados y radianes, recuerda fracciones clave de π y determina ángulos coterminales y de referencia.',
  ),
  minutes: 14,
  skill: 'radians-degrees',
  teach: [
    L(
      'Degrees slice a circle into 360 historical parts, whereas radians measure angle directly from the circle itself. Exactly 1 radian is the central angle that sweeps out an arc equal in length to 1 radius r. Because the full circumference is 2πr, wrapping the radius all the way around takes 2π radii—making a full turn 2π radians (360°) and a straight half-circle π radians (180°).',
      'Los grados dividen el círculo en 360 partes históricas, mientras los radianes miden el ángulo desde el propio círculo. Exactamente 1 radián es el ángulo central que abarca un arco igual a 1 radio r. Como la circunferencia completa mide 2πr, rodearla entera requiere 2π radios: una vuelta completa son 2π radianes (360°) y media vuelta son π radianes (180°).',
    ),
    L(
      'That single bridge π rad = 180° powers every conversion cleanly. To go from degrees to radians, multiply by π/180° so degrees cancel: 150° × π/180° = 5π/6. To go from radians to degrees, multiply by 180°/π so π cancels: (7π/4) × (180°/π) = 315°. Locking in 4 core SAT benchmarks—30° = π/6, 45° = π/4, 60° = π/3, and 90° = π/2—turns most conversions into fast mental multiples.',
      'Ese único puente π rad = 180° impulsa todas las conversiones. De grados a radianes, multiplica por π/180° para cancelar grados: 150° × π/180° = 5π/6. De radianes a grados, multiplica por 180°/π para cancelar π: (7π/4) × (180°/π) = 315°. Dominar 4 referencias clave del SAT —30° = π/6, 45° = π/4, 60° = π/3 y 90° = π/2— convierte casi todo en múltiplos mentales rápidos.',
    ),
    L(
      'Digital SAT problems also feature angles past 360° (2π) or across all 4 quadrants. Adding or subtracting full circles (360° or 2π) produces coterminal angles sharing the exact same terminal ray, such as 420° and 60° because 420 − 360 = 60. The reference angle is always the positive acute angle between the terminal ray and the nearest x-axis (0°, 180°, or 360°): for 150° (5π/6), the reference angle is 180° − 150° = 30°.',
      'El SAT digital también incluye ángulos mayores que 360° (2π) o en los 4 cuadrantes. Sumar o restar vueltas enteras (360° o 2π) produce ángulos coterminales con el mismo lado terminal, como 420° y 60° porque 420 − 360 = 60. El ángulo de referencia es siempre el ángulo agudo positivo entre el lado terminal y el eje x más cercano (0°, 180° o 360°): para 150° (5π/6), el ángulo de referencia es 180° − 150° = 30°.',
    ),
  ],
  visuals: [
    {
      after: 0,
      graphic: {
        kind: 'scene',
        title: L('SAT degree-to-radian benchmark table', 'Tabla clave de grados a radianes para el SAT'),
        frames: [
          { scene: RAD_TABLE(0), caption: L('30° = π/6, 45° = π/4, and 60° = π/3 divide 180° cleanly by 6, 4, and 3.', '30° = π/6, 45° = π/4 y 60° = π/3 dividen 180° exactamente entre 6, 4 y 3.') },
          { scene: RAD_TABLE(4), caption: L('Half-circle anchor: 180° = π radians.', 'Ancla de medio círculo: 180° = π radianes.') },
          { scene: RAD_TABLE(5), caption: L('Full circle: 360° = 2π radians.', 'Círculo completo: 360° = 2π radianes.') },
        ],
      },
    },
    {
      after: 1,
      graphic: {
        kind: 'ladder',
        title: L('Two-way conversions: 150° → 5π/6 and 7π/4 → 315°', 'Conversiones en ambos sentidos: 150° → 5π/6 y 7π/4 → 315°'),
        steps: [
          { parts: ['150°'], op: '× π/180°', note: L('Degrees → radians: put 180° below', 'Grados → radianes: pon 180° abajo') },
          { parts: ['150π/180'], op: '÷30', note: L('Divide top and bottom by 30', 'Divide arriba y abajo entre 30') },
          { parts: ['5π/6'], badge: { tone: 'good', text: L('150° = 5π/6 rad', '150° = 5π/6 rad') } },
          { parts: ['7π/4'], op: '× 180°/π', note: L('Radians → degrees: put π below', 'Radianes → grados: pon π abajo') },
          { parts: ['7 × 45°'], op: '180° ÷ 4 = 45°', note: L('Cancel π and simplify 180°/4', 'Cancela π y simplifica 180°/4') },
          { parts: ['315°'], badge: { tone: 'good', text: L('7π/4 rad = 315°', '7π/4 rad = 315°') } },
        ],
        check: L('Mental check: 5 × 30° = 150° and 7 × 45° = 315°.', 'Comprobación mental: 5 × 30° = 150° y 7 × 45° = 315°.'),
      },
    },
  ],
  keyPoints: [
    { label: L('Core bridge', 'Puente central'), text: L('180° = π radians and 360° = 2π radians (1 radian subtends 1 radius of arc).', '180° = π radianes y 360° = 2π radianes (1 radián abarca 1 radio de arco).') },
    { label: L('Conversion factors', 'Factores de conversión'), text: L('Multiply degrees by π/180° to get radians; multiply radians by 180°/π to get degrees.', 'Multiplica grados por π/180° para radianes; multiplica radianes por 180°/π para grados.') },
    { label: L('Benchmark quartet', 'Cuarteto de referencia'), text: L('Memorize 30° = π/6, 45° = π/4, 60° = π/3, and 90° = π/2.', 'Memoriza 30° = π/6, 45° = π/4, 60° = π/3 y 90° = π/2.') },
    { label: L('Reference angle', 'Ángulo de referencia'), text: L('Always take the acute positive distance (0° to 90°) to the nearest x-axis (180° or 360°).', 'Toma siempre la distancia aguda positiva (0° a 90°) hasta el eje x cercano (180° o 360°).') },
  ],
  watchOut: L(
    'Flipping the conversion fraction or measuring a reference angle to the y-axis! Multiplying 120° by 180°/π fails to cancel degrees instead of yielding 2π/3, and measuring 150° to 90° wrongly gives 60°. Always measure reference angles to the x-axis: 180° − 150° = 30°.',
    '¡Invertir la fracción de conversión o medir el ángulo de referencia hasta el eje y! Multiplicar 120° por 180°/π no cancela grados en vez de dar 2π/3, y medir 150° hasta 90° da erróneamente 60°. Mide siempre al eje x: 180° − 150° = 30°.',
  ),
  callout: L(
    'Anchor every conversion to π = 180°, and always measure reference angles to the x-axis.',
    'Ancla cada conversión en π = 180°, y mide siempre los ángulos de referencia hasta el eje x.',
  ),
  figure: {
    scene: RAD_TABLE(),
    caption: L('Every key SAT radian angle is a clean fraction of the half-circle π = 180°.', 'Cada ángulo clave en radianes del SAT es una fracción exacta del semicírculo π = 180°.'),
  },
  examples: EX203,
  interactive: {
    kind: 'steps',
    goal: L('Convert 5π/6 radians to degrees and determine its Quadrant II reference angle r.', 'Convierte 5π/6 radianes a grados y determina su ángulo de referencia r en el cuadrante II.'),
    hint: L('Tap 5π/6 × 180°/π first to cancel π and simplify 180° ÷ 6.', 'Toca primero 5π/6 × 180°/π para cancelar π y simplificar 180° ÷ 6.'),
    params: { example: GAME203 },
  },
  quiz: quiz('20.3', 'radians-degrees', [
    {
      q: ['How many degrees are equal to 2π/3 radians?', '¿Cuántos grados equivalen a 2π/3 radianes?'],
      choices: ['120', '60', '240', '90'],
      answer: 0,
      why: ['Multiply by 180/π: (2 × 180)/3 = 2 × 60 = 120 degrees.', 'Multiplica por 180/π: (2 × 180)/3 = 2 × 60 = 120 grados.'],
    },
    {
      q: ['What is 135° written in radians in terms of π?', '¿Cómo se escribe 135° en radianes en términos de π?'],
      choices: ['2π/3', '5π/4', '4π/3', '3π/4'],
      answer: 3,
      why: ['Multiply 135° × π/180° and divide top and bottom by 45: 135/45 = 3 and 180/45 = 4, giving 3π/4.', 'Multiplica 135° × π/180° y divide arriba y abajo entre 45: 135/45 = 3 y 180/45 = 4, dando 3π/4.'],
    },
    {
      q: ['What is the reference angle, in degrees, of an angle measuring 210°?', '¿Cuál es el ángulo de referencia, en grados, de un ángulo que mide 210°?'],
      choices: ['60', '30', '150', '210'],
      answer: 1,
      why: ['210° lies in Quadrant III, so its distance to the x-axis (180°) is 210 − 180 = 30 degrees.', '210° está en el cuadrante III, así que su distancia al eje x (180°) es 210 − 180 = 30 grados.'],
    },
    {
      q: ['How many degrees are equal to 7π/6 radians?', '¿Cuántos grados equivalen a 7π/6 radianes?'],
      choices: ['150', '330', '210', '240'],
      answer: 2,
      why: ['Since π/6 = 30°, 7π/6 equals 7 × 30 = 210 degrees.', 'Como π/6 = 30°, 7π/6 equivale a 7 × 30 = 210 grados.'],
    },
    {
      q: ['Which angle in radians is coterminal with 13π/4 and lies between 0 and 2π?', '¿Cuál ángulo en radianes es coterminal con 13π/4 y está entre 0 y 2π?'],
      choices: ['5π/4', '9π/4', '3π/4', 'π/4'],
      answer: 0,
      why: ['Subtract 1 full circle 2π = 8π/4: 13π/4 − 8π/4 = 5π/4.', 'Resta 1 vuelta completa 2π = 8π/4: 13π/4 − 8π/4 = 5π/4.'],
    },
  ]),
}

const L204: Lesson = {
  id: '20.4',
  unitId: 'u20',
  title: L('Multi-Step SAT Trig & Special-Angle Values', 'Trigonometría SAT de varios pasos y ángulos notables'),
  objective: L(
    'Combine the Pythagorean trig identity, special-angle values, and joined right triangles to solve Module 2 SAT trigonometry problems.',
    'Combina la identidad pitagórica, los valores de ángulos notables y triángulos rectángulos unidos para resolver problemas SAT del Módulo 2.',
  ),
  minutes: 15,
  skill: 'trig-sat-applications',
  teach: [
    L(
      'Divide the Pythagorean theorem O² + A² = H² by H² and you uncover the Pythagorean trig identity: sin²(θ) + cos²(θ) = 1. For any acute angle, this identity finds cos(θ) from sin(θ) without even sketching a triangle. If sin(θ) = 8/17, then cos²(θ) = 1 − 64/289 = 225/289, so taking the positive root gives cos(θ) = 15/17, and tan(θ) = sin(θ)/cos(θ) = 8/15.',
      'Divide el teorema de Pitágoras O² + A² = H² entre H² y aparece la identidad pitagórica: sin²(θ) + cos²(θ) = 1. Para cualquier ángulo agudo, esta identidad halla cos(θ) desde sin(θ) sin siquiera dibujar un triángulo. Si sin(θ) = 8/17, entonces cos²(θ) = 1 − 64/289 = 225/289; tomando la raíz positiva resulta cos(θ) = 15/17, y tan(θ) = sin(θ)/cos(θ) = 8/15.',
    ),
    L(
      'Digital SAT Module 2 frequently tests exact trig values of 30°, 45°, and 60° (π/6, π/4, π/3) from 30°–60°–90° and 45°–45°–90° triangles. Notice the effortless climbing ladder for sine: sin(30°) = 1/2, sin(45°) = √2/2, and sin(60°) = √3/2 (√1/2, √2/2, √3/2), while cosine walks down the exact same list in reverse because 30° and 60° are complementary. Meanwhile, tan(30°) = √3/3, tan(45°) = 1, and tan(60°) = √3.',
      'El Módulo 2 del SAT digital evalúa con frecuencia valores exactos de 30°, 45° y 60° (π/6, π/4, π/3) de triángulos 30°–60°–90° y 45°–45°–90°. Observa la escalera ascendente del seno: sin(30°) = 1/2, sin(45°) = √2/2 y sin(60°) = √3/2 (√1/2, √2/2, √3/2), mientras el coseno recorre la misma lista al revés porque 30° y 60° son complementarios. Además, tan(30°) = √3/3, tan(45°) = 1 y tan(60°) = √3.',
    ),
    L(
      'Hard SAT problems combine multiple tools in 1 diagram. Two blueprints dominate Module 2: an altitude splitting a larger figure into 2 joined right triangles (solve triangle 1 for the shared leg, then hand that length to triangle 2), and blending complementary angles with identities—for instance, in any right triangle with C = 90°, replacing sin(B) with cos(A) proves sin²(A) + sin²(B) = 1 and sin(A) − cos(B) = 0 instantly.',
      'Los problemas difíciles del SAT combinan varias herramientas en 1 figura. Dos esquemas dominan el Módulo 2: una altura que divide una figura en 2 triángulos rectángulos unidos (resuelve el triángulo 1 para hallar el cateto común y pásalo al triángulo 2), y mezclar ángulos complementarios con identidades: si C = 90°, cambiar sin(B) por cos(A) demuestra al instante sin²(A) + sin²(B) = 1 y sin(A) − cos(B) = 0.',
    ),
  ],
  visuals: [
    {
      after: 0,
      graphic: {
        kind: 'scene',
        title: L('Exact special-angle values: 30°, 45°, 60°', 'Valores exactos de ángulos notables: 30°, 45°, 60°'),
        frames: [
          { scene: SPECIAL_TABLE(0), caption: L('30° (π/6): sin = 1/2, cos = √3/2, tan = √3/3.', '30° (π/6): sin = 1/2, cos = √3/2, tan = √3/3.') },
          { scene: SPECIAL_TABLE(1), caption: L('45° (π/4): sin = cos = √2/2, and tan = 1.', '45° (π/4): sin = cos = √2/2, y tan = 1.') },
          { scene: SPECIAL_TABLE(2), caption: L('60° (π/3): sin and cos swap from 30°, and tan = √3.', '60° (π/3): sin y cos se intercambian desde 30°, y tan = √3.') },
        ],
      },
    },
    {
      after: 1,
      graphic: {
        kind: 'ladder',
        title: L('Given sin(θ) = 8/17, find cos(θ) via sin²(θ) + cos²(θ) = 1', 'Con sin(θ) = 8/17, halla cos(θ) con sin²(θ) + cos²(θ) = 1'),
        steps: [
          { parts: ['sin²(θ) + cos²(θ)', '1'], note: L('Pythagorean trig identity', 'Identidad trigonométrica pitagórica') },
          { parts: ['(8/17)² + cos²(θ)', '1'], op: '64/289', note: L('Square 8/17 to 64/289', 'Eleva 8/17 a 64/289') },
          { parts: ['64/289 + cos²(θ)', '289/289'], op: '−64/289', note: L('Subtract 64/289 from 289/289', 'Resta 64/289 de 289/289') },
          { parts: ['cos²(θ)', '225/289'], op: '√', note: L('Positive root for acute θ', 'Raíz positiva para θ agudo') },
          { parts: ['cos(θ)', '15/17'], badge: { tone: 'good', text: L('cos(θ) = 15/17', 'cos(θ) = 15/17') } },
        ],
        check: L('Check: 64/289 + 225/289 = 289/289 = 1.', 'Comprobación: 64/289 + 225/289 = 289/289 = 1.'),
      },
    },
  ],
  keyPoints: [
    { label: L('Pythagorean identity', 'Identidad pitagórica'), text: L('sin²(θ) + cos²(θ) = 1 and tan(θ) = sin(θ)/cos(θ) hold for every angle θ.', 'sin²(θ) + cos²(θ) = 1 y tan(θ) = sin(θ)/cos(θ) valen para todo ángulo θ.') },
    { label: L('Sine ladder', 'Escalera del seno'), text: L('For 30°, 45°, 60°, sin(θ) climbs √1/2, √2/2, √3/2 while cos(θ) goes in reverse.', 'Para 30°, 45°, 60°, sin(θ) sube √1/2, √2/2, √3/2 y cos(θ) va al revés.') },
    { label: L('Shared-leg bridge', 'Puente del cateto común'), text: L('In 2 joined right triangles, solve triangle 1 for the shared altitude before moving to triangle 2.', 'En 2 triángulos rectángulos unidos, halla la altura común en el 1 antes de pasar al 2.') },
    { label: L('Complementary squares', 'Cuadrados complementarios'), text: L('When A + B = 90°, sin(B) = cos(A) implies sin²(A) + sin²(B) = 1 automatically.', 'Cuando A + B = 90°, sin(B) = cos(A) implica sin²(A) + sin²(B) = 1 al instante.') },
  ],
  watchOut: L(
    'Forgetting to square inside sin²(θ) + cos²(θ) = 1! Given sin(θ) = 3/5, subtracting 1 − 3/5 = 2/5 fails because (3/5)² + (2/5)² = 13/25 ≠ 1. Always square first (9/25), subtract from 1 (16/25), and take the square root (4/5).',
    '¡Olvidar elevar al cuadrado en sin²(θ) + cos²(θ) = 1! Con sin(θ) = 3/5, restar 1 − 3/5 = 2/5 falla porque (3/5)² + (2/5)² = 13/25 ≠ 1. Eleva primero (9/25), resta de 1 (16/25) y saca la raíz cuadrada (4/5).',
  ),
  callout: L(
    'Square first in sin²(θ) + cos²(θ) = 1, and pass the shared leg across joined right triangles.',
    'Eleva al cuadrado en sin²(θ) + cos²(θ) = 1 y pasa el cateto común entre triángulos unidos.',
  ),
  figure: {
    scene: SPECIAL_TABLE(),
    caption: L('Special angles 30°, 45°, and 60° pair complementary values cleanly across sine and cosine.', 'Los ángulos notables 30°, 45° y 60° emparejan valores complementarios entre seno y coseno.'),
  },
  examples: EX204,
  interactive: {
    kind: 'steps',
    goal: L('Use sin²(θ) + cos²(θ) = 1 to find cos(θ) when sin(θ) = 3/5 for an acute angle θ.', 'Usa sin²(θ) + cos²(θ) = 1 para hallar cos(θ) cuando sin(θ) = 3/5 en un ángulo agudo θ.'),
    hint: L('Tap (3/5)² first to evaluate the square before subtracting from 1.', 'Toca primero (3/5)² para calcular el cuadrado antes de restarlo de 1.'),
    params: { example: GAME204 },
  },
  quiz: quiz('20.4', 'trig-sat-applications', [
    {
      q: ['For an acute angle θ, sin(θ) = 4/5. What is cos(θ)?', 'Para un ángulo agudo θ, sin(θ) = 4/5. ¿Cuánto vale cos(θ)?'],
      choices: ['1/5', '4/3', '9/25', '3/5'],
      answer: 3,
      why: ['cos²(θ) = 1 − (4/5)² = 1 − 16/25 = 9/25, so taking the positive root gives cos(θ) = 3/5.', 'cos²(θ) = 1 − (4/5)² = 1 − 16/25 = 9/25, así que la raíz positiva da cos(θ) = 3/5.'],
    },
    {
      q: ['What is the exact value of 2·sin(30°) + 4·cos(60°)?', '¿Cuál es el valor exacto de 2·sin(30°) + 4·cos(60°)?'],
      choices: ['6', '3', '2', '4'],
      answer: 1,
      why: ['sin(30°) = 1/2 and cos(60°) = 1/2, so 2(1/2) + 4(1/2) = 1 + 2 = 3.', 'sin(30°) = 1/2 y cos(60°) = 1/2, así que 2(1/2) + 4(1/2) = 1 + 2 = 3.'],
    },
    {
      q: ['For an acute angle θ, cos(θ) = 12/13. What is tan(θ)?', 'Para un ángulo agudo θ, cos(θ) = 12/13. ¿Cuánto vale tan(θ)?'],
      choices: ['5/12', '12/5', '5/13', '1/13'],
      answer: 0,
      why: ['From sin²(θ) = 1 − 144/169 = 25/169, sin(θ) = 5/13; then tan(θ) = (5/13)/(12/13) = 5/12.', 'De sin²(θ) = 1 − 144/169 = 25/169 sale sin(θ) = 5/13; luego tan(θ) = (5/13)/(12/13) = 5/12.'],
    },
    {
      q: ['In right triangle ABC with C = 90°, what is the value of sin²(A) + sin²(B)?', 'En el triángulo rectángulo ABC con C = 90°, ¿cuál es el valor de sin²(A) + sin²(B)?'],
      choices: ['0', '2', '1', '1/2'],
      answer: 2,
      why: ['Since A + B = 90°, sin(B) = cos(A), turning the expression into sin²(A) + cos²(A) = 1.', 'Como A + B = 90°, sin(B) = cos(A), convirtiendo la expresión en sin²(A) + cos²(A) = 1.'],
    },
    {
      q: ['Altitude BD splits triangle ABC into 2 right triangles at D on AC. If AB = 15, sin(A) = 4/5, and CD = 5, what is the length of BC?', 'La altura BD divide al triángulo ABC en 2 triángulos rectángulos en D sobre AC. Si AB = 15, sin(A) = 4/5 y CD = 5, ¿cuánto mide BC?'],
      choices: ['17', '13', '12', '15'],
      answer: 1,
      why: ['First find altitude BD = 15 × 4/5 = 12. In right triangle BCD, BC² = 12² + 5² = 144 + 25 = 169, so BC = 13.', 'Primero halla la altura BD = 15 × 4/5 = 12. En el triángulo rectángulo BCD, BC² = 12² + 5² = 144 + 25 = 169, así que BC = 13.'],
    },
  ]),
}

/* ---------- Unit Export ---------- */
export const U20: Unit = {
  id: 'u20',
  title: L('Right-Triangle Trigonometry & Radians', 'Trigonometría en triángulos rectángulos y radianes'),
  summary: L(
    'Sine, cosine, and tangent ratios, complementary angle identities, converting degrees and radians, and multi-step SAT trigonometry problems.',
    'Razones seno, coseno y tangente, identidades de ángulos complementarios, conversión entre grados y radianes, y problemas de trigonometría estilo SAT.',
  ),
  lessons: [L201, L202, L203, L204],
}

/* ---------- Practice Generators (P20) ---------- */
const TRIPLES: [number, number, number][] = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
  [20, 21, 29],
  [12, 35, 37],
]

const frac = (a: number, b: number) => {
  const g = gcd(a, b)
  return `${a / g}/${b / g}`
}

const hasThreeDecimals = (num: number, den: number) => {
  const v = Math.abs(num / den)
  return /\.\d{3}$/.test(String(v))
}

const RAD_PAIRS: [number, number][] = [
  [1, 2], [3, 2], [5, 2], [7, 2], [9, 2], [11, 2],
  [1, 3], [2, 3], [4, 3], [5, 3], [7, 3], [8, 3], [10, 3], [11, 3], [13, 3], [14, 3], [16, 3], [17, 3],
  [1, 4], [3, 4], [5, 4], [7, 4], [9, 4], [11, 4], [13, 4], [15, 4], [17, 4], [19, 4], [21, 4], [23, 4],
  [1, 6], [5, 6], [7, 6], [11, 6], [13, 6], [17, 6], [19, 6], [23, 6], [25, 6], [29, 6], [31, 6], [35, 6],
]

export const P20: Record<string, (rand?: Rand) => Question> = {
  'soh-cah-toa': (rand = Math.random) => {
    const [a0, b0, c0] = TRIPLES[int(rand, 0, TRIPLES.length - 1)]
    const swap = int(rand, 0, 1) === 1
    const o0 = swap ? b0 : a0
    const adj0 = swap ? a0 : b0
    const k = int(rand, 1, 5)
    const o = o0 * k
    const a = adj0 * k
    const h = c0 * k
    const ratios = ['sin', 'cos', 'tan'] as const
    let ratio = ratios[int(rand, 0, 2)]
    if (ratio === 'tan' && hasThreeDecimals(o0, adj0)) ratio = 'sin'
    const num = ratio === 'sin' ? o0 : ratio === 'cos' ? adj0 : o0
    const den = ratio === 'tan' ? adj0 : c0
    const ans = frac(num, den)
    const mode = int(rand, 0, 1)
    if (mode === 0) {
      return make(
        'soh-cah-toa',
        [
          `In a right triangle, the side opposite acute angle θ has length ${o} and the side adjacent to θ has length ${a}. Find ${ratio}(θ) as a reduced fraction.`,
          `En un triángulo rectángulo, el cateto opuesto al ángulo agudo θ mide ${o} y el adyacente a θ mide ${a}. Halla ${ratio}(θ) como fracción irreducible.`,
        ],
        ans,
        ratio === 'tan'
          ? [
              `tan(θ) = O/A = ${o}/${a} = ${ans}.`,
              `tan(θ) = O/A = ${o}/${a} = ${ans}.`,
            ]
          : [
              `By Pythagoras, H² = ${o}² + ${a}² = ${h * h}, so H = ${h}. Then ${ratio}(θ) = ${ratio === 'sin' ? o : a}/${h} = ${ans}.`,
              `Por Pitágoras, H² = ${o}² + ${a}² = ${h * h}, así que H = ${h}. Luego ${ratio}(θ) = ${ratio === 'sin' ? o : a}/${h} = ${ans}.`,
            ],
      )
    }
    return make(
      'soh-cah-toa',
      [
        `In a right triangle, the side opposite acute angle θ is ${o} and the hypotenuse is ${h}. Find ${ratio}(θ) as a reduced fraction.`,
        `En un triángulo rectángulo, el cateto opuesto al ángulo agudo θ mide ${o} y la hipotenusa mide ${h}. Halla ${ratio}(θ) como fracción irreducible.`,
      ],
      ans,
      ratio === 'sin'
        ? [
            `sin(θ) = O/H = ${o}/${h} = ${ans}.`,
            `sin(θ) = O/H = ${o}/${h} = ${ans}.`,
          ]
        : [
            `By Pythagoras, A² = ${h}² − ${o}² = ${a * a}, so A = ${a}. Then ${ratio}(θ) = ${ratio === 'cos' ? `${a}/${h}` : `${o}/${a}`} = ${ans}.`,
            `Por Pitágoras, A² = ${h}² − ${o}² = ${a * a}, así que A = ${a}. Luego ${ratio}(θ) = ${ratio === 'cos' ? `${a}/${h}` : `${o}/${a}`} = ${ans}.`,
          ],
    )
  },

  'complementary-trig': (rand = Math.random) => {
    const mode = int(rand, 0, 2)
    if (mode === 0) {
      const a = int(rand, 6, 84)
      const b = 90 - a
      return make(
        'complementary-trig',
        [
          `If sin(${a}°) = cos(b°) for acute angles, find b.`,
          `Si sin(${a}°) = cos(b°) para ángulos agudos, halla b.`,
        ],
        `${b}`,
        [
          `Complementary angles sum to 90: b = 90 − ${a} = ${b}.`,
          `Los ángulos complementarios suman 90: b = 90 − ${a} = ${b}.`,
        ],
      )
    }
    if (mode === 1) {
      const m = int(rand, 1, 4)
      const r = int(rand, 1, 4)
      const sumCoef = m + r
      const x = int(rand, 4, Math.min(20, Math.floor(76 / sumCoef)))
      const a1 = int(rand, 12, 76)
      const p = a1 - m * x
      const q = 90 - a1 - r * x
      const leftExpr = p === 0 ? `${coef(m)}x°` : `(${coef(m)}x${term(p)})°`
      const rightExpr = q === 0 ? `${coef(r)}x°` : `(${coef(r)}x${term(q)})°`
      const cSum = p + q
      return make(
        'complementary-trig',
        [
          `For acute angles, sin(${leftExpr}) = cos(${rightExpr}). Find x.`,
          `Para ángulos agudos, sin(${leftExpr}) = cos(${rightExpr}). Halla x.`,
        ],
        `${x}`,
        [
          `Set the angle sum to 90: ${sumCoef}x${term(cSum)} = 90, so ${sumCoef}x = ${90 - cSum} and x = ${x}.`,
          `Iguala la suma de ángulos a 90: ${sumCoef}x${term(cSum)} = 90, así que ${sumCoef}x = ${90 - cSum} y x = ${x}.`,
        ],
      )
    }
    const [a0, b0, c0] = TRIPLES[int(rand, 0, TRIPLES.length - 1)]
    const num = int(rand, 0, 1) === 0 ? a0 : b0
    const ans = frac(num, c0)
    const askCos = int(rand, 0, 1) === 0
    return make(
      'complementary-trig',
      askCos
        ? [
            `In right triangle ABC with C = 90°, sin(A) = ${ans}. Find cos(B).`,
            `En el triángulo rectángulo ABC con C = 90°, sin(A) = ${ans}. Halla cos(B).`,
          ]
        : [
            `In right triangle ABC with C = 90°, cos(A) = ${ans}. Find sin(B).`,
            `En el triángulo rectángulo ABC con C = 90°, cos(A) = ${ans}. Halla sin(B).`,
          ],
      ans,
      askCos
        ? [
            `Since A + B = 90°, cos(B) = sin(A) = ${ans}.`,
            `Como A + B = 90°, cos(B) = sin(A) = ${ans}.`,
          ]
        : [
            `Since A + B = 90°, sin(B) = cos(A) = ${ans}.`,
            `Como A + B = 90°, sin(B) = cos(A) = ${ans}.`,
          ],
    )
  },

  'radians-degrees': (rand = Math.random) => {
    const [k, d] = RAD_PAIRS[int(rand, 0, RAD_PAIRS.length - 1)]
    const unitDeg = 180 / d
    const deg = k * unitDeg
    const rad = k === 1 ? `π/${d}` : `${k}π/${d}`
    const style = int(rand, 0, 1)
    return make(
      'radians-degrees',
      style === 0
        ? [
            `Convert ${rad} radians to degrees. Enter the number of degrees.`,
            `Convierte ${rad} radianes a grados. Escribe el número de grados.`,
          ]
        : [
            `Find the degree measure of an angle measuring ${rad} radians (number only).`,
            `Halla la medida en grados de un ángulo de ${rad} radianes (solo el número).`,
          ],
      `${deg}`,
      k === 1
        ? [
            `Multiply by 180/π: 180/${d} = ${deg}, so ${rad} radians equals ${deg} degrees.`,
            `Multiplica por 180/π: 180/${d} = ${deg}, así que ${rad} radianes equivale a ${deg} grados.`,
          ]
        : [
            `Multiply by 180/π: ${k} × ${unitDeg} = ${deg}, so ${rad} radians equals ${deg} degrees.`,
            `Multiplica por 180/π: ${k} × ${unitDeg} = ${deg}, así que ${rad} radianes equivale a ${deg} grados.`,
          ],
    )
  },

  'trig-sat-applications': (rand = Math.random) => {
    const [a0, b0, c0] = TRIPLES[int(rand, 0, TRIPLES.length - 1)]
    const swap = int(rand, 0, 1) === 1
    const o = swap ? b0 : a0
    const a = swap ? a0 : b0
    const h = c0
    const sinStr = frac(o, h)
    const cosStr = frac(a, h)
    const tanStr = frac(o, a)
    const tanSafe = !hasThreeDecimals(o, a)
    const mode = int(rand, 0, 3)

    if (mode === 0 || (mode === 1 && !tanSafe)) {
      return make(
        'trig-sat-applications',
        [
          `For an acute angle θ, sin(θ) = ${sinStr}. Find cos(θ) as a reduced fraction.`,
          `Para un ángulo agudo θ, sin(θ) = ${sinStr}. Halla cos(θ) como fracción irreducible.`,
        ],
        cosStr,
        [
          `cos²(θ) = 1 − (${sinStr})² = ${h * h - o * o}/${h * h}, so taking the positive root gives cos(θ) = ${cosStr}.`,
          `cos²(θ) = 1 − (${sinStr})² = ${h * h - o * o}/${h * h}, así que la raíz positiva da cos(θ) = ${cosStr}.`,
        ],
      )
    }
    if (mode === 1) {
      return make(
        'trig-sat-applications',
        [
          `For an acute angle θ, sin(θ) = ${sinStr}. Find tan(θ) as a reduced fraction.`,
          `Para un ángulo agudo θ, sin(θ) = ${sinStr}. Halla tan(θ) como fracción irreducible.`,
        ],
        tanStr,
        [
          `First cos²(θ) = 1 − ${o * o}/${h * h} = ${a * a}/${h * h}, so cos(θ) = ${cosStr} and tan(θ) = (${sinStr})/(${cosStr}) = ${tanStr}.`,
          `Primero cos²(θ) = 1 − ${o * o}/${h * h} = ${a * a}/${h * h}, así que cos(θ) = ${cosStr} y tan(θ) = (${sinStr})/(${cosStr}) = ${tanStr}.`,
        ],
      )
    }
    if (mode === 2) {
      return make(
        'trig-sat-applications',
        [
          `For an acute angle θ, cos(θ) = ${cosStr}. Find sin(θ) as a reduced fraction.`,
          `Para un ángulo agudo θ, cos(θ) = ${cosStr}. Halla sin(θ) como fracción irreducible.`,
        ],
        sinStr,
        [
          `sin²(θ) = 1 − (${cosStr})² = ${o * o}/${h * h}, so taking the positive root gives sin(θ) = ${sinStr}.`,
          `sin²(θ) = 1 − (${cosStr})² = ${o * o}/${h * h}, así que la raíz positiva da sin(θ) = ${sinStr}.`,
        ],
      )
    }
    const scale = int(rand, 2, 5)
    const hyp = scale * h
    const adj = scale * a
    return make(
      'trig-sat-applications',
      [
        `In a right triangle with acute angle θ, sin(θ) = ${sinStr} and the hypotenuse is ${hyp}. Find the length of the side adjacent to θ.`,
        `En un triángulo rectángulo con ángulo agudo θ, sin(θ) = ${sinStr} y la hipotenusa mide ${hyp}. Halla la longitud del cateto adyacente a θ.`,
      ],
      `${adj}`,
      [
        `From sin²(θ) + cos²(θ) = 1, cos(θ) = ${cosStr}. Multiply by hypotenuse ${hyp}: ${hyp} × ${cosStr} = ${adj}.`,
        `De sin²(θ) + cos²(θ) = 1 resulta cos(θ) = ${cosStr}. Multiplica por la hipotenusa ${hyp}: ${hyp} × ${cosStr} = ${adj}.`,
      ],
    )
  },
}

/* ---------- History Sidebar Notes (H20) ---------- */
export const H20: Record<string, HistoryNote> = {
  '20.1': note(
    ['Rhodes · c. 190–120 BCE & India · 499 CE', 'Rodas · c. 190–120 a. C. e India · 499 d. C.'],
    ['How Sanskrit Half-Chords Became the Latin Word Sine', 'Cómo las semicuerdas del sánscrito se convirtieron en el seno'],
    ['Hipparchus & Aryabhata', 'Hiparco y Aryabhata'],
    [
      'Greek astronomer Hipparchus built the earliest table of circle chords to track stars and eclipses, earning the title father of trigonometry. Six centuries later, Indian mathematician Aryabhata replaced full chords with half-chords—our modern sine—making right-triangle ratios dramatically simpler. When his Sanskrit term jya passed through Arabic into medieval Latin, a translation mix-up turned “bowstring” into sinus, meaning “fold” or “bay.”',
      'El astrónomo griego Hiparco construyó la primera tabla de cuerdas de círculo para seguir estrellas y eclipses, ganando el título de padre de la trigonometría. Seis siglos después, el matemático indio Aryabhata sustituyó las cuerdas enteras por semicuerdas —el seno actual—, simplificando las razones del triángulo rectángulo. Al pasar el término sánscrito jya por el árabe al latín medieval, un error tradujo «cuerda de arco» por sinus, «pliegue» o «bahía».',
    ],
    ['Sine', 'Seno'],
    ['Sanskrit jya (“bowstring”) → Arabic jiba (misread as jaib, “bay/fold”) → Latin sinus', 'Del sánscrito jya («cuerda de arco») → árabe jiba (leído como jaib, «pliegue») → latín sinus'],
    [
      'Because Arabic omits short vowels in everyday writing, jiba and jaib shared the same consonants j-b—so a medieval translator in Toledo around 1145 literally named our most famous trig function after a pocket fold!',
      'Como el árabe suele omitir vocales cortas al escribir, jiba y jaib compartían las mismas consonantes j-b: ¡así que un traductor medieval en Toledo hacia 1145 nombró nuestra función trigonométrica por un pliegue de tela!',
    ],
  ),
  '20.2': note(
    ['London · 1620', 'Londres · 1620'],
    ['Why Cosine Literally Means Sine of the Complement', 'Por qué coseno significa literalmente seno del complemento'],
    ['Edmund Gunter', 'Edmund Gunter'],
    [
      'For centuries, navigators and astronomers had to write out the long Latin phrase sinus complementi—“sine of the complementary angle”—every time they switched between the 2 acute angles of a right triangle. In 1620, English mathematician and Gresham College professor Edmund Gunter shortened that mouthful to co.sinus in his navigational tables, locking the identity sin(A) = cos(90° − A) directly into the word cosine itself.',
      'Durante siglos, navegantes y astrónomos debían escribir la larga frase latina sinus complementi —«seno del ángulo complementario»— cada vez que cambiaban entre los 2 ángulos agudos de un triángulo rectángulo. En 1620, el matemático inglés Edmund Gunter, profesor del Gresham College, abrevió la expresión a co.sinus en sus tablas náuticas, grabando la identidad sin(A) = cos(90° − A) dentro del propio nombre coseno.',
    ],
    ['Cosine', 'Coseno'],
    ['Latin complementi sinus (“sine of the complement”), shortened to co.sinus by Edmund Gunter in 1620', 'Del latín complementi sinus («seno del complemento»), abreviado a co.sinus por Edmund Gunter en 1620'],
    [
      'Gunter also invented the 66-foot surveying chain—10 square chains equal exactly 1 acre, and a cricket pitch is still 1 Gunter chain (22 yards) long!',
      'Gunter también inventó la cadena de agrimensor de 66 pies: ¡10 cadenas cuadradas equivalen exactamente a 1 acre, y una cancha de críquet sigue midiendo 1 cadena de Gunter (22 yardas)!',
    ],
  ),
  '20.3': note(
    ['Cambridge · 1714 & Belfast · 1873', 'Cambridge · 1714 y Belfast · 1873'],
    ['Why Mathematicians Replaced 360 Degrees With Radians', 'Por qué los matemáticos reemplazaron 360 grados por radianes'],
    ['Roger Cotes & James Thomson', 'Roger Cotes y James Thomson'],
    [
      'Dividing a circle into 360 degrees dates back to ancient Babylonian base 60 astronomy, which worked well for star charts but added messy conversion constants to calculus and physics. In 1714, English mathematician Roger Cotes proposed measuring angles by the natural ratio of arc length to radius. More than 150 years later, Irish engineer James Thomson coined the crisp name “radian” on an 1873 exam paper in Belfast.',
      'Dividir el círculo en 360 grados viene de la astronomía babilonia en base 60, útil para mapas estelares pero incómoda con constantes extrañas en cálculo y física. En 1714, el matemático inglés Roger Cotes propuso medir ángulos mediante la razón natural entre arco y radio. Más de 150 años después, el ingeniero irlandés James Thomson acuñó el nombre «radián» en un examen de 1873 en Belfast.',
    ],
    ['Radian', 'Radián'],
    ['Latin radius (“spoke of a wheel, ray”) + -an, coined by James Thomson in 1873', 'Del latín radius («radio de una rueda, rayo») + -án, acuñado por James Thomson en 1873'],
    [
      'Before settling on “radian,” James Thomson tested names like “radial” and “rad”—and 1 radian turns out to be about 57.3°, just shy of an equilateral triangle’s 60° corner!',
      'Antes de elegir «radián», James Thomson probó nombres como «radial» y «rad»; ¡y 1 radián resulta medir unos 57.3°, apenas por debajo de los 60° de un triángulo equilátero!',
    ],
  ),
  '20.4': note(
    ['Baghdad · 940–998 CE', 'Bagdad · 940–998 d. C.'],
    ['How Baghdad Astronomers Built the Tangent and Trig Identities', 'Cómo los astrónomos de Bagdad crearon la tangente y las identidades trigonométricas'],
    ['Abu al-Wafa al-Buzjani', 'Abu al-Wafa al-Buzjani'],
    [
      'Working at the Baghdad observatory around 970 CE, Persian mathematician Abu al-Wafa al-Buzjani transformed trigonometry from isolated geometric tables into a unified toolkit of ratios and identities. He systematically defined the tangent (called the “shadow” cast by a sundial stick), proved how sine, cosine, and tangent link together, and computed trigonometric tables accurate to 8 decimal places for astronomy and timekeeping.',
      'Trabajando en el observatorio de Bagdad hacia 970 d. C., el matemático persa Abu al-Wafa al-Buzjani transformó la trigonometría de tablas geométricas aisladas en un sistema unificado de razones e identidades. Definió sistemáticamente la tangente (llamada la «sombra» de un reloj solar), demostró cómo se enlazan seno, coseno y tangente, y calculó tablas trigonométricas con 8 decimales de precisión para la astronomía.',
    ],
    ['Tangent', 'Tangente'],
    ['Latin tangere (“to touch”), naming a line touching a circle at 1 point; introduced in 1583 by Thomas Fincke', 'Del latín tangere («tocar»), por la recta que toca al círculo en 1 punto; introducido en 1583 por Thomas Fincke'],
    [
      'A prominent 55-kilometer crater near the lunar equator is named Abul Wafa in honor of his pioneering work in trigonometry and spherical astronomy!',
      '¡Un cráter lunar de 55 kilómetros cerca del ecuador de la Luna lleva el nombre de Abul Wafa en honor a su obra pionera en trigonometría y astronomía esférica!',
    ],
  ),
}
