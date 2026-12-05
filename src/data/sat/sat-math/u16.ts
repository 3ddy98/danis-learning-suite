// Unit 16: Ratios, Rates, Units & Percentages (SAT Math — Problem-Solving & Data Analysis).
// Authoring rules: docs/AUTHORING.md & src/data/AGENTS.md.
import { L, type Example, type HistoryNote, type Lesson, type Question, type Scene, type Unit } from '../../../types'
import type { Rand } from '../../../assessmentLogic'
import { quiz } from '../part2/kit'
import { int, n, make } from '../practiceKit'

const no = (doEn: string, doEs: string, whyEn: string, whyEs: string) => ({ do: L(doEn, doEs), why: L(whyEn, whyEs) })
const pickOf = <T>(rand: Rand, xs: readonly T[]) => xs[int(rand, 0, xs.length - 1)]

/* ---------- 16.1: Ratios, Rates, Scale Drawings & Proportions ---------- */

const BAR161 = (a: string, b: string, tot: string, toneA: 'accent' | 'good' = 'accent'): Scene => ({
  kind: 'bar',
  bars: [{ parts: [{ label: a, size: 3, tone: toneA }, { label: b, size: 5, tone: 'accent2' }] }],
  total: { size: 8, label: tot },
})

const TBL161b = (r0: [string, string], r2: [string, string], focusRow: number, focusCol?: number): Scene => ({
  kind: 'table',
  head: ['t', 'p'],
  rows: [r0, ['3', '45'], r2],
  focus: focusCol === undefined ? { row: focusRow } : { row: focusRow, col: focusCol },
})

const TBL161c = (factor: string, actual: string, focusCol: number): Scene => ({
  kind: 'table',
  head: [L('Measure', 'Medida'), L('Plan', 'Plano'), L('Factor', 'Factor'), L('Actual', 'Real')],
  rows: [
    [L('Length', 'Largo'), '4 cm', '×5', '20 m'],
    [L('Width', 'Ancho'), '3 cm', '×5', '15 m'],
    [L('Area', 'Área'), '12 cm²', factor, actual],
  ],
  focus: { row: 2, col: focusCol },
})

const EX161: Example[] = [
  {
    title: L('Red and blue paint are mixed in a 3:5 ratio to make 40 liters. How much red paint is used?',
      'Se mezcla pintura roja y azul en razón 3:5 para hacer 40 litros. ¿Cuánta pintura roja se usa?'),
    start: '3k + 5k = 40',
    scene: BAR161('3k', '5k', '40'),
    steps: [
      {
        op: 'combine',
        do: L('Combine the ratio shares', 'Combina las partes de la razón'),
        focus: '3k + 5k',
        math: '8k = 40',
        why: L('3 shares plus 5 shares make 3 + 5 = 8 equal shares in the 40-liter total.',
          '3 partes más 5 partes forman 3 + 5 = 8 partes iguales en el total de 40 litros.'),
        scene: { kind: 'bar', bars: [{ parts: [{ label: '8k', size: 8, tone: 'accent' }] }], total: { size: 8, label: '40' } },
        alts: [
          no('Set 5k = 40', 'Iguala 5k = 40', '40 is the combined total of both colors, not just the blue part.',
            '40 es el total combinado de ambos colores, no solo la parte azul.'),
          no('Set 3k = 40', 'Iguala 3k = 40', 'Red is 3 of the 8 total shares, not the entire 40 liters.',
            'La roja son 3 de las 8 partes totales, no los 40 litros enteros.'),
        ],
      },
      {
        op: 'both',
        do: L('Divide both sides by 8', 'Divide ambos lados entre 8'),
        sym: '÷8',
        focus: '8k',
        math: 'k = 5',
        why: L('Dividing 40 by 8 gives 5 liters per share.', 'Dividir 40 entre 8 da 5 litros por parte.'),
        alts: [
          no('Subtract 8 from both sides', 'Resta 8 en ambos lados', '8 multiplies k, so undo multiplication by dividing, not subtracting.',
            '8 multiplica a k, así que deshaz la multiplicación dividiendo, no restando.'),
          no('Multiply both sides by 8', 'Multiplica ambos lados por 8', 'Multiplying by 8 gives 64k = 320 instead of isolating k.',
            'Multiplicar por 8 da 64k = 320 en lugar de aislar k.'),
        ],
      },
      {
        op: 'substitute',
        do: L('Multiply 3 by k = 5 for the red share', 'Multiplica 3 por k = 5 para la parte roja'),
        focus: 'k = 5',
        math: '3(5) = 15',
        why: L('Red paint uses 3 shares, so 3 × 5 = 15 liters.', 'La pintura roja usa 3 partes, así que 3 × 5 = 15 litros.'),
        scene: BAR161('15', '25', '40', 'good'),
        alts: [
          no('Stop at k = 5', 'Detente en k = 5', '5 liters is 1 share; red paint needs 3 shares, so 3 × 5 = 15.',
            '5 litros es 1 parte; la pintura roja necesita 3 partes, así que 3 × 5 = 15.'),
          no('Compute 5(5) = 25', 'Calcula 5(5) = 25', '25 liters is the blue share (5k); the question asks for red (3k).',
            '25 litros es la parte azul (5k); la pregunta pide la roja (3k).'),
        ],
      },
    ],
    check: {
      math: '15 + 25 = 40',
      why: L('15 liters red plus 25 liters blue equals 40 liters, and 15/25 = 3/5.',
        '15 litros de roja más 25 litros de azul suman 40 litros, y 15/25 = 3/5.'),
    },
    answer: L('15 liters of red paint', '15 litros de pintura roja'),
  },
  {
    title: L('A printer outputs 45 pages in 3 minutes. At that constant rate, how many pages does it print in 8 minutes?',
      'Una impresora saca 45 páginas en 3 minutos. A esa tasa constante, ¿cuántas páginas imprime en 8 minutos?'),
    start: '45/3 = p/8',
    scene: TBL161b(['0', '0'], ['8', '?'], 2, 1),
    steps: [
      {
        op: 'evaluate',
        do: L('Find the unit rate: divide 45 by 3', 'Halla la tasa unitaria: divide 45 entre 3'),
        focus: '45/3',
        math: '15 = p/8',
        why: L('45 ÷ 3 = 15 pages per minute, the constant of proportionality k.',
          '45 ÷ 3 = 15 páginas por minuto, la constante de proporcionalidad k.'),
        scene: TBL161b(['1', '15'], ['8', '?'], 0),
        alts: [
          no('Multiply 45 by 3', 'Multiplica 45 por 3', 'To get pages per 1 minute, divide pages by minutes: 45 ÷ 3 = 15.',
            'Para obtener páginas por 1 minuto, divide páginas entre minutos: 45 ÷ 3 = 15.'),
          no('Flip to 3/45 = p/8', 'Invierte a 3/45 = p/8', 'Both ratios must put pages on top and minutes on the bottom.',
            'Ambas razones deben poner las páginas arriba y los minutos abajo.'),
        ],
      },
      {
        op: 'both',
        do: L('Multiply both sides by 8', 'Multiplica ambos lados por 8'),
        sym: '×8',
        focus: 'p/8',
        math: 'p = 120',
        why: L('Multiplying by 8 undoes dividing p by 8: 15 × 8 = 120 pages.',
          'Multiplicar por 8 deshace dividir p entre 8: 15 × 8 = 120 páginas.'),
        scene: TBL161b(['1', '15'], ['8', '120'], 2),
        alts: [
          no('Divide 15 by 8', 'Divide 15 entre 8', 'More time means more pages; undo ÷ 8 by multiplying 15 × 8 = 120.',
            'Más tiempo significa más páginas; deshaz ÷ 8 multiplicando 15 × 8 = 120.'),
          no('Add 8 to 15', 'Suma 8 a 15', 'Proportional rates scale by multiplying, not adding: 15 × 8 = 120.',
            'Las tasas proporcionales escalan multiplicando, no sumando: 15 × 8 = 120.'),
        ],
      },
    ],
    check: {
      math: '120/8 = 15',
      why: L('120 pages in 8 minutes is 120 ÷ 8 = 15 pages per minute, matching 45 ÷ 3 = 15.',
        '120 páginas en 8 minutos son 120 ÷ 8 = 15 páginas por minuto, igual que 45 ÷ 3 = 15.'),
    },
    answer: L('120 pages', '120 páginas'),
  },
  {
    title: L('A blueprint uses scale 1 cm : 5 m. A patio has area 12 cm² on the blueprint. Find its actual area in m².',
      'Un plano usa escala 1 cm : 5 m. Un patio tiene área de 12 cm² en el plano. Halla su área real en m².'),
    start: 'A = 12 · 5²',
    scene: TBL161c('×5²', '?', 2),
    steps: [
      {
        op: 'evaluate',
        do: L('Square the linear scale factor 5', 'Eleva al cuadrado el factor de escala lineal 5'),
        focus: '5²',
        math: 'A = 12 · 25',
        why: L('Both length and width scale by 5, so area scales by 5² = 25.',
          'Tanto el largo como el ancho se multiplican por 5, así que el área se multiplica por 5² = 25.'),
        scene: TBL161c('×25', '?', 2),
        alts: [
          no('Multiply 12 by 5 instead of 5²', 'Multiplica 12 por 5 en vez de 5²', 'Multiplying by 5 scales length once; area has two dimensions and scales by 5² = 25.',
            'Multiplicar por 5 escala una longitud; el área tiene dos dimensiones y escala por 5² = 25.'),
          no('Double 5 to get 10', 'Duplica 5 para obtener 10', '5² means 5 × 5 = 25, not 5 × 2 = 10.',
            '5² significa 5 × 5 = 25, no 5 × 2 = 10.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Multiply the blueprint area by 25', 'Multiplica el área del plano por 25'),
        focus: '12 · 25',
        math: 'A = 300',
        why: L('12 × 25 = 300 m² for the actual patio.', '12 × 25 = 300 m² para el patio real.'),
        scene: TBL161c('×25', '300 m²', 3),
        alts: [
          no('Add 12 + 25 = 37', 'Suma 12 + 25 = 37', 'Scale factors multiply the blueprint area, never add to it.',
            'Los factores de escala multiplican el área del plano, nunca se suman.'),
          no('Divide 12 by 25', 'Divide 12 entre 25', 'Actual area is larger than the blueprint area, so multiply by 25.',
            'El área real es mayor que la del plano, así que multiplica por 25.'),
        ],
      },
    ],
    check: {
      math: '20 · 15 = 300',
      why: L('A 4 cm by 3 cm plan patio (12 cm²) becomes 20 m by 15 m, and 20 × 15 = 300 m².',
        'Un patio de 4 cm por 3 cm en el plano (12 cm²) pasa a 20 m por 15 m, y 20 × 15 = 300 m².'),
    },
    answer: L('300 m²', '300 m²'),
  },
]

const FIG161: Lesson['figure'] = {
  scene: BAR161('3k', '5k', '8k'),
  caption: L('A 3:5 part-to-part ratio splits the whole into 3 + 5 = 8 equal shares; once you find 1 share k, both parts follow immediately.',
    'Una razón parte-parte de 3:5 divide el todo en 3 + 5 = 8 partes iguales; al hallar 1 parte k, ambas cantidades salen al instante.'),
}

/* ---------- 16.2: Multi-Step Dimensional Analysis & Density ---------- */

const FLOW162 = (focus: number, step1 = '× 1000', res = '? m/s'): Scene => ({
  kind: 'flow',
  focus,
  nodes: [
    { label: L('Start rate', 'Tasa inicial'), value: '72 km/h', tone: 'accent' },
    { label: 'km → m', value: step1, tone: 'accent2' },
    { label: 'h → s', value: '÷ 3600', tone: 'accent2' },
    { label: L('Final rate', 'Tasa final'), value: res, tone: 'good' },
  ],
})

const TBL162c = (mText: string, vText: string, focusCol: number): Scene => ({
  kind: 'table',
  head: ['m', 'D', 'V'],
  rows: [[mText, '9 g/cm³', vText]],
  focus: { row: 0, col: focusCol },
})

const EX162: Example[] = [
  {
    title: L('Convert a speed of 72 km/h into meters per second (m/s).',
      'Convierte una rapidez de 72 km/h a metros por segundo (m/s).'),
    start: 'v = 72 · (1000/1) · (1/3600)',
    scene: FLOW162(0),
    steps: [
      {
        op: 'evaluate',
        do: L('Convert km to m: multiply 72 by 1000', 'Convierte km a m: multiplica 72 por 1000'),
        focus: '72 · (1000/1)',
        math: 'v = 72000 · (1/3600)',
        why: L('1 km = 1000 m; km cancels top-to-bottom, giving 72000 m/h.',
          '1 km = 1000 m; km se cancela arriba y abajo, dando 72000 m/h.'),
        scene: FLOW162(1, '72000 m/h'),
        alts: [
          no('Divide 72 by 1000', 'Divide 72 entre 1000', 'Meters are smaller than kilometers, so 72 km holds 72 × 1000 = 72000 m, not 0.072 m.',
            'Los metros son menores que los kilómetros, así que 72 km son 72 × 1000 = 72000 m, no 0.072 m.'),
          no('Multiply 72 by 60', 'Multiplica 72 por 60', '60 converts hours to minutes, not kilometers to meters; 1 km = 1000 m.',
            '60 convierte horas a minutos, no kilómetros a metros; 1 km = 1000 m.'),
        ],
      },
      {
        op: 'rewrite',
        do: L('Combine into one fraction over 3600 s', 'Combina en una fracción sobre 3600 s'),
        focus: '72000 · (1/3600)',
        math: 'v = 72000/3600',
        why: L('1 h = 60 × 60 = 3600 s; hours cancel bottom-to-top, leaving m/s.',
          '1 h = 60 × 60 = 3600 s; las horas se cancelan abajo y arriba, dejando m/s.'),
        scene: FLOW162(2, '72000 m/h'),
        alts: [
          no('Multiply 72000 by 3600', 'Multiplica 72000 por 3600', 'In 1 second you travel far less than in 1 hour, so divide by 3600.',
            'En 1 segundo recorres mucho menos que en 1 hora, así que divide entre 3600.'),
          no('Divide by 60 instead of 3600', 'Divide entre 60 en vez de 3600', 'Dividing by 60 gives m/min; divide by 60 × 60 = 3600 for m/s.',
            'Dividir entre 60 da m/min; divide entre 60 × 60 = 3600 para m/s.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Divide 72000 by 3600', 'Divide 72000 entre 3600'),
        focus: '72000/3600',
        math: 'v = 20',
        why: L('72000 ÷ 3600 = 20, so the speed is 20 m/s.', '72000 ÷ 3600 = 20, así que la rapidez es 20 m/s.'),
        scene: FLOW162(3, '72000 m/h', '20 m/s'),
        alts: [
          no('Write v = 2', 'Escribe v = 2', 'Canceling two zeros leaves 720 ÷ 36 = 20, not 2.',
            'Al cancelar dos ceros queda 720 ÷ 36 = 20, no 2.'),
          no('Write v = 200', 'Escribe v = 200', '200 × 3600 = 720000, ten times too large; 720 ÷ 36 = 20.',
            '200 × 3600 = 720000, diez veces mayor; 720 ÷ 36 = 20.'),
        ],
      },
    ],
    check: {
      math: '20 · 3600 = 72000',
      why: L('At 20 m/s for 3600 s (1 h), you cover 72000 m = 72 km.',
        'A 20 m/s durante 3600 s (1 h), recorres 72000 m = 72 km.'),
    },
    answer: L('20 m/s', '20 m/s'),
  },
  {
    title: L('A rug covers 6 yd². What is its area in ft², given 1 yd = 3 ft?',
      'Una alfombra cubre 6 yd². ¿Cuál es su área en ft², dado que 1 yd = 3 ft?'),
    start: 'A = 6 · 3²',
    scene: { kind: 'area', rows: ['3 ft'], cols: ['3 ft'], cells: [['9 ft²']] },
    steps: [
      {
        op: 'evaluate',
        do: L('Square the linear conversion factor 3', 'Eleva al cuadrado el factor de conversión lineal 3'),
        focus: '3²',
        math: 'A = 6 · 9',
        why: L('Since 1 yd = 3 ft, squaring both sides gives 1 yd² = 3² ft² = 9 ft².',
          'Como 1 yd = 3 ft, elevar ambos lados al cuadrado da 1 yd² = 3² ft² = 9 ft².'),
        scene: { kind: 'bar', bars: [{ label: '6 yd²', parts: Array.from({ length: 6 }, () => ({ label: '9', size: 1, tone: 'accent' as const })) }], total: { size: 6, label: '6 × 9 ft²' } },
        alts: [
          no('Use 3 without squaring', 'Usa 3 sin elevar al cuadrado', '1 yd² is a 3 ft by 3 ft square holding 9 ft², not 3 ft².',
            '1 yd² es un cuadrado de 3 ft por 3 ft que contiene 9 ft², no 3 ft².'),
          no('Divide 6 by 9', 'Divide 6 entre 9', 'Square feet are smaller than square yards, so multiply by 9.',
            'Los pies cuadrados son menores que las yardas cuadradas, así que multiplica por 9.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Multiply 6 by 9', 'Multiplica 6 por 9'),
        focus: '6 · 9',
        math: 'A = 54',
        why: L('6 × 9 = 54 ft².', '6 × 9 = 54 ft².'),
        scene: { kind: 'bar', bars: [{ label: '6 yd²', parts: [{ label: '54 ft²', size: 6, tone: 'good' }] }], total: { size: 6, label: '54 ft²' } },
        alts: [
          no('Add 6 + 9 = 15', 'Suma 6 + 9 = 15', 'Each of the 6 square yards holds 9 ft², so multiply: 6 × 9 = 54.',
            'Cada una de las 6 yardas cuadradas tiene 9 ft², así que multiplica: 6 × 9 = 54.'),
          no('Cube 3 to get 6 · 27 = 162', 'Eleva 3 al cubo para 6 · 27 = 162', 'Area is 2D (yd²), so square 3; cubing 3 is only for 3D volume (yd³).',
            'El área es 2D (yd²), así que eleva 3 al cuadrado; elevar 3 al cubo es solo para volumen 3D (yd³).'),
        ],
      },
    ],
    check: {
      math: '54/9 = 6',
      why: L('54 ft² divided by 9 ft² per yd² returns 6 yd².', '54 ft² divididos entre 9 ft² por yd² devuelven 6 yd².'),
    },
    answer: L('54 ft²', '54 ft²'),
  },
  {
    title: L('A copper bar has mass 2.7 kg and density 9 g/cm³. Find its volume V in cm³.',
      'Una barra de cobre tiene masa de 2.7 kg y densidad de 9 g/cm³. Halla su volumen V en cm³.'),
    start: '9 = (2.7 · 1000)/V',
    scene: TBL162c('2.7 kg', '?', 0),
    steps: [
      {
        op: 'evaluate',
        do: L('Convert 2.7 kg to grams so units match g/cm³', 'Convierte 2.7 kg a gramos para que coincidan con g/cm³'),
        focus: '2.7 · 1000',
        math: '9 = 2700/V',
        why: L('1 kg = 1000 g, so 2.7 × 1000 = 2700 g.', '1 kg = 1000 g, así que 2.7 × 1000 = 2700 g.'),
        scene: TBL162c('2700 g', '?', 2),
        alts: [
          no('Divide 2.7 by 9 without converting', 'Divide 2.7 entre 9 sin convertir', 'Density is in g/cm³, not kg/cm³ — convert kg to g first.',
            'La densidad está en g/cm³, no en kg/cm³: convierte kg a g primero.'),
          no('Divide 2.7 by 1000', 'Divide 2.7 entre 1000', '1 kg equals 1000 g, so multiply by 1000 to convert kg to g.',
            '1 kg equivale a 1000 g, así que multiplica por 1000 para pasar kg a g.'),
        ],
      },
      {
        op: 'both',
        do: L('Multiply both sides by V', 'Multiplica ambos lados por V'),
        sym: '×V',
        focus: '/V',
        math: '9V = 2700',
        why: L('Multiplying both sides by V clears V from the denominator.', 'Multiplicar ambos lados por V quita V del denominador.'),
        alts: [
          no('Multiply 2700 by 9', 'Multiplica 2700 por 9', 'V = m/D, not m · D; multiplying gives 24300 instead of dividing.',
            'V = m/D, no m · D; multiplicar da 24300 en lugar de dividir.'),
          no('Divide 9 by 2700', 'Divide 9 entre 2700', 'That computes D/m = 1/V instead of V = m/D.',
            'Eso calcula D/m = 1/V en lugar de V = m/D.'),
        ],
      },
      {
        op: 'both',
        do: L('Divide both sides by 9', 'Divide ambos lados entre 9'),
        sym: '÷9',
        focus: '9V',
        math: 'V = 300',
        why: L('2700 ÷ 9 = 300 cm³.', '2700 ÷ 9 = 300 cm³.'),
        scene: TBL162c('2700 g', '300 cm³', 2),
        alts: [
          no('Subtract 9 from 2700', 'Resta 9 a 2700', '9 multiplies V, so divide 2700 by 9 rather than subtracting.',
            '9 multiplica a V, así que divide 2700 entre 9 en lugar de restar.'),
          no('Write V = 30', 'Escribe V = 30', '27 ÷ 9 = 3, and keeping the two zeros gives 300, not 30.',
            '27 ÷ 9 = 3, y conservar los dos ceros da 300, no 30.'),
        ],
      },
    ],
    check: {
      math: '2700/300 = 9',
      why: L('2700 g ÷ 300 cm³ = 9 g/cm³, matching the given density.', '2700 g ÷ 300 cm³ = 9 g/cm³, que coincide con la densidad dada.'),
    },
    answer: L('300 cm³', '300 cm³'),
  },
]

const convGame: Example = {
  title: L('A metal block (density 8 g/cm³) sits in a 200 g box for a total mass of 1.8 kg. Find the block’s volume V in cm³.',
    'Un bloque de metal (densidad 8 g/cm³) está en una caja de 200 g y juntos pesan 1.8 kg. Halla el volumen V en cm³.'),
  start: '8 · V + 200 = 1.8 · 1000',
  scene: { kind: 'table', head: [L('Block', 'Bloque'), L('Box', 'Caja'), L('Total', 'Total')], rows: [['8V g', '200 g', '1.8 kg']], focus: { row: 0, col: 2 } },
  steps: [
    {
      op: 'evaluate',
      do: L('Convert 1.8 kg to grams first', 'Convierte primero 1.8 kg a gramos'),
      focus: '1.8 · 1000',
      parts: ['8 · V', '+ 200', '1.8 · 1000'],
      math: '8 · V + 200 = 1800',
      why: L('1.8 × 1000 = 1800 g puts every term into matching grams before solving.',
        '1.8 × 1000 = 1800 g deja todos los términos en gramos antes de resolver.'),
      scene: { kind: 'table', head: [L('Block', 'Bloque'), L('Box', 'Caja'), L('Total', 'Total')], rows: [['8V g', '200 g', '1800 g']], focus: { row: 0, col: 1 } },
      alts: [
        no('Divide by 8 first', 'Divide entre 8 primero', 'Convert 1.8 kg to grams first so every term shares the same unit.',
          'Convierte primero 1.8 kg a gramos para que todo tenga la misma unidad.'),
        no('Subtract 200 from 1.8', 'Resta 200 a 1.8', '200 is in grams while 1.8 is in kilograms — match units by evaluating 1.8 · 1000 first.',
          '200 está en gramos y 1.8 en kilogramos: iguala unidades calculando 1.8 · 1000 primero.'),
      ],
    },
    {
      op: 'both',
      do: L('Subtract 200 from both sides', 'Resta 200 en ambos lados'),
      sym: '−200',
      focus: '+ 200',
      parts: ['8', '+ 200', '1800'],
      math: '8 · V = 1600',
      why: L('Removing the 200 g box leaves 1800 − 200 = 1600 g for the metal block.',
        'Quitar la caja de 200 g deja 1800 − 200 = 1600 g para el bloque de metal.'),
      scene: { kind: 'table', head: [L('Block', 'Bloque'), L('Box', 'Caja'), L('Total', 'Total')], rows: [['8V = 1600 g', '0 g', '1600 g']], focus: { row: 0, col: 0 } },
      alts: [
        no('Divide by 8 first', 'Divide entre 8 primero', 'Subtract the 200 g box first so you isolate the block mass 8 · V cleanly.',
          'Resta primero los 200 g de la caja para aislar la masa 8 · V limpiamente.'),
        no('Add 200 to 1800', 'Suma 200 a 1800', 'The box adds + 200 g to the block, so subtract 200 to undo it.',
          'La caja suma + 200 g al bloque, así que resta 200 para deshacerlo.'),
      ],
    },
    {
      op: 'both',
      do: L('Divide both sides by 8', 'Divide ambos lados entre 8'),
      sym: '÷8',
      focus: '8',
      parts: ['8', 'V', '1600'],
      math: 'V = 200',
      why: L('1600 g ÷ 8 g/cm³ = 200 cm³.', '1600 g ÷ 8 g/cm³ = 200 cm³.'),
      scene: { kind: 'table', head: [L('Density', 'Densidad'), L('Mass', 'Masa'), L('Volume', 'Volumen')], rows: [['8 g/cm³', '1600 g', '200 cm³']], focus: { row: 0, col: 2 } },
      alts: [
        no('Multiply by V', 'Multiplica por V', 'V is the unknown to isolate; divide both sides by its factor 8.',
          'V es la incógnita por aislar; divide ambos lados entre su factor 8.'),
        no('Subtract 8 from 1600', 'Resta 8 a 1600', '8 multiplies V, so divide 1600 ÷ 8 = 200 rather than subtracting.',
          '8 multiplica a V, así que divide 1600 ÷ 8 = 200 en vez de restar.'),
      ],
    },
  ],
  check: {
    math: '8(200) + 200 = 1800',
    why: L('A 200 cm³ block at 8 g/cm³ weighs 1600 g; plus the 200 g box equals 1800 g = 1.8 kg.',
      'Un bloque de 200 cm³ a 8 g/cm³ pesa 1600 g; más la caja de 200 g suma 1800 g = 1.8 kg.'),
  },
  answer: L('V = 200 cm³', 'V = 200 cm³'),
}

const FIG162: Lesson['figure'] = {
  scene: {
    kind: 'flow',
    focus: 3,
    nodes: [
      { label: L('Start', 'Inicio'), value: '30 mi/h', tone: 'accent' },
      { label: '× 5280 ft / 1 mi', value: '158400 ft/h', tone: 'accent2' },
      { label: '× 1 h / 3600 s', value: '158400 / 3600', tone: 'accent2' },
      { label: L('Target', 'Meta'), value: '44 ft/s', tone: 'good' },
    ],
  },
  caption: L('Chain conversion fractions equal to 1 so mi cancels top-to-bottom and h cancels bottom-to-top, leaving 44 ft/s.',
    'Encadena fracciones de conversión iguales a 1 para que mi se cancele arriba-abajo y h abajo-arriba, dejando 44 ft/s.'),
}

/* ---------- 16.3: Percent Increase, Decrease, Markups & Reverse Percents ---------- */

const EX163: Example[] = [
  {
    title: L('After a 25% discount, a backpack costs $60. What was its original price p?',
      'Después de un descuento del 25%, una mochila cuesta $60. ¿Cuál era su precio original p?'),
    start: '(1 − 0.25)p = 60',
    scene: { kind: 'bar', bars: [{ parts: [{ label: '0.75p = $60', size: 3, tone: 'accent' }, { label: '−25%', size: 1, tone: 'muted' }] }], total: { size: 4, label: 'p' } },
    steps: [
      {
        op: 'evaluate',
        do: L('Compute the discount multiplier 1 − 0.25', 'Calcula el multiplicador del descuento 1 − 0.25'),
        focus: '(1 − 0.25)',
        math: '0.75p = 60',
        why: L('Removing 25% leaves 75% of the original price, so the multiplier is 0.75.',
          'Quitar el 25% deja el 75% del precio original, así que el multiplicador es 0.75.'),
        alts: [
          no('Use multiplier 1.25', 'Usa el multiplicador 1.25', 'A 25% discount reduces the price below 100%, giving 0.75, not 1.25.',
            'Un descuento del 25% baja el precio por debajo del 100%, dando 0.75, no 1.25.'),
          no('Use multiplier 0.25', 'Usa el multiplicador 0.25', '0.25p is the discount amount; $60 is the remaining 75% (0.75p).',
            '0.25p es el monto descontado; $60 es el 75% restante (0.75p).'),
        ],
      },
      {
        op: 'both',
        do: L('Divide both sides by 0.75', 'Divide ambos lados entre 0.75'),
        sym: '÷0.75',
        focus: '0.75p',
        math: 'p = 80',
        why: L('60 ÷ 0.75 = 80, so the original price was $80.', '60 ÷ 0.75 = 80, así que el precio original era $80.'),
        scene: { kind: 'bar', bars: [{ parts: [{ label: '$60', size: 3, tone: 'good' }, { label: '$20', size: 1, tone: 'accent2' }] }], total: { size: 4, label: '$80' } },
        alts: [
          no('Multiply 60 by 1.25 to get 75', 'Multiplica 60 por 1.25 para obtener 75', '25% of $75 is $18.75, leaving $56.25 instead of $60; divide by 0.75 instead.',
            'El 25% de $75 es $18.75, dejando $56.25 en vez de $60; divide entre 0.75.'),
          no('Multiply 60 by 0.75 to get 45', 'Multiplica 60 por 0.75 para obtener 45', 'The original price must be larger than the $60 sale price, so divide by 0.75.',
            'El precio original debe ser mayor que el de oferta ($60), así que divide entre 0.75.'),
        ],
      },
    ],
    check: {
      math: '0.75(80) = 60',
      why: L('25% of $80 is $20, and 80 − 20 = 60.', 'El 25% de $80 es $20, y 80 − 20 = 60.'),
    },
    answer: L('$80', '$80'),
  },
  {
    title: L('A lamp’s price rises from $40 to $54. What is the percent increase?',
      'El precio de una lámpara sube de $40 a $54. ¿Cuál es el porcentaje de aumento?'),
    start: 'r = (54 − 40)/40',
    scene: { kind: 'bar', bars: [{ label: L('Old', 'Antes'), parts: [{ label: '$40', size: 40, tone: 'accent' }] }, { label: L('New', 'Después'), parts: [{ label: '$40', size: 40, tone: 'accent' }, { label: '+$14', size: 14, tone: 'accent2' }] }] },
    steps: [
      {
        op: 'evaluate',
        do: L('Subtract the original price from the new price', 'Resta el precio original al precio nuevo'),
        focus: '54 − 40',
        math: 'r = 14/40',
        why: L('The price increased by 54 − 40 = $14.', 'El precio aumentó 54 − 40 = $14.'),
        alts: [
          no('Divide by the new price 54', 'Divide entre el precio nuevo 54', 'Percent change always divides by the original value ($40), never the new value.',
            'El cambio porcentual siempre divide entre el valor original ($40), nunca entre el nuevo.'),
          no('Add 54 + 40 = 94', 'Suma 54 + 40 = 94', 'Change is the difference between new and old, not their sum.',
            'El cambio es la diferencia entre el valor nuevo y el inicial, no su suma.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Divide 14 by 40', 'Divide 14 entre 40'),
        focus: '14/40',
        math: 'r = 0.35',
        why: L('14 ÷ 40 = 7/20 = 0.35 in decimal form.', '14 ÷ 40 = 7/20 = 0.35 en forma decimal.'),
        scene: { kind: 'table', head: [L('Old', 'Antes'), L('Change', 'Cambio'), L('Decimal', 'Decimal'), '%'], rows: [['$40', '+$14', '0.35', '?']], focus: { row: 0, col: 2 } },
        alts: [
          no('Treat $14 as 14%', 'Trata $14 como 14%', '$14 is the dollar rise; divide by $40 to find its share of the original price.',
            '$14 es la subida en dólares; divide entre $40 para hallar su fracción del precio inicial.'),
          no('Divide 40 by 14', 'Divide 40 entre 14', 'Put the change (14) on top and the original price (40) on the bottom.',
            'Pon el cambio (14) arriba y el precio original (40) abajo.'),
        ],
      },
      {
        op: 'rewrite',
        do: L('Convert 0.35 to a percent (× 100)', 'Convierte 0.35 a porcentaje (× 100)'),
        focus: '0.35',
        math: 'r = 35%',
        why: L('0.35 × 100% = 35%, so the lamp increased by 35%.', '0.35 × 100% = 35%, así que la lámpara subió un 35%.'),
        scene: { kind: 'table', head: [L('Old', 'Antes'), L('Change', 'Cambio'), L('Decimal', 'Decimal'), '%'], rows: [['$40', '+$14', '0.35', '35%']], focus: { row: 0, col: 3 } },
        alts: [
          no('Write 3.5%', 'Escribe 3.5%', 'Move the decimal point two places right: 0.35 = 35%, not 3.5%.',
            'Mueve el punto decimal dos lugares a la derecha: 0.35 = 35%, no 3.5%.'),
          no('Write 135%', 'Escribe 135%', '135% is the new price as a percent of old; the increase itself is 35%.',
            '135% es el precio nuevo respecto al anterior; el aumento en sí es 35%.'),
        ],
      },
    ],
    check: {
      math: '40 · 1.35 = 54',
      why: L('A 35% increase on $40 gives 40 × 1.35 = $54.', 'Un aumento del 35% sobre $40 da 40 × 1.35 = $54.'),
    },
    answer: L('35%', '35%'),
  },
  {
    title: L('An order totals $113 after 8% tax on item price p plus a $5 untaxed shipping fee. Find p.',
      'Un pedido suma $113 tras 8% de impuesto sobre el precio p más $5 de envío sin impuesto. Halla p.'),
    start: '1.08p + 5 = 113',
    scene: { kind: 'bar', bars: [{ parts: [{ label: '1.08p', size: 108, tone: 'accent' }, { label: '$5', size: 5, tone: 'accent2' }] }], total: { size: 113, label: '$113' } },
    steps: [
      {
        op: 'both',
        do: L('Subtract the untaxed $5 fee from both sides', 'Resta el envío sin impuesto de $5 en ambos lados'),
        sym: '−5',
        focus: '+ 5',
        math: '1.08p = 108',
        why: L('Tax applies only to p, not to $5, so subtract 5 first: 113 − 5 = 108.',
          'El impuesto solo aplica a p, no a los $5, así que resta 5 primero: 113 − 5 = 108.'),
        scene: { kind: 'bar', bars: [{ parts: [{ label: '1.08p', size: 108, tone: 'accent' }] }], total: { size: 108, label: '$108' } },
        alts: [
          no('Divide 113 by 1.08 first', 'Divide 113 entre 1.08 primero', 'That wrongly removes 8% tax from the untaxed $5 shipping fee too.',
            'Eso quita equivocadamente 8% de impuesto también al envío de $5 sin impuesto.'),
          no('Add 5 to 113', 'Suma 5 a 113', 'The $5 fee was added to 1.08p, so undo it by subtracting 5.',
            'Los $5 de envío se sumaron a 1.08p, así que deshazlo restando 5.'),
        ],
      },
      {
        op: 'both',
        do: L('Divide both sides by 1.08', 'Divide ambos lados entre 1.08'),
        sym: '÷1.08',
        focus: '1.08p',
        math: 'p = 100',
        why: L('108 ÷ 1.08 = 100, so the pre-tax item price is $100.', '108 ÷ 1.08 = 100, así que el precio antes de impuestos es $100.'),
        scene: { kind: 'bar', bars: [{ parts: [{ label: '$100', size: 100, tone: 'good' }, { label: '$8', size: 8, tone: 'accent2' }] }], total: { size: 108, label: '$108' } },
        alts: [
          no('Multiply 108 by 0.92', 'Multiplica 108 por 0.92', '108 × 0.92 = 99.36 because 8% of 108 is more than 8% of 100; divide by 1.08.',
            '108 × 0.92 = 99.36 porque 8% de 108 es mayor que 8% de 100; divide entre 1.08.'),
          no('Subtract 8 from 108', 'Resta 8 a 108', 'That works by luck only when p = 100; in general, always divide by 1.08.',
            'Eso solo coincide por azar cuando p = 100; en general, divide siempre entre 1.08.'),
        ],
      },
    ],
    check: {
      math: '1.08(100) + 5 = 113',
      why: L('8% tax on $100 is $8 (subtotal $108), plus $5 shipping gives $113.',
        '8% de impuesto sobre $100 es $8 (subtotal $108), más $5 de envío suma $113.'),
    },
    answer: L('$100', '$100'),
  },
]

const pctGame: Example = {
  title: L('A jacket gets 20% off its original price p, plus a $6 gift-wrap fee, totaling $54. Find the original price p.',
    'Una chaqueta tiene 20% de descuento sobre su precio original p, más $6 de envoltura, sumando $54. Halla el precio original p.'),
  start: '(1 − 0.20) · p + 6 = 54',
  scene: { kind: 'bar', bars: [{ parts: [{ label: '(1 − 0.20)p', size: 48, tone: 'accent' }, { label: '$6', size: 6, tone: 'accent2' }] }], total: { size: 54, label: '$54' } },
  steps: [
    {
      op: 'evaluate',
      do: L('Evaluate the discount multiplier 1 − 0.20', 'Calcula el multiplicador del descuento 1 − 0.20'),
      focus: '(1 − 0.20)',
      parts: ['(1 − 0.20)', '+ 6', '54'],
      math: '0.80 · p + 6 = 54',
      why: L('A 20% discount leaves 80% of the original price, so 1 − 0.20 = 0.80.',
        'Un descuento del 20% deja el 80% del precio original, así que 1 − 0.20 = 0.80.'),
      scene: { kind: 'bar', bars: [{ parts: [{ label: '0.80p', size: 48, tone: 'accent' }, { label: '$6', size: 6, tone: 'accent2' }] }], total: { size: 54, label: '$54' } },
      alts: [
        no('Subtract 6 first', 'Resta 6 primero', 'Simplify the multiplier (1 − 0.20) = 0.80 inside parentheses first so the coefficient is clear.',
          'Simplifica primero el multiplicador (1 − 0.20) = 0.80 dentro del paréntesis para ver el coeficiente.'),
        no('Multiply 54 by 1.20', 'Multiplica 54 por 1.20', 'Never add 20% back to the total — and the $6 fee was not discounted either.',
          'Nunca sumes 20% de vuelta al total: además, el cargo de $6 no tuvo descuento.'),
      ],
    },
    {
      op: 'both',
      do: L('Subtract the $6 fee from both sides', 'Resta el cargo de $6 en ambos lados'),
      sym: '−6',
      focus: '+ 6',
      parts: ['0.80', '+ 6', '54'],
      math: '0.80 · p = 48',
      why: L('Removing the $6 fee leaves 54 − 6 = $48 for the discounted jacket.',
        'Quitar el cargo de $6 deja 54 − 6 = $48 para la chaqueta con descuento.'),
      scene: { kind: 'bar', bars: [{ parts: [{ label: '0.80p', size: 48, tone: 'accent' }] }], total: { size: 48, label: '$48' } },
      alts: [
        no('Divide by 0.80 first', 'Divide entre 0.80 primero', 'Dividing first would also divide the $6 fee by 0.80; subtract 6 first.',
          'Dividir primero también dividiría los $6 entre 0.80; resta 6 primero.'),
        no('Add 6 to 54', 'Suma 6 a 54', 'The $6 fee was added to 0.80 · p, so subtract 6 to isolate 0.80 · p.',
          'Los $6 se sumaron a 0.80 · p, así que resta 6 para aislar 0.80 · p.'),
      ],
    },
    {
      op: 'both',
      do: L('Divide both sides by 0.80', 'Divide ambos lados entre 0.80'),
      sym: '÷0.80',
      focus: '0.80',
      parts: ['0.80', 'p', '48'],
      math: 'p = 60',
      why: L('48 ÷ 0.80 = 60, recovering the full $60 original price.',
        '48 ÷ 0.80 = 60, recuperando el precio original completo de $60.'),
      scene: { kind: 'bar', bars: [{ parts: [{ label: '$48', size: 48, tone: 'good' }, { label: '$12', size: 12, tone: 'accent2' }] }], total: { size: 60, label: '$60' } },
      alts: [
        no('Stop at p = 48', 'Detente en p = 48', '$48 is only 80% of the original price; divide by 0.80 to recover 100%.',
          '$48 es solo el 80% del precio original; divide entre 0.80 para recuperar el 100%.'),
        no('Multiply 48 by 1.20', 'Multiplica 48 por 1.20', '48 × 1.20 = 57.60 fails the check; undo × 0.80 by dividing 48 ÷ 0.80 = 60.',
          '48 × 1.20 = 57.60 falla la comprobación; deshaz × 0.80 dividiendo 48 ÷ 0.80 = 60.'),
      ],
    },
  ],
  check: {
    math: '0.80(60) + 6 = 54',
    why: L('20% off $60 leaves 0.80 × 60 = $48, plus $6 gift wrap equals $54.',
      '20% de descuento sobre $60 deja 0.80 × 60 = $48, más $6 de envoltura suma $54.'),
  },
  answer: L('$60', '$60'),
}

const FIG163: Lesson['figure'] = {
  scene: { kind: 'bar', bars: [{ parts: [{ label: '$60 (75%)', size: 3, tone: 'accent' }, { label: '$20 (25%)', size: 1, tone: 'accent2' }] }], total: { size: 4, label: '$80 (100%)' } },
  caption: L('After 25% off, $60 represents 75% of the original price. Divide 60 ÷ 0.75 = $80 instead of adding 25% of $60.',
    'Tras 25% de descuento, $60 representa el 75% del precio original. Divide 60 ÷ 0.75 = $80 en vez de sumar 25% de $60.'),
}

/* ---------- 16.4: Successive Percent Changes & Compound Interest ---------- */

const FLOW164 = (focus: number, net = '?'): Scene => ({
  kind: 'flow',
  focus,
  nodes: [
    { label: L('Start', 'Inicio'), value: '100%', tone: 'accent' },
    { label: L('Mon +25%', 'Lun +25%'), value: '× 1.25', tone: 'accent2' },
    { label: L('Tue −20%', 'Mar −20%'), value: '× 0.80', tone: 'accent2' },
    { label: L('Net', 'Neto'), value: net, tone: 'good' },
  ],
})

const TBL164b = (y1: string, y2: string, focusRow: number): Scene => ({
  kind: 'table',
  head: [L('Year', 'Año'), L('Balance', 'Saldo')],
  rows: [['0', '$500'], ['1', y1], ['2', y2]],
  focus: { row: focusRow },
})

const TBL164c = (q1: string, q2: string, focusRow: number): Scene => ({
  kind: 'table',
  head: [L('Quarter', 'Trimestre'), L('Factor', 'Factor'), L('Balance', 'Saldo')],
  rows: [['0', '1', '$1000'], ['1', '1.02', q1], ['2', '1.02²', q2]],
  focus: { row: focusRow },
})

const EX164: Example[] = [
  {
    title: L('A stock rises 25% on Monday and falls 20% on Tuesday. What is the net percent change?',
      'Una acción sube 25% el lunes y baja 20% el martes. ¿Cuál es el cambio porcentual neto?'),
    start: 'm = (1 + 0.25)(1 − 0.20)',
    scene: FLOW164(0),
    steps: [
      {
        op: 'evaluate',
        do: L('Convert each percent change into a decimal multiplier', 'Convierte cada cambio porcentual en multiplicador decimal'),
        focus: '(1 + 0.25)(1 − 0.20)',
        math: 'm = 1.25 · 0.80',
        why: L('+25% multiplies by 1.25, and −20% multiplies by 0.80.', '+25% multiplica por 1.25, y −20% multiplica por 0.80.'),
        scene: FLOW164(1),
        alts: [
          no('Add +25% − 20% = +5%', 'Suma +25% − 20% = +5%', 'Successive percentages act on different bases; multiply factors instead of adding.',
            'Los porcentajes sucesivos actúan sobre bases distintas; multiplica factores en vez de sumar.'),
          no('Multiply 0.25 · 0.20', 'Multiplica 0.25 · 0.20', 'Each multiplier starts from 1 (100%): use 1.25 and 0.80, not 0.25 and 0.20.',
            'Cada multiplicador parte de 1 (100%): usa 1.25 y 0.80, no 0.25 y 0.20.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Multiply the two multipliers', 'Multiplica los dos multiplicadores'),
        focus: '1.25 · 0.80',
        math: 'm = 1.00',
        why: L('1.25 × 0.80 = 1.00, so the stock returns to 100% of its starting value.',
          '1.25 × 0.80 = 1.00, así que la acción vuelve al 100% de su valor inicial.'),
        scene: FLOW164(2),
        alts: [
          no('Add 1.25 + 0.80 = 2.05', 'Suma 1.25 + 0.80 = 2.05', 'Consecutive changes chain by multiplying, not adding multipliers.',
            'Los cambios consecutivos se encadenan multiplicando, no sumando multiplicadores.'),
          no('Divide 1.25 by 0.80', 'Divide 1.25 entre 0.80', 'Multiply both forward multipliers together: 1.25 × 0.80 = 1.00.',
            'Multiplica ambos multiplicadores hacia adelante: 1.25 × 0.80 = 1.00.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Subtract 1 to read the net percent change', 'Resta 1 para leer el cambio porcentual neto'),
        focus: '1.00',
        math: '1.00 − 1 = 0%',
        why: L('A combined multiplier of 1.00 means a 0% net change.', 'Un multiplicador combinado de 1.00 significa un cambio neto de 0%.'),
        scene: FLOW164(3, '100% (0%)'),
        alts: [
          no('Read m = 1.00 as +100%', 'Lee m = 1.00 como +100%', 'A multiplier of 1.00 keeps 100% of the value, so the change is 0%, not +100%.',
            'Un multiplicador de 1.00 conserva el 100% del valor, así que el cambio es 0%, no +100%.'),
          no('Read m = 1.00 as +1%', 'Lee m = 1.00 como +1%', 'Subtract 1 first: 1.00 − 1 = 0, which is 0%.',
            'Resta 1 primero: 1.00 − 1 = 0, que es 0%.'),
        ],
      },
    ],
    check: {
      math: '100 · 1.25 · 0.80 = 100',
      why: L('$100 rises 25% to $125, then falls 20% ($25) back to $100.',
        '$100 sube 25% a $125, luego baja 20% ($25) de vuelta a $100.'),
    },
    answer: L('0% net change (returns to original value)', '0% de cambio neto (vuelve al valor original)'),
  },
  {
    title: L('An account starts with $500 and earns 10% compounded annually. Find the balance after 2 years.',
      'Una cuenta empieza con $500 y gana 10% compuesto anual. Halla el saldo después de 2 años.'),
    start: 'A = 500(1 + 0.10)²',
    scene: TBL164b('?', '?', 0),
    steps: [
      {
        op: 'evaluate',
        do: L('Add inside parentheses to get the annual multiplier', 'Suma en el paréntesis para obtener el multiplicador anual'),
        focus: '(1 + 0.10)',
        math: 'A = 500(1.10)²',
        why: L('Each year multiplies the current balance by 1.10.', 'Cada año multiplica el saldo actual por 1.10.'),
        scene: TBL164b('$550', '?', 1),
        alts: [
          no('Use 0.10² instead of 1.10²', 'Usa 0.10² en vez de 1.10²', '0.10 only measures interest; keep 1 + 0.10 = 1.10 to include the principal.',
            '0.10 solo mide el interés; usa 1 + 0.10 = 1.10 para conservar el capital.'),
          no('Multiply 0.10 by 2 to get 1.20', 'Multiplica 0.10 por 2 para 1.20', '1.20 is simple interest; compounding squares the multiplier (1.10)² = 1.21.',
            '1.20 es interés simple; el compuesto eleva al cuadrado el multiplicador (1.10)² = 1.21.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Square 1.10', 'Eleva 1.10 al cuadrado'),
        focus: '(1.10)²',
        math: 'A = 500(1.21)',
        why: L('1.10 × 1.10 = 1.21 — the extra 0.01 comes from earning 10% on year 1’s interest.',
          '1.10 × 1.10 = 1.21: el 0.01 extra viene de ganar 10% sobre el interés del año 1.'),
        alts: [
          no('Multiply 500 × 1.10 before squaring', 'Multiplica 500 × 1.10 antes de elevar', 'Exponents come before multiplication: square 1.10 only, never 500.',
            'Los exponentes van antes que la multiplicación: eleva solo 1.10, nunca 500.'),
          no('Write 1.10² = 1.20', 'Escribe 1.10² = 1.20', '1.10 × 1.10 = 1.21, not 1.20.', '1.10 × 1.10 = 1.21, no 1.20.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Multiply 500 by 1.21', 'Multiplica 500 por 1.21'),
        focus: '500(1.21)',
        math: 'A = 605',
        why: L('500 × 1.21 = $605 ($5 more than simple interest’s $600).', '500 × 1.21 = $605 ($5 más que los $600 del interés simple).'),
        scene: TBL164b('$550', '$605', 2),
        alts: [
          no('Add 500 + 100 = 600', 'Suma 500 + 100 = 600', 'Adding $50 twice ignores year 2 interest on year 1’s $50 gain (+$5 more).',
            'Sumar $50 dos veces ignora el interés del año 2 sobre los $50 del año 1 (+$5 más).'),
          no('Write $60.50', 'Escribe $60.50', '500 × 1.21 is slightly above 500, so $605, not $60.50.',
            '500 × 1.21 es algo mayor que 500, así que $605, no $60.50.'),
        ],
      },
    ],
    check: {
      math: '550 · 1.10 = 605',
      why: L('Year 1: 500 × 1.10 = $550. Year 2: 550 × 1.10 = $605.', 'Año 1: 500 × 1.10 = $550. Año 2: 550 × 1.10 = $605.'),
    },
    answer: L('$605', '$605'),
  },
  {
    title: L('$1000 earns 8% annual interest compounded quarterly (n = 4). Simplify for t years and find the balance at t = 0.5.',
      '$1000 gana 8% anual compuesto trimestralmente (n = 4). Simplifica para t años y halla el saldo en t = 0.5.'),
    start: 'A = 1000(1 + 0.08/4)⁴ᵗ',
    scene: TBL164c('?', '?', 0),
    steps: [
      {
        op: 'evaluate',
        do: L('Divide the annual rate 0.08 by n = 4 quarters', 'Divide la tasa anual 0.08 entre n = 4 trimestres'),
        focus: '0.08/4',
        math: 'A = 1000(1.02)⁴ᵗ',
        why: L('0.08 ÷ 4 = 0.02 (2% per quarter), giving quarterly multiplier 1.02.',
          '0.08 ÷ 4 = 0.02 (2% por trimestre), dando el multiplicador trimestral 1.02.'),
        scene: TBL164c('$1020', '?', 1),
        alts: [
          no('Keep 1.08 as 1000(1.08)⁴ᵗ', 'Deja 1.08 como 1000(1.08)⁴ᵗ', '8% is the annual rate, not the quarterly rate — divide 0.08 by 4.',
            '8% es la tasa anual, no la trimestral: divide 0.08 entre 4.'),
          no('Divide 4 by 0.08', 'Divide 4 entre 0.08', 'The formula uses r/n = 0.08/4 = 0.02, never n/r.',
            'La fórmula usa r/n = 0.08/4 = 0.02, nunca n/r.'),
        ],
      },
      {
        op: 'substitute',
        do: L('Substitute t = 0.5 years into 4t', 'Sustituye t = 0.5 años en 4t'),
        focus: '⁴ᵗ',
        math: 'A = 1000(1.02)²',
        why: L('4 × 0.5 = 2 quarters in half a year.', '4 × 0.5 = 2 trimestres en medio año.'),
        alts: [
          no('Use exponent 0.5', 'Usa el exponente 0.5', 'The exponent is total quarters nt = 4 × 0.5 = 2, not t = 0.5.',
            'El exponente es el total de trimestres nt = 4 × 0.5 = 2, no t = 0.5.'),
          no('Use exponent 4', 'Usa el exponente 4', '4 quarters is 1 full year; 0.5 years has 4 × 0.5 = 2 quarters.',
            '4 trimestres son 1 año completo; 0.5 años tienen 4 × 0.5 = 2 trimestres.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Evaluate 1.02² = 1.0404 and multiply by 1000', 'Calcula 1.02² = 1.0404 y multiplica por 1000'),
        focus: '(1.02)²',
        math: 'A = 1040.4',
        why: L('1000 × 1.0404 = $1040.40 after 2 quarters.', '1000 × 1.0404 = $1040.40 después de 2 trimestres.'),
        scene: TBL164c('$1020', '$1040.40', 2),
        alts: [
          no('Write 1.02² = 1.04 for $1040', 'Escribe 1.02² = 1.04 para $1040', '1.02 × 1.02 = 1.0404; the extra $0.40 is 2% interest on the first $20.',
            '1.02 × 1.02 = 1.0404; los $0.40 extra son el 2% sobre los primeros $20.'),
          no('Compute 1000 × 1.02 × 2', 'Calcula 1000 × 1.02 × 2', 'Exponent 2 means squaring 1.02, not multiplying the balance by 2.',
            'El exponente 2 eleva 1.02 al cuadrado, no multiplica el saldo por 2.'),
        ],
      },
    ],
    check: {
      math: '1020 · 1.02 = 1040.4',
      why: L('Quarter 1 gives 1000 × 1.02 = $1020; Quarter 2 gives 1020 × 1.02 = $1040.40.',
        'Trimestre 1 da 1000 × 1.02 = $1020; Trimestre 2 da 1020 × 1.02 = $1040.40.'),
    },
    answer: L('A = 1000(1.02)⁴ᵗ, giving $1040.40 at t = 0.5', 'A = 1000(1.02)⁴ᵗ, dando $1040.40 en t = 0.5'),
  },
]

const FIG164: Lesson['figure'] = {
  scene: {
    kind: 'table',
    head: [L('Year', 'Año'), L('Balance', 'Saldo')],
    rows: [['0', '$1000'], ['1', '$1100'], ['2', '$1210'], ['3', '$1331']],
    diffs: [{ label: L('gain', 'ganancia'), values: ['+$100', '+$110', '+$121'] }],
    focus: { row: 3 },
  },
  caption: L('At 10% compounded annually, each year multiplies the entire balance by 1.10, so the dollar gain itself grows every year.',
    'Al 10% compuesto anual, cada año multiplica todo el saldo por 1.10, así que la ganancia en dólares crece cada año.'),
}

/* ---------- Unit 16 ---------- */

export const U16: Unit = {
  id: 'u16',
  title: L('Ratios, Rates, Units & Percentages', 'Razones, tasas, unidades y porcentajes'),
  summary: L('Proportional reasoning and scale drawings, multi-step unit conversions, percent increase and decrease, and successive compound percentages.',
    'Razonamiento proporcional y escalas, conversiones de unidades en varios pasos, aumentos y descuentos porcentuales, y porcentajes sucesivos compuestos.'),
  lessons: [
    /* ---------- 16.1 ---------- */
    {
      id: '16.1', unitId: 'u16', skill: 'ratios-proportions', minutes: 14,
      examples: EX161, figure: FIG161,
      title: L('Ratios, Rates, Scale Drawings & Proportions', 'Razones, tasas, dibujos a escala y proporciones'),
      objective: L('Solve part-to-part and part-to-whole ratio problems, unit rates, and scale-drawing length and area conversions.',
        'Resolver problemas de razones parte-parte y parte-todo, tasas unitarias y conversiones de longitud y área en dibujos a escala.'),
      teach: [
        L('A ratio compares two quantities by division, and the top SAT habit is separating part-to-part from part-to-whole. If a class has boys and girls in the ratio 3:5, those numbers count equal shares: 3 shares plus 5 shares make 3 + 5 = 8 total shares. So boys make up 3/8 of the whole class, not 3/5. Writing the parts as 3k and 5k turns any total into a one-step equation 8k = total.',
          'Una razón compara dos cantidades mediante división, y el hábito clave del SAT es distinguir parte-parte de parte-todo. Si una clase tiene chicos y chicas en razón 3:5, esos números cuentan partes iguales: 3 partes más 5 partes forman 3 + 5 = 8 partes totales. Así, los chicos son 3/8 de toda la clase, no 3/5. Escribir las partes como 3k y 5k convierte cualquier total en la ecuación 8k = total.'),
        L('When two quantities keep a constant ratio, they form a proportional relationship y = kx whose graph is a line through (0, 0) with slope k — the unit rate (dollars per hour or pages per minute). Because y/x = k stays constant, setting equal ratios a/b = c/d creates a proportion you can solve by cross-multiplying (a·d = b·c) or scaling by k.',
          'Cuando dos cantidades mantienen una razón constante, forman una relación proporcional y = kx cuya gráfica es una recta por (0, 0) con pendiente k: la tasa unitaria (dólares por hora o páginas por minuto). Como y/x = k permanece constante, igualar razones a/b = c/d forma una proporción que se resuelve multiplicando en cruz (a·d = b·c) o escalando por k.'),
        L('Scale drawings extend proportionality into two dimensions, hiding a classic SAT trap. On a map with scale 1 cm : 4 m, every length multiplies by k = 4, so a 3 cm wall represents 3 × 4 = 12 m. Area, however, multiplies length by width, so area scales by k² = 4² = 16! A 6 cm² room on paper has actual area 6 × 16 = 96 m², not 6 × 4 = 24 m².',
          'Los dibujos a escala llevan la proporcionalidad a dos dimensiones, escondiendo una trampa clásica del SAT. En un mapa con escala 1 cm : 4 m, cada longitud se multiplica por k = 4, así que una pared de 3 cm representa 3 × 4 = 12 m. El área, en cambio, multiplica largo por ancho, así que escala por k² = 4² = 16. Una sala de 6 cm² en papel tiene área real de 6 × 16 = 96 m², no 6 × 4 = 24 m².'),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'scene',
            title: L('Part-to-part 3:5 makes 8 total shares', 'Parte-parte 3:5 forma 8 partes totales'),
            frames: [
              {
                scene: BAR161('3k', '5k', '8k'),
                caption: L('3 shares plus 5 shares equal 3 + 5 = 8 equal shares in the whole.',
                  '3 partes más 5 partes equivalen a 3 + 5 = 8 partes iguales en el todo.'),
              },
              {
                scene: BAR161('12', '20', '32', 'good'),
                caption: L('If the total is 32, each share is k = 32 ÷ 8 = 4, giving parts 12 and 20.',
                  'Si el total es 32, cada parte vale k = 32 ÷ 8 = 4, dando partes 12 y 20.'),
              },
            ],
          },
        },
        {
          after: 1,
          graphic: {
            kind: 'compare',
            title: L('Part-to-part vs. part-to-whole (3:5 ratio)', 'Parte-parte frente a parte-todo (razón 3:5)'),
            cols: [
              {
                heading: L('Part-to-part', 'Parte-parte'),
                tone: 'accent',
                steps: [
                  { parts: ['3 : 5'], note: L('Compares one part to the other', 'Compara una parte con la otra') },
                  { parts: ['3k / 5k = 3/5'], badge: { tone: 'info', text: L('Not a share of total', 'No es fracción del total') } },
                ],
                footer: L('Use when one part is given.', 'Úsala cuando dan una parte.'),
              },
              {
                heading: L('Part-to-whole', 'Parte-todo'),
                tone: 'good',
                steps: [
                  { parts: ['3 + 5 = 8'], note: L('Add parts to get the whole', 'Suma partes para el todo') },
                  { parts: ['3k / 8k = 3/8'], badge: { tone: 'good', text: L('Share of the whole', 'Fracción del todo') } },
                ],
                footer: L('Use whenever the total is given.', 'Úsala siempre que den el total.'),
              },
            ],
          },
        },
        {
          after: 2,
          graphic: {
            kind: 'compare',
            title: L('Scale 1 cm : 4 m — length scales by k, area by k²', 'Escala 1 cm : 4 m: longitud por k, área por k²'),
            cols: [
              {
                heading: L('Length (× k)', 'Longitud (× k)'),
                tone: 'accent',
                steps: [
                  { parts: ['k = 4'] },
                  { parts: ['3 cm → 3 × 4 = 12 m'], badge: { tone: 'info', text: L('1 dimension', '1 dimensión') } },
                ],
                footer: L('Lengths and perimeters scale by 4.', 'Longitudes y perímetros escalan por 4.'),
              },
              {
                heading: L('Area (× k²)', 'Área (× k²)'),
                tone: 'good',
                steps: [
                  { parts: ['k² = 4² = 16'] },
                  { parts: ['6 cm² → 6 × 16 = 96 m²'], badge: { tone: 'good', text: L('2 dimensions', '2 dimensiones') } },
                ],
                footer: L('Areas scale by 4² = 16.', 'Las áreas escalan por 4² = 16.'),
              },
            ],
          },
        },
      ],
      keyPoints: [
        { label: L('Part-to-whole total', 'Total parte-todo'), text: L('For ratio a:b, the whole has a + b equal shares, so the first part is a/(a + b) of the total.', 'En una razón a:b, el todo tiene a + b partes iguales, así que la primera parte es a/(a + b) del total.') },
        { label: L('Unit rate k', 'Tasa unitaria k'), text: L('In y = kx, the slope k = y/x is the output per 1 input and the graph passes through (0, 0).', 'En y = kx, la pendiente k = y/x es la salida por 1 entrada y la gráfica pasa por (0, 0).') },
        { label: L('Match units in proportions', 'Iguala unidades'), text: L('In a/b = c/d, align matching units across tops and bottoms before cross-multiplying a·d = b·c.', 'En a/b = c/d, alinea unidades arriba y abajo antes de multiplicar en cruz a·d = b·c.') },
        { label: L('Area scales by k²', 'El área escala por k²'), text: L('When linear dimensions scale by k, perimeter scales by k while area scales by k².', 'Si las dimensiones lineales escalan por k, el perímetro escala por k y el área por k².') },
      ],
      watchOut: L('Dividing a total by one part of a part-to-part ratio. If 40 marbles are red and blue in ratio 3:5, doing 40 ÷ 5 = 8 is wrong because 40 is the total, not the blue count; divide by 3 + 5 = 8 to get k = 5, so 3 × 5 = 15 red marbles.',
        'Dividir un total entre una sola parte de la razón. Si 40 canicas son rojas y azules en razón 3:5, hacer 40 ÷ 5 = 8 falla porque 40 es el total, no las azules; divide entre 3 + 5 = 8 para k = 5, dando 3 × 5 = 15 rojas.'),
      callout: L('Add the ratio parts to find the whole, and square the scale factor whenever you scale an area.',
        'Suma las partes de la razón para hallar el todo y eleva al cuadrado el factor al escalar un área.'),
      interactive: {
        kind: 'budget',
        goal: L('A tutor charges $15 per hour with no base fee. Cut the $90 budget bar into $15 blocks to find how many hours you can book.',
          'Un tutor cobra $15 por hora sin tarifa fija. Corta la barra del presupuesto de $90 en bloques de $15 para hallar cuántas horas puedes reservar.'),
        hint: L('With no fixed fee, the entire $90 bar equals 15x. Tap the 15x block to divide 90 by 15.',
          'Sin tarifa fija, toda la barra de $90 equivale a 15x. Toca el bloque 15x para dividir 90 entre 15.'),
        params: { mode: 'equation', fixed: 0, per: 15, total: 90 },
      },
      quiz: quiz('16.1', 'ratios-proportions', [
        {
          q: ['A recipe uses flour and sugar in the ratio 4:1. If you use 20 cups of flour, how many cups of sugar do you need?',
            'Una receta usa harina y azúcar en razón 4:1. Si usas 20 tazas de harina, ¿cuántas tazas de azúcar necesitas?'],
          choices: ['4', '5', '16', '80'], answer: 1,
          why: ['Set 4/1 = 20/s, so 4s = 20 and s = 5 cups of sugar. Check: 20:5 simplifies to 4:1.',
            'Plantea 4/1 = 20/s, así que 4s = 20 y s = 5 tazas de azúcar. Comprobación: 20:5 se simplifica a 4:1.'],
        },
        {
          q: ['A train travels 180 miles in 3 hours at a constant speed. How many miles does it travel in 5 hours?',
            'Un tren recorre 180 millas en 3 horas a velocidad constante. ¿Cuántas millas recorre en 5 horas?'],
          choices: ['240', '270', '360', '300'], answer: 3,
          why: ['The unit rate is 180 ÷ 3 = 60 miles per hour, so in 5 hours it travels 60 × 5 = 300 miles.',
            'La tasa unitaria es 180 ÷ 3 = 60 millas por hora, así que en 5 horas recorre 60 × 5 = 300 millas.'],
        },
        {
          q: ['In a club of 56 students, the ratio of juniors to seniors is 3:4. How many juniors are in the club?',
            'En un club de 56 estudiantes, la razón de alumnos de penúltimo a último año es 3:4. ¿Cuántos son de penúltimo año?'],
          choices: ['24', '42', '32', '18'], answer: 0,
          why: ['There are 3 + 4 = 7 total shares, so each share is 56 ÷ 7 = 8 students; 3 shares give 3 × 8 = 24 juniors.',
            'Hay 3 + 4 = 7 partes en total, así que cada parte vale 56 ÷ 7 = 8 estudiantes; 3 partes dan 3 × 8 = 24.'],
        },
        {
          q: ['On a map with scale 1 cm : 6 km, two towns are 4.5 cm apart. What is the actual distance between them, in km?',
            'En un mapa con escala 1 cm : 6 km, dos pueblos están a 4.5 cm. ¿Cuál es la distancia real entre ellos, en km?'],
          choices: ['10.5', '24', '27', '36'], answer: 2,
          why: ['Multiply the map distance by the linear scale factor 6: 4.5 × 6 = 27 km.',
            'Multiplica la distancia del mapa por el factor de escala lineal 6: 4.5 × 6 = 27 km.'],
        },
        {
          q: ['A park has area 15 cm² on a map with scale 1 cm : 4 m. What is the actual area of the park, in m²?',
            'Un parque tiene área de 15 cm² en un mapa con escala 1 cm : 4 m. ¿Cuál es el área real del parque, en m²?'],
          choices: ['60', '240', '120', '360'], answer: 1,
          why: ['Area scales by k² = 4² = 16, so actual area is 15 × 16 = 240 m² (multiplying by 4 alone gives the trap 60).',
            'El área escala por k² = 4² = 16, así que el área real es 15 × 16 = 240 m² (multiplicar solo por 4 da la trampa 60).'],
        },
      ]),
    },

    /* ---------- 16.2 ---------- */
    {
      id: '16.2', unitId: 'u16', skill: 'unit-conversions', minutes: 14,
      examples: EX162, figure: FIG162,
      title: L('Multi-Step Dimensional Analysis & Density', 'Análisis dimensional en varios pasos y densidad'),
      objective: L('Convert compound rates, squared or cubed units, and density measures using chained conversion factors.',
        'Convertir tasas compuestas, unidades cuadradas o cúbicas y medidas de densidad usando factores de conversión encadenados.'),
      teach: [
        L('Dimensional analysis converts measurements without guessing whether to multiply or divide. Every conversion factor is a fraction equal to 1, such as 1000 m / 1 km or 1 h / 3600 s. Put the unit you want to remove on the opposite side of the bar so matching units cancel top-to-bottom like algebraic factors. For 30 mi/h, chain 5280 ft / 1 mi and 1 h / 3600 s to get 30 × 5280 ÷ 3600 = 44 ft/s.',
          'El análisis dimensional convierte medidas sin adivinar si debes multiplicar o dividir. Cada factor de conversión vale 1, como 1000 m / 1 km o 1 h / 3600 s. Pon la unidad por eliminar en el lado opuesto de la barra para cancelarla arriba y abajo como factor algebraico. Para 30 mi/h, encadena 5280 ft / 1 mi y 1 h / 3600 s y obtén 30 × 5280 ÷ 3600 = 44 ft/s.'),
        L('Converting area or volume requires raising the ENTIRE conversion factor to the unit’s exponent. Because 1 yd = 3 ft, squaring both sides yields 1 yd² = 3² ft² = 9 ft², NOT 3 ft² — a 1 yd square holds a 3 by 3 grid of 9 ft². Likewise, cubing 1 m = 100 cm gives 1 m³ = 100³ cm³ = 1000000 cm³. Whenever a unit carries ² or ³, square or cube the number too.',
          'Convertir área o volumen exige elevar TODO el factor al exponente de la unidad. Como 1 yd = 3 ft, elevar al cuadrado da 1 yd² = 3² ft² = 9 ft², NO 3 ft²: un cuadrado de 1 yd contiene una cuadrícula de 3 por 3 con 9 ft². Igual, al cubo 1 m = 100 cm da 1 m³ = 100³ cm³ = 1000000 cm³. Si la unidad lleva ² o ³, eleva también el número.'),
        L('The SAT frequently pairs unit conversions with density, D = m/V, giving m = D·V and V = m/D. Confirm unit agreement before substituting: if density is in g/cm³ (such as 2.5 g/cm³), mass must be in g and volume in cm³. If mass is given in kg, multiply by 1000 first so grams cancel cleanly.',
          'El SAT combina conversiones con densidad, D = m/V, dando m = D·V y V = m/D. Confirma que las unidades coincidan antes de sustituir: si la densidad está en g/cm³ (como 2.5 g/cm³), la masa debe estar en g y el volumen en cm³. Si dan la masa en kg, multiplica por 1000 primero para que los gramos se cancelen bien.'),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'ladder',
            title: L('Chained cancellation: 30 mi/h → ft/s', 'Cancelación encadenada: 30 mi/h → ft/s'),
            steps: [
              { parts: ['30 mi/h'], op: '× 5280 ft / 1 mi', note: L('Cancel mi (top & bottom)', 'Cancela mi (arriba y abajo)') },
              { parts: ['158400 ft/h'], op: '× 1 h / 3600 s', note: L('Cancel h (bottom & top)', 'Cancela h (abajo y arriba)') },
              { parts: ['158400 / 3600 ft/s'], op: '÷ 3600', note: L('Divide top by bottom', 'Divide numerador entre denominador') },
              { parts: ['44 ft/s'], badge: { tone: 'good', text: L('Exact rate', 'Tasa exacta') } },
            ],
            check: L('44 ft/s × 3600 s = 158400 ft, and 158400 ÷ 5280 = 30 mi',
              '44 ft/s × 3600 s = 158400 ft, y 158400 ÷ 5280 = 30 mi'),
          },
        },
        {
          after: 1,
          graphic: {
            kind: 'compare',
            title: L('Linear 1 yd = 3 ft vs. Area 1 yd² = 9 ft²', 'Lineal 1 yd = 3 ft frente a área 1 yd² = 9 ft²'),
            cols: [
              {
                heading: L('Length (1D): × 3', 'Longitud (1D): × 3'),
                tone: 'accent',
                steps: [
                  { parts: ['1 yd', '3 ft'] },
                  { parts: ['4 yd', '12 ft'], badge: { tone: 'info', text: L('4 × 3 = 12', '4 × 3 = 12') } },
                ],
                footer: L('1 dimension → multiply by 3 once.', '1 dimensión → multiplica por 3 una vez.'),
              },
              {
                heading: L('Area (2D): × 3² = × 9', 'Área (2D): × 3² = × 9'),
                tone: 'good',
                steps: [
                  { parts: ['1 yd²', '9 ft²'] },
                  { parts: ['4 yd²', '36 ft²'], badge: { tone: 'good', text: L('4 × 9 = 36', '4 × 9 = 36') } },
                ],
                footer: L('2 dimensions → square 3 to get 9.', '2 dimensiones → eleva 3 al cuadrado y da 9.'),
              },
            ],
          },
        },
      ],
      keyPoints: [
        { label: L('Cancel diagonally', 'Cancela en diagonal'), text: L('Place the unwanted unit on the opposite side of the fraction bar so only target units survive.', 'Coloca la unidad no deseada en el lado opuesto de la barra para que solo queden las unidades meta.') },
        { label: L('Compound rates need steps', 'Tasas compuestas paso a paso'), text: L('Convert numerator units and denominator units one factor at a time (mi/h → ft/h → ft/s).', 'Convierte las unidades del numerador y del denominador factor por factor (mi/h → ft/h → ft/s).') },
        { label: L('Match the exponent', 'Iguala el exponente'), text: L('Square the factor for area (1 yd² = 9 ft²) and cube it for volume (1 m³ = 1000000 cm³).', 'Eleva al cuadrado el factor para área (1 yd² = 9 ft²) y al cubo para volumen (1 m³ = 1000000 cm³).') },
        { label: L('Density triangle', 'Fórmula de densidad'), text: L('D = m/V gives m = D·V and V = m/D; convert all inputs to matching units first.', 'D = m/V da m = D·V y V = m/D; convierte primero todos los datos a unidades compatibles.') },
      ],
      watchOut: L('Applying a linear factor to a squared or cubed unit. Converting 5 yd² to ft² by doing 5 × 3 = 15 forgets the second dimension; since 1 yd² = 3² ft² = 9 ft², the true area is 5 × 9 = 45 ft².',
        'Aplicar un factor lineal a una unidad cuadrada o cúbica. Convertir 5 yd² a ft² haciendo 5 × 3 = 15 olvida la segunda dimensión; como 1 yd² = 3² ft² = 9 ft², el área real es 5 × 9 = 45 ft².'),
      callout: L('Arrange conversion fractions so unwanted units cancel top-to-bottom, and square or cube the factor for area or volume.',
        'Coloca las fracciones para cancelar unidades arriba y abajo, y eleva el factor al cuadrado o cubo en área o volumen.'),
      interactive: {
        kind: 'steps',
        goal: L('A metal block of density 8 g/cm³ sits in a 200 g box with total mass 1.8 kg. Tap the part to work out first at each step to find V in cm³.',
          'Un bloque de metal de densidad 8 g/cm³ está en una caja de 200 g con masa total de 1.8 kg. Toca la parte que va primero en cada paso para hallar V en cm³.'),
        hint: L('Match units before subtracting: convert 1.8 kg to grams (1.8 · 1000) first, then subtract 200, then divide by 8.',
          'Iguala las unidades antes de restar: convierte primero 1.8 kg a gramos (1.8 · 1000), luego resta 200 y divide entre 8.'),
        params: { example: convGame },
      },
      quiz: quiz('16.2', 'unit-conversions', [
        {
          q: ['A car drives at 36 km/h. What is its speed in meters per second (m/s)?',
            'Un auto circula a 36 km/h. ¿Cuál es su rapidez en metros por segundo (m/s)?'],
          choices: ['6', '10', '12', '100'], answer: 1,
          why: ['36 km/h × (1000 m / 1 km) × (1 h / 3600 s) = 36000 ÷ 3600 = 10 m/s.',
            '36 km/h × (1000 m / 1 km) × (1 h / 3600 s) = 36000 ÷ 3600 = 10 m/s.'],
        },
        {
          q: ['A runner moves at 300 meters per minute. What is the runner’s speed in meters per second?',
            'Un corredor avanza a 300 metros por minuto. ¿Cuál es su rapidez en metros por segundo?'],
          choices: ['18', '3', '5', '6'], answer: 2,
          why: ['1 minute = 60 seconds, so divide by 60: 300 ÷ 60 = 5 m/s.',
            '1 minuto = 60 segundos, así que divide entre 60: 300 ÷ 60 = 5 m/s.'],
        },
        {
          q: ['A garden has area 8 yd². Given 1 yd = 3 ft, what is its area in square feet (ft²)?',
            'Un jardín tiene un área de 8 yd². Dado que 1 yd = 3 ft, ¿cuál es su área en pies cuadrados (ft²)?'],
          choices: ['72', '24', '48', '216'], answer: 0,
          why: ['Since 1 yd² = 3² ft² = 9 ft², multiply by 9: 8 × 9 = 72 ft² (multiplying by 3 gives the trap 24).',
            'Como 1 yd² = 3² ft² = 9 ft², multiplica por 9: 8 × 9 = 72 ft² (multiplicar por 3 da la trampa 24).'],
        },
        {
          q: ['A marble block has mass 5.2 kg and volume 2000 cm³. What is its density in g/cm³?',
            'Un bloque de mármol tiene masa de 5.2 kg y volumen de 2000 cm³. ¿Cuál es su densidad en g/cm³?'],
          choices: ['0.0026', '26', '1.04', '2.6'], answer: 3,
          why: ['Convert mass to grams: 5.2 × 1000 = 5200 g. Then D = m/V = 5200 ÷ 2000 = 2.6 g/cm³.',
            'Convierte la masa a gramos: 5.2 × 1000 = 5200 g. Luego D = m/V = 5200 ÷ 2000 = 2.6 g/cm³.'],
        },
        {
          q: ['A train travels at 60 mi/h. Given 1 mi = 5280 ft, what is its speed in feet per second (ft/s)?',
            'Un tren viaja a 60 mi/h. Dado que 1 mi = 5280 ft, ¿cuál es su rapidez en pies por segundo (ft/s)?'],
          choices: ['44', '88', '66', '132'], answer: 1,
          why: ['60 × 5280 = 316800 ft/h; divide by 3600 s/h: 316800 ÷ 3600 = 88 ft/s.',
            '60 × 5280 = 316800 ft/h; divide entre 3600 s/h: 316800 ÷ 3600 = 88 ft/s.'],
        },
      ]),
    },

    /* ---------- 16.3 ---------- */
    {
      id: '16.3', unitId: 'u16', skill: 'percent-change', minutes: 14,
      examples: EX163, figure: FIG163,
      title: L('Percent Increase, Decrease, Markups & Reverse Percents', 'Aumento porcentual, descuento, recargos y porcentajes inversos'),
      objective: L('Apply percent multipliers, compute percent change, and recover original values from post-change amounts.',
        'Aplicar multiplicadores porcentuales, calcular cambios porcentuales y recuperar valores originales tras un cambio.'),
      teach: [
        L('Percent means "out of 100", so turning percent change into a single decimal multiplier makes SAT problems fast and accurate. Start at 100% = 1. A 15% increase adds 0.15, giving 1 + 0.15 = 1.15; a 20% decrease subtracts 0.20, giving 1 − 0.20 = 0.80. Instead of two steps, multiply directly: $80 after 20% off is $80 × 0.80 = $64.',
          'Porcentaje significa «de cada 100», así que usar un multiplicador decimal vuelve los problemas del SAT rápidos y exactos. Parte de 100% = 1. Un aumento del 15% suma 0.15, dando 1 + 0.15 = 1.15; un descuento del 20% resta 0.20, dando 1 − 0.20 = 0.80. En vez de dos pasos, multiplica directo: $80 con 20% menos da $80 × 0.80 = $64.'),
        L('Given starting and ending values, find percent change by dividing the difference by the ORIGINAL value: change ÷ original × 100%. If a ticket rises from $40 to $50, the change is 50 − 40 = 10, so the increase is 10 ÷ 40 = 0.25, or 25%. The denominator is ALWAYS the old amount (40), never the new amount (50): rising from 40 to 50 is +25%, whereas dropping from 50 to 40 is −10 ÷ 50 = −20%.',
          'Con el valor inicial y final, halla el cambio porcentual dividiendo la diferencia entre el valor ORIGINAL: cambio ÷ original × 100%. Si un boleto sube de $40 a $50, el cambio es 50 − 40 = 10, así que el aumento es 10 ÷ 40 = 0.25, o 25%. El denominador es SIEMPRE el monto inicial (40), nunca el nuevo (50): subir de 40 a 50 es +25%, pero bajar de 50 a 40 es −10 ÷ 50 = −20%.'),
        L('The classic SAT trap asks for the ORIGINAL price before a discount or tax. If a jacket costs $72 AFTER 20% off, $72 is 80% of p: 0.80p = 72. Divide by the multiplier: p = 72 ÷ 0.80 = $90. NEVER add 20% back (72 × 1.20 = 86.40)! Likewise, if a bill is $54 with 8% tax, solve 1.08p = 54 to get p = 54 ÷ 1.08 = $50.',
          'La trampa clásica del SAT pide el precio ORIGINAL antes de un descuento o impuesto. Si una chaqueta cuesta $72 TRAS 20% menos, $72 es el 80% de p: 0.80p = 72. Divide entre el multiplicador: p = 72 ÷ 0.80 = $90. NUNCA sumes 20% de vuelta (72 × 1.20 = 86.40). Igual, si una cuenta suma $54 con 8% de impuesto, resuelve 1.08p = 54 y obtén p = 54 ÷ 1.08 = $50.'),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'compare',
            title: L('Forward (× multiplier) vs. Reverse (÷ multiplier)', 'Adelante (× multiplicador) frente a inverso (÷ multiplicador)'),
            cols: [
              {
                heading: L('Forward: find sale price', 'Adelante: precio final'),
                tone: 'accent',
                steps: [
                  { parts: ['p = $90'], op: '× 0.80', note: L('20% off keeps 80%', '20% menos deja 80%') },
                  { parts: ['$90 × 0.80 = $72'], badge: { tone: 'good', text: L('Multiply by 0.80', 'Multiplica por 0.80') } },
                ],
                footer: L('Original → Sale: multiply by 1 − r.', 'Original → Oferta: multiplica por 1 − r.'),
              },
              {
                heading: L('Reverse: find original', 'Inverso: precio original'),
                tone: 'accent2',
                steps: [
                  { parts: ['0.80p', '72'], op: '÷ 0.80', note: L('Undo × 0.80 by dividing', 'Deshaz × 0.80 dividiendo') },
                  { parts: ['p', '90'], badge: { tone: 'good', text: L('Divide by 0.80', 'Divide entre 0.80') } },
                ],
                footer: L('Sale → Original: divide by 0.80, never × 1.20.', 'Oferta → Original: divide entre 0.80, nunca × 1.20.'),
              },
            ],
          },
        },
        {
          after: 2,
          graphic: {
            kind: 'ladder',
            title: L('Reverse percent: recover original price after 20% off', 'Porcentaje inverso: recupera el original tras 20% menos'),
            steps: [
              { parts: ['(1 − 0.20)p', '72'], note: L('20% off leaves 80% of p', '20% menos deja 80% de p') },
              { parts: ['0.80p', '72'], op: '÷0.80', note: L('Divide both sides by 0.80', 'Divide ambos lados entre 0.80') },
              { parts: ['p', '90'], badge: { tone: 'good', text: L('Original = $90', 'Original = $90') } },
            ],
            check: L('20% of $90 is $18, and 90 − 18 = 72', '20% de $90 es $18, y 90 − 18 = 72'),
          },
        },
      ],
      keyPoints: [
        { label: L('Single-step multipliers', 'Multiplicadores directos'), text: L('Increase by r% → multiply by 1 + r/100; decrease by r% → multiply by 1 − r/100.', 'Aumentar r% → multiplica por 1 + r/100; bajar r% → multiplica por 1 − r/100.') },
        { label: L('Divide by the original', 'Divide entre el original'), text: L('Percent change always puts the starting value in the denominator: (new − old) ÷ old × 100%.', 'El cambio porcentual siempre pone el valor inicial abajo: (nuevo − inicial) ÷ inicial × 100%.') },
        { label: L('Reverse percents divide', 'Porcentajes inversos dividen'), text: L('Given a post-discount or post-tax price, write m·p = final and divide by m.', 'Con un precio tras descuento o impuesto, escribe m·p = final y divide entre m.') },
        { label: L('Markups & sales tax', 'Recargos e impuestos'), text: L('A 30% markup multiplies cost by 1.30; an 8% sales tax multiplies subtotal by 1.08.', 'Un recargo del 30% multiplica el costo por 1.30; un impuesto del 8% multiplica por 1.08.') },
      ],
      watchOut: L('Adding back the discount percent to find the original price. If shoes cost $60 after 25% off, computing $60 × 1.25 = $75 fails because 25% of $75 is $18.75, leaving $56.25. Solve 0.75p = 60 to get p = 60 ÷ 0.75 = $80.',
        'Sumar de vuelta el porcentaje de descuento para hallar el original. Si unos zapatos cuestan $60 tras 25% menos, hacer $60 × 1.25 = $75 falla porque 25% de $75 es $18.75, dejando $56.25. Resuelve 0.75p = 60 y obtén p = 60 ÷ 0.75 = $80.'),
      callout: L('Multiply by the percent multiplier going forward, and divide by that exact same multiplier going backward.',
        'Multiplica por el multiplicador porcentual hacia adelante y divide entre ese mismo multiplicador hacia atrás.'),
      interactive: {
        kind: 'steps',
        goal: L('A jacket gets 20% off its original price p plus a $6 gift-wrap fee, totaling $54. Tap the part to work out first at each step to recover p.',
          'Una chaqueta tiene 20% de descuento sobre su precio original p más $6 de envoltura, sumando $54. Toca la parte que va primero en cada paso para hallar p.'),
        hint: L('Evaluate (1 − 0.20) = 0.80 first, then subtract the untaxed $6 fee, then divide by 0.80.',
          'Calcula primero (1 − 0.20) = 0.80, luego resta el cargo de $6 y por último divide entre 0.80.'),
        params: { example: pctGame },
      },
      quiz: quiz('16.3', 'percent-change', [
        {
          q: ['A $50 jacket is marked up by 16%. What is the new price, in dollars?',
            'Una chaqueta de $50 recibe un recargo del 16%. ¿Cuál es el nuevo precio, en dólares?'],
          choices: ['$56', '$66', '$58', '$42'], answer: 2,
          why: ['Multiply by 1 + 0.16 = 1.16: $50 × 1.16 = $58 (16% of $50 is $8, and 50 + 8 = 58).',
            'Multiplica por 1 + 0.16 = 1.16: $50 × 1.16 = $58 (16% de $50 es $8, y 50 + 8 = 58).'],
        },
        {
          q: ['A streaming plan rises from $25 per month to $30 per month. What is the percent increase?',
            'Un plan de streaming sube de $25 al mes a $30 al mes. ¿Cuál es el porcentaje de aumento?'],
          choices: ['20%', '16.7%', '5%', '25%'], answer: 0,
          why: ['The increase is 30 − 25 = $5. Divide by the original $25: 5 ÷ 25 = 0.20 = 20%.',
            'El aumento es 30 − 25 = $5. Divide entre el original $25: 5 ÷ 25 = 0.20 = 20%.'],
        },
        {
          q: ['A laptop costs $360 after a 20% discount. What was its original price, in dollars?',
            'Una laptop cuesta $360 después de un descuento del 20%. ¿Cuál era su precio original, en dólares?'],
          choices: ['$432', '$380', '$288', '$450'], answer: 3,
          why: ['After 20% off, $360 is 80% of the original: 0.80p = 360, so p = 360 ÷ 0.80 = $450 (not 360 × 1.20 = 432).',
            'Tras 20% menos, $360 es el 80% del original: 0.80p = 360, así que p = 360 ÷ 0.80 = $450 (no 360 × 1.20 = 432).'],
        },
        {
          q: ['A restaurant bill totals $81 including an 8% tax. What was the bill before tax, in dollars?',
            'La cuenta de un restaurante suma $81 con un 8% de impuesto incluido. ¿Cuánto era antes de impuestos, en dólares?'],
          choices: ['$73', '$75', '$74.52', '$87.48'], answer: 1,
          why: ['Solve 1.08p = 81: p = 81 ÷ 1.08 = $75. Check: 8% of $75 is $6, and 75 + 6 = 81.',
            'Resuelve 1.08p = 81: p = 81 ÷ 1.08 = $75. Comprobación: 8% de $75 es $6, y 75 + 6 = 81.'],
        },
        {
          q: ['A store buys a bike for cost c, marks it up 40%, and adds 5% tax on the marked-up price. Which expression gives the final price?',
            'Una tienda compra una bici al costo c, le sube 40% y cobra 5% de impuesto sobre ese precio. ¿Qué expresión da el precio final?'],
          choices: ['c + 0.45', '1.45c', '1.05(1.40c)', '0.95(1.40c)'], answer: 2,
          why: ['A 40% markup gives 1.40c, and 5% tax on that amount multiplies it by 1.05: 1.05(1.40c) = 1.47c.',
            'Un recargo del 40% da 1.40c, y el 5% de impuesto sobre ese monto lo multiplica por 1.05: 1.05(1.40c) = 1.47c.'],
        },
      ]),
    },

    /* ---------- 16.4 ---------- */
    {
      id: '16.4', unitId: 'u16', skill: 'compound-percentages', minutes: 15,
      examples: EX164, figure: FIG164,
      title: L('Successive Percent Changes & Compound Interest', 'Cambios porcentuales sucesivos e interés compuesto'),
      objective: L('Chain consecutive percent multipliers and evaluate compound interest models across annual and sub-annual periods.',
        'Encadenar multiplicadores porcentuales consecutivos y evaluar modelos de interés compuesto en períodos anuales y subanuales.'),
      teach: [
        L('When two percent changes happen in sequence, the second acts on the UPDATED amount, not the start. That is why +20% followed by −20% does NOT return to 100%! Starting at $100, rising 20% gives $100 × 1.20 = $120, and dropping 20% removes $24, leaving $120 × 0.80 = $96. Multiply the multipliers instead of adding: m₁ × m₂ = 1.20 × 0.80 = 0.96, a net −4% change.',
          'Cuando dos cambios porcentuales ocurren seguidos, el segundo actúa sobre el monto ACTUALIZADO, no sobre el inicio. Por eso +20% seguido de −20% NO vuelve al 100%. Desde $100, subir 20% da $100 × 1.20 = $120, y bajar 20% quita $24, dejando $120 × 0.80 = $96. Multiplica los multiplicadores en vez de sumar: m₁ × m₂ = 1.20 × 0.80 = 0.96, un cambio neto de −4%.'),
        L('Because m₁ × m₂ = m₂ × m₁, the order of consecutive percent changes never alters the final total. When rate r repeats for t periods, multiplying t identical factors yields A = P(1 + r)ᵗ for growth or A = P(1 − r)ᵗ for decay. Starting at $1000 with 10% annual interest, year 1 reaches $1100, year 2 hits $1210 (interest on interest!), and year 3 reaches $1331.',
          'Como m₁ × m₂ = m₂ × m₁, el orden de cambios sucesivos nunca altera el total final. Al repetir tasa r por t períodos, multiplicar t factores iguales da A = P(1 + r)ᵗ en crecimiento o A = P(1 − r)ᵗ en caída. Con $1000 al 10% anual, el año 1 llega a $1100, el año 2 a $1210 (¡interés sobre interés!) y el año 3 a $1331.'),
        L('On the SAT, accounts often compound n times per year — semiannually (n = 2), quarterly (n = 4), or monthly (n = 12). Divide r by n and multiply t by n: A = P(1 + r/n)ⁿᵗ. An 8% annual rate compounded quarterly pays 8% ÷ 4 = 2% per quarter, giving A = P(1.02)⁴ᵗ. Always check whether the question asks for net change, balance A, or interest A − P.',
          'En el SAT, el interés suele capitalizarse n veces al año: semestral (n = 2), trimestral (n = 4) o mensual (n = 12). Divide r entre n y multiplica t por n: A = P(1 + r/n)ⁿᵗ. Un 8% anual compuesto trimestralmente paga 8% ÷ 4 = 2% por trimestre, dando A = P(1.02)⁴ᵗ. Revisa si piden el cambio neto, el saldo A o el interés A − P.'),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'compare',
            title: L('Naive adding vs. chaining multipliers (+20%, then −20%)', 'Sumar porcentajes frente a encadenar multiplicadores (+20%, luego −20%)'),
            cols: [
              {
                heading: L('Wrong: add percents', 'Mal: sumar porcentajes'),
                tone: 'bad',
                steps: [
                  { parts: ['+20% − 20% = 0%'] },
                  { parts: ['$100 → $100'], badge: { tone: 'bad', text: L('Ignores new base', 'Ignora nueva base') } },
                ],
                footer: L('Second −20% acts on $120, not $100.', 'El segundo −20% actúa sobre $120, no $100.'),
              },
              {
                heading: L('Right: multiply factors', 'Bien: multiplicar factores'),
                tone: 'good',
                steps: [
                  { parts: ['1.20 × 0.80 = 0.96'], op: '× $100' },
                  { parts: ['$100 × 0.96 = $96'], badge: { tone: 'good', text: L('Net −4% change', 'Cambio neto −4%') } },
                ],
                footer: L('Chain multipliers: m₁ × m₂ = 0.96.', 'Encadena factores: m₁ × m₂ = 0.96.'),
              },
            ],
          },
        },
        {
          after: 1,
          graphic: {
            kind: 'scene',
            title: L('$1000 compounding at 10% annually year by year', '$1000 al 10% compuesto anual año tras año'),
            frames: [
              {
                scene: { kind: 'table', head: [L('Year', 'Año'), L('Balance', 'Saldo'), L('Gain', 'Ganancia')], rows: [['0', '$1000', '—'], ['1', '$1100', '+$100']], focus: { row: 1 } },
                caption: L('Year 1: $1000 × 1.10 = $1100 (+$100 interest).', 'Año 1: $1000 × 1.10 = $1100 (+$100 de interés).'),
              },
              {
                scene: { kind: 'table', head: [L('Year', 'Año'), L('Balance', 'Saldo'), L('Gain', 'Ganancia')], rows: [['0', '$1000', '—'], ['1', '$1100', '+$100'], ['2', '$1210', '+$110']], focus: { row: 2 } },
                caption: L('Year 2: $1100 × 1.10 = $1210 (+$110 — interest earns interest!).', 'Año 2: $1100 × 1.10 = $1210 (+$110: ¡el interés gana interés!).'),
              },
              {
                scene: { kind: 'table', head: [L('Year', 'Año'), L('Balance', 'Saldo'), L('Gain', 'Ganancia')], rows: [['0', '$1000', '—'], ['1', '$1100', '+$100'], ['2', '$1210', '+$110'], ['3', '$1331', '+$121']], focus: { row: 3 } },
                caption: L('Year 3: $1000(1.10)³ = $1331 — each yearly gain grows by 10%.', 'Año 3: $1000(1.10)³ = $1331: cada ganancia anual crece 10%.'),
              },
            ],
          },
        },
      ],
      keyPoints: [
        { label: L('Multiply, never add', 'Multiplica, nunca sumes'), text: L('Combine consecutive changes as m = m₁ × m₂; the net percent change is (m − 1) × 100%.', 'Combina cambios seguidos como m = m₁ × m₂; el cambio neto es (m − 1) × 100%.') },
        { label: L('Order does not matter', 'El orden no altera el final'), text: L('Because m₁ × m₂ = m₂ × m₁, up 20% then down 20% gives the same 0.96 as down 20% then up 20%.', 'Como m₁ × m₂ = m₂ × m₁, subir 20% y bajar 20% da el mismo 0.96 que bajar 20% y subir 20%.') },
        { label: L('Annual compounding', 'Compuesto anual'), text: L('Repeating rate r for t years gives A = P(1 + r)ᵗ for growth or A = P(1 − r)ᵗ for decay.', 'Repetir tasa r durante t años da A = P(1 + r)ᵗ en crecimiento o A = P(1 − r)ᵗ en caída.') },
        { label: L('Compounding n times/year', 'Compuesto n veces/año'), text: L('Divide annual rate r by n and multiply years t by n: A = P(1 + r/n)ⁿᵗ.', 'Divide la tasa anual r entre n y multiplica los años t por n: A = P(1 + r/n)ⁿᵗ.') },
      ],
      watchOut: L('Adding successive percentages or forgetting to divide r by n. Two 10% discounts give 0.90 × 0.90 = 0.81, which is 19% off, not 20%. And 12% compounded monthly pays 12% ÷ 12 = 1% per month (1.01¹²ᵗ), never 1.12¹²ᵗ.',
        'Sumar porcentajes sucesivos u olvidar dividir r entre n. Dos descuentos del 10% dan 0.90 × 0.90 = 0.81, que es 19% menos, no 20%. Y 12% compuesto mensual paga 12% ÷ 12 = 1% al mes (1.01¹²ᵗ), nunca 1.12¹²ᵗ.'),
      callout: L('Chain consecutive percent changes by multiplying their multipliers, never by adding percentages together.',
        'Encadena cambios porcentuales consecutivos multiplicando sus factores, nunca sumando los porcentajes.'),
      interactive: {
        kind: 'machine',
        goal: L('A $200 account grows by 10% each year for 3 years. Run the multiplier machine year by year to see how compounding pulls ahead of adding $20.',
          'Una cuenta de $200 crece un 10% cada año durante 3 años. Usa la máquina multiplicadora año tras año para ver cómo el interés compuesto supera a sumar $20.'),
        hint: L('A 10% increase multiplies the entire balance by 1.1 each year: start with 200 × 1.1 = 220, then multiply 220 by 1.1 again.',
          'Un aumento del 10% multiplica todo el saldo por 1.1 cada año: empieza con 200 × 1.1 = 220 y vuelve a multiplicar 220 por 1.1.'),
        params: { mode: 'growth', start: 200, rate: 0.1, years: 3 },
      },
      quiz: quiz('16.4', 'compound-percentages', [
        {
          q: ['A $200 item increases by 10% and then decreases by 10%. What is the final price, in dollars?',
            'Un artículo de $200 sube un 10% y luego baja un 10%. ¿Cuál es el precio final, en dólares?'],
          choices: ['$200', '$202', '$180', '$198'], answer: 3,
          why: ['Chain the multipliers: 1.10 × 0.90 = 0.99, so $200 × 0.99 = $198 (a net 1% drop, not back to $200).',
            'Encadena multiplicadores: 1.10 × 0.90 = 0.99, así que $200 × 0.99 = $198 (baja neta del 1%, no vuelve a $200).'],
        },
        {
          q: ['A store offers 20% off and then an extra 10% off the sale price. What single percent discount is equivalent?',
            'Una tienda ofrece 20% de descuento y luego un 10% extra sobre el precio rebajado. ¿A qué descuento único equivale?'],
          choices: ['30%', '28%', '22%', '72%'], answer: 1,
          why: ['0.80 × 0.90 = 0.72, so you pay 72% and save 100% − 72% = 28%. Adding 20% + 10% = 30% is the classic trap.',
            '0.80 × 0.90 = 0.72, así que pagas el 72% y ahorras 100% − 72% = 28%. Sumar 20% + 10% = 30% es la trampa clásica.'],
        },
        {
          q: ['You deposit $400 into an account earning 10% annual compound interest. What is the balance, in dollars, after 2 years?',
            'Depositas $400 en una cuenta que paga 10% de interés compuesto anual. ¿Cuál es el saldo, en dólares, tras 2 años?'],
          choices: ['$484', '$480', '$440', '$488'], answer: 0,
          why: ['A = 400(1.10)² = 400 × 1.21 = $484 ($4 more than simple interest’s $480).',
            'A = 400(1.10)² = 400 × 1.21 = $484 ($4 más que los $480 del interés simple).'],
        },
        {
          q: ['Which equation gives the balance after t years when $2500 earns 6% annual interest compounded monthly (n = 12)?',
            '¿Qué ecuación da el saldo tras t años cuando $2500 gana 6% anual compuesto mensualmente (n = 12)?'],
          choices: ['A = 2500(1.06)¹²ᵗ', 'A = 2500(1.005)ᵗ', 'A = 2500(1.005)¹²ᵗ', 'A = 2500(1.06)ᵗ'], answer: 2,
          why: ['Divide 0.06 by 12 to get 0.005 per month (multiplier 1.005) and multiply years by 12: A = 2500(1.005)¹²ᵗ.',
            'Divide 0.06 entre 12 para obtener 0.005 al mes (multiplicador 1.005) y multiplica los años por 12: A = 2500(1.005)¹²ᵗ.'],
        },
        {
          q: ['A town’s population grows 20% in year 1 and 25% in year 2. What is the net percent increase over the 2 years?',
            'La población de un pueblo crece 20% el año 1 y 25% el año 2. ¿Cuál es el aumento porcentual neto en los 2 años?'],
          choices: ['45%', '55%', '40%', '50%'], answer: 3,
          why: ['Multiply the factors: 1.20 × 1.25 = 1.50, which represents a 50% net increase (not 20% + 25% = 45%).',
            'Multiplica los factores: 1.20 × 1.25 = 1.50, lo que equivale a un 50% de aumento neto (no 20% + 25% = 45%).'],
        },
      ]),
    },
  ],
}

/* ---------- Practice generators: exact numeric typed answers ---------- */

function genRatios(rand: Rand = Math.random): Question {
  const s = 'ratios-proportions'
  switch (int(rand, 0, 2)) {
    case 0: {
      const pairs: readonly [number, number][] = [[2, 3], [3, 4], [3, 5], [2, 5], [4, 5], [3, 7], [5, 7], [2, 7], [4, 7], [5, 6]]
      const [a, b] = pickOf(rand, pairs), k = int(rand, 3, 14), tot = k * (a + b), askFirst = int(rand, 0, 1) === 1
      const ans = askFirst ? a * k : b * k
      const [itemEn, itemEs] = askFirst ? ['red', 'rojas'] : ['blue', 'azules']
      const mult = askFirst ? a : b
      return make(s, [
        `A bag holds ${tot} marbles that are red and blue in the ratio ${a}:${b}. How many ${itemEn} marbles are in the bag?`,
        `Una bolsa tiene ${tot} canicas rojas y azules en razón ${a}:${b}. ¿Cuántas canicas ${itemEs} hay en la bolsa?`,
      ], n(ans), [
        `There are ${a} + ${b} = ${a + b} total shares, so each share is ${tot} ÷ ${a + b} = ${k}. The ${itemEn} part is ${mult} × ${k} = ${ans}.`,
        `Hay ${a} + ${b} = ${a + b} partes en total, así que cada parte vale ${tot} ÷ ${a + b} = ${k}. La parte de ${itemEs} es ${mult} × ${k} = ${ans}.`,
      ])
    }
    case 1: {
      const rate = int(rand, 6, 24), t1 = int(rand, 2, 6)
      let t2 = int(rand, 3, 12)
      while (t2 === t1) t2 = int(rand, 3, 12)
      const p1 = rate * t1, ans = rate * t2
      return make(s, [
        `A machine packs ${p1} boxes in ${t1} hours at a constant rate. How many boxes does it pack in ${t2} hours?`,
        `Una máquina empaca ${p1} cajas en ${t1} horas a tasa constante. ¿Cuántas cajas empaca en ${t2} horas?`,
      ], n(ans), [
        `The unit rate is ${p1} ÷ ${t1} = ${rate} boxes per hour, so in ${t2} hours it packs ${rate} × ${t2} = ${ans} boxes.`,
        `La tasa unitaria es ${p1} ÷ ${t1} = ${rate} cajas por hora, así que en ${t2} horas empaca ${rate} × ${t2} = ${ans} cajas.`,
      ])
    }
    default: {
      const a0 = int(rand, 4, 20), k = int(rand, 2, 9), ans = a0 * k * k
      return make(s, [
        `A garden has area ${a0} cm² on a map with scale 1 cm : ${k} m. Find its actual area in m².`,
        `Un jardín tiene área de ${a0} cm² en un mapa con escala 1 cm : ${k} m. Halla su área real en m².`,
      ], n(ans), [
        `Area scales by k² = ${k}² = ${k * k}, so the actual area is ${a0} × ${k * k} = ${ans} m².`,
        `El área escala por k² = ${k}² = ${k * k}, así que el área real es ${a0} × ${k * k} = ${ans} m².`,
      ])
    }
  }
}

function genConversions(rand: Rand = Math.random): Question {
  const s = 'unit-conversions'
  switch (int(rand, 0, 3)) {
    case 0: {
      const k = int(rand, 1, 14), kmh = 18 * k, mps = 5 * k
      return make(s, [
        `Convert a speed of ${kmh} km/h to meters per second (m/s).`,
        `Convierte una rapidez de ${kmh} km/h a metros por segundo (m/s).`,
      ], n(mps), [
        `${kmh} × 1000 = ${kmh * 1000} m/h; divide by 3600 s/h: ${kmh * 1000} ÷ 3600 = ${mps} m/s.`,
        `${kmh} × 1000 = ${kmh * 1000} m/h; divide entre 3600 s/h: ${kmh * 1000} ÷ 3600 = ${mps} m/s.`,
      ])
    }
    case 1: {
      const mps = int(rand, 3, 35), mpm = mps * 60
      return make(s, [
        `A belt moves at ${mpm} meters per minute. What is its speed in meters per second?`,
        `Una banda se mueve a ${mpm} metros por minuto. ¿Cuál es su rapidez en metros por segundo?`,
      ], n(mps), [
        `1 minute = 60 seconds, so divide by 60: ${mpm} ÷ 60 = ${mps} m/s.`,
        `1 minuto = 60 segundos, así que divide entre 60: ${mpm} ÷ 60 = ${mps} m/s.`,
      ])
    }
    case 2: {
      const yd2 = int(rand, 2, 35), ft2 = yd2 * 9
      return make(s, [
        `A room has area ${yd2} yd². Given 1 yd = 3 ft, find its area in ft².`,
        `Una sala tiene área de ${yd2} yd². Dado que 1 yd = 3 ft, halla su área en ft².`,
      ], n(ft2), [
        `Since 1 yd² = 3² ft² = 9 ft², multiply by 9: ${yd2} × 9 = ${ft2} ft².`,
        `Como 1 yd² = 3² ft² = 9 ft², multiplica por 9: ${yd2} × 9 = ${ft2} ft².`,
      ])
    }
    default: {
      const d = int(rand, 2, 12), v = int(rand, 4, 30) * 5, m = d * v
      return make(s, [
        `A metal sample has density ${d} g/cm³ and volume ${v} cm³. Find its mass in grams.`,
        `Una muestra de metal tiene densidad de ${d} g/cm³ y volumen de ${v} cm³. Halla su masa en gramos.`,
      ], n(m), [
        `Use m = D·V: ${d} × ${v} = ${m} g.`,
        `Usa m = D·V: ${d} × ${v} = ${m} g.`,
      ])
    }
  }
}

function genPercentChange(rand: Rand = Math.random): Question {
  const s = 'percent-change'
  switch (int(rand, 0, 2)) {
    case 0: {
      const p = pickOf(rand, [5, 10, 15, 20, 25, 30, 40, 50]), base = int(rand, 2, 16) * 20, up = int(rand, 0, 1) === 1
      const mult = up ? (100 + p) / 100 : (100 - p) / 100
      const multStr = mult.toFixed(2)
      const ans = Math.round(base * mult)
      return make(s, [
        up ? `A $${base} item increases in price by ${p}%. Find the new price, in dollars.`
          : `A $${base} item is discounted by ${p}%. Find the sale price, in dollars.`,
        up ? `Un artículo de $${base} sube de precio un ${p}%. Halla el nuevo precio, en dólares.`
          : `Un artículo de $${base} tiene un descuento del ${p}%. Halla el precio de oferta, en dólares.`,
      ], n(ans), [
        `The multiplier is ${multStr}, so $${base} × ${multStr} = $${ans}.`,
        `El multiplicador es ${multStr}, así que $${base} × ${multStr} = $${ans}.`,
      ])
    }
    case 1: {
      const d = pickOf(rand, [10, 20, 25, 40, 50]), orig = int(rand, 2, 18) * 20
      const keep = (100 - d) / 100, keepStr = keep.toFixed(2)
      const sale = Math.round(orig * keep)
      return make(s, [
        `After a ${d}% discount, an item costs $${sale}. Find its original price, in dollars.`,
        `Tras un descuento del ${d}%, un artículo cuesta $${sale}. Halla su precio original, en dólares.`,
      ], n(orig), [
        `A ${d}% discount leaves multiplier ${keepStr}. Divide: ${sale} ÷ ${keepStr} = ${orig}, so the original price was $${orig}.`,
        `Un descuento del ${d}% deja multiplicador ${keepStr}. Divide: ${sale} ÷ ${keepStr} = ${orig}, así que el precio original era $${orig}.`,
      ])
    }
    default: {
      const old = int(rand, 2, 12) * 20, pct = pickOf(rand, [5, 10, 15, 20, 25, 30, 35, 40, 45, 50])
      const diff = (old * pct) / 100, end = old + diff
      return make(s, [
        `A price rises from $${old} to $${end}. Compute the percent increase (enter the number only).`,
        `Un precio sube de $${old} a $${end}. Calcula el porcentaje de aumento (escribe solo el número).`,
      ], n(pct), [
        `The increase is ${end} − ${old} = $${diff}. Divide by original $${old}: ${diff} ÷ ${old} = ${(pct / 100).toFixed(2)}, which is ${pct}%.`,
        `El aumento es ${end} − ${old} = $${diff}. Divide entre el original $${old}: ${diff} ÷ ${old} = ${(pct / 100).toFixed(2)}, que es ${pct}%.`,
      ])
    }
  }
}

function genCompound(rand: Rand = Math.random): Question {
  const s = 'compound-percentages'
  switch (int(rand, 0, 2)) {
    case 0: {
      const base = int(rand, 1, 9) * 100, p = pickOf(rand, [10, 20, 30, 40, 50]), q = pickOf(rand, [10, 20, 30, 40])
      const m1 = (100 + p) / 100, m2 = (100 - q) / 100, comb = ((100 + p) * (100 - q)) / 10000
      const ans = (base / 100) * ((100 + p) / 10) * ((100 - q) / 10)
      return make(s, [
        `A $${base} price increases by ${p}% and then decreases by ${q}%. Find the final price, in dollars.`,
        `Un precio de $${base} sube un ${p}% y luego baja un ${q}%. Halla el precio final, en dólares.`,
      ], n(ans), [
        `Multiply the factors: ${m1.toFixed(2)} × ${m2.toFixed(2)} = ${comb.toFixed(2)}, so $${base} × ${comb.toFixed(2)} = $${ans}.`,
        `Multiplica los factores: ${m1.toFixed(2)} × ${m2.toFixed(2)} = ${comb.toFixed(2)}, así que $${base} × ${comb.toFixed(2)} = $${ans}.`,
      ])
    }
    case 1: {
      const base = int(rand, 1, 9) * 100, p = pickOf(rand, [10, 20, 30, 40]), q = pickOf(rand, [10, 20, 30, 40])
      const m1 = (100 - p) / 100, m2 = (100 - q) / 100, comb = ((100 - p) * (100 - q)) / 10000
      const ans = (base / 100) * ((100 - p) / 10) * ((100 - q) / 10)
      return make(s, [
        `A $${base} coat is discounted by ${p}% and then by an extra ${q}%. Find the final price, in dollars.`,
        `Un abrigo de $${base} baja un ${p}% y luego un ${q}% adicional. Halla el precio final, en dólares.`,
      ], n(ans), [
        `Chain the multipliers: ${m1.toFixed(2)} × ${m2.toFixed(2)} = ${comb.toFixed(2)}, so $${base} × ${comb.toFixed(2)} = $${ans}.`,
        `Encadena los factores: ${m1.toFixed(2)} × ${m2.toFixed(2)} = ${comb.toFixed(2)}, así que $${base} × ${comb.toFixed(2)} = $${ans}.`,
      ])
    }
    default: {
      const p = int(rand, 1, 9) * 100, r = pickOf(rand, [10, 20, 30, 50])
      const m = (100 + r) / 100, m2 = ((100 + r) * (100 + r)) / 10000
      const ans = (p / 100) * ((100 + r) / 10) * ((100 + r) / 10)
      return make(s, [
        `You invest $${p} at ${r}% annual compound interest. Find the balance, in dollars, after 2 years.`,
        `Inviertes $${p} al ${r}% de interés compuesto anual. Halla el saldo, en dólares, tras 2 años.`,
      ], n(ans), [
        `After 2 years, A = ${p}(${m.toFixed(2)})² = ${p} × ${m2.toFixed(2)} = $${ans}.`,
        `Tras 2 años, A = ${p}(${m.toFixed(2)})² = ${p} × ${m2.toFixed(2)} = $${ans}.`,
      ])
    }
  }
}

export const P16: Record<string, (rand?: Rand) => Question> = {
  'ratios-proportions': genRatios,
  'unit-conversions': genConversions,
  'percent-change': genPercentChange,
  'compound-percentages': genCompound,
}

/* ---------- Bilingual Math-History Sidebar Notes ---------- */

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

export const H16: Record<string, HistoryNote> = {
  '16.1': note(
    ['Cnidus & Athens · c. 390–337 BCE', 'Cnido y Atenas · c. 390–337 a. C.'],
    ['Eudoxus and the Greek Science of Ratios', 'Eudoxo y la ciencia griega de las razones'],
    ['Eudoxus of Cnidus', 'Eudoxo de Cnido'],
    [
      'Greek geometry hit a crisis when mathematicians discovered that a square’s diagonal and side share no whole-number ratio. Eudoxus of Cnidus rescued mathematics with a rigorous theory of proportions, later preserved in Book V of Euclid’s Elements, showing how to compare any two ratios by scaling multiples—laying the groundwork for proportional reasoning and real numbers.',
      'La geometría griega sufrió una crisis al descubrir que la diagonal y el lado de un cuadrado no tienen razón entera. Eudoxo de Cnido rescató las matemáticas con una teoría rigurosa de proporciones, conservada en el Libro V de los Elementos de Euclides, que enseñó a comparar cualquier par de razones escalando múltiplos y sentó la base del razonamiento proporcional.',
    ],
    ['Ratio & Proportion', 'Razón y proporción'],
    ['Latin ratio (“reckoning, calculation”) and pro- (“for”) + portio (“share, part”)', 'Del latín ratio («cuenta, cálculo») y pro- («según») + portio («parte, porción»)'],
    [
      'Eudoxus was also a pioneering astronomer who built the first geometric model of planetary motion using ratios of 27 rotating concentric spheres!',
      'Eudoxo también fue un astrónomo pionero que construyó el primer modelo geométrico del movimiento planetario usando razones de 27 esferas concéntricas giratorias.',
    ],
  ),
  '16.2': note(
    ['Lyon & Paris · 1670–1799', 'Lyon y París · 1670–1799'],
    ['How the Metric System Tamed Chaotic Local Measures', 'Cómo el sistema métrico domó las medidas locales'],
    ['Gabriel Mouton & French Academy scientists', 'Gabriel Mouton y científicos de la Academia Francesa'],
    [
      'Before the 1790s, France alone used hundreds of conflicting local units—an ell of cloth or a pint of grain changed size from town to town. Building on Lyon vicar Gabriel Mouton’s 1670 decimal proposal, French scientists defined the meter from Earth’s meridian and linked length, area, volume, and mass in powers of 10 so unit conversions became clean shifts of a decimal point.',
      'Antes de la década de 1790, solo en Francia existían cientos de unidades locales contradictorias: una vara de tela o una pinta cambiaban de un pueblo a otro. Siguiendo la propuesta decimal de 1670 del vicario Gabriel Mouton en Lyon, científicos franceses definieron el metro según el meridiano terrestre y enlazaron longitud, área, volumen y masa en potencias de 10 para convertir unidades con precisión.',
    ],
    ['Meter & Density', 'Metro y densidad'],
    ['Greek metron (“measure”) and Latin densus (“thick, closely packed”)', 'Del griego metron («medida») y del latín densus («espeso, apretado»)'],
    [
      'One liter was deliberately linked to water’s density: 1000 cm³ (1 liter) of pure water has a mass of almost exactly 1 kg (1000 g)!',
      'Un litro se vinculó a propósito con la densidad del agua: ¡1000 cm³ (1 litro) de agua pura tienen una masa de casi exactamente 1 kg (1000 g)!',
    ],
  ),
  '16.3': note(
    ['Rome · c. 10 BCE & Italy · 1425–1650', 'Roma · c. 10 a. C. e Italia · 1425–1650'],
    ['From Roman Per Centum Taxes to the Modern % Sign', 'De los impuestos per centum de Roma al signo % moderno'],
    ['Emperor Augustus & Italian Renaissance scribes', 'El emperador Augusto y escribas del Renacimiento italiano'],
    [
      'Long before decimal points existed, Roman tax collectors calculated levies in hundredths—such as Emperor Augustus’s 1/100 auction tax—expressing rates per centum (“by the hundred”). During the 1400s, Italian merchants shortened per cento to a handwritten p and c with a small loop above; over two centuries, fast scribes fused the loop and bar into today’s % symbol.',
      'Mucho antes de que existiera el punto decimal, los recaudadores romanos calculaban impuestos en centésimas —como el impuesto de subastas de 1/100 del emperador Augusto— expresando tasas per centum («por cada cien»). En los años 1400, mercaderes italianos abreviaron per cento con una p y una c con un pequeño lazo; durante dos siglos, los escribas fundieron ese trazo en el símbolo % actual.',
    ],
    ['Percent', 'Porcentaje'],
    ['Latin per (“by, for each”) + centum (“one hundred”)', 'Del latín per («por cada») + centum («cien»)'],
    [
      'A 1425 Italian manuscript shows an early ancestor of % drawn with a horizontal bar between two tiny loops—the bar only tilted diagonally in the 1600s!',
      'Un manuscrito italiano de 1425 muestra un ancestro de % con una barra horizontal entre dos lazos pequeños: ¡la barra solo se inclinó en diagonal en los años 1600!',
    ],
  ),
  '16.4': note(
    ['Venice · 1494 & Basel · 1683', 'Venecia · 1494 y Basilea · 1683'],
    ['How Renaissance Bankers Discovered Compounding Multipliers', 'Cómo los banqueros del Renacimiento descubrieron el interés compuesto'],
    ['Luca Pacioli & Jacob Bernoulli', 'Luca Pacioli y Jacob Bernoulli'],
    [
      'In his 1494 Venetian textbook Summa, friar Luca Pacioli gave merchants practical tables for compounding multipliers and introduced the famous Rule of 72 to estimate how fast invested money doubles. Nearly two centuries later, Swiss mathematician Jacob Bernoulli studied what happens when interest compounds more and more frequently each year, uncovering the growth limit constant e ≈ 2.72.',
      'En su tratado veneciano Summa de 1494, el fraile Luca Pacioli ofreció a los mercaderes tablas prácticas de multiplicadores compuestos e introdujo la célebre regla del 72 para estimar cuán rápido se duplica un capital. Casi dos siglos después, el suizo Jacob Bernoulli estudió qué ocurre al capitalizar intereses cada vez más seguido cada año y descubrió la constante límite e ≈ 2.72.',
    ],
    ['Compound & Interest', 'Compuesto e interés'],
    ['Latin com- (“together”) + ponere (“place”) and interesse (“make a difference, yield”)', 'Del latín com- («junto») + ponere («poner») e interesse («importar, rendir diferencia»)'],
    [
      'Pacioli’s 1494 Rule of 72 still works today: dividing 72 by an annual interest rate (like 72 ÷ 8 = 9 years at 8%) closely estimates doubling time!',
      'La regla del 72 de Pacioli de 1494 sigue vigente hoy: dividir 72 entre una tasa anual (como 72 ÷ 8 = 9 años al 8%) estima muy bien el tiempo de duplicación.',
    ],
  ),
}
