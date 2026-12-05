// Unit 18: Probability & Statistical Inference (Digital SAT Problem-Solving & Data Analysis).
// Authoring rules: docs/AUTHORING.md, src/data/AGENTS.md.
import { L, type Example, type HistoryNote, type Lesson, type Question, type Scene, type Unit } from '../../../types'
import type { Rand } from '../../../assessmentLogic'
import { quiz } from '../part2/kit'
import { int, gcd, make } from '../practiceKit'

/* ---------- Shared helpers ---------- */
const alt = (doEn: string, doEs: string, whyEn: string, whyEs: string) => ({
  do: L(doEn, doEs),
  why: L(whyEn, whyEs),
})

const note = (
  era: [string, string],
  title: [string, string],
  figure: [string, string],
  story: [string, string],
  term: [string, string],
  roots: [string, string],
  funFact: [string, string],
): HistoryNote => ({
  era: L(...era),
  title: L(...title),
  figure: L(...figure),
  story: L(...story),
  wordOrigin: { term: L(...term), roots: L(...roots) },
  funFact: L(...funFact),
})

const frac = (num: number, den: number): [number, number] => {
  const g = gcd(num, den)
  return [num / g, den / g]
}

/* ============================================================================
 * 18.1 — Theoretical, Empirical & Complementary Probability
 * ========================================================================== */

const BAR181_1 = (blue: number, other: number, scaled = false): Scene =>
  scaled
    ? {
        kind: 'bar',
        bars: [
          {
            label: L('Probabilities', 'Probabilidades'),
            parts: [
              { label: '2/5 = 0.4', size: 40, tone: 'accent' },
              { label: '3/5 = 0.6', size: 60, tone: 'good' },
            ],
          },
        ],
        total: { size: 100, label: '0.4 + 0.6 = 1' },
      }
    : {
        kind: 'bar',
        bars: [
          {
            label: L('25 tokens', '25 fichas'),
            parts: [
              { label: L(`Blue: ${blue}`, `Azul: ${blue}`), size: blue, tone: 'accent' },
              { label: L(`Not blue: ${other}`, `No azul: ${other}`), size: other, tone: 'good' },
            ],
          },
        ],
        total: { size: blue + other, label: L('Total = 25', 'Total = 25') },
      }

const TABLE181_2 = (focus?: { row?: number; col?: number }): Scene => ({
  kind: 'table',
  head: [L('Bike type', 'Tipo de bici'), L('Rentals', 'Alquileres')],
  rows: [
    [L('Road', 'Ruta'), '18'],
    [L('Mountain', 'Montaña'), '15'],
    [L('City', 'Urbana'), '21'],
    [L('Electric', 'Eléctrica'), '6'],
    [L('Total', 'Total'), '60'],
  ],
  focus,
})

const BAR181_2 = (fav: number, other: number): Scene => ({
  kind: 'bar',
  bars: [
    {
      label: L('60 rentals', '60 alquileres'),
      parts: [
        { label: L(`Road or Electric: ${fav}`, `Ruta o Eléctrica: ${fav}`), size: fav, tone: 'good' },
        { label: L(`Other: ${other}`, `Otras: ${other}`), size: other, tone: 'accent2' },
      ],
    },
  ],
  total: { size: fav + other, label: L('24/60 = 2/5 = 0.4', '24/60 = 2/5 = 0.4') },
})

const TABLE181_3 = (focus?: { row?: number }): Scene => ({
  kind: 'table',
  head: [L('Set', 'Conjunto'), L('Numbers (1 to 20)', 'Números (1 a 20)'), L('Count', 'Conteo')],
  rows: [
    [L('A: multiple of 4', 'A: múltiplo de 4'), '4, 8, 12, 16, 20', '5'],
    [L('B: greater than 14', 'B: mayor que 14'), '15, 16, 17, 18, 19, 20', '6'],
    [L('Overlap A ∩ B', 'Solapamiento A ∩ B'), '16, 20', '2'],
  ],
  focus,
})

const BAR181_3: Scene = {
  kind: 'bar',
  bars: [
    {
      label: L('20 integers', '20 enteros'),
      parts: [
        { label: L('Only A: 3', 'Solo A: 3'), size: 3, tone: 'accent' },
        { label: L('Both: 2', 'Ambos: 2'), size: 2, tone: 'good' },
        { label: L('Only B: 4', 'Solo B: 4'), size: 4, tone: 'accent2' },
        { label: L('Neither: 11', 'Ninguno: 11'), size: 11, tone: 'muted' },
      ],
    },
  ],
  total: { size: 20, label: '9/20 = 0.45' },
}

const EX181: Example[] = [
  {
    title: L('Complement probability: drawing a token that is not blue', 'Probabilidad complementaria: sacar una ficha que no sea azul'),
    start: '1 − 10/25',
    scene: BAR181_1(10, 15, false),
    steps: [
      {
        op: 'rewrite',
        do: L('Rewrite 1 as 25/25 to match the denominator', 'Reescribe 1 como 25/25 para igualar el denominador'),
        focus: '1',
        math: '25/25 − 10/25',
        why: L('All 25 tokens represent 1 whole (25/25), so you can subtract 10/25 directly.', 'Las 25 fichas forman 1 entero (25/25), así que puedes restar 10/25 directamente.'),
        alts: [
          alt('Subtract 10 from 1 to get −9/25', 'Resta 10 de 1 para obtener −9/25', 'A probability can never be negative; 1 stands for 25/25, not 1/25.', 'Una probabilidad nunca es negativa; 1 vale 25/25, no 1/25.'),
          alt('Add 10/25 to 1 to get 35/25', 'Suma 10/25 a 1 para obtener 35/25', 'Complements subtract from 1; probabilities can never exceed 1.', 'Los complementos se restan de 1; ninguna probabilidad supera 1.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Subtract the numerators: 25 − 10 = 15', 'Resta los numeradores: 25 − 10 = 15'),
        focus: '25/25 − 10/25',
        math: '15/25',
        why: L('15 of the 25 tokens (7 red plus 8 green) are not blue.', '15 de las 25 fichas (7 rojas más 8 verdes) no son azules.'),
        alts: [
          alt('Subtract denominators too: 15/0', 'Resta también los denominadores: 15/0', 'When subtracting fractions with a common denominator, keep the denominator 25.', 'Al restar fracciones con igual denominador, conserva el denominador 25.'),
          alt('Stop at 10/25', 'Detente en 10/25', '10/25 is the probability of drawing blue, not its complement.', '10/25 es la probabilidad de sacar azul, no su complemento.'),
        ],
      },
      {
        op: 'rewrite',
        do: L('Divide numerator and denominator by 5', 'Divide numerador y denominador entre 5'),
        focus: '15/25',
        math: '3/5',
        why: L('5 is the greatest common factor of 15 and 25, giving 3/5 = 0.6.', '5 es el máximo común divisor de 15 y 25, dando 3/5 = 0.6.'),
        scene: BAR181_1(10, 15, true),
        alts: [
          alt('Divide only the top by 5: 3/25', 'Divide solo arriba entre 5: 3/25', 'To keep the fraction equal, divide both numerator and denominator by 5.', 'Para mantener la fracción equivalente, divide numerador y denominador entre 5.'),
          alt('Flip the fraction to 5/3', 'Invierte la fracción a 5/3', '5/3 is greater than 1, which is impossible for a probability.', '5/3 es mayor que 1, lo cual es imposible para una probabilidad.'),
        ],
      },
    ],
    check: {
      math: '2/5 + 3/5 = 1',
      why: L('Blue (10/25 = 2/5) plus not blue (3/5) equals 5/5 = 1.', 'Azul (10/25 = 2/5) más no azul (3/5) da 5/5 = 1.'),
    },
    answer: L('3/5 (or 0.6)', '3/5 (o 0.6)'),
  },
  {
    title: L('Empirical mutually exclusive "or": road or electric rental', 'Unión empírica mutuamente excluyente: bici de ruta o eléctrica'),
    start: 'P(A ∪ B) = 18/60 + 6/60',
    scene: TABLE181_2(),
    steps: [
      {
        op: 'combine',
        do: L('Add the disjoint probabilities: 18/60 + 6/60', 'Suma las probabilidades disjuntas: 18/60 + 6/60'),
        focus: '18/60 + 6/60',
        math: 'P(A ∪ B) = 24/60',
        why: L('Each rental belongs to only one category, so there is no overlap to subtract.', 'Cada alquiler pertenece a una sola categoría, así que no hay solapamiento que restar.'),
        scene: BAR181_2(24, 36),
        alts: [
          alt('Add the denominators too: 24/120', 'Suma también los denominadores: 24/120', 'Both categories come from the same 60 rentals, so the denominator stays 60.', 'Ambas categorías salen de los mismos 60 alquileres, así que el denominador sigue siendo 60.'),
          alt('Multiply the fractions: (18/60) × (6/60)', 'Multiplica las fracciones: (18/60) × (6/60)', 'Multiplying is for independent "and" events, not mutually exclusive "or" events.', 'Multiplicar es para eventos independientes con «y», no para uniones excluyentes.'),
        ],
      },
      {
        op: 'rewrite',
        do: L('Simplify 24/60 by dividing top and bottom by 12', 'Simplifica 24/60 dividiendo arriba y abajo entre 12'),
        focus: '24/60',
        math: 'P(A ∪ B) = 2/5',
        why: L('24 ÷ 12 = 2 and 60 ÷ 12 = 5, giving the simplest fraction 2/5.', '24 ÷ 12 = 2 y 60 ÷ 12 = 5, lo que da la fracción irreducible 2/5.'),
        alts: [
          alt('Stop at 4/10', 'Detente en 4/10', '4/10 equals 2/5, but both 4 and 10 still share a common factor of 2.', '4/10 equivale a 2/5, pero 4 y 10 aún comparten el factor 2.'),
          alt('Divide 60 by 24 to get 2.5', 'Divide 60 entre 24 para obtener 2.5', 'That puts total over favorable; probabilities never exceed 1.', 'Eso pone el total arriba de lo favorable; ninguna probabilidad supera 1.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Convert 2/5 to a decimal', 'Convierte 2/5 a decimal'),
        focus: '2/5',
        math: 'P(A ∪ B) = 0.4',
        why: L('2 ÷ 5 = 0.4, meaning 40% of the 60 rentals are road or electric bikes.', '2 ÷ 5 = 0.4, es decir, 40% de los 60 alquileres son bicis de ruta o eléctricas.'),
        alts: [
          alt('Write 2/5 as 0.25', 'Escribe 2/5 como 0.25', '0.25 is 1/4; 2/5 = 4/10 = 0.4.', '0.25 es 1/4; 2/5 = 4/10 = 0.4.'),
          alt('Write 2/5 as 0.04', 'Escribe 2/5 como 0.04', '0.04 is 4/100 = 1/25, ten times too small.', '0.04 es 4/100 = 1/25, diez veces menor.'),
        ],
      },
    ],
    check: {
      math: '18 + 6 = 24, 24/60 = 0.4',
      why: L('18 road plus 6 electric gives 24 of 60 rentals, and 24/60 = 2/5 = 0.4.', '18 de ruta más 6 eléctricas dan 24 de 60 alquileres, y 24/60 = 2/5 = 0.4.'),
    },
    answer: L('2/5 (or 0.4)', '2/5 (o 0.4)'),
  },
  {
    title: L('Overlapping "or": multiple of 4 or greater than 14 (from 1 to 20)', 'Unión con solapamiento: múltiplo de 4 o mayor que 14 (del 1 al 20)'),
    start: '5/20 + 6/20 − 2/20',
    scene: TABLE181_3({ row: 2 }),
    steps: [
      {
        op: 'combine',
        do: L('Add the individual event probabilities first: 5/20 + 6/20', 'Suma primero las probabilidades individuales: 5/20 + 6/20'),
        focus: '5/20 + 6/20',
        math: '11/20 − 2/20',
        why: L('5 multiples of 4 plus 6 numbers above 14 give 11, counting 16 and 20 twice.', '5 múltiplos de 4 más 6 mayores que 14 dan 11, contando 16 y 20 dos veces.'),
        alts: [
          alt('Stop at 11/20', 'Detente en 11/20', '16 and 20 satisfy both conditions, so 11/20 counts them twice.', '16 y 20 cumplen ambas condiciones, así que 11/20 los cuenta doble.'),
          alt('Add the overlap: 11/20 + 2/20 = 13/20', 'Suma el solapamiento: 11/20 + 2/20 = 13/20', 'Adding the overlap counts 16 and 20 three times instead of removing the duplicate.', 'Sumar el solapamiento cuenta 16 y 20 tres veces en vez de quitar el duplicado.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Subtract the overlap 2/20 once', 'Resta el solapamiento 2/20 una vez'),
        focus: '11/20 − 2/20',
        math: '9/20',
        why: L('Removing the 2 double-counted numbers leaves 9 distinct favorable integers out of 20.', 'Quitar los 2 números contados doble deja 9 enteros favorables distintos de 20.'),
        scene: BAR181_3,
        alts: [
          alt('Subtract the overlap twice: 7/20', 'Resta el solapamiento dos veces: 7/20', 'Subtracting 2/20 twice removes 16 and 20 completely, even though they qualify.', 'Restar 2/20 dos veces elimina por completo 16 y 20, aunque sí cumplen.'),
          alt('Keep only the overlap: 2/20', 'Quédate solo con el solapamiento: 2/20', '2/20 is P(A ∩ B) ("and"), whereas the prompt asks for "or".', '2/20 es P(A ∩ B) («y»), mientras la pregunta pide «o».'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Write 9/20 as a decimal', 'Escribe 9/20 como decimal'),
        focus: '9/20',
        math: '0.45',
        why: L('Multiply top and bottom by 5: 9/20 = 45/100 = 0.45.', 'Multiplica arriba y abajo por 5: 9/20 = 45/100 = 0.45.'),
        alts: [
          alt('Write 9/20 as 0.92', 'Escribe 9/20 como 0.92', 'Reading digits 9 and 20 as 0.92 ignores division: 9 ÷ 20 = 0.45.', 'Leer 9 y 20 como 0.92 ignora la división: 9 ÷ 20 = 0.45.'),
          alt('Write 9/20 as 0.045', 'Escribe 9/20 como 0.045', '0.045 is 9/200, ten times smaller than 9/20.', '0.045 es 9/200, diez veces menor que 9/20.'),
        ],
      },
    ],
    check: {
      math: '3 + 2 + 4 = 9, 9/20 = 0.45',
      why: L('The 9 distinct numbers (4, 8, 12, 15, 16, 17, 18, 19, 20) out of 20 give 9/20 = 0.45.', 'Los 9 números distintos (4, 8, 12, 15, 16, 17, 18, 19, 20) de 20 dan 9/20 = 0.45.'),
    },
    answer: L('9/20 (or 0.45)', '9/20 (o 0.45)'),
  },
]

const GAME181: Example = {
  title: L('Find the overlap probability x when P(A) = 0.40, P(B) = 0.35, and P(A ∪ B) = 0.65', 'Halla la probabilidad de solapamiento x cuando P(A) = 0.40, P(B) = 0.35 y P(A ∪ B) = 0.65'),
  start: '0.40 + 0.35 − x = 0.65',
  scene: {
    kind: 'bar',
    bars: [
      {
        label: L('P(A) + P(B) = 0.75', 'P(A) + P(B) = 0.75'),
        parts: [
          { label: '0.40', size: 40, tone: 'accent' },
          { label: '0.35', size: 35, tone: 'accent2' },
        ],
      },
      {
        label: L('P(A ∪ B) = 0.65', 'P(A ∪ B) = 0.65'),
        parts: [
          { label: '0.65', size: 65, tone: 'good' },
          { label: 'x', size: 10, tone: 'bad', unknown: true },
        ],
      },
    ],
    total: { size: 75, label: '0.40 + 0.35 = 0.75' },
  },
  steps: [
    {
      op: 'combine',
      do: L('Combine 0.40 + 0.35 on the left side', 'Combina 0.40 + 0.35 en el lado izquierdo'),
      focus: '0.40 + 0.35',
      parts: ['0.40 + 0.35', '− x', '0.65'],
      math: '0.75 − x = 0.65',
      why: L('Add P(A) and P(B) first: 0.40 + 0.35 = 0.75, which exceeds 0.65 by the overlap x.', 'Suma primero P(A) y P(B): 0.40 + 0.35 = 0.75, que supera a 0.65 por el solapamiento x.'),
      alts: [
        alt('Move − x before combining constants', 'Mueve − x antes de combinar las constantes', 'Simplify 0.40 + 0.35 = 0.75 on the left side first so only one constant sits beside − x.', 'Simplifica primero 0.40 + 0.35 = 0.75 en la izquierda para dejar una sola constante junto a − x.'),
        alt('Subtract 0.65 first', 'Resta 0.65 primero', 'Combine the two known probabilities 0.40 + 0.35 before moving terms across =.', 'Combina las dos probabilidades conocidas 0.40 + 0.35 antes de mover términos al otro lado de =.'),
      ],
    },
    {
      op: 'both',
      do: L('Add x to both sides to make x positive', 'Suma x en ambos lados para volver x positiva'),
      sym: '+x',
      focus: '− x',
      parts: ['0.75', '− x', '0.65'],
      math: '0.75 = 0.65 + x',
      why: L('Undoing − x puts + x on the right side cleanly with no negative signs.', 'Deshacer − x coloca + x a la derecha con limpieza y sin signos negativos.'),
      alts: [
        alt('Subtract 0.75 first', 'Resta 0.75 primero', 'That leaves −x = −0.10 with two negatives; adding x first avoids sign slips.', 'Eso deja −x = −0.10 con dos negativos; sumar x primero evita errores de signo.'),
        alt('Add 0.65 to both sides', 'Suma 0.65 en ambos lados', '0.65 is already positive on the right, so adding it does not isolate x.', '0.65 ya es positivo a la derecha, así que sumarlo no despeja x.'),
      ],
    },
    {
      op: 'both',
      do: L('Subtract 0.65 from both sides', 'Resta 0.65 en ambos lados'),
      sym: '−0.65',
      focus: '0.65',
      parts: ['0.75', '0.65', '+ x'],
      math: '0.10 = x',
      why: L('0.75 − 0.65 = 0.10, so the shared overlap probability P(A ∩ B) is 0.10.', '0.75 − 0.65 = 0.10, así que la probabilidad de solapamiento P(A ∩ B) es 0.10.'),
      scene: {
        kind: 'bar',
        bars: [
          {
            label: L('P(A ∪ B) = 0.65', 'P(A ∪ B) = 0.65'),
            parts: [
              { label: '0.30', size: 30, tone: 'accent' },
              { label: '0.10', size: 10, tone: 'good' },
              { label: '0.25', size: 25, tone: 'accent2' },
            ],
          },
        ],
        total: { size: 65, label: '0.30 + 0.10 + 0.25 = 0.65' },
      },
      alts: [
        alt('Subtract 0.75 from both sides', 'Resta 0.75 en ambos lados', 'Subtracting 0.75 gives 0 = −0.10 + x; peel 0.65 off the x side instead.', 'Restar 0.75 da 0 = −0.10 + x; quita mejor el 0.65 del lado de x.'),
        alt('Subtract x from both sides', 'Resta x en ambos lados', 'Subtracting x undoes the previous step and puts − x back on the left.', 'Restar x deshace el paso anterior y devuelve − x a la izquierda.'),
      ],
    },
  ],
  check: {
    math: '0.40 + 0.35 − 0.10 = 0.65',
    why: L('0.40 + 0.35 = 0.75, and 0.75 − 0.10 = 0.65, matching P(A ∪ B).', '0.40 + 0.35 = 0.75, y 0.75 − 0.10 = 0.65, que coincide con P(A ∪ B).'),
  },
  answer: L('P(A ∩ B) = 0.10', 'P(A ∩ B) = 0.10'),
}

const LESSON_18_1: Lesson = {
  id: '18.1',
  unitId: 'u18',
  title: L('Theoretical, Empirical & Complementary Probability', 'Probabilidad teórica, empírica y complementaria'),
  objective: L(
    'Calculate theoretical, empirical, complementary, and overlapping union probabilities from counts, ratios, and data tables.',
    'Calcula probabilidades teóricas, empíricas, complementarias y de unión con solapamiento a partir de conteos, razones y tablas de datos.',
  ),
  minutes: 13,
  skill: 'probability-basics',
  teach: [
    L(
      'Probability measures how likely an event is from 0 (impossible) to 1 (certain). For equally likely outcomes, theoretical probability divides favorable outcomes by total outcomes. With survey or table data, empirical probability (relative frequency) uses observed counts the same way: if 18 of 50 surveyed commuters ride the train, the empirical probability is 18/50 = 9/25 = 0.36. Every valid probability satisfies 0 ≤ P(A) ≤ 1.',
      'La probabilidad mide qué tan posible es un evento de 0 (imposible) a 1 (seguro). Con resultados igualmente probables, la probabilidad teórica divide casos favorables entre totales. Con datos de encuestas o tablas, la probabilidad empírica (frecuencia relativa) usa conteos observados igual: si 18 de 50 viajeros toman el tren, la probabilidad empírica es 18/50 = 9/25 = 0.36. Toda probabilidad válida cumple 0 ≤ P(A) ≤ 1.',
    ),
    L(
      'When counting unwanted outcomes is faster, use the complement rule: P(not A) = 1 − P(A), since an event and its complement always total 1. For "A or B" events, first check whether both can occur together. If they are mutually exclusive (no overlap), add directly: P(A ∪ B) = P(A) + P(B). If they overlap, adding counts shared outcomes twice, so subtract the overlap once: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).',
      'Cuando contar lo no deseado es más rápido, usa el complemento: P(no A) = 1 − P(A), pues un evento y su complemento siempre suman 1. Para eventos «A o B», revisa si pueden ocurrir juntos. Si son mutuamente excluyentes (sin solapamiento), suma directo: P(A ∪ B) = P(A) + P(B). Si se solapan, sumar cuenta doble lo compartido, así que resta la intersección una vez: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).',
    ),
    L(
      'On the Digital SAT, probabilities appear as simplified fractions, decimals, or percentages read from frequency tables, dot plots, or bar graphs. Phrases like "not in A" or "at least one" signal the complement shortcut: subtract the single unwanted case from 1. Remember that "or" on the SAT is always inclusive—meaning A, B, or both—so always check for overlap before adding counts.',
      'En el SAT digital, las probabilidades salen como fracciones simplificadas, decimales o porcentajes en tablas de frecuencia, diagramas de puntos o barras. Frases como «no en A» o «al menos uno» señalan el complemento: resta de 1 el único caso no deseado. Recuerda que «o» en el SAT siempre es inclusivo —A, B o ambos—, así que revisa si hay solapamiento antes de sumar.',
    ),
  ],
  visuals: [
    {
      after: 0,
      graphic: {
        kind: 'scene',
        title: L('An event and its complement always total 1', 'Un evento y su complemento siempre suman 1'),
        frames: [
          {
            scene: {
              kind: 'bar',
              bars: [
                {
                  label: L('50 commuters', '50 viajeros'),
                  parts: [
                    { label: L('Train: 18', 'Tren: 18'), size: 18, tone: 'accent' },
                    { label: L('Other: 32', 'Otro: 32'), size: 32, tone: 'accent2' },
                  ],
                },
              ],
              total: { size: 50, label: L('Total = 50', 'Total = 50') },
            },
            caption: L('Split all 50 outcomes into favorable (18) and non-favorable (32).', 'Divide los 50 resultados en favorables (18) y no favorables (32).'),
          },
          {
            scene: {
              kind: 'bar',
              bars: [
                {
                  label: L('Probabilities', 'Probabilidades'),
                  parts: [
                    { label: 'P(A) = 0.36', size: 36, tone: 'accent' },
                    { label: '1 − 0.36 = 0.64', size: 64, tone: 'good' },
                  ],
                },
              ],
              total: { size: 100, label: '0.36 + 0.64 = 1' },
            },
            caption: L('Dividing by 50 gives P(A) = 0.36 and its complement 0.64.', 'Al dividir entre 50 obtienes P(A) = 0.36 y su complemento 0.64.'),
          },
        ],
      },
    },
    {
      after: 1,
      graphic: {
        kind: 'ladder',
        title: L('Adding overlapping events without double-counting (30 club members)', 'Sumar eventos con solapamiento sin contar doble (30 miembros)'),
        steps: [
          { parts: ['P(A ∪ B)', 'P(A) + P(B) − P(A ∩ B)'], note: L('Subtract the overlap once', 'Resta el solapamiento una vez') },
          { parts: ['P(A ∪ B)', '14/30 + 12/30 − 5/30'], note: L('14 chess, 12 code, 5 do both', '14 ajedrez, 12 programan, 5 ambos') },
          { parts: ['P(A ∪ B)', '21/30'], op: '÷3', note: L('Divide numerator and denominator by 3', 'Divide numerador y denominador entre 3') },
          { parts: ['P(A ∪ B)', '7/10'], badge: { tone: 'good', text: L('Equals 0.70', 'Equivale a 0.70') } },
        ],
        check: L('9 + 7 + 5 = 21 (9 only A, 7 only B, 5 both), and 21/30 = 7/10', '9 + 7 + 5 = 21 (9 solo A, 7 solo B, 5 ambos), y 21/30 = 7/10'),
      },
    },
  ],
  keyPoints: [
    {
      label: L('Bounds 0 to 1', 'Límites de 0 a 1'),
      text: L('Every probability satisfies 0 ≤ P(A) ≤ 1: 0 means impossible and 1 means certain.', 'Toda probabilidad cumple 0 ≤ P(A) ≤ 1: 0 significa imposible y 1 significa seguro.'),
    },
    {
      label: L('Complement rule', 'Regla del complemento'),
      text: L('P(not A) = 1 − P(A). Use this shortcut for "not A" and "at least one" prompts.', 'P(no A) = 1 − P(A). Usa este atajo en preguntas de «no A» o «al menos uno».'),
    },
    {
      label: L('Mutually exclusive', 'Mutuamente excluyentes'),
      text: L('When A and B cannot happen together, simply add: P(A ∪ B) = P(A) + P(B).', 'Cuando A y B no pueden ocurrir juntos, suma sin más: P(A ∪ B) = P(A) + P(B).'),
    },
    {
      label: L('Overlapping union', 'Unión con solapamiento'),
      text: L('Subtract the shared intersection once: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).', 'Resta la intersección compartida una vez: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).'),
    },
  ],
  watchOut: L(
    'Watch out for double-counting overlap! If 14 of 30 students play chess, 12 code, and 5 do both, adding 14/30 + 12/30 = 26/30 counts those 5 students twice. Always subtract the overlap once: (14 + 12 − 5)/30 = 21/30 = 7/10.',
    '¡Cuidado con contar doble el solapamiento! Si 14 de 30 estudiantes juegan ajedrez, 12 programan y 5 hacen ambos, sumar 14/30 + 12/30 = 26/30 cuenta a esos 5 dos veces. Resta el solapamiento una vez: (14 + 12 − 5)/30 = 21/30 = 7/10.',
  ),
  callout: L(
    'Every probability stays between 0 and 1, complements total 1, and overlapping unions always subtract the overlap once.',
    'Toda probabilidad está entre 0 y 1, los complementos suman 1 y las uniones con solapamiento restan la intersección una vez.',
  ),
  examples: EX181,
  figure: {
    scene: BAR181_1(10, 15, false),
    caption: L(
      '10 blue tokens and 15 non-blue tokens form all 25 outcomes: 10/25 + 15/25 = 1.',
      '10 fichas azules y 15 no azules forman los 25 resultados: 10/25 + 15/25 = 1.',
    ),
  },
  interactive: {
    kind: 'steps',
    goal: L(
      'Solve 0.40 + 0.35 − x = 0.65 step by step to find the overlap probability x = P(A ∩ B).',
      'Resuelve 0.40 + 0.35 − x = 0.65 paso a paso para hallar la probabilidad de solapamiento x = P(A ∩ B).',
    ),
    hint: L(
      'Start by combining the two known probabilities 0.40 + 0.35 on the left side before isolating x.',
      'Empieza combinando las dos probabilidades conocidas 0.40 + 0.35 en el lado izquierdo antes de despejar x.',
    ),
    params: { example: GAME181 },
  },
  quiz: quiz('18.1', 'probability-basics', [
    {
      q: [
        'A bag holds 20 tiles: 6 blue, 9 green, and 5 yellow. What is the probability of drawing a green tile?',
        'Una bolsa tiene 20 fichas: 6 azules, 9 verdes y 5 amarillas. ¿Cuál es la probabilidad de sacar una ficha verde?',
      ],
      choices: ['3/10', '9/20', '11/20', '9/11'],
      answer: 1,
      why: [
        'Divide favorable green tiles (9) by total tiles (20): 9/20.',
        'Divide las fichas verdes favorables (9) entre el total (20): 9/20.',
      ],
    },
    {
      q: [
        'The probability that a package arrives late is 0.18. What is the probability that the package does not arrive late?',
        'La probabilidad de que un paquete llegue tarde es 0.18. ¿Cuál es la probabilidad de que no llegue tarde?',
      ],
      choices: ['0.18', '0.72', '0.82', '1.18'],
      answer: 2,
      why: [
        'Use the complement rule: 1 − 0.18 = 0.82.',
        'Usa la regla del complemento: 1 − 0.18 = 0.82.',
      ],
    },
    {
      q: [
        'In a survey of 50 students, 28 stream music, 22 listen to podcasts, and 10 do both. What is the probability a randomly chosen student streams music or listens to podcasts?',
        'En una encuesta de 50 estudiantes, 28 escuchan música, 22 escuchan pódcasts y 10 hacen ambos. ¿Cuál es la probabilidad de que un estudiante elegido al azar escuche música o pódcasts?',
      ],
      choices: ['4/5', '1', '3/5', '1/5'],
      answer: 0,
      why: [
        'Subtract the 10 shared students once: 28 + 22 − 10 = 40, and 40/50 = 4/5.',
        'Resta una vez a los 10 compartidos: 28 + 22 − 10 = 40, y 40/50 = 4/5.',
      ],
    },
    {
      q: [
        'For two overlapping events A and B, P(A) = 0.55, P(B) = 0.40, and P(A ∪ B) = 0.80. What is P(A ∩ B)?',
        'Para dos eventos con solapamiento A y B, P(A) = 0.55, P(B) = 0.40 y P(A ∪ B) = 0.80. ¿Cuánto vale P(A ∩ B)?',
      ],
      choices: ['0.05', '0.25', '0.20', '0.15'],
      answer: 3,
      why: [
        'Since 0.55 + 0.40 − P(A ∩ B) = 0.80, compute 0.95 − 0.80 = 0.15.',
        'Como 0.55 + 0.40 − P(A ∩ B) = 0.80, calcula 0.95 − 0.80 = 0.15.',
      ],
    },
    {
      q: [
        'Of 80 library visitors (each in one activity), 18 borrowed fiction, 30 borrowed nonfiction, 12 used computers, and 20 studied quietly. What is the probability a random visitor did not borrow a book?',
        'De 80 visitantes en una biblioteca (cada uno en una actividad), 18 llevaron ficción, 30 no ficción, 12 usaron computadoras y 20 estudiaron en silencio. ¿Cuál es la probabilidad de que un visitante al azar no llevara un libro?',
      ],
      choices: ['3/5', '2/5', '1/4', '3/20'],
      answer: 1,
      why: [
        '18 + 30 = 48 visitors borrowed a book, so 80 − 48 = 32 did not, and 32/80 = 2/5.',
        '18 + 30 = 48 visitantes llevaron un libro, así que 80 − 48 = 32 no llevaron, y 32/80 = 2/5.',
      ],
    },
  ]),
}

/* ============================================================================
 * 18.2 — Two-Way Tables & Conditional Probability
 * ========================================================================== */

const T182_SLEEP = (focus?: { row?: number; col?: number }): Scene => ({
  kind: 'table',
  head: [L('Group', 'Grupo'), L('Good sleep', 'Buen sueño'), L('Poor sleep', 'Mal sueño'), L('Total', 'Total')],
  rows: [
    [L('Exercise', 'Ejercicio'), '54', '18', '72'],
    [L('No exercise', 'Sin ejercicio'), '21', '27', '48'],
    [L('Total', 'Total'), '75', '45', '120'],
  ],
  focus,
})

const T182_MISSING = (jStudio: string, sStudio: string, focus?: { row?: number; col?: number }): Scene => ({
  kind: 'table',
  head: [L('Group', 'Grupo'), L('Lab', 'Lab.'), L('Studio', 'Taller'), L('Total', 'Total')],
  rows: [
    [L('Grade 11', 'Grado 11'), '36', jStudio, '60'],
    [L('Grade 12', 'Grado 12'), '14', sStudio, '40'],
    [L('Total', 'Total'), '50', '50', '100'],
  ],
  focus,
})

const T182_GAME = (focus?: { row?: number; col?: number }): Scene => ({
  kind: 'table',
  head: [L('Group', 'Grupo'), L('Pass', 'Aprobó'), L('Fail', 'Reprobó'), L('Total', 'Total')],
  rows: [
    [L('Reviewed', 'Repasó'), '36', '12', '48'],
    [L('Not reviewed', 'No repasó'), '14', '18', '32'],
    [L('Total', 'Total'), '50', '30', '80'],
  ],
  focus,
})

const EX182: Example[] = [
  {
    title: L('Row-restricted conditional probability: P(Good sleep | Exercise)', 'Probabilidad condicional por fila: P(Buen sueño | Ejercicio)'),
    start: 'P(S|E) = n(S ∩ E)/n(E)',
    scene: T182_SLEEP(),
    steps: [
      {
        op: 'substitute',
        do: L('Restrict the denominator to the Exercise row total (72)', 'Restringe el denominador al total de la fila Ejercicio (72)'),
        focus: 'n(E)',
        math: 'P(S|E) = n(S ∩ E)/72',
        why: L('"Given Exercise" shrinks the universe to only the 72 patients who exercise.', '«Dado Ejercicio» reduce el universo solo a los 72 pacientes que hacen ejercicio.'),
        scene: T182_SLEEP({ row: 0 }),
        alts: [
          alt('Use the grand total 120 in the denominator', 'Usa el total general 120 en el denominador', '120 includes non-exercisers; conditional probability restricts to the given row total 72.', '120 incluye a quienes no hacen ejercicio; la condicional restringe al total de fila 72.'),
          alt('Use the Good sleep column total 75', 'Usa el total de la columna Buen sueño 75', '75 would compute P(Exercise | Good sleep), reversing the given condition.', '75 calcularía P(Ejercicio | Buen sueño), invirtiendo la condición dada.'),
        ],
      },
      {
        op: 'substitute',
        do: L('Put the Exercise & Good sleep cell (54) in the numerator', 'Coloca la celda Ejercicio y Buen sueño (54) en el numerador'),
        focus: 'n(S ∩ E)',
        math: 'P(S|E) = 54/72',
        why: L('Within the 72 exercisers, exactly 54 report good sleep.', 'Dentro de los 72 que hacen ejercicio, exactamente 54 reportan buen sueño.'),
        alts: [
          alt('Put 18 in the numerator', 'Pon 18 en el numerador', '18 is the count of exercisers with poor sleep, not good sleep.', '18 son quienes hacen ejercicio con mal sueño, no con buen sueño.'),
          alt('Put 75 in the numerator', 'Pon 75 en el numerador', '75 includes 21 non-exercisers who do not belong in the Exercise row.', '75 incluye a 21 sin ejercicio que no pertenecen a la fila Ejercicio.'),
        ],
      },
      {
        op: 'rewrite',
        do: L('Simplify 54/72 by dividing top and bottom by 18', 'Simplifica 54/72 dividiendo arriba y abajo entre 18'),
        focus: '54/72',
        math: 'P(S|E) = 3/4',
        why: L('54 ÷ 18 = 3 and 72 ÷ 18 = 4, giving 3/4 = 0.75.', '54 ÷ 18 = 3 y 72 ÷ 18 = 4, dando 3/4 = 0.75.'),
        alts: [
          alt('Stop at 6/8', 'Detente en 6/8', '6/8 equals 3/4, but dividing by 2 once more finishes reducing.', '6/8 equivale a 3/4, pero dividir entre 2 una vez más completa la simplificación.'),
          alt('Invert to 4/3', 'Invierte a 4/3', '4/3 is greater than 1; keep favorable (54) over the group total (72).', '4/3 es mayor que 1; mantén lo favorable (54) sobre el total del grupo (72).'),
        ],
      },
    ],
    check: {
      math: '54 + 18 = 72, 54/72 = 3/4',
      why: L('The Exercise row sums to 54 + 18 = 72, and 54/72 = 3/4 = 0.75.', 'La fila Ejercicio suma 54 + 18 = 72, y 54/72 = 3/4 = 0.75.'),
    },
    answer: L('3/4 (or 0.75)', '3/4 (o 0.75)'),
  },
  {
    title: L('Column-restricted conditional probability: P(Exercise | Poor sleep)', 'Probabilidad condicional por columna: P(Ejercicio | Mal sueño)'),
    start: 'P(E|U) = n(E ∩ U)/n(U)',
    scene: T182_SLEEP(),
    steps: [
      {
        op: 'substitute',
        do: L('Restrict the denominator to the Poor sleep column total (45)', 'Restringe el denominador al total de la columna Mal sueño (45)'),
        focus: 'n(U)',
        math: 'P(E|U) = n(E ∩ U)/45',
        why: L('Because we are given Poor sleep, only the 45 patients in that column stay in the pool.', 'Al estar dado Mal sueño, solo quedan los 45 pacientes de esa columna.'),
        scene: T182_SLEEP({ col: 2 }),
        alts: [
          alt('Use the Exercise row total 72', 'Usa el total de la fila Ejercicio 72', '72 would answer P(Poor sleep | Exercise); the condition here is Poor sleep.', '72 respondería P(Mal sueño | Ejercicio); aquí la condición es Mal sueño.'),
          alt('Use the grand total 120', 'Usa el total general 120', 'Dividing by 120 finds the joint probability from everyone, not conditional on Poor sleep.', 'Dividir entre 120 halla la conjunta de todos, no la condicional dado Mal sueño.'),
        ],
      },
      {
        op: 'substitute',
        do: L('Read the Exercise & Poor sleep overlap cell (18)', 'Lee la celda compartida Ejercicio y Mal sueño (18)'),
        focus: 'n(E ∩ U)',
        math: 'P(E|U) = 18/45',
        why: L('18 of the 45 poor-sleep patients exercise regularly.', '18 de los 45 pacientes con mal sueño hacen ejercicio.'),
        alts: [
          alt('Put 27 in the numerator', 'Pon 27 en el numerador', '27 are the poor-sleep patients who do not exercise.', '27 son los pacientes con mal sueño que no hacen ejercicio.'),
          alt('Put 54 in the numerator', 'Pon 54 en el numerador', '54 is in the Good sleep column, outside the Poor sleep condition.', '54 está en la columna Buen sueño, fuera de la condición Mal sueño.'),
        ],
      },
      {
        op: 'rewrite',
        do: L('Divide numerator and denominator by 9', 'Divide numerador y denominador entre 9'),
        focus: '18/45',
        math: 'P(E|U) = 2/5',
        why: L('18 ÷ 9 = 2 and 45 ÷ 9 = 5, so P(E | U) = 2/5 = 0.40.', '18 ÷ 9 = 2 y 45 ÷ 9 = 5, así que P(E | U) = 2/5 = 0.40.'),
        alts: [
          alt('Divide only 18 by 9: 2/45', 'Divide solo 18 entre 9: 2/45', 'Both numerator and denominator must be divided by 9.', 'Tanto numerador como denominador deben dividirse entre 9.'),
          alt('Invert to 5/2', 'Invierte a 5/2', '5/2 = 2.5 exceeds 1; the subset count 18 stays on top.', '5/2 = 2.5 supera 1; el subconjunto 18 siempre va arriba.'),
        ],
      },
    ],
    check: {
      math: '18 + 27 = 45, 18/45 = 2/5',
      why: L('The Poor sleep column sums to 18 + 27 = 45, and 18/45 = 2/5 = 0.40.', 'La columna Mal sueño suma 18 + 27 = 45, y 18/45 = 2/5 = 0.40.'),
    },
    answer: L('2/5 (or 0.40)', '2/5 (o 0.40)'),
  },
  {
    title: L('Incomplete table: find P(Grade 12 | Studio) when Studio counts are missing', 'Tabla incompleta: halla P(Grado 12 | Taller) cuando faltan celdas'),
    start: 'P(S|T) = (50 − (60 − 36))/50',
    scene: T182_MISSING('?', '?'),
    steps: [
      {
        op: 'evaluate',
        do: L('Fill the Grade 11 Studio cell: 60 − 36 = 24', 'Completa la celda Grado 11 Taller: 60 − 36 = 24'),
        focus: '60 − 36',
        math: 'P(S|T) = (50 − 24)/50',
        why: L('60 Grade 11 students minus 36 in Lab leaves 24 Grade 11 students in Studio.', '60 de grado 11 menos 36 en Lab. deja 24 de grado 11 en Taller.'),
        scene: T182_MISSING('24', '?', { row: 0 }),
        alts: [
          alt('Subtract 36 from 50 to get 14', 'Resta 36 de 50 para obtener 14', '50 − 36 = 14 gives Grade 12 in Lab, not Grade 11 in Studio.', '50 − 36 = 14 da Grado 12 en Lab., no Grado 11 en Taller.'),
          alt('Subtract 36 from 100 to get 64', 'Resta 36 de 100 para obtener 64', '100 is the grand total; subtract from the Grade 11 row total 60 instead.', '100 es el total general; resta del total de fila de Grado 11, que es 60.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Fill the Grade 12 Studio cell: 50 − 24 = 26', 'Completa la celda Grado 12 Taller: 50 − 24 = 26'),
        focus: '50 − 24',
        math: 'P(S|T) = 26/50',
        why: L('The Studio column totals 50, so 50 − 24 = 26 Studio students are in Grade 12.', 'La columna Taller suma 50, así que 50 − 24 = 26 estudiantes de Taller son de grado 12.'),
        scene: T182_MISSING('24', '26', { col: 2 }),
        alts: [
          alt('Use 24/50', 'Usa 24/50', '24 is the Grade 11 count in Studio; the question asks for Grade 12.', '24 es el conteo de Grado 11 en Taller; la pregunta pide Grado 12.'),
          alt('Divide 26 by the grand total 100', 'Divide 26 entre el total general 100', '"Given Studio" restricts the denominator to the 50 Studio students.', '«Dado Taller» restringe el denominador a los 50 estudiantes de Taller.'),
        ],
      },
      {
        op: 'rewrite',
        do: L('Simplify 26/50 by dividing top and bottom by 2', 'Simplifica 26/50 dividiendo arriba y abajo entre 2'),
        focus: '26/50',
        math: 'P(S|T) = 13/25',
        why: L('26 ÷ 2 = 13 and 50 ÷ 2 = 25, giving 13/25 = 0.52.', '26 ÷ 2 = 13 y 50 ÷ 2 = 25, dando 13/25 = 0.52.'),
        alts: [
          alt('Divide only 26 by 2: 13/50', 'Divide solo 26 entre 2: 13/50', 'Divide both numerator and denominator by 2 to keep the value unchanged.', 'Divide numerador y denominador entre 2 para conservar el valor.'),
          alt('Use Grade 12 total 40 as denominator: 26/40', 'Usa el total de Grado 12 (40) abajo: 26/40', '26/40 is P(Studio | Grade 12), reversing the condition.', '26/40 es P(Taller | Grado 12), invirtiendo la condición.'),
        ],
      },
    ],
    check: {
      math: '36 + 24 = 60, 24 + 26 = 50, 26/50 = 13/25',
      why: L('Row and column totals both check out, and 26/50 = 13/25 = 0.52.', 'Tanto la fila como la columna cuadran, y 26/50 = 13/25 = 0.52.'),
    },
    answer: L('13/25 (or 0.52)', '13/25 (o 0.52)'),
  },
]

const GAME182: Example[] = [
  {
    title: L('Round 1: find p = P(Pass | Reviewed) from the table', 'Ronda 1: halla p = P(Aprobó | Repasó) en la tabla'),
    start: '(36 + 12) · p = 36',
    scene: T182_GAME({ row: 0 }),
    steps: [
      {
        op: 'evaluate',
        do: L('Sum the Reviewed row total: 36 + 12 = 48', 'Suma el total de la fila Repasó: 36 + 12 = 48'),
        focus: '(36 + 12)',
        parts: ['(36 + 12)', 'p', '36'],
        math: '48 · p = 36',
        why: L('Conditional on Reviewed, only the 36 + 12 = 48 students who reviewed form the denominator.', 'Condicionado a Repasó, solo los 36 + 12 = 48 estudiantes que repasaron forman el denominador.'),
        alts: [
          alt('Isolate p before adding the row', 'Despeja p antes de sumar la fila', 'First add 36 + 12 = 48 so you know the exact Reviewed row total.', 'Primero suma 36 + 12 = 48 para conocer el total exacto de la fila Repasó.'),
          alt('Divide 36 by the grand total 80', 'Divide 36 entre el total general 80', '"Given Reviewed" locks onto the Reviewed row (36 + 12), never all 80 students.', '«Dado que repasó» se enfoca en la fila Repasó (36 + 12), nunca en los 80 estudiantes.'),
        ],
      },
      {
        op: 'both',
        do: L('Divide both sides by 48 and reduce 36/48', 'Divide ambos lados entre 48 y simplifica 36/48'),
        sym: '÷48',
        focus: '48',
        parts: ['48', 'p', '36'],
        math: 'p = 3/4',
        why: L('Dividing by the Reviewed total 48 gives 36/48 = 3/4 = 0.75.', 'Dividir entre el total de Repasó (48) da 36/48 = 3/4 = 0.75.'),
        alts: [
          alt('Divide by p', 'Divide entre p', 'Keep p isolated on the left; divide both sides by the row total 48.', 'Deja p sola en la izquierda; divide ambos lados entre el total de fila 48.'),
          alt('Divide both sides by 36', 'Divide ambos lados entre 36', 'Dividing by 36 inverts the ratio to 48/36; divide by the row total 48.', 'Dividir entre 36 invierte la razón a 48/36; divide entre el total de fila 48.'),
        ],
      },
    ],
    check: {
      math: '48 · (3/4) = 36',
      why: L('3/4 of the 48 reviewed students equals 36 who passed.', '3/4 de los 48 estudiantes que repasaron son los 36 que aprobaron.'),
    },
    answer: L('P(Pass | Reviewed) = 3/4 (or 0.75)', 'P(Aprobó | Repasó) = 3/4 (o 0.75)'),
  },
  {
    title: L('Round 2: find p = P(Not reviewed | Fail) from the table', 'Ronda 2: halla p = P(No repasó | Reprobó) en la tabla'),
    start: '(12 + 18) · p = 18',
    scene: T182_GAME({ col: 2 }),
    steps: [
      {
        op: 'evaluate',
        do: L('Sum the Fail column total: 12 + 18 = 30', 'Suma el total de la columna Reprobó: 12 + 18 = 30'),
        focus: '(12 + 18)',
        parts: ['(12 + 18)', 'p', '18'],
        math: '30 · p = 18',
        why: L('Conditional on Fail, only the 12 + 18 = 30 students in the Fail column stay in the pool.', 'Condicionado a Reprobó, solo los 12 + 18 = 30 estudiantes de esa columna quedan en el universo.'),
        alts: [
          alt('Solve for p before summing the column', 'Despeja p antes de sumar la columna', 'First add 12 + 18 = 30 to find the Fail column denominator.', 'Primero suma 12 + 18 = 30 para hallar el denominador de la columna Reprobó.'),
          alt('Divide 18 by the Not reviewed row total 32', 'Divide 18 entre el total de No repasó 32', '18/32 computes P(Fail | Not reviewed), reversing the given condition.', '18/32 calcula P(Reprobó | No repasó), invirtiendo la condición dada.'),
        ],
      },
      {
        op: 'both',
        do: L('Divide both sides by 30 and reduce 18/30', 'Divide ambos lados entre 30 y simplifica 18/30'),
        sym: '÷30',
        focus: '30',
        parts: ['30', 'p', '18'],
        math: 'p = 3/5',
        why: L('Dividing by the Fail column total 30 gives 18/30 = 3/5 = 0.60.', 'Dividir entre el total de Reprobó (30) da 18/30 = 3/5 = 0.60.'),
        alts: [
          alt('Divide by p', 'Divide entre p', 'Leave p alone on the left and divide both sides by the column total 30.', 'Deja p sola en la izquierda y divide ambos lados entre el total de columna 30.'),
          alt('Divide both sides by 18', 'Divide ambos lados entre 18', 'Dividing by 18 inverts the fraction to 30/18; divide by the column total 30.', 'Dividir entre 18 invierte la fracción a 30/18; divide entre el total de columna 30.'),
        ],
      },
    ],
    check: {
      math: '30 · (3/5) = 18',
      why: L('3/5 of the 30 students who failed equals the 18 who did not review.', '3/5 de los 30 estudiantes que reprobaron son los 18 que no repasaron.'),
    },
    answer: L('P(Not reviewed | Fail) = 3/5 (or 0.60)', 'P(No repasó | Reprobó) = 3/5 (o 0.60)'),
  },
]

const LESSON_18_2: Lesson = {
  id: '18.2',
  unitId: 'u18',
  title: L('Two-Way Tables & Conditional Probability', 'Tablas de doble entrada y probabilidad condicional'),
  objective: L(
    'Compute joint, marginal, and conditional probabilities from two-way frequency tables by identifying the correct restricted denominator.',
    'Calcula probabilidades conjuntas, marginales y condicionales en tablas de doble entrada identificando el denominador restringido correcto.',
  ),
  minutes: 14,
  skill: 'conditional-two-way',
  teach: [
    L(
      'A two-way frequency table organizes counts across two categorical variables at once—one in rows and one in columns. Interior cells hold joint counts (items in both categories), edges hold row totals and column totals (marginal counts), and the bottom-right cell shows the grand total. When selecting from everyone in the table, divide by the grand total: if 18 of 100 students both bike and live nearby, the joint probability is 18/100 = 9/50.',
      'Una tabla de doble entrada organiza conteos según dos variables categóricas a la vez: una en filas y otra en columnas. Las celdas interiores guardan conteos conjuntos (elementos en ambas categorías), los bordes muestran totales de fila y columna (marginales), y la esquina inferior derecha da el total general. Al elegir entre todos los de la tabla, divide entre el total general: si 18 de 100 estudiantes van en bici y viven cerca, la conjunta es 18/100 = 9/50.',
    ),
    L(
      'A conditional probability, written P(A | B) ("A given B"), shrinks your universe to only the outcomes already in Group B. Instead of the grand total, lock onto Group B’s row total or column total as the denominator, and put the overlap cell inside that row or column on top. Order matters sharply: P(A | B) and P(B | A) share the same overlap numerator, yet divide by completely different edge totals.',
      'Una probabilidad condicional, escrita P(A | B) («A dado B»), reduce tu universo solo a los casos que ya están en el Grupo B. En vez del total general, usa el total de la fila o columna del Grupo B como denominador y coloca arriba la celda compartida de esa fila o columna. El orden importa mucho: P(A | B) y P(B | A) comparten el mismo numerador, pero dividen entre totales de borde distintos.',
    ),
    L(
      'Conditional probability in two-way tables is the top SAT probability format, and it rarely prints |. Instead, spot restriction cues: "If a student chosen at random is in Group B...", "Of the residents who voted yes...", or "Given a device passed...". Whatever group follows those cues becomes your denominator. When a table omits cells, reconstruct them from row and column totals before dividing.',
      'La probabilidad condicional en tablas es el formato más común de probabilidad en el SAT y rara vez muestra |. Busca pistas de restricción: «Si un estudiante elegido al azar está en el Grupo B...», «De los residentes que votaron sí...» o «Dado que un equipo aprobó...». Ese grupo se vuelve tu denominador. Si faltan celdas, calcúlalas con los totales de fila y columna antes de dividir.',
    ),
  ],
  visuals: [
    {
      after: 0,
      graphic: {
        kind: 'scene',
        title: L('Grand total vs. restricted row total in a two-way table', 'Total general frente al total de fila restringido en una tabla'),
        frames: [
          {
            scene: {
              kind: 'table',
              head: [L('Group', 'Grupo'), L('Pass', 'Aprobó'), L('Fail', 'Reprobó'), L('Total', 'Total')],
              rows: [
                [L('Reviewed', 'Repasó'), '36', '9', '45'],
                [L('Skipped', 'No repasó'), '15', '15', '30'],
                [L('Total', 'Total'), '51', '24', '75'],
              ],
              focus: { row: 2 },
            },
            caption: L('Unconditional ("from all 75 students"): denominator is the grand total 75.', 'Sin condición («de los 75 estudiantes»): el denominador es el total general 75.'),
          },
          {
            scene: {
              kind: 'table',
              head: [L('Group', 'Grupo'), L('Pass', 'Aprobó'), L('Fail', 'Reprobó'), L('Total', 'Total')],
              rows: [
                [L('Reviewed', 'Repasó'), '36', '9', '45'],
                [L('Skipped', 'No repasó'), '15', '15', '30'],
                [L('Total', 'Total'), '51', '24', '75'],
              ],
              focus: { row: 0 },
            },
            caption: L('Conditional ("given Reviewed"): lock onto row 1, shrinking the denominator to 45.', 'Condicional («dado que repasó»): enfoca la fila 1, bajando el denominador a 45.'),
          },
        ],
      },
    },
    {
      after: 1,
      graphic: {
        kind: 'compare',
        title: L('Joint probability vs. conditional probability', 'Probabilidad conjunta frente a probabilidad condicional'),
        cols: [
          {
            heading: L('Joint: from everyone', 'Conjunta: de todos'),
            tone: 'accent2',
            steps: [
              { parts: ['P(A ∩ B)', '36/75'], note: L('Denominator = grand total (75)', 'Denominador = total general (75)') },
              { parts: ['P(A ∩ B)', '12/25'], badge: { tone: 'info', text: L('Equals 0.48', 'Equivale a 0.48') } },
            ],
            footer: L('All 75 students can be selected.', 'Cualquiera de los 75 puede salir.'),
          },
          {
            heading: L('Conditional: given Reviewed', 'Condicional: dado que repasó'),
            tone: 'good',
            steps: [
              { parts: ['P(A | B)', '36/45'], note: L('Denominator = Reviewed row (45)', 'Denominador = fila Repasó (45)') },
              { parts: ['P(A | B)', '4/5'], badge: { tone: 'good', text: L('Equals 0.80', 'Equivale a 0.80') } },
            ],
            footer: L('Only the 45 reviewers stay in the pool.', 'Solo quedan los 45 que repasaron.'),
          },
        ],
      },
    },
  ],
  keyPoints: [
    {
      label: L('Restricted denominator', 'Denominador restringido'),
      text: L('Joint probability divides by the grand total; conditional probability P(A | B) divides by Group B’s row or column total.', 'La probabilidad conjunta divide entre el total general; P(A | B) divide entre el total de fila o columna del Grupo B.'),
    },
    {
      label: L('Wording triggers', 'Pistas verbales'),
      text: L('Phrases like "of the...", "given...", or "if a randomly selected item is in..." always name the denominator group.', 'Frases como «de los...», «dado que...» o «si un elemento elegido está en...» nombran siempre el grupo del denominador.'),
    },
    {
      label: L('Order matters', 'El orden importa'),
      text: L('P(A | B) and P(B | A) use the same overlap cell on top, but completely different totals underneath.', 'P(A | B) y P(B | A) usan la misma celda compartida arriba, pero totales distintos abajo.'),
    },
    {
      label: L('Complete missing cells', 'Completa celdas faltantes'),
      text: L('When a table leaves blanks, subtract from row and column totals to fill them before dividing.', 'Cuando faltan datos en la tabla, resta de los totales de fila y columna antes de dividir.'),
    },
  ],
  watchOut: L(
    'Never default to the grand total on a conditional prompt! In a table of 75 students where 45 reviewed and 36 of them passed, "If a student who reviewed is chosen, what is the probability they passed?" is 36/45 = 4/5, NOT 36/75 = 12/25.',
    '¡Nunca uses por reflejo el total general en una pregunta condicional! En una tabla de 75 estudiantes donde 45 repasaron y 36 de ellos aprobaron, «Si se elige a alguien que repasó, ¿cuál es la probabilidad de que aprobara?» es 36/45 = 4/5, NO 36/75 = 12/25.',
  ),
  callout: L(
    'In conditional probability, the "given" group becomes your entire universe—its row or column total is always the denominator.',
    'En probabilidad condicional, el grupo «dado» se vuelve todo tu universo: su total de fila o columna es siempre el denominador.',
  ),
  examples: EX182,
  figure: {
    scene: T182_SLEEP({ row: 0 }),
    caption: L(
      'Highlighting the Exercise row shrinks the sample space from 120 patients to 72, giving P(Good sleep | Exercise) = 54/72 = 3/4.',
      'Resaltar la fila Ejercicio reduce el espacio muestral de 120 pacientes a 72, dando P(Buen sueño | Ejercicio) = 54/72 = 3/4.',
    ),
  },
  interactive: {
    kind: 'steps',
    goal: L(
      'Use the 80-student two-way table to compute P(Pass | Reviewed) in Round 1 and P(Not reviewed | Fail) in Round 2.',
      'Usa la tabla de doble entrada de 80 estudiantes para calcular P(Aprobó | Repasó) en la Ronda 1 y P(No repasó | Reprobó) en la Ronda 2.',
    ),
    hint: L(
      'First sum the two cells in the highlighted row or column to get the restricted denominator, then divide both sides by that total.',
      'Primero suma las dos celdas de la fila o columna resaltada para hallar el denominador restringido, luego divide ambos lados entre ese total.',
    ),
    params: { examples: GAME182 },
  },
  quiz: quiz('18.2', 'conditional-two-way', [
    {
      q: [
        'A two-way table of 100 shoppers shows 40 bought online (30 used a coupon, 10 did not) and 60 shopped in-store (24 used a coupon, 36 did not). If an online shopper is chosen at random, what is the probability they used a coupon?',
        'Una tabla de 100 compradores muestra 40 compras en línea (30 con cupón, 10 sin cupón) y 60 en tienda (24 con cupón, 36 sin cupón). Si se elige al azar a alguien que compró en línea, ¿cuál es la probabilidad de que usara cupón?',
      ],
      choices: ['3/10', '5/9', '3/4', '2/5'],
      answer: 2,
      why: [
        'Restrict to the 40 online shoppers: 30 used a coupon, so 30/40 = 3/4.',
        'Restringe a los 40 compradores en línea: 30 usaron cupón, así que 30/40 = 3/4.',
      ],
    },
    {
      q: [
        'Using the same 100 shoppers (30 online with coupon, 10 online no coupon, 24 in-store with coupon, 36 in-store no coupon), if a shopper who used a coupon is chosen at random, what is the probability they shopped in-store?',
        'Con los mismos 100 compradores (30 en línea con cupón, 10 en línea sin cupón, 24 en tienda con cupón, 36 en tienda sin cupón), si se elige al azar a alguien que usó cupón, ¿cuál es la probabilidad de que comprara en tienda?',
      ],
      choices: ['4/9', '2/5', '6/25', '5/9'],
      answer: 0,
      why: [
        'Restrict to the coupon column: 30 + 24 = 54 total coupon users, of whom 24 shopped in-store, so 24/54 = 4/9.',
        'Restringe a la columna de cupón: 30 + 24 = 54 usuarios con cupón, de los cuales 24 compraron en tienda, así que 24/54 = 4/9.',
      ],
    },
    {
      q: [
        'In a table of 200 athletes (80 varsity, 120 junior varsity), 60 varsity and 50 junior varsity athletes train in the morning. Which statement explains why P(Morning | Varsity) differs from joint P(Morning ∩ Varsity)?',
        'En una tabla de 200 atletas (80 titulares, 120 suplentes), 60 titulares y 50 suplentes entrenan en la mañana. ¿Qué enunciado explica por qué P(Mañana | Titular) difiere de la conjunta P(Mañana ∩ Titular)?',
      ],
      choices: [
        [
          'Conditional uses all 110 morning athletes as its denominator, while joint uses 200.',
          'La condicional usa a los 110 atletas de mañana como denominador, mientras la conjunta usa 200.',
        ],
        [
          'Conditional adds 60 and 80 first, while joint multiplies 60 by 80.',
          'La condicional suma 60 y 80 primero, mientras la conjunta multiplica 60 por 80.',
        ],
        [
          'Conditional uses the grand total 200 as its denominator, while joint uses 80.',
          'La condicional usa el total general 200 como denominador, mientras la conjunta usa 80.',
        ],
        [
          'Conditional restricts the denominator to the 80 varsity athletes, while joint uses 200.',
          'La condicional restringe el denominador a los 80 atletas titulares, mientras la conjunta usa 200.',
        ],
      ],
      answer: 3,
      why: [
        'Conditional P(Morning | Varsity) = 60/80 = 3/4 divides by the 80 varsity athletes, whereas joint = 60/200 = 3/10 divides by all 200.',
        'La condicional P(Mañana | Titular) = 60/80 = 3/4 divide entre los 80 titulares, mientras la conjunta = 60/200 = 3/10 divide entre los 200.',
      ],
    },
    {
      q: [
        'Of 90 commuters, 54 take the bus and 36 drive. Exactly 36 bus riders arrive on time, and 60 commuters total arrive on time. If a commuter who drives is chosen at random, what is the probability they arrive on time?',
        'De 90 viajeros, 54 toman autobús y 36 conducen. Exactamente 36 en autobús llegan a tiempo, y 60 viajeros en total llegan a tiempo. Si se elige al azar a alguien que conduce, ¿cuál es la probabilidad de que llegue a tiempo?',
      ],
      choices: ['2/5', '2/3', '4/15', '1/3'],
      answer: 1,
      why: [
        'Drivers on time = 60 − 36 = 24. Out of 36 drivers, 24/36 = 2/3.',
        'Conductores a tiempo = 60 − 36 = 24. De 36 conductores, 24/36 = 2/3.',
      ],
    },
    {
      q: [
        'A shelter tracks 150 pets: 85 dogs (55 adopted, 30 waiting) and 65 cats (45 adopted, 20 waiting). If an adopted pet is chosen at random, what is the probability it is a cat?',
        'Un refugio registra 150 mascotas: 85 perros (55 adoptados, 30 esperando) y 65 gatos (45 adoptados, 20 esperando). Si se elige al azar una mascota adoptada, ¿cuál es la probabilidad de que sea gato?',
      ],
      choices: ['9/13', '3/10', '9/20', '11/20'],
      answer: 2,
      why: [
        'Restrict to adopted pets: 55 + 45 = 100 adopted in total, and 45 are cats, so 45/100 = 9/20.',
        'Restringe a mascotas adoptadas: 55 + 45 = 100 adoptadas en total, y 45 son gatos, así que 45/100 = 9/20.',
      ],
    },
  ]),
}

/* ============================================================================
 * 18.3 — Random Samples, Population Estimates & Margin of Error
 * ========================================================================== */

const NL183_POLL = (showInterval: boolean): Scene => ({
  kind: 'numberline',
  min: 48,
  max: 68,
  step: 2,
  ...(showInterval
    ? {
        shade: [{ from: 54, to: 62, tone: 'good' }],
        points: [
          { v: 54, label: '54%', tone: 'good' },
          { v: 58, label: '58%', tone: 'accent' },
          { v: 62, label: '62%', tone: 'good' },
        ],
        hops: [
          { from: 58, to: 54, label: '−4%' },
          { from: 58, to: 62, label: '+4%' },
        ],
        spans: [{ from: 54, to: 62, label: L('Plausible: 54% to 62%', 'Plausible: 54% a 62%') }],
      }
    : {
        points: [{ v: 58, label: '58%', tone: 'accent' }],
      }),
})

const EX183: Example[] = [
  {
    title: L('Scale a random sample to estimate a school population', 'Escala una muestra aleatoria para estimar una población escolar'),
    start: 'x = (96/150) × 1200',
    scene: {
      kind: 'bar',
      bars: [
        {
          label: L('Random sample (150)', 'Muestra aleatoria (150)'),
          parts: [
            { label: L('Digital: 96', 'Digital: 96'), size: 96, tone: 'accent' },
            { label: L('Print: 54', 'Impreso: 54'), size: 54, tone: 'accent2' },
          ],
        },
      ],
      total: { size: 150, label: 'n = 150' },
    },
    steps: [
      {
        op: 'rewrite',
        do: L('Reduce the sample proportion 96/150 by dividing by 6', 'Simplifica la proporción muestral 96/150 dividiendo entre 6'),
        focus: '96/150',
        math: 'x = (16/25) × 1200',
        why: L('96 ÷ 6 = 16 and 150 ÷ 6 = 25, giving an easier fraction to scale.', '96 ÷ 6 = 16 y 150 ÷ 6 = 25, dando una fracción más cómoda de escalar.'),
        alts: [
          alt('Invert the ratio to 150/96', 'Invierte la razón a 150/96', 'Putting 150 on top makes the estimate bigger than the whole 1200-student school.', 'Poner 150 arriba hace la estimación mayor que los 1200 estudiantes de la escuela.'),
          alt('Use 54/150 instead', 'Usa 54/150 en su lugar', '54 is the print-textbook count, not the 96 who prefer digital.', '54 son quienes prefieren impreso, no los 96 que prefieren digital.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Convert 16/25 to the decimal 0.64', 'Convierte 16/25 al decimal 0.64'),
        focus: '16/25',
        math: 'x = 0.64 × 1200',
        why: L('Multiply top and bottom by 4: 16/25 = 64/100 = 0.64, or 64%.', 'Multiplica arriba y abajo por 4: 16/25 = 64/100 = 0.64, es decir, 64%.'),
        scene: {
          kind: 'bar',
          bars: [
            {
              label: L('Sample rate', 'Tasa muestral'),
              parts: [
                { label: '64%', size: 64, tone: 'accent' },
                { label: '36%', size: 36, tone: 'accent2' },
              ],
            },
          ],
          total: { size: 100, label: '0.64 + 0.36 = 1' },
        },
        alts: [
          alt('Write 16/25 as 0.16', 'Escribe 16/25 como 0.16', '0.16 is 16/100; because the denominator is 25, multiply 16 by 4 to get 0.64.', '0.16 es 16/100; como el denominador es 25, multiplica 16 por 4 para obtener 0.64.'),
          alt('Stop at 0.64 without scaling', 'Detente en 0.64 sin escalar', 'The question asks for the estimated student count out of 1200, not the proportion.', 'La pregunta pide el conteo estimado de estudiantes de 1200, no la proporción.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Multiply 0.64 × 1200', 'Multiplica 0.64 × 1200'),
        focus: '0.64 × 1200',
        math: 'x = 768',
        why: L('Because the 150 students were randomly chosen from all 1200, 0.64 × 1200 = 768 is the best school-wide estimate.', 'Como los 150 fueron elegidos al azar entre los 1200, 0.64 × 1200 = 768 es la mejor estimación escolar.'),
        scene: {
          kind: 'bar',
          bars: [
            {
              label: L('Estimated school (1200)', 'Escuela estimada (1200)'),
              parts: [
                { label: L('Digital: 768', 'Digital: 768'), size: 768, tone: 'good' },
                { label: L('Print: 432', 'Impreso: 432'), size: 432, tone: 'accent2' },
              ],
            },
          ],
          total: { size: 1200, label: 'N = 1200' },
        },
        alts: [
          alt('Divide 1200 by 0.64', 'Divide 1200 entre 0.64', 'Dividing by 0.64 gives 1875, larger than the entire 1200-student school.', 'Dividir entre 0.64 da 1875, más grande que toda la escuela de 1200 estudiantes.'),
          alt('Add 96 + 1200', 'Suma 96 + 1200', 'Proportions scale by multiplication, not addition.', 'Las proporciones se escalan multiplicando, no sumando.'),
        ],
      },
    ],
    check: {
      math: '768/1200 = 0.64, 96/150 = 0.64',
      why: L('Both ratios equal 0.64 (64%), confirming the population estimate scales proportionally.', 'Ambas razones valen 0.64 (64%), confirmando el escalado proporcional.'),
    },
    answer: L('768 students', '768 estudiantes'),
  },
  {
    title: L('Plausible voter count from 65% ± 3% in a city of 8000 voters', 'Conteo plausible de votantes desde 65% ± 3% en una ciudad de 8000'),
    start: 'a = 65% − 3%, b = 65% + 3%',
    scene: {
      kind: 'numberline',
      min: 58,
      max: 72,
      step: 2,
      points: [{ v: 65, label: '65%', tone: 'accent' }],
    },
    steps: [
      {
        op: 'evaluate',
        do: L('Subtract and add the 3% margin of error', 'Resta y suma el margen de error de 3%'),
        focus: '65% − 3%',
        math: 'a = 62%, b = 68%',
        why: L('The plausible true percentage of city voters in favor runs from 62% to 68%.', 'El porcentaje real plausible de votantes a favor va de 62% a 68%.'),
        scene: {
          kind: 'numberline',
          min: 58,
          max: 72,
          step: 2,
          shade: [{ from: 62, to: 68, tone: 'good' }],
          points: [
            { v: 62, label: '62%', tone: 'good' },
            { v: 65, label: '65%', tone: 'accent' },
            { v: 68, label: '68%', tone: 'good' },
          ],
          hops: [
            { from: 65, to: 62, label: '−3%' },
            { from: 65, to: 68, label: '+3%' },
          ],
        },
        alts: [
          alt('Take 3% of 65% instead of 3 percentage points', 'Calcula 3% de 65% en vez de 3 puntos porcentuales', 'A survey margin of error of 3% adds and subtracts 3 percentage points directly.', 'Un margen de error de 3% suma y resta 3 puntos porcentuales directamente.'),
          alt('Keep only the center 65%', 'Quédate solo con el centro 65%', 'The margin of error turns a point estimate into a plausible interval.', 'El margen de error convierte una estimación puntual en un intervalo plausible.'),
        ],
      },
      {
        op: 'substitute',
        do: L('Convert both percentages to decimals and multiply by 8000', 'Convierte ambos porcentajes a decimales y multiplica por 8000'),
        focus: '62%',
        math: 'L = 0.62 × 8000, U = 0.68 × 8000',
        why: L('Scale both endpoints to the full city population of 8000 voters.', 'Escala ambos extremos a toda la población de 8000 votantes.'),
        alts: [
          alt('Multiply by the sample size 400', 'Multiplica por el tamaño de muestra 400', '400 is the sample size; the question asks for city-wide voter counts out of 8000.', '400 es el tamaño de muestra; la pregunta pide votantes en la ciudad de 8000.'),
          alt('Multiply by 62 and 68 without converting %', 'Multiplica por 62 y 68 sin convertir %', '62% means 0.62; multiplying by 62 makes the numbers 100 times too large.', '62% significa 0.62; multiplicar por 62 hace los números 100 veces mayores.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Compute the lower and upper voter counts', 'Calcula los conteos inferior y superior de votantes'),
        focus: '0.62 × 8000',
        math: 'L = 4960, U = 5440',
        why: L('0.62 × 8000 = 4960 and 0.68 × 8000 = 5440 bracket the plausible city totals.', '0.62 × 8000 = 4960 y 0.68 × 8000 = 5440 acotan los totales plausibles de la ciudad.'),
        scene: {
          kind: 'numberline',
          min: 4600,
          max: 5800,
          step: 200,
          shade: [{ from: 4960, to: 5440, tone: 'good' }],
          points: [
            { v: 4960, label: '4960', tone: 'good' },
            { v: 5200, label: '5200', tone: 'accent' },
            { v: 5440, label: '5440', tone: 'good' },
          ],
        },
        alts: [
          alt('Subtract and add 3 voters to 5200: 5197 to 5203', 'Resta y suma 3 votantes a 5200: 5197 a 5203', '3% of 8000 is 240 voters, not 3 individual voters.', '3% de 8000 son 240 votantes, no 3 votantes individuales.'),
          alt('Compute 0.62 × 8000 as 4800', 'Calcula 0.62 × 8000 como 4800', '0.60 × 8000 = 4800, plus 0.02 × 8000 = 160 gives 4960.', '0.60 × 8000 = 4800, más 0.02 × 8000 = 160 da 4960.'),
        ],
      },
    ],
    check: {
      math: '0.65 × 8000 = 5200, 0.03 × 8000 = 240, 5200 − 240 = 4960, 5200 + 240 = 5440',
      why: L('Center 5200 minus or plus 240 voters confirms 4960 to 5440.', 'El centro 5200 menos o más 240 votantes confirma de 4960 a 5440.'),
    },
    answer: L('Between 4960 and 5440 voters', 'Entre 4960 y 5440 votantes'),
  },
  {
    title: L('Compare Poll A (n = 100, 52% ± 10%) and Poll B (n = 400, 55% ± 5%)', 'Compara Encuesta A (n = 100, 52% ± 10%) y Encuesta B (n = 400, 55% ± 5%)'),
    start: 'L = 55 − 5, U = 55 + 5',
    scene: {
      kind: 'numberline',
      min: 40,
      max: 66,
      step: 2,
      shade: [{ from: 42, to: 62, tone: 'accent2' }],
      points: [
        { v: 42, label: '42%', tone: 'accent2' },
        { v: 52, label: '52%', tone: 'accent2' },
        { v: 62, label: '62%', tone: 'accent2' },
      ],
    },
    steps: [
      {
        op: 'evaluate',
        do: L('Compute Poll B’s plausible endpoints: 55 − 5 and 55 + 5', 'Calcula los extremos plausibles de la Encuesta B: 55 − 5 y 55 + 5'),
        focus: '55 − 5',
        math: 'L = 50, U = 60',
        why: L('Poll B’s larger random sample (400) narrows the plausible percentages to 50%–60%.', 'La muestra aleatoria mayor de la Encuesta B (400) estrecha los porcentajes plausibles a 50%–60%.'),
        scene: {
          kind: 'numberline',
          min: 40,
          max: 66,
          step: 2,
          shade: [
            { from: 42, to: 62, tone: 'accent2' },
            { from: 50, to: 60, tone: 'good' },
          ],
          points: [
            { v: 50, label: '50%', tone: 'good' },
            { v: 55, label: '55%', tone: 'accent' },
            { v: 60, label: '60%', tone: 'good' },
          ],
        },
        alts: [
          alt('Use Poll A’s margin of 10: 45 to 65', 'Usa el margen de 10 de A: 45 a 65', 'Poll B has a smaller margin of error (5%) because it surveyed 400 residents.', 'La Encuesta B tiene menor margen de error (5%) porque encuestó a 400 residentes.'),
          alt('Say 55% is the only plausible value', 'Di que 55% es el único valor plausible', 'Every percentage from 50% to 60% stays plausible under a 5% margin of error.', 'Todo porcentaje de 50% a 60% es plausible con un margen de error de 5%.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Find the total width of Poll B’s interval: U − L', 'Halla el ancho total del intervalo de B: U − L'),
        focus: 'U = 60',
        math: '60 − 50 = 10',
        why: L('An interval of ±5% spans 2 × 5 = 10 percentage points from end to end.', 'Un intervalo de ±5% abarca 2 × 5 = 10 puntos porcentuales de extremo a extremo.'),
        alts: [
          alt('Report the width as 5', 'Reporta el ancho como 5', '5 is only half the interval (center to one edge); total width is 60 − 50 = 10.', '5 es solo la mitad del intervalo (del centro a un borde); el ancho total es 60 − 50 = 10.'),
          alt('Add the endpoints: 60 + 50 = 110', 'Suma los extremos: 60 + 50 = 110', 'Width is the distance between upper and lower bounds, found by subtracting.', 'El ancho es la distancia entre el límite superior e inferior, hallada restando.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Compare Poll B’s width (10) to Poll A’s width (62 − 42 = 20)', 'Compara el ancho de B (10) con el de A (62 − 42 = 20)'),
        focus: '10',
        math: '10/20 = 1/2',
        why: L('Quadrupling random sample size from 100 to 400 shrinks the margin of error by a factor of √4 = 2 (half as wide).', 'Cuadruplicar la muestra aleatoria de 100 a 400 reduce el margen de error por √4 = 2 (la mitad de ancho).'),
        scene: {
          kind: 'bar',
          bars: [
            { label: L('Poll A (n = 100)', 'Encuesta A (n = 100)'), parts: [{ label: L('Width 20%', 'Ancho 20%'), size: 20, tone: 'accent2' }] },
            { label: L('Poll B (n = 400)', 'Encuesta B (n = 400)'), parts: [{ label: L('Width 10%', 'Ancho 10%'), size: 10, tone: 'good' }] },
          ],
          total: { size: 20, label: L('4× sample → 1/2 width', '4× muestra → 1/2 ancho') },
        },
        alts: [
          alt('Expect 4× sample size to cut width to 1/4', 'Espera que 4× muestra reduzca el ancho a 1/4', 'Margin of error shrinks with 1/√n, so 4× sample size divides width by √4 = 2, not 4.', 'El margen de error baja con 1/√n, así que 4× muestra divide el ancho entre √4 = 2, no 4.'),
          alt('Expect larger sample to make margin larger', 'Espera que una muestra mayor aumente el margen', 'More random observations reduce sampling noise and narrow the interval.', 'Más observaciones aleatorias reducen el ruido muestral y estrechan el intervalo.'),
        ],
      },
    ],
    check: {
      math: '55 − 5 = 50, 55 + 5 = 60, 400/100 = 4',
      why: L('Poll B spans 50% to 60% (width 10), exactly half of Poll A’s 42% to 62% (width 20).', 'La Encuesta B va de 50% a 60% (ancho 10), exactamente la mitad del 42% a 62% de A (ancho 20).'),
    },
    answer: L('50% to 60% (half Poll A’s width because n is 4 times larger)', '50% a 60% (la mitad del ancho de A porque n es 4 veces mayor)'),
  },
]

const LESSON_18_3: Lesson = {
  id: '18.3',
  unitId: 'u18',
  title: L('Random Samples, Population Estimates & Margin of Error', 'Muestras aleatorias, estimaciones poblacionales y margen de error'),
  objective: L(
    'Estimate population totals from random samples, construct plausible intervals using margin of error, and identify representative sampling designs.',
    'Estima totales poblacionales a partir de muestras aleatorias, construye intervalos plausibles con el margen de error e identifica diseños de muestreo representativos.',
  ),
  minutes: 13,
  skill: 'sampling-margin-error',
  teach: [
    L(
      'Surveying every member of a town or school is slow and costly, so statisticians draw a random sample where every member of the target population has an equal chance of selection. Using sample proportion k/n (favorable count divided by sample size), estimate the total in a population of size N by multiplying: (k/n) × N. If 116 of 200 randomly selected voters favor a park (116/200 = 0.58), the best estimate for 5000 voters is 0.58 × 5000 = 2900.',
      'Encuestar a cada miembro de una ciudad o escuela es lento y costoso, así que se toma una muestra aleatoria donde todos en la población objetivo tienen igual probabilidad de salir. Con la proporción muestral k/n (favorables entre muestra), estimas el total en una población N multiplicando: (k/n) × N. Si 116 de 200 votantes elegidos al azar apoyan un parque (116/200 = 0.58), la mejor estimación para 5000 votantes es 0.58 × 5000 = 2900.',
    ),
    L(
      'Because another random sample would land slightly differently, surveys report a margin of error (ME). Subtracting and adding ME forms the plausible interval [p − ME, p + ME] for the true population value. With 58% support and a 4% margin of error, 58% − 4% = 54%, and 58% + 4% = 62%, so any true support from 54% to 62% is plausible. Taking a larger random sample reduces variability and shrinks the margin of error.',
      'Como otra muestra aleatoria variaría un poco, las encuestas reportan un margen de error (ME). Restar y sumar ME forma el intervalo plausible [p − ME, p + ME] para el valor real poblacional. Con 58% de apoyo y un margen de error de 4%, 58% − 4% = 54%, y 58% + 4% = 62%, así que todo apoyo real entre 54% y 62% es plausible. Una muestra aleatoria mayor reduce la variabilidad y achica el margen de error.',
    ),
    L(
      'Two SAT traps recur constantly. First, generalize only to the exact sampled population: a random sample of grade 10 students at one school estimates that school’s grade 10 students, never all students nationwide—and convenience or voluntary samples introduce bias. Second, a margin of error brackets the true population parameter; it never guarantees every individual lies inside the interval, nor can it fix a biased sample.',
      'Dos trampas del SAT se repiten siempre. Primero, generaliza solo a la población exacta muestreada: una muestra aleatoria de grado 10 de una escuela estima al grado 10 de esa escuela, nunca a todo el país, y las muestras voluntarias o de conveniencia meten sesgo. Segundo, el margen de error acota el parámetro poblacional real; nunca garantiza que cada individuo caiga dentro ni corrige una muestra sesgada.',
    ),
  ],
  visuals: [
    {
      after: 0,
      graphic: {
        kind: 'scene',
        title: L('Building the plausible interval from 58% ± 4%', 'Construir el intervalo plausible a partir de 58% ± 4%'),
        frames: [
          {
            scene: NL183_POLL(false),
            caption: L('Start at the single sample estimate: 58%.', 'Empieza en la estimación puntual de la muestra: 58%.'),
          },
          {
            scene: NL183_POLL(true),
            caption: L('Step 4% each way: 58% − 4% = 54%, and 58% + 4% = 62%.', 'Avanza 4% a cada lado: 58% − 4% = 54%, y 58% + 4% = 62%.'),
          },
        ],
      },
    },
    {
      after: 1,
      graphic: {
        kind: 'compare',
        title: L('Representative random sample vs. biased sample', 'Muestra aleatoria representativa frente a muestra sesgada'),
        cols: [
          {
            heading: L('Valid random sample', 'Muestra aleatoria válida'),
            tone: 'good',
            steps: [
              { parts: ['200 / 5000'], note: L('Randomly drawn from all 5000 town voters', 'Elegidos al azar de los 5000 votantes') },
              { parts: ['58% ± 4%'], note: L('Plausible range: 54% to 62%', 'Rango plausible: 54% a 62%'), badge: { tone: 'good', text: L('Generalizes to town', 'Generaliza al pueblo') } },
            ],
            footer: L('Larger random n shrinks margin of error.', 'Un n aleatorio mayor reduce el margen de error.'),
          },
          {
            heading: L('Biased convenience sample', 'Muestra sesgada de conveniencia'),
            tone: 'bad',
            steps: [
              { parts: ['200 / 5000'], note: L('Asked only visitors walking in the park', 'Solo se preguntó a visitantes del parque') },
              { parts: ['58% ± 4%'], note: L('Park visitors already favor parks', 'Quienes van al parque ya lo prefieren'), badge: { tone: 'bad', text: L('Cannot generalize', 'No generaliza') } },
            ],
            footer: L('More biased responses stay biased.', 'Más respuestas sesgadas siguen sesgadas.'),
          },
        ],
      },
    },
  ],
  keyPoints: [
    {
      label: L('Population estimate', 'Estimación poblacional'),
      text: L('Multiply the sample proportion k/n by the total target population N to estimate the population count.', 'Multiplica la proporción muestral k/n por la población objetivo N para estimar el conteo poblacional.'),
    },
    {
      label: L('Plausible interval', 'Intervalo plausible'),
      text: L('Subtract and add the margin of error around the sample statistic: [p − ME, p + ME].', 'Resta y suma el margen de error alrededor del estadístico muestral: [p − ME, p + ME].'),
    },
    {
      label: L('Sample size shrinks ME', 'Mayor n reduce ME'),
      text: L('A larger random sample size n decreases the margin of error; changing population size N barely changes it.', 'Un tamaño muestral aleatorio n mayor reduce el margen de error; cambiar el tamaño poblacional N casi no lo altera.'),
    },
    {
      label: L('Scope & bias check', 'Alcance y sesgo'),
      text: L('Generalize strictly to the exact sampled population, and reject convenience or voluntary-response samples.', 'Generaliza estrictamente a la población muestreada y rechaza muestras de conveniencia o voluntarias.'),
    },
  ],
  watchOut: L(
    'A margin of error is NOT a rule for every individual or a 100% guarantee! If a random survey finds a mean commute of 42 minutes with a 3-minute margin of error, the plausible true population mean lies between 39 and 45 minutes—individual commutes can easily be 15 or 70 minutes.',
    '¡Un margen de error NO es una regla para cada individuo ni una certeza del 100%! Si una encuesta aleatoria halla una media de 42 minutos con margen de error de 3 minutos, la media poblacional plausible está entre 39 y 45 minutos; los trayectos individuales pueden ser fácilmente de 15 o 70 minutos.',
  ),
  callout: L(
    'Generalize a random sample only to its sampled population, and bracket the true parameter with estimate ± margin of error.',
    'Generaliza una muestra aleatoria solo a su población de origen y acota el valor real con estimación ± margen de error.',
  ),
  examples: EX183,
  figure: {
    scene: NL183_POLL(true),
    caption: L(
      '58% ± 4% spans from 54% to 62%: every percentage in that shaded interval is a plausible true population value.',
      '58% ± 4% abarca de 54% a 62%: cada porcentaje en ese intervalo sombreado es un valor poblacional real plausible.',
    ),
  },
  interactive: {
    kind: 'numberline',
    goal: L(
      'A random poll reports 58% support with a 4% margin of error. Mark the plausible percentage interval (54 to 62, both endpoints included) on the number line.',
      'Una encuesta aleatoria reporta 58% de apoyo con un margen de error de 4%. Marca el intervalo plausible de porcentajes (de 54 a 62, ambos extremos incluidos) en la recta numérica.',
    ),
    hint: L(
      'Subtract and add 4 from 58: 58 − 4 = 54 and 58 + 4 = 62. Both boundary percentages are plausible, so set both ends to closed.',
      'Resta y suma 4 a 58: 58 − 4 = 54 y 58 + 4 = 62. Ambos porcentajes límite son plausibles, así que marca ambos extremos como cerrados.',
    ),
    params: { mode: 'interval', min: 45, max: 70, from: 54, to: 62, closedFrom: true, closedTo: true },
  },
  quiz: quiz('18.3', 'sampling-margin-error', [
    {
      q: [
        'In a random sample of 250 registered voters from a district of 4000 voters, 145 support a bike lane. Based on this sample, what is the best estimate of the number of district voters who support the bike lane?',
        'En una muestra aleatoria de 250 votantes registrados de un distrito de 4000 votantes, 145 apoyan una ciclovía. Según esta muestra, ¿cuál es la mejor estimación de votantes del distrito que apoyan la ciclovía?',
      ],
      choices: ['1680', '2320', '2500', '2900'],
      answer: 1,
      why: [
        'Scale the sample proportion to 4000 voters: (145/250) × 4000 = 145 × 16 = 2320.',
        'Escala la proporción muestral a 4000 votantes: (145/250) × 4000 = 145 × 16 = 2320.',
      ],
    },
    {
      q: [
        'A random survey of 500 adults estimates that 62% read news online, with a margin of error of 4%. What is the greatest plausible percentage (number only) of all adults in the population who read news online?',
        'Una encuesta aleatoria de 500 adultos estima que 62% lee noticias en línea, con un margen de error de 4%. ¿Cuál es el mayor porcentaje plausible (solo el número) de todos los adultos de la población que leen noticias en línea?',
      ],
      choices: ['58', '62', '64', '66'],
      answer: 3,
      why: [
        'Add the margin of error to the estimate: 62 + 4 = 66.',
        'Suma el margen de error a la estimación: 62 + 4 = 66.',
      ],
    },
    {
      q: [
        'A random sample of 300 town residents estimates that 48% favor longer library hours, with a 5% margin of error. Which statement is the most accurate conclusion?',
        'Una muestra aleatoria de 300 residentes de un pueblo estima que 48% apoya ampliar el horario de la biblioteca, con margen de error de 5%. ¿Qué enunciado es la conclusión más precisa?',
      ],
      choices: [
        [
          'It is plausible that between 43% and 53% of all residents in the town favor longer library hours.',
          'Es plausible que entre 43% y 53% de todos los residentes del pueblo apoyen el horario ampliado.',
        ],
        [
          'Exactly 48% of all residents in the town favor longer hours, with at most 5% answering wrong.',
          'Exactamente 48% de los residentes del pueblo apoyan el horario ampliado, con a lo sumo 5% de error.',
        ],
        [
          'Between 43% and 53% of every individual neighborhood across the country must favor longer hours.',
          'Entre 43% y 53% de cada vecindario individual del país debe apoyar obligatoriamente el horario ampliado.',
        ],
        [
          'Because 5% of residents were unsure, more than 53% of all town residents definitely oppose it.',
          'Como 5% de los residentes dudó, más del 53% de todos los residentes del pueblo definitivamente se opone.',
        ],
      ],
      answer: 0,
      why: [
        '48% − 5% = 43%, and 48% + 5% = 53% bracket the plausible percentage for the sampled town.',
        '48% − 5% = 43%, y 48% + 5% = 53% acotan el porcentaje plausible para el pueblo muestreado.',
      ],
    },
    {
      q: [
        'A researcher wants to estimate average daily screen time for all 1800 students at Oak High School. Which sampling method gives the most reliable estimate?',
        'Una investigadora quiere estimar el tiempo diario promedio frente a pantallas de los 1800 estudiantes de Oak High School. ¿Qué método de muestreo da la estimación más confiable?',
      ],
      choices: [
        [
          'Survey 200 students who volunteer through a link posted on the school gaming club page.',
          'Encuestar a 200 estudiantes voluntarios mediante un enlace en la página del club de videojuegos.',
        ],
        [
          'Survey the first 250 students who enter the library before morning classes begin.',
          'Encuestar a los primeros 250 estudiantes que entren a la biblioteca antes de clases.',
        ],
        [
          'Select 200 students at random from the complete roster of all 1800 Oak High School students.',
          'Seleccionar 200 estudiantes al azar de la lista completa de los 1800 estudiantes de Oak High School.',
        ],
        [
          'Survey all 450 seniors during lunch so the total number of responses is as large as possible.',
          'Encuestar a los 450 estudiantes de último año en el almuerzo para tener la mayor cantidad posible.',
        ],
      ],
      answer: 2,
      why: [
        'Randomly selecting 200 students from the full 1800-student roster avoids voluntary, convenience, and grade-level bias.',
        'Seleccionar 200 estudiantes al azar de la lista completa de 1800 evita sesgos voluntarios, de conveniencia y de grado.',
      ],
    },
    {
      q: [
        'Poll 1 randomly surveys 150 city voters and has an 8% margin of error. Poll 2 uses the same random method on 600 city voters. How should Poll 2’s margin of error compare to 8%?',
        'La Encuesta 1 entrevista al azar a 150 votantes con margen de error de 8%. La Encuesta 2 usa el mismo método aleatorio con 600 votantes. ¿Cómo debe compararse el margen de error de la Encuesta 2 con 8%?',
      ],
      choices: [
        [
          'Larger than 8%, because surveying 600 voters creates more opportunities for error.',
          'Mayor que 8%, porque encuestar a 600 votantes crea más oportunidades de error.',
        ],
        [
          'Smaller than 8%, because a larger random sample reduces random sampling variability.',
          'Menor que 8%, porque una muestra aleatoria mayor reduce la variabilidad muestral aleatoria.',
        ],
        [
          'Equal to 8%, because the total number of voters in the city stayed the same.',
          'Igual a 8%, porque el número total de votantes en la ciudad se mantuvo igual.',
        ],
        [
          'Equal to 0%, because 600 random voters are enough to eliminate all sampling error.',
          'Igual a 0%, porque 600 votantes aleatorios bastan para eliminar todo el error muestral.',
        ],
      ],
      answer: 1,
      why: [
        'Increasing random sample size from 150 to 600 (4 times as large) cuts random sampling noise and shrinks margin of error below 8%.',
        'Aumentar la muestra aleatoria de 150 a 600 (4 veces mayor) reduce el ruido muestral y baja el margen de error por debajo de 8%.',
      ],
    },
  ]),
}

/* ============================================================================
 * 18.4 — Observational Studies vs. Experiments (Association vs. Causation)
 * ========================================================================== */

const MATRIX184 = (focusRow?: number): Scene => ({
  kind: 'table',
  head: [L('Study design', 'Diseño del estudio'), L('Generalize?', '¿Generaliza?'), L('Causation?', '¿Causalidad?')],
  rows: [
    [L('Random selection only', 'Solo selección aleatoria'), L('Yes (sampled pop.)', 'Sí (pob. muestreada)'), L('No (association)', 'No (asociación)')],
    [L('Random assignment only', 'Solo asignación aleatoria'), L('No (volunteers)', 'No (voluntarios)'), L('Yes (cause)', 'Sí (causa)')],
    [L('Both random steps', 'Ambos pasos aleatorios'), L('Yes (sampled pop.)', 'Sí (pob. muestreada)'), L('Yes (cause)', 'Sí (causa)')],
    [L('Neither random step', 'Ningún paso aleatorio'), L('No', 'No'), L('No', 'No')],
  ],
  focus: focusRow !== undefined ? { row: focusRow } : undefined,
})

const FLOW184_1 = (focus: number): Scene => ({
  kind: 'flow',
  focus,
  nodes: [
    { label: L('Random selection: 200 of 4000 runners', 'Selección aleatoria: 200 de 4000 corredores'), value: L('Generalizes to district', 'Generaliza al distrito'), tone: 'accent' },
    { label: L('Random assignment: 100 new vs. 100 old', 'Asignación aleatoria: 100 nuevo vs. 100 viejo'), value: L('Establishes causation', 'Establece causalidad'), tone: 'accent' },
    { label: L('Causal lift: 78/100 − 54/100', 'Mejora causal: 78/100 − 54/100'), value: '0.24', tone: 'good' },
    { label: L('District estimate: 0.24 × 4000', 'Estimación distrital: 0.24 × 4000'), value: '960', tone: 'good' },
  ],
})

const T184_2 = (focus?: { row?: number }): Scene => ({
  kind: 'table',
  head: [L('Commute', 'Trayecto'), L('Low stress', 'Estrés bajo'), L('Total', 'Total')],
  rows: [
    [L('Transit', 'Transporte'), '105', '150'],
    [L('Drive', 'Auto'), '55', '100'],
    [L('Total', 'Total'), '160', '250'],
  ],
  focus,
})

const FLOW184_3 = (focus: number): Scene => ({
  kind: 'flow',
  focus,
  nodes: [
    { label: L('160 clinic volunteers (not random)', '160 voluntarios clínicos (no aleatorios)'), value: L('No citywide generalization', 'Sin generalización a la ciudad'), tone: 'bad' },
    { label: L('Random assignment: 80 app vs. 80 control', 'Asignación aleatoria: 80 app vs. 80 control'), value: L('Causation valid for volunteers', 'Causalidad válida en voluntarios'), tone: 'good' },
    { label: L('Rates: 60/80 vs. 36/80', 'Tasas: 60/80 vs. 36/80'), value: '0.75 − 0.45 = 0.30', tone: 'accent' },
  ],
})

const FLOW184_GAME = (focus: number): Scene => ({
  kind: 'flow',
  focus,
  nodes: [
    { label: L('Random selection: 200 of 5000 students', 'Selección aleatoria: 200 de 5000 estudiantes'), value: L('Valid district scope', 'Alcance distrital válido'), tone: 'accent' },
    { label: L('Random assignment: 100 lab vs. 100 control', 'Asignación aleatoria: 100 lab. vs. 100 control'), value: L('Causal lift = (72 − 52)/100', 'Mejora causal = (72 − 52)/100'), tone: 'accent' },
    { label: L('Rate: 20 ÷ 100 = 0.20', 'Tasa: 20 ÷ 100 = 0.20'), value: '20%', tone: 'good' },
    { label: L('Scale to N = 5000 district students', 'Escala a N = 5000 del distrito'), value: 'g = 1000', tone: 'good' },
  ],
})

const EX184: Example[] = [
  {
    title: L('Randomized experiment on a random sample: causal lift across 4000 runners', 'Experimento aleatorizado en muestra aleatoria: mejora causal en 4000 corredores'),
    start: 'd = 78/100 − 54/100',
    scene: {
      kind: 'bar',
      bars: [
        { label: L('Treatment (100)', 'Tratamiento (100)'), parts: [{ label: L('Improved: 78', 'Mejoró: 78'), size: 78, tone: 'good' }, { label: '22', size: 22, tone: 'muted' }] },
        { label: L('Control (100)', 'Control (100)'), parts: [{ label: L('Improved: 54', 'Mejoró: 54'), size: 54, tone: 'accent2' }, { label: '46', size: 46, tone: 'muted' }] },
      ],
      total: { size: 100, label: '78% vs. 54%' },
    },
    steps: [
      {
        op: 'evaluate',
        do: L('Subtract the control rate from the treatment rate', 'Resta la tasa de control a la tasa de tratamiento'),
        focus: '78/100 − 54/100',
        math: 'd = 0.24',
        why: L('Random assignment balances confounding factors, so 78/100 − 54/100 = 24/100 = 0.24 measures the causal lift.', 'La asignación aleatoria equilibra las confusoras, así que 78/100 − 54/100 = 24/100 = 0.24 mide la mejora causal.'),
        scene: FLOW184_1(2),
        alts: [
          alt('Use 78/100 without subtracting control', 'Usa 78/100 sin restar el control', '54/100 improved even with the old warm-up; subtract control to isolate the extra gain.', '54/100 mejoraron incluso con el calentamiento viejo; resta el control para aislar la ganancia extra.'),
          alt('Add the two rates: 132/100', 'Suma las dos tasas: 132/100', 'Comparing two separate groups requires subtraction, and a proportion cannot exceed 1.', 'Comparar dos grupos requiere restar, y una proporción nunca supera 1.'),
        ],
      },
      {
        op: 'substitute',
        do: L('Multiply the causal lift 0.24 by the sampled district of 4000 runners', 'Multiplica la mejora causal 0.24 por el distrito muestreado de 4000 corredores'),
        focus: '0.24',
        math: 'E = 0.24 × 4000',
        why: L('Because the 200 runners were randomly selected from the 4000-runner district, generalizing to 4000 is valid.', 'Como los 200 corredores fueron elegidos al azar del distrito de 4000, generalizar a 4000 es válido.'),
        scene: FLOW184_1(3),
        alts: [
          alt('Multiply by the sample size 200', 'Multiplica por el tamaño muestral 200', 'The prompt asks for the district-wide impact across all 4000 runners, not the sample.', 'La pregunta pide el impacto en todo el distrito de 4000 corredores, no en la muestra.'),
          alt('Refuse to scale to the district', 'Rechaza escalar al distrito', 'Random selection from the 4000-runner district explicitly authorizes generalizing to that district.', 'La selección aleatoria en el distrito de 4000 autoriza explícitamente generalizar a ese distrito.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Compute 0.24 × 4000', 'Calcula 0.24 × 4000'),
        focus: '0.24 × 4000',
        math: 'E = 960',
        why: L('0.24 × 4000 = 960 more runners in the district are estimated to improve with the new warm-up.', 'Se estima que 0.24 × 4000 = 960 corredores más del distrito mejorarían con el nuevo calentamiento.'),
        alts: [
          alt('Multiply 0.78 × 4000 = 3120', 'Multiplica 0.78 × 4000 = 3120', '3120 is the total improvers under treatment, not how many MORE improve compared to control.', '3120 es el total con tratamiento, no cuántos MÁS mejoran respecto al control.'),
          alt('Compute 24 × 4000 = 96000', 'Calcula 24 × 4000 = 96000', '24% is 0.24; 96000 exceeds the entire 4000-runner district.', '24% es 0.24; 96000 supera por mucho a todo el distrito de 4000 corredores.'),
        ],
      },
    ],
    check: {
      math: '0.78 × 4000 = 3120, 0.54 × 4000 = 2160, 3120 − 2160 = 960',
      why: L('3120 treatment improvers minus 2160 control improvers leaves 960 extra improvers.', '3120 con tratamiento menos 2160 en control deja 960 mejoras adicionales.'),
    },
    answer: L('960 more runners (both causation and district generalization hold)', '960 corredores más (valen tanto la causalidad como la generalización al distrito)'),
  },
  {
    title: L('Observational random survey: quantifying association without causation', 'Encuesta aleatoria observacional: cuantificar asociación sin causalidad'),
    start: 'p₁ = 105/150, p₂ = 55/100',
    scene: T184_2(),
    steps: [
      {
        op: 'evaluate',
        do: L('Compute the transit low-stress rate: 105/150', 'Calcula la tasa de estrés bajo en transporte: 105/150'),
        focus: '105/150',
        math: 'p₁ = 0.70, p₂ = 55/100',
        why: L('105 ÷ 150 = 7/10 = 0.70 (70% of transit riders report low stress).', '105 ÷ 150 = 7/10 = 0.70 (70% de quienes usan transporte reportan estrés bajo).'),
        scene: T184_2({ row: 0 }),
        alts: [
          alt('Divide 105 by all 250 commuters', 'Divide 105 entre los 250 viajeros', 'To compare transit vs. driving fairly, divide 105 by the 150 transit riders.', 'Para comparar transporte y auto con justicia, divide 105 entre los 150 de transporte.'),
          alt('Invert to 150/105', 'Invierte a 150/105', 'A rate of low-stress riders cannot exceed 1; keep 105 on top.', 'Una proporción nunca supera 1; mantén 105 arriba.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Compute the driving low-stress rate: 55/100', 'Calcula la tasa de estrés bajo conduciendo: 55/100'),
        focus: '55/100',
        math: 'p₁ = 0.70, p₂ = 0.55',
        why: L('55 ÷ 100 = 0.55 (55% of drivers report low stress).', '55 ÷ 100 = 0.55 (55% de conductores reportan estrés bajo).'),
        scene: T184_2({ row: 1 }),
        alts: [
          alt('Divide 55 by all 250 commuters', 'Divide 55 entre los 250 viajeros', 'Divide within the driving group (100) so the two groups are on equal footing.', 'Divide dentro del grupo de auto (100) para comparar en igualdad de condiciones.'),
          alt('Use 45/100 instead', 'Usa 45/100 en su lugar', '45 is the count of drivers with higher stress, not low stress.', '45 son los conductores con mayor estrés, no con estrés bajo.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Subtract p₂ from p₁ to measure the observed association', 'Resta p₂ de p₁ para medir la asociación observada'),
        focus: '0.70',
        math: '0.70 − 0.55 = 0.15',
        why: L('Random selection lets this 15% difference generalize to the city’s 5000 commuters, but without random assignment it proves association only—not causation.', 'La selección aleatoria permite generalizar esta diferencia de 15% a los 5000 viajeros de la ciudad, pero sin asignación aleatoria solo prueba asociación, no causalidad.'),
        alts: [
          alt('Claim riding transit causes a 15% stress drop', 'Afirma que el transporte causa una caída de 15% en el estrés', 'Commuters chose their own mode, so confounders like route length prevent causal claims.', 'Los viajeros eligieron su modo, así que confusoras como la distancia impiden afirmar causalidad.'),
          alt('Refuse to generalize to the city’s 5000 commuters', 'Rechaza generalizar a los 5000 viajeros de la ciudad', 'Because the 250 commuters were randomly selected from the city, generalizing the association to that city IS valid.', 'Como los 250 fueron elegidos al azar en la ciudad, generalizar la asociación a la ciudad SÍ es válido.'),
        ],
      },
    ],
    check: {
      math: '105/150 = 0.70, 55/100 = 0.55, 0.70 − 0.55 = 0.15',
      why: L('70% vs. 55% confirms a 15% association for city commuters without proving cause.', '70% frente a 55% confirma una asociación de 15% para los viajeros de la ciudad sin probar causa.'),
    },
    answer: L('70% vs. 55% (+15%): valid citywide association, NOT causation', '70% vs. 55% (+15%): asociación válida en la ciudad, NO causalidad'),
  },
  {
    title: L('Randomized volunteers: causation holds, citywide generalization fails', 'Voluntarios aleatorizados: hay causalidad, pero no generalización a la ciudad'),
    start: 'p₁ = 60/80, p₂ = 36/80',
    scene: FLOW184_3(0),
    steps: [
      {
        op: 'evaluate',
        do: L('Compute the treatment improvement rate: 60/80', 'Calcula la tasa de mejora del tratamiento: 60/80'),
        focus: '60/80',
        math: 'p₁ = 0.75, p₂ = 36/80',
        why: L('60 of 80 sleep-app volunteers improved: 60/80 = 3/4 = 0.75.', '60 de 80 voluntarios con la app mejoraron: 60/80 = 3/4 = 0.75.'),
        scene: FLOW184_3(1),
        alts: [
          alt('Divide 60 by all 160 volunteers', 'Divide 60 entre los 160 voluntarios', 'Only 80 volunteers received the sleep app; divide by that arm’s size 80.', 'Solo 80 voluntarios recibieron la app; divide entre el tamaño de ese grupo, 80.'),
          alt('Use 20/80 instead', 'Usa 20/80 en su lugar', '20 is the count who did not improve in the treatment group.', '20 es el número que no mejoró en el grupo de tratamiento.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Compute the control improvement rate: 36/80', 'Calcula la tasa de mejora del control: 36/80'),
        focus: '36/80',
        math: 'p₁ = 0.75, p₂ = 0.45',
        why: L('36 of 80 control volunteers improved: 36/80 = 9/20 = 0.45.', '36 de 80 voluntarios de control mejoraron: 36/80 = 9/20 = 0.45.'),
        alts: [
          alt('Divide 36 by all 160 volunteers', 'Divide 36 entre los 160 voluntarios', 'Control has 80 volunteers, not 160; dividing by 160 halves the true control rate.', 'El grupo de control tiene 80 voluntarios, no 160; dividir entre 160 reduce a la mitad la tasa real.'),
          alt('Ignore the control rate', 'Ignora la tasa de control', 'Without subtracting the 45% baseline improvement, you exaggerate the app’s effect.', 'Sin restar el 45% de mejora base, exageras el efecto de la app.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Subtract control from treatment to find the causal lift', 'Resta el control al tratamiento para hallar la mejora causal'),
        focus: '0.75',
        math: '0.75 − 0.45 = 0.30',
        why: L('Random assignment proves a +30% causal effect for similar clinic volunteers, but without random selection you cannot scale 0.30 to all 20000 city residents.', 'La asignación aleatoria prueba un efecto causal de +30% en voluntarios similares, pero sin selección aleatoria no puedes escalar 0.30 a los 20000 residentes de la ciudad.'),
        scene: FLOW184_3(2),
        alts: [
          alt('Scale 0.30 × 20000 = 6000 city residents', 'Escala 0.30 × 20000 = 6000 residentes', 'Clinic volunteers are not a random sample of the city, so projecting to 20000 residents is invalid.', 'Los voluntarios clínicos no son muestra aleatoria de la ciudad, así que proyectar a 20000 no es válido.'),
          alt('Deny causation because volunteers were not randomly selected', 'Niega causalidad porque los voluntarios no fueron seleccionados al azar', 'Random ASSIGNMENT establishes causation for similar volunteers even when random selection is absent.', 'La ASIGNACIÓN aleatoria establece causalidad en voluntarios similares aun sin selección aleatoria.'),
        ],
      },
    ],
    check: {
      math: '60/80 = 0.75, 36/80 = 0.45, 0.75 − 0.45 = 0.30',
      why: L('0.75 − 0.45 = 0.30, a 30% causal gain for volunteers like those in the clinic, not citywide.', '0.75 − 0.45 = 0.30, una mejora causal de 30% para voluntarios similares, no para toda la ciudad.'),
    },
    answer: L('+30% causal gain for similar volunteers; cannot generalize to all 20000 city residents', '+30% de mejora causal en voluntarios similares; no se generaliza a los 20000 residentes'),
  },
]

const GAME184: Example = {
  title: L('District randomized study: find the valid estimated gain g across 5000 students', 'Estudio distrital aleatorizado: halla la ganancia estimada válida g en 5000 estudiantes'),
  start: 'g ÷ 5000 = (72 − 52) ÷ 100',
  scene: FLOW184_GAME(1),
  steps: [
    {
      op: 'evaluate',
      do: L('Subtract control (52) from treatment (72) to isolate the causal lift', 'Resta control (52) de tratamiento (72) para aislar la mejora causal'),
      focus: '(72 − 52)',
      parts: ['g ÷ 5000', '(72 − 52)', '÷ 100'],
      math: 'g ÷ 5000 = 20 ÷ 100',
      why: L('Random assignment into 100 lab vs. 100 control lets you subtract 72 − 52 = 20 to isolate the causal gain.', 'La asignación aleatoria en 100 de lab. frente a 100 de control permite restar 72 − 52 = 20 para aislar la ganancia causal.'),
      scene: FLOW184_GAME(2),
      alts: [
        alt('Scale to 5000 before comparing treatment and control', 'Escala a 5000 antes de comparar tratamiento y control', 'First subtract the control count (52) from treatment (72) so you scale only the extra causal lift.', 'Primero resta el control (52) del tratamiento (72) para escalar solo la mejora causal extra.'),
        alt('Divide by 100 before subtracting', 'Divide entre 100 antes de restar', 'Evaluate (72 − 52) = 20 inside parentheses first to get the net gain out of 100.', 'Evalúa primero (72 − 52) = 20 dentro del paréntesis para obtener la ganancia neta de 100.'),
      ],
    },
    {
      op: 'evaluate',
      do: L('Simplify the causal lift ratio 20 ÷ 100 = 0.20', 'Simplifica la razón de mejora causal 20 ÷ 100 = 0.20'),
      focus: '20 ÷ 100',
      parts: ['g', '÷ 5000', '20 ÷ 100'],
      math: 'g ÷ 5000 = 0.20',
      why: L('20 ÷ 100 = 0.20 (a 20% causal lift), ready to scale to the randomly sampled 5000-student district.', '20 ÷ 100 = 0.20 (una mejora causal de 20%), lista para escalar al distrito de 5000 estudiantes muestreado al azar.'),
      alts: [
        alt('Reject scaling g because studies cannot generalize', 'Rechaza escalar g porque los estudios no generalizan', 'The 200 students were randomly selected from this 5000-student district, so generalizing to the district IS valid.', 'Los 200 estudiantes fueron seleccionados al azar de este distrito de 5000, así que generalizar al distrito SÍ es válido.'),
        alt('Multiply by 5000 before computing the rate', 'Multiplica por 5000 antes de calcular la tasa', 'Simplifying 20 ÷ 100 = 0.20 first makes the causal percentage clear before scaling.', 'Simplificar primero 20 ÷ 100 = 0.20 deja claro el porcentaje causal antes de escalar.'),
      ],
    },
    {
      op: 'both',
      do: L('Multiply both sides by 5000 (the valid sampled population)', 'Multiplica ambos lados por 5000 (la población muestreada válida)'),
      sym: '×5000',
      focus: '÷ 5000',
      parts: ['g', '÷ 5000', '0.20'],
      math: 'g = 1000',
      why: L('0.20 × 5000 = 1000 extra district students are estimated to improve—applying strictly to this 5000-student district.', 'Se estima que 0.20 × 5000 = 1000 estudiantes adicionales mejorarían, válido estrictamente para este distrito de 5000 estudiantes.'),
      scene: FLOW184_GAME(3),
      alts: [
        alt('Claim g applies to every student nationwide', 'Afirma que g aplica a todos los estudiantes del país', 'Random selection came only from this 5000-student district; undo ÷ 5000 to stay within the valid scope.', 'La selección aleatoria salió solo de este distrito de 5000; deshaz ÷ 5000 para respetar el alcance válido.'),
        alt('Stop at 0.20 without scaling to the district', 'Detente en 0.20 sin escalar al distrito', '0.20 is the causal rate; multiply both sides by 5000 to undo ÷ 5000 and find g = 1000.', '0.20 es la tasa causal; multiplica ambos lados por 5000 para deshacer ÷ 5000 y hallar g = 1000.'),
      ],
    },
  ],
  check: {
    math: '1000 ÷ 5000 = 0.20, (72 − 52) ÷ 100 = 0.20',
    why: L('Both ratios equal 0.20, confirming a valid causal lift of 1000 extra students in the district.', 'Ambas razones valen 0.20, confirmando una mejora causal válida de 1000 estudiantes extra en el distrito.'),
  },
  answer: L('1000 extra students in the district (causation + district scope valid)', '1000 estudiantes extra en el distrito (causalidad y alcance distrital válidos)'),
}

const LESSON_18_4: Lesson = {
  id: '18.4',
  unitId: 'u18',
  title: L('Observational Studies vs. Experiments (Association vs. Causation)', 'Estudios observacionales frente a experimentos (asociación vs. causalidad)'),
  objective: L(
    'Distinguish observational studies from randomized experiments and determine when results support generalization, association, or cause-and-effect claims.',
    'Distingue estudios observacionales de experimentos aleatorizados y determina cuándo los resultados respaldan generalización, asociación o causalidad.',
  ),
  minutes: 13,
  skill: 'studies-vs-experiments',
  teach: [
    L(
      'In an observational study, researchers measure existing traits without intervening—such as comparing test scores of students who already choose to sleep 8 hours versus 6 hours. Because participants picked their own routines, confounding variables (like lower stress) can explain the score gap, so observational studies show association only, never causation. In a randomized controlled experiment, researchers randomly assign participants to treatment or control, balancing confounders so a clear gap establishes cause and effect.',
      'En un estudio observacional, se miden rasgos existentes sin intervenir, como comparar notas de estudiantes que eligen dormir 8 horas frente a 6 horas. Como ellos eligieron su rutina, variables confusoras (como menos estrés) pueden explicar la brecha, así que solo hay asociación, nunca causalidad. En un experimento controlado aleatorizado, se asigna al azar a tratamiento o control, equilibrando confusoras para establecer causa y efecto.',
    ),
    L(
      'Every SAT inference question separates two independent random steps in a 2 × 2 decision grid. Random selection—choosing subjects randomly from a target population—controls generalization: without it, findings apply only to the volunteers studied. Random assignment—splitting subjects randomly into treatment and control—controls causation: without it, only an association holds. Keep the pair sharp: random selection unlocks population generalization; random assignment unlocks cause and effect.',
      'Toda pregunta de inferencia del SAT separa dos pasos aleatorios en una matriz 2 × 2. La selección aleatoria —elegir sujetos al azar de una población objetivo— controla la generalización: sin ella, los hallazgos solo aplican a los voluntarios estudiados. La asignación aleatoria —repartir al azar en tratamiento y control— controla la causalidad: sin ella, solo vale la asociación. Recuerda el par: selección aleatoria da generalización; asignación aleatoria da causa y efecto.',
    ),
    L(
      'SAT traps mix one "yes" with one "no." Randomly assigning 120 clinic volunteers proves causation for similar volunteers, yet cannot generalize to all adults nationwide. Conversely, surveying 500 randomly selected city households generalizes to that city, yet without random assignment proves association only. Only combining random selection and random assignment supports both causation and scaling the treatment lift to the target population.',
      'Las trampas del SAT mezclan un «sí» con un «no». Asignar al azar a 120 voluntarios clínicos prueba causalidad en voluntarios similares, pero no generaliza a todos los adultos del país. A la inversa, encuestar a 500 hogares elegidos al azar generaliza a esa ciudad, pero sin asignación aleatoria solo prueba asociación. Solo combinar ambos pasos aleatorios respalda causalidad y escalar la mejora a la población objetivo.',
    ),
  ],
  visuals: [
    {
      after: 0,
      graphic: {
        kind: 'compare',
        title: L('Observational study vs. randomized experiment', 'Estudio observacional frente a experimento aleatorizado'),
        cols: [
          {
            heading: L('Observational study', 'Estudio observacional'),
            tone: 'accent2',
            steps: [
              { parts: ['X ↔ Y'], note: L('Observe existing groups; no random assignment', 'Observa grupos existentes; sin asignación aleatoria') },
              { parts: ['X ↔ Y'], badge: { tone: 'info', text: L('Association only', 'Solo asociación') }, note: L('Confounding variables may explain the link', 'Variables confusoras pueden explicar el vínculo') },
            ],
            footer: L('Never claim X causes Y.', 'Nunca afirmes que X causa Y.'),
          },
          {
            heading: L('Randomized experiment', 'Experimento aleatorizado'),
            tone: 'good',
            steps: [
              { parts: ['X → Y'], note: L('Randomly assign treatment vs. control', 'Asigna al azar tratamiento frente a control') },
              { parts: ['X → Y'], badge: { tone: 'good', text: L('Cause and effect', 'Causa y efecto') }, note: L('Confounders balance across both arms', 'Las confusoras se equilibran entre grupos') },
            ],
            footer: L('Supports causal conclusions.', 'Respalda conclusiones causales.'),
          },
        ],
      },
    },
    {
      after: 1,
      graphic: {
        kind: 'scene',
        title: L('The 2 × 2 SAT inference decision matrix', 'La matriz de decisión 2 × 2 de inferencia del SAT'),
        frames: [
          {
            scene: MATRIX184(0),
            caption: L('Random selection alone lets you generalize an association to the sampled population, not claim cause.', 'La selección aleatoria sola permite generalizar una asociación a la población muestreada, no afirmar causa.'),
          },
          {
            scene: MATRIX184(2),
            caption: L('Combining both random selection and random assignment supports generalization and causation together.', 'Combinar selección aleatoria y asignación aleatoria respalda generalización y causalidad a la vez.'),
          },
        ],
      },
    },
  ],
  keyPoints: [
    {
      label: L('Random selection → generalize', 'Selección aleatoria → generalizar'),
      text: L('Choosing randomly from a population extends results to that exact population only—never to a broader group.', 'Elegir al azar de una población extiende los resultados solo a esa población exacta, nunca a un grupo más amplio.'),
    },
    {
      label: L('Random assignment → causation', 'Asignación aleatoria → causalidad'),
      text: L('Randomly splitting participants into treatment and control balances confounders to establish cause and effect.', 'Dividir al azar en tratamiento y control equilibra variables confusoras para establecer causa y efecto.'),
    },
    {
      label: L('Observational = association', 'Observacional = asociación'),
      text: L('Without random assignment, confounding variables block causal claims no matter how huge the sample is.', 'Sin asignación aleatoria, las variables confusoras impiden afirmar causalidad sin importar lo enorme de la muestra.'),
    },
    {
      label: L('Check both axes', 'Revisa ambos ejes'),
      text: L('Randomized volunteers give causation without population generalization; random surveys give generalization without causation.', 'Voluntarios aleatorizados dan causalidad sin generalización; encuestas aleatorias dan generalización sin causalidad.'),
    },
  ],
  watchOut: L(
    'Do not confuse a huge random sample with an experiment! Even if 10000 randomly selected adults who drink green tea have 15% lower stress than non-drinkers, no one was randomly assigned to drink tea—so you can generalize the association to adults, NOT claim tea causes lower stress.',
    '¡No confundas una muestra aleatoria enorme con un experimento! Incluso si 10000 adultos elegidos al azar que beben té verde tienen 15% menos estrés que quienes no beben, nadie fue asignado al azar a beber té: puedes generalizar la asociación a los adultos, NO afirmar que el té causa menos estrés.',
  ),
  callout: L(
    'Random selection unlocks generalization to the sampled population; random assignment unlocks cause and effect.',
    'La selección aleatoria desbloquea la generalización a la población muestreada; la asignación aleatoria desbloquea causa y efecto.',
  ),
  examples: EX184,
  figure: {
    scene: MATRIX184(2),
    caption: L(
      'Check random selection and random assignment separately: only studies with both support population generalization and causation.',
      'Revisa selección aleatoria y asignación aleatoria por separado: solo los estudios con ambas respaldan generalización y causalidad.',
    ),
  },
  interactive: {
    kind: 'steps',
    goal: L(
      'Evaluate a randomized district experiment (200 randomly selected from 5000 students; 100 lab with 72 improving vs. 100 control with 52 improving) to find the valid causal district gain g.',
      'Evalúa un experimento distrital aleatorizado (200 seleccionados al azar de 5000 estudiantes; 100 en lab. con 72 mejoras vs. 100 en control con 52 mejoras) para hallar la ganancia causal válida g.',
    ),
    hint: L(
      'First subtract the control count (52) from the treatment count (72) inside parentheses to isolate the causal lift before scaling to 5000.',
      'Primero resta el control (52) del tratamiento (72) dentro del paréntesis para aislar la mejora causal antes de escalar a 5000.',
    ),
    params: { example: GAME184 },
  },
  quiz: quiz('18.4', 'studies-vs-experiments', [
    {
      q: [
        'Researchers surveyed 400 randomly selected students at a university and found that daily coffee drinkers study 12% more hours than non-drinkers. Which conclusion is valid?',
        'Un equipo encuestó a 400 estudiantes elegidos al azar en una universidad y halló que quienes toman café diario estudian 12% más horas que quienes no toman. ¿Qué conclusión es válida?',
      ],
      choices: [
        [
          'Daily coffee drinking is associated with more study hours at that university, but causation is not proven.',
          'Tomar café diario se asocia con más horas de estudio en esa universidad, pero no prueba causalidad.',
        ],
        [
          'Drinking coffee daily causes students at every university to increase their study hours by 12%.',
          'Tomar café diario causa que los estudiantes de toda universidad aumenten sus horas de estudio en 12%.',
        ],
        [
          'No conclusion can apply to that university because 400 students is too small for any generalization.',
          'Ninguna conclusión aplica a esa universidad porque 400 estudiantes es poco para generalizar.',
        ],
        [
          'Random selection removes all confounding variables, so daily coffee directly causes longer study hours.',
          'La selección aleatoria elimina todas las variables confusoras, así que el café causa más estudio.',
        ],
      ],
      answer: 0,
      why: [
        'Random selection supports generalizing to that university, but without random assignment only an association—not causation—is supported.',
        'La selección aleatoria respalda generalizar a esa universidad, pero sin asignación aleatoria solo hay asociación, no causalidad.',
      ],
    },
    {
      q: [
        'A clinic recruits 120 adult volunteers with knee pain and randomly assigns 60 to physical therapy and 60 to stretching only. After 8 weeks, the therapy group has much less pain. Which claim is best supported?',
        'Una clínica reúne a 120 voluntarios adultos con dolor de rodilla y asigna al azar 60 a fisioterapia y 60 solo a estiramientos. Tras 8 semanas, el grupo de fisioterapia tiene mucho menos dolor. ¿Qué afirmación está mejor respaldada?',
      ],
      choices: [
        [
          'Physical therapy reduces knee pain for all adults nationwide because 120 volunteers were randomly assigned.',
          'La fisioterapia reduce el dolor de rodilla en todos los adultos del país porque los 120 fueron asignados al azar.',
        ],
        [
          'Only an association exists between therapy and pain relief, because the 120 participants volunteered.',
          'Solo existe asociación entre la terapia y el alivio del dolor, porque los 120 participantes fueron voluntarios.',
        ],
        [
          'Physical therapy caused greater pain relief for people like these 120 volunteers, but may not generalize to all adults.',
          'La fisioterapia causó mayor alivio en personas similares a estos 120 voluntarios, pero quizá no generalice a todos los adultos.',
        ],
        [
          'Neither causation nor association can be concluded unless at least 1000 volunteers join the clinic study.',
          'No puede concluirse ni causalidad ni asociación a menos que al menos 1000 voluntarios entren al estudio.',
        ],
      ],
      answer: 2,
      why: [
        'Random assignment establishes cause and effect for people like these 120 volunteers, while lack of random selection blocks generalizing to all adults.',
        'La asignación aleatoria establece causa y efecto en personas similares a estos 120 voluntarios, mientras la falta de selección aleatoria impide generalizar a todos los adultos.',
      ],
    },
    {
      q: [
        'A school observes that 300 randomly selected students who eat breakfast earn higher math scores. Which change is needed to test whether breakfast causes higher math scores at that school?',
        'Una escuela observa que 300 estudiantes elegidos al azar que desayunan sacan mejores notas en matemáticas. ¿Qué cambio se requiere para probar si desayunar causa mejores notas en esa escuela?',
      ],
      choices: [
        [
          'Increase the random observational survey from 300 students to 900 students at the same school.',
          'Aumentar la encuesta observacional aleatoria de 300 estudiantes a 900 estudiantes en la misma escuela.',
        ],
        [
          'Randomly assign the 300 randomly selected students into a breakfast group and a no-breakfast control group.',
          'Asignar al azar a los 300 estudiantes elegidos aleatoriamente a un grupo con desayuno y un control sin desayuno.',
        ],
        [
          'Let the 300 students choose their own group so everyone feels comfortable before the math test.',
          'Dejar que los 300 estudiantes elijan su propio grupo para que todos se sientan cómodos antes del examen.',
        ],
        [
          'Survey 300 students across several nearby schools instead of observing students at one school.',
          'Encuestar a 300 estudiantes en varias escuelas cercanas en vez de observar en una sola escuela.',
        ],
      ],
      answer: 1,
      why: [
        'Only random assignment to treatment and control balances confounding variables to test causation.',
        'Solo la asignación aleatoria a tratamiento y control equilibra variables confusoras para probar causalidad.',
      ],
    },
    {
      q: [
        'From a district of 3000 grade 9 students, 200 are randomly selected and randomly assigned equally to a tutoring app (100) or standard review (100). If 81 app users and 63 control students master the unit, how many more grade 9 students in the district are estimated to master the unit using the app?',
        'De un distrito de 3000 estudiantes de grado 9, se eligen 200 al azar y se asignan por igual a una app de tutoría (100) o repaso normal (100). Si 81 con la app y 63 en control dominan la unidad, ¿cuántos estudiantes más de grado 9 del distrito se estima que la dominarían con la app?',
      ],
      choices: ['18', '1890', '2430', '540'],
      answer: 3,
      why: [
        'Causal lift is (81 − 63)/100 = 18/100 = 0.18, and 0.18 × 3000 = 540 more grade 9 students.',
        'La mejora causal es (81 − 63)/100 = 18/100 = 0.18, y 0.18 × 3000 = 540 estudiantes más de grado 9.',
      ],
    },
    {
      q: [
        'A town has 2500 middle schoolers out of 6000 total students. Researchers randomly select 100 middle schoolers and randomly assign 50 to a reading workshop (41 improve) and 50 to standard class (29 improve). How many more students in the valid target population are estimated to improve from the workshop?',
        'Una ciudad tiene 2500 estudiantes de secundaria básica de 6000 estudiantes totales. Se seleccionan al azar 100 de secundaria básica y se asignan al azar 50 a un taller de lectura (41 mejoran) y 50 a clase normal (29 mejoran). ¿Cuántos estudiantes más de la población objetivo válida se estima que mejorarían con el taller?',
      ],
      choices: ['300', '1440', '600', '2050'],
      answer: 2,
      why: [
        'Generalize only to the 2500 middle schoolers: causal lift is (41 − 29)/50 = 12/50 = 0.24, and 0.24 × 2500 = 600.',
        'Generaliza solo a los 2500 de secundaria básica: la mejora causal es (41 − 29)/50 = 12/50 = 0.24, y 0.24 × 2500 = 600.',
      ],
    },
  ]),
}

/* ============================================================================
 * Unit Export: U18
 * ========================================================================== */

export const U18: Unit = {
  id: 'u18',
  title: L('Probability & Statistical Inference', 'Probabilidad e inferencia estadística'),
  summary: L(
    'Basic and complementary probability, two-way tables and conditional probability, random sampling and margin of error, and observational studies vs. experiments.',
    'Probabilidad básica y complementaria, tablas de doble entrada y probabilidad condicional, muestreo aleatorio y margen de error, y estudios observacionales frente a experimentos.',
  ),
  lessons: [LESSON_18_1, LESSON_18_2, LESSON_18_3, LESSON_18_4],
}

/* ============================================================================
 * Practice Generators: P18
 * ========================================================================== */

// Denominators with no factor of 8, 40, or 125 so reduced fractions never have 3-decimal floats.
const CLEAN_DENS = [10, 12, 15, 18, 20, 25, 30, 36, 45, 50]

export const P18: Record<string, (rand?: Rand) => Question> = {
  'probability-basics': (rand = Math.random) => {
    const mode = int(rand, 0, 2)
    if (mode === 0) {
      const total = CLEAN_DENS[int(rand, 0, CLEAN_DENS.length - 1)]
      const k = int(rand, 2, total - 2)
      const comp = total - k
      const [a, b] = frac(comp, total)
      const ans = `${a}/${b}`
      const reduced = a !== comp ? ` = ${ans}` : ''
      return make(
        'probability-basics',
        [
          `A box holds ${total} cards, and ${k} of them are red. Find the probability (as a simplified fraction) of drawing a card that is not red.`,
          `Una caja tiene ${total} tarjetas y ${k} de ellas son rojas. Halla la probabilidad (como fracción simplificada) de sacar una tarjeta que no sea roja.`,
        ],
        ans,
        [
          `Use the complement: ${total} − ${k} = ${comp} non-red cards, so the probability is ${comp}/${total}${reduced}.`,
          `Usa el complemento: ${total} − ${k} = ${comp} tarjetas no rojas, así que la probabilidad es ${comp}/${total}${reduced}.`,
        ],
      )
    }
    if (mode === 1) {
      let c = int(rand, 11, 89)
      if (c % 10 === 0) c += 3
      const comp = 100 - c
      const pStr = (c / 100).toFixed(2)
      const ans = (comp / 100).toFixed(2)
      return make(
        'probability-basics',
        [
          `The probability that event A occurs is ${pStr}. Compute the complementary probability P(not A) as a decimal.`,
          `La probabilidad de que ocurra el evento A es ${pStr}. Calcula la probabilidad complementaria P(no A) como decimal.`,
        ],
        ans,
        [
          `Subtract from 1: 1 − ${pStr} = ${ans}.`,
          `Resta de 1: 1 − ${pStr} = ${ans}.`,
        ],
      )
    }
    const total = CLEAN_DENS[int(rand, 3, CLEAN_DENS.length - 1)] // 18..50
    const both = int(rand, 2, Math.max(3, Math.floor(total / 5)))
    const onlyA = int(rand, 2, Math.floor(total / 3))
    const onlyB = int(rand, 2, Math.max(3, total - both - onlyA - 2))
    const countA = onlyA + both
    const countB = onlyB + both
    const fav = countA + countB - both
    const [a, b] = frac(fav, total)
    const ans = `${a}/${b}`
    const reduced = a !== fav ? ` = ${ans}` : ''
    return make(
      'probability-basics',
      [
        `In a club of ${total} students, ${countA} play soccer, ${countB} play chess, and ${both} play both. Find the probability (as a simplified fraction) a random student plays soccer or chess.`,
        `En un club de ${total} estudiantes, ${countA} juegan fútbol, ${countB} juegan ajedrez y ${both} juegan ambos. Halla la probabilidad (como fracción simplificada) de que un estudiante al azar juegue fútbol o ajedrez.`,
      ],
      ans,
      [
        `Subtract the overlap once: ${countA} + ${countB} − ${both} = ${fav}, so the probability is ${fav}/${total}${reduced}.`,
        `Resta el solapamiento una vez: ${countA} + ${countB} − ${both} = ${fav}, así que la probabilidad es ${fav}/${total}${reduced}.`,
      ],
    )
  },

  'conditional-two-way': (rand = Math.random) => {
    const mode = int(rand, 0, 1)
    if (mode === 0) {
      const r1 = CLEAN_DENS[int(rand, 1, CLEAN_DENS.length - 1)] // 12..50
      const r2 = CLEAN_DENS[int(rand, 1, CLEAN_DENS.length - 1)]
      const a = int(rand, 2, r1 - 2)
      const b = r1 - a
      const c = int(rand, 2, r2 - 2)
      const d = r2 - c
      const total = r1 + r2
      const pickA = rand() < 0.5
      const num = pickA ? a : c
      const den = pickA ? r1 : r2
      const [p, q] = frac(num, den)
      const ans = `${p}/${q}`
      const reduced = p !== num ? ` = ${ans}` : ''
      const grpEn = pickA ? 'Group A' : 'Group B'
      const grpEs = pickA ? 'Grupo A' : 'Grupo B'
      return make(
        'conditional-two-way',
        [
          `In a two-way table of ${total} students, ${r1} are in Group A (${a} passed, ${b} did not) and ${r2} are in Group B (${c} passed, ${d} did not). If a student from ${grpEn} is selected at random, find the probability (as a simplified fraction) they passed.`,
          `En una tabla de doble entrada de ${total} estudiantes, ${r1} están en el Grupo A (${a} aprobaron, ${b} no) y ${r2} están en el Grupo B (${c} aprobaron, ${d} no). Si se elige al azar a alguien del ${grpEs}, halla la probabilidad (como fracción simplificada) de que aprobara.`,
        ],
        ans,
        [
          `Restrict the denominator to ${grpEn} (${den}): ${num} passed, giving ${num}/${den}${reduced}.`,
          `Restringe el denominador al ${grpEs} (${den}): ${num} aprobaron, dando ${num}/${den}${reduced}.`,
        ],
      )
    }
    const col1 = CLEAN_DENS[int(rand, 1, CLEAN_DENS.length - 1)] // 12..50
    const a = int(rand, 2, col1 - 2)
    const c = col1 - a
    const b = int(rand, 4, 28)
    const d = int(rand, 4, 28)
    const askGrade11 = rand() < 0.5
    const num = askGrade11 ? a : c
    const [p, q] = frac(num, col1)
    const ans = `${p}/${q}`
    const reduced = p !== num ? ` = ${ans}` : ''
    const whoEn = askGrade11 ? 'in Grade 11' : 'in Grade 12'
    const whoEs = askGrade11 ? 'de grado 11' : 'de grado 12'
    return make(
      'conditional-two-way',
      [
        `In a two-way table, ${a} Grade 11 students and ${c} Grade 12 students joined robotics, while ${b} Grade 11 students and ${d} Grade 12 students joined debate. If a student who joined robotics is chosen at random, find the probability (as a simplified fraction) they are ${whoEn}.`,
        `En una tabla de doble entrada, ${a} estudiantes de grado 11 y ${c} de grado 12 entraron a robótica, mientras ${b} de grado 11 y ${d} de grado 12 entraron a debate. Si se elige al azar a alguien que entró a robótica, halla la probabilidad (como fracción simplificada) de que sea ${whoEs}.`,
      ],
      ans,
      [
        `Restrict to robotics: ${a} + ${c} = ${col1} students in robotics, giving ${num}/${col1}${reduced}.`,
        `Restringe a robótica: ${a} + ${c} = ${col1} estudiantes en robótica, dando ${num}/${col1}${reduced}.`,
      ],
    )
  },

  'sampling-margin-error': (rand = Math.random) => {
    const mode = int(rand, 0, 1)
    if (mode === 0) {
      const sampleSizes = [20, 25, 40, 50, 80, 100, 200]
      const n = sampleSizes[int(rand, 0, sampleSizes.length - 1)]
      const mult = int(rand, 6, 35)
      const pop = n * mult
      const k = int(rand, Math.ceil(n * 0.2), Math.floor(n * 0.85))
      const est = k * mult
      const ans = String(est)
      return make(
        'sampling-margin-error',
        [
          `In a random sample of ${n} residents from a town of ${pop} residents, ${k} support building a park. Estimate how many residents in the town support the park.`,
          `En una muestra aleatoria de ${n} residentes de una ciudad de ${pop} residentes, ${k} apoyan construir un parque. Estima cuántos residentes de la ciudad apoyan el parque.`,
        ],
        ans,
        [
          `Scale the sample proportion by the population: (${k}/${n}) × ${pop} = ${k} × ${mult} = ${est}.`,
          `Escala la proporción muestral por la población: (${k}/${n}) × ${pop} = ${k} × ${mult} = ${est}.`,
        ],
      )
    }
    const p = int(rand, 25, 78)
    const me = int(rand, 2, 9)
    const upper = rand() < 0.5
    const bound = upper ? p + me : p - me
    const ans = String(bound)
    return make(
      'sampling-margin-error',
      [
        `A random survey estimates ${p}% approval with a ${me}% margin of error. Find the ${upper ? 'upper' : 'lower'} bound of the plausible percentage (enter the number only).`,
        `Una encuesta aleatoria estima ${p}% de aprobación con un margen de error de ${me}%. Halla el límite ${upper ? 'superior' : 'inferior'} del porcentaje plausible (escribe solo el número).`,
      ],
      ans,
      [
        `${upper ? 'Add' : 'Subtract'} the margin of error: ${p} ${upper ? '+' : '−'} ${me} = ${bound}.`,
        `${upper ? 'Suma' : 'Resta'} el margen de error: ${p} ${upper ? '+' : '−'} ${me} = ${bound}.`,
      ],
    )
  },

  'studies-vs-experiments': (rand = Math.random) => {
    const mode = int(rand, 0, 1)
    if (mode === 0) {
      const armSizes = [25, 50, 100]
      const g = armSizes[int(rand, 0, armSizes.length - 1)]
      const mult = int(rand, 12, 60)
      const popN = g * mult
      const allN = popN + g * int(rand, 10, 35)
      const ctrl = int(rand, Math.round(g * 0.3), Math.round(g * 0.58))
      const diff = int(rand, Math.max(3, Math.round(g * 0.12)), Math.round(g * 0.32))
      const treat = ctrl + diff
      const est = diff * mult
      const ans = String(est)
      return make(
        'studies-vs-experiments',
        [
          `A district has ${popN} high schoolers out of ${allN} total students. Researchers randomly select ${2 * g} high schoolers and randomly assign ${g} to a new study method (${treat} improve) and ${g} to standard review (${ctrl} improve). Estimate how many more students in the valid target population would improve with the new method.`,
          `Un distrito tiene ${popN} estudiantes de secundaria superior de ${allN} estudiantes totales. Se seleccionan al azar ${2 * g} de secundaria superior y se asignan al azar ${g} a un nuevo método (${treat} mejoran) y ${g} a repaso normal (${ctrl} mejoran). Estima cuántos estudiantes más de la población objetivo válida mejorarían con el nuevo método.`,
        ],
        ans,
        [
          `Generalize only to the ${popN} high schoolers: (${treat} − ${ctrl})/${g} = ${diff}/${g}, and (${diff}/${g}) × ${popN} = ${diff} × ${mult} = ${est}.`,
          `Generaliza solo a los ${popN} de secundaria superior: (${treat} − ${ctrl})/${g} = ${diff}/${g}, y (${diff}/${g}) × ${popN} = ${diff} × ${mult} = ${est}.`,
        ],
      )
    }
    const pCtrl = int(rand, 30, 58)
    const lift = int(rand, 8, 28)
    const pTreat = pCtrl + lift
    const hundreds = int(rand, 8, 50)
    const popN = hundreds * 100
    const est = lift * hundreds
    const ans = String(est)
    return make(
      'studies-vs-experiments',
      [
        `From a town of ${popN} residents, 200 are randomly selected and randomly assigned equally to a treatment group (${pTreat}% improve) or a control group (${pCtrl}% improve). Estimate how many more town residents would improve under the treatment.`,
        `De una ciudad de ${popN} residentes, se seleccionan 200 al azar y se asignan por igual a un grupo de tratamiento (${pTreat}% mejora) o control (${pCtrl}% mejora). Estima cuántos residentes más de la ciudad mejorarían con el tratamiento.`,
      ],
      ans,
      [
        `Causal lift is ${pTreat}% − ${pCtrl}% = ${lift}%. Scaling to ${popN} residents gives (${lift}/100) × ${popN} = ${est}.`,
        `La mejora causal es ${pTreat}% − ${pCtrl}% = ${lift}%. Al escalar a ${popN} residentes resulta (${lift}/100) × ${popN} = ${est}.`,
      ],
    )
  },
}

/* ============================================================================
 * History Sidebar Notes: H18
 * ========================================================================== */

export const H18: Record<string, HistoryNote> = {
  '18.1': note(
    ['Paris & Toulouse · 1654', 'París y Toulouse · 1654'],
    ['The 1654 Gambling Letters That Founded Probability', 'Las cartas de juego de 1654 que fundaron la probabilidad'],
    ['Blaise Pascal & Pierre de Fermat', 'Blaise Pascal y Pierre de Fermat'],
    [
      'In 1654, French writer and gambler Chevalier de Méré asked Blaise Pascal how to divide the stakes fairly when a dice game ends before anyone wins. Over that summer, Pascal and Pierre de Fermat traded a celebrated series of letters counting equally likely future outcomes and complements—turning parlor dice puzzles into modern probability theory.',
      'En 1654, el escritor y jugador francés Chevalier de Méré preguntó a Blaise Pascal cómo repartir el premio con justicia si una partida de dados terminaba antes de ganar. Ese verano, Pascal y Pierre de Fermat intercambiaron célebres cartas contando resultados igualmente probables y complementos, fundando la teoría moderna de la probabilidad.',
    ],
    ['Probability', 'Probabilidad'],
    ['Latin probabilis (“provable, credible”), from probare (“to test, prove”)', 'Del latín probabilis («probable, demostrable»), de probare («probar, ensayar»)'],
    [
      'Before Pascal and Fermat’s 1654 letters, courts and merchants had no standard math for fair odds—today those same complement and addition rules power weather forecasts and insurance!',
      'Antes de las cartas de Pascal y Fermat de 1654, tribunales y mercaderes no tenían una matemática estándar para las probabilidades: ¡hoy esas mismas reglas impulsan pronósticos del tiempo y seguros!',
    ],
  ),
  '18.2': note(
    ['Tunbridge Wells, England · 1763', 'Tunbridge Wells, Inglaterra · 1763'],
    ['Thomas Bayes and Shrinking the World to What You Know', 'Thomas Bayes y reducir el mundo a lo que ya sabes'],
    ['Thomas Bayes & Richard Price', 'Thomas Bayes y Richard Price'],
    [
      'English minister and mathematician Thomas Bayes investigated how fresh evidence updates the probability of an event—shrinking the sample space to only the outcomes matching what you already know. Published in 1763 by his friend Richard Price after Bayes’s death, Bayes’s theorem became the mathematical foundation of conditional probability and modern data inference.',
      'El ministro y matemático inglés Thomas Bayes investigó cómo una evidencia nueva actualiza la probabilidad de un evento, reduciendo el espacio muestral solo a los casos compatibles con lo ya observado. Publicado en 1763 por su amigo Richard Price tras su muerte, el teorema de Bayes fundó la probabilidad condicional moderna.',
    ],
    ['Conditional', 'Condicional'],
    ['Latin condicio (“stipulation, agreement”), from con- (“together”) + dicere (“to state”)', 'Del latín condicio («condición, estipulación»), de con- («junto») + dicere («declarar»)'],
    [
      'Every time your phone filters spam, updates GPS arrival times, or interprets a medical test result, software applies Bayes’s conditional-probability logic to shrink the possibilities!',
      'Cada vez que tu teléfono filtra correo basura, ajusta tiempos de GPS o interpreta una prueba médica, aplica la lógica de probabilidad condicional de Bayes para reducir las posibilidades.',
    ],
  ),
  '18.3': note(
    ['London & USA · 1934–1936', 'Londres y EE. UU. · 1934–1936'],
    ['How a Small Random Sample Beat a Two-Million-Card Poll', 'Cómo una pequeña muestra aleatoria venció a dos millones de boletas'],
    ['Jerzy Neyman & George Gallup', 'Jerzy Neyman y George Gallup'],
    [
      'In 1934, Polish statistician Jerzy Neyman proved mathematically why probability-based random samples and confidence intervals beat massive unrepresentative surveys. Two years later, in the 1936 election, the Literary Digest mailed 10 million ballots and collected over 2 million biased replies—yet George Gallup’s random sample of 50 thousand voters called the winner accurately.',
      'En 1934, el estadístico polaco Jerzy Neyman demostró matemáticamente por qué las muestras aleatorias y los intervalos de confianza superan a encuestas masivas sin representatividad. Dos años después, en la elección de 1936, Literary Digest envió 10 millones de boletas y reunió 2 millones de respuestas sesgadas, pero la muestra aleatoria de 50 mil votantes de George Gallup acertó el resultado.',
    ],
    ['Sample & Margin', 'Muestra y margen'],
    ['Old French essample via Latin exemplum (“a specimen cut out”) and Latin margo (“edge, border”)', 'Del latín monstra / exemplum («muestra tomada de un conjunto») y del latín margo («borde, límite»)'],
    [
      'The Literary Digest had predicted elections correctly since 1916, yet its 1936 mailing list came mainly from car owners and telephone directories—proving 2 million biased ballots cannot defeat one representative random sample!',
      'Literary Digest había acertado elecciones desde 1916, pero su lista de 1936 salía sobre todo de dueños de autos y guías telefónicas: ¡2 millones de boletas sesgadas no vencen a una muestra aleatoria representativa!',
    ],
  ),
  '18.4': note(
    ['Rothamsted, England · 1920s–1935', 'Rothamsted, Inglaterra · años 1920–1935'],
    ['Ronald Fisher’s Lady Tasting Tea and Random Assignment', 'La dama que prueba el té de Ronald Fisher y la asignación aleatoria'],
    ['Ronald Fisher & Muriel Bristol', 'Ronald Fisher y Muriel Bristol'],
    [
      'At an English afternoon tea in the 1920s, biologist Muriel Bristol claimed she could taste whether milk or tea was poured first. Statistician Ronald Fisher designed a blind randomized test of 8 cups and later formalized randomized controlled experiments in his 1935 book—showing how random assignment separates genuine cause from hidden confounding variables.',
      'En una merienda inglesa de los años 1920, la bióloga Muriel Bristol afirmó distinguir si se servía primero la leche o el té. El estadístico Ronald Fisher diseñó una prueba ciega aleatorizada de 8 tazas y en 1935 formalizó los experimentos controlados aleatorizados, mostrando cómo la asignación aleatoria separa la causa real de las confusoras ocultas.',
    ],
    ['Experiment', 'Experimento'],
    ['Latin experimentum (“a trial, test”), from experiri (“to try, put to the test”)', 'Del latín experimentum («prueba, ensayo»), de experiri («poner a prueba»)'],
    [
      'Colleagues at Rothamsted reported that Muriel Bristol identified all 8 cups accurately in Fisher’s famous tea experiment—an outcome with only a 1 in 70 chance by pure guessing!',
      'Los colegas en Rothamsted contaron que Muriel Bristol acertó las 8 tazas en el famoso experimento del té de Fisher, ¡un resultado con apenas 1 posibilidad en 70 por puro azar!',
    ],
  ),
}
