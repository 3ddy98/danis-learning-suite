// Unit 17 (Digital SAT Math — Problem-Solving & Data Analysis): lessons 17.1–17.4.
// Authoring rules: docs/AUTHORING.md and src/data/AGENTS.md.
import { L, type Example, type Fn, type HistoryNote, type Lesson, type Question, type Scene, type Unit } from '../../../types'
import type { Rand } from '../../../assessmentLogic'
import { quiz } from '../part2/kit'
import { int, nonZero, n, term, par, make } from '../practiceKit'

type PlaneScene = Extract<Scene, { kind: 'plane' }>
type MorePlane = Omit<PlaneScene, 'kind' | 'x' | 'y'>

const no = (doEn: string, doEs: string, whyEn: string, whyEs: string) => ({ do: L(doEn, doEs), why: L(whyEn, whyEs) })
const line = (m: number, b: number): Fn => ({ type: 'line', m, b })
const quad = (a: number, b: number, c: number): Fn => ({ type: 'quad', a, b, c })
const expFn = (a: number, b: number): Fn => ({ type: 'exp', a, b })
const plane = (x: [number, number], y: [number, number], more: MorePlane): PlaneScene => ({ kind: 'plane', x, y, ...more })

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

/* ==================== 17.1 Worked Examples & Figure ==================== */

const NL171_START: Scene = {
  kind: 'numberline', min: 4, max: 20, step: 2,
  points: [{ v: 6 }, { v: 8 }, { v: 10, tone: 'accent' }, { v: 14 }, { v: 18 }],
}
const NL171_END: Scene = {
  kind: 'numberline', min: 4, max: 20, step: 2,
  points: [
    { v: 6, tone: 'muted' },
    { v: 8, tone: 'muted' },
    { v: 10, label: L('median 10', 'mediana 10'), tone: 'good' },
    { v: 11, label: L('mean 11', 'media 11'), tone: 'accent2' },
    { v: 14, tone: 'muted' },
    { v: 18, tone: 'muted' },
  ],
}
const EX171: Example[] = [
  {
    title: L('Find the median and mean of {14, 6, 10, 8, 18, 10}', 'Halla la mediana y la media de {14, 6, 10, 8, 18, 10}'),
    start: '14, 6, 10, 8, 18, 10',
    scene: NL171_START,
    steps: [
      {
        op: 'rewrite',
        do: L('Sort the 6 values from least to greatest', 'Ordena los 6 valores de menor a mayor'),
        focus: '14, 6, 10, 8, 18, 10',
        math: '6, 8, 10, 10, 14, 18',
        why: L('Median depends on rank order, so sorting always comes first.', 'La mediana depende del orden, así que siempre se ordena primero.'),
        alts: [
          no('Average the two middle numbers before sorting', 'Promedia los dos números del centro antes de ordenar',
            'In the unsorted list the middle pair is 10 and 8, giving 9 instead of the true median 10.',
            'En la lista sin ordenar el par central es 10 y 8, que da 9 en lugar de la mediana real 10.'),
          no('Drop the repeated 10', 'Elimina el 10 repetido',
            'Every observation counts: dropping one 10 shrinks n from 6 to 5 and changes the mean.',
            'Cada observación cuenta: quitar un 10 reduce n de 6 a 5 y cambia la media.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Average the two middle values (positions 3 and 4)', 'Promedia los dos valores centrales (posiciones 3 y 4)'),
        focus: '10, 10',
        math: '(10 + 10)/2 = 10',
        why: L('Because n = 6 is even, the median is the average of the two middle terms, 10 and 10.', 'Como n = 6 es par, la mediana es el promedio de los dos términos centrales, 10 y 10.'),
        alts: [
          no('Average the minimum 6 and maximum 18', 'Promedia el mínimo 6 y el máximo 18',
            '(6 + 18)/2 = 12 is the midrange, not the median.',
            '(6 + 18)/2 = 12 es el punto medio de los extremos, no la mediana.'),
          no('Pick the fourth value without checking the third', 'Elige el cuarto valor sin revisar el tercero',
            'With an even count n = 6, you must always average both middle positions.',
            'Con una cantidad par n = 6, siempre debes promediar ambas posiciones centrales.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Add all 6 values and divide by 6 for the mean', 'Suma los 6 valores y divide entre 6 para hallar la media'),
        math: '(6 + 8 + 10 + 10 + 14 + 18)/6 = 11',
        why: L('The sum is 66, and 66 ÷ 6 = 11.', 'La suma es 66, y 66 ÷ 6 = 11.'),
        scene: NL171_END,
        alts: [
          no('Divide 66 by 5 distinct values', 'Divide 66 entre 5 valores distintos',
            'There are 6 values in the list, including both 10s, so divide by 6.',
            'Hay 6 valores en la lista, incluidos ambos 10, así que divide entre 6.'),
          no('Stop at the sum 66', 'Detente en la suma 66',
            '66 is the total; divide by the count 6 to get the mean 11.',
            '66 es el total; divide entre la cantidad 6 para obtener la media 11.'),
        ],
      },
    ],
    check: {
      math: '6 × 11 = 66',
      why: L('6 + 8 + 10 + 10 + 14 + 18 = 66 matches 6 × 11 = 66, and 10 sits right at the center.', '6 + 8 + 10 + 10 + 14 + 18 = 66 coincide con 6 × 11 = 66, y 10 queda justo en el centro.'),
    },
    answer: L('Median = 10, mean = 11', 'Mediana = 10, media = 11'),
  },
  {
    title: L('Four quiz scores are 78, 84, 82, 92. Find score 5 for a mean of 85', 'Cuatro notas son 78, 84, 82, 92. Halla la nota 5 para una media de 85'),
    start: '(78 + 84 + 82 + 92 + x)/5 = 85',
    scene: {
      kind: 'table',
      head: [L('Quiz', 'Prueba'), '1', '2', '3', '4', '5'],
      rows: [[L('Score', 'Nota'), '78', '84', '82', '92', 'x']],
      focus: { col: 5 },
    },
    steps: [
      {
        op: 'combine',
        do: L('Add the 4 known scores', 'Suma las 4 notas conocidas'),
        focus: '78 + 84 + 82 + 92',
        math: '(336 + x)/5 = 85',
        why: L('78 + 84 + 82 + 92 = 336 combines the known points.', '78 + 84 + 82 + 92 = 336 agrupa los puntos ya obtenidos.'),
        alts: [
          no('Divide by 4 instead of 5', 'Divide entre 4 en vez de 5',
            'Including the missing score x makes 5 quizzes in total, not 4.',
            'Al incluir la nota faltante x son 5 pruebas en total, no 4.'),
          no('Average the 4 scores and stop at 84', 'Promedia las 4 notas y detente en 84',
            '336 ÷ 4 = 84 is the current average; you still need x to lift the 5-quiz mean to 85.',
            '336 ÷ 4 = 84 es el promedio actual; aún falta hallar x para llevar la media de 5 pruebas a 85.'),
        ],
      },
      {
        op: 'both',
        do: L('Multiply both sides by 5 to find the target total', 'Multiplica ambos lados por 5 para hallar el total objetivo'),
        sym: '×5',
        focus: '/5',
        math: '336 + x = 425',
        why: L('Total = mean × n, so 5 quizzes averaging 85 require 85 × 5 = 425 points.', 'Total = media × n, así que 5 pruebas con media 85 requieren 85 × 5 = 425 puntos.'),
        scene: { kind: 'balance', left: ['336', 'x'], right: ['425'] },
        alts: [
          no('Multiply 85 by 4 instead of 5', 'Multiplica 85 por 4 en vez de 5',
            'There are 5 quizzes including x, so the target total is 85 × 5 = 425.',
            'Hay 5 pruebas incluyendo x, así que el total objetivo es 85 × 5 = 425.'),
          no('Subtract 336 before multiplying by 5', 'Resta 336 antes de multiplicar por 5',
            '336 is inside the fraction divided by 5, so clear /5 first.',
            '336 está dentro de la fracción dividida entre 5, así que elimina /5 primero.'),
        ],
      },
      {
        op: 'both',
        do: L('Subtract 336 from both sides', 'Resta 336 a ambos lados'),
        sym: '−336',
        focus: '336',
        math: 'x = 89',
        why: L('425 − 336 = 89 gives the exact score needed on quiz 5.', '425 − 336 = 89 da la nota exacta necesaria en la prueba 5.'),
        scene: { kind: 'balance', left: ['x'], right: ['89'], leave: [['336'], ['336']] },
        alts: [
          no('Add 336 to 425', 'Suma 336 a 425',
            '336 was added to x, so subtract 336 to isolate x.',
            '336 estaba sumado a x, así que resta 336 para despejar x.'),
          no('Guess 86 because 84 + 2 = 86', 'Prueba 86 porque 84 + 2 = 86',
            '86 only raises the sum to 422, giving mean 422 ÷ 5 = 84.4, below 85.',
            '86 solo sube la suma a 422, dando media 422 ÷ 5 = 84.4, por debajo de 85.'),
        ],
      },
    ],
    check: {
      math: '(336 + 89)/5 = 85',
      why: L('336 + 89 = 425, and 425 ÷ 5 = 85.', '336 + 89 = 425, y 425 ÷ 5 = 85.'),
    },
    answer: L('x = 89', 'x = 89'),
  },
  {
    title: L('Find the median in a frequency table, then replace 14 with outlier 32', 'Halla la mediana en una tabla de frecuencias y cambia 14 por el valor atípico 32'),
    start: 'n = 2 + 3 + 3 + 1',
    scene: {
      kind: 'table',
      head: [L('Score', 'Nota'), L('Count', 'Frecuencia')],
      rows: [['5', '2'], ['7', '3'], ['9', '3'], ['14', '1']],
      focus: { col: 1 },
    },
    steps: [
      {
        op: 'evaluate',
        do: L('Add the counts to get total observations n', 'Suma las frecuencias para hallar el total n'),
        focus: '2 + 3 + 3 + 1',
        math: 'n = 9',
        why: L('The total count is 2 + 3 + 3 + 1 = 9 scores, not 4 rows.', 'El total es 2 + 3 + 3 + 1 = 9 notas, no 4 filas.'),
        alts: [
          no('Use n = 4 for the 4 distinct rows', 'Usa n = 4 por las 4 filas distintas',
            'Each score repeats according to its count, so add the counts to find n = 9.',
            'Cada nota se repite según su frecuencia, así que suma las frecuencias para obtener n = 9.'),
          no('Add the score column 5 + 7 + 9 + 14', 'Suma la columna de notas 5 + 7 + 9 + 14',
            'That ignores how many times each score occurs; frequencies give the count n.',
            'Eso ignora cuántas veces aparece cada nota; las frecuencias dan la cantidad n.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Find the middle rank (n + 1)/2', 'Halla la posición central (n + 1)/2'),
        focus: '9',
        math: '(9 + 1)/2 = 5',
        why: L('For 9 ordered scores, position 5 sits in the exact middle (4 below, 4 above).', 'Para 9 notas ordenadas, la posición 5 queda justo en el medio (4 abajo, 4 arriba).'),
        alts: [
          no('Divide 9 by 2 and take position 4', 'Divide 9 entre 2 y toma la posición 4',
            'Position 4 has 3 values below and 5 above; the true middle of 9 is (9 + 1)/2 = 5.',
            'La posición 4 deja 3 valores abajo y 5 arriba; el centro real de 9 es (9 + 1)/2 = 5.'),
          no('Average the two middle rows 7 and 9', 'Promedia las dos filas centrales 7 y 9',
            'Averaging distinct scores ignores frequencies; count positions down the frequency column.',
            'Promediar notas distintas ignora las frecuencias; cuenta posiciones en la columna de frecuencia.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Count cumulative frequencies to locate position 5', 'Suma frecuencias acumuladas hasta la posición 5'),
        focus: '5',
        math: '2 + 3 = 5',
        why: L('Positions 1–2 hold score 5, and positions 3–5 hold score 7, so the median is 7.', 'Las posiciones 1–2 tienen nota 5 y las posiciones 3–5 tienen nota 7, así que la mediana es 7.'),
        scene: {
          kind: 'table',
          head: [L('Score', 'Nota'), L('Count', 'Frecuencia')],
          rows: [['5', '2'], ['7', '3'], ['9', '3'], ['14', '1']],
          focus: { row: 1 },
        },
        alts: [
          no('Read score 9 from the third row', 'Lee la nota 9 en la tercera fila',
            'Score 9 starts at position 6, which is past the middle position 5.',
            'La nota 9 empieza en la posición 6, ya pasada la posición central 5.'),
          no('Read score 5 from the first row', 'Lee la nota 5 en la primera fila',
            'Score 5 only covers positions 1–2; position 5 falls in the row for score 7.',
            'La nota 5 solo cubre posiciones 1–2; la posición 5 cae en la fila de la nota 7.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Replace 14 with 32 (+18 to the sum) and check the mean shift', 'Cambia 14 por 32 (+18 en la suma) y calcula el cambio en la media'),
        math: '(32 − 14)/9 = 2',
        why: L('The sum grows by 18 across 9 values, lifting the mean by 2 (from 8 to 10), while position 5 stays 7.', 'La suma sube 18 entre 9 valores, elevando la media en 2 (de 8 a 10), mientras la posición 5 sigue siendo 7.'),
        scene: {
          kind: 'table',
          head: [L('Score', 'Nota'), L('Count', 'Frecuencia')],
          rows: [['5', '2'], ['7', '3'], ['9', '3'], ['32', '1']],
          focus: { row: 3 },
        },
        alts: [
          no('Say both median and mean rise by 2', 'Decir que mediana y media suben en 2',
            'Changing the top value does not alter rank order, so the median stays 7.',
            'Cambiar el valor máximo no altera el orden, así que la mediana permanece en 7.'),
          no('Say the mean rises by 18', 'Decir que la media sube en 18',
            'The sum increases by 18, which spreads over all 9 values: 18 ÷ 9 = 2.',
            'La suma aumenta en 18, repartidos entre los 9 valores: 18 ÷ 9 = 2.'),
        ],
      },
    ],
    check: {
      math: '72/9 = 8, 90/9 = 10',
      why: L('Original sum 2(5) + 3(7) + 3(9) + 14 = 72 gives mean 8; new sum 90 gives mean 10, while median stays 7.', 'La suma original 2(5) + 3(7) + 3(9) + 14 = 72 da media 8; la nueva suma 90 da media 10, y la mediana sigue en 7.'),
    },
    answer: L('Median stays 7; mean rises from 8 to 10 (+2)', 'La mediana sigue en 7; la media sube de 8 a 10 (+2)'),
  },
]

const FIG171: Lesson['figure'] = {
  scene: {
    kind: 'numberline', min: 0, max: 26, step: 2,
    points: [
      { v: 2, tone: 'muted' },
      { v: 4, label: L('median 4', 'mediana 4'), tone: 'good' },
      { v: 6, tone: 'muted' },
      { v: 8, label: L('mean 8', 'media 8'), tone: 'accent2' },
      { v: 24, label: L('outlier 24', 'atípico 24'), tone: 'bad' },
    ],
    hops: [{ from: 5, to: 8, label: '+3' }],
  },
  caption: L('In {2, 4, 4, 6, 24}, the single outlier 24 pulls the mean up by +3 (from 5 to 8), while the median stays locked at 4.', 'En {2, 4, 4, 6, 24}, el único valor atípico 24 arrastra la media en +3 (de 5 a 8), mientras la mediana sigue fija en 4.'),
}

/* ==================== 17.2 Worked Examples, Game & Figure ==================== */

const NL172_IQR: Scene = {
  kind: 'numberline', min: 10, max: 38, step: 4,
  points: [
    { v: 12, tone: 'muted' },
    { v: 15, label: 'Q₁ = 15', tone: 'accent' },
    { v: 22, label: '22', tone: 'good' },
    { v: 30, label: 'Q₃ = 30', tone: 'accent' },
    { v: 35, tone: 'muted' },
  ],
  shade: [{ from: 15, to: 30, tone: 'accent' }],
  spans: [{ from: 15, to: 30, label: '15' }],
}

const EX172: Example[] = [
  {
    title: L('Find the range and IQR of {12, 15, 19, 22, 26, 30, 35}', 'Halla el rango y el RIC de {12, 15, 19, 22, 26, 30, 35}'),
    start: '12, 15, 19, 22, 26, 30, 35',
    scene: {
      kind: 'numberline', min: 10, max: 38, step: 4,
      points: [{ v: 12 }, { v: 15 }, { v: 19 }, { v: 22, tone: 'good' }, { v: 26 }, { v: 30 }, { v: 35 }],
    },
    steps: [
      {
        op: 'split',
        do: L('Identify median 22 and split the remaining values into two halves', 'Identifica la mediana 22 y separa el resto en dos mitades'),
        focus: '22',
        math: '12, 15, 19 | 26, 30, 35',
        why: L('With odd count n = 7, exclude the middle value 22 to get two 3-number halves.', 'Con cantidad impar n = 7, excluye el valor central 22 para formar dos mitades de 3 datos.'),
        alts: [
          no('Include 22 in both halves', 'Incluye 22 en ambas mitades',
            'On the SAT, with odd n you exclude the overall median before finding Q₁ and Q₃.',
            'En el SAT, cuando n es impar se excluye la mediana general antes de hallar Q₁ y Q₃.'),
          no('Subtract 35 − 12 = 23 and stop', 'Resta 35 − 12 = 23 y detente',
            '23 is the full range; you still need Q₁ and Q₃ to compute the IQR.',
            '23 es el rango total; aún necesitas Q₁ y Q₃ para calcular el RIC.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Take the median of each half to find Q₁ and Q₃', 'Toma la mediana de cada mitad para hallar Q₁ y Q₃'),
        focus: '12, 15, 19',
        math: 'Q₁ = 15, Q₃ = 30',
        why: L('15 is the middle of 12, 15, 19, and 30 is the middle of 26, 30, 35.', '15 es el centro de 12, 15, 19, y 30 es el centro de 26, 30, 35.'),
        scene: NL172_IQR,
        alts: [
          no('Use the ends 12 and 26 as quartiles', 'Usa los extremos 12 y 26 como cuartiles',
            'Quartiles are the medians of the two halves, not their smallest elements.',
            'Los cuartiles son las medianas de ambas mitades, no sus elementos menores.'),
          no('Average all three values in each half', 'Promedia los tres valores de cada mitad',
            'Quartiles are medians, not means: (12 + 15 + 19)/3 is not 15.',
            'Los cuartiles son medianas, no medias: (12 + 15 + 19)/3 no es 15.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Subtract Q₁ from Q₃ to get the IQR', 'Resta Q₁ a Q₃ para obtener el RIC'),
        focus: 'Q₁ = 15, Q₃ = 30',
        math: '30 − 15 = 15',
        why: L('IQR = Q₃ − Q₁ = 30 − 15 = 15, while the full range is 35 − 12 = 23.', 'RIC = Q₃ − Q₁ = 30 − 15 = 15, mientras que el rango total es 35 − 12 = 23.'),
        alts: [
          no('Add Q₁ + Q₃ = 45', 'Suma Q₁ + Q₃ = 45',
            'Spread measures the width between Q₁ and Q₃, so subtract instead of adding.',
            'La dispersión mide el ancho entre Q₁ y Q₃, así que resta en vez de sumar.'),
          no('Report the full range 23 as the IQR', 'Reporta el rango total 23 como el RIC',
            '23 spans all values (35 − 12); IQR spans only the middle half (30 − 15 = 15).',
            '23 abarca todos los datos (35 − 12); el RIC abarca solo la mitad central (30 − 15 = 15).'),
        ],
      },
    ],
    check: {
      math: '35 − 12 = 23, 30 − 15 = 15',
      why: L('Range = 23 and IQR = 15; the middle 50% spans from 15 to 30.', 'Rango = 23 y RIC = 15; el 50% central va de 15 a 30.'),
    },
    answer: L('Range = 23, IQR = 15', 'Rango = 23, RIC = 15'),
  },
  {
    title: L('Find Q₁, Q₃, and IQR for an 8-value list: {5, 8, 10, 12, 16, 18, 22, 29}', 'Halla Q₁, Q₃ y RIC en una lista de 8 datos: {5, 8, 10, 12, 16, 18, 22, 29}'),
    start: '5, 8, 10, 12, 16, 18, 22, 29',
    scene: {
      kind: 'table',
      head: ['1', '2', '3', '4', '5', '6', '7', '8'],
      rows: [['5', '8', '10', '12', '16', '18', '22', '29']],
    },
    steps: [
      {
        op: 'split',
        do: L('Split the 8 sorted values into two equal halves of 4', 'Divide los 8 datos ordenados en dos mitades iguales de 4'),
        focus: '12, 16',
        math: '5, 8, 10, 12 | 16, 18, 22, 29',
        why: L('With even count n = 8, keep every value and split neatly between positions 4 and 5.', 'Con cantidad par n = 8, conserva todos los datos y divide entre las posiciones 4 y 5.'),
        alts: [
          no('Remove 12 and 16 before splitting', 'Quita 12 y 16 antes de dividir',
            'Never drop values when n is even; both 12 and 16 belong to their halves.',
            'Nunca elimines datos cuando n es par; tanto 12 como 16 pertenecen a sus mitades.'),
          no('Split into 3 values and 5 values', 'Divide en 3 valores y 5 valores',
            'Lower and upper halves must contain the same number of data points (4 each).',
            'Las mitades inferior y superior deben tener la misma cantidad de datos (4 cada una).'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Average the middle pair of each 4-number half', 'Promedia el par central de cada mitad de 4 datos'),
        focus: '8, 10',
        math: 'Q₁ = 9, Q₃ = 20',
        why: L('(8 + 10)/2 = 9 for the lower half, and (18 + 22)/2 = 20 for the upper half.', '(8 + 10)/2 = 9 en la mitad inferior, y (18 + 22)/2 = 20 en la mitad superior.'),
        scene: {
          kind: 'numberline', min: 0, max: 32, step: 4,
          points: [
            { v: 5, tone: 'muted' },
            { v: 9, label: 'Q₁ = 9', tone: 'accent' },
            { v: 14, label: '14', tone: 'good' },
            { v: 20, label: 'Q₃ = 20', tone: 'accent' },
            { v: 29, tone: 'muted' },
          ],
          shade: [{ from: 9, to: 20, tone: 'accent' }],
          spans: [{ from: 9, to: 20, label: '11' }],
        },
        alts: [
          no('Pick 8 and 22 without averaging', 'Elige 8 y 22 sin promediar',
            'Each half has 4 values (even), so you must average its two center values.',
            'Cada mitad tiene 4 datos (par), así que debes promediar sus dos valores centrales.'),
          no('Use 12 and 16 as Q₁ and Q₃', 'Usa 12 y 16 como Q₁ y Q₃',
            '12 and 16 are the middle of the whole list—their average 14 is the overall median.',
            '12 y 16 son el centro de toda la lista: su promedio 14 es la mediana general.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Subtract Q₁ from Q₃ to find the IQR', 'Resta Q₁ a Q₃ para hallar el RIC'),
        focus: 'Q₁ = 9, Q₃ = 20',
        math: '20 − 9 = 11',
        why: L('The middle 50% of the data spans a box width of 20 − 9 = 11.', 'El 50% central de los datos abarca un ancho de caja de 20 − 9 = 11.'),
        alts: [
          no('Divide 20 − 9 by 2', 'Divide 20 − 9 entre 2',
            'IQR is the full difference Q₃ − Q₁ = 11, not half of it.',
            'El RIC es la diferencia completa Q₃ − Q₁ = 11, no su mitad.'),
          no('Compute 29 − 5 = 24', 'Calcula 29 − 5 = 24',
            '24 is the full range, which includes the outer quarters.',
            '24 es el rango total, que incluye los cuartos extremos.'),
        ],
      },
    ],
    check: {
      math: '(8 + 10)/2 = 9, (18 + 22)/2 = 20, 20 − 9 = 11',
      why: L('Q₁ = 9, Q₃ = 20, and IQR = 20 − 9 = 11.', 'Q₁ = 9, Q₃ = 20 y RIC = 20 − 9 = 11.'),
    },
    answer: L('Q₁ = 9, Q₃ = 20, IQR = 11', 'Q₁ = 9, Q₃ = 20, RIC = 11'),
  },
  {
    title: L('Compare standard deviation of A {10, 14, 15, 16, 20} vs. B {10, 10, 15, 20, 20}, then shift A by +6', 'Compara la desviación estándar de A {10, 14, 15, 16, 20} y B {10, 10, 15, 20, 20}, y suma +6 a A'),
    start: '10, 14, 15, 16, 20 | 10, 10, 15, 20, 20',
    scene: {
      kind: 'table',
      head: [L('Set', 'Grupo'), L('Values', 'Valores'), L('Mean', 'Media'), L('Range', 'Rango')],
      rows: [
        ['A', '10, 14, 15, 16, 20', '15', '10'],
        ['B', '10, 10, 15, 20, 20', '15', '10'],
      ],
    },
    steps: [
      {
        op: 'evaluate',
        do: L('List each value’s distance from the shared mean 15', 'Escribe la distancia de cada valor a la media común 15'),
        focus: '10, 14, 15, 16, 20',
        math: '5, 1, 0, 1, 5 | 5, 5, 0, 5, 5',
        why: L('Standard deviation measures typical distance from the mean 15, not just the range.', 'La desviación estándar mide la distancia típica a la media 15, no solo el rango.'),
        alts: [
          no('Say both SDs are equal because both ranges are 10', 'Decir que ambas DE son iguales porque ambos rangos son 10',
            'Equal range does not imply equal SD; check how close the inner points sit to the mean.',
            'Igual rango no implica igual DE; revisa cuán cerca de la media están los datos internos.'),
          no('Compare only the medians 15 and 15', 'Comparar solo las medianas 15 y 15',
            'The median measures center, whereas standard deviation measures spread around the mean.',
            'La mediana mide el centro, mientras que la desviación estándar mide la dispersión respecto a la media.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Compare the inner deviations of Set A and Set B', 'Compara las desviaciones internas de A y B'),
        focus: '5, 1, 0, 1, 5',
        math: '1 + 1 < 5 + 5',
        why: L('Set A’s inner values sit only 1 unit from 15, whereas Set B’s sit 5 units away—so Set B has the larger SD.', 'Los datos internos de A están a 1 unidad de 15 y los de B a 5 unidades, así que B tiene mayor DE.'),
        alts: [
          no('Pick Set A because it has more distinct numbers', 'Elegir A porque tiene más números distintos',
            'Having distinct numbers near the mean creates smaller deviations than repeats at the extremes.',
            'Tener datos distintos cerca de la media produce menores desviaciones que repeticiones en los extremos.'),
          no('Add the raw scores of A and B', 'Sumar los valores originales de A y B',
            'Both sets sum to 75; only deviations from the mean distinguish their spread.',
            'Ambos grupos suman 75; solo las desviaciones respecto a la media distinguen su dispersión.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Shift Set A by +6 to {16, 20, 21, 22, 26} and recheck distances from new mean 21', 'Suma +6 al grupo A para obtener {16, 20, 21, 22, 26} y revisa distancias a la nueva media 21'),
        math: '26 − 21 = 5, 22 − 21 = 1',
        why: L('Every distance from the mean stays 5, 1, 0, 1, 5—so shifting by +6 leaves SD unchanged.', 'Todas las distancias a la media siguen siendo 5, 1, 0, 1, 5: sumar +6 no cambia la DE.'),
        scene: {
          kind: 'table',
          head: [L('Set', 'Grupo'), L('Values', 'Valores'), L('Mean', 'Media'), L('Range', 'Rango')],
          rows: [
            ['A', '10, 14, 15, 16, 20', '15', '10'],
            ['A + 6', '16, 20, 21, 22, 26', '21', '10'],
          ],
          focus: { row: 1 },
        },
        alts: [
          no('Add 6 to Set A’s standard deviation', 'Sumar 6 a la desviación estándar de A',
            'Adding +6 slides the whole distribution without stretching any gaps, so SD stays identical.',
            'Sumar +6 desplaza toda la distribución sin ensanchar distancias, así que la DE queda igual.'),
          no('Increase Set A’s range from 10 to 16', 'Subir el rango de A de 10 a 16',
            'Both maximum and minimum rise by 6: 26 − 16 = 10, unchanged.',
            'Tanto el máximo como el mínimo suben 6: 26 − 16 = 10, sin cambio.'),
        ],
      },
    ],
    check: {
      math: '26 − 16 = 20 − 10',
      why: L('Shifting by +6 raises the mean from 15 to 21, while range (10) and deviations (5, 1, 0, 1, 5) remain identical.', 'Sumar +6 sube la media de 15 a 21, mientras el rango (10) y las desviaciones (5, 1, 0, 1, 5) quedan idénticos.'),
    },
    answer: L('Set B has the larger SD; shifting Set A by +6 leaves its SD unchanged', 'El grupo B tiene mayor DE; sumar +6 a A deja su DE igual'),
  },
]

const iqrShiftGame: Example = {
  title: L('Find Q₁, Q₃, and IQR of {6, 10, 12, 16, 20, 24, 30}, then verify a +5 shift', 'Halla Q₁, Q₃ y RIC de {6, 10, 12, 16, 20, 24, 30}, y comprueba una traslación de +5'),
  start: '6, 10, 12, 16, 20, 24, 30',
  scene: {
    kind: 'numberline', min: 4, max: 36, step: 4,
    points: [{ v: 6 }, { v: 10 }, { v: 12 }, { v: 16, tone: 'good' }, { v: 20 }, { v: 24 }, { v: 30 }],
  },
  steps: [
    {
      op: 'split',
      do: L('Split the 7-number list at its overall median 16', 'Divide la lista de 7 datos en su mediana general 16'),
      focus: '16',
      parts: ['6', '16', '30'],
      math: '6, 10, 12 | 20, 24, 30',
      why: L('With 7 values, 16 is the median. Exclude 16 to form the lower half and upper half.', 'Con 7 valores, 16 es la mediana. Excluye 16 para formar la mitad inferior y la superior.'),
      alts: [
        no('Start with the minimum 6', 'Empieza con el mínimo 6',
          '6 and 30 give the range, not the quartiles. Split at the median 16 first.',
          '6 y 30 dan el rango, no los cuartiles. Divide primero en la mediana 16.'),
        no('Start with the maximum 30', 'Empieza con el máximo 30',
          '30 is the maximum end; tap the middle value 16 to separate the two halves.',
          '30 es el extremo máximo; toca el valor central 16 para separar las dos mitades.'),
      ],
    },
    {
      op: 'evaluate',
      do: L('Find Q₁, the median of the lower half 6, 10, 12', 'Halla Q₁, la mediana de la mitad inferior 6, 10, 12'),
      focus: '10',
      parts: ['6', '10', '12'],
      math: 'Q₁ = 10 | 20, 24, 30',
      why: L('10 sits right in the middle of 6, 10, 12, so Q₁ = 10.', '10 queda justo en el centro de 6, 10, 12, así que Q₁ = 10.'),
      alts: [
        no('Pick 6 as Q₁', 'Elige 6 como Q₁',
          '6 is the minimum of the lower half; Q₁ is its middle value, 10.',
          '6 es el mínimo de la mitad inferior; Q₁ es su valor central, 10.'),
        no('Pick 12 as Q₁', 'Elige 12 como Q₁',
          '12 is the top of the lower half; the middle of 6, 10, 12 is 10.',
          '12 es el máximo de la mitad inferior; el centro de 6, 10, 12 es 10.'),
      ],
    },
    {
      op: 'evaluate',
      do: L('Find Q₃ = 24 from the upper half and set up the +5 shifted IQR', 'Halla Q₃ = 24 en la mitad superior y plantea el RIC trasladado en +5'),
      focus: '24',
      parts: ['20', '24', '30'],
      math: '(24 + 5) − 10 − 5',
      why: L('Q₃ = 24 gives original IQR = 24 − 10 = 14. Adding +5 to every value turns Q₃ − Q₁ into (24 + 5) − (10 + 5) = (24 + 5) − 10 − 5.', 'Q₃ = 24 da el RIC original 24 − 10 = 14. Sumar +5 a cada dato convierte Q₃ − Q₁ en (24 + 5) − (10 + 5) = (24 + 5) − 10 − 5.'),
      scene: {
        kind: 'numberline', min: 4, max: 36, step: 4,
        points: [{ v: 10, label: 'Q₁ = 10', tone: 'accent' }, { v: 24, label: 'Q₃ = 24', tone: 'accent' }],
        shade: [{ from: 10, to: 24, tone: 'accent' }],
        spans: [{ from: 10, to: 24, label: '14' }],
      },
      alts: [
        no('Pick 20 as Q₃', 'Elige 20 como Q₃',
          '20 is the lowest value in the upper half; the middle of 20, 24, 30 is 24.',
          '20 es el menor valor de la mitad superior; el centro de 20, 24, 30 es 24.'),
        no('Pick 30 as Q₃', 'Elige 30 como Q₃',
          '30 is the maximum of the whole set; the median of 20, 24, 30 is 24.',
          '30 es el máximo del conjunto; la mediana de 20, 24, 30 es 24.'),
      ],
    },
    {
      op: 'evaluate',
      do: L('Evaluate (24 + 5) = 29, then subtract 10 + 5 = 15', 'Calcula (24 + 5) = 29 y luego resta 10 + 5 = 15'),
      focus: '(24 + 5)',
      parts: ['(24 + 5)', '− 10', '− 5'],
      math: '29 − 15 = 14',
      why: L('Shifted Q₃ is 29 and shifted Q₁ is 15, so the new IQR is 29 − 15 = 14 — unchanged!', 'El nuevo Q₃ es 29 y el nuevo Q₁ es 15, así que el nuevo RIC es 29 − 15 = 14: ¡no cambia!'),
      scene: {
        kind: 'numberline', min: 4, max: 36, step: 4,
        points: [{ v: 15, label: '15', tone: 'good' }, { v: 29, label: '29', tone: 'good' }],
        shade: [{ from: 15, to: 29, tone: 'good' }],
        spans: [{ from: 15, to: 29, label: '14' }],
      },
      alts: [
        no('Subtract 10 before evaluating (24 + 5)', 'Resta 10 antes de calcular (24 + 5)',
          'Evaluate the parentheses first to see the shifted quartile Q₃ = 29.',
          'Calcula primero el paréntesis para obtener el cuartil trasladado Q₃ = 29.'),
        no('Subtract 5 before evaluating (24 + 5)', 'Resta 5 antes de calcular (24 + 5)',
          'Evaluate inside parentheses first: 24 + 5 = 29, then subtract 10 + 5 = 15.',
          'Calcula primero dentro del paréntesis: 24 + 5 = 29, luego resta 10 + 5 = 15.'),
      ],
    },
  ],
  check: {
    math: '24 − 10 = 29 − 15',
    why: L('Both original IQR (24 − 10 = 14) and shifted IQR (29 − 15 = 14) equal 14.', 'Tanto el RIC original (24 − 10 = 14) como el trasladado (29 − 15 = 14) valen 14.'),
  },
  answer: L('Q₁ = 10, Q₃ = 24, IQR = 14 (unchanged after +5)', 'Q₁ = 10, Q₃ = 24, RIC = 14 (sin cambio tras +5)'),
}

const FIG172: Lesson['figure'] = {
  scene: NL172_IQR,
  caption: L('For {12, 15, 19, 22, 26, 30, 35}, the shaded middle 50% stretches from Q₁ = 15 to Q₃ = 30, giving IQR = 15.', 'En {12, 15, 19, 22, 26, 30, 35}, el 50% central sombreado va de Q₁ = 15 a Q₃ = 30, dando RIC = 15.'),
}

/* ==================== 17.3 Worked Examples & Figure ==================== */

const SCAT_PTS = [{ x: 1, y: 6 }, { x: 2, y: 6 }, { x: 3, y: 10 }, { x: 4, y: 13, label: '(4, 13)', tone: 'bad' as const }, { x: 5, y: 12 }]
const SCAT_LINE = line(2, 3)

const EX173: Example[] = [
  {
    title: L('Predict and find the residual for (5, 35) using ŷ = 4x + 12', 'Predice y halla el residuo de (5, 35) usando ŷ = 4x + 12'),
    start: 'y = 4x + 12',
    scene: plane([0, 8], [0, 44], { yScale: 10, fns: [{ f: line(4, 12), label: 'y = 4x + 12' }], points: [{ x: 5, y: 35, label: '(5, 35)' }] }),
    steps: [
      {
        op: 'substitute',
        do: L('Substitute x = 5 into the line of best fit', 'Sustituye x = 5 en la recta de mejor ajuste'),
        focus: 'x',
        math: 'y = 4(5) + 12',
        why: L('Use the observed x-coordinate 5 to compute the line’s predicted y-value.', 'Usa la coordenada x observada 5 para calcular el valor predicho de y en la recta.'),
        alts: [
          no('Substitute x = 35 into the line', 'Sustituye x = 35 en la recta',
            '35 is the observed y-value, not x; plug in x = 5.',
            '35 es el valor observado de y, no de x; sustituye x = 5.'),
          no('Drop the + 12 y-intercept', 'Omite el intercepto + 12',
            'The line includes + 12; omitting it lowers every prediction by 12.',
            'La recta incluye + 12; omitirlo reduce cada predicción en 12.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Evaluate 4(5) + 12 for the predicted value ŷ', 'Calcula 4(5) + 12 para el valor predicho ŷ'),
        focus: '4(5) + 12',
        math: 'y = 32',
        why: L('4 × 5 = 20, and 20 + 12 = 32 is the predicted height on the line.', '4 × 5 = 20, y 20 + 12 = 32 es la altura predicha sobre la recta.'),
        alts: [
          no('Add 5 + 12 first, then multiply by 4', 'Suma 5 + 12 primero y luego multiplica por 4',
            'Multiply before adding: 4(5) + 12 = 32, not 4(17) = 68.',
            'Multiplica antes de sumar: 4(5) + 12 = 32, no 4(17) = 68.'),
          no('Stop at 32 and call it the residual', 'Detente en 32 y llámalo residuo',
            '32 is the predicted value ŷ; subtract it from actual 35 to get the residual.',
            '32 es el valor predicho ŷ; réstalo al valor real 35 para hallar el residuo.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Compute residual = actual − predicted', 'Calcula residuo = real − predicho'),
        focus: '32',
        math: 'r = 35 − 32 = 3',
        why: L('Actual 35 exceeds predicted 32 by 3, so the point sits 3 units above the line.', 'El valor real 35 supera al predicho 32 en 3, así que el punto queda 3 unidades arriba de la recta.'),
        scene: plane([0, 8], [0, 44], {
          yScale: 10,
          fns: [{ f: line(4, 12), label: 'y = 4x + 12' }],
          residuals: line(4, 12),
          points: [{ x: 5, y: 35, label: '(5, 35)', tone: 'good' }, { x: 5, y: 32, label: '(5, 32)', hollow: true, tone: 'accent' }],
        }),
        alts: [
          no('Subtract predicted minus actual: 32 − 35 = −3', 'Resta predicho menos real: 32 − 35 = −3',
            'Always subtract actual minus predicted; points above the line have positive residuals.',
            'Resta siempre real menos predicho; los puntos encima de la recta tienen residuo positivo.'),
          no('Add actual and predicted: 35 + 32 = 67', 'Suma real y predicho: 35 + 32 = 67',
            'A residual is a vertical gap (difference), not a sum.',
            'Un residuo es una brecha vertical (diferencia), no una suma.'),
        ],
      },
    ],
    check: {
      math: '32 + 3 = 35',
      why: L('Predicted 32 plus residual 3 equals the observed y-value 35.', 'El predicho 32 más el residuo 3 equivale al valor observado 35.'),
    },
    answer: L('Predicted ŷ = 32, residual = +3', 'Predicho ŷ = 32, residuo = +3'),
  },
  {
    title: L('Car value model ŷ = −2.5x + 28 (thousands) and actual sale (4, 15)', 'Modelo de auto ŷ = −2.5x + 28 (miles) y venta real (4, 15)'),
    start: 'y = −2.5x + 28',
    scene: plane([0, 8], [0, 32], { yScale: 8, fns: [{ f: line(-2.5, 28), label: 'y = −2.5x + 28' }], points: [{ x: 4, y: 15, label: '(4, 15)' }] }),
    steps: [
      {
        op: 'substitute',
        do: L('Substitute x = 4 years into the model', 'Sustituye x = 4 años en el modelo'),
        focus: 'x',
        math: 'y = −2.5(4) + 28',
        why: L('Plug in the car’s age x = 4 to predict its price on the line.', 'Sustituye la edad del auto x = 4 para predecir su precio sobre la recta.'),
        alts: [
          no('Substitute x = 15 into the equation', 'Sustituye x = 15 en la ecuación',
            '15 is the observed price y, while 4 is the age x.',
            '15 es el precio observado y, mientras que 4 es la edad x.'),
          no('Drop the minus sign on −2.5', 'Quita el signo menos de −2.5',
            'Car value falls with age, so the negative slope −2.5 must stay negative.',
            'El valor del auto baja con la edad, así que la pendiente negativa −2.5 debe conservar su signo.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Compute the predicted value ŷ', 'Calcula el valor predicho ŷ'),
        focus: '−2.5(4) + 28',
        math: 'y = 18',
        why: L('−2.5 × 4 = −10, and −10 + 28 = 18 thousand dollars predicted.', '−2.5 × 4 = −10, y −10 + 28 = 18 mil dólares predichos.'),
        alts: [
          no('Add 2.5(4) + 28 = 38', 'Suma 2.5(4) + 28 = 38',
            'Because −2.5 is negative, value drops by 10 from 28 down to 18.',
            'Como −2.5 es negativo, el valor baja 10 desde 28 hasta 18.'),
          no('Write −10 + 28 = −18', 'Escribe −10 + 28 = −18',
            '28 is larger than 10, so −10 + 28 is positive 18.',
            '28 es mayor que 10, así que −10 + 28 da 18 positivo.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Subtract predicted 18 from actual 15', 'Resta el predicho 18 al real 15'),
        focus: '18',
        math: 'r = 15 − 18 = −3',
        why: L('Actual 15 is 3 below predicted 18, giving a negative residual of −3.', 'El real 15 queda 3 debajo del predicho 18, dando un residuo negativo de −3.'),
        scene: plane([0, 8], [0, 32], {
          yScale: 8,
          fns: [{ f: line(-2.5, 28), label: 'y = −2.5x + 28' }],
          residuals: line(-2.5, 28),
          points: [{ x: 4, y: 15, label: '(4, 15)', tone: 'bad' }, { x: 4, y: 18, label: '(4, 18)', hollow: true, tone: 'accent' }],
        }),
        alts: [
          no('Compute 18 − 15 = 3', 'Calcula 18 − 15 = 3',
            'That reverses the formula; a point below the line must have a negative residual.',
            'Eso invierte la fórmula; un punto debajo de la recta debe tener residuo negativo.'),
          no('Report 18 as the residual', 'Reporta 18 como el residuo',
            '18 is the predicted value; the residual is the gap 15 − 18 = −3.',
            '18 es el valor predicho; el residuo es la brecha 15 − 18 = −3.'),
        ],
      },
    ],
    check: {
      math: '18 + (−3) = 15',
      why: L('Predicted 18 plus residual −3 returns the actual sale price 15 (3 thousand dollars below predicted).', 'Predicho 18 más residuo −3 devuelve el precio real 15 (3 mil dólares debajo de lo predicho).'),
    },
    answer: L('Residual = −3 (3 thousand dollars below predicted)', 'Residuo = −3 (3 mil dólares por debajo de lo predicho)'),
  },
  {
    title: L('Line ŷ = 1.5x + 4 has residual −2.5 at x = 6. Find actual y', 'La recta ŷ = 1.5x + 4 tiene residuo −2.5 en x = 6. Halla el valor real y'),
    start: 'y − (1.5x + 4) = −2.5',
    scene: plane([0, 8], [0, 18], { yScale: 4, fns: [{ f: line(1.5, 4), label: 'y = 1.5x + 4' }] }),
    steps: [
      {
        op: 'substitute',
        do: L('Substitute x = 6 into the predicted expression', 'Sustituye x = 6 en la expresión predicha'),
        focus: 'x',
        math: 'y − (1.5(6) + 4) = −2.5',
        why: L('Residual = actual − predicted, so plug x = 6 into 1.5x + 4.', 'Residuo = real − predicho, así que sustituye x = 6 en 1.5x + 4.'),
        alts: [
          no('Write (1.5x + 4) − y = −2.5', 'Escribe (1.5x + 4) − y = −2.5',
            'Residual is actual minus predicted (y − ŷ), never predicted minus actual.',
            'El residuo es real menos predicho (y − ŷ), nunca predicho menos real.'),
          no('Substitute −2.5 for x', 'Sustituye −2.5 en x',
            '−2.5 is the residual, while x = 6 is the input coordinate.',
            '−2.5 es el residuo, mientras que x = 6 es la coordenada de entrada.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Evaluate 1.5(6) + 4 to find predicted ŷ = 13', 'Calcula 1.5(6) + 4 para hallar el predicho ŷ = 13'),
        focus: '(1.5(6) + 4)',
        math: 'y − 13 = −2.5',
        why: L('1.5 × 6 = 9, and 9 + 4 = 13.', '1.5 × 6 = 9, y 9 + 4 = 13.'),
        alts: [
          no('Compute 1.5(6 + 4) = 15', 'Calcula 1.5(6 + 4) = 15',
            'Multiply 1.5 × 6 = 9 first, then add 4 to get 13.',
            'Multiplica primero 1.5 × 6 = 9 y luego suma 4 para obtener 13.'),
          no('Set y = 13 as the final answer', 'Deja y = 13 como respuesta final',
            '13 is the predicted value on the line; the actual point lies 2.5 units below it.',
            '13 es el valor predicho sobre la recta; el punto real queda 2.5 unidades debajo.'),
        ],
      },
      {
        op: 'both',
        do: L('Add 13 to both sides to isolate actual y', 'Suma 13 a ambos lados para despejar el valor real y'),
        sym: '+13',
        focus: '− 13',
        math: 'y = 10.5',
        why: L('−2.5 + 13 = 10.5 places the observed point 2.5 units below the line at (6, 10.5).', '−2.5 + 13 = 10.5 ubica el punto observado 2.5 unidades debajo de la recta en (6, 10.5).'),
        scene: plane([0, 8], [0, 18], {
          yScale: 4,
          fns: [{ f: line(1.5, 4), label: 'y = 1.5x + 4' }],
          residuals: line(1.5, 4),
          points: [{ x: 6, y: 10.5, label: '(6, 10.5)', tone: 'bad' }, { x: 6, y: 13, label: '(6, 13)', hollow: true, tone: 'accent' }],
        }),
        alts: [
          no('Add 2.5 to 13 to get 15.5', 'Suma 2.5 a 13 para obtener 15.5',
            'A negative residual −2.5 means the actual point sits below 13, not above.',
            'Un residuo negativo −2.5 indica que el punto real está debajo de 13, no arriba.'),
          no('Subtract 13 from −2.5 to get −15.5', 'Resta 13 a −2.5 para obtener −15.5',
            'To undo − 13, add 13 to both sides: −2.5 + 13 = 10.5.',
            'Para deshacer − 13, suma 13 a ambos lados: −2.5 + 13 = 10.5.'),
        ],
      },
    ],
    check: {
      math: '10.5 − 13 = −2.5',
      why: L('Actual 10.5 minus predicted 13 equals −2.5, matching the given residual.', 'Real 10.5 menos predicho 13 es −2.5, coincidiendo con el residuo dado.'),
    },
    answer: L('y = 10.5', 'y = 10.5'),
  },
]

const FIG173: Lesson['figure'] = {
  scene: plane([0, 6], [0, 16], {
    fns: [{ f: SCAT_LINE, label: 'y = 2x + 3' }],
    residuals: SCAT_LINE,
    points: [...SCAT_PTS, { x: 4, y: 11, label: '(4, 11)', hollow: true, tone: 'accent' }],
  }),
  caption: L('Vertical segments measure residuals y − ŷ. At x = 4, actual 13 sits 2 units above predicted 11 (residual +2).', 'Los segmentos verticales miden residuos y − ŷ. En x = 4, el real 13 está 2 unidades sobre el predicho 11 (residuo +2).'),
}

/* ==================== 17.4 Worked Examples & Figure ==================== */

const DECAY_SCENE = plane([0, 4.5], [-25, 90], {
  yScale: 20,
  fns: [
    { f: expFn(80, 0.5), label: 'y = 80·0.5ˣ', tone: 'good' },
    { f: line(-25, 80), label: 'y = 80 − 25x', tone: 'bad', dashed: true },
  ],
  points: [{ x: 0, y: 80 }, { x: 1, y: 40 }, { x: 2, y: 20 }, { x: 3, y: 10 }],
})

const EX174: Example[] = [
  {
    title: L('Model (0, 5), (1, 10), (2, 20), (3, 40) and predict y at x = 5', 'Modela (0, 5), (1, 10), (2, 20), (3, 40) y predice y en x = 5'),
    start: '5, 10, 20, 40',
    scene: {
      kind: 'table',
      head: ['x', 'y'],
      rows: [['0', '5'], ['1', '10'], ['2', '20'], ['3', '40']],
      diffs: [{ label: L('Ratio', 'Razón'), values: ['×2', '×2', '×2'] }],
    },
    steps: [
      {
        op: 'evaluate',
        do: L('Divide consecutive y-values to test for a constant ratio', 'Divide valores consecutivos de y para probar si hay razón constante'),
        focus: '5, 10, 20, 40',
        math: '10/5 = 2, 20/10 = 2, 40/20 = 2',
        why: L('Every +1 step in x multiplies y by 2, proving an exponential model.', 'Cada paso de +1 en x multiplica y por 2, lo que confirma un modelo exponencial.'),
        alts: [
          no('Subtract 10 − 5 = 5 and fit a line with slope 5', 'Resta 10 − 5 = 5 y ajusta una recta de pendiente 5',
            'Differences are 5, 10, 20 (not constant), so a line misses the accelerating curve.',
            'Las diferencias son 5, 10, 20 (no constantes), así que una recta falla en la curva acelerada.'),
          no('Pick quadratic because the points curve upward', 'Elige cuadrática porque los puntos se curvan hacia arriba',
            'Second differences are 5 and 10 (not equal), whereas ratios stay exactly 2.',
            'Las segundas diferencias son 5 y 10 (no iguales), mientras que las razones son exactamente 2.'),
        ],
      },
      {
        op: 'rewrite',
        do: L('Write y = a·bˣ with start value a = 5 and ratio b = 2', 'Escribe y = a·bˣ con valor inicial a = 5 y razón b = 2'),
        focus: '2',
        math: 'y = 5·2ˣ',
        why: L('At x = 0, y = 5 sets a = 5, and the doubling factor sets base b = 2.', 'En x = 0, y = 5 fija a = 5, y el factor de duplicación fija la base b = 2.'),
        alts: [
          no('Swap a and b: y = 2·5ˣ', 'Intercambia a y b: y = 2·5ˣ',
            '2·5ˣ starts at 2 and multiplies by 5 each step, not starting at 5 and doubling.',
            '2·5ˣ empieza en 2 y multiplica por 5 cada paso, no empieza en 5 duplicándose.'),
          no('Write y = 5 + 2ˣ', 'Escribe y = 5 + 2ˣ',
            'At x = 0, 5 + 2⁰ = 6 instead of 5; the start value multiplies bˣ.',
            'En x = 0, 5 + 2⁰ = 6 en vez de 5; el valor inicial multiplica a bˣ.'),
        ],
      },
      {
        op: 'substitute',
        do: L('Substitute x = 5 and evaluate 5·2⁵', 'Sustituye x = 5 y calcula 5·2⁵'),
        focus: '2ˣ',
        math: 'y = 5·2⁵ = 160',
        why: L('2⁵ = 32, and 5 × 32 = 160.', '2⁵ = 32, y 5 × 32 = 160.'),
        scene: plane([0, 5.5], [0, 175], {
          yScale: 40,
          fns: [{ f: expFn(5, 2), label: 'y = 5·2ˣ', tone: 'good' }],
          points: [{ x: 0, y: 5 }, { x: 1, y: 10 }, { x: 2, y: 20 }, { x: 3, y: 40 }, { x: 5, y: 160, label: '(5, 160)', tone: 'good' }],
        }),
        alts: [
          no('Multiply 5 × 2 first to get 10⁵ = 100000', 'Multiplica 5 × 2 primero para obtener 10⁵ = 100000',
            'Exponents apply only to the base 2, not to 5: compute 2⁵ = 32 first.',
            'El exponente solo afecta a la base 2, no al 5: calcula primero 2⁵ = 32.'),
          no('Multiply 5 × 2 × 5 = 50', 'Multiplica 5 × 2 × 5 = 50',
            '2⁵ means five factors of 2 (32), not 2 × 5 = 10.',
            '2⁵ significa cinco factores de 2 (32), no 2 × 5 = 10.'),
        ],
      },
    ],
    check: {
      math: '5·2³ = 40, 5·2⁵ = 160',
      why: L('5 × 8 = 40 matches (3, 40), and 5 × 32 = 160 predicts y at x = 5.', '5 × 8 = 40 coincide con (3, 40), y 5 × 32 = 160 predice y en x = 5.'),
    },
    answer: L('y = 5·2ˣ; at x = 5, y = 160', 'y = 5·2ˣ; en x = 5, y = 160'),
  },
  {
    title: L('Identify the trend for (0, 3), (1, 6), (2, 11), (3, 18) and predict x = 4', 'Identifica la tendencia de (0, 3), (1, 6), (2, 11), (3, 18) y predice x = 4'),
    start: '3, 6, 11, 18',
    scene: {
      kind: 'table',
      head: ['x', 'y'],
      rows: [['0', '3'], ['1', '6'], ['2', '11'], ['3', '18']],
      diffs: [{ label: L('1st diff', '1.ª dif.'), values: ['+3', '+5', '+7'] }],
    },
    steps: [
      {
        op: 'evaluate',
        do: L('Compute the first differences between consecutive y-values', 'Calcula las primeras diferencias entre valores consecutivos de y'),
        focus: '3, 6, 11, 18',
        math: '3, 5, 7',
        why: L('6 − 3 = 3, 11 − 6 = 5, and 18 − 11 = 7; since they change, the trend is not linear.', '6 − 3 = 3, 11 − 6 = 5 y 18 − 11 = 7; como cambian, la tendencia no es lineal.'),
        alts: [
          no('Divide 6 ÷ 3 = 2 and assume exponential growth', 'Divide 6 ÷ 3 = 2 y supone crecimiento exponencial',
            'Check the next ratio: 11 ÷ 6 is not 2, so the ratios are not constant.',
            'Revisa la siguiente razón: 11 ÷ 6 no es 2, así que las razones no son constantes.'),
          no('Add 3 to 18 to predict 21', 'Suma 3 a 18 para predecir 21',
            'Only a linear model keeps adding 3; here the jumps are growing each step.',
            'Solo un modelo lineal suma siempre 3; aquí los saltos crecen en cada paso.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Compute the second differences to check for a quadratic trend', 'Calcula las segundas diferencias para verificar si es cuadrática'),
        focus: '3, 5, 7',
        math: '5 − 3 = 2, 7 − 5 = 2',
        why: L('Constant second differences (+2) prove a quadratic model fits these points.', 'Segundas diferencias constantes (+2) demuestran que un modelo cuadrático ajusta los puntos.'),
        scene: {
          kind: 'table',
          head: ['x', 'y'],
          rows: [['0', '3'], ['1', '6'], ['2', '11'], ['3', '18']],
          diffs: [
            { label: L('1st diff', '1.ª dif.'), values: ['+3', '+5', '+7'] },
            { label: L('2nd diff', '2.ª dif.'), values: ['+2', '+2'] },
          ],
        },
        alts: [
          no('Call it linear because 3, 5, 7 grows evenly', 'Llamarlo lineal porque 3, 5, 7 crece parejo',
            'When the differences grow linearly, the y-values themselves are quadratic.',
            'Cuando las diferencias crecen linealmente, los valores de y son cuadráticos.'),
          no('Stop because the first differences do not match', 'Detenerse porque las primeras diferencias no coinciden',
            'Always check one level deeper: constant second differences identify a quadratic.',
            'Revisa siempre un nivel más: segundas diferencias constantes identifican una cuadrática.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Extend the pattern: next jump is 7 + 2 = 9, so add 9 to 18', 'Continúa el patrón: el siguiente salto es 7 + 2 = 9, así que suma 9 a 18'),
        focus: '2',
        math: '18 + 9 = 27',
        why: L('Adding the next first difference 9 gives predicted y = 27 at x = 4.', 'Sumar la siguiente primera diferencia 9 da y = 27 en x = 4.'),
        scene: plane([0, 5], [0, 30], {
          yScale: 5,
          fns: [{ f: quad(1, 2, 3), label: 'y = x² + 2x + 3', tone: 'accent2' }],
          points: [{ x: 0, y: 3 }, { x: 1, y: 6 }, { x: 2, y: 11 }, { x: 3, y: 18 }, { x: 4, y: 27, label: '(4, 27)', tone: 'good' }],
        }),
        alts: [
          no('Add 7 again: 18 + 7 = 25', 'Sumar 7 otra vez: 18 + 7 = 25',
            'Each first difference increases by 2, so the next jump is 9, not 7.',
            'Cada primera diferencia sube en 2, así que el siguiente salto es 9, no 7.'),
          no('Double 18 to get 36', 'Duplicar 18 para obtener 36',
            'Doubling assumes an exponential ratio of 2, which failed on 11 ÷ 6.',
            'Duplicar supone una razón exponencial de 2, que falló en 11 ÷ 6.'),
        ],
      },
    ],
    check: {
      math: '4² + 2(4) + 3 = 27',
      why: L('y = x² + 2x + 3 matches every point and gives 16 + 8 + 3 = 27 at x = 4.', 'y = x² + 2x + 3 coincide con cada punto y da 16 + 8 + 3 = 27 en x = 4.'),
    },
    answer: L('Quadratic; at x = 4, y = 27', 'Cuadrática; en x = 4, y = 27'),
  },
  {
    title: L('Compare cooling model y = 80·(0.5)ˣ vs. linear fit y = 80 − 25x at x = 2 and x = 4', 'Compara el modelo de enfriamiento y = 80·(0.5)ˣ y la recta y = 80 − 25x en x = 2 y x = 4'),
    start: 'y = 80·(0.5)ˣ | y = 80 − 25x',
    scene: DECAY_SCENE,
    steps: [
      {
        op: 'evaluate',
        do: L('Evaluate the exponential model at x = 2 (inside the observed range 0 ≤ x ≤ 3)', 'Evalúa el modelo exponencial en x = 2 (dentro del rango observado 0 ≤ x ≤ 3)'),
        focus: '80·(0.5)ˣ',
        math: 'y = 20 | y = 80 − 25x',
        why: L('80 × 0.25 = 20 matches the observed cooling curve cleanly.', '80 × 0.25 = 20 coincide exactamente con la curva observada de enfriamiento.'),
        alts: [
          no('Compute 80 × 0.5 × 2 = 80', 'Calcula 80 × 0.5 × 2 = 80',
            '(0.5)² is 0.25, not 0.5 × 2 = 1; halving twice gives 80 → 40 → 20.',
            '(0.5)² es 0.25, no 0.5 × 2 = 1; dividir a la mitad dos veces da 80 → 40 → 20.'),
          no('Use the line 80 − 25(2) = 30 instead', 'Usa la recta 80 − 25(2) = 30 en su lugar',
            'At x = 2 the actual cooling curve sits at 20, so the straight line overestimates by 10.',
            'En x = 2 la curva real está en 20, así que la recta sobrestima por 10.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Extrapolate the linear model out to x = 4', 'Extrapola el modelo lineal hasta x = 4'),
        focus: '80 − 25x',
        math: 'y = 20 | y = 80 − 100 = −20',
        why: L('At x = 4, 80 − 25(4) = −20 predicts an impossible temperature below room temperature.', 'En x = 4, 80 − 25(4) = −20 predice una temperatura imposible por debajo del ambiente.'),
        scene: plane([0, 4.5], [-25, 90], {
          yScale: 20,
          fns: DECAY_SCENE.fns,
          points: [
            ...(DECAY_SCENE.points ?? []),
            { x: 4, y: 5, label: '(4, 5)', tone: 'good' },
            { x: 4, y: -20, label: '(4, −20)', tone: 'bad' },
          ],
        }),
        alts: [
          no('Subtract 25 only once: 80 − 25 = 55', 'Resta 25 solo una vez: 80 − 25 = 55',
            'At x = 4, multiply 25 × 4 = 100 before subtracting from 80.',
            'En x = 4, multiplica 25 × 4 = 100 antes de restarlo a 80.'),
          no('Assume the line levels off at 0 automatically', 'Suponer que la recta se detiene en 0 sola',
            'A line with negative slope keeps dropping past 0 forever—that is why linear extrapolation breaks down.',
            'Una recta con pendiente negativa sigue bajando más allá de 0: por eso falla la extrapolación lineal.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Compare with the exponential model at x = 4: 80·(0.5)⁴ = 5', 'Compara con el modelo exponencial en x = 4: 80·(0.5)⁴ = 5'),
        focus: '−20',
        math: '5 > 0, −20 < 0',
        why: L('Exponential decay stays positive (5 degrees above room temperature) while the line crashes to −20.', 'El decaimiento exponencial sigue positivo (5 grados sobre el ambiente) mientras la recta cae a −20.'),
        alts: [
          no('Pick the linear model because −20 is smaller', 'Elegir el modelo lineal porque −20 es menor',
            'A cooling drink cannot cool below room temperature on its own; only positive decay fits reality.',
            'Una bebida no puede enfriarse sola por debajo de la temperatura ambiente; solo el decaimiento positivo tiene sentido.'),
          no('Claim both models are equally reliable at x = 4', 'Afirmar que ambos modelos son igual de fiables en x = 4',
            'x = 4 lies outside the data, and the linear fit visibly contradicts the curved physics.',
            'x = 4 está fuera de los datos, y el ajuste lineal contradice la curva física.'),
        ],
      },
    ],
    check: {
      math: '80·(0.5)² = 20, 80/16 = 5',
      why: L('At x = 2, 80 × 0.25 = 20; at x = 4, 80 ÷ 16 = 5, while linear gives −20.', 'En x = 2, 80 × 0.25 = 20; en x = 4, 80 ÷ 16 = 5, mientras la recta da −20.'),
    },
    answer: L('At x = 2, y = 20; at x = 4, exponential gives 5 while linear fails at −20', 'En x = 2, y = 20; en x = 4, la exponencial da 5 y la lineal falla en −20'),
  },
]

const FIG174: Lesson['figure'] = {
  scene: DECAY_SCENE,
  caption: L('The cooling points halve each step (exponential y = 80·0.5ˣ). A dashed straight line misses the curve and plunges negative past x = 3.', 'Los puntos de enfriamiento se reducen a la mitad cada paso (exponencial y = 80·0.5ˣ). La recta discontinua falla la curva y cae en negativo tras x = 3.'),
}

/* ==================== Unit 17 Definition ==================== */

export const U17: Unit = {
  id: 'u17',
  title: L('Distributions, Scatterplots & Models', 'Distribuciones, dispersión y modelos'),
  summary: L(
    'Mean, median, and outlier effects; comparing range, IQR, and standard deviation; reading scatterplots, residuals, and fitting linear or nonlinear models.',
    'Media, mediana y efecto de valores atípicos; comparar rango, RIC y desviación estándar; interpretar dispersión, residuos y modelos lineales o no lineales.',
  ),
  lessons: [
    /* ---------- 17.1 ---------- */
    {
      id: '17.1',
      unitId: 'u17',
      skill: 'center-median-mean',
      minutes: 13,
      title: L('Mean, Median, Mode & Outliers', 'Media, mediana, moda y valores atípicos'),
      objective: L(
        'Compute the mean, median, and mode, solve for a missing value, and predict how outliers shift center.',
        'Calcular la media, la mediana y la moda, hallar un dato faltante y predecir cómo desplazan el centro los valores atípicos.',
      ),
      teach: [
        L(
          'Measures of center summarize a data set with one typical value. The mean adds all values and divides by n. The median is the middle value once sorted (for even n, average the two middle values), and the mode appears most often. In {4, 6, 6, 8, 11}, the sum is 35, so the mean is 35 ÷ 5 = 7, the median is 6, and the mode is 6.',
          'Las medidas de centro resumen los datos con un valor típico. La media suma todos los datos y divide entre n. La mediana es el dato central al ordenar (si n es par, promedia los dos centrales) y la moda es el más frecuente. En {4, 6, 6, 8, 11}, la suma es 35, la media es 35 ÷ 5 = 7, la mediana es 6 y la moda es 6.',
        ),
        L(
          'Two SAT twists appear constantly. First, with a target mean, multiply by n immediately for the required total: averaging 86 across 5 tests takes 86 × 5 = 430 total points, then subtract the known scores. Second, in a frequency table or dot plot, locate the median at rank (n + 1)/2: with 15 values, (15 + 1)/2 = 8, so count down the frequencies to position 8.',
          'Dos giros del SAT aparecen siempre. Primero, con una media objetivo, multiplica por n para hallar el total: promediar 86 en 5 exámenes exige 86 × 5 = 430 puntos y luego restar las notas conocidas. Segundo, en una tabla de frecuencias, ubica la mediana en la posición (n + 1)/2: con 15 datos, (15 + 1)/2 = 8, así que cuenta hasta la posición 8.',
        ),
        L(
          'Outliers—extreme high or low values—pull the mean sharply because every value enters the sum, while the median depends only on order and stays resistant. In {2, 4, 4, 6, 9}, mean is 5 and median is 4; replace 9 with 24 and the mean jumps to 8 while median stays 4. Right-skewed tails push mean > median; left-skewed tails push mean < median.',
          'Los valores atípicos —datos extremos— arrastran con fuerza la media porque entran en la suma, mientras la mediana solo depende del orden y resiste. En {2, 4, 4, 6, 9}, la media es 5 y la mediana es 4; cambia 9 por 24 y la media salta a 8 mientras la mediana sigue en 4. Sesgo derecho da media > mediana; izquierdo, media < mediana.',
        ),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'compare',
            title: L('Mean vs. median on {4, 6, 6, 8, 11}', 'Media frente a mediana en {4, 6, 6, 8, 11}'),
            cols: [
              {
                heading: L('Mean (uses every value)', 'Media (usa cada valor)'),
                tone: 'accent',
                steps: [
                  { parts: ['4 + 6 + 6 + 8 + 11', '35'], rel: '=' },
                  { parts: ['35 ÷ 5', '7'], rel: '=', badge: { tone: 'info', text: L('Mean = 7', 'Media = 7') } },
                ],
                footer: L('Sum divided by count n = 5.', 'Suma dividida entre n = 5.'),
              },
              {
                heading: L('Median (middle rank)', 'Mediana (posición central)'),
                tone: 'good',
                steps: [
                  { parts: ['4, 6, [6], 8, 11'], note: L('Sorted list, position 3 of 5', 'Lista ordenada, posición 3 de 5') },
                  { parts: ['6'], badge: { tone: 'good', text: L('Median = 6', 'Mediana = 6') } },
                ],
                footer: L('Mode is also 6 (appears twice).', 'La moda también es 6 (aparece dos veces).'),
              },
            ],
          },
        },
        {
          after: 1,
          graphic: {
            kind: 'ladder',
            title: L('Missing score x for an average of 86 on 5 tests (80, 84, 88, 90, x)', 'Nota faltante x para promediar 86 en 5 exámenes (80, 84, 88, 90, x)'),
            steps: [
              { parts: ['(342 + x)/5', '86'], rel: '=', op: '×5', note: L('Multiply mean by n = 5', 'Multiplica la media por n = 5') },
              { parts: ['342 + x', '430'], rel: '=', op: '−342', note: L('Subtract the 4 known scores', 'Resta las 4 notas conocidas') },
              { parts: ['x', '88'], rel: '=', badge: { tone: 'good', text: L('Need 88', 'Necesita 88') } },
            ],
            check: L('Check: (342 + 88) ÷ 5 = 430 ÷ 5 = 86.', 'Comprobación: (342 + 88) ÷ 5 = 430 ÷ 5 = 86.'),
          },
        },
        {
          after: 2,
          graphic: {
            kind: 'scene',
            title: L('Outlier pull: mean shifts, median resists', 'Efecto atípico: la media se mueve, la mediana resiste'),
            frames: [
              {
                scene: {
                  kind: 'numberline', min: 0, max: 26, step: 2,
                  points: [
                    { v: 2, tone: 'muted' },
                    { v: 4, label: L('median 4', 'mediana 4'), tone: 'good' },
                    { v: 5, label: L('mean 5', 'media 5'), tone: 'accent' },
                    { v: 6, tone: 'muted' },
                    { v: 9, tone: 'muted' },
                  ],
                },
                caption: L('Before: {2, 4, 4, 6, 9} has median 4 and mean 5.', 'Antes: {2, 4, 4, 6, 9} tiene mediana 4 y media 5.'),
              },
              {
                scene: FIG171.scene,
                caption: L('After replacing 9 with 24: mean jumps +3 to 8, while median stays 4.', 'Tras cambiar 9 por 24: la media sube +3 hasta 8, mientras la mediana sigue en 4.'),
              },
            ],
          },
        },
      ],
      keyPoints: [
        {
          label: L('Total = mean × n', 'Total = media × n'),
          text: L('Multiply a target mean by the count n to find the required sum, then subtract the known values.', 'Multiplica la media objetivo por n para hallar la suma necesaria y resta los valores conocidos.'),
        },
        {
          label: L('Median = middle rank', 'Mediana = posición central'),
          text: L('Always sort first. For odd n take position (n + 1)/2; for even n average the two middle values.', 'Ordena siempre primero. Si n es impar toma la posición (n + 1)/2; si es par promedia los dos centrales.'),
        },
        {
          label: L('Outliers pull the mean', 'Los atípicos arrastran la media'),
          text: L('An extreme high or low value shifts the mean dramatically, while the median stays resistant.', 'Un valor extremo desplaza con fuerza la media, mientras la mediana se mantiene resistente.'),
        },
        {
          label: L('Skew direction', 'Dirección de la asimetría'),
          text: L('A high tail (skewed right) pulls mean > median; a low tail (skewed left) pulls mean < median.', 'Una cola alta (sesgo derecho) lleva media > mediana; una cola baja (sesgo izquierdo), media < mediana.'),
        },
      ],
      watchOut: L(
        'Never grab the middle number before sorting the list. In {12, 4, 20, 6, 8}, the 3rd listed value is 20 (wrong); sorting first gives {4, 6, 8, 12, 20}, so the true median is 8.',
        'Nunca tomes el número del medio sin ordenar antes. En {12, 4, 20, 6, 8}, el valor en posición 3 es 20 (incorrecto); al ordenar queda {4, 6, 8, 12, 20}, así que la mediana real es 8.',
      ),
      callout: L(
        'Sort first for median, multiply mean × n for missing scores, and remember outliers pull the mean.',
        'Ordena para la mediana, usa media × n para datos faltantes y recuerda que los atípicos arrastran la media.',
      ),
      examples: EX171,
      figure: FIG171,
      interactive: {
        kind: 'numberline',
        goal: L(
          'For {2, 4, 4, 6, 14}, hop first to its median, then hop to its mean to measure how much the outlier 14 pulls the average.',
          'Para {2, 4, 4, 6, 14}, salta primero a su mediana y luego a su media para medir cuánto arrastra el promedio el valor atípico 14.',
        ),
        hint: L(
          'The list is already sorted: position 3 of 5 is the median. For the mean, add 2 + 4 + 4 + 6 + 14 = 30 and divide by 5.',
          'La lista ya está ordenada: la posición 3 de 5 es la mediana. Para la media, suma 2 + 4 + 4 + 6 + 14 = 30 y divide entre 5.',
        ),
        params: { mode: 'place', min: 0, max: 12, targets: [4, 6], distance: true },
      },
      quiz: quiz('17.1', 'center-median-mean', [
        {
          q: ['Find the mean of {10, 14, 18, 22, 26}.', 'Halla la media de {10, 14, 18, 22, 26}.'],
          choices: ['14', '16', '18', '20'],
          answer: 2,
          why: [
            'The sum is 10 + 14 + 18 + 22 + 26 = 90, and 90 ÷ 5 = 18. 16 divides incorrectly or drops 26.',
            'La suma es 10 + 14 + 18 + 22 + 26 = 90, y 90 ÷ 5 = 18. 16 divide mal u omite 26.',
          ],
        },
        {
          q: ['Find the median of {19, 7, 15, 11, 25, 13}.', 'Halla la mediana de {19, 7, 15, 11, 25, 13}.'],
          choices: ['14', '13', '15', '16'],
          answer: 0,
          why: [
            'Sorting gives {7, 11, 13, 15, 19, 25}. Averaging the two middle values gives (13 + 15)/2 = 14. 13 and 15 take only one middle term, and 16 averages the ends.',
            'Al ordenar queda {7, 11, 13, 15, 19, 25}. Promediar los dos valores centrales da (13 + 15)/2 = 14. 13 y 15 toman solo un término central, y 16 promedia los extremos.',
          ],
        },
        {
          q: ['In {10, 12, 14, 14, 16}, the value 16 is replaced by 66. How do the mean and median change?', 'En {10, 12, 14, 14, 16}, el valor 16 se reemplaza por 66. ¿Cómo cambian la media y la mediana?'],
          choices: [
            ['Both the mean and median increase by 10', 'Tanto la media como la mediana aumentan en 10'],
            ['The median increases, and the mean stays the same', 'La mediana aumenta y la media queda igual'],
            ['Both the mean and median stay the same', 'Tanto la media como la mediana quedan iguales'],
            ['The mean increases by 10, and the median stays the same', 'La media aumenta en 10 y la mediana queda igual'],
          ],
          answer: 3,
          why: [
            'Replacing 16 with 66 adds 50 to the sum across 5 values, so the mean rises by 50 ÷ 5 = 10, while the middle value stays 14.',
            'Cambiar 16 por 66 suma 50 al total de 5 valores, así que la media sube 50 ÷ 5 = 10, mientras el valor central sigue en 14.',
          ],
        },
        {
          q: ['After 4 tests, Maya’s mean score is 82. What score on test 5 raises her mean to 85?', 'Tras 4 exámenes, la media de Maya es 82. ¿Qué nota en el examen 5 sube su media a 85?'],
          choices: ['88', '97', '94', '85'],
          answer: 1,
          why: [
            'Current total is 4 × 82 = 328, and the 5-test target total is 5 × 85 = 425, so test 5 must be 425 − 328 = 97. 88 only adds 3 to 85.',
            'El total actual es 4 × 82 = 328 y el objetivo de 5 exámenes es 5 × 85 = 425, así que el examen 5 debe ser 425 − 328 = 97. 88 solo suma 3 a 85.',
          ],
        },
        {
          q: ['A table lists 20 quiz scores: score 6 (count 4), score 7 (count 5), score 8 (count 6), score 9 (count 5). What is the median score?', 'Una tabla muestra 20 notas: nota 6 (frecuencia 4), nota 7 (frecuencia 5), nota 8 (frecuencia 6) y nota 9 (frecuencia 5). ¿Cuál es la mediana?'],
          choices: ['7', '7.5', '8', '8.5'],
          answer: 2,
          why: [
            'For 20 scores, average positions 10 and 11. Cumulative counts reach 4 (score 6), 9 (score 7), and 15 (score 8), so both positions 10 and 11 are 8.',
            'Para 20 notas se promedian las posiciones 10 y 11. Las frecuencias acumuladas llegan a 4 (nota 6), 9 (nota 7) y 15 (nota 8), así que ambas posiciones 10 y 11 valen 8.',
          ],
        },
      ]),
    },

    /* ---------- 17.2 ---------- */
    {
      id: '17.2',
      unitId: 'u17',
      skill: 'spread-standard-deviation',
      minutes: 14,
      title: L('Range, IQR & Standard Deviation', 'Rango, RIC y desviación estándar'),
      objective: L(
        'Compute range and interquartile range (IQR), read box plots, and compare standard deviations visually without formulas.',
        'Calcular el rango y el rango intercuartílico (RIC), leer diagramas de caja y comparar desviaciones estándar visualmente sin fórmulas.',
      ),
      teach: [
        L(
          'Two data sets can share the exact same center yet differ wildly in spread—how far values stretch apart. Range is maximum minus minimum, quick to find but sensitive to outliers. For the spread of the middle 50%, split the sorted list into lower and upper halves: their medians are Q₁ and Q₃, and the interquartile range is IQR = Q₃ − Q₁. Ignoring the outer quarters keeps IQR resistant to outliers.',
          'Dos conjuntos pueden compartir el mismo centro y diferir mucho en dispersión: cuánto se separan sus valores. El rango es máximo menos mínimo, rápido pero sensible a atípicos. Para la dispersión del 50% central, divide la lista ordenada en dos mitades: sus medianas son Q₁ y Q₃, y el rango intercuartílico es RIC = Q₃ − Q₁. Al ignorar los extremos, el RIC resiste atípicos.',
        ),
        L(
          'A box plot displays five values: minimum, Q₁, median, Q₃, and maximum, with box width equal to IQR. Standard deviation (SD) measures typical distance from the mean. On the Digital SAT, you rarely compute SD by formula—instead, you compare two plots visually. Points clustered tightly near the mean give smaller SD; points pushed toward the outer ends give larger SD, even with identical mean and range.',
          'Un diagrama de caja muestra cinco datos: mínimo, Q₁, mediana, Q₃ y máximo, con ancho de caja igual al RIC. La desviación estándar (DE) mide la distancia típica a la media. En el SAT digital casi nunca calculas la DE con fórmula: comparas gráficas visualmente. Datos agrupados cerca de la media dan menor DE; datos empujados a los extremos dan mayor DE, incluso con igual media y rango.',
        ),
        L(
          'A classic SAT trap adds the same constant c to every value—such as curving every exam up by +10 points. Shifting every point by +10 raises mean, median, Q₁, and Q₃ by +10 without altering any gaps, so range, IQR, and SD stay identical! Multiplying every value by 2 doubles every gap, doubling range, IQR, and SD. Always ask whether the data slid or stretched.',
          'Una trampa clásica del SAT suma la misma constante c a cada dato, como subir cada examen en +10 puntos. Sumar +10 sube media, mediana, Q₁ y Q₃ en +10 sin alterar ninguna distancia, así que rango, RIC y DE quedan iguales. Multiplicar cada dato por 2 duplica cada distancia, duplicando rango, RIC y DE. Pregúntate siempre si los datos solo se deslizaron o se estiraron.',
        ),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'ladder',
            title: L('Finding Q₁, Q₃, and IQR for {4, 6, 8, 10, 14, 16, 20}', 'Hallar Q₁, Q₃ y RIC en {4, 6, 8, 10, 14, 16, 20}'),
            steps: [
              { parts: ['4, 6, 8  |  10  |  14, 16, 20'], note: L('Median is 10; split into two 3-number halves', 'Mediana 10; separa dos mitades de 3 datos') },
              { parts: ['Q₁ = 6,   Q₃ = 16'], note: L('Take the middle value of each half', 'Toma el valor central de cada mitad') },
              { parts: ['16 − 6 = 10'], badge: { tone: 'good', text: L('IQR = 10', 'RIC = 10') }, note: L('Full range is 20 − 4 = 16', 'El rango total es 20 − 4 = 16') },
            ],
          },
        },
        {
          after: 1,
          graphic: {
            kind: 'compare',
            title: L('Same mean (5) and same range (8), different standard deviation', 'Misma media (5) y mismo rango (8), distinta desviación estándar'),
            cols: [
              {
                heading: L('Set A: clustered at center', 'Grupo A: agrupado al centro'),
                tone: 'good',
                steps: [
                  { parts: ['1, 5, 5, 5, 9'], note: L('Mean = 5, range = 9 − 1 = 8', 'Media = 5, rango = 9 − 1 = 8') },
                  { parts: ['4, 0, 0, 0, 4'], note: L('Distances from mean 5', 'Distancias a la media 5'), badge: { tone: 'good', text: L('Smaller SD', 'Menor DE') } },
                ],
                footer: L('Three values sit right on the mean (distance 0).', 'Tres valores caen justo en la media (distancia 0).'),
              },
              {
                heading: L('Set B: pushed to extremes', 'Grupo B: empujado a los extremos'),
                tone: 'accent2',
                steps: [
                  { parts: ['1, 1, 5, 9, 9'], note: L('Mean = 5, range = 9 − 1 = 8', 'Media = 5, rango = 9 − 1 = 8') },
                  { parts: ['4, 4, 0, 4, 4'], note: L('Distances from mean 5', 'Distancias a la media 5'), badge: { tone: 'info', text: L('Larger SD', 'Mayor DE') } },
                ],
                footer: L('Four values sit 4 units away from the mean.', 'Cuatro valores quedan a 4 unidades de la media.'),
              },
            ],
          },
        },
        {
          after: 2,
          graphic: {
            kind: 'scene',
            title: L('Adding +10 shifts center, never spread', 'Sumar +10 mueve el centro, nunca la dispersión'),
            frames: [
              {
                scene: {
                  kind: 'table',
                  head: [L('Metric', 'Medida'), L('Original', 'Original'), L('+10 shift', 'Suma +10')],
                  rows: [
                    [L('Data', 'Datos'), '70, 74, 78, 82, 86', '80, 84, 88, 92, 96'],
                    [L('Mean', 'Media'), '78', '88'],
                    [L('Range', 'Rango'), '16', '16'],
                    [L('SD', 'DE'), L('Base SD', 'DE base'), L('Same SD', 'Misma DE')],
                  ],
                  focus: { row: 1 },
                },
                caption: L('Center moves: adding +10 raises the mean from 78 to 88.', 'El centro se mueve: sumar +10 sube la media de 78 a 88.'),
              },
              {
                scene: {
                  kind: 'table',
                  head: [L('Metric', 'Medida'), L('Original', 'Original'), L('+10 shift', 'Suma +10')],
                  rows: [
                    [L('Data', 'Datos'), '70, 74, 78, 82, 86', '80, 84, 88, 92, 96'],
                    [L('Mean', 'Media'), '78', '88'],
                    [L('Range', 'Rango'), '16', '16'],
                    [L('SD', 'DE'), L('Base SD', 'DE base'), L('Same SD', 'Misma DE')],
                  ],
                  focus: { row: 3 },
                },
                caption: L('Spread stays fixed: range stays 16 and standard deviation stays identical.', 'La dispersión queda fija: el rango sigue en 16 y la desviación estándar es idéntica.'),
              },
            ],
          },
        },
      ],
      keyPoints: [
        {
          label: L('Range vs. IQR', 'Rango frente a RIC'),
          text: L('Range = max − min uses the outer ends; IQR = Q₃ − Q₁ measures the middle 50% and resists outliers.', 'Rango = máximo − mínimo usa los extremos; RIC = Q₃ − Q₁ mide el 50% central y resiste atípicos.'),
        },
        {
          label: L('Splitting for quartiles', 'Dividir para cuartiles'),
          text: L('With odd n, exclude the median before taking half-medians; with even n, split evenly in half.', 'Si n es impar, excluye la mediana antes de hallar cuartiles; si es par, divide en dos mitades iguales.'),
        },
        {
          label: L('Visual SD rule', 'Regla visual de la DE'),
          text: L('More points clustered near the mean means smaller SD; more points near the outer ends means larger SD.', 'Más puntos agrupados cerca de la media dan menor DE; más puntos cerca de los extremos dan mayor DE.'),
        },
        {
          label: L('Shifting leaves spread unchanged', 'Trasladar no cambia la dispersión'),
          text: L('Adding +c to every value shifts center by +c, while range, IQR, and SD stay completely unchanged.', 'Sumar +c a cada dato mueve el centro en +c, pero el rango, el RIC y la DE quedan sin cambio.'),
        },
      ],
      watchOut: L(
        'Do not judge standard deviation by range alone. {2, 10, 10, 10, 18} and {2, 2, 10, 18, 18} both have mean 10 and range 18 − 2 = 16, yet the second set has a much larger SD because four values sit 8 units from 10 instead of 0.',
        'No juzgues la desviación estándar solo por el rango. {2, 10, 10, 10, 18} y {2, 2, 10, 18, 18} tienen media 10 y rango 18 − 2 = 16, pero el segundo tiene una DE mucho mayor porque cuatro datos están a 8 unidades de 10 en vez de 0.',
      ),
      callout: L(
        'Range uses the ends, IQR tracks the middle 50%, and shifting every value by +c leaves spread untouched.',
        'El rango usa los extremos, el RIC mide el 50% central y sumar +c a cada valor deja intacta la dispersión.',
      ),
      examples: EX172,
      figure: FIG172,
      interactive: {
        kind: 'steps',
        goal: L(
          'Step through {6, 10, 12, 16, 20, 24, 30} to find Q₁, Q₃, and IQR, then verify that shifting every value by +5 leaves the IQR unchanged.',
          'Recorre paso a paso {6, 10, 12, 16, 20, 24, 30} para hallar Q₁, Q₃ y RIC, y verifica que sumar +5 a cada valor no cambia el RIC.',
        ),
        hint: L(
          'First tap the median 16 to split the 7-number list into a lower half and an upper half.',
          'Primero toca la mediana 16 para dividir la lista de 7 números en una mitad inferior y una superior.',
        ),
        params: { example: iqrShiftGame },
      },
      quiz: quiz('17.2', 'spread-standard-deviation', [
        {
          q: ['Find the range of {14, 21, 18, 33, 19, 27}.', 'Halla el rango de {14, 21, 18, 33, 19, 27}.'],
          choices: ['13', '19', '21', '15'],
          answer: 1,
          why: [
            'Maximum is 33 and minimum is 14, so range = 33 − 14 = 19. 13 uses the first and last listed values (27 − 14) instead of max and min.',
            'El máximo es 33 y el mínimo es 14, así que rango = 33 − 14 = 19. 13 usa el primero y último escritos (27 − 14) en vez del máximo y mínimo.',
          ],
        },
        {
          q: ['Find the interquartile range (IQR) of {8, 12, 14, 18, 22, 26, 30}.', 'Halla el rango intercuartílico (RIC) de {8, 12, 14, 18, 22, 26, 30}.'],
          choices: ['22', '18', '10', '14'],
          answer: 3,
          why: [
            'Exclude median 18 to get halves {8, 12, 14} (Q₁ = 12) and {22, 26, 30} (Q₃ = 26), so IQR = 26 − 12 = 14. 22 is the full range 30 − 8.',
            'Excluye la mediana 18 para obtener {8, 12, 14} (Q₁ = 12) y {22, 26, 30} (Q₃ = 26), así que RIC = 26 − 12 = 14. 22 es el rango total 30 − 8.',
          ],
        },
        {
          q: ['Set X is {20, 24, 25, 26, 30} and Set Y is {20, 20, 25, 30, 30}. Both have mean 25 and range 10. Which statement is true?', 'El grupo X es {20, 24, 25, 26, 30} y el grupo Y es {20, 20, 25, 30, 30}. Ambos tienen media 25 y rango 10. ¿Qué afirmación es verdadera?'],
          choices: [
            ['Set Y has a larger standard deviation than Set X', 'El grupo Y tiene una desviación estándar mayor que el grupo X'],
            ['Set X has a larger standard deviation than Set Y', 'El grupo X tiene una desviación estándar mayor que el grupo Y'],
            ['Both sets have the same standard deviation', 'Ambos grupos tienen la misma desviación estándar'],
            ['Standard deviation cannot be compared without a box plot', 'La desviación estándar no se puede comparar sin un diagrama de caja'],
          ],
          answer: 0,
          why: [
            'In Set Y, four values sit 5 units from the mean 25, whereas Set X keeps 24 and 26 only 1 unit away—so Set Y has the larger SD.',
            'En el grupo Y, cuatro valores están a 5 unidades de la media 25, mientras que X mantiene 24 y 26 a solo 1 unidad, así que Y tiene mayor DE.',
          ],
        },
        {
          q: ['A teacher adds 8 points to every student’s exam score. How do the mean and standard deviation change?', 'Un profesor suma 8 puntos a la nota de cada estudiante. ¿Cómo cambian la media y la desviación estándar?'],
          choices: [
            ['Both the mean and standard deviation increase by 8', 'Tanto la media como la desviación estándar aumentan en 8'],
            ['The mean stays the same, and the standard deviation increases by 8', 'La media queda igual y la desviación estándar aumenta en 8'],
            ['The mean increases by 8, and the standard deviation stays the same', 'La media aumenta en 8 y la desviación estándar queda igual'],
            ['Both the mean and standard deviation stay the same', 'Tanto la media como la desviación estándar quedan iguales'],
          ],
          answer: 2,
          why: [
            'Adding +8 to every value shifts the mean up by +8, while all distances between values—and thus the standard deviation—stay unchanged.',
            'Sumar +8 a cada dato sube la media en +8, mientras todas las distancias entre valores —y por tanto la desviación estándar— quedan iguales.',
          ],
        },
        {
          q: ['A box plot represents {4, 6, 10, 14, 18, 22, 28, 34}. What is the width of its box (the IQR)?', 'Un diagrama de caja representa {4, 6, 10, 14, 18, 22, 28, 34}. ¿Cuál es el ancho de su caja (el RIC)?'],
          choices: ['30', '17', '16', '18'],
          answer: 1,
          why: [
            'Lower half {4, 6, 10, 14} gives Q₁ = (6 + 10)/2 = 8; upper half {18, 22, 28, 34} gives Q₃ = (22 + 28)/2 = 25; IQR = 25 − 8 = 17. 30 is the full range.',
            'La mitad inferior {4, 6, 10, 14} da Q₁ = (6 + 10)/2 = 8; la superior {18, 22, 28, 34} da Q₃ = (22 + 28)/2 = 25; RIC = 25 − 8 = 17. 30 es el rango total.',
          ],
        },
      ]),
    },

    /* ---------- 17.3 ---------- */
    {
      id: '17.3',
      unitId: 'u17',
      skill: 'scatterplots-residuals',
      minutes: 14,
      title: L('Scatterplots, Best-Fit Lines & Residuals', 'Dispersión, rectas de ajuste y residuos'),
      objective: L(
        'Interpret scatterplot correlation, use a line of best fit to predict values, and calculate residuals.',
        'Interpretar la correlación en gráficas de dispersión, usar una recta de mejor ajuste para predecir y calcular residuos.',
      ),
      teach: [
        L(
          'A scatterplot pairs two numerical variables (x, y) to reveal their relationship. Rising left to right means positive correlation; falling means negative; a shapeless cloud means no linear correlation. Tighter clustering around a straight path means stronger correlation. A line of best fit (ŷ = mx + b, where ŷ is the predicted y-value) cuts through the cloud—balancing points above and below—even without touching any observed dot.',
          'Una gráfica de dispersión empareja dos variables (x, y) para mostrar su relación. Subir de izquierda a derecha es correlación positiva; bajar, negativa; una nube sin forma indica ausencia de correlación lineal. Puntos más pegados a una recta indican mayor fuerza. Una recta de mejor ajuste (ŷ = mx + b, con ŷ como valor predicho) cruza el centro equilibrando puntos arriba y abajo, aunque no toque ninguno.',
        ),
        L(
          'On the SAT, always link slope m and y-intercept b to the real-world story. Slope m is the predicted change in y per 1-unit increase in x; y-intercept b is the predicted value of y when x = 0. To predict from ŷ = 2x + 3 at x = 4, substitute directly: ŷ = 2(4) + 3 = 11.',
          'En el SAT, conecta siempre la pendiente m y el intercepto b con el contexto. La pendiente m es el cambio predicho en y por cada aumento de 1 en x; el intercepto b es el valor predicho de y en x = 0. Para predecir con ŷ = 2x + 3 en x = 4, sustituye: ŷ = 2(4) + 3 = 11.',
        ),
        L(
          'An observed point (x, y) rarely lands exactly on the line. Its residual is the vertical gap from the line to the point: residual = actual − predicted = y − ŷ. Never subtract backward! If an observed point is (4, 13) while the line predicts 11, the residual is 13 − 11 = 2 (above the line). For (4, 8), the residual is 8 − 11 = −3 (3 units below the line).',
          'Un punto observado (x, y) rara vez cae sobre la recta. Su residuo es la distancia vertical desde la recta al punto: residuo = real − predicho = y − ŷ. ¡Nunca restes al revés! Si el punto es (4, 13) y la recta predice 11, el residuo es 13 − 11 = 2 (arriba de la recta). Para (4, 8), el residuo es 8 − 11 = −3 (3 unidades debajo).',
        ),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'scene',
            title: L('Scatterplot, best-fit line ŷ = 2x + 3, and vertical residuals', 'Dispersión, recta de ajuste ŷ = 2x + 3 y residuos verticales'),
            frames: [
              {
                scene: plane([0, 6], [0, 16], { fns: [{ f: SCAT_LINE, label: 'y = 2x + 3' }], points: SCAT_PTS }),
                caption: L('A best-fit line balances scatter points above and below the trend.', 'La recta de mejor ajuste equilibra los puntos arriba y abajo de la tendencia.'),
              },
              {
                scene: FIG173.scene,
                caption: L('Vertical segments show residuals y − ŷ: at (4, 13), residual = 13 − 11 = +2.', 'Los segmentos verticales muestran residuos y − ŷ: en (4, 13), residuo = 13 − 11 = +2.'),
              },
            ],
          },
        },
        {
          after: 1,
          graphic: {
            kind: 'ladder',
            title: L('Predicting ŷ and finding the residual at (4, 13) for ŷ = 2x + 3', 'Predecir ŷ y hallar el residuo en (4, 13) para ŷ = 2x + 3'),
            steps: [
              { parts: ['ŷ', '2x + 3'], rel: '=', note: L('Line of best fit', 'Recta de mejor ajuste') },
              { parts: ['ŷ', '2(4) + 3'], rel: '=', note: L('Substitute x = 4', 'Sustituye x = 4') },
              { parts: ['ŷ', '11'], rel: '=', note: L('Predicted value on the line', 'Valor predicho sobre la recta') },
              { parts: ['13 − 11', '2'], rel: '=', badge: { tone: 'good', text: L('Above line (+2)', 'Arriba (+2)') }, note: L('Actual − predicted', 'Real − predicho') },
            ],
            check: L('Actual 13 sits 2 units above predicted 11.', 'El valor real 13 queda 2 unidades encima del predicho 11.'),
          },
        },
      ],
      keyPoints: [
        {
          label: L('Direction & strength', 'Dirección y fuerza'),
          text: L('Rising left-to-right shows positive correlation; falling shows negative; tight clustering around a line means strong correlation.', 'Subir de izquierda a derecha muestra correlación positiva; bajar, negativa; poca dispersión cerca de la recta indica fuerza.'),
        },
        {
          label: L('Slope & intercept in context', 'Pendiente e intercepto en contexto'),
          text: L('Slope m is predicted change in y per +1 in x; y-intercept b is predicted y when x = 0.', 'La pendiente m es el cambio predicho en y por cada +1 en x; el intercepto b es el valor predicho en x = 0.'),
        },
        {
          label: L('Residual = y − ŷ', 'Residuo = y − ŷ'),
          text: L('Always subtract actual minus predicted. Positive means above the line; negative means below.', 'Resta siempre real menos predicho. Positivo indica encima de la recta; negativo, debajo.'),
        },
        {
          label: L('Balance, not dot-to-dot', 'Equilibrio, no unir puntos'),
          text: L('A line of best fit balances positive and negative residuals and need not pass through any observed point.', 'Una recta de ajuste equilibra residuos positivos y negativos y no necesita tocar ningún punto observado.'),
        },
      ],
      watchOut: L(
        'Never subtract predicted minus actual when computing a residual. For ŷ = 3x + 5 and observed point (6, 19), predicted is 3(6) + 5 = 23, so the residual is 19 − 23 = −4 (below the line)—not 23 − 19 = 4.',
        'Nunca restes predicho menos real al calcular un residuo. Para ŷ = 3x + 5 y el punto observado (6, 19), el predicho es 3(6) + 5 = 23, así que el residuo es 19 − 23 = −4 (debajo de la recta), no 23 − 19 = 4.',
      ),
      callout: L(
        'Residual always equals actual minus predicted (y − ŷ): positive above the line, negative below.',
        'El residuo siempre es real menos predicho (y − ŷ): positivo arriba de la recta, negativo abajo.',
      ),
      examples: EX173,
      figure: FIG173,
      interactive: {
        kind: 'graph',
        goal: L(
          'Adjust the slope m and y-intercept b so the line balances the five scatter points and brings the error under 0.6.',
          'Ajusta la pendiente m y el intercepto b para que la recta equilibre los cinco puntos de dispersión y el error baje de 0.6.',
        ),
        hint: L(
          'The points start near (0, 1) and climb about 1.5 units for each 1 unit of x. Try setting b near 1 and m near 1.5.',
          'Los puntos empiezan cerca de (0, 1) y suben alrededor de 1.5 unidades por cada 1 unidad de x. Prueba fijar b cerca de 1 y m cerca de 1.5.',
        ),
        params: { mode: 'fit', points: [[0, 1], [1, 3], [2, 4], [3, 6], [4, 7]], families: ['line'], tolerance: 0.6, x: [-1, 5], y: [-1, 9] },
      },
      quiz: quiz('17.3', 'scatterplots-residuals', [
        {
          q: ['A scatterplot’s line of best fit is ŷ = 3x + 7. What is the predicted value of y when x = 6?', 'La recta de mejor ajuste es ŷ = 3x + 7. ¿Cuál es el valor predicho de y cuando x = 6?'],
          choices: ['25', '21', '39', '16'],
          answer: 0,
          why: [
            'Substitute x = 6: 3(6) + 7 = 18 + 7 = 25. 21 omits the + 7, and 39 adds 6 + 7 before multiplying by 3.',
            'Sustituye x = 6: 3(6) + 7 = 18 + 7 = 25. 21 omite el + 7, y 39 suma 6 + 7 antes de multiplicar por 3.',
          ],
        },
        {
          q: ['For the line ŷ = 2x + 5, an observed data point is (4, 17). What is its residual?', 'Para la recta ŷ = 2x + 5, un punto observado es (4, 17). ¿Cuál es su residuo?'],
          choices: ['−4', '13', '30', '4'],
          answer: 3,
          why: [
            'Predicted value at x = 4 is 2(4) + 5 = 13. Residual = actual − predicted = 17 − 13 = 4. −4 subtracts backward.',
            'El valor predicho en x = 4 es 2(4) + 5 = 13. Residuo = real − predicho = 17 − 13 = 4. −4 resta al revés.',
          ],
        },
        {
          q: ['Using ŷ = −2x + 20, an observed data point is (7, 2). What is its residual?', 'Con ŷ = −2x + 20, un punto observado es (7, 2). ¿Cuál es su residuo?'],
          choices: ['4', '−4', '6', '−8'],
          answer: 1,
          why: [
            'At x = 7, predicted is −2(7) + 20 = 6. Residual = actual − predicted = 2 − 6 = −4 (4 units below the line).',
            'En x = 7, el predicho es −2(7) + 20 = 6. Residuo = real − predicho = 2 − 6 = −4 (4 unidades debajo de la recta).',
          ],
        },
        {
          q: ['The line ŷ = 1.8x + 42 models plant height y (cm) after x days of light. What is the best meaning of 1.8?', 'La recta ŷ = 1.8x + 42 modela la altura y (cm) de una planta tras x días de luz. ¿Qué representa mejor 1.8?'],
          choices: [
            ['The predicted starting height of the plant on day 0', 'La altura inicial predicha de la planta en el día 0'],
            ['The predicted days needed for the plant to grow 1 cm', 'Los días predichos para que la planta crezca 1 cm'],
            ['The predicted height increase in cm for each additional day', 'El aumento predicho de altura en cm por cada día adicional'],
            ['The exact distance every data point sits above the line', 'La distancia exacta de cada punto por encima de la recta'],
          ],
          answer: 2,
          why: [
            'Slope 1.8 gives the predicted change in y (cm) for each +1 increase in x (1 extra day); 42 is the predicted day-0 height.',
            'La pendiente 1.8 da el cambio predicho en y (cm) por cada aumento de +1 en x (1 día adicional); 42 es la altura predicha en el día 0.',
          ],
        },
        {
          q: ['At x = 8, a line of best fit predicts ŷ = 54. If the observed point at x = 8 has residual −7, what is the actual y-value?', 'En x = 8, una recta de ajuste predice ŷ = 54. Si el punto observado en x = 8 tiene residuo −7, ¿cuál es el valor real de y?'],
          choices: ['47', '61', '−47', '7'],
          answer: 0,
          why: [
            'Residual = actual − predicted, so −7 = y − 54, giving y = 54 − 7 = 47. 61 adds 7 instead of placing the point below the line.',
            'Residuo = real − predicho, así que −7 = y − 54, dando y = 54 − 7 = 47. 61 suma 7 en vez de ubicar el punto debajo de la recta.',
          ],
        },
      ]),
    },

    /* ---------- 17.4 ---------- */
    {
      id: '17.4',
      unitId: 'u17',
      skill: 'nonlinear-data-models',
      minutes: 15,
      title: L('Linear, Quadratic & Exponential Models', 'Modelos lineales, cuadráticos y exponenciales'),
      objective: L(
        'Distinguish linear, quadratic, and exponential scatterplot trends, choose the matching model, and avoid extrapolation traps.',
        'Distinguir tendencias lineales, cuadráticas y exponenciales en gráficas de dispersión, elegir el modelo adecuado y evitar trampas de extrapolación.',
      ),
      teach: [
        L(
          'Not every scatterplot follows a line. SAT models fall into three main families. A linear model (y = mx + b) forms a straight band with a constant amount added per x-step. A quadratic model (y = ax² + bx + c) forms a U-shape or arch with one peak or valley and constant second differences. An exponential model (y = a·bˣ) curves steadily one way without turning back, multiplying y by a constant factor b each step.',
          'No toda dispersión sigue una recta. Los modelos del SAT pertenecen a tres familias. Un modelo lineal (y = mx + b) forma una banda recta sumando una cantidad constante en cada paso de x. Un modelo cuadrático (y = ax² + bx + c) dibuja una U o arco con un pico o valle y segundas diferencias constantes. Un modelo exponencial (y = a·bˣ) se curva sin girar atrás, multiplicando y por un factor constante b cada paso.',
        ),
        L(
          'To match an equation quickly, check shape and starting value (x = 0). Points (0, 4), (1, 6), (2, 9), and (3, 13.5) multiply by 1.5 each step, fitting exponential y = 4·1.5ˣ while a line falls behind. By contrast, points rising from (0, 2) to a peak at (3, 11) and falling back to (6, 2) require downward quadratic y = −(x − 3)² + 11.',
          'Para elegir la ecuación rápido, revisa forma y valor inicial (x = 0). Los puntos (0, 4), (1, 6), (2, 9) y (3, 13.5) multiplican por 1.5 cada paso, ajustando a y = 4·1.5ˣ mientras una recta falla. En cambio, puntos que suben de (0, 2) a una cima en (3, 11) y bajan a (6, 2) exigen la cuadrática y = −(x − 3)² + 11.',
        ),
        L(
          'Any fit only describes its observed x-interval. Predicting inside that range (interpolation) is reliable, while projecting far outside it (extrapolation) can break down—arches eventually drop negative and growth cannot double forever. Also check linear residuals: if they trace a U-shape instead of random scatter around 0, switch to a nonlinear model.',
          'Todo ajuste solo describe su intervalo observado de x. Predecir dentro (interpolación) es fiable, pero proyectar muy lejos (extrapolación) suele fallar: un arco cae en negativo y nada se duplica para siempre. Revisa además los residuos lineales: si forman una U en vez de dispersarse al azar cerca de 0, usa un modelo no lineal.',
        ),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'scene',
            title: L('Three SAT scatterplot model families', 'Las tres familias de modelos de dispersión en el SAT'),
            frames: [
              {
                scene: plane([0, 5], [0, 12], {
                  fns: [{ f: line(2, 1), label: 'y = 2x + 1', tone: 'accent' }],
                  points: [{ x: 0, y: 1.2 }, { x: 1, y: 2.8 }, { x: 2, y: 5.2 }, { x: 3, y: 6.9 }, { x: 4, y: 9.1 }],
                }),
                caption: L('Linear: constant change (+2 per step), straight band.', 'Lineal: cambio constante (+2 por paso), banda recta.'),
              },
              {
                scene: plane([0, 6], [0, 12], {
                  fns: [{ f: { type: 'vertex', a: -1, h: 3, k: 11 }, label: 'y = −(x − 3)² + 11', tone: 'accent2' }],
                  points: [{ x: 0, y: 2.1 }, { x: 1, y: 6.8 }, { x: 2, y: 10.2 }, { x: 3, y: 10.9 }, { x: 4, y: 9.8 }, { x: 5, y: 7.1 }, { x: 6, y: 2.2 }],
                }),
                caption: L('Quadratic: rises to a peak at x = 3, then turns back down.', 'Cuadrática: sube a un pico en x = 3 y luego vuelve a bajar.'),
              },
              {
                scene: plane([0, 4], [0, 16], {
                  fns: [{ f: expFn(1, 2), label: 'y = 2ˣ', tone: 'good' }],
                  points: [{ x: 0, y: 1.1 }, { x: 1, y: 1.9 }, { x: 2, y: 4.2 }, { x: 3, y: 7.8 }, { x: 4, y: 15.8 }],
                }),
                caption: L('Exponential: multiplies by ×2 each step and curves sharply upward.', 'Exponencial: multiplica por ×2 cada paso y se curva hacia arriba.'),
              },
            ],
          },
        },
        {
          after: 1,
          graphic: {
            kind: 'compare',
            title: L('Testing (0, 2), (1, 6), (2, 18), (3, 54): linear fails, exponential fits', 'Probar (0, 2), (1, 6), (2, 18), (3, 54): la recta falla, la exponencial ajusta'),
            cols: [
              {
                heading: L('Check differences (Linear?)', 'Revisar diferencias (¿Lineal?)'),
                tone: 'bad',
                steps: [
                  { parts: ['6 − 2 = 4'] },
                  { parts: ['18 − 6 = 12'] },
                  { parts: ['54 − 18 = 36'], badge: { tone: 'bad', text: L('Not constant', 'No constante') } },
                ],
                footer: L('Steps jump (4, 12, 36), so a straight line fails.', 'Los saltos cambian (4, 12, 36), así que una recta falla.'),
              },
              {
                heading: L('Check ratios (Exponential)', 'Revisar razones (Exponencial)'),
                tone: 'good',
                steps: [
                  { parts: ['6 ÷ 2 = 3'] },
                  { parts: ['18 ÷ 6 = 3'] },
                  { parts: ['54 ÷ 18 = 3'], badge: { tone: 'good', text: L('y = 2·3ˣ', 'y = 2·3ˣ') } },
                ],
                footer: L('Constant ratio 3 with start value a = 2.', 'Razón constante 3 con valor inicial a = 2.'),
              },
            ],
          },
        },
      ],
      keyPoints: [
        {
          label: L('Linear = constant 1st difference', 'Lineal = 1.ª diferencia constante'),
          text: L('Equal x-steps add the same constant m each time, tracing a straight trend y = mx + b.', 'Pasos iguales en x suman siempre la misma constante m, trazando una tendencia recta y = mx + b.'),
        },
        {
          label: L('Quadratic = peak or valley', 'Cuadrática = pico o valle'),
          text: L('Data rise then fall (or fall then rise) around a vertex, with constant second differences.', 'Los datos suben y luego bajan (o al revés) alrededor de un vértice, con segundas diferencias constantes.'),
        },
        {
          label: L('Exponential = constant ratio', 'Exponencial = razón constante'),
          text: L('Equal x-steps multiply by a fixed factor b in y = a·bˣ (b > 1 grows; 0 < b < 1 decays).', 'Pasos iguales en x multiplican por un factor fijo b en y = a·bˣ (b > 1 crece; 0 < b < 1 decrece).'),
        },
        {
          label: L('Extrapolation warning', 'Alerta de extrapolación'),
          text: L('Trust predictions inside the observed x-range; far outside it, any model can stop matching reality.', 'Confía en predicciones dentro del rango observado de x; muy fuera de él, el modelo puede dejar de cumplirse.'),
        },
      ],
      watchOut: L(
        'Do not assume every upward curve is quadratic. Points (0, 3), (1, 6), (2, 12), (3, 24) multiply by 2 every step—that is exponential y = 3·2ˣ, not quadratic (its second differences 3 and 6 are not constant).',
        'No supongas que toda curva ascendente es cuadrática. Los puntos (0, 3), (1, 6), (2, 12), (3, 24) se multiplican por 2 en cada paso: es exponencial y = 3·2ˣ, no cuadrática (sus segundas diferencias 3 y 6 no son constantes).',
      ),
      callout: L(
        'Constant sum = linear, constant second difference or peak = quadratic, constant ratio = exponential—and beware far extrapolation.',
        'Suma constante = lineal, segunda diferencia constante o cima = cuadrática, razón constante = exponencial; evita extrapolar lejos.',
      ),
      examples: EX174,
      figure: FIG174,
      interactive: {
        kind: 'graph',
        goal: L(
          'Test the model families on (0, 1), (1, 2), (2, 4), (3, 8), pick the family that matches the doubling curve, and bring the error under 0.4.',
          'Prueba las familias de modelos con (0, 1), (1, 2), (2, 4), (3, 8), elige la familia que ajusta la duplicación y baja el error de 0.4.',
        ),
        hint: L(
          'Each +1 step in x doubles y (1 → 2 → 4 → 8). A constant ratio means an exponential model y = a·bˣ with a = 1 and b = 2.',
          'Cada paso de +1 en x duplica y (1 → 2 → 4 → 8). Una razón constante indica un modelo exponencial y = a·bˣ con a = 1 y b = 2.',
        ),
        params: { mode: 'fit', points: [[0, 1], [1, 2], [2, 4], [3, 8]], families: ['line', 'exp', 'quad'], tolerance: 0.4, x: [-1, 4], y: [-1, 10] },
      },
      quiz: quiz('17.4', 'nonlinear-data-models', [
        {
          q: ['A scatterplot passes through (0, 3), (1, 6), (2, 12), and (3, 24). Which model family best fits these data?', 'Una gráfica de dispersión pasa por (0, 3), (1, 6), (2, 12) y (3, 24). ¿Qué familia de modelo ajusta mejor estos datos?'],
          choices: [['Linear', 'Lineal'], ['Quadratic', 'Cuadrático'], ['Exponential', 'Exponencial']],
          answer: 2,
          why: [
            'Each +1 increase in x multiplies y by 2 (6 ÷ 3 = 2, 12 ÷ 6 = 2, 24 ÷ 12 = 2). A constant ratio defines an exponential model.',
            'Cada aumento de +1 en x multiplica y por 2 (6 ÷ 3 = 2, 12 ÷ 6 = 2, 24 ÷ 12 = 2). Una razón constante define un modelo exponencial.',
          ],
        },
        {
          q: ['A scatterplot is modeled by y = 4·3ˣ. What is the predicted value of y when x = 3?', 'Una gráfica de dispersión se modela con y = 4·3ˣ. ¿Cuál es el valor predicho de y cuando x = 3?'],
          choices: ['36', '108', '64', '1728'],
          answer: 1,
          why: [
            'Evaluate the power first: 3³ = 27, then 4 × 27 = 108. 36 multiplies 4 × 3 × 3, and 1728 computes (4 × 3)³.',
            'Calcula primero la potencia: 3³ = 27, y luego 4 × 27 = 108. 36 multiplica 4 × 3 × 3, y 1728 calcula (4 × 3)³.',
          ],
        },
        {
          q: ['A scatterplot of ball height rises from (0, 2) to a peak at (3, 20) and falls back to (6, 2). Which equation best models these points?', 'La altura de una pelota sube de (0, 2) a una cima en (3, 20) y baja de nuevo a (6, 2). ¿Qué ecuación modela mejor estos puntos?'],
          choices: ['y = −2(x − 3)² + 20', 'y = 2(x − 3)² + 20', 'y = 2·3ˣ', 'y = 6x + 2'],
          answer: 0,
          why: [
            'A peak at (3, 20) requires a downward parabola (a < 0) with vertex (3, 20). Check x = 0: −2(0 − 3)² + 20 = −18 + 20 = 2.',
            'Una cima en (3, 20) exige una parábola hacia abajo (a < 0) con vértice (3, 20). Comprueba x = 0: −2(0 − 3)² + 20 = −18 + 20 = 2.',
          ],
        },
        {
          q: ['A curved scatterplot is modeled by y = 2x² + 5. What is the predicted value of y when x = 4?', 'Una gráfica de dispersión curva se modela con y = 2x² + 5. ¿Cuál es el valor predicho de y cuando x = 4?'],
          choices: ['21', '69', '32', '37'],
          answer: 3,
          why: [
            'Square 4 first: 4² = 16, then 2 × 16 + 5 = 37. 69 squares (2 × 4) to get 64 + 5, and 21 uses 2(4 × 2) + 5.',
            'Eleva 4 al cuadrado primero: 4² = 16, y luego 2 × 16 + 5 = 37. 69 eleva (2 × 4) al cuadrado para dar 64 + 5, y 21 usa 2(4 × 2) + 5.',
          ],
        },
        {
          q: ['A model was fitted to a store’s monthly sales for months x = 1 through x = 12. Why is using it to predict month x = 60 risky?', 'Se ajustó un modelo a las ventas mensuales de una tienda entre los meses x = 1 y x = 12. ¿Por qué es arriesgado predecir el mes x = 60?'],
          choices: [
            ['Month 60 is an interpolation inside the observed data', 'El mes 60 es una interpolación dentro de los datos observados'],
            ['Month 60 is far outside the data, so the trend may not hold', 'El mes 60 está muy lejos de los datos y la tendencia puede cambiar'],
            ['Equations cannot be evaluated for x-values larger than 12', 'Las ecuaciones no pueden evaluarse para valores de x mayores que 12'],
            ['Month 60 always makes the residual equal to zero', 'El mes 60 siempre hace que el residuo sea igual a cero'],
          ],
          answer: 1,
          why: [
            'x = 60 is far beyond the observed interval 1–12 (extrapolation), where market conditions and trends often change.',
            'x = 60 está muy por fuera del intervalo observado 1–12 (extrapolación), donde las condiciones y tendencias suelen cambiar.',
          ],
        },
      ]),
    },
  ],
}

/* ==================== Practice Generators (P17) ==================== */

/** 17.1: Missing score for a target mean across 4 or 5 tests, or exact mean/median of a 5-number set. */
function centerPractice(rand: Rand = Math.random): Question {
  const s = 'center-median-mean'
  const kind = int(rand, 0, 2)
  if (kind === 0) {
    // Missing score for target mean across 4 or 5 tests
    const count = int(rand, 4, 5)
    const target = int(rand, 76, 90)
    const scores: number[] = []
    let sum = 0
    for (let i = 0; i < count - 1; i++) {
      const sc = int(rand, target - 8, target + 7)
      scores.push(sc)
      sum += sc
    }
    const needed = target * count - sum
    const list = scores.join(', ')
    return make(
      s,
      [
        `A student’s first ${count - 1} test scores are ${list}. What score on test ${count} gives a mean of ${target}?`,
        `Las primeras ${count - 1} notas de un estudiante son ${list}. ¿Qué nota en el examen ${count} da una media de ${target}?`,
      ],
      n(needed),
      [
        `Target total is ${target} × ${count} = ${target * count}. The ${count - 1} known scores sum to ${sum}, so test ${count} must be ${target * count} − ${sum} = ${n(needed)}.`,
        `El total objetivo es ${target} × ${count} = ${target * count}. Las ${count - 1} notas conocidas suman ${sum}, así que el examen ${count} debe ser ${target * count} − ${sum} = ${n(needed)}.`,
      ],
    )
  }
  if (kind === 1) {
    // Exact integer mean of a 5-number set
    const m = int(rand, 8, 30)
    const d1 = int(rand, 2, 6), d2 = int(rand, 1, 5), d3 = int(rand, 1, 5)
    const vals = [m - d1, m - d2, m, m + d3, m + d1 + d2 - d3]
    const total = vals.reduce((a, b) => a + b, 0)
    // Shuffle deterministically with rand
    const shown = [...vals]
    for (let i = shown.length - 1; i > 0; i--) {
      const j = int(rand, 0, i)
      ;[shown[i], shown[j]] = [shown[j], shown[i]]
    }
    const list = shown.join(', ')
    return make(
      s,
      [`Find the mean of {${list}}.`, `Halla la media de {${list}}.`],
      n(m),
      [
        `Add all 5 values: ${shown.join(' + ')} = ${total}. Divide by 5: ${total} ÷ 5 = ${m}.`,
        `Suma los 5 valores: ${shown.join(' + ')} = ${total}. Divide entre 5: ${total} ÷ 5 = ${m}.`,
      ],
    )
  }
  // Exact median of an unsorted 5-number set
  const base = int(rand, 4, 25)
  const sorted = [base, base + int(rand, 1, 5), base + int(rand, 6, 11), base + int(rand, 12, 17), base + int(rand, 18, 26)]
  const shown = [sorted[3], sorted[0], sorted[4], sorted[1], sorted[2]]
  return make(
    s,
    [`Find the median of {${shown.join(', ')}}.`, `Halla la mediana de {${shown.join(', ')}}.`],
    n(sorted[2]),
    [
      `Sort from least to greatest: {${sorted.join(', ')}}. Position 3 of 5 is the median, ${sorted[2]}.`,
      `Ordena de menor a mayor: {${sorted.join(', ')}}. La posición 3 de 5 es la mediana, ${sorted[2]}.`,
    ],
  )
}

/** 17.2: Exact Range or IQR of an ordered 7-value or 8-value data set. */
function spreadPractice(rand: Rand = Math.random): Question {
  const s = 'spread-standard-deviation'
  const mode = int(rand, 0, 2)
  if (mode === 0) {
    // Range of an ordered 7-value set
    let cur = int(rand, 4, 22)
    const vals = [cur]
    for (let i = 0; i < 6; i++) {
      cur += int(rand, 2, 7)
      vals.push(cur)
    }
    const rng = vals[6] - vals[0]
    return make(
      s,
      [`Find the range of the ordered data set {${vals.join(', ')}}.`, `Halla el rango del conjunto ordenado {${vals.join(', ')}}.`],
      n(rng),
      [
        `Range = maximum − minimum = ${vals[6]} − ${vals[0]} = ${rng}.`,
        `Rango = máximo − mínimo = ${vals[6]} − ${vals[0]} = ${rng}.`,
      ],
    )
  }
  if (mode === 1) {
    // IQR of an ordered 7-value set (exact integer)
    let cur = int(rand, 4, 20)
    const vals = [cur]
    for (let i = 0; i < 6; i++) {
      cur += int(rand, 2, 6)
      vals.push(cur)
    }
    const q1 = vals[1], q3 = vals[5], iqr = q3 - q1
    return make(
      s,
      [`Find the interquartile range (IQR) of {${vals.join(', ')}}.`, `Halla el rango intercuartílico (RIC) de {${vals.join(', ')}}.`],
      n(iqr),
      [
        `Exclude median ${vals[3]}: lower half {${vals.slice(0, 3).join(', ')}} has Q₁ = ${q1}, upper half {${vals.slice(4).join(', ')}} has Q₃ = ${q3}, so IQR = ${q3} − ${q1} = ${iqr}.`,
        `Excluye la mediana ${vals[3]}: la mitad inferior {${vals.slice(0, 3).join(', ')}} tiene Q₁ = ${q1}, la superior {${vals.slice(4).join(', ')}} tiene Q₃ = ${q3}, así que RIC = ${q3} − ${q1} = ${iqr}.`,
      ],
    )
  }
  // IQR of an ordered 8-value set with even pair sums so Q₁, Q₃, IQR are clean integers
  const v0 = int(rand, 2, 14)
  const v1 = v0 + int(rand, 2, 5)
  const v2 = v1 + 2 * int(rand, 1, 3) // v1 + v2 is even
  const v3 = v2 + int(rand, 2, 5)
  const v4 = v3 + int(rand, 2, 5)
  const v5 = v4 + int(rand, 2, 5)
  const v6 = v5 + 2 * int(rand, 1, 3) // v5 + v6 is even
  const v7 = v6 + int(rand, 2, 6)
  const vals = [v0, v1, v2, v3, v4, v5, v6, v7]
  const q1 = (v1 + v2) / 2
  const q3 = (v5 + v6) / 2
  const iqr = q3 - q1
  return make(
    s,
    [`Find the interquartile range (IQR) of {${vals.join(', ')}}.`, `Halla el rango intercuartílico (RIC) de {${vals.join(', ')}}.`],
    n(iqr),
    [
      `Split into 4 and 4: Q₁ = (${v1} + ${v2})/2 = ${q1} and Q₃ = (${v5} + ${v6})/2 = ${q3}, so IQR = ${q3} − ${q1} = ${iqr}.`,
      `Divide en 4 y 4: Q₁ = (${v1} + ${v2})/2 = ${q1} y Q₃ = (${v5} + ${v6})/2 = ${q3}, así que RIC = ${q3} − ${q1} = ${iqr}.`,
    ],
  )
}

/** 17.3: Given ŷ = mx + b, compute predicted ŷ or exact residual y − ŷ at observed point (x, y). */
function residualPractice(rand: Rand = Math.random): Question {
  const s = 'scatterplots-residuals'
  const neg = int(rand, 0, 2) === 0
  const m = neg ? -int(rand, 2, 6) : int(rand, 2, 7)
  const b = neg ? int(rand, 30, 80) : int(rand, 4, 35)
  const x = int(rand, 2, 8)
  const pred = m * x + b
  const eq = `ŷ = ${n(m)}x${term(b)}`
  const calc = `${n(m)}(${x})${term(b)} = ${n(m * x)}${term(b)} = ${n(pred)}`
  if (int(rand, 0, 1) === 0) {
    return make(
      s,
      [
        `A scatterplot’s line of best fit is ${eq}. Compute the predicted value ŷ when x = ${x}.`,
        `La recta de mejor ajuste de una dispersión es ${eq}. Calcula el valor predicho ŷ cuando x = ${x}.`,
      ],
      n(pred),
      [
        `Substitute x = ${x}: ŷ = ${calc}.`,
        `Sustituye x = ${x}: ŷ = ${calc}.`,
      ],
    )
  }
  const r = nonZero(rand, -9, 9)
  const actual = pred + r
  return make(
    s,
    [
      `A scatterplot has best-fit line ${eq} and observed point (${x}, ${n(actual)}). Find its residual.`,
      `Una dispersión tiene recta de ajuste ${eq} y punto observado (${x}, ${n(actual)}). Halla su residuo.`,
    ],
    n(r),
    [
      `Predicted: ${calc}. Residual = actual − predicted = ${n(actual)} − ${par(pred)} = ${n(r)}.`,
      `Predicho: ${calc}. Residuo = real − predicho = ${n(actual)} − ${par(pred)} = ${n(r)}.`,
    ],
  )
}

/** 17.4: Predict y at clean integer x from an exponential (y = a·bˣ) or quadratic (y = ax² + c) data model. */
function nonlinearPractice(rand: Rand = Math.random): Question {
  const s = 'nonlinear-data-models'
  if (int(rand, 0, 1) === 0) {
    const a = int(rand, 2, 9)
    const b = int(rand, 2, 3)
    const x = b === 3 ? int(rand, 2, 3) : int(rand, 2, 5)
    const pow = b ** x
    const y = a * pow
    const supX = x === 2 ? '²' : x === 3 ? '³' : x === 4 ? '⁴' : '⁵'
    return make(
      s,
      [
        `An exponential scatterplot model is y = ${a}·${b}ˣ. Find the predicted value of y when x = ${x}.`,
        `Un modelo exponencial de dispersión es y = ${a}·${b}ˣ. Halla el valor predicho de y cuando x = ${x}.`,
      ],
      n(y),
      [
        `Substitute x = ${x}: ${b}${supX} = ${pow}, so y = ${a} × ${pow} = ${y}.`,
        `Sustituye x = ${x}: ${b}${supX} = ${pow}, así que y = ${a} × ${pow} = ${y}.`,
      ],
    )
  }
  const a = int(rand, 2, 5)
  const c = nonZero(rand, -9, 15)
  const x = int(rand, 2, 6)
  const x2 = x * x
  const y = a * x2 + c
  const eq = `y = ${a}x²${term(c)}`
  return make(
    s,
    [
      `A quadratic scatterplot model is ${eq}. Find the predicted value of y when x = ${x}.`,
      `Un modelo cuadrático de dispersión es ${eq}. Halla el valor predicho de y cuando x = ${x}.`,
    ],
    n(y),
    [
      `Substitute x = ${x}: ${a}(${x})²${term(c)} = ${a}(${x2})${term(c)} = ${a * x2}${term(c)} = ${n(y)}.`,
      `Sustituye x = ${x}: ${a}(${x})²${term(c)} = ${a}(${x2})${term(c)} = ${a * x2}${term(c)} = ${n(y)}.`,
    ],
  )
}

export const P17: Record<string, (rand?: Rand) => Question> = {
  'center-median-mean': centerPractice,
  'spread-standard-deviation': spreadPractice,
  'scatterplots-residuals': residualPractice,
  'nonlinear-data-models': nonlinearPractice,
}

/* ==================== History Sidebar Notes (H17) ==================== */

export const H17: Record<string, HistoryNote> = {
  '17.1': note(
    ['Brussels & London · 1835–1907', 'Bruselas y Londres · 1835–1907'],
    ['Why Francis Galton Argued the Median Beats the Mean', 'Por qué Francis Galton defendió la mediana frente a la media'],
    ['Adolphe Quetelet & Francis Galton', 'Adolphe Quetelet y Francis Galton'],
    [
      'Belgian astronomer Adolphe Quetelet popularized the arithmetic mean in 1835 by describing the “average person,” yet wild outliers easily distorted averages in real measurements. In 1907, Francis Galton analyzed 787 county-fair weight guesses for an ox and demonstrated that the median—the middle vote—resisted extreme guesses and landed within 1 percent of the true weight.',
      'El astrónomo belga Adolphe Quetelet popularizó la media aritmética en 1835 al describir al «hombre medio», pero los valores atípicos distorsionaban fácilmente los promedios reales. En 1907, Francis Galton analizó 787 estimaciones del peso de un buey en una feria y mostró que la mediana —el voto central— resistía los extremos y acertaba con menos de 1 por ciento de error.',
    ],
    ['Median', 'Mediana'],
    ['Latin medianus (“in the middle”), from medius (“mid, middle”)', 'Del latín medianus («en el medio»), de medius («medio»)'],
    [
      'In Galton’s 1907 ox-weighing contest, the dressed ox weighed 1198 pounds and the crowd’s median guess was 1207 pounds—an error under 0.8%!',
      'En el concurso del buey de Galton en 1907, el animal pesó 1198 libras y la mediana del público fue 1207 libras: ¡un error menor al 0.8%!',
    ],
  ),
  '17.2': note(
    ['London · 1894', 'Londres · 1894'],
    ['Karl Pearson and Measuring How Wildly Data Spreads', 'Karl Pearson y cómo medir cuánto se dispersan los datos'],
    ['Karl Pearson', 'Karl Pearson'],
    [
      'For decades, scientists reported only averages, hiding whether measurements clustered tightly or scattered wildly. In 1894, British mathematician Karl Pearson introduced the name “standard deviation” and the Greek symbol sigma (σ) in his landmark paper on biological variation, giving researchers a universal yardstick for comparing how tightly or loosely data spread around a mean.',
      'Durante décadas, los científicos solo reportaban promedios, ocultando si las mediciones se agrupaban o se dispersaban mucho. En 1894, el matemático británico Karl Pearson introdujo el nombre «desviación estándar» y el símbolo griego sigma (σ) en un trabajo clave sobre variación biológica, dando una regla universal para comparar cuán dispersos están los datos respecto a la media.',
    ],
    ['Quartile & Deviation', 'Cuartil y desviación'],
    ['Latin quartus (“fourth”) and deviare (“turn off the road”, from de- + via)', 'Del latín quartus («cuarto») y deviare («apartarse del camino», de de- + via)'],
    [
      'Before Karl Pearson coined “standard deviation” in 1894, earlier writers called spread “mean error”—and in 1911 Pearson founded the world’s first university statistics department!',
      'Antes de que Karl Pearson acuñara «desviación estándar» en 1894, se hablaba de «error medio», ¡y en 1911 Pearson fundó el primer departamento universitario de estadística del mundo!',
    ],
  ),
  '17.3': note(
    ['London · 1877–1886', 'Londres · 1877–1886'],
    ['How Tall Parents and Short Peas Gave Regression Its Name', 'Cómo padres altos y guisantes bajos dieron nombre a la regresión'],
    ['Francis Galton & John Herschel', 'Francis Galton y John Herschel'],
    [
      'While measuring sweet-pea seeds and human heights in the 1870s and 1880s, Francis Galton plotted parent values against offspring values on a scatterplot and noticed that unusually tall parents tended to have children closer to average height. Building on earlier error analysis by astronomer John Herschel, Galton called this pull “regression toward mediocrity”—giving today’s regression line its name.',
      'Al medir semillas de guisante y estaturas humanas en las décadas de 1870 y 1880, Francis Galton graficó valores de padres frente a hijos en un diagrama de dispersión y notó que padres muy altos solían tener hijos más cercanos al promedio. Apoyado en análisis previos del astrónomo John Herschel, llamó a este fenómeno «regresión hacia la mediocridad», originando el nombre de la recta de regresión.',
    ],
    ['Regression & Residual', 'Regresión y residuo'],
    ['Latin regredi (“step back”) and residuum (“that which is left over”)', 'Del latín regredi («retroceder») y residuum («lo que sobra o resta»)'],
    [
      'Galton’s 1886 scatterplot of 928 adult children and their parents is one of the earliest published linear-regression charts—and its slope of about 0.67 still appears in statistics courses today!',
      'El diagrama de dispersión de Galton de 1886 con 928 hijos adultos y sus padres es uno de los primeros gráficos de regresión publicados, ¡y su pendiente cercana a 0.67 sigue apareciendo hoy en los cursos de estadística!',
    ],
  ),
  '17.4': note(
    ['London · 1858', 'Londres · 1858'],
    ['Florence Nightingale’s Charts Changed Public Health', 'Los gráficos de Florence Nightingale transformaron la salud pública'],
    ['Florence Nightingale', 'Florence Nightingale'],
    [
      'After nursing wounded soldiers during the Crimean War, Florence Nightingale realized dry mortality tables would not persuade skeptical politicians to fund hospital sanitation. In 1858 she published her iconic polar-area diagrams showing that preventable diseases caused far more deaths than battlefield wounds—turning visual data modeling into a lifesaving force for public health reform.',
      'Tras atender a soldados heridos en la guerra de Crimea, Florence Nightingale comprendió que las tablas secas de mortalidad no convencerían a políticos escépticos de financiar la higiene hospitalaria. En 1858 publicó sus célebres diagramas de área polar demostrando que las enfermedades prevenibles causaban muchas más muertes que las heridas de batalla, convirtiendo el modelado visual de datos en una fuerza para salvar vidas.',
    ],
    ['Extrapolate', 'Extrapolar'],
    ['Latin extra (“outside”) + polire (“polish, smooth”), modeled on interpolate (“insert between”)', 'Del latín extra («fuera») + polire («pulir»), formado por analogía con interpolar («insertar en medio»)'],
    [
      'In 1859 Florence Nightingale became the first woman elected a Fellow of the Royal Statistical Society—and her data-driven sanitation reforms cut military death rates dramatically!',
      'En 1859 Florence Nightingale fue la primera mujer elegida miembro de la Royal Statistical Society, ¡y sus reformas sanitarias basadas en datos redujeron drásticamente la mortalidad militar!',
    ],
  ),
}
