// Unit 9: lessons 9.x. Spec: docs/NEXT-COURSE-PLAN.md section 5; format: docs/AUTHORING.md.
import { L, type Example, type LText, type Lesson, type Question, type Scene, type Unit } from '../../../types'
import type { Rand } from '../../../assessmentLogic'
import { quiz } from './kit'
import { int, nonZero, n, par, make } from '../practiceKit'

const SUP: Record<string, string> = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' }
const SUB: Record<string, string> = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' }
const sup = (v: number) => [...String(v)].map(c => SUP[c]).join('')
const sub = (v: number) => [...String(v)].map(c => SUB[c]).join('')
const range = (from: number, to: number) => Array.from({ length: Math.abs(to - from) + 1 }, (_, i) => from + (to < from ? -i : i))
const lit = (at?: number) => (at === undefined ? {} : { focus: { row: at } })

/* ---------- Pictures for the worked examples ---------- */

/** Powers of 2 from 2³ down to 2⁻³: each row halves. `at` lights a row. */
const halving = (at?: number, label?: LText): Scene => ({
  kind: 'table', head: ['n', '2ⁿ'], rows: range(3, -3).map(k => [n(k), k < 0 ? `1/${2 ** -k}` : String(2 ** k)]),
  diffs: [{ label: L('each row down', 'cada fila hacia abajo'), values: Array(6).fill('÷2') }], ...lit(at), ...(label && { label }),
})
/** Powers of 10 from 10^from down to 10^to: each row divides by 10. */
const tens = (from: number, to: number, at?: number, label?: LText): Scene => ({
  kind: 'table', head: ['10ⁿ', L('value', 'valor')], rows: range(from, to).map(k => [`10${sup(k)}`, k < 0 ? `0.${'0'.repeat(-k - 1)}1` : String(10 ** k)]),
  diffs: [{ label: L('each row down', 'cada fila hacia abajo'), values: Array(from - to).fill('÷10') }], ...lit(at), ...(label && { label }),
})
/** nn = s² + s unit squares: an s × s square plus a strip of s along its side (lit); the strip and corner that would make
    an (s + 1) × (s + 1) square are missing. */
function squares(nn: number, label: LText): Scene {
  const s = Math.floor(Math.sqrt(nn)) // shortcut: draws exactly only when nn − s² = s (20 and 30 here)
  return { kind: 'area', rows: [String(s), '1'], cols: [String(s), '1'], cells: [[String(s * s), String(s)], [String(s), '1']], focus: [[0, 1]], missing: [[1, 0], [1, 1]], label }
}
/** A table of x against y, with the ratio between consecutive y values. */
const ratioTable = (head: LText[], xs: number[], ys: number[], ratio: string, at?: number, label?: LText): Scene => ({
  kind: 'table', head, rows: xs.map((x, i) => [String(x), String(ys[i])]),
  diffs: [{ label: L('ratio', 'cociente'), values: ys.slice(1).map(() => ratio) }], ...lit(at), ...(label && { label }),
})
const seqTable = (terms: number[], ratio: string, at?: number, label?: LText): Scene => ratioTable([L('term n', 'término n'), L('value aₙ', 'valor aₙ')], range(1, terms.length), terms, ratio, at, label)

/* ---------- 9.1 ---------- */
const EXPONENTS: Example[] = [
  {
    title: L('Simplify x⁵ · x⁻³', 'Simplifica x⁵ · x⁻³'),
    start: 'x⁵ · x⁻³',
    scene: halving(undefined, L('Powers of 2: each row down halves the value, and the pattern carries on below 2⁰ = 1.', 'Potencias de 2: cada fila hacia abajo divide el valor entre 2, y el patrón sigue por debajo de 2⁰ = 1.')),
    steps: [
      {
        op: 'rewrite', do: L('Write x⁻³ as one over x³', 'Escribe x⁻³ como uno entre x³'), focus: 'x⁻³', math: 'x⁵ ÷ x³',
        why: L('A negative exponent means one over: x⁻³ = 1/x³, and multiplying by 1/x³ is the same as dividing by x³.', 'Un exponente negativo significa «uno entre»: x⁻³ = 1/x³, y multiplicar por 1/x³ es lo mismo que dividir entre x³.'),
        scene: halving(6, L('With x = 2: three rows below 2⁰ = 1 is 2⁻³ = 1/8, which is 1 over 2³.', 'Con x = 2: tres filas por debajo de 2⁰ = 1 está 2⁻³ = 1/8, que es 1 entre 2³.')),
        alts: [
          { do: L('Write x⁻³ as −x³', 'Escribe x⁻³ como −x³'), why: L('A minus sign in the exponent does not make the number negative: 2⁻³ is 1/8, a small positive number, not −8.', 'El signo menos del exponente no hace negativo el número: 2⁻³ es 1/8, un número positivo pequeño, no −8.') },
          { do: L('Flip both powers: 1/x⁵ · 1/x³', 'Invierte las dos potencias: 1/x⁵ · 1/x³'), why: L('Only x⁻³ has a negative exponent. The positive power x⁵ stays in the numerator, giving x⁵ ÷ x³.', 'Solo x⁻³ tiene exponente negativo. La potencia positiva x⁵ se queda en el numerador y da x⁵ ÷ x³.') },
        ],
      },
      {
        op: 'evaluate', do: L('Cancel three factors of x: 5 − 3 = 2', 'Cancela tres factores x: 5 − 3 = 2'), focus: 'x⁵ ÷ x³', math: 'x²',
        why: L('x⁵ is five factors of x, and dividing by x³ cancels three of them. It is the product rule at work: 5 + (−3) = 2.', 'x⁵ son cinco factores x, y dividir entre x³ cancela tres. Es la regla del producto: 5 + (−3) = 2.'),
        alts: [
          { do: L('Multiply the exponents: x⁻¹⁵', 'Multiplica los exponentes: x⁻¹⁵'), why: L('Multiplying exponents is the rule for a power of a power, such as (x⁵)⁻³. Here two powers are multiplied, so the exponents add.', 'Multiplicar los exponentes es la regla de una potencia de una potencia, como (x⁵)⁻³. Aquí se multiplican dos potencias, así que los exponentes se suman.') },
          { do: L('Divide the exponents: 5 ÷ 3', 'Divide los exponentes: 5 ÷ 3'), why: L('Dividing powers of the same base subtracts the exponents: x⁵ ÷ x³ = x⁵⁻³.', 'Al dividir potencias de la misma base se restan los exponentes: x⁵ ÷ x³ = x⁵⁻³.') },
        ],
      },
    ],
    check: { math: '2⁵ · 2⁻³ = 32 ÷ 8 = 2²', why: L('Try x = 2: 2⁵ = 32 and 2⁻³ = 1/8, so the product is 32 ÷ 8 = 4, which is 2².', 'Prueba con x = 2: 2⁵ = 32 y 2⁻³ = 1/8, así que el producto es 32 ÷ 8 = 4, que es 2².') },
    answer: L('x²', 'x²'),
  },
  {
    title: L('Write 0.00072 in scientific notation', 'Escribe 0.00072 en notación científica'),
    start: '0.00072',
    scene: tens(0, -4),
    steps: [
      {
        op: 'rewrite', do: L('Move the point 4 places right, to 7.2', 'Mueve el punto 4 lugares a la derecha, hasta 7.2'), focus: '0.00072', math: '7.2 ÷ 10⁴',
        why: L('The front number must be from 1 up to 10. Moving the point 4 places right multiplies by 10⁴, so divide by 10⁴ to keep the value.', 'El número de delante debe estar entre 1 y 10. Mover el punto 4 lugares a la derecha multiplica por 10⁴, así que divide entre 10⁴ para conservar el valor.'),
        alts: [
          { do: L('Move the point 5 places right, to 72', 'Mueve el punto 5 lugares a la derecha, hasta 72'), why: L('72 ÷ 10⁵ has the right value, but 72 is not between 1 and 10. Stop just after the first nonzero digit: 7.2.', '72 ÷ 10⁵ tiene el valor correcto, pero 72 no está entre 1 y 10. Detente justo después de la primera cifra distinta de cero: 7.2.') },
          { do: L('Move the point 4 places left', 'Mueve el punto 4 lugares a la izquierda'), why: L('Moving left makes the number smaller still. Move towards the first nonzero digit, which is to the right.', 'Moverlo a la izquierda hace el número aún más pequeño. Muévelo hacia la primera cifra distinta de cero, que está a la derecha.') },
        ],
      },
      {
        op: 'rewrite', do: L('Write ÷ 10⁴ as × 10⁻⁴', 'Escribe ÷ 10⁴ como × 10⁻⁴'), focus: '÷ 10⁴', math: '7.2 × 10⁻⁴',
        why: L('Dividing by 10⁴ is multiplying by 1/10⁴, and 1/10⁴ = 10⁻⁴.', 'Dividir entre 10⁴ es multiplicar por 1/10⁴, y 1/10⁴ = 10⁻⁴.'),
        scene: tens(0, -4, 4, L('Four rows below 10⁰ = 1 is 10⁻⁴ = 0.0001.', 'Cuatro filas por debajo de 10⁰ = 1 está 10⁻⁴ = 0.0001.')),
        alts: [
          { do: L('Write it as × 10⁴', 'Escríbelo como × 10⁴'), why: L('7.2 × 10⁴ is 72000, a large number. A number below 1 needs a negative power of 10.', '7.2 × 10⁴ es 72000, un número grande. Un número menor que 1 necesita una potencia de 10 negativa.') },
          { do: L('Write it as −7.2 × 10⁴', 'Escríbelo como −7.2 × 10⁴'), why: L('The minus sign belongs in the exponent, not in front of 7.2. The original number 0.00072 is positive, just smaller than 1.', 'El signo menos va en el exponente, no delante de 7.2. El número original 0.00072 es positivo, solo que menor que 1.') },
        ],
      },
    ],
    check: { math: '7.2 × 0.0001 = 0.00072', why: L('10⁻⁴ = 0.0001, and multiplying 7.2 by 0.0001 moves the point back 4 places to the left.', '10⁻⁴ = 0.0001, y multiplicar 7.2 por 0.0001 devuelve el punto 4 lugares a la izquierda.') },
    answer: L('7.2 × 10⁻⁴', '7.2 × 10⁻⁴'),
  },
  {
    title: L('Multiply (2 × 10³)(4 × 10⁻⁵)', 'Multiplica (2 × 10³)(4 × 10⁻⁵)'),
    start: '(2 × 10³)(4 × 10⁻⁵)',
    scene: tens(3, -2),
    steps: [
      {
        op: 'rewrite', do: L('Group the front numbers and the powers of 10', 'Agrupa los números de delante y las potencias de 10'), focus: '(2 × 10³)(4 × 10⁻⁵)', math: '(2 × 4) × (10³ × 10⁻⁵)',
        why: L('Everything here is multiplied, and the factors of a product can be taken in any order.', 'Aquí todo se multiplica, y los factores de un producto se pueden tomar en cualquier orden.'),
        alts: [
          { do: L('Add the front numbers: 2 + 4', 'Suma los números de delante: 2 + 4'), why: L('The brackets are multiplied, so the front numbers multiply: 2 × 4, not 2 + 4.', 'Los paréntesis se multiplican, así que los números de delante también: 2 × 4, no 2 + 4.') },
          { do: L('Distribute 2 to both 4 and 10⁻⁵', 'Distribuye el 2 entre 4 y 10⁻⁵'), why: L('Distribution applies over addition, not multiplication. Inside (2 × 10³)(4 × 10⁻⁵) every piece is already multiplied, so just regroup the factors.', 'La distributiva se aplica sobre sumas, no sobre multiplicaciones. En (2 × 10³)(4 × 10⁻⁵) todo ya se multiplica, así que solo reagrupa los factores.') },
        ],
      },
      {
        op: 'evaluate', do: L('Multiply the front numbers: 2 × 4 = 8', 'Multiplica los números de delante: 2 × 4 = 8'), focus: '(2 × 4)', math: '8 × (10³ × 10⁻⁵)',
        why: L('They make the new front number, and 8 is already between 1 and 10.', 'Forman el nuevo número de delante, y 8 ya está entre 1 y 10.'),
        alts: [
          { do: L('Multiply 2 × 10³ first', 'Multiplica primero 2 × 10³'), why: L('That gives 2000 and loses the scientific form. Keep the front numbers together and the powers of 10 together.', 'Eso da 2000 y pierde la forma científica. Mantén juntos los números de delante y juntas las potencias de 10.') },
          { do: L('Multiply the bases of 10 too: 100', 'Multiplica también las bases 10: 100'), why: L('When multiplying powers with the same base, keep the base 10 unchanged and add the exponents — never multiply 10 × 10 to get 100.', 'Al multiplicar potencias de igual base, mantén la base 10 sin cambios y suma los exponentes; nunca multipliques 10 × 10 para obtener 100.') },
        ],
      },
      {
        op: 'evaluate', do: L('Add the exponents: 3 + (−5) = −2', 'Suma los exponentes: 3 + (−5) = −2'), focus: '(10³ × 10⁻⁵)', math: '8 × 10⁻²',
        why: L('Multiplying powers of the same base adds the exponents.', 'Al multiplicar potencias de la misma base se suman los exponentes.'),
        scene: tens(3, -2, 5, L('From 10³, multiplying by 10⁻⁵ moves five rows down, to 10⁻².', 'Desde 10³, multiplicar por 10⁻⁵ baja cinco filas, hasta 10⁻².')),
        alts: [
          { do: L('Multiply the exponents: 10⁻¹⁵', 'Multiplica los exponentes: 10⁻¹⁵'), why: L('Multiplying exponents is for a power of a power, (10³)⁻⁵. A product of two powers adds them.', 'Multiplicar los exponentes es para una potencia de una potencia, (10³)⁻⁵. Un producto de dos potencias los suma.') },
          { do: L('Ignore the minus sign: 3 + 5 = 8', 'Ignora el signo menos: 3 + 5 = 8'), why: L('The second exponent is −5, not +5, so adding gives 3 + (−5) = −2, giving 8 × 10⁻² instead of 8 × 10⁸.', 'El segundo exponente es −5, no +5, así que al sumar da 3 + (−5) = −2 y queda 8 × 10⁻² en lugar de 8 × 10⁸.') },
        ],
      },
    ],
    check: { math: '0.08 = 2000 × 0.00004', why: L('As ordinary numbers, 2 × 10³ is 2000 and 4 × 10⁻⁵ is 0.00004. Their product is 0.08, and 8 × 10⁻² = 8 × 0.01 = 0.08 too.', 'Sin potencias, 2 × 10³ es 2000 y 4 × 10⁻⁵ es 0.00004. Su producto es 0.08, y 8 × 10⁻² = 8 × 0.01 = 0.08 también.') },
    answer: L('8 × 10⁻²', '8 × 10⁻²'),
  },
]
const EXPONENTS_FIGURE: Lesson['figure'] = {
  scene: { kind: 'flow', focus: 3, nodes: [
    { label: '2³', value: '8' }, { label: '2²', value: '8 ÷ 2 = 4' }, { label: '2¹', value: '4 ÷ 2 = 2' },
    { label: '2⁰', value: '2 ÷ 2 = 1' }, { label: '2⁻¹', value: '1 ÷ 2 = 1/2' }, { label: '2⁻²', value: '1/2 ÷ 2 = 1/4' },
  ] },
  caption: L('Read down the list: each time the exponent drops by 1, the value halves. That is why 2⁰ = 1, and why a negative exponent gives a fraction, not a negative number.', 'Lee la lista hacia abajo: cada vez que el exponente baja 1, el valor se reduce a la mitad. Por eso 2⁰ = 1, y por eso un exponente negativo da una fracción, no un número negativo.'),
}

/* ---------- 9.2 ---------- */
const TWO_SQUARES = (label: LText, on = false): Scene => ({ kind: 'area', rows: ['6'], cols: ['6', '6'], cells: [['36', '36']], ...(on && { focus: [[0, 0]] as [number, number][] }), label })
const RADICALS: Example[] = [
  {
    title: L('Simplify √72', 'Simplifica √72'),
    start: '√72',
    steps: [
      {
        op: 'rewrite', do: L('Split 72 as 36 · 2', 'Descompón 72 como 36 · 2'), focus: '72', math: '√(36 · 2)',
        why: L('36 = 6² is the largest perfect square that divides 72, so taking it out leaves the smallest number under the root.', '36 = 6² es el mayor cuadrado perfecto que divide a 72, así que sacarlo deja el menor número posible bajo la raíz.'),
        scene: TWO_SQUARES(L('72 = 2 · 36: two 6 by 6 squares side by side.', '72 = 2 · 36: dos cuadrados de 6 por 6, uno junto al otro.')),
        alts: [
          { do: L('Split 72 as 4 · 18', 'Descompón 72 como 4 · 18'), why: L('4 is a square factor, but not the largest. 2√18 still has 9 inside 18, so you would have to simplify again.', '4 es un factor cuadrado, pero no el mayor. 2√18 aún tiene un 9 dentro del 18, así que habría que simplificar otra vez.') },
          { do: L('Split 72 as 70 + 2', 'Descompón 72 como 70 + 2'), why: L('A root does not split over a sum: √(70 + 2) is not √70 + √2. Split 72 into a product.', 'Una raíz no se reparte en una suma: √(70 + 2) no es √70 + √2. Descompón 72 en un producto.') },
        ],
      },
      {
        op: 'rewrite', do: L('Split the root: √36 · √2', 'Separa la raíz: √36 · √2'), focus: '√(36 · 2)', math: '√36 · √2',
        why: L('The root of a product is the product of the roots: √(xy) = √x·√y.', 'La raíz de un producto es el producto de las raíces: √(xy) = √x·√y.'),
        alts: [
          { do: L('Write √36 + √2', 'Escribe √36 + √2'), why: L('Under the root, 36 and 2 are multiplied, so their roots multiply too. Adding them gives a different number.', 'Bajo la raíz, 36 y 2 se multiplican, así que sus raíces también. Sumarlas da otro número.') },
          { do: L('Drop the root on 2: √36 · 2', 'Quita la raíz al 2: √36 · 2'), why: L('Both factors started inside the radical, so both keep their square root: √(36 · 2) = √36 · √2, not √36 · 2.', 'Ambos factores estaban dentro del radical, así que los dos conservan su raíz cuadrada: √(36 · 2) = √36 · √2, no √36 · 2.') },
        ],
      },
      {
        op: 'evaluate', do: L('Evaluate √36 = 6', 'Calcula √36 = 6'), focus: '√36', math: '6√2',
        why: L('6² = 36, so the square root of 36 is 6. The √2 cannot be simplified, so it stays.', '6² = 36, así que la raíz cuadrada de 36 es 6. La √2 no se puede simplificar, así que se queda.'),
        scene: TWO_SQUARES(L('Each square has side √36 = 6: the 6 comes out of the root, and √2 stays inside.', 'Cada cuadrado tiene lado √36 = 6: el 6 sale de la raíz y √2 se queda dentro.'), true),
        alts: [
          { do: L('Bring out 36: 36√2', 'Saca 36: 36√2'), why: L('36 is the area of the square. What comes out of the root is its side, √36 = 6.', '36 es el área del cuadrado. Lo que sale de la raíz es su lado, √36 = 6.') },
          { do: L('Halve 36: 18√2', 'Divide 36 entre 2: 18√2'), why: L('A square root is not a half: √36 = 6, because 6 × 6 = 36.', 'Una raíz cuadrada no es una mitad: √36 = 6, porque 6 × 6 = 36.') },
        ],
      },
    ],
    check: { math: '(6√2)² = 36 · 2 = 72', why: L('Square the answer: 6² = 36 and (√2)² = 2, so (6√2)² = 72, the number you started with.', 'Eleva la respuesta al cuadrado: 6² = 36 y (√2)² = 2, así que (6√2)² = 72, el número del principio.') },
    answer: L('6√2', '6√2'),
  },
  {
    title: L('Estimate √30', 'Estima √30'),
    start: '√30',
    steps: [
      {
        op: 'evaluate', do: L('Find the perfect squares on either side of 30', 'Busca los cuadrados perfectos a cada lado de 30'), focus: '30', math: '25 < 30 < 36',
        why: L('5² = 25 and 6² = 36 are the perfect squares just below and just above 30.', '5² = 25 y 6² = 36 son los cuadrados perfectos justo por debajo y justo por encima de 30.'),
        scene: squares(30, L('30 unit squares: 25 make a 5 × 5 square, and the 5 left over are not enough for a 6 × 6 square, which needs 36.', '30 cuadrados unidad: 25 forman un cuadrado de 5 × 5, y los 5 que sobran no bastan para uno de 6 × 6, que necesita 36.')),
        alts: [
          { do: L('Halve 30: √30 = 15', 'Divide 30 entre 2: √30 = 15'), why: L('A square root is not a half: 15 × 15 = 225, far more than 30.', 'Una raíz cuadrada no es una mitad: 15 × 15 = 225, mucho más que 30.') },
          { do: L('Pick 29 and 31 on either side of 30', 'Elige 29 y 31 a cada lado de 30'), why: L('29 and 31 are not perfect squares, so their roots are not whole numbers. Use 25 = 5² and 36 = 6² instead.', '29 y 31 no son cuadrados perfectos, así que sus raíces no son enteras. Usa mejor 25 = 5² y 36 = 6².') },
        ],
      },
      {
        op: 'evaluate', do: L('Take square roots: 5 < √30 < 6', 'Saca raíces cuadradas: 5 < √30 < 6'), focus: '25 < 30 < 36', math: '5 < √30 < 6',
        why: L('A bigger number has a bigger square root, so √30 lies between √25 = 5 and √36 = 6.', 'Un número mayor tiene una raíz cuadrada mayor, así que √30 está entre √25 = 5 y √36 = 6.'),
        alts: [
          { do: L('Say √30 is between 25 and 36', 'Di que √30 está entre 25 y 36'), why: L('25 and 36 are the squares. Their roots, 5 and 6, are the bounds for √30.', '25 y 36 son los cuadrados. Sus raíces, 5 y 6, son los límites de √30.') },
          { do: L('Square 30 to compare: 900', 'Eleva 30 al cuadrado para comparar: 900'), why: L('Squaring 30 moves in the opposite direction: we want the number whose square is 30, so take the square root of 25, 30, and 36.', 'Elevar 30 al cuadrado va en sentido contrario: buscamos el número cuyo cuadrado es 30, así que saca la raíz cuadrada de 25, 30 y 36.') },
        ],
      },
      {
        op: 'evaluate', do: L('Test 5.5: 5.5² = 30.25', 'Prueba con 5.5: 5.5² = 30.25'), focus: '5 < √30 < 6', math: '√30 ≈ 5.48',
        why: L('5.5² = 30.25 is just over 30, so √30 is a little under 5.5, nearer to 5 than to 6.', '5.5² = 30.25 se pasa un poco de 30, así que √30 es algo menor que 5.5, más cerca de 5 que de 6.'),
        alts: [
          { do: L('Call it √30 = 5', 'Di que √30 = 5'), why: L('5² = 25, not 30. √30 is irrational: its decimals never end, and it is about 5.48.', '5² = 25, no 30. √30 es irracional: sus decimales no terminan nunca, y vale aproximadamente 5.48.') },
          { do: L('Round up to 5.6 because 30 is near 36', 'Redondea a 5.6 porque 30 está cerca de 36'), why: L('Check by squaring: 5.6² = 31.36 is well above 30, whereas 5.5² = 30.25 shows √30 is just below 5.5.', 'Comprueba elevando al cuadrado: 5.6² = 31.36 supera bastante a 30, mientras que 5.5² = 30.25 muestra que √30 está justo por debajo de 5.5.') },
        ],
      },
    ],
    check: { math: '5.48² ≈ 30.03', why: L('5.48 × 5.48 = 30.03 to two decimal places, very close to 30.', '5.48 × 5.48 = 30.03 con dos decimales, muy cerca de 30.') },
    answer: L('√30 ≈ 5.48, between 5 and 6', '√30 ≈ 5.48, entre 5 y 6'),
  },
  {
    title: L('Simplify 2√3 + 5√3', 'Simplifica 2√3 + 5√3'),
    start: '2√3 + 5√3',
    scene: { kind: 'bar', bars: [{ parts: [{ label: '2√3', size: 2 }, { label: '5√3', size: 5 }] }], label: L('Measure in lengths of √3: 2 of them, then 5 more.', 'Mide en longitudes de √3: 2, y luego 5 más.') },
    steps: [
      {
        op: 'factor', do: L('Take out the common √3', 'Saca el factor común √3'), focus: '2√3 + 5√3', math: '(2 + 5)√3',
        why: L('Both terms are a number times √3, so √3 is a common factor, just as x is in 2x + 5x.', 'Los dos términos son un número por √3, así que √3 es un factor común, igual que x en 2x + 5x.'),
        alts: [
          { do: L('Add the roots: 7√6', 'Suma las raíces: 7√6'), why: L('√3 is what is being counted, like x in 2x + 5x, so it stays √3. √3 + √3 is 2√3, not √6.', '√3 es lo que se cuenta, como x en 2x + 5x, así que se queda como √3. √3 + √3 es 2√3, no √6.') },
          { do: L('Combine everything into √(2·3 + 5·3)', 'Junta todo en √(2·3 + 5·3)'), why: L('The numbers 2 and 5 sit outside the radical, not under it. Factor out the common √3 instead of pulling 2 and 5 inside.', 'Los números 2 y 5 están fuera del radical, no dentro. Saca el factor común √3 en vez de meter 2 y 5 bajo la raíz.') },
        ],
      },
      {
        op: 'evaluate', do: L('Add 2 + 5 = 7', 'Suma 2 + 5 = 7'), focus: '2 + 5', math: '7√3',
        why: L('Two of them plus five of them is seven of them.', 'Dos de ellas más cinco de ellas son siete.'),
        scene: { kind: 'bar', bars: [{ parts: [{ label: '2√3', size: 2 }, { label: '5√3', size: 5 }] }], total: { size: 7, label: '7√3' }, label: L('Together they are 7 lengths of √3.', 'Juntas son 7 longitudes de √3.') },
        alts: [
          { do: L('Multiply 2 × 5 = 10', 'Multiplica 2 × 5 = 10'), why: L('The terms are added, so their counts add: 2 + 5, not 2 × 5.', 'Los términos se suman, así que sus cantidades se suman: 2 + 5, no 2 × 5.') },
          { do: L('Drop the √3 and write 7', 'Quita √3 y escribe 7'), why: L('Adding 2 + 5 counts how many lengths of √3 there are; the unit √3 stays attached to give 7√3.', 'Sumar 2 + 5 cuenta cuántas longitudes de √3 hay; la unidad √3 sigue multiplicando para dar 7√3.') },
        ],
      },
    ],
    check: { math: '3.46 + 8.66 = 12.12 ≈ 7√3', why: L('With √3 ≈ 1.732, 2√3 ≈ 3.46 and 5√3 ≈ 8.66 add up to 12.12, and 7√3 ≈ 12.12 too.', 'Con √3 ≈ 1.732, 2√3 ≈ 3.46 y 5√3 ≈ 8.66 suman 12.12, y 7√3 ≈ 12.12 también.') },
    answer: L('7√3', '7√3'),
  },
]
const RADICALS_FIGURE: Lesson['figure'] = {
  scene: squares(20, L('20 unit squares: a 4 × 4 square uses 16, and the 4 left over cannot finish a 5 × 5 square.', '20 cuadrados unidad: un cuadrado de 4 × 4 usa 16, y los 4 que sobran no completan uno de 5 × 5.')),
  caption: L('A square of area 20 is bigger than the 4 × 4 square (16) and smaller than the 5 × 5 square (25), so its side, √20, is between 4 and 5.', 'Un cuadrado de área 20 es mayor que el de 4 × 4 (16) y menor que el de 5 × 5 (25), así que su lado, √20, está entre 4 y 5.'),
}

/* ---------- 9.3 ---------- */
const YEAR_VALUE = [L('year t', 'año t'), L('value V', 'valor V')]
const EXPONENTIAL: Example[] = [
  {
    title: L('A $20,000 car loses 15% of its value a year. What is it worth after 2 years?', 'Un auto de $20,000 pierde el 15% de su valor al año. ¿Cuánto vale al cabo de 2 años?'),
    start: 'V = 20000·bᵗ',
    steps: [
      {
        op: 'rewrite', do: L('Find the factor: 100% − 15% = 85%', 'Halla el factor: 100% − 15% = 85%'), focus: 'b', math: 'V = 20000·0.85ᵗ',
        why: L('Losing 15% a year keeps 85% of the value each year, so b = 0.85.', 'Perder un 15% al año conserva el 85% del valor cada año, así que b = 0.85.'),
        alts: [
          { do: L('Use b = 0.15', 'Usa b = 0.15'), why: L('0.15 is the part that is lost. The factor is the part that stays: 0.85.', '0.15 es la parte que se pierde. El factor es la parte que se queda: 0.85.') },
          { do: L('Use b = 1.15', 'Usa b = 1.15'), why: L('A factor above 1 means growth. A loss keeps less than 100%, so b is below 1.', 'Un factor mayor que 1 indica crecimiento. Una pérdida conserva menos del 100%, así que b es menor que 1.') },
        ],
      },
      {
        op: 'substitute', do: L('Put in t = 2', 'Sustituye t = 2'), focus: '0.85ᵗ', math: 'V = 20000·0.85²',
        why: L('Two years means the factor is applied twice.', 'Dos años significa aplicar el factor dos veces.'),
        scene: ratioTable(YEAR_VALUE, [0, 1, 2], [20000, 17000, 14450], '×0.85', undefined, L('Year by year, the value is multiplied by 0.85.', 'Año tras año, el valor se multiplica por 0.85.')),
        alts: [
          { do: L('Multiply by 2: 20000·0.85·2', 'Multiplica por 2: 20000·0.85·2'), why: L('The years go in the exponent: two years is 0.85 × 0.85, not 0.85 × 2.', 'Los años van en el exponente: dos años son 0.85 × 0.85, no 0.85 × 2.') },
          { do: L('Put 2 in front: 2·20000·0.85', 'Pon 2 delante: 2·20000·0.85'), why: L('Multiplying the starting value by 2 doubles the car price instead of applying 0.85 twice. Substitute t = 2 into the exponent.', 'Multiplicar el valor inicial por 2 duplica el precio del auto en vez de aplicar 0.85 dos veces. Sustituye t = 2 en el exponente.') },
        ],
      },
      {
        op: 'evaluate', do: L('Square the factor: 0.85² = 0.7225', 'Eleva el factor al cuadrado: 0.85² = 0.7225'), focus: '0.85²', math: 'V = 20000·0.7225',
        why: L('The power comes before the multiplication. After two years the car keeps 72.25% of its value.', 'La potencia va antes que la multiplicación. Al cabo de dos años el auto conserva el 72.25% de su valor.'),
        alts: [
          { do: L('Take 30% off in one go: 0.70', 'Quita un 30% de golpe: 0.70'), why: L('The second 15% comes off the lower value, so two years keep 0.85 × 0.85 = 0.7225, a little more than 0.70.', 'El segundo 15% se descuenta del valor ya rebajado, así que en dos años se conserva 0.85 × 0.85 = 0.7225, algo más que 0.70.') },
          { do: L('Multiply 20000 × 0.85 first, then square', 'Multiplica primero 20000 × 0.85 y luego eleva al cuadrado'), why: L('The exponent 2 belongs only to 0.85, not to 20000. Squaring 17000 would give 289000000, far too large.', 'El exponente 2 afecta solo a 0.85, no a 20000. Elevar 17000 al cuadrado daría 289000000, demasiado grande.') },
        ],
      },
      {
        op: 'evaluate', do: L('Multiply: 20000 × 0.7225 = 14450', 'Multiplica: 20000 × 0.7225 = 14450'), focus: '20000·0.7225', math: 'V = 14450',
        why: L('72.25% of the starting $20,000 is what is left.', 'Lo que queda es el 72.25% de los $20,000 iniciales.'),
        scene: { kind: 'plane', x: [-1, 6], y: [0, 24000], yScale: 4000, fns: [{ f: { type: 'exp', a: 20000, b: 0.85 }, label: 'V = 20000·0.85ᵗ' }],
          points: [{ x: 0, y: 20000, tone: 'accent2' }, { x: 1, y: 17000, tone: 'accent2' }, { x: 2, y: 14450, label: '(2, 14450)', tone: 'accent2' }] },
        alts: [
          { do: L('Subtract: 20000 − 0.7225', 'Resta: 20000 − 0.7225'), why: L('0.7225 is a factor, the share of the value that is kept, so it multiplies.', '0.7225 es un factor, la parte del valor que se conserva, así que multiplica.') },
          { do: L('Divide: 20000 ÷ 0.7225', 'Divide: 20000 ÷ 0.7225'), why: L('Dividing by 0.7225 makes the value go up to about 27682. To keep 72.25% of 20000, multiply by 0.7225.', 'Dividir entre 0.7225 sube el valor hasta cerca de 27682. Para conservar el 72.25% de 20000, multiplica por 0.7225.') },
        ],
      },
    ],
    check: { math: '17000 × 0.85 = 14450', why: L('Year by year: 15% of 20000 is 3000, which leaves 17000 after one year. A second year keeps 85% of that: 14450.', 'Año a año: el 15% de 20000 es 3000, así que tras un año quedan 17000. El segundo año conserva el 85% de eso: 14450.') },
    answer: L('$14,450 after 2 years', '$14,450 al cabo de 2 años'),
  },
  {
    title: L('300 bacteria triple every hour. How many are there after 3 hours?', '300 bacterias se triplican cada hora. ¿Cuántas hay al cabo de 3 horas?'),
    start: 'y = a·bˣ',
    steps: [
      {
        op: 'rewrite', do: L('Read a = 300 and b = 3', 'Lee a = 300 y b = 3'), focus: 'a·bˣ', math: 'y = 300·3ˣ',
        why: L('a is the starting amount, 300 bacteria, and b is the factor for each hour: tripling multiplies by 3.', 'a es la cantidad inicial, 300 bacterias, y b es el factor de cada hora: triplicar es multiplicar por 3.'),
        alts: [
          { do: L('Write y = 300 + 3x', 'Escribe y = 300 + 3x'), why: L('That adds 3 bacteria an hour. Tripling multiplies by 3 each hour, so x goes in the exponent.', 'Eso suma 3 bacterias por hora. Triplicar multiplica por 3 cada hora, así que x va en el exponente.') },
          { do: L('Read a = 3 and b = 300', 'Lee a = 3 y b = 300'), why: L('Swapped: a is the starting amount and b is the factor.', 'Al revés: a es la cantidad inicial y b es el factor.') },
        ],
      },
      {
        op: 'substitute', do: L('Put in x = 3', 'Sustituye x = 3'), focus: '3ˣ', math: 'y = 300·3³',
        why: L('Three hours means three factors of 3.', 'Tres horas significan tres factores 3.'),
        scene: ratioTable([L('hours x', 'horas x'), L('bacteria y', 'bacterias y')], [0, 1, 2, 3], [300, 900, 2700, 8100], '×3', 3, L('Each hour the count is multiplied by 3.', 'Cada hora la cantidad se multiplica por 3.')),
        alts: [
          { do: L('Multiply by 3 × 3 = 9', 'Multiplica por 3 × 3 = 9'), why: L('Three hours is three factors of 3: 3³ = 27, not 3 × 3.', 'Tres horas son tres factores 3: 3³ = 27, no 3 × 3.') },
          { do: L('Swap base and exponent: 300·x³', 'Intercambia base y exponente: 300·x³'), why: L('Here x = 3 is the number of hours, so replace x in the exponent to get 300·3³ rather than leaving x as the base.', 'Aquí x = 3 es el número de horas, así que sustituye x en el exponente para obtener 300·3³ en vez de dejar x como base.') },
        ],
      },
      {
        op: 'evaluate', do: L('Evaluate 3³ = 27, then 300 × 27', 'Calcula 3³ = 27 y luego 300 × 27'), focus: '300·3³', math: 'y = 8100',
        why: L('The power comes before the multiplication: 3³ = 27, and 300 × 27 = 8100.', 'La potencia va antes que la multiplicación: 3³ = 27, y 300 × 27 = 8100.'),
        alts: [
          { do: L('Multiply first: 900³', 'Multiplica primero: 900³'), why: L('The exponent belongs to the 3 only, so work out 3³ before multiplying by 300.', 'El exponente afecta solo al 3, así que calcula 3³ antes de multiplicar por 300.') },
          { do: L('Compute 3³ as 3 × 3 = 9', 'Calcula 3³ como 3 × 3 = 9'), why: L('3³ means three factors of 3 multiplied together: 3 × 3 × 3 = 27, not 3 × 3 = 9.', '3³ significa tres factores 3 multiplicados entre sí: 3 × 3 × 3 = 27, no 3 × 3 = 9.') },
        ],
      },
    ],
    check: { math: '300 · 3 · 3 · 3 = 8100', why: L('Hour by hour: 900 after one hour, 2700 after two and 8100 after three.', 'Hora a hora: 900 al cabo de una hora, 2700 al cabo de dos y 8100 al cabo de tres.') },
    answer: L('8,100 bacteria', '8,100 bacterias'),
  },
  {
    title: L('Find the rule for the table 5, 15, 45', 'Halla la regla de la tabla 5, 15, 45'),
    start: '5, 15, 45',
    scene: { kind: 'table', head: ['x', 'y'], rows: [['0', '5'], ['1', '15'], ['2', '45']] },
    steps: [
      {
        op: 'evaluate', do: L('Divide each y by the one before', 'Divide cada y entre la anterior'), focus: '5, 15, 45', math: '15 ÷ 5 = 3, 45 ÷ 15 = 3',
        why: L('The ratio is the same at each step, so the pattern is exponential with factor 3.', 'El cociente es el mismo en cada paso, así que el patrón es exponencial con factor 3.'),
        scene: { kind: 'table', head: ['x', 'y'], rows: [['0', '5'], ['1', '15'], ['2', '45']], focus: { col: 1 },
          diffs: [{ label: L('difference', 'diferencia'), values: ['+10', '+30'] }, { label: L('ratio', 'cociente'), values: ['×3', '×3'] }] },
        alts: [
          { do: L('Subtract: 15 − 5 = 10', 'Resta: 15 − 5 = 10'), why: L('The differences are 10 and then 30, not equal, so the pattern is not linear. Equal ratios point to exponential change.', 'Las diferencias son 10 y luego 30, no son iguales, así que el patrón no es lineal. Los cocientes iguales indican un cambio exponencial.') },
          { do: L('Divide the earlier y by the next: 5 ÷ 15', 'Divide la y anterior entre la siguiente: 5 ÷ 15'), why: L('That reverses the ratio to 1/3, which describes decay. Since y grows from 5 to 15 to 45, divide next by previous: 15 ÷ 5 = 3.', 'Eso invierte el cociente a 1/3, que describe decaimiento. Como y crece de 5 a 15 y a 45, divide el siguiente entre el anterior: 15 ÷ 5 = 3.') },
        ],
      },
      {
        op: 'rewrite', do: L('Write y = a·bˣ with a = 5 and b = 3', 'Escribe y = a·bˣ con a = 5 y b = 3'), math: 'y = 5·3ˣ',
        why: L('a is the value of y at x = 0, which is 5, and b is the ratio, 3.', 'a es el valor de y en x = 0, que es 5, y b es el cociente, 3.'),
        scene: { kind: 'plane', x: [-1, 3], y: [0, 50], yScale: 10, fns: [{ f: { type: 'exp', a: 5, b: 3 }, label: 'y = 5·3ˣ' }],
          points: [{ x: 0, y: 5, label: 'a = 5', tone: 'accent2' }, { x: 1, y: 15, tone: 'accent2' }, { x: 2, y: 45, tone: 'accent2' }] },
        alts: [
          { do: L('Write y = 3·5ˣ', 'Escribe y = 3·5ˣ'), why: L('Swapped: the starting value, 5, is a, and the ratio, 3, is b.', 'Al revés: el valor inicial, 5, es a, y el cociente, 3, es b.') },
          { do: L('Write y = 5 + 10x', 'Escribe y = 5 + 10x'), why: L('That gives 5, 15, 25: it adds 10 every time, but the table jumps by 30 next.', 'Eso da 5, 15, 25: suma 10 cada vez, pero la tabla salta 30 después.') },
        ],
      },
    ],
    check: { math: '5·3² = 5·9 = 45', why: L('At x = 2 the rule gives 45, the last value in the table.', 'En x = 2 la regla da 45, el último valor de la tabla.') },
    answer: L('y = 5·3ˣ: the ratio is 3', 'y = 5·3ˣ: el cociente es 3'),
  },
]
const EXPONENTIAL_FIGURE: Lesson['figure'] = {
  scene: { kind: 'plane', x: [-1, 5], y: [0, 800], yScale: 100,
    fns: [{ f: { type: 'line', m: 50, b: 100 }, label: 'y = 100 + 50x', tone: 'accent2' }, { f: { type: 'exp', a: 100, b: 1.5 }, label: 'y = 100·1.5ˣ' }],
    points: [{ x: 0, y: 100, tone: 'ink' }, { x: 1, y: 150, label: '(1, 150)', tone: 'ink' }] },
  caption: L('Both start at 100 and meet again at x = 1. After that the line keeps adding 50, while the curve multiplies by 1.5 and pulls away.', 'Las dos empiezan en 100 y vuelven a coincidir en x = 1. Después, la recta sigue sumando 50, mientras que la curva multiplica por 1.5 y se aleja.'),
}

/* ---------- 9.4 ---------- */
const TWO_LISTS = ['n', 'A', 'B']
const LISTS_ROWS = [['1', '2', '2'], ['2', '5', '6'], ['3', '8', '18'], ['4', '11', '54']]
const GEOMETRIC: Example[] = [
  {
    title: L('Find the eighth term of 5, 10, 20, …', 'Halla el octavo término de 5, 10, 20, …'),
    start: '5, 10, 20, …',
    steps: [
      {
        op: 'evaluate', do: L('Find the common ratio: 10 ÷ 5 = 2', 'Halla la razón común: 10 ÷ 5 = 2'), focus: '5, 10, 20', math: 'r = 2',
        why: L('Each term is 2 times the one before: 10 ÷ 5 = 2 and 20 ÷ 10 = 2.', 'Cada término es el doble del anterior: 10 ÷ 5 = 2 y 20 ÷ 10 = 2.'),
        scene: seqTable([5, 10, 20], '×2'),
        alts: [
          { do: L('Find the difference: 10 − 5 = 5', 'Halla la diferencia: 10 − 5 = 5'), why: L('The differences, 5 and then 10, are not constant, so the sequence is not arithmetic. The ratio, 2, is constant.', 'Las diferencias, 5 y luego 10, no son constantes, así que la sucesión no es aritmética. El cociente, 2, sí lo es.') },
          { do: L('Divide the first term by the second: 5 ÷ 10', 'Divide el primer término entre el segundo: 5 ÷ 10'), why: L('5 ÷ 10 = 1/2 would shrink the terms. Always divide a term by the one before it: 10 ÷ 5 = 2.', '5 ÷ 10 = 1/2 encogería los términos. Divide siempre un término entre el anterior: 10 ÷ 5 = 2.') },
        ],
      },
      {
        op: 'substitute', do: L('Use aₙ = a₁·rⁿ⁻¹ with n = 8', 'Usa aₙ = a₁·rⁿ⁻¹ con n = 8'), focus: 'r = 2', math: 'a₈ = 5·2⁷',
        why: L('From the first term to the eighth there are 7 steps, so 5 is multiplied by 2 seven times.', 'Del primer término al octavo hay 7 pasos, así que 5 se multiplica por 2 siete veces.'),
        alts: [
          { do: L('Use 5·2⁸', 'Usa 5·2⁸'), why: L('a₁ is already the first term, so term 8 is 7 steps away. 5·2⁸ = 1280 is the ninth term.', 'a₁ ya es el primer término, así que el término 8 está a 7 pasos. 5·2⁸ = 1280 es el noveno término.') },
          { do: L('Use 5 + 2·7', 'Usa 5 + 2·7'), why: L('That is an arithmetic rule that adds 2 seven times. In a geometric sequence the ratio 2 multiplies seven times: 5·2⁷.', 'Esa es una regla aritmética que suma 2 siete veces. En una sucesión geométrica la razón 2 multiplica siete veces: 5·2⁷.') },
        ],
      },
      {
        op: 'evaluate', do: L('Evaluate 2⁷ = 128, then 5 × 128', 'Calcula 2⁷ = 128 y luego 5 × 128'), focus: '5·2⁷', math: 'a₈ = 640',
        why: L('The power comes first: 2⁷ = 128, and 5 × 128 = 640.', 'La potencia va primero: 2⁷ = 128, y 5 × 128 = 640.'),
        scene: seqTable([5, 10, 20, 40, 80, 160, 320, 640], '×2', 7, L('Doubling seven times from 5 reaches 640.', 'Duplicando siete veces desde 5 se llega a 640.')),
        alts: [
          { do: L('Work out (5·2)⁷', 'Calcula (5·2)⁷'), why: L('The exponent belongs to the 2 only. (5·2)⁷ = 10⁷, ten million, is far too big.', 'El exponente afecta solo al 2. (5·2)⁷ = 10⁷, diez millones, es demasiado grande.') },
          { do: L('Compute 2⁷ as 2 × 7 = 14', 'Calcula 2⁷ como 2 × 7 = 14'), why: L('2⁷ multiplies seven factors of 2 to get 128, not 2 × 7 = 14. Then 5 × 128 = 640.', '2⁷ multiplica siete factores 2 para dar 128, no 2 × 7 = 14. Luego 5 × 128 = 640.') },
        ],
      },
    ],
    check: { math: '320 × 2 = 640', why: L('Counting on by doubling, 5, 10, 20, 40, 80, 160, 320: the seventh term is 320, and the eighth is twice that.', 'Contando de doble en doble, 5, 10, 20, 40, 80, 160, 320: el séptimo término es 320, y el octavo es el doble.') },
    answer: L('a₈ = 640', 'a₈ = 640'),
  },
  {
    title: L('A penny on day 1, doubled every day. How much is there on day 30?', 'Un centavo el día 1, duplicado cada día. ¿Cuánto hay el día 30?'),
    start: 'a₁ = 0.01, r = 2',
    steps: [
      {
        op: 'substitute', do: L('Use aₙ = a₁·rⁿ⁻¹ with n = 30', 'Usa aₙ = a₁·rⁿ⁻¹ con n = 30'), focus: 'a₁ = 0.01, r = 2', math: 'a₃₀ = 0.01·2²⁹',
        why: L('Day 30 comes 29 doublings after day 1.', 'El día 30 llega 29 duplicaciones después del día 1.'),
        alts: [
          { do: L('Use 0.01·2³⁰', 'Usa 0.01·2³⁰'), why: L('On day 1 the penny has not doubled yet, so day 30 is 29 doublings away. 2³⁰ would be day 31.', 'El día 1 el centavo aún no se ha duplicado, así que el día 30 está a 29 duplicaciones. 2³⁰ sería el día 31.') },
          { do: L('Use 0.01·2·30', 'Usa 0.01·2·30'), why: L('That doubles once and then multiplies by 30. Doubling 29 times multiplies by 2²⁹.', 'Eso duplica una vez y luego multiplica por 30. Duplicar 29 veces es multiplicar por 2²⁹.') },
        ],
      },
      {
        op: 'evaluate', do: L('Evaluate 2²⁹ = 536870912', 'Calcula 2²⁹ = 536870912'), focus: '2²⁹', math: 'a₃₀ = 0.01·536870912',
        why: L('2¹⁰ = 1024 is about a thousand, so 2²⁰ is about a million and 2²⁹ = 512·2²⁰ is about half a billion.', '2¹⁰ = 1024 es casi mil, así que 2²⁰ es casi un millón y 2²⁹ = 512·2²⁰ ronda los quinientos millones.'),
        alts: [
          { do: L('Take 2²⁹ as 2 × 29 = 58', 'Toma 2²⁹ como 2 × 29 = 58'), why: L('2²⁹ is 29 twos multiplied together, not 2 times 29.', '2²⁹ son 29 doses multiplicados entre sí, no 2 por 29.') },
          { do: L('Multiply 0.01 × 2 first, then raise to 29', 'Multiplica primero 0.01 × 2 y luego eleva a 29'), why: L('The exponent 29 applies only to 2, not to 0.01. Computing (0.02)²⁹ shrinks the penny almost to 0 instead of doubling it.', 'El exponente 29 se aplica solo al 2, no a 0.01. Calcular (0.02)²⁹ encoge el centavo casi a 0 en lugar de duplicarlo.') },
        ],
      },
      {
        op: 'evaluate', do: L('Multiply by 0.01: move the point 2 places left', 'Multiplica por 0.01: mueve el punto 2 lugares a la izquierda'), focus: '0.01·536870912', math: 'a₃₀ = 5368709.12',
        why: L('Each penny is $0.01, so the amount in dollars is a hundredth of the number of pennies.', 'Cada centavo es $0.01, así que la cantidad en dólares es la centésima parte del número de centavos.'),
        scene: { kind: 'plane', x: [-3, 22], y: [0, 4000], yScale: 1000,
          fns: [{ f: { type: 'exp', a: 0.005, b: 2 }, label: L('doubling penny', 'centavo que se duplica') }, { f: { type: 'line', m: 100, b: 0 }, label: L('$100 a day', '$100 al día'), tone: 'accent2' }],
          label: L('By day 19 the doubling penny is ahead of a steady $100 a day, and from then on it only pulls further away.', 'Hacia el día 19 el centavo que se duplica ya supera a $100 fijos al día, y desde entonces no hace más que alejarse.') },
        alts: [
          { do: L('Leave out the 0.01', 'Olvida el 0.01'), why: L('536870912 counts pennies. In dollars the amount is 100 times smaller.', '536870912 cuenta centavos. En dólares la cantidad es 100 veces menor.') },
          { do: L('Move the point 2 places right', 'Mueve el punto 2 lugares a la derecha'), why: L('Moving right multiplies by 100 instead of 0.01. Because 0.01 = 1/100, move the decimal point 2 places left.', 'Moverlo a la derecha multiplica por 100 en vez de 0.01. Como 0.01 = 1/100, mueve el punto decimal 2 lugares a la izquierda.') },
        ],
      },
    ],
    check: { math: '5242.88 × 1024 = 5368709.12', why: L('On day 20 the penny has grown to $5,242.88, which is 0.01·2¹⁹. Ten more doublings multiply that by 2¹⁰ = 1024: the same total.', 'El día 20 el centavo ya vale $5,242.88, que es 0.01·2¹⁹. Diez duplicaciones más lo multiplican por 2¹⁰ = 1024: el mismo total.') },
    answer: L('$5,368,709.12 on day 30', '$5,368,709.12 el día 30'),
  },
  {
    title: L('Linear or exponential? A: 2, 5, 8, 11 and B: 2, 6, 18, 54', '¿Lineal o exponencial? A: 2, 5, 8, 11 y B: 2, 6, 18, 54'),
    start: '2, 5, 8, 11 | 2, 6, 18, 54',
    scene: { kind: 'table', head: TWO_LISTS, rows: LISTS_ROWS },
    steps: [
      {
        op: 'evaluate', do: L('Find the differences in each list', 'Halla las diferencias de cada lista'), math: '+3, +3, +3 | +4, +12, +36',
        why: L('A constant difference is the mark of linear change, so check it first.', 'Una diferencia constante es la señal del cambio lineal, así que compruébala primero.'),
        scene: { kind: 'table', head: TWO_LISTS, rows: LISTS_ROWS, diffs: [
          { label: L('A: change', 'A: cambio'), values: ['+3', '+3', '+3'] }, { label: L('B: change', 'B: cambio'), values: ['+4', '+12', '+36'] }] },
        alts: [
          { do: L('Compare the last terms, 11 and 54', 'Compara los últimos términos, 11 y 54'), why: L('Size alone does not decide: a linear list with a big step can lead for a while. Look at how each list changes.', 'El tamaño no decide: una lista lineal con un paso grande puede ir delante un tiempo. Mira cómo cambia cada lista.') },
          { do: L('Compare only the first terms, 2 and 2', 'Compara solo los primeros términos, 2 y 2'), why: L('Both lists start at 2, so the starting value cannot tell linear from exponential. Check how each step changes.', 'Ambas listas empiezan en 2, así que el valor inicial no distingue lineal de exponencial. Revisa cómo cambia cada paso.') },
        ],
      },
      {
        op: 'evaluate', do: L('Find the ratios in list B', 'Halla los cocientes de la lista B'), focus: '+4, +12, +36', math: '+3, +3, +3 | ×3, ×3, ×3',
        why: L('The differences in B keep growing, so test the ratios: 6 ÷ 2, 18 ÷ 6 and 54 ÷ 18 are all 3.', 'Las diferencias de B no paran de crecer, así que prueba los cocientes: 6 ÷ 2, 18 ÷ 6 y 54 ÷ 18 valen 3.'),
        scene: { kind: 'table', head: TWO_LISTS, rows: LISTS_ROWS, focus: { col: 2 }, diffs: [
          { label: L('A: change', 'A: cambio'), values: ['+3', '+3', '+3'] }, { label: L('B: ratio', 'B: cociente'), values: ['×3', '×3', '×3'] }] },
        alts: [
          { do: L('Call both lists linear', 'Di que las dos listas son lineales'), why: L('The differences in B, 4, 12 and 36, are not constant, so B is not linear.', 'Las diferencias de B, 4, 12 y 36, no son constantes, así que B no es lineal.') },
          { do: L('Take the first difference +4 as B’s rule', 'Toma la primera diferencia +4 como regla de B'), why: L('One step is not enough to classify a table. Adding 4 only matches 2 to 6, whereas multiplying by 3 fits every step of B.', 'Un solo paso no basta para clasificar una tabla. Sumar 4 solo acierta de 2 a 6, mientras que multiplicar por 3 encaja en todos los pasos de B.') },
        ],
      },
      {
        op: 'rewrite', do: L('Write a rule for each list', 'Escribe una regla para cada lista'), math: 'aₙ = 3n − 1 | aₙ = 2·3ⁿ⁻¹',
        why: L('A adds 3 each time, which is a linear rule. B multiplies by 3 each time, so aₙ = a₁·rⁿ⁻¹.', 'A suma 3 cada vez: una regla lineal. B multiplica por 3 cada vez, así que aₙ = a₁·rⁿ⁻¹.'),
        scene: { kind: 'plane', x: [0, 5], y: [0, 60], yScale: 10,
          fns: [{ f: { type: 'line', m: 3, b: -1 }, label: 'aₙ = 3n − 1', dashed: true, from: 1, to: 4 }, { f: { type: 'exp', a: 2 / 3, b: 3 }, label: 'aₙ = 2·3ⁿ⁻¹', tone: 'accent2', dashed: true, from: 1, to: 4 }],
          points: [...[2, 5, 8, 11].map((y, i) => ({ x: i + 1, y, tone: 'accent' as const })), ...[6, 18, 54].map((y, i) => ({ x: i + 2, y, tone: 'accent2' as const }))] },
        alts: [
          { do: L('Swap the rules', 'Intercambia las reglas'), why: L('Adding 3 each time is linear and multiplying by 3 each time is exponential, not the other way round.', 'Sumar 3 cada vez es lineal y multiplicar por 3 cada vez es exponencial, no al revés.') },
          { do: L('Write B as aₙ = 2·3ⁿ', 'Escribe B como aₙ = 2·3ⁿ'), why: L('At n = 1 that gives 2·3¹ = 6 instead of 2. Because the list starts at n = 1, the exponent must be n − 1.', 'En n = 1 eso da 2·3¹ = 6 en vez de 2. Como la lista empieza en n = 1, el exponente debe ser n − 1.') },
        ],
      },
    ],
    check: { math: '3·4 − 1 = 11, 2·3³ = 54', why: L('For n = 4 the two rules give 11 and 54, the fourth terms of A and B.', 'Para n = 4 las dos reglas dan 11 y 54, los cuartos términos de A y de B.') },
    answer: L('A is linear (d = 3) and B is exponential (r = 3).', 'A es lineal (d = 3) y B es exponencial (r = 3).'),
  },
]
const GEOMETRIC_FIGURE: Lesson['figure'] = {
  scene: { kind: 'plane', x: [-1, 7], y: [0, 100], yScale: 20,
    points: [
      ...range(1, 6).map(k => ({ x: k, y: 3 * k, tone: 'accent' as const, ...(k === 6 && { label: L('add 3', 'suma 3') }) })),
      ...range(1, 6).map(k => ({ x: k, y: 3 * 2 ** (k - 1), tone: 'accent2' as const, ...(k === 6 && { label: L('double', 'duplica') }) })),
    ] },
  caption: L('Both sequences start 3, 6. Adding 3 each time (teal) climbs steadily; doubling (amber) keeps pace at first, then pulls away fast.', 'Las dos sucesiones empiezan 3, 6. Sumar 3 cada vez (verde azulado) sube a ritmo constante; duplicar (ámbar) va a la par al principio y luego se dispara.'),
}

export const U9: Unit = {
  id: 'u9',
  title: L('Exponents, Radicals & Exponential Functions', 'Exponentes, radicales y funciones exponenciales'),
  summary: L('Zero and negative exponents, scientific notation, radicals, exponential growth and decay, and geometric sequences.', 'Exponentes cero y negativos, notación científica, radicales, crecimiento y decaimiento exponencial, y sucesiones geométricas.'),
  lessons: [
    {
      id: '9.1', unitId: 'u9', skill: 'zero-negative-exponents', minutes: 14,
      title: L('Zero & Negative Exponents, Scientific Notation', 'Exponentes cero y negativos; notación científica'),
      objective: L('Use x⁰ = 1 and x⁻ⁿ = 1/xⁿ, and write very large and very small numbers in scientific notation.', 'Usar x⁰ = 1 y x⁻ⁿ = 1/xⁿ, y escribir números muy grandes y muy pequeños en notación científica.'),
      teach: [
        L('Step down the powers of 2: 2³ = 8, 2² = 4, 2¹ = 2. Each time the exponent drops by 1, the value divides by 2. Continuing that exact pattern forces 2⁰ = 1, 2⁻¹ = 1/2, and 2⁻² = 1/4. For any nonzero base x, x⁰ = 1 and a negative exponent means "one over": x⁻ⁿ = 1/xⁿ.',
          'Baja por las potencias de 2: 2³ = 8, 2² = 4, 2¹ = 2. Cada vez que el exponente baja 1, el valor se divide entre 2. Seguir ese mismo patrón obliga a que 2⁰ = 1, 2⁻¹ = 1/2 y 2⁻² = 1/4. Para cualquier base x distinta de cero, x⁰ = 1 y un exponente negativo significa «uno entre»: x⁻ⁿ = 1/xⁿ.'),
        L('Because negative exponents simply extend the same division pattern, every exponent law still works unchanged — for example, x⁵ · x⁻² = x³ because 5 + (−2) = 3. Scientific notation uses powers of 10 in the form a × 10ⁿ with 1 ≤ a < 10: large numbers carry positive exponents (4,500,000 = 4.5 × 10⁶) and numbers below 1 carry negative exponents (0.00072 = 7.2 × 10⁻⁴).',
          'Como los exponentes negativos solo continúan el mismo patrón de división, todas las leyes de exponentes siguen igual: por ejemplo, x⁵ · x⁻² = x³ porque 5 + (−2) = 3. La notación científica usa potencias de 10 en la forma a × 10ⁿ con 1 ≤ a < 10: los números grandes llevan exponente positivo (4,500,000 = 4.5 × 10⁶) y los menores que 1 llevan exponente negativo (0.00072 = 7.2 × 10⁻⁴).'),
        L('To multiply two numbers in scientific notation, group the front numbers together and group the powers of 10 together: multiply the front numbers, and add the exponents. In (3 × 10⁴)(2 × 10⁵), multiply 3 × 2 = 6 and add 4 + 5 = 9 to get 6 × 10⁹.',
          'Para multiplicar dos números en notación científica, agrupa los números de delante por un lado y las potencias de 10 por otro: multiplica los números de delante y suma los exponentes. En (3 × 10⁴)(2 × 10⁵), multiplica 3 × 2 = 6 y suma 4 + 5 = 9 para obtener 6 × 10⁹.'),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'scene',
            title: L('Following the ÷2 pattern down to 2⁰ and 2⁻³', 'Seguir el patrón ÷2 hasta 2⁰ y 2⁻³'),
            frames: [
              { scene: halving(2), caption: L('2¹ = 2: each row down divides the previous value by 2.', '2¹ = 2: cada fila hacia abajo divide el valor anterior entre 2.') },
              { scene: halving(3), caption: L('2⁰ = 2 ÷ 2 = 1 — any nonzero base to the 0 power is 1.', '2⁰ = 2 ÷ 2 = 1: toda base distinta de cero elevada a 0 vale 1.') },
              { scene: halving(4), caption: L('2⁻¹ = 1 ÷ 2 = 1/2 — a fraction, not a negative number.', '2⁻¹ = 1 ÷ 2 = 1/2: una fracción, no un número negativo.') },
              { scene: halving(5), caption: L('2⁻² = 1/2 ÷ 2 = 1/4 = 1/2² — negative exponent means reciprocal.', '2⁻² = 1/2 ÷ 2 = 1/4 = 1/2²: el exponente negativo significa recíproco.') },
            ],
          },
        },
        {
          after: 1,
          graphic: {
            kind: 'diagram',
            title: L('Scientific notation: shifting the decimal point', 'Notación científica: mover el punto decimal'),
            variant: 'sci-move',
          },
        },
        {
          after: 2,
          graphic: {
            kind: 'ladder',
            title: L('Multiplying in scientific notation: (3 × 10⁴)(2 × 10⁵)', 'Multiplicar en notación científica: (3 × 10⁴)(2 × 10⁵)'),
            steps: [
              { parts: ['(3 × 10⁴)(2 × 10⁵)'], note: L('Group front numbers and powers of 10', 'Agrupa los números de delante y las potencias de 10') },
              { parts: ['(3 × 2) × (10⁴ × 10⁵)'], op: '× / +', note: L('Multiply 3 × 2; add exponents 4 + 5', 'Multiplica 3 × 2; suma los exponentes 4 + 5') },
              { parts: ['6 × 10⁹'], badge: { tone: 'good', text: L('1 ≤ 6 < 10', '1 ≤ 6 < 10') } },
            ],
          },
        },
      ],
      keyPoints: [
        { label: L('Zero exponent', 'Exponente cero'), text: L('For any nonzero base, x⁰ = 1 (so 7⁰ = 1 and 10⁰ = 1, never 0).', 'Para cualquier base distinta de cero, x⁰ = 1 (así 7⁰ = 1 y 10⁰ = 1, nunca 0).') },
        { label: L('Negative exponent', 'Exponente negativo'), text: L('x⁻ⁿ = 1/xⁿ takes the reciprocal; 3⁻² = 1/9, a small positive fraction.', 'x⁻ⁿ = 1/xⁿ toma el recíproco; 3⁻² = 1/9, una fracción positiva pequeña.') },
        { label: L('Scientific notation form', 'Forma de notación científica'), text: L('Write a × 10ⁿ with 1 ≤ a < 10 — stop the decimal point right after the first nonzero digit.', 'Escribe a × 10ⁿ con 1 ≤ a < 10: detén el punto justo tras la primera cifra distinta de cero.') },
        { label: L('Product rule still holds', 'La regla del producto sigue'), text: L('Multiply front numbers and add exponents of the same base: x⁶ · x⁻⁴ = x².', 'Multiplica los números de delante y suma los exponentes de igual base: x⁶ · x⁻⁴ = x².') },
      ],
      watchOut: L('Do not turn a negative exponent into a negative sign in front of the number. 3⁻² means 1/3² = 1/9, not −9 or −6; and 0.0035 is 3.5 × 10⁻³, not 35 × 10⁻⁴ (because 35 is not between 1 and 10).',
        'No conviertas un exponente negativo en un signo menos delante del número. 3⁻² significa 1/3² = 1/9, no −9 ni −6; y 0.0035 es 3.5 × 10⁻³, no 35 × 10⁻⁴ (porque 35 no está entre 1 y 10).'),
      callout: L('5⁻² = 1/25, not −25: a negative exponent means one over. And any nonzero number to the power 0 is 1.', '5⁻² = 1/25, no −25: un exponente negativo significa «uno entre». Y cualquier número distinto de cero elevado a 0 es 1.'),
      interactive: {
        kind: 'machine',
        goal: L('Run the power machine with base 2. Predict each output as the exponent counts down 3, 2, 1, 0, −1, −2, and find out what 2⁰ and 2⁻² have to be.', 'Usa la máquina de potencias con base 2. Predice cada salida mientras el exponente baja 3, 2, 1, 0, −1, −2, y descubre cuánto tienen que valer 2⁰ y 2⁻².'),
        hint: L('Each step down divides by 2. Keep halving after 2¹ = 2.', 'Cada paso hacia abajo divide entre 2. Sigue dividiendo a la mitad después de 2¹ = 2.'),
        params: { mode: 'power', base: 2, from: 3, to: -2 },
      },
      examples: EXPONENTS, figure: EXPONENTS_FIGURE,
      quiz: quiz('9.1', 'zero-negative-exponents', [
        { q: ['What is 7⁰?', '¿Cuánto vale 7⁰?'], choices: ['1', '0', '7', '70'], answer: 0,
          why: ['Any nonzero number to the power 0 is 1. Going down the pattern 7² = 49, 7¹ = 7 divides by 7 each time, so 7⁰ = 7 ÷ 7 = 1. It is not 0, and it is not 7.',
            'Cualquier número distinto de cero elevado a 0 es 1. Al bajar por el patrón 7² = 49, 7¹ = 7 se divide entre 7 cada vez, así que 7⁰ = 7 ÷ 7 = 1. No es 0, ni tampoco 7.'] },
        { q: ['What is 3⁻²?', '¿Cuánto vale 3⁻²?'], choices: ['−9', '1/9', '−6', '9'], answer: 1,
          why: ['A negative exponent means one over: 3⁻² = 1 ÷ 3² = 1/9. The answer is a small positive number, not −9 or −6.',
            'Un exponente negativo significa «uno entre»: 3⁻² = 1 ÷ 3² = 1/9. El resultado es un número positivo pequeño, no −9 ni −6.'] },
        { q: ['Simplify x⁶ · x⁻⁴.', 'Simplifica x⁶ · x⁻⁴.'], choices: ['x¹⁰', 'x⁻²⁴', 'x²', '1/x²'], answer: 2,
          why: ['Same base, multiplying: add the exponents. 6 + (−4) = 2, so x⁶ · x⁻⁴ = x². Multiplying the exponents (x⁻²⁴) is the rule for a power of a power, not for a product.',
            'Misma base y multiplicación: se suman los exponentes. 6 + (−4) = 2, así que x⁶ · x⁻⁴ = x². Multiplicar los exponentes (x⁻²⁴) es la regla de una potencia de una potencia, no la de un producto.'] },
        { q: ['Write 0.0035 in scientific notation.', 'Escribe 0.0035 en notación científica.'], choices: ['3.5 × 10³', '35 × 10⁻⁴', '3.5 × 10⁻⁴', '3.5 × 10⁻³'], answer: 3,
          why: ['Move the decimal point 3 places to the right to get 3.5, a number between 1 and 10. The original number is less than 1, so the power is negative: 0.0035 = 3.5 × 10⁻³. 35 × 10⁻⁴ has the right value, but 35 is not between 1 and 10.',
            'Mueve el punto decimal 3 lugares a la derecha para obtener 3.5, un número entre 1 y 10. El número original es menor que 1, así que la potencia es negativa: 0.0035 = 3.5 × 10⁻³. 35 × 10⁻⁴ vale lo mismo, pero 35 no está entre 1 y 10.'] },
        { q: ['Multiply: (2 × 10³)(3 × 10⁴)', 'Multiplica: (2 × 10³)(3 × 10⁴)'], choices: ['6 × 10⁷', '6 × 10¹²', '5 × 10⁷', '5 × 10¹²'], answer: 0,
          why: ['Multiply the front numbers, 2 × 3 = 6, and add the powers of 10, 3 + 4 = 7: the product is 6 × 10⁷. The front numbers are multiplied, not added, and the exponents are added, not multiplied.',
            'Multiplica los números de delante, 2 × 3 = 6, y suma las potencias de 10, 3 + 4 = 7: el producto es 6 × 10⁷. Los números de delante se multiplican, no se suman, y los exponentes se suman, no se multiplican.'] },
      ]),
    },
    {
      id: '9.2', unitId: 'u9', skill: 'radicals', minutes: 14,
      title: L('Square Roots & Radicals', 'Raíces cuadradas y radicales'),
      objective: L('Find square roots, estimate irrational ones and simplify radicals such as √50.', 'Hallar raíces cuadradas, estimar las irracionales y simplificar radicales como √50.'),
      teach: [
        L('A square root undoes squaring: √49 = 7 because 7² = 49. Think of √N as the side length of a square whose area is N. Perfect squares (1, 4, 9, 16, 25, 36, 49, 64, 81, …) have whole-number roots, while numbers in between — like √20 — are irrational: since 16 < 20 < 25, √20 sits between 4 and 5 (about 4.47).',
          'La raíz cuadrada deshace elevar al cuadrado: √49 = 7 porque 7² = 49. Piensa en √N como el lado de un cuadrado de área N. Los cuadrados perfectos (1, 4, 9, 16, 25, 36, 49, 64, 81, …) tienen raíces enteras, mientras que los números intermedios — como √20 — son irracionales: como 16 < 20 < 25, √20 está entre 4 y 5 (cerca de 4.47).'),
        L('Radicals follow two core rules for nonnegative numbers: multiplying combines roots via √a · √b = √(a·b), and dividing splits fractions via √(a/b) = √a/√b — for example, √3 · √12 = √36 = 6 and √(9/25) = √9/√25 = 3/5. To simplify one radical, pull out its largest perfect-square factor: √50 = √(25·2) = √25·√2 = 5√2. Always verify no perfect square larger than 1 still divides the radicand.',
          'Los radicales siguen dos reglas clave para números no negativos: multiplicar une raíces con √a · √b = √(a·b), y dividir separa fracciones con √(a/b) = √a/√b — por ejemplo, √3 · √12 = √36 = 6 y √(9/25) = √9/√25 = 3/5. Para simplificar un radical, saca su mayor factor cuadrado perfecto: √50 = √(25·2) = √25·√2 = 5√2. Comprueba siempre que ningún cuadrado perfecto mayor que 1 siga dividiendo al radicando.'),
        L('Like radicals — terms sharing the exact same root — combine just like like terms: 3√2 + 5√2 = (3 + 5)√2 = 8√2, while √2 + √3 cannot be combined. Never split a square root across addition or subtraction, because √(a + b) ≠ √a + √b. Test with 9 and 16: adding inside first gives √(9 + 16) = √25 = 5, whereas splitting gives 3 + 4 = 7 — a wrong answer.',
          'Los radicales semejantes — términos con exactamente la misma raíz — se combinan igual que términos semejantes: 3√2 + 5√2 = (3 + 5)√2 = 8√2, mientras que √2 + √3 no se puede juntar. Nunca separes una raíz cuadrada sobre una suma o resta, porque √(a + b) ≠ √a + √b. Compruébalo con 9 y 16: sumar dentro primero da √(9 + 16) = √25 = 5, mientras que separar da 3 + 4 = 7, un resultado erróneo.'),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'scene',
            title: L('Estimating √20 between two perfect squares', 'Estimar √20 entre dos cuadrados perfectos'),
            frames: [
              {
                scene: { kind: 'area', rows: ['4', '1'], cols: ['4', '1'], cells: [['16', '4'], ['4', '1']], focus: [[0, 0]], missing: [[0, 1], [1, 0], [1, 1]] },
                caption: L('4 × 4 = 16 unit squares fit inside 20 (so √20 > 4).', '4 × 4 = 16 cuadrados unidad caben en 20 (así que √20 > 4).'),
              },
              {
                scene: squares(20, L('20 unit squares: 16 make 4 × 4, plus 4 leftover.', '20 cuadrados unidad: 16 forman 4 × 4, más 4 que sobran.')),
                caption: L('4 leftover squares are not enough to finish a 5 × 5 square (25).', 'Los 4 cuadrados que sobran no bastan para un cuadrado de 5 × 5 (25).'),
              },
              {
                scene: { kind: 'area', rows: ['4', '1'], cols: ['4', '1'], cells: [['16', '4'], ['4', '1']], focus: [[0, 1]], missing: [[1, 0], [1, 1]] },
                caption: L('Since 16 < 20 < 25, we know 4 < √20 < 5 (√20 ≈ 4.47).', 'Como 16 < 20 < 25, sabemos que 4 < √20 < 5 (√20 ≈ 4.47).'),
              },
            ],
          },
        },
        {
          after: 1,
          graphic: {
            kind: 'ladder',
            title: L('Simplifying √50 with the largest square factor', 'Simplificar √50 con el mayor factor cuadrado'),
            steps: [
              { parts: ['√50'], note: L('Find the largest square factor of 50: 25', 'Busca el mayor factor cuadrado de 50: 25') },
              { parts: ['√(25 · 2)'], note: L('Split the root of a product', 'Separa la raíz de un producto') },
              { parts: ['√25 · √2'], op: '√25 = 5', note: L('Take the root of 25; √2 stays', 'Saca la raíz de 25; √2 se queda') },
              { parts: ['5√2'], badge: { tone: 'good', text: L('Simplified', 'Simplificado') } },
            ],
            check: L('Check by squaring: (5√2)² = 25 · 2 = 50 ✓', 'Comprueba elevando al cuadrado: (5√2)² = 25 · 2 = 50 ✓'),
          },
        },
        {
          after: 2,
          graphic: {
            kind: 'compare',
            title: L('Products split under √ — sums do not', 'Los productos se separan bajo √ — las sumas no'),
            cols: [
              {
                heading: L('Product: splits ✓', 'Producto: se separa ✓'),
                tone: 'good',
                steps: [
                  { parts: ['√(9 · 16)'] },
                  { parts: ['√9 · √16'] },
                  { parts: ['3 · 4'] },
                  { parts: ['12'], badge: { tone: 'good', text: L('12² = 144', '12² = 144') } },
                ],
                footer: L('√(xy) = √x · √y always holds.', '√(xy) = √x · √y siempre vale.'),
              },
              {
                heading: L('Sum: add inside first!', 'Suma: ¡suma dentro primero!'),
                tone: 'bad',
                steps: [
                  { parts: ['√(9 + 16)'] },
                  { parts: ['√25'], note: L('Add 9 + 16 first', 'Suma 9 + 16 primero') },
                  { parts: ['5'], badge: { tone: 'good', text: L('Not 3 + 4 = 7', 'No 3 + 4 = 7') } },
                ],
                footer: L('√(x + y) ≠ √x + √y.', '√(x + y) ≠ √x + √y.'),
              },
            ],
          },
        },
      ],
      keyPoints: [
        { label: L('Estimate with perfect squares', 'Estima con cuadrados perfectos'), text: L('Bracket N between consecutive squares: 36 < 40 < 49 tells you 6 < √40 < 7.', 'Encierra N entre cuadrados seguidos: 36 < 40 < 49 indica que 6 < √40 < 7.') },
        { label: L('Largest square factor', 'Mayor factor cuadrado'), text: L('Pull out the biggest square at once: √48 = √(16·3) = 4√3 (not unfinished 2√12).', 'Saca el mayor cuadrado de una vez: √48 = √(16·3) = 4√3 (no 2√12 sin terminar).') },
        { label: L('Combine like radicals', 'Combina radicales semejantes'), text: L('Add the coefficients while keeping the radical unchanged: 5√2 + 3√2 = 8√2.', 'Suma los coeficientes y deja igual el radical: 5√2 + 3√2 = 8√2.') },
        { label: L('Add inside before taking √', 'Suma dentro antes de sacar √'), text: L('Always simplify sums under a radical first: √(36 + 64) = √100 = 10.', 'Simplifica siempre las sumas dentro de una raíz primero: √(36 + 64) = √100 = 10.') },
      ],
      watchOut: L('Do not add the numbers under the radical when combining like radicals, and do not divide a number by 2 to find its square root. 5√2 + 3√2 is 8√2 (not 8√4), and √81 is 9 (because 9 × 9 = 81), not 40.5.',
        'No sumes los números dentro de la raíz al combinar radicales semejantes, ni dividas entre 2 para sacar una raíz cuadrada. 5√2 + 3√2 es 8√2 (no 8√4), y √81 es 9 (porque 9 × 9 = 81), no 40.5.'),
      callout: L('√(x + y) ≠ √x + √y. For example, √(9 + 16) = √25 = 5, not 3 + 4 = 7.', '√(x + y) ≠ √x + √y. Por ejemplo, √(9 + 16) = √25 = 5, no 3 + 4 = 7.'),
      interactive: {
        kind: 'tiles',
        goal: L('Build the largest square you can, first from 36 unit tiles and then from 20. What do the tiles left over tell you about √20?', 'Construye el mayor cuadrado posible, primero con 36 fichas unidad y después con 20. ¿Qué te dicen las fichas que sobran sobre √20?'),
        hint: L('36 tiles make a 6 × 6 square, so √36 = 6. With 20, a 4 × 4 square uses 16 tiles and leaves 4, and a 5 × 5 square would need 25. So √20 is between 4 and 5.', '36 fichas forman un cuadrado de 6 × 6, así que √36 = 6. Con 20, un cuadrado de 4 × 4 usa 16 fichas y sobran 4, y uno de 5 × 5 necesitaría 25. Así que √20 está entre 4 y 5.'),
        params: { mode: 'square', n: [36, 20] },
      },
      examples: RADICALS, figure: RADICALS_FIGURE,
      quiz: quiz('9.2', 'radicals', [
        { q: ['What is √81?', '¿Cuánto vale √81?'], choices: ['40.5', '9', '6561', '3'], answer: 1,
          why: ['9² = 81, so √81 = 9. A square root asks which number times itself gives 81: it is not half of 81, and it is not 81².',
            '9² = 81, así que √81 = 9. La raíz cuadrada pregunta qué número multiplicado por sí mismo da 81: no es la mitad de 81, ni tampoco 81².'] },
        { q: ['Between which two whole numbers does √40 lie?', '¿Entre qué dos números enteros está √40?'], choices: [['5 and 6', '5 y 6'], ['6 and 7', '6 y 7'], ['7 and 8', '7 y 8'], ['20 and 21', '20 y 21']], answer: 1,
          why: ['6² = 36 and 7² = 49. Since 36 < 40 < 49, √40 lies between 6 and 7 (it is about 6.32).',
            '6² = 36 y 7² = 49. Como 36 < 40 < 49, √40 está entre 6 y 7 (vale aproximadamente 6.32).'] },
        { q: ['Simplify √48.', 'Simplifica √48.'], choices: ['2√12', '16√3', '4√3', '6√2'], answer: 2,
          why: ['The largest perfect square that divides 48 is 16: √48 = √(16·3) = √16·√3 = 4√3. 2√12 has the same value but is not finished, because 12 still contains the square 4.',
            'El mayor cuadrado perfecto que divide a 48 es 16: √48 = √(16·3) = √16·√3 = 4√3. 2√12 vale lo mismo pero no está terminado, porque 12 todavía contiene el cuadrado 4.'] },
        { q: ['Simplify 5√2 + 3√2.', 'Simplifica 5√2 + 3√2.'], choices: ['8√4', '15√2', '8', '8√2'], answer: 3,
          why: ['5√2 and 3√2 are like radicals, so add the numbers in front, just as 5x + 3x = 8x: 5√2 + 3√2 = 8√2. The √2 stays as it is: it is not added to give √4, and it does not disappear.',
            '5√2 y 3√2 son radicales semejantes, así que se suman los números de delante, igual que 5x + 3x = 8x: 5√2 + 3√2 = 8√2. El √2 se queda como está: no se suma para dar √4, ni desaparece.'] },
        { q: ['What is √(36 + 64)?', '¿Cuánto vale √(36 + 64)?'], choices: ['10', '14', '50', '100'], answer: 0,
          why: ['Add inside the root first: 36 + 64 = 100, and √100 = 10. Taking the roots one by one gives 6 + 8 = 14, which is wrong, because √(x + y) ≠ √x + √y.',
            'Primero suma dentro de la raíz: 36 + 64 = 100, y √100 = 10. Sacar las raíces por separado da 6 + 8 = 14, que es un error, porque √(x + y) ≠ √x + √y.'] },
      ]),
    },
    {
      id: '9.3', unitId: 'u9', skill: 'exponential-functions', minutes: 15,
      title: L('Exponential Growth & Decay', 'Crecimiento y decaimiento exponencial'),
      objective: L('Model growth and decay with y = a·bˣ, reading a and b from a situation or a table.', 'Modelar el crecimiento y el decaimiento con y = a·bˣ, leyendo a y b en una situación o en una tabla.'),
      teach: [
        L('Linear change adds a constant amount each step; exponential change multiplies by a constant factor. In y = a·bˣ, a is the starting amount (at x = 0, since b⁰ = 1), b is the growth or decay factor, and x counts steps. When b > 1 the quantity grows; when 0 < b < 1 it decays.',
          'El cambio lineal suma una cantidad constante cada paso; el exponencial multiplica por un factor constante. En y = a·bˣ, a es el valor inicial (en x = 0, pues b⁰ = 1), b es el factor de crecimiento o decaimiento, y x cuenta pasos. Si b > 1 crece; si 0 < b < 1 decae.'),
        L('Percentage rates map directly to the base via b = 1 + r for growth and b = 1 − r for decay, where r is the decimal rate and b is the share you KEEP each step. Growing by 6% (r = 0.06) gives b = 1 + 0.06 = 1.06; losing 15% (r = 0.15) gives b = 1 − 0.15 = 0.85, so a $20000 car follows V = 20000·0.85ᵗ.',
          'Las tasas porcentuales pasan directo a la base con b = 1 + r al crecer y b = 1 − r al decaer, donde r es la tasa decimal y b es la parte que CONSERVAS. Crecer 6% (r = 0.06) da b = 1 + 0.06 = 1.06; perder 15% (r = 0.15) da b = 1 − 0.15 = 0.85, así un auto de $20000 sigue V = 20000·0.85ᵗ.'),
        L('For period changes, divide time t by the period in the exponent: y = a·2ⁿ with n = t/d doubles every d units, while y = a·0.5ⁿ with n = t/h halves every h units (half-life h). Thus 80·0.5ⁿ with n = t/6 halves every 6 days (at t = 12, n = 12/6 = 2 gives 80·0.5² = 20). From a table, read a at x = 0, divide consecutive y-values for b, and compute powers before multiplying by a.',
          'En cambios por periodo, divide t entre el periodo en el exponente: y = a·2ⁿ con n = t/d se duplica cada d unidades, mientras y = a·0.5ⁿ con n = t/h se reduce a la mitad cada h unidades (semivida h). Así, 80·0.5ⁿ con n = t/6 baja a la mitad cada 6 días (en t = 12, n = 12/6 = 2 da 80·0.5² = 20). En una tabla, lee a en x = 0, divide valores seguidos de y para b, y calcula potencias antes de multiplicar por a.'),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'diagram',
            title: L('Anatomy of y = a · bˣ', 'Anatomía de y = a · bˣ'),
            variant: 'exp-anatomy',
          },
        },
        {
          after: 1,
          graphic: {
            kind: 'compare',
            title: L('Turning percentages into the factor b', 'Convertir porcentajes en el factor b'),
            cols: [
              {
                heading: L('Growth: +6% per year', 'Crecimiento: +6% al año'),
                tone: 'good',
                steps: [
                  { parts: ['100% + 6%'] },
                  { parts: ['106%'] },
                  { parts: ['b', '1.06'], badge: { tone: 'good', text: L('b > 1 (grows)', 'b > 1 (crece)') } },
                ],
                footer: L('Keep 100% and add 6%.', 'Conserva 100% y suma 6%.'),
              },
              {
                heading: L('Decay: −15% per year', 'Decaimiento: −15% al año'),
                tone: 'accent2',
                steps: [
                  { parts: ['100% − 15%'] },
                  { parts: ['85%'] },
                  { parts: ['b', '0.85'], badge: { tone: 'info', text: L('0 < b < 1 (decays)', '0 < b < 1 (decae)') } },
                ],
                footer: L('Keep 85%, not the 15% lost.', 'Conserva 85%, no el 15% perdido.'),
              },
            ],
          },
        },
        {
          after: 2,
          graphic: {
            kind: 'scene',
            title: L('Reading y = 4·3ˣ from a table', 'Leer y = 4·3ˣ en una tabla'),
            frames: [
              {
                scene: { kind: 'table', head: ['x', 'y'], rows: [['0', '4'], ['1', '12'], ['2', '36'], ['3', '108']], focus: { row: 0 } },
                caption: L('At x = 0, y = 4 — so the starting amount is a = 4.', 'En x = 0, y = 4: así que la cantidad inicial es a = 4.'),
              },
              {
                scene: ratioTable([L('x', 'x'), L('y', 'y')], [0, 1, 2, 3], [4, 12, 36, 108], '×3', 1),
                caption: L('Divide consecutive y-values: 12 ÷ 4 = 3, 36 ÷ 12 = 3, 108 ÷ 36 = 3.', 'Divide valores seguidos de y: 12 ÷ 4 = 3, 36 ÷ 12 = 3, 108 ÷ 36 = 3.'),
              },
              {
                scene: ratioTable([L('x', 'x'), L('y', 'y')], [0, 1, 2, 3], [4, 12, 36, 108], '×3', 3),
                caption: L('Constant ratio b = 3 gives the rule y = 4·3ˣ.', 'El cociente constante b = 3 da la regla y = 4·3ˣ.'),
              },
            ],
          },
        },
      ],
      keyPoints: [
        { label: L('Start a and factor b', 'Inicio a y factor b'), text: L('In y = a·bˣ, a is the value at x = 0 (since b⁰ = 1) and b is the multiplier per step.', 'En y = a·bˣ, a es el valor en x = 0 (porque b⁰ = 1) y b es el multiplicador por paso.') },
        { label: L('Growth vs. decay', 'Crecimiento frente a decaimiento'), text: L('Percent growth r gives b = 1 + r; percent decay r gives b = 1 − r (the share kept).', 'Un crecimiento porcentual r da b = 1 + r; un decaimiento r da b = 1 − r (la parte que queda).') },
        { label: L('Exponent before multiply', 'Potencia antes de multiplicar'), text: L('In 1000·2³, compute 2³ = 8 first, then multiply 1000 × 8 = 8000.', 'En 1000·2³, calcula 2³ = 8 primero y luego multiplica 1000 × 8 = 8000.') },
        { label: L('Table test', 'Prueba de la tabla'), text: L('Equal ratios between consecutive y-values signal an exponential model, and that ratio is b.', 'Cocientes iguales entre valores consecutivos de y indican un modelo exponencial, y ese cociente es b.') },
      ],
      watchOut: L('For a percent decrease, never use the percent lost as b, and never subtract the percent multiple times from the original price. A $400 phone losing 25% each year keeps 0.75 per year: 400·0.75² = $225, not $200.',
        'En una bajada porcentual, nunca uses el porcentaje perdido como b ni restes el porcentaje varias veces del precio original. Un teléfono de $400 que pierde 25% al año conserva 0.75 cada año: 400·0.75² = $225, no $200.'),
      callout: L('A 20% decrease means multiplying by 0.80, not by 0.20.', 'Una disminución del 20% significa multiplicar por 0.80, no por 0.20.'),
      interactive: {
        kind: 'graph',
        goal: L('Use the a and b sliders to make y = a·bˣ pass through every marked data point.', 'Usa los controles a y b para que y = a·bˣ pase por todos los puntos marcados.'),
        hint: L('Read a where the curve meets the y-axis, at x = 0. Then divide one point\'s y by the y of the point before it to find b.', 'Lee a donde la curva corta el eje y, en x = 0. Luego divide la y de un punto entre la y del punto anterior para hallar b.'),
        params: { mode: 'curve', target: { type: 'exp', a: 2, b: 1.5 }, start: { type: 'exp', a: 1, b: 2 }, sliders: ['a', 'b'], points: [[0, 2], [1, 3], [2, 4.5], [3, 6.75]] },
      },
      examples: EXPONENTIAL, figure: EXPONENTIAL_FIGURE,
      quiz: quiz('9.3', 'exponential-functions', [
        { q: ['In y = 300·2ˣ, what is the starting amount?', 'En y = 300·2ˣ, ¿cuál es la cantidad inicial?'], choices: ['2', '300', '600', '1'], answer: 1,
          why: ['The starting amount is the value when x = 0: y = 300·2⁰ = 300·1 = 300. The 2 is the factor applied at each step, and 600 is the value after one step.',
            'La cantidad inicial es el valor cuando x = 0: y = 300·2⁰ = 300·1 = 300. El 2 es el factor que se aplica en cada paso, y 600 es el valor tras un paso.'] },
        { q: ['A town\'s population grows 6% a year. What is the yearly growth factor b?', 'La población de un pueblo crece un 6% al año. ¿Cuál es el factor de crecimiento anual b?'], choices: ['0.06', '6', '1.06', '0.94'], answer: 2,
          why: ['Each year the town keeps 100% of its population and gains 6% more: 100% + 6% = 106%, so b = 1.06. 0.06 is only the part that is added, and 0.94 would be a 6% loss.',
            'Cada año el pueblo conserva el 100% de su población y gana un 6% más: 100% + 6% = 106%, así que b = 1.06. 0.06 es solo la parte que se añade, y 0.94 sería una pérdida del 6%.'] },
        { q: ['A table gives y = 4, 12, 36, 108 for x = 0, 1, 2, 3. Which equation fits it?', 'Una tabla da y = 4, 12, 36, 108 para x = 0, 1, 2, 3. ¿Qué ecuación le corresponde?'], choices: ['y = 3·4ˣ', 'y = 4 + 8x', 'y = 4·8ˣ', 'y = 4·3ˣ'], answer: 3,
          why: ['Each y is 3 times the one before (12 ÷ 4 = 3, 36 ÷ 12 = 3, 108 ÷ 36 = 3), so b = 3. When x = 0, y = 4, so a = 4: y = 4·3ˣ. The jumps 8, 24, 72 are not equal, so the pattern is not linear.',
            'Cada y es 3 veces la anterior (12 ÷ 4 = 3, 36 ÷ 12 = 3, 108 ÷ 36 = 3), así que b = 3. Cuando x = 0, y = 4, así que a = 4: y = 4·3ˣ. Los saltos 8, 24, 72 no son iguales, así que el patrón no es lineal.'] },
        { q: ['A culture of 1000 bacteria doubles every hour. How many bacteria are there after 3 hours?', 'Un cultivo de 1000 bacterias se duplica cada hora. ¿Cuántas bacterias hay al cabo de 3 horas?'], choices: ['6000', '8000', '4000', '9000'], answer: 1,
          why: ['Doubling three times multiplies by 2 three times: 1000·2³ = 1000·8 = 8000. It is not 1000 × 2 × 3 = 6000: the number of hours goes in the exponent.',
            'Duplicar tres veces es multiplicar por 2 tres veces: 1000·2³ = 1000·8 = 8000. No es 1000 × 2 × 3 = 6000: el número de horas va en el exponente.'] },
        { q: ['A $400 phone loses 25% of its value each year. What is it worth after 2 years?', 'Un teléfono de $400 pierde el 25% de su valor cada año. ¿Cuánto vale al cabo de 2 años?'], choices: ['$200', '$225', '$25', '$300'], answer: 1,
          why: ['Losing 25% keeps 75%, so the factor is 0.75: 400·0.75² = 400·0.5625 = $225. Taking a flat 50% off gives $200, but the second 25% comes off the lower value of $300, not off $400.',
            'Perder un 25% conserva el 75%, así que el factor es 0.75: 400·0.75² = 400·0.5625 = $225. Quitar un 50% de golpe da $200, pero el segundo 25% se descuenta de los $300 que ya vale, no de $400.'] },
      ]),
    },
    {
      id: '9.4', unitId: 'u9', skill: 'linear-vs-exponential', minutes: 14,
      title: L('Geometric Sequences: Linear vs Exponential', 'Sucesiones geométricas: lineal frente a exponencial'),
      objective: L('Find terms of a geometric sequence and tell linear change from exponential change in tables, graphs and words.', 'Hallar términos de una sucesión geométrica y distinguir el cambio lineal del exponencial en tablas, gráficas y enunciados.'),
      teach: [
        L('A geometric sequence multiplies by the same constant number — the common ratio r — to move from each term to the next. Find r by dividing any term by the term right before it: in 4, 12, 36, …, r = 12 ÷ 4 = 3; in 80, 40, 20, …, r = 40 ÷ 80 = 1/2.',
          'Una sucesión geométrica multiplica siempre por el mismo número constante — la razón común r — para pasar de un término al siguiente. Halla r dividiendo cualquier término entre el anterior: en 4, 12, 36, …, r = 12 ÷ 4 = 3; en 80, 40, 20, …, r = 40 ÷ 80 = 1/2.'),
        L('Because term 1 starts at a₁ before any multiplications happen, reaching term n requires n − 1 multiplications by r: aₙ = a₁·rⁿ⁻¹. For 5, 10, 20, … (where a₁ = 5 and r = 2), term 8 is a₈ = 5·2⁷ = 5·128 = 640.',
          'Como el término 1 empieza en a₁ antes de multiplicar, llegar al término n requiere n − 1 multiplicaciones por r: aₙ = a₁·rⁿ⁻¹. Para 5, 10, 20, … (con a₁ = 5 y r = 2), el término 8 es a₈ = 5·2⁷ = 5·128 = 640.'),
        L('In tables with equal x-steps, a constant difference (+d) signals linear change while a constant ratio (×r) signals exponential change. Word clues match: adding a fixed amount ("$50 per year") is linear, while changing by a fixed percent ("5% per year") or doubling is exponential. Because linear change adds the same fixed step forever whereas exponential growth (r > 1) multiplies a larger and larger current total each time, exponential growth ALWAYS eventually overtakes linear growth — even with a smaller initial value and a huge linear slope (a $0.01 penny doubling daily reaches $5368709.12 on day 30, dwarfing $100 per day, or $3000).',
          'En tablas con pasos iguales en x, una diferencia constante (+d) indica cambio lineal mientras que un cociente constante (×r) indica cambio exponencial. Las pistas verbales coinciden: sumar una cantidad fija («$50 por año») es lineal, mientras cambiar un porcentaje fijo («5% por año») o duplicar es exponencial. Como el cambio lineal suma siempre el mismo paso fijo mientras el crecimiento exponencial (r > 1) multiplica un total cada vez mayor, el crecimiento exponencial SIEMPRE termina superando al lineal — incluso con menor valor inicial y una gran pendiente lineal (un centavo de $0.01 duplicado cada día llega a $5368709.12 el día 30, muy por encima de $100 al día, o $3000).'),
      ],
      visuals: [
        {
          after: 1,
          graphic: {
            kind: 'ladder',
            title: L('Finding term 8 of 5, 10, 20, … with aₙ = a₁·rⁿ⁻¹', 'Hallar el término 8 de 5, 10, 20, … con aₙ = a₁·rⁿ⁻¹'),
            steps: [
              { parts: ['r', '10 ÷ 5 = 2'], note: L('Common ratio: divide a term by the previous one', 'Razón común: divide un término entre el anterior') },
              { parts: ['a₈', '5 · 2⁸⁻¹'], note: L('8 − 1 = 7 steps from term 1', '8 − 1 = 7 pasos desde el término 1') },
              { parts: ['a₈', '5 · 2⁷'], op: '2⁷ = 128', note: L('Evaluate the power before multiplying by 5', 'Calcula la potencia antes de multiplicar por 5') },
              { parts: ['a₈', '640'], badge: { tone: 'good', text: L('Term 8 = 640', 'Término 8 = 640') } },
            ],
          },
        },
        {
          after: 2,
          graphic: {
            kind: 'scene',
            title: L('Linear (+50 each step) vs. Exponential (×1.5 each step)', 'Lineal (+50 cada paso) frente a exponencial (×1.5 cada paso)'),
            frames: [
              {
                scene: { kind: 'plane', x: [-1, 5], y: [0, 800], yScale: 100,
                  fns: [{ f: { type: 'line', m: 50, b: 100 }, label: 'y = 100 + 50x', tone: 'accent2' }],
                  points: [{ x: 0, y: 100, tone: 'accent2' }, { x: 1, y: 150, tone: 'accent2' }] },
                caption: L('Linear y = 100 + 50x climbs at the same steady +50 every step.', 'La lineal y = 100 + 50x sube siempre a ritmo constante de +50.'),
              },
              {
                scene: { kind: 'plane', x: [-1, 5], y: [0, 800], yScale: 100,
                  fns: [{ f: { type: 'line', m: 50, b: 100 }, label: 'y = 100 + 50x', tone: 'accent2' }, { f: { type: 'exp', a: 100, b: 1.5 }, label: 'y = 100·1.5ˣ' }],
                  points: [{ x: 0, y: 100, tone: 'ink' }, { x: 1, y: 150, label: '(1, 150)', tone: 'ink' }] },
                caption: L('Both start at 100 and match at x = 1 (150).', 'Ambas empiezan en 100 y coinciden en x = 1 (150).'),
              },
              {
                scene: { kind: 'plane', x: [-1, 5], y: [0, 800], yScale: 100,
                  fns: [{ f: { type: 'line', m: 50, b: 100 }, label: 'y = 100 + 50x', tone: 'accent2' }, { f: { type: 'exp', a: 100, b: 1.5 }, label: 'y = 100·1.5ˣ' }],
                  points: [{ x: 5, y: 350, label: '350', tone: 'accent2' }, { x: 5, y: 759.375, label: '759', tone: 'accent' }] },
                caption: L('By x = 5, exponential multiplying (759) pulls far ahead of linear adding (350).', 'En x = 5, multiplicar exponencialmente (759) deja atrás a sumar (350).'),
              },
            ],
          },
        },
      ],
      keyPoints: [
        { label: L('Common ratio r', 'Razón común r'), text: L('Divide a term by the previous term (a₂ ÷ a₁). A ratio between 0 and 1 shrinks the terms.', 'Divide un término entre el anterior (a₂ ÷ a₁). Una razón entre 0 y 1 reduce los términos.') },
        { label: L('Explicit nth term', 'Término n-ésimo explícito'), text: L('aₙ = a₁·rⁿ⁻¹ uses n − 1 because term 1 has not multiplied by r yet.', 'aₙ = a₁·rⁿ⁻¹ usa n − 1 porque el término 1 aún no se ha multiplicado por r.') },
        { label: L('Linear vs. exponential', 'Lineal frente a exponencial'), text: L('Constant differences (+d) mean arithmetic/linear; constant ratios (×r) mean geometric/exponential.', 'Diferencias constantes (+d) indican aritmética/lineal; cocientes constantes (×r), geométrica/exponencial.') },
        { label: L('Long-run dominance', 'Dominio a largo plazo'), text: L('Any exponential growth with r > 1 eventually surpasses any linear pattern, no matter how large the linear head start.', 'Todo crecimiento exponencial con r > 1 acaba superando a cualquier patrón lineal, sin importar la ventaja inicial.') },
      ],
      watchOut: L('Do not use n instead of n − 1 in the exponent, and do not multiply a₁ by r before raising r to the power. For a₁ = 2 and r = 3, term 5 is a₅ = 2·3⁴ = 2·81 = 162 — not 2·3⁵ = 486 and not (2·3)⁴.',
        'No uses n en lugar de n − 1 en el exponente, ni multipliques a₁ por r antes de elevar r a la potencia. Con a₁ = 2 y r = 3, el término 5 es a₅ = 2·3⁴ = 2·81 = 162, no 2·3⁵ = 486 ni (2·3)⁴.'),
      callout: L('Exponential growth starts slowly, then overtakes every linear pattern.', 'El crecimiento exponencial empieza despacio y luego supera a cualquier patrón lineal.'),
      interactive: {
        kind: 'machine',
        goal: L('The machine starts at 3 and multiplies by 2 at each step. Predict the next terms, then label a table as linear or exponential.', 'La máquina empieza en 3 y multiplica por 2 en cada paso. Predice los términos siguientes y después clasifica una tabla como lineal o exponencial.'),
        hint: L('Multiply the last term by 2: 3, 6, 12, 24, … A table with a constant difference is linear; a constant ratio means exponential.', 'Multiplica el último término por 2: 3, 6, 12, 24, … Una tabla con diferencia constante es lineal; con cociente constante, exponencial.'),
        params: { mode: 'sequence', kind: 'geom', a1: 3, r: 2, classify: true },
      },
      examples: GEOMETRIC, figure: GEOMETRIC_FIGURE,
      quiz: quiz('9.4', 'linear-vs-exponential', [
        { q: ['What is the common ratio of 4, 12, 36, …?', '¿Cuál es la razón común de 4, 12, 36, …?'], choices: ['8', '3', '4', '1/3'], answer: 1,
          why: ['Divide a term by the one before it: 12 ÷ 4 = 3 and 36 ÷ 12 = 3, so r = 3. The difference 12 − 4 = 8 is not constant (36 − 12 = 24), and dividing the other way round gives 1/3.',
            'Divide un término entre el anterior: 12 ÷ 4 = 3 y 36 ÷ 12 = 3, así que r = 3. La diferencia 12 − 4 = 8 no es constante (36 − 12 = 24), y dividir al revés da 1/3.'] },
        { q: ['What is the next term of 80, 40, 20, …?', '¿Cuál es el siguiente término de 80, 40, 20, …?'], choices: ['0', '5', '10', '−20'], answer: 2,
          why: ['Each term is half of the one before (r = 1/2), so the next term is 20 ÷ 2 = 10. The differences, −40 and −20, are not constant, so subtracting a fixed amount does not continue the pattern.',
            'Cada término es la mitad del anterior (r = 1/2), así que el siguiente es 20 ÷ 2 = 10. Las diferencias, −40 y −20, no son constantes, así que restar una cantidad fija no continúa el patrón.'] },
        { q: ['A geometric sequence has a₁ = 2 and r = 3. What is a₅?', 'Una sucesión geométrica tiene a₁ = 2 y r = 3. ¿Cuánto vale a₅?'], choices: ['486', '14', '162', '30'], answer: 2,
          why: ['From a₁ to a₅ there are 4 steps, so multiply by 3 four times: a₅ = 2·3⁴ = 2·81 = 162. Using 3⁵ counts one step too many, and adding 3 each time would be an arithmetic sequence.',
            'De a₁ a a₅ hay 4 pasos, así que multiplica por 3 cuatro veces: a₅ = 2·3⁴ = 2·81 = 162. Usar 3⁵ cuenta un paso de más, y sumar 3 cada vez sería una sucesión aritmética.'] },
        { q: ['Each list gives y for x = 0, 1, 2, 3. Which one shows exponential change?', 'Cada lista da y para x = 0, 1, 2, 3. ¿Cuál muestra un cambio exponencial?'], choices: ['5, 10, 15, 20', '5, 10, 20, 40', '5, 7, 11, 17', '40, 30, 20, 10'], answer: 1,
          why: ['In 5, 10, 20, 40 every y is 2 times the one before: a constant ratio, so the change is exponential. 5, 10, 15, 20 and 40, 30, 20, 10 change by a constant difference, so they are linear. 5, 7, 11, 17 speeds up, but its ratios are not constant.',
            'En 5, 10, 20, 40 cada y es el doble de la anterior: un cociente constante, así que el cambio es exponencial. 5, 10, 15, 20 y 40, 30, 20, 10 cambian con una diferencia constante, así que son lineales. 5, 7, 11, 17 se acelera, pero sus cocientes no son constantes.'] },
        { q: ['Plan A starts at $1,000 and adds $100 a month. Plan B starts at $10 and doubles every month. Which is larger after 10 months?', 'El plan A empieza con $1,000 y suma $100 al mes. El plan B empieza con $10 y se duplica cada mes. ¿Cuál es mayor al cabo de 10 meses?'],
          choices: [['Plan A: $2,000 against $200', 'El plan A: $2,000 frente a $200'], ['Plan A: $2,000 against $110', 'El plan A: $2,000 frente a $110'], ['Plan B: $10,240 against $2,000', 'El plan B: $10,240 frente a $2,000'], ['Plan A: $2,000 against $1,024', 'El plan A: $2,000 frente a $1,024']], answer: 2,
          why: ['Plan A adds: 1000 + 100·10 = $2,000. Plan B multiplies by 2 ten times: 10·2¹⁰ = 10·1024 = $10,240. Plan B starts 100 times smaller and still ends up far ahead.',
            'El plan A suma: 1000 + 100·10 = $2,000. El plan B multiplica por 2 diez veces: 10·2¹⁰ = 10·1024 = $10,240. El plan B empieza 100 veces más pequeño y aun así termina muy por delante.'] },
      ]),
    },
  ],
}

/* ---------- Practice generators: typed answers, single numbers ---------- */

const pick = <T>(rand: Rand, xs: T[]) => xs[int(rand, 0, xs.length - 1)]
const find = (k: string, eq: string): [string, string] => [`Find ${k}: ${eq}`, `Halla ${k}: ${eq}`]

function exponents(rand: Rand = Math.random): Question {
  const s = 'zero-negative-exponents'
  switch (int(rand, 0, 5)) {
    case 0: {
      const k = int(rand, 2, 9), b = int(rand, 2, 12)
      return make(s, [`What is ${k} × ${b}⁰?`, `¿Cuánto vale ${k} × ${b}⁰?`], n(k), [
        `Any nonzero number to the power 0 is 1, so ${k} × ${b}⁰ = ${k} × 1 = ${k}.`,
        `Cualquier número distinto de cero elevado a 0 es 1, así que ${k} × ${b}⁰ = ${k} × 1 = ${k}.`])
    }
    case 1: {
      const b = int(rand, 2, 5), e = int(rand, 1, b === 2 ? 4 : b === 3 ? 3 : 2), d = b ** e
      const line = e > 1 ? `${b}⁻${sup(e)} = 1 ÷ ${b}${sup(e)} = 1/${d}` : `${b}⁻¹ = 1/${d}`
      return make(s, [`What is ${b}⁻${sup(e)}?`, `¿Cuánto vale ${b}⁻${sup(e)}?`], `1/${d}`, [
        `A negative exponent means one over: ${line}.`, `Un exponente negativo significa «uno entre»: ${line}.`])
    }
    case 2: {
      const a = int(rand, 2, 9), b = -int(rand, 1, 9), v = a + b
      return make(s, find('n', `x${sup(a)} · x${sup(b)} = xⁿ`), n(v), [
        `Multiplying powers of the same base adds the exponents: ${a} + ${par(b)} = ${n(v)}, so n = ${n(v)}.`,
        `Al multiplicar potencias de la misma base se suman los exponentes: ${a} + ${par(b)} = ${n(v)}, así que n = ${n(v)}.`])
    }
    case 3: {
      const m = `${int(rand, 1, 9)}.${int(rand, 1, 9)}`, p = -int(rand, 2, 6)
      const dec = `0.${'0'.repeat(-p - 1)}${m.replace('.', '')}`
      return make(s, find('n', `${dec} = ${m} × 10ⁿ`), n(p), [
        `Move the decimal point ${-p} places to the right to reach ${m}, a number between 1 and 10. The number is less than 1, so the power is negative: n = ${n(p)}.`,
        `Mueve el punto decimal ${-p} lugares a la derecha hasta llegar a ${m}, un número entre 1 y 10. El número es menor que 1, así que la potencia es negativa: n = ${n(p)}.`])
    }
    case 4: {
      const f1 = int(rand, 2, 4), f2 = int(rand, 1, Math.floor(9 / f1)), e1 = int(rand, 2, 8), e2 = nonZero(rand, -5, 8), v = e1 + e2
      return make(s, find('n', `(${f1} × 10${sup(e1)})(${f2} × 10${sup(e2)}) = ${f1 * f2} × 10ⁿ`), n(v), [
        `Multiply the front numbers, ${f1} × ${f2} = ${f1 * f2}, and add the powers of 10: ${e1} + ${par(e2)} = ${n(v)}. So n = ${n(v)}.`,
        `Multiplica los números de delante, ${f1} × ${f2} = ${f1 * f2}, y suma las potencias de 10: ${e1} + ${par(e2)} = ${n(v)}. Así que n = ${n(v)}.`])
    }
    default: {
      const d1 = int(rand, 1, 9), d2 = int(rand, 1, 9), e = int(rand, 2, 4), v = `${d1}${d2}${'0'.repeat(e - 1)}`
      return make(s, [`Write ${d1}.${d2} × 10${sup(e)} as an ordinary number.`, `Escribe ${d1}.${d2} × 10${sup(e)} como un número sin potencias.`], v, [
        `10${sup(e)} = ${10 ** e}, so ${d1}.${d2} × 10${sup(e)} = ${v}: the decimal point moves ${e} places to the right.`,
        `10${sup(e)} = ${10 ** e}, así que ${d1}.${d2} × 10${sup(e)} = ${v}: el punto decimal se mueve ${e} lugares a la derecha.`])
    }
  }
}

function radicals(rand: Rand = Math.random): Question {
  const s = 'radicals'
  switch (int(rand, 0, 4)) {
    case 0: {
      const k = int(rand, 2, 15)
      return make(s, [`What is √${k * k}?`, `¿Cuánto vale √${k * k}?`], n(k), [`${k}² = ${k * k}, so √${k * k} = ${k}.`, `${k}² = ${k * k}, así que √${k * k} = ${k}.`])
    }
    case 1: {
      // m has no square factor, so k² is the largest perfect square in k²m
      const k = int(rand, 2, 9), m = pick(rand, [2, 3, 5, 6, 7, 10]), N = k * k * m
      return make(s, find('k', `√${N} = k√${m}`), n(k), [
        `The largest perfect square that divides ${N} is ${k * k}: √${N} = √${k * k}·√${m} = ${k}√${m}, so k = ${k}.`,
        `El mayor cuadrado perfecto que divide a ${N} es ${k * k}: √${N} = √${k * k}·√${m} = ${k}√${m}, así que k = ${k}.`])
    }
    case 2: {
      let N = 0
      while (!N || Number.isInteger(Math.sqrt(N))) N = int(rand, 2, 150)
      const r = Math.floor(Math.sqrt(N)), lo = r * r, hi = (r + 1) ** 2
      return make(s, [`√${N} lies between two consecutive whole numbers. Find n: n < √${N} < n + 1`, `√${N} está entre dos números enteros consecutivos. Halla n: n < √${N} < n + 1`], n(r), [
        `${r}² = ${lo} and ${r + 1}² = ${hi}. Since ${lo} < ${N} < ${hi}, √${N} lies between ${r} and ${r + 1}, so n = ${r}.`,
        `${r}² = ${lo} y ${r + 1}² = ${hi}. Como ${lo} < ${N} < ${hi}, √${N} está entre ${r} y ${r + 1}, así que n = ${r}.`])
    }
    case 3: {
      const m = pick(rand, [2, 3, 5, 6, 7]), p = int(rand, 2, 9), q = int(rand, 1, p - 1), plus = int(rand, 0, 1) === 1
      const v = plus ? p + q : p - q, op = plus ? '+' : '−', qs = q === 1 ? '' : q
      return make(s, find('k', `${p}√${m} ${op} ${qs}√${m} = k√${m}`), n(v), [
        `${p}√${m} and ${qs}√${m} are like radicals, so combine the numbers in front: ${p} ${op} ${q} = ${v}. So k = ${v}.`,
        `${p}√${m} y ${qs}√${m} son radicales semejantes, así que combina los números de delante: ${p} ${op} ${q} = ${v}. Así que k = ${v}.`])
    }
    default: {
      const [a, b, c] = pick(rand, [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20]])
      return make(s, [`What is √(${a * a} + ${b * b})?`, `¿Cuánto vale √(${a * a} + ${b * b})?`], n(c), [
        `Add inside the root first: ${a * a} + ${b * b} = ${c * c}, and √${c * c} = ${c}. Taking the roots one by one would give ${a} + ${b} = ${a + b}, which is wrong.`,
        `Primero suma dentro de la raíz: ${a * a} + ${b * b} = ${c * c}, y √${c * c} = ${c}. Sacar las raíces por separado daría ${a} + ${b} = ${a + b}, que es un error.`])
    }
  }
}

const GROW: Record<number, [string, string]> = { 2: ['doubles', 'se duplica'], 3: ['triples', 'se triplica'] }
// Each context: prompt with start a, growth word w and t steps, plus the step unit for the explanation.
const CONTEXTS: { say: (a: number, w: [string, string], t: number) => [string, string]; unit: [string, string] }[] = [
  { say: (a, w, t) => [`A culture of ${a} bacteria ${w[0]} every hour. How many bacteria are there after ${t} hours?`, `Un cultivo de ${a} bacterias ${w[1]} cada hora. ¿Cuántas bacterias hay al cabo de ${t} horas?`], unit: ['hour', 'hora'] },
  { say: (a, w, t) => [`A video has ${a} views, and the number of views ${w[0]} every day. How many views does it have ${t} days later?`, `Un video tiene ${a} visualizaciones, y esa cifra ${w[1]} cada día. ¿Cuántas visualizaciones tiene ${t} días después?`], unit: ['day', 'día'] },
  { say: (a, w, t) => [`A patch of algae covers ${a} cm² of a pond, and its area ${w[0]} every week. What area does it cover, in cm², after ${t} weeks?`, `Una mancha de algas cubre ${a} cm² de un estanque, y su área ${w[1]} cada semana. ¿Qué área cubre, en cm², al cabo de ${t} semanas?`], unit: ['week', 'semana'] },
]

function exponential(rand: Rand = Math.random): Question {
  const s = 'exponential-functions'
  switch (int(rand, 0, 2)) {
    case 0: {
      const a = int(rand, 2, 9), b = int(rand, 2, 5), x = int(rand, 1, b > 3 ? 3 : 4), y = a * b ** x
      return make(s, [`If y = ${a}·${b}ˣ, what is y when x = ${x}?`, `Si y = ${a}·${b}ˣ, ¿cuánto vale y cuando x = ${x}?`], n(y), [
        `Substitute x = ${x}: y = ${a}·${b}${sup(x)} = ${a}·${b ** x} = ${y}.`, `Sustituye x = ${x}: y = ${a}·${b}${sup(x)} = ${a}·${b ** x} = ${y}.`])
    }
    case 1: {
      const a = pick(rand, [20, 50, 100, 200, 300, 500]), f = int(rand, 2, 3), t = int(rand, 2, f === 2 ? 5 : 4), y = a * f ** t
      const c = pick(rand, CONTEXTS)
      return make(s, c.say(a, GROW[f], t), n(y), [
        `The amount is multiplied by ${f} every ${c.unit[0]}, ${t} times: ${a}·${f}${sup(t)} = ${a}·${f ** t} = ${y}.`,
        `La cantidad se multiplica por ${f} cada ${c.unit[1]}, ${t} veces: ${a}·${f}${sup(t)} = ${a}·${f ** t} = ${y}.`])
    }
    default: {
      const k = int(rand, 3, 25), t = int(rand, 2, 4), a = k * 2 ** t, p = pick(rand, [2, 5, 8, 10])
      return make(s, [`A ${a} g sample of a radioactive substance halves every ${p} days. How many grams are left after ${p * t} days?`, `Una muestra de ${a} g de una sustancia radiactiva se reduce a la mitad cada ${p} días. ¿Cuántos gramos quedan al cabo de ${p * t} días?`], n(k), [
        `${p * t} days is ${t} halvings, one every ${p} days: ${a}·(1/2)${sup(t)} = ${a} ÷ ${2 ** t} = ${k}.`,
        `${p * t} días son ${t} reducciones a la mitad, una cada ${p} días: ${a}·(1/2)${sup(t)} = ${a} ÷ ${2 ** t} = ${k}.`])
    }
  }
}

function geometric(rand: Rand = Math.random): Question {
  const s = 'linear-vs-exponential', a = int(rand, 1, 9)
  switch (int(rand, 0, 2)) {
    case 0: {
      const r = int(rand, 2, 4), k = int(rand, 4, r === 2 ? 9 : r === 3 ? 7 : 6), v = a * r ** (k - 1), ak = `a${sub(k)}`
      const list = `${a}, ${a * r}, ${a * r * r}, …`
      return make(s, [`Find ${ak} in the geometric sequence ${list}`, `Halla ${ak} en la sucesión geométrica ${list}`], n(v), [
        `The ratio is r = ${a * r} ÷ ${a} = ${r}. From a₁ to ${ak} there are ${k - 1} steps: ${ak} = ${a}·${r}${sup(k - 1)} = ${a}·${r ** (k - 1)} = ${v}.`,
        `La razón es r = ${a * r} ÷ ${a} = ${r}. De a₁ a ${ak} hay ${k - 1} pasos: ${ak} = ${a}·${r}${sup(k - 1)} = ${a}·${r ** (k - 1)} = ${v}.`])
    }
    case 1: {
      const halve = int(rand, 0, 1) === 1, r = int(rand, 2, 3)
      const terms = halve ? [16, 8, 4, 2].map(m => a * m) : [1, r, r * r, r ** 3].map(m => a * m)
      const last = terms[3], next = halve ? a : last * r, list = `${terms.join(', ')}, …`
      return make(s, [`What is the next term of ${list}?`, `¿Cuál es el siguiente término de ${list}?`], n(next), halve
        ? [`Each term is half of the one before (r = 1/2), so the next term is ${last} ÷ 2 = ${next}.`, `Cada término es la mitad del anterior (r = 1/2), así que el siguiente es ${last} ÷ 2 = ${next}.`]
        : [`Each term is ${r} times the one before, so the next term is ${last} × ${r} = ${next}.`, `Cada término es ${r} veces el anterior, así que el siguiente es ${last} × ${r} = ${next}.`])
    }
    default: {
      const r = int(rand, 2, 5), list = `${a}, ${a * r}, ${a * r * r}, …`
      return make(s, [`What is the common ratio of ${list}?`, `¿Cuál es la razón común de ${list}?`], n(r), [
        `Divide a term by the one before: ${a * r} ÷ ${a} = ${r} and ${a * r * r} ÷ ${a * r} = ${r}, so r = ${r}.`,
        `Divide un término entre el anterior: ${a * r} ÷ ${a} = ${r} y ${a * r * r} ÷ ${a * r} = ${r}, así que r = ${r}.`])
    }
  }
}

/** Practice generators for this unit, keyed by lesson skill. */
export const P9: Partial<Record<string, (rand?: Rand) => Question>> = {
  'zero-negative-exponents': exponents,
  radicals,
  'exponential-functions': exponential,
  'linear-vs-exponential': geometric,
}
