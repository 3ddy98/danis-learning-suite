// Unit 10: lessons 10.x. Spec: docs/NEXT-COURSE-PLAN.md section 5; format: docs/AUTHORING.md.
import { L, type Example, type LText, type Lesson, type Question, type Scene, type Unit } from '../../../types'
import type { Rand } from '../../../assessmentLogic'
import { quiz } from './kit'
import { int, nonZero, n, term, par, gcd, make } from '../practiceKit'

type Cell = [number, number]
const MIDDLE: Cell[] = [[0, 1], [1, 0]]
/** An area model: side lengths, the cell areas, and optionally the lit cells and a caption. */
const area = (rows: string[], cols: string[], cells?: string[][], focus?: Cell[], label?: LText): Scene =>
  ({ kind: 'area', rows, cols, ...(cells && { cells }), ...(focus && { focus }), ...(label && { label }) })

/* ---------- 10.1 ---------- */
const SPECIAL: Example[] = [
  {
    title: L('Expand (2x − 3)²', 'Desarrolla (2x − 3)²'),
    start: '(2x − 3)²',
    scene: { kind: 'area', rows: ['2x', '−3'], cols: ['2x', '−3'], missing: [[0, 0], [0, 1], [1, 0], [1, 1]], label: L('(2x − 3)² is a square with sides 2x − 3: four areas to find.', '(2x − 3)² es un cuadrado de lado 2x − 3: hay cuatro áreas que hallar.') },
    steps: [
      {
        op: 'rewrite', do: L('Match (a − b)² with a = 2x and b = 3', 'Compara con (a − b)², con a = 2x y b = 3'), focus: '(2x − 3)²', math: 'a = 2x, b = 3',
        why: L('(2x − 3)² is a difference squared, so it follows (a − b)² = a² − 2ab + b².', '(2x − 3)² es una diferencia al cuadrado, así que sigue (a − b)² = a² − 2ab + b².'),
        alts: [
          { do: L('Square each term: 4x² − 9', 'Eleva cada término al cuadrado: 4x² − 9'), why: L('A square does not pass through a minus sign: (2x − 3)² = (2x − 3)(2x − 3), which has a middle term.', 'El cuadrado no se reparte en una resta: (2x − 3)² = (2x − 3)(2x − 3), que tiene término central.') },
          { do: L('Take a = 2 and b = 3', 'Toma a = 2 y b = 3'), why: L('The whole first term is 2x, so a = 2x. With a = 2 the x would be lost.', 'El primer término entero es 2x, así que a = 2x. Con a = 2 se perdería la x.') },
        ],
      },
      {
        op: 'substitute', do: L('Put a and b into a² − 2ab + b²', 'Sustituye a y b en a² − 2ab + b²'), focus: 'a = 2x, b = 3', math: '(2x)² − 2·2x·3 + 3²',
        why: L('Each letter of the pattern stands for a whole term, so 2x goes in brackets.', 'Cada letra del patrón representa un término entero, así que 2x va entre paréntesis.'),
        alts: [
          { do: L('Use a² + 2ab + b²', 'Usa a² + 2ab + b²'), why: L('That is the pattern for a sum. With a minus sign, the middle term is −2ab.', 'Ese es el patrón de una suma. Con un signo menos, el término central es −2ab.') },
          { do: L('Drop the 2 in the middle term: (2x)² − 2x·3 + 3²', 'Omite el 2 del término central: (2x)² − 2x·3 + 3²'), why: L('The square has two matching −6x rectangles, so the middle term is twice a·b: −2·2x·3 = −12x, not −6x.', 'El cuadrado tiene dos rectángulos iguales de −6x, así que el término central es el doble de a·b: −2·2x·3 = −12x, no −6x.') },
        ],
      },
      {
        op: 'evaluate', do: L('Work out each term', 'Calcula cada término'), focus: '(2x)² − 2·2x·3 + 3²', math: '4x² − 12x + 9',
        why: L('(2x)² = 4x², 2·2x·3 = 12x and 3² = 9.', '(2x)² = 4x², 2·2x·3 = 12x y 3² = 9.'),
        scene: area(['2x', '−3'], ['2x', '−3'], [['4x²', '−6x'], ['−6x', '9']], MIDDLE, L('The two middle rectangles, −6x and −6x, make −12x.', 'Los dos rectángulos centrales, −6x y −6x, forman −12x.')),
        alts: [
          { do: L('Write (2x)² as 2x²', 'Escribe (2x)² como 2x²'), why: L('The 2 is squared too: 2x · 2x = 4x².', 'El 2 también se eleva al cuadrado: 2x · 2x = 4x².') },
          { do: L('End with −9', 'Termina con −9'), why: L('The last term is (−3)(−3) = +9. A square is never negative.', 'El último término es (−3)(−3) = +9. Un cuadrado nunca es negativo.') },
        ],
      },
    ],
    check: { math: '(2·1 − 3)² = 4 − 12 + 9 = 1', why: L('Try x = 1: (2 − 3)² = (−1)² = 1, and 4 − 12 + 9 = 1 too.', 'Prueba con x = 1: (2 − 3)² = (−1)² = 1, y 4 − 12 + 9 = 1 también.') },
    answer: L('4x² − 12x + 9', '4x² − 12x + 9'),
  },
  {
    title: L('Expand (x + 7)(x − 7)', 'Desarrolla (x + 7)(x − 7)'),
    start: '(x + 7)(x − 7)',
    steps: [
      {
        op: 'distribute', do: L('Multiply every term by every term', 'Multiplica cada término por cada término'), focus: '(x + 7)(x − 7)', math: 'x² − 7x + 7x − 49',
        why: L('Each term of the first bracket multiplies each term of the second: four products.', 'Cada término del primer paréntesis multiplica a cada término del segundo: cuatro productos.'),
        scene: area(['x', '7'], ['x', '−7'], [['x²', '−7x'], ['7x', '−49']]),
        alts: [
          { do: L('Make the last term 7 × 7 = 49', 'Haz el último término 7 × 7 = 49'), why: L('The last terms are +7 and −7, so their product is −49.', 'Los últimos términos son +7 y −7, así que su producto es −49.') },
          { do: L('Add 7 and −7 instead of multiplying: x² + 0', 'Suma 7 y −7 en vez de multiplicar: x² + 0'), why: L('The constants in the two brackets multiply, giving 7 × (−7) = −49, not 7 + (−7) = 0.', 'Las constantes de los dos paréntesis se multiplican, dando 7 × (−7) = −49, no 7 + (−7) = 0.') },
        ],
      },
      {
        op: 'combine', do: L('Combine −7x + 7x = 0', 'Combina −7x + 7x = 0'), focus: '− 7x + 7x', math: 'x² − 49',
        why: L('The middle terms are opposites, so they cancel. That is why a sum times a difference has no middle term.', 'Los términos centrales son opuestos, así que se cancelan. Por eso una suma por una diferencia no tiene término central.'),
        scene: area(['x', '7'], ['x', '−7'], [['x²', '−7x'], ['7x', '−49']], MIDDLE, L('The middle rectangles, −7x and 7x, cancel.', 'Los rectángulos centrales, −7x y 7x, se cancelan.')),
        alts: [
          { do: L('Write −14x', 'Escribe −14x'), why: L('−7x and +7x are opposites: they add to 0, not −14x.', '−7x y +7x son opuestos: suman 0, no −14x.') },
          { do: L('Keep +x when they cancel: x² + x − 49', 'Deja +x al cancelarse: x² + x − 49'), why: L('−7x + 7x = 0x = 0, not 1x. Opposite terms disappear completely, leaving x² − 49.', '−7x + 7x = 0x = 0, no 1x. Los términos opuestos desaparecen por completo y queda x² − 49.') },
        ],
      },
    ],
    check: { math: '(10 + 7)(10 − 7) = 51 = 10² − 49', why: L('Try x = 10: 17 × 3 = 51, and 100 − 49 = 51.', 'Prueba con x = 10: 17 × 3 = 51, y 100 − 49 = 51.') },
    answer: L('x² − 49', 'x² − 49'),
  },
  {
    title: L('Work out 31 × 29 in your head', 'Calcula 31 × 29 mentalmente'),
    start: '31 × 29',
    steps: [
      {
        op: 'rewrite', do: L('Write it as (30 + 1)(30 − 1)', 'Escríbelo como (30 + 1)(30 − 1)'), focus: '31 × 29', math: '(30 + 1)(30 − 1)',
        why: L('31 and 29 sit 1 either side of 30, so the product is a sum times a difference.', '31 y 29 están a 1 de 30, uno por cada lado, así que el producto es una suma por una diferencia.'),
        alts: [
          { do: L('Round both to 30: 30 × 30', 'Redondea los dos a 30: 30 × 30'), why: L('Rounding changes the product. Writing 31 and 29 as 30 + 1 and 30 − 1 keeps it exact.', 'Redondear cambia el producto. Escribir 31 y 29 como 30 + 1 y 30 − 1 lo mantiene exacto.') },
          { do: L('Write it as (30 + 1)(20 + 9)', 'Escríbelo como (30 + 1)(20 + 9)'), why: L('That is equal to 31 × 29, but the two brackets do not share the same a and b, so the difference-of-squares shortcut does not apply.', 'Eso vale igual que 31 × 29, pero los dos paréntesis no comparten los mismos a y b, así que no se aplica el atajo de diferencia de cuadrados.') },
        ],
      },
      {
        op: 'rewrite', do: L('Use (a + b)(a − b) = a² − b²', 'Usa (a + b)(a − b) = a² − b²'), focus: '(30 + 1)(30 − 1)', math: '30² − 1²',
        why: L('A sum times a difference is a difference of squares.', 'Una suma por una diferencia es una diferencia de cuadrados.'),
        scene: area(['30', '1'], ['30', '−1'], [['900', '−30'], ['30', '−1']], MIDDLE, L('The middle rectangles, −30 and 30, cancel, leaving 900 − 1.', 'Los rectángulos centrales, −30 y 30, se cancelan, y queda 900 − 1.')),
        alts: [
          { do: L('Write 30² + 1²', 'Escribe 30² + 1²'), why: L('The middle terms cancel and leave a minus sign: (a + b)(a − b) = a² − b².', 'Los términos centrales se cancelan y dejan un signo menos: (a + b)(a − b) = a² − b².') },
          { do: L('Keep a middle term: 30² − 60 − 1²', 'Deja un término central: 30² − 60 − 1²'), why: L('The two middle products are +30 and −30, which add to 0, so only 30² − 1² remains.', 'Los dos productos centrales son +30 y −30, que suman 0, así que solo queda 30² − 1².') },
        ],
      },
      {
        op: 'evaluate', do: L('Evaluate 900 − 1', 'Calcula 900 − 1'), focus: '30² − 1²', math: '899',
        why: L('30² = 900 and 1² = 1.', '30² = 900 y 1² = 1.'),
        alts: [
          { do: L('Stop at 900', 'Quédate en 900'), why: L('30² is only the first part: 1² still comes off, which gives 899.', '30² es solo la primera parte: aún hay que restar 1², lo que da 899.') },
          { do: L('Compute 30² as 30 × 2 = 60', 'Calcula 30² como 30 × 2 = 60'), why: L('Squaring multiplies 30 by itself: 30 × 30 = 900, not 30 × 2 = 60. Then 900 − 1 = 899.', 'Elevar al cuadrado multiplica 30 por sí mismo: 30 × 30 = 900, no 30 × 2 = 60. Luego 900 − 1 = 899.') },
        ],
      },
    ],
    check: { math: '31 × 30 − 31 = 899', why: L('The long way agrees: 31 × 29 is 31 × 30 minus one 31, so 930 − 31 = 899.', 'Por el camino largo sale lo mismo: 31 × 29 es 31 × 30 menos un 31, así que 930 − 31 = 899.') },
    answer: L('899', '899'),
  },
]
const SPECIAL_FIGURE: Lesson['figure'] = {
  scene: area(['x', '3'], ['x', '3'], [['x²', '3x'], ['3x', '9']], MIDDLE),
  caption: L('A square with sides x + 3: an x² corner, a 9 corner, and two 3x rectangles that make the middle term, 6x. So (x + 3)² = x² + 6x + 9.', 'Un cuadrado de lado x + 3: una esquina x², una esquina 9 y dos rectángulos 3x que forman el término central, 6x. Así que (x + 3)² = x² + 6x + 9.'),
}

/* ---------- 10.2 ---------- */
const unknown = (cells: string[][]) => area(['?', '?'], ['?', '?'], cells, undefined, L('The four terms fill the cells of a rectangle whose sides are still unknown.', 'Los cuatro términos llenan las celdas de un rectángulo cuyos lados aún no se conocen.'))
const sides = (rows: string[], cols: string[], cells: string[][]) => area(rows, cols, cells, undefined, L('Each row and each column now has its side length: those are the factors.', 'Cada fila y cada columna ya tiene la longitud de su lado: esos son los factores.'))
const AC: Example[] = [
  {
    title: L('Factor 3x² + 10x + 8', 'Factoriza 3x² + 10x + 8'),
    start: '3x² + 10x + 8',
    steps: [
      {
        op: 'rewrite', do: L('Split 10x into 6x + 4x', 'Separa 10x en 6x + 4x'), focus: '10x', math: '3x² + 6x + 4x + 8',
        why: L('a·c = 3·8 = 24, and 6 and 4 are the pair with product 24 and sum 10.', 'a·c = 3·8 = 24, y 6 y 4 son el par con producto 24 y suma 10.'),
        scene: unknown([['3x²', '6x'], ['4x', '8']]),
        alts: [
          { do: L('Split 10x into 8x + 2x', 'Separa 10x en 8x + 2x'), why: L('8 + 2 = 10, but 8 · 2 = 16, not a·c = 24, so the groups will not share a bracket.', '8 + 2 = 10, pero 8 · 2 = 16, no a·c = 24, así que los grupos no compartirán paréntesis.') },
          { do: L('Look for a pair with product 8', 'Busca un par con producto 8'), why: L('With a ≠ 1 the pair must multiply to a·c = 24, not to c = 8.', 'Con a ≠ 1 su producto debe ser a·c = 24, no c = 8.') },
        ],
      },
      {
        op: 'factor', do: L('Take out the GCF of each pair', 'Saca el MCD de cada par'), focus: '3x² + 6x + 4x + 8', math: '3x(x + 2) + 4(x + 2)',
        why: L('3x² + 6x shares 3x and 4x + 8 shares 4. Both leave the same bracket, (x + 2).', '3x² + 6x comparten 3x y 4x + 8 comparten 4. Los dos dejan el mismo paréntesis, (x + 2).'),
        alts: [
          { do: L('Take out only x from 3x² + 6x', 'Saca solo x de 3x² + 6x'), why: L('3 is common too. Take out 3x, the whole GCF, so the bracket matches the other pair: (x + 2).', 'El 3 también es común. Saca 3x, el MCD completo, para que el paréntesis coincida con el del otro par: (x + 2).') },
          { do: L('Combine 6x + 4x back into 10x', 'Vuelve a combinar 6x + 4x en 10x'), why: L('Recombining undoes the split and takes you back to 3x² + 10x + 8. Keep all 4 terms and factor each pair instead.', 'Volver a juntarlos deshace la separación y regresa a 3x² + 10x + 8. Mantén los 4 términos y factoriza cada pareja.') },
        ],
      },
      {
        op: 'factor', do: L('Take out the common bracket (x + 2)', 'Saca el paréntesis común (x + 2)'), focus: '3x(x + 2) + 4(x + 2)', math: '(3x + 4)(x + 2)',
        why: L('Both groups contain (x + 2), so it is a common factor, just as 3k + 4k = (3 + 4)k.', 'Los dos grupos contienen (x + 2), así que es un factor común, igual que 3k + 4k = (3 + 4)k.'),
        scene: sides(['3x', '4'], ['x', '2'], [['3x²', '6x'], ['4x', '8']]),
        alts: [
          { do: L('Write (3x + 4)(x + 2)²', 'Escribe (3x + 4)(x + 2)²'), why: L('The common bracket comes out once, not once for each group.', 'El paréntesis común sale una sola vez, no una por cada grupo.') },
          { do: L('Keep a plus sign between the brackets: (3x + 4) + (x + 2)', 'Deja un signo más entre los paréntesis: (3x + 4) + (x + 2)'), why: L('Factoring writes the expression as a product, not a sum. Adding (3x + 4) + (x + 2) gives 4x + 6 instead of 3x² + 10x + 8.', 'Factorizar escribe la expresión como un producto, no como una suma. Sumar (3x + 4) + (x + 2) da 4x + 6 en vez de 3x² + 10x + 8.') },
        ],
      },
    ],
    check: { math: '(3x + 4)(x + 2) = 3x² + 10x + 8', why: L('Expanding gives 3x² + 6x + 4x + 8, and 6x + 4x = 10x.', 'Al desarrollar sale 3x² + 6x + 4x + 8, y 6x + 4x = 10x.') },
    answer: L('(3x + 4)(x + 2)', '(3x + 4)(x + 2)'),
  },
  {
    title: L('Factor 2x² − 5x − 3', 'Factoriza 2x² − 5x − 3'),
    start: '2x² − 5x − 3',
    steps: [
      {
        op: 'rewrite', do: L('Split −5x into −6x + x', 'Separa −5x en −6x + x'), focus: '− 5x', math: '2x² − 6x + x − 3',
        why: L('a·c = 2·(−3) = −6, and −6 and 1 multiply to −6 and add to −5.', 'a·c = 2·(−3) = −6, y −6 y 1 multiplicados dan −6 y sumados dan −5.'),
        scene: unknown([['2x²', '−6x'], ['x', '−3']]),
        alts: [
          { do: L('Split −5x into −3x − 2x', 'Separa −5x en −3x − 2x'), why: L('−3 · (−2) = 6, but a·c = −6: the pair needs opposite signs.', '−3 · (−2) = 6, pero a·c = −6: el par necesita signos opuestos.') },
          { do: L('Use −3 and 2', 'Usa −3 y 2'), why: L('−3 · 2 = −6, but −3 + 2 = −1, not −5.', '−3 · 2 = −6, pero −3 + 2 = −1, no −5.') },
        ],
      },
      {
        op: 'factor', do: L('Take out the GCF of each pair', 'Saca el MCD de cada par'), focus: '2x² − 6x + x − 3', math: '2x(x − 3) + 1(x − 3)',
        why: L('2x² − 6x shares 2x. The second pair only shares 1, and writing 1(x − 3) keeps the bracket in view.', '2x² − 6x comparten 2x. El segundo par solo comparte el 1, y escribir 1(x − 3) deja el paréntesis a la vista.'),
        alts: [
          { do: L('Take out −1 from x − 3', 'Saca −1 de x − 3'), why: L('That gives −1(−x + 3), which does not match (x − 3). Take out +1.', 'Eso da −1(−x + 3), que no coincide con (x − 3). Saca +1.') },
          { do: L('Take out only 2 from 2x² − 6x', 'Saca solo 2 de 2x² − 6x'), why: L('That leaves 2(x² − 3x), which does not match (x − 3). Pull out the x too so the common GCF is 2x.', 'Eso deja 2(x² − 3x), que no coincide con (x − 3). Saca también la x para que el MCD sea 2x.') },
        ],
      },
      {
        op: 'factor', do: L('Take out the common bracket (x − 3)', 'Saca el paréntesis común (x − 3)'), focus: '2x(x − 3) + 1(x − 3)', math: '(2x + 1)(x − 3)',
        why: L('Both groups contain (x − 3); what is left, 2x and 1, makes the other factor.', 'Los dos grupos contienen (x − 3); lo que queda, 2x y 1, forma el otro factor.'),
        scene: sides(['2x', '1'], ['x', '−3'], [['2x²', '−6x'], ['x', '−3']]),
        alts: [
          { do: L('Drop the 1: 2x(x − 3)', 'Quita el 1: 2x(x − 3)'), why: L('The second group is 1 times (x − 3), so the 1 joins 2x in the other bracket.', 'El segundo grupo es 1 por (x − 3), así que el 1 se une a 2x en el otro paréntesis.') },
          { do: L('Flip the sign to (2x − 1)(x − 3)', 'Cambia el signo a (2x − 1)(x − 3)'), why: L('The second group is +1(x − 3), so the coefficient joining 2x is +1, not −1. (2x − 1)(x − 3) would end in +3 instead of −3.', 'El segundo grupo es +1(x − 3), así que el coeficiente que acompaña a 2x es +1, no −1. (2x − 1)(x − 3) terminaría en +3 en vez de −3.') },
        ],
      },
    ],
    check: { math: '(2x + 1)(x − 3) = 2x² − 5x − 3', why: L('Expanding gives 2x² − 6x + x − 3, and −6x + x = −5x.', 'Al desarrollar sale 2x² − 6x + x − 3, y −6x + x = −5x.') },
    answer: L('(2x + 1)(x − 3)', '(2x + 1)(x − 3)'),
  },
  {
    title: L('Factor 6x² + 11x + 4', 'Factoriza 6x² + 11x + 4'),
    start: '6x² + 11x + 4',
    steps: [
      {
        op: 'rewrite', do: L('Split 11x into 8x + 3x', 'Separa 11x en 8x + 3x'), focus: '11x', math: '6x² + 8x + 3x + 4',
        why: L('a·c = 6·4 = 24, and 8 and 3 are the pair with product 24 and sum 11.', 'a·c = 6·4 = 24, y 8 y 3 son el par con producto 24 y suma 11.'),
        scene: unknown([['6x²', '8x'], ['3x', '4']]),
        alts: [
          { do: L('Split 11x into 6x + 5x', 'Separa 11x en 6x + 5x'), why: L('6 + 5 = 11, but 6 · 5 = 30, not a·c = 24.', '6 + 5 = 11, pero 6 · 5 = 30, no a·c = 24.') },
          { do: L('Look for a pair with product 4', 'Busca un par con producto 4'), why: L('With a ≠ 1 the pair must multiply to a·c = 24, not to c = 4.', 'Con a ≠ 1 su producto debe ser a·c = 24, no c = 4.') },
        ],
      },
      {
        op: 'factor', do: L('Take out the GCF of each pair', 'Saca el MCD de cada par'), focus: '6x² + 8x + 3x + 4', math: '2x(3x + 4) + 1(3x + 4)',
        why: L('6x² + 8x shares 2x, and 3x + 4 has only 1 in common. Both leave (3x + 4).', '6x² + 8x comparten 2x, y 3x + 4 solo tiene el 1 en común. Los dos dejan (3x + 4).'),
        alts: [
          { do: L('Take out only 2 from 6x² + 8x', 'Saca solo 2 de 6x² + 8x'), why: L('x is common too. Take out 2x so the bracket, 3x + 4, matches the second pair.', 'La x también es común. Saca 2x para que el paréntesis, 3x + 4, coincida con el segundo par.') },
          { do: L('Take out 3x from 6x² + 8x', 'Saca 3x de 6x² + 8x'), why: L('3 does not divide 8 evenly. The greatest common factor of 6x² and 8x is 2x, leaving (3x + 4).', '3 no divide exactamente a 8. El máximo común divisor de 6x² y 8x es 2x, lo que deja (3x + 4).') },
        ],
      },
      {
        op: 'factor', do: L('Take out the common bracket (3x + 4)', 'Saca el paréntesis común (3x + 4)'), focus: '2x(3x + 4) + 1(3x + 4)', math: '(2x + 1)(3x + 4)',
        why: L('Both groups contain (3x + 4); what is left, 2x and 1, makes the other factor.', 'Los dos grupos contienen (3x + 4); lo que queda, 2x y 1, forma el otro factor.'),
        scene: sides(['2x', '1'], ['3x', '4'], [['6x²', '8x'], ['3x', '4']]),
        alts: [
          { do: L('Write (3x + 4)²', 'Escribe (3x + 4)²'), why: L('The common bracket comes out once. What is left, 2x + 1, is the other factor.', 'El paréntesis común sale una sola vez. Lo que queda, 2x + 1, es el otro factor.') },
          { do: L('Drop the 1: 2x(3x + 4)', 'Quita el 1: 2x(3x + 4)'), why: L('The second group is +1(3x + 4), so the 1 must stay with 2x to form (2x + 1). Dropping it loses 3x + 4.', 'El segundo grupo es +1(3x + 4), así que el 1 debe quedarse con 2x para formar (2x + 1). Quitarlo hace perder 3x + 4.') },
        ],
      },
    ],
    check: { math: '(2x + 1)(3x + 4) = 6x² + 11x + 4', why: L('Expanding gives 6x² + 8x + 3x + 4, and 8x + 3x = 11x.', 'Al desarrollar sale 6x² + 8x + 3x + 4, y 8x + 3x = 11x.') },
    answer: L('(2x + 1)(3x + 4)', '(2x + 1)(3x + 4)'),
  },
]
const AC_FIGURE: Lesson['figure'] = {
  scene: area(['2x', '1'], ['x', '3'], [['2x²', '6x'], ['x', '3']]),
  caption: L('The terms of 2x² + 7x + 3 fill a rectangle: 2x² and 3 in opposite corners, and 7x split into 6x and x. Its sides, 2x + 1 and x + 3, are the factors.', 'Los términos de 2x² + 7x + 3 llenan un rectángulo: 2x² y 3 en esquinas opuestas, y 7x separado en 6x y x. Sus lados, 2x + 1 y x + 3, son los factores.'),
}

/* ---------- 10.3 ---------- */
const SPECIAL_FACTOR: Example[] = [
  {
    title: L('Factor 9x² − 16', 'Factoriza 9x² − 16'),
    start: '9x² − 16',
    steps: [
      {
        op: 'rewrite', do: L('Write both terms as squares', 'Escribe los dos términos como cuadrados'), focus: '9x² − 16', math: '(3x)² − 4²',
        why: L('9x² = (3x)² and 16 = 4², with a minus sign between them: a difference of squares.', '9x² = (3x)² y 16 = 4², con un signo menos entre ellos: una diferencia de cuadrados.'),
        scene: { kind: 'area', rows: ['3x − 4', '4'], cols: ['3x − 4', '4'], missing: [[1, 1]], label: L('A 3x by 3x square with a 4 by 4 corner cut out: the area left is 9x² − 16.', 'Un cuadrado de 3x por 3x al que se le recorta una esquina de 4 por 4: el área que queda es 9x² − 16.') },
        alts: [
          { do: L('Write 9x² as (9x)²', 'Escribe 9x² como (9x)²'), why: L('(9x)² = 81x². The square root of 9x² is 3x.', '(9x)² = 81x². La raíz cuadrada de 9x² es 3x.') },
          { do: L('Take out a GCF', 'Saca un MCD'), why: L('9 and 16 share no factor except 1, so there is no GCF to take out.', '9 y 16 no comparten ningún factor salvo el 1, así que no hay MCD que sacar.') },
        ],
      },
      {
        op: 'factor', do: L('Use a² − b² = (a + b)(a − b)', 'Usa a² − b² = (a + b)(a − b)'), focus: '(3x)² − 4²', math: '(3x + 4)(3x − 4)',
        why: L('With a = 3x and b = 4, a difference of squares is a sum times a difference.', 'Con a = 3x y b = 4, una diferencia de cuadrados es una suma por una diferencia.'),
        scene: { kind: 'area', rows: ['3x − 4'], cols: ['3x − 4', '4', '4'], focus: [[0, 2]], label: L('Slide one strip round to the side: the L becomes a rectangle 3x + 4 long and 3x − 4 high.', 'Desliza una tira hasta el lado: la L se convierte en un rectángulo de 3x + 4 de largo y 3x − 4 de alto.') },
        alts: [
          { do: L('Write (3x − 4)²', 'Escribe (3x − 4)²'), why: L('(3x − 4)² = 9x² − 24x + 16 has a middle term. A difference of squares needs one plus bracket and one minus bracket.', '(3x − 4)² = 9x² − 24x + 16 tiene término central. Una diferencia de cuadrados necesita un paréntesis con más y otro con menos.') },
          { do: L('Write (3x + 4)²', 'Escribe (3x + 4)²'), why: L('(3x + 4)² = 9x² + 24x + 16 has a +24x middle term and ends in +16 instead of −16. Opposite signs make the middle terms cancel.', '(3x + 4)² = 9x² + 24x + 16 tiene un término central +24x y termina en +16 en vez de −16. Signos opuestos hacen que los términos centrales se cancelen.') },
        ],
      },
    ],
    check: { math: '(3x + 4)(3x − 4) = 9x² − 16', why: L('Expanding gives 9x² − 12x + 12x − 16, and the middle terms cancel.', 'Al desarrollar sale 9x² − 12x + 12x − 16, y los términos centrales se cancelan.') },
    answer: L('(3x + 4)(3x − 4)', '(3x + 4)(3x − 4)'),
  },
  {
    title: L('Factor x² − 14x + 49', 'Factoriza x² − 14x + 49'),
    start: 'x² − 14x + 49',
    steps: [
      {
        op: 'rewrite', do: L('Test the middle term: 2·x·7 = 14x', 'Comprueba el término central: 2·x·7 = 14x'), focus: '14x', math: 'x² − 2·x·7 + 7²',
        why: L('The ends are x² and 49 = 7², and the middle is twice x times 7, so it is a perfect square.', 'Los extremos son x² y 49 = 7², y el centro es el doble de x por 7, así que es un cuadrado perfecto.'),
        scene: area(['x', '−7'], ['x', '−7'], [['x²', '−7x'], ['−7x', '49']], MIDDLE, L('Two −7x rectangles make the middle term, −14x.', 'Dos rectángulos −7x forman el término central, −14x.')),
        alts: [
          { do: L('Use a difference of squares', 'Usa la diferencia de cuadrados'), why: L('There are three terms, not two, so test for a perfect square instead.', 'Hay tres términos, no dos, así que comprueba si es un cuadrado perfecto.') },
          { do: L('Use 7 and 7: product 49, sum 14', 'Usa 7 y 7: producto 49, suma 14'), why: L('The middle term is −14x, so the pair must add to −14: −7 and −7.', 'El término central es −14x, así que el par debe sumar −14: −7 y −7.') },
        ],
      },
      {
        op: 'factor', do: L('Write it as (a − b)² with a = x and b = 7', 'Escríbelo como (a − b)² con a = x y b = 7'), focus: 'x² − 2·x·7 + 7²', math: '(x − 7)²',
        why: L('a² − 2ab + b² = (a − b)².', 'a² − 2ab + b² = (a − b)².'),
        alts: [
          { do: L('Write (x + 7)²', 'Escribe (x + 7)²'), why: L('That has +14x in the middle. The minus sign goes inside the bracket.', 'Eso tiene +14x en el centro. El signo menos va dentro del paréntesis.') },
          { do: L('Write (x + 7)(x − 7)', 'Escribe (x + 7)(x − 7)'), why: L('That is x² − 49, with no middle term.', 'Eso es x² − 49, sin término central.') },
        ],
      },
    ],
    check: { math: '(x − 7)² = x² − 14x + 49', why: L('Expanding gives x² − 7x − 7x + 49, and −7x − 7x = −14x.', 'Al desarrollar sale x² − 7x − 7x + 49, y −7x − 7x = −14x.') },
    answer: L('(x − 7)²', '(x − 7)²'),
  },
  {
    title: L('Challenge: factor x⁴ − 1', 'Reto: factoriza x⁴ − 1'),
    start: 'x⁴ − 1',
    steps: [
      {
        op: 'rewrite', do: L('Write x⁴ − 1 as a difference of squares', 'Escribe x⁴ − 1 como diferencia de cuadrados'), focus: 'x⁴ − 1', math: '(x²)² − 1²',
        why: L('x⁴ = x² · x² = (x²)², and 1 = 1².', 'x⁴ = x² · x² = (x²)², y 1 = 1².'),
        alts: [
          { do: L('Write x⁴ as (2x)²', 'Escribe x⁴ como (2x)²'), why: L('(2x)² = 4x², not x⁴. The square root of x⁴ is x², because x² · x² = x⁴.', '(2x)² = 4x², no x⁴. La raíz cuadrada de x⁴ es x², porque x² · x² = x⁴.') },
          { do: L('Call it prime because the power is 4', 'Di que es primo porque el exponente es 4'), why: L('Any even power is a perfect square: x⁴ = (x²)² and 1 = 1², so x⁴ − 1 is a difference of squares.', 'Toda potencia par es un cuadrado perfecto: x⁴ = (x²)² y 1 = 1², así que x⁴ − 1 es una diferencia de cuadrados.') },
        ],
      },
      {
        op: 'factor', do: L('Factor it as (a + b)(a − b)', 'Factorízalo como (a + b)(a − b)'), focus: '(x²)² − 1²', math: '(x² + 1)(x² − 1)',
        why: L('Here a = x² and b = 1.', 'Aquí a = x² y b = 1.'),
        scene: area(['x²', '1'], ['x²', '−1'], [['x⁴', '−x²'], ['x²', '−1']], MIDDLE, L('The middle cells, −x² and x², cancel, which leaves x⁴ − 1.', 'Las celdas centrales, −x² y x², se cancelan, y queda x⁴ − 1.')),
        alts: [
          { do: L('Write (x² − 1)²', 'Escribe (x² − 1)²'), why: L('That has a middle term, −2x². A difference of squares needs one plus bracket and one minus bracket.', 'Eso tiene término central, −2x². Una diferencia de cuadrados necesita un paréntesis con más y otro con menos.') },
          { do: L('Jump straight to (x + 1)(x − 1)', 'Salta directo a (x + 1)(x − 1)'), why: L('(x + 1)(x − 1) only equals x² − 1. Because a = x², the first split must keep x² in both brackets: (x² + 1)(x² − 1).', '(x + 1)(x − 1) solo equivale a x² − 1. Como a = x², la primera factorización debe mantener x² en ambos paréntesis: (x² + 1)(x² − 1).') },
        ],
      },
      {
        op: 'factor', do: L('Factor x² − 1 again', 'Factoriza otra vez x² − 1'), focus: 'x² − 1', math: '(x² + 1)(x + 1)(x − 1)',
        why: L('x² − 1 is a difference of squares too. x² + 1 is a sum of squares, so it does not factor.', 'x² − 1 también es una diferencia de cuadrados. x² + 1 es una suma de cuadrados, así que no se factoriza.'),
        alts: [
          { do: L('Factor x² + 1 as (x + 1)²', 'Factoriza x² + 1 como (x + 1)²'), why: L('(x + 1)² = x² + 2x + 1. A sum of squares has no real factors.', '(x + 1)² = x² + 2x + 1. Una suma de cuadrados no tiene factores reales.') },
          { do: L('Stop at (x² + 1)(x² − 1)', 'Quédate en (x² + 1)(x² − 1)'), why: L('x² − 1 still factors. You are done only when no factor can be factored again.', 'x² − 1 aún se factoriza. Solo has terminado cuando ningún factor se puede factorizar más.') },
        ],
      },
    ],
    check: { math: '(4 + 1)(2 + 1)(2 − 1) = 15 = 2⁴ − 1', why: L('Try x = 2: 5 × 3 × 1 = 15, and 16 − 1 = 15.', 'Prueba con x = 2: 5 × 3 × 1 = 15, y 16 − 1 = 15.') },
    answer: L('(x² + 1)(x + 1)(x − 1)', '(x² + 1)(x + 1)(x − 1)'),
  },
]
const SPECIAL_FACTOR_FIGURE: Lesson['figure'] = {
  scene: area(['x − 3'], ['x − 3', '3', '3'], undefined, [[0, 2]]),
  caption: L('Cut a 3 × 3 corner from an x × x square and x² − 9 is left: a square of side x − 3 and two strips 3 by x − 3. Slide one strip to the end and they make a rectangle x + 3 long and x − 3 high.', 'Recorta una esquina de 3 × 3 de un cuadrado de x × x y queda x² − 9: un cuadrado de lado x − 3 y dos tiras de 3 por x − 3. Desliza una tira hasta el final y forman un rectángulo de x + 3 de largo y x − 3 de alto.'),
}

/* ---------- 10.4 ---------- */
const CHECKLIST = [
  L('Take out the GCF', 'Saca el MCD'),
  L('Two terms: a difference of squares?', 'Dos términos: ¿diferencia de cuadrados?'),
  L('Three terms: a perfect square, or x² + bx + c / AC', 'Tres términos: ¿cuadrado perfecto?, si no, x² + bx + c o AC'),
  L('Can any factor be factored again?', '¿Algún factor se puede factorizar más?'),
  L('Expand to check', 'Desarrolla para comprobar'),
]
/** The checklist top to bottom; `at` lights the step in use and shows the work done with it. */
const strategy = (at?: number, work?: string): Scene => ({ kind: 'flow', nodes: CHECKLIST.map((label, i) => ({ label, ...(i === at && work && { value: work }) })), ...(at !== undefined && { focus: at }) })
const STOP = L('Stop: it is factored', 'Detente: ya está factorizado')
const STRATEGY: Example[] = [
  {
    title: L('Factor 5x² − 45 completely', 'Factoriza 5x² − 45 por completo'),
    start: '5x² − 45',
    scene: strategy(),
    steps: [
      {
        op: 'factor', do: L('Take out the GCF, 5', 'Saca el MCD, 5'), focus: '5x² − 45', math: '5(x² − 9)',
        why: L('5 divides both terms, and taking it out first leaves a smaller polynomial to recognise.', '5 divide a los dos términos, y sacarlo primero deja un polinomio más pequeño que reconocer.'),
        scene: strategy(0, '5(x² − 9)'),
        alts: [
          { do: L('Use a difference of squares on 5x² − 45', 'Usa la diferencia de cuadrados en 5x² − 45'), why: L('5x² and 45 are not perfect squares. Once the 5 is out, x² − 9 is a difference of squares.', '5x² y 45 no son cuadrados perfectos. Una vez fuera el 5, x² − 9 sí es una diferencia de cuadrados.') },
          { do: L('Take out 5x', 'Saca 5x'), why: L('45 has no x, so x is not a common factor.', '45 no tiene x, así que x no es un factor común.') },
        ],
      },
      {
        op: 'factor', do: L('Factor x² − 9 as a difference of squares', 'Factoriza x² − 9 como diferencia de cuadrados'), focus: 'x² − 9', math: '5(x + 3)(x − 3)',
        why: L('Two terms, both squares, with a minus sign between them: x² − 3².', 'Dos términos, los dos cuadrados, con un signo menos entre ellos: x² − 3².'),
        scene: strategy(1, 'x² − 9 = (x + 3)(x − 3)'),
        alts: [
          { do: L('Stop at 5(x² − 9)', 'Quédate en 5(x² − 9)'), why: L('x² − 9 still factors. You are done only when no factor can be factored again.', 'x² − 9 aún se factoriza. Solo has terminado cuando ningún factor se puede factorizar más.') },
          { do: L('Write 5(x − 3)²', 'Escribe 5(x − 3)²'), why: L('(x − 3)² = x² − 6x + 9 has a middle term, and x² − 9 does not.', '(x − 3)² = x² − 6x + 9 tiene término central, y x² − 9 no.') },
        ],
      },
    ],
    check: { math: '5(x + 3)(x − 3) = 5x² − 45', why: L('(x + 3)(x − 3) = x² − 9, and 5 times that is 5x² − 45.', '(x + 3)(x − 3) = x² − 9, y 5 por eso es 5x² − 45.') },
    answer: L('5(x + 3)(x − 3)', '5(x + 3)(x − 3)'),
  },
  {
    title: L('Factor 2x³ + 10x² + 12x completely', 'Factoriza 2x³ + 10x² + 12x por completo'),
    start: '2x³ + 10x² + 12x',
    scene: strategy(),
    steps: [
      {
        op: 'factor', do: L('Take out the GCF, 2x', 'Saca el MCD, 2x'), focus: '2x³ + 10x² + 12x', math: '2x(x² + 5x + 6)',
        why: L('Every term has a factor 2 and at least one x.', 'Todos los términos tienen un factor 2 y al menos una x.'),
        scene: strategy(0, '2x(x² + 5x + 6)'),
        alts: [
          { do: L('Take out only 2', 'Saca solo el 2'), why: L('Every term also has an x. Take out 2x, so that a plain trinomial is left.', 'Todos los términos tienen también una x. Saca 2x, para que quede un trinomio sencillo.') },
          { do: L('Use the AC method straight away', 'Usa el método AC directamente'), why: L('The first term is x³, so this is not of the form ax² + bx + c until the GCF is out.', 'El primer término es x³, así que no tiene la forma ax² + bx + c hasta que sale el MCD.') },
        ],
      },
      {
        op: 'factor', do: L('Factor x² + 5x + 6: 2 · 3 = 6 and 2 + 3 = 5', 'Factoriza x² + 5x + 6: 2 · 3 = 6 y 2 + 3 = 5'), focus: 'x² + 5x + 6', math: '2x(x + 2)(x + 3)',
        why: L('Three terms and not a perfect square, so look for two numbers with product 6 and sum 5.', 'Tres términos y no es un cuadrado perfecto, así que busca dos números con producto 6 y suma 5.'),
        scene: strategy(2, 'x² + 5x + 6 = (x + 2)(x + 3)'),
        alts: [
          { do: L('Use 6 and 1', 'Usa 6 y 1'), why: L('6 · 1 = 6, but 6 + 1 = 7, not 5.', '6 · 1 = 6, pero 6 + 1 = 7, no 5.') },
          { do: L('Treat it as a perfect square', 'Trátalo como un cuadrado perfecto'), why: L('6 is not a perfect square, so x² + 5x + 6 cannot be one.', '6 no es un cuadrado perfecto, así que x² + 5x + 6 no puede serlo.') },
        ],
      },
    ],
    check: { math: '2x(x + 2)(x + 3) = 2x³ + 10x² + 12x', why: L('(x + 2)(x + 3) = x² + 5x + 6, and 2x times that is 2x³ + 10x² + 12x.', '(x + 2)(x + 3) = x² + 5x + 6, y 2x por eso es 2x³ + 10x² + 12x.') },
    answer: L('2x(x + 2)(x + 3)', '2x(x + 2)(x + 3)'),
  },
  {
    title: L('Factor x³ − 4x completely', 'Factoriza x³ − 4x por completo'),
    start: 'x³ − 4x',
    scene: strategy(),
    steps: [
      {
        op: 'factor', do: L('Take out the GCF, x', 'Saca el MCD, x'), focus: 'x³ − 4x', math: 'x(x² − 4)',
        why: L('Both terms have a factor x.', 'Los dos términos tienen un factor x.'),
        scene: strategy(0, 'x(x² − 4)'),
        alts: [
          { do: L('Factor it as (x + 2)(x − 2)', 'Factorízalo como (x + 2)(x − 2)'), why: L('(x + 2)(x − 2) = x² − 4, not x³ − 4x: the common x has to come out first.', '(x + 2)(x − 2) = x² − 4, no x³ − 4x: primero tiene que salir la x común.') },
          { do: L('Take out 4x as the GCF', 'Saca 4x como MCD'), why: L('4 does not divide the coefficient 1 of x³, so 4 is not common. Only x divides both x³ and 4x.', '4 no divide al coeficiente 1 de x³, así que 4 no es común. Solo x divide a x³ y a 4x.') },
        ],
      },
      {
        op: 'factor', do: L('Factor x² − 4 as a difference of squares', 'Factoriza x² − 4 como diferencia de cuadrados'), focus: 'x² − 4', math: 'x(x + 2)(x − 2)',
        why: L('x² and 4 = 2² are squares with a minus sign between them.', 'x² y 4 = 2² son cuadrados con un signo menos entre ellos.'),
        scene: strategy(1, 'x² − 4 = (x + 2)(x − 2)'),
        alts: [
          { do: L('Stop at x(x² − 4)', 'Quédate en x(x² − 4)'), why: L('x² − 4 still factors. You are done only when no factor can be factored again.', 'x² − 4 aún se factoriza. Solo has terminado cuando ningún factor se puede factorizar más.') },
          { do: L('Write x(x − 2)²', 'Escribe x(x − 2)²'), why: L('(x − 2)² = x² − 4x + 4, which has a middle term.', '(x − 2)² = x² − 4x + 4, que tiene término central.') },
        ],
      },
    ],
    check: { math: '3(3 + 2)(3 − 2) = 15 = 3³ − 4·3', why: L('Try x = 3: 3 × 5 × 1 = 15, and 27 − 12 = 15.', 'Prueba con x = 3: 3 × 5 × 1 = 15, y 27 − 12 = 15.') },
    answer: L('x(x + 2)(x − 2)', 'x(x + 2)(x − 2)'),
  },
]
const STRATEGY_FIGURE: Lesson['figure'] = {
  scene: { kind: 'flow', nodes: [
    { label: CHECKLIST[0], value: '3x² − 27 = 3(x² − 9)' }, { label: CHECKLIST[1], value: 'x² − 9 = (x + 3)(x − 3)' },
    { label: CHECKLIST[2], value: 'x² + 5x + 6 = (x + 2)(x + 3)' }, { label: CHECKLIST[3] }, { label: CHECKLIST[4] },
  ] },
  caption: L('Work down the list every time. The fourth question sends you back up: any factor that still factors goes through the list again.', 'Recorre la lista de arriba abajo cada vez. La cuarta pregunta te devuelve arriba: todo factor que aún se pueda factorizar vuelve a pasar por la lista.'),
}
/** The game: three polynomials, each move picked from chips (GCF, a pattern, a trinomial method or stop). */
const STRATEGY_GAME: Example[] = [
  {
    title: L('Factor 3x³ − 12x completely', 'Factoriza 3x³ − 12x por completo'),
    start: '3x³ − 12x',
    scene: strategy(),
    steps: [
      {
        op: 'factor', do: L('Take out the GCF, 3x', 'Saca el MCD, 3x'), focus: '3x³ − 12x', math: '3x(x² − 4)',
        why: L('Both terms share 3 and x, and what is left is smaller and easier to recognise.', 'Los dos términos comparten 3 y x, y lo que queda es más pequeño y fácil de reconocer.'),
        scene: strategy(0, '3x(x² − 4)'),
        alts: [
          { do: L('Use a difference of squares', 'Usa la diferencia de cuadrados'), why: L('3x³ and 12x are not perfect squares. Take out the GCF first.', '3x³ y 12x no son cuadrados perfectos. Saca primero el MCD.') },
          { do: STOP, why: L('Both terms still share the factor 3x.', 'Los dos términos aún comparten el factor 3x.') },
        ],
      },
      {
        op: 'factor', do: L('Factor x² − 4 as a difference of squares', 'Factoriza x² − 4 como diferencia de cuadrados'), focus: 'x² − 4', math: '3x(x + 2)(x − 2)',
        why: L('x² and 4 = 2² are squares with a minus sign between them.', 'x² y 4 = 2² son cuadrados con un signo menos entre ellos.'),
        scene: strategy(1, 'x² − 4 = (x + 2)(x − 2)'),
        alts: [
          { do: L('Use the AC method', 'Usa el método AC'), why: L('x² − 4 has two terms, not three.', 'x² − 4 tiene dos términos, no tres.') },
          { do: STOP, why: L('x² − 4 is a difference of squares, so it still factors.', 'x² − 4 es una diferencia de cuadrados, así que aún se factoriza.') },
        ],
      },
    ],
    check: { math: '3x(x + 2)(x − 2) = 3x³ − 12x', why: L('Expanding gives back the polynomial you started with.', 'Al desarrollar vuelve el polinomio del principio.') },
    answer: L('3x(x + 2)(x − 2)', '3x(x + 2)(x − 2)'),
  },
  {
    title: L('Factor 2x² + 12x + 18 completely', 'Factoriza 2x² + 12x + 18 por completo'),
    start: '2x² + 12x + 18',
    scene: strategy(),
    steps: [
      {
        op: 'factor', do: L('Take out the GCF, 2', 'Saca el MCD, 2'), focus: '2x² + 12x + 18', math: '2(x² + 6x + 9)',
        why: L('All three terms are even, and taking out 2 keeps the numbers small.', 'Los tres términos son pares, y sacar el 2 mantiene los números pequeños.'),
        scene: strategy(0, '2(x² + 6x + 9)'),
        alts: [
          { do: L('Use the AC method', 'Usa el método AC'), why: L('It works, but with a·c = 36 the numbers are bigger. Taking out 2 first keeps them small.', 'Funciona, pero con a·c = 36 los números son más grandes. Sacar primero el 2 los mantiene pequeños.') },
          { do: STOP, why: L('All three terms share the factor 2.', 'Los tres términos comparten el factor 2.') },
        ],
      },
      {
        op: 'factor', do: L('Factor x² + 6x + 9 as a perfect square', 'Factoriza x² + 6x + 9 como cuadrado perfecto'), focus: 'x² + 6x + 9', math: '2(x + 3)²',
        why: L('x² and 9 = 3² are squares, and the middle term is 2·x·3 = 6x.', 'x² y 9 = 3² son cuadrados, y el término central es 2·x·3 = 6x.'),
        scene: strategy(2, 'x² + 6x + 9 = (x + 3)²'),
        alts: [
          { do: L('Use a difference of squares', 'Usa la diferencia de cuadrados'), why: L('x² + 6x + 9 has three terms, not two.', 'x² + 6x + 9 tiene tres términos, no dos.') },
          { do: STOP, why: L('x² + 6x + 9 is a perfect square, so it still factors.', 'x² + 6x + 9 es un cuadrado perfecto, así que aún se factoriza.') },
        ],
      },
    ],
    check: { math: '2(x + 3)² = 2x² + 12x + 18', why: L('(x + 3)² = x² + 6x + 9, and 2 times that is 2x² + 12x + 18.', '(x + 3)² = x² + 6x + 9, y 2 por eso es 2x² + 12x + 18.') },
    answer: L('2(x + 3)²', '2(x + 3)²'),
  },
  {
    title: L('Factor 6x² + 7x + 2 completely', 'Factoriza 6x² + 7x + 2 por completo'),
    start: '6x² + 7x + 2',
    scene: strategy(),
    steps: [
      {
        op: 'rewrite', do: L('Use the AC method: split 7x into 3x + 4x', 'Usa el método AC: separa 7x en 3x + 4x'), focus: '7x', math: '6x² + 3x + 4x + 2',
        why: L('There is no GCF and it is not a perfect square, so use AC: a·c = 12, and 3 · 4 = 12 with 3 + 4 = 7.', 'No hay MCD y no es un cuadrado perfecto, así que usa AC: a·c = 12, y 3 · 4 = 12 con 3 + 4 = 7.'),
        scene: strategy(2, '6 · 2 = 12 = 3 · 4'),
        alts: [
          { do: L('Take out the GCF first', 'Saca primero el MCD'), why: L('6, 7 and 2 share no factor except 1, so there is no GCF to take out.', '6, 7 y 2 no comparten ningún factor salvo el 1, así que no hay MCD que sacar.') },
          { do: L('Use a difference of squares', 'Usa la diferencia de cuadrados'), why: L('There are three terms, not two.', 'Hay tres términos, no dos.') },
        ],
      },
      {
        op: 'factor', do: L('Take out the GCF of each pair', 'Saca el MCD de cada par'), focus: '6x² + 3x + 4x + 2', math: '3x(2x + 1) + 2(2x + 1)',
        why: L('6x² + 3x shares 3x and 4x + 2 shares 2. Both leave (2x + 1).', '6x² + 3x comparten 3x y 4x + 2 comparten 2. Los dos dejan (2x + 1).'),
        alts: [{ do: L('Take out only x from 6x² + 3x', 'Saca solo x de 6x² + 3x'), why: L('3 is common too. Take out 3x so the bracket matches the second pair, (2x + 1).', 'El 3 también es común. Saca 3x para que el paréntesis coincida con el del segundo par, (2x + 1).') }],
      },
      {
        op: 'factor', do: L('Take out the common bracket (2x + 1)', 'Saca el paréntesis común (2x + 1)'), focus: '3x(2x + 1) + 2(2x + 1)', math: '(3x + 2)(2x + 1)',
        why: L('Both groups contain (2x + 1); what is left, 3x and 2, makes the other factor.', 'Los dos grupos contienen (2x + 1); lo que queda, 3x y 2, forma el otro factor.'),
        scene: strategy(3, '(3x + 2)(2x + 1)'),
        alts: [{ do: STOP, why: L('3x(2x + 1) + 2(2x + 1) is still a sum of two terms. Take out the common bracket to finish.', '3x(2x + 1) + 2(2x + 1) aún es una suma de dos términos. Saca el paréntesis común para terminar.') }],
      },
    ],
    check: { math: '(3x + 2)(2x + 1) = 6x² + 7x + 2', why: L('Expanding gives 6x² + 3x + 4x + 2, and 3x + 4x = 7x.', 'Al desarrollar sale 6x² + 3x + 4x + 2, y 3x + 4x = 7x.') },
    answer: L('(3x + 2)(2x + 1)', '(3x + 2)(2x + 1)'),
  },
]

export const U10: Unit = {
  id: 'u10',
  title: L('Factoring, Complete', 'Factorización completa'),
  summary: L('Special products, factoring ax² + bx + c, difference of squares and a strategy for factoring completely.', 'Productos notables, factorizar ax² + bx + c, diferencia de cuadrados y una estrategia para factorizar por completo.'),
  lessons: [
    {
      id: '10.1', unitId: 'u10', skill: 'special-products', minutes: 12,
      title: L('Special Products', 'Productos notables'),
      objective: L('Expand (a + b)², (a − b)² and (a + b)(a − b) on sight.', 'Desarrollar (a + b)², (a − b)² y (a + b)(a − b) a simple vista.'),
      teach: [
        L('Squaring a binomial means multiplying the entire binomial by itself: (x + 3)² = (x + 3)(x + 3), so every term multiplies every term to give x² + 3x + 3x + 9 = x² + 6x + 9. An area model makes this impossible to miss: a square of side x + 3 holds an x² square, a 3 × 3 corner (9), and TWO 3x rectangles that combine into the middle term 6x.',
          'Elevar un binomio al cuadrado significa multiplicarlo entero por sí mismo: (x + 3)² = (x + 3)(x + 3), así que cada término multiplica a cada término para dar x² + 3x + 3x + 9 = x² + 6x + 9. Un modelo de área lo hace imposible de olvidar: un cuadrado de lado x + 3 contiene un cuadrado x², una esquina de 3 × 3 (9) y DOS rectángulos de 3x que forman el término central 6x.'),
        L('Three special product patterns appear throughout algebra and are worth spotting on sight: the square of a sum (a + b)² = a² + 2ab + b², the square of a difference (a − b)² = a² − 2ab + b², and the product of a sum and difference (a + b)(a − b) = a² − b², where the two middle rectangles, +a·b and −a·b, add to 0.',
          'Tres patrones de productos notables aparecen por toda el álgebra y conviene verlos a simple vista: el cuadrado de una suma (a + b)² = a² + 2ab + b², el cuadrado de una diferencia (a − b)² = a² − 2ab + b² y el producto de suma por diferencia (a + b)(a − b) = a² − b², donde los dos rectángulos centrales, +a·b y −a·b, suman 0.'),
        L('When a carries a coefficient, square the whole term: in (3x + 1)², a = 3x gives (3x)² = 9x², the middle term is 2·3x·1 = 6x, and 1² = 1, yielding 9x² + 6x + 1. The difference-of-squares pattern also powers fast mental math: 52 × 48 = (50 + 2)(50 − 2) = 2500 − 4 = 2496.',
          'Cuando a lleva coeficiente, eleva el término entero al cuadrado: en (3x + 1)², a = 3x da (3x)² = 9x², el término central es 2·3x·1 = 6x y 1² = 1, lo que da 9x² + 6x + 1. La diferencia de cuadrados también agiliza el cálculo mental: 52 × 48 = (50 + 2)(50 − 2) = 2500 − 4 = 2496.'),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'scene',
            title: L('Why (x + 3)² has a middle term: the 4 regions of the square', 'Por qué (x + 3)² tiene término central: las 4 regiones del cuadrado'),
            frames: [
              {
                scene: { kind: 'area', rows: ['x', '3'], cols: ['x', '3'], cells: [['x²', '3x'], ['3x', '9']], missing: [[0, 1], [1, 0]] },
                caption: L('Squaring only the ends gives x² and 9 — leaving 2 empty strips!', 'Elevar solo los extremos da x² y 9, ¡y deja 2 franjas vacías!'),
              },
              {
                scene: area(['x', '3'], ['x', '3'], [['x²', '3x'], ['3x', '9']], MIDDLE),
                caption: L('The 2 matching strips contribute 3x + 3x = 6x.', 'Las 2 franjas iguales aportan 3x + 3x = 6x.'),
              },
              {
                scene: area(['x', '3'], ['x', '3'], [['x²', '3x'], ['3x', '9']]),
                caption: L('All 4 regions together: (x + 3)² = x² + 6x + 9.', 'Las 4 regiones juntas: (x + 3)² = x² + 6x + 9.'),
              },
            ],
          },
        },
        {
          after: 1,
          graphic: {
            kind: 'compare',
            title: L('The three special product patterns side by side', 'Los tres patrones de productos notables frente a frente'),
            cols: [
              {
                heading: L('Square of a sum', 'Cuadrado de una suma'),
                tone: 'accent',
                steps: [
                  { parts: ['(a + b)²'] },
                  { parts: ['a² + 2ab + b²'] },
                  { parts: ['(x + 4)² = x² + 8x + 16'], badge: { tone: 'good', text: L('+2ab middle', 'centro +2ab') } },
                ],
              },
              {
                heading: L('Square of a difference', 'Cuadrado de una diferencia'),
                tone: 'accent2',
                steps: [
                  { parts: ['(a − b)²'] },
                  { parts: ['a² − 2ab + b²'] },
                  { parts: ['(x − 6)² = x² − 12x + 36'], badge: { tone: 'info', text: L('+b² stays positive', '+b² sigue positivo') } },
                ],
              },
              {
                heading: L('Sum × difference', 'Suma × diferencia'),
                tone: 'good',
                steps: [
                  { parts: ['(a + b)(a − b)'] },
                  { parts: ['a² − b²'] },
                  { parts: ['21 × 19 = 20² − 1² = 399'], badge: { tone: 'good', text: L('Middle adds to 0', 'El centro suma 0') } },
                ],
              },
            ],
          },
        },
      ],
      keyPoints: [
        { label: L('Square of a sum', 'Cuadrado de una suma'), text: L('(a + b)² = a² + 2ab + b² — always 3 terms, with middle term +2ab.', '(a + b)² = a² + 2ab + b²: siempre 3 términos, con término central +2ab.') },
        { label: L('Square of a difference', 'Cuadrado de una diferencia'), text: L('(a − b)² = a² − 2ab + b² — the middle term is negative, and (−b)² = +b² is always positive.', '(a − b)² = a² − 2ab + b²: el término central es negativo y (−b)² = +b² es siempre positivo.') },
        { label: L('Difference of squares', 'Diferencia de cuadrados'), text: L('(a + b)(a − b) = a² − b² — opposite middle terms, +a·b and −a·b, add to 0.', '(a + b)(a − b) = a² − b²: los términos centrales opuestos, +a·b y −a·b, suman 0.') },
        { label: L('Square the coefficient too', 'Eleva también el coeficiente'), text: L('In (3x + 1)², a = 3x, so a² = (3x)² = 9x², not 3x².', 'En (3x + 1)², a = 3x, así que a² = (3x)² = 9x², no 3x².') },
      ],
      watchOut: L('Do not distribute an exponent over addition or subtraction. (x + 4)² is x² + 8x + 16, not x² + 16; and (x − 6)² ends with +36 (since (−6)(−6) = 36), not −36.',
        'No repartas un exponente sobre una suma o una resta. (x + 4)² es x² + 8x + 16, no x² + 16; y (x − 6)² termina en +36 (porque (−6)(−6) = 36), no en −36.'),
      callout: L('(x + 5)² ≠ x² + 25. The middle term, 10x, is the one everyone forgets.', '(x + 5)² ≠ x² + 25. El término central, 10x, es el que todo el mundo olvida.'),
      interactive: {
        kind: 'tiles',
        goal: L('Build (x + 3)² as a square of tiles, then count the two middle strips of x-tiles.', 'Construye (x + 3)² como un cuadrado de fichas y cuenta las dos franjas centrales de fichas x.'),
        hint: L('One x² tile, two strips of 3 x-tiles and 9 unit tiles: x² + 6x + 9.', 'Una ficha x², dos franjas de 3 fichas x y 9 fichas unidad: x² + 6x + 9.'),
        params: { mode: 'area', f1: [1, 3], f2: [1, 3], ask: 'product' },
      },
      examples: SPECIAL, figure: SPECIAL_FIGURE,
      quiz: quiz('10.1', 'special-products', [
        { q: ['Expand (x + 4)².', 'Desarrolla (x + 4)².'], choices: ['x² + 16', 'x² + 8x + 16', 'x² + 4x + 16', 'x² + 8x + 8'], answer: 1,
          why: ['(x + 4)² = x² + 2·4·x + 4², which is x² + 8x + 16. The two middle rectangles give 4x + 4x = 8x, and the last term is 4² = 16.',
            '(x + 4)² = x² + 2·4·x + 4², que es x² + 8x + 16. Los dos rectángulos centrales dan 4x + 4x = 8x, y el último término es 4² = 16.'] },
        { q: ['Expand (x − 6)².', 'Desarrolla (x − 6)².'], choices: ['x² − 12x + 36', 'x² − 36', 'x² + 12x + 36', 'x² − 12x − 36'], answer: 0,
          why: ['(x − 6)² = x² − 2·6·x + 6², which is x² − 12x + 36. The middle term keeps the minus sign, and the last term is (−6)² = +36.',
            '(x − 6)² = x² − 2·6·x + 6², que es x² − 12x + 36. El término central conserva el signo menos, y el último término es (−6)² = +36.'] },
        { q: ['Expand (x + 9)(x − 9).', 'Desarrolla (x + 9)(x − 9).'], choices: ['x² + 81', 'x² − 18x − 81', 'x² − 81', 'x² − 18'], answer: 2,
          why: ['The middle terms −9x and +9x cancel, leaving x² − 9² = x² − 81. A sum times a difference always gives a difference of squares.',
            'Los términos centrales −9x y +9x se cancelan, y queda x² − 9² = x² − 81. Una suma por una diferencia siempre da una diferencia de cuadrados.'] },
        { q: ['Expand (3x + 1)².', 'Desarrolla (3x + 1)².'], choices: ['3x² + 6x + 1', '9x² + 1', '9x² + 3x + 1', '9x² + 6x + 1'], answer: 3,
          why: ['Here the two terms are 3x and 1: (3x)² = 9x², the middle term is 2·3x·1 = 6x, and 1² = 1. So (3x + 1)² = 9x² + 6x + 1. The 3 is squared too.',
            'Aquí los dos términos son 3x y 1: (3x)² = 9x², el término central es 2·3x·1 = 6x, y 1² = 1. Así que (3x + 1)² = 9x² + 6x + 1. El 3 también se eleva al cuadrado.'] },
        { q: ['A concert hall has 52 rows of 48 seats. Use a difference of squares to find the number of seats.', 'Una sala de conciertos tiene 52 filas de 48 butacas. Usa una diferencia de cuadrados para hallar el número de butacas.'], choices: ['2500', '2496', '2504', '2484'], answer: 1,
          why: ['52 × 48 = (50 + 2)(50 − 2), which is 50² − 2² = 2500 − 4 = 2496. The square that is subtracted is 2², from the distance to 50, not 4².',
            '52 × 48 = (50 + 2)(50 − 2), que es 50² − 2² = 2500 − 4 = 2496. El cuadrado que se resta es 2², la distancia hasta 50, no 4².'] },
      ]),
    },
    {
      id: '10.2', unitId: 'u10', skill: 'factor-ax2', minutes: 16,
      title: L('Factoring ax² + bx + c', 'Factorizar ax² + bx + c'),
      objective: L('Factor trinomials whose leading coefficient is not 1, using the AC (grouping) method.', 'Factorizar trinomios cuyo coeficiente principal no es 1, con el método AC (por agrupación).'),
      teach: [
        L('When the leading coefficient a in ax² + bx + c is not 1, the coefficient a interacts with the outer product, so you cannot just look for factors of c alone. Instead, use the AC (grouping) method: first compute a·c, then find two numbers that multiply to a·c and add to b.',
          'Cuando el coeficiente principal a en ax² + bx + c no es 1, el número a influye en el producto exterior, así que no basta buscar factores solo de c. Usa el método AC (por agrupación): calcula primero a·c y busca dos números que multiplicados den a·c y sumados den b.'),
        L('For 2x² + 7x + 3, a·c = 2·3 = 6. The pair with product 6 and sum 7 is 6 and 1. Split the middle term 7x into 6x + x, group in pairs, and pull out each pair’s common factor: 2x(x + 3) + 1(x + 3). Because both groups share (x + 3), factor it out to get (2x + 1)(x + 3).',
          'Para 2x² + 7x + 3, a·c = 2·3 = 6. El par con producto 6 y suma 7 es 6 y 1. Separa el término central 7x en 6x + x, agrupa por parejas y saca el factor común de cada pareja: 2x(x + 3) + 1(x + 3). Como ambos grupos comparten (x + 3), sácalo para obtener (2x + 1)(x + 3).'),
        L('Always check for a greatest common factor first so you work with smaller numbers — and finish completely. For example, 6x² + 12x + 6 pulls out 6 to become 6(x² + 2x + 1) = 6(x + 1)². Expand your factors at the end to verify that the outer and inner terms add back to bx.',
          'Busca siempre primero un máximo común divisor para trabajar con números más pequeños y factorizar por completo. Por ejemplo, en 6x² + 12x + 6 sacas 6 para obtener 6(x² + 2x + 1) = 6(x + 1)². Desarrolla tus factores al final para verificar que los términos exterior e interior vuelvan a sumar bx.'),
      ],
      visuals: [
        {
          after: 1,
          graphic: {
            kind: 'ladder',
            title: L('Factoring 2x² + 7x + 3 with the AC & grouping method', 'Factorizar 2x² + 7x + 3 con el método AC y agrupación'),
            steps: [
              { parts: ['2x² + 7x + 3'], note: L('a·c = 2·3 = 6; pair with product 6 and sum 7 is 6, 1', 'a·c = 2·3 = 6; par con producto 6 y suma 7 es 6, 1') },
              { parts: ['2x² + 6x + x + 3'], op: '7x → 6x + x', note: L('Rewrite 7x as 6x + x (now 4 terms)', 'Reescribe 7x como 6x + x (ahora 4 términos)') },
              { parts: ['2x(x + 3) + 1(x + 3)'], op: '( ) + ( )', note: L('Factor each pair — matching (x + 3) appears!', 'Factoriza cada par: ¡aparece (x + 3) repetido!') },
              { parts: ['(2x + 1)(x + 3)'], badge: { tone: 'good', text: L('Factored', 'Factorizado') } },
            ],
            check: L('Check: 2x² + 6x + x + 3 = 2x² + 7x + 3 ✓', 'Comprueba: 2x² + 6x + x + 3 = 2x² + 7x + 3 ✓'),
          },
        },
        {
          after: 2,
          graphic: {
            kind: 'scene',
            title: L('Area model for 2x² + 7x + 3 = (2x + 1)(x + 3)', 'Modelo de área para 2x² + 7x + 3 = (2x + 1)(x + 3)'),
            frames: [
              {
                scene: { kind: 'area', rows: ['2x', '1'], cols: ['x', '3'], cells: [['2x²', '6x'], ['x', '3']], missing: [[0, 1], [1, 0]] },
                caption: L('Place 2x² and 3 in opposite corners (product 6x²).', 'Coloca 2x² y 3 en esquinas opuestas (producto 6x²).'),
              },
              {
                scene: area(['2x', '1'], ['x', '3'], [['2x²', '6x'], ['x', '3']], MIDDLE),
                caption: L('Fill the other 2 corners with 6x and x (sum 7x, product 6x²).', 'Llena las otras 2 esquinas con 6x y x (suma 7x, producto 6x²).'),
              },
              {
                scene: area(['2x', '1'], ['x', '3'], [['2x²', '6x'], ['x', '3']]),
                caption: L('Read the outer sides: (2x + 1) by (x + 3).', 'Lee los lados exteriores: (2x + 1) por (x + 3).'),
              },
            ],
          },
        },
      ],
      keyPoints: [
        { label: L('Step 1: GCF first', 'Paso 1: MCD primero'), text: L('Factor out any common factor before running AC — in 4x² + 14x + 6, pulling out 2 shrinks a·c from 24 to 6.', 'Saca cualquier factor común antes del método AC: en 4x² + 14x + 6, sacar 2 baja a·c de 24 a 6.') },
        { label: L('Step 2: Product a·c, sum b', 'Paso 2: Producto a·c, suma b'), text: L('Include signs! For 2x² − x − 6, a·c = −12 and b = −1, giving the pair −4 and 3.', '¡Incluye signos! Para 2x² − x − 6, a·c = −12 y b = −1, dando el par −4 y 3.') },
        { label: L('Step 3: Matching parentheses', 'Paso 3: Paréntesis iguales'), text: L('After grouping pairs, both halves must reveal the exact same binomial factor — if not, recheck the signs.', 'Al agrupar pares, ambas mitades deben mostrar exactamente el mismo binomio; si no, revisa los signos.') },
        { label: L('Step 4: Expand to verify', 'Paso 4: Desarrolla para comprobar'), text: L('Multiplying back checks the middle term immediately.', 'Multiplicar de vuelta comprueba al instante el término central.') },
      ],
      watchOut: L('Do not stop when a binomial factor still has a common factor inside it, and do not guess factors without checking the middle term. In 2x² + 5x + 2, (2x + 2)(x + 1) gets 2x² and 2 right, yet gives 4x in the middle instead of 5x — the right factorization is (2x + 1)(x + 2).',
        'No te detengas si un paréntesis aún tiene factor común, ni adivines sin comprobar el término central. En 2x² + 5x + 2, (2x + 2)(x + 1) acierta 2x² y 2, pero da 4x en el centro en vez de 5x: la factorización correcta es (2x + 1)(x + 2).'),
      callout: L('Take out the GCF before anything else. It keeps the numbers small.', 'Saca el MCD antes que nada: así los números se quedan pequeños.'),
      interactive: {
        kind: 'tiles',
        goal: L('Arrange 2 x²-tiles, 7 x-tiles and 3 unit tiles into a rectangle, then read its side lengths.', 'Ordena 2 fichas x², 7 fichas x y 3 fichas unidad en un rectángulo y lee la longitud de sus lados.'),
        hint: L('Keep the two x² tiles together along one side and put the 3 unit tiles in the opposite corner. The x-tiles fill the gaps.', 'Pon las dos fichas x² juntas a lo largo de un lado y las 3 fichas unidad en la esquina opuesta. Las fichas x llenan los huecos.'),
        params: { mode: 'area', f1: [2, 1], f2: [1, 3], ask: 'factors' },
      },
      examples: AC, figure: AC_FIGURE,
      quiz: quiz('10.2', 'factor-ax2', [
        { q: ['For 2x² + 7x + 3, what is a·c?', 'Para 2x² + 7x + 3, ¿cuánto vale a·c?'], choices: ['7', '6', '21', '14'], answer: 1,
          why: ['a is the coefficient of x² and c is the constant term: a·c = 2·3 = 6. Next you would look for two numbers with product 6 and sum 7, which are 6 and 1.',
            'a es el coeficiente de x² y c es el término constante: a·c = 2·3 = 6. Después buscarías dos números con producto 6 y suma 7, que son 6 y 1.'] },
        { q: ['Factor 2x² + 5x + 2.', 'Factoriza 2x² + 5x + 2.'], choices: ['(2x + 1)(x + 2)', '(2x + 2)(x + 1)', '(2x + 1)(2x + 2)', '(x + 1)(x + 2)'], answer: 0,
          why: ['a·c = 4, and 4 and 1 have product 4 and sum 5. Split the middle term, 2x² + 4x + x + 2, and group: 2x(x + 2) + 1(x + 2) = (2x + 1)(x + 2). Check: 2x² + 4x + x + 2 = 2x² + 5x + 2 ✓. (2x + 2)(x + 1) gets the ends right but gives 4x in the middle.',
            'a·c = 4, y 4 y 1 tienen producto 4 y suma 5. Separa el término central, 2x² + 4x + x + 2, y agrupa: 2x(x + 2) + 1(x + 2) = (2x + 1)(x + 2). Comprobación: 2x² + 4x + x + 2 = 2x² + 5x + 2 ✓. (2x + 2)(x + 1) acierta los extremos pero da 4x en el centro.'] },
        { q: ['Factor 3x² + 7x + 2.', 'Factoriza 3x² + 7x + 2.'], choices: ['(3x + 2)(x + 1)', '(3x + 1)(x + 2)', '(3x − 1)(x − 2)', '(3x + 2)(x + 2)'], answer: 1,
          why: ['a·c = 6, and 6 and 1 have product 6 and sum 7. Split the middle term, 3x² + 6x + x + 2, and group: 3x(x + 2) + 1(x + 2) = (3x + 1)(x + 2). Check: 3x² + 6x + x + 2 = 3x² + 7x + 2 ✓. Swapping the 1 and the 2 gives 5x in the middle instead.',
            'a·c = 6, y 6 y 1 tienen producto 6 y suma 7. Separa el término central, 3x² + 6x + x + 2, y agrupa: 3x(x + 2) + 1(x + 2) = (3x + 1)(x + 2). Comprobación: 3x² + 6x + x + 2 = 3x² + 7x + 2 ✓. Si intercambias el 1 y el 2, el centro sale 5x.'] },
        { q: ['Factor 2x² − x − 6.', 'Factoriza 2x² − x − 6.'], choices: ['(2x − 3)(x + 2)', '(2x + 2)(x − 3)', '(2x − 3)(x − 2)', '(2x + 3)(x − 2)'], answer: 3,
          why: ['a·c = −12. The pair with product −12 and sum −1 is −4 and 3. Split the middle term, 2x² − 4x + 3x − 6, and group: 2x(x − 2) + 3(x − 2) = (2x + 3)(x − 2). Check: 2x² − 4x + 3x − 6 = 2x² − x − 6 ✓. With the signs swapped, the middle comes out +x.',
            'a·c = −12. El par con producto −12 y suma −1 es −4 y 3. Separa el término central, 2x² − 4x + 3x − 6, y agrupa: 2x(x − 2) + 3(x − 2) = (2x + 3)(x − 2). Comprobación: 2x² − 4x + 3x − 6 = 2x² − x − 6 ✓. Con los signos intercambiados, el centro sale +x.'] },
        { q: ['Factor completely: 6x² + 12x + 6', 'Factoriza por completo: 6x² + 12x + 6'], choices: ['6(x² + 2x + 1)', '(6x + 6)(x + 1)', '6(x + 1)²', '(6x + 1)(x + 6)'], answer: 2,
          why: ['Take out the GCF 6 first: 6(x² + 2x + 1). The trinomial is a perfect square, (x + 1)², so 6x² + 12x + 6 = 6(x + 1)². 6(x² + 2x + 1) and (6x + 6)(x + 1) are equal to it but not finished: each still has a part that factors.',
            'Saca primero el MCD 6: 6(x² + 2x + 1). El trinomio es un cuadrado perfecto, (x + 1)², así que 6x² + 12x + 6 = 6(x + 1)². 6(x² + 2x + 1) y (6x + 6)(x + 1) valen lo mismo pero no están terminados: aún tienen una parte que se puede factorizar.'] },
      ]),
    },
    {
      id: '10.3', unitId: 'u10', skill: 'factor-special', minutes: 14,
      title: L('Difference of Squares & Perfect-Square Trinomials', 'Diferencia de cuadrados y trinomios cuadrados perfectos'),
      objective: L('Recognise and factor a² − b² and a² ± 2ab + b².', 'Reconocer y factorizar a² − b² y a² ± 2ab + b².'),
      teach: [
        L('Factoring special patterns simply runs the special products from Lesson 10.1 in reverse. Whenever you see two perfect squares separated by a MINUS sign — a² − b² — it splits immediately into (a + b)(a − b), because the middle terms +ab and −ab add to 0. For instance, 4x² − 25 = (2x)² − 5² = (2x + 5)(2x − 5).',
          'Factorizar patrones notables simplemente aplica al revés los productos notables de la lección 10.1. Cuando veas dos cuadrados perfectos separados por un signo MENOS — a² − b² — se separan al instante en (a + b)(a − b), porque los términos centrales +ab y −ab suman 0. Por ejemplo, 4x² − 25 = (2x)² − 5² = (2x + 5)(2x − 5).'),
        L('Watch the sign between the two squares: a SUM of squares such as x² + 49 or x² + 16 does NOT factor into real binomials. Two numbers with the same sign give a nonzero middle term, while opposite signs produce a minus sign on the constant — so a² + b² is prime over the real numbers.',
          'Vigila el signo entre los dos cuadrados: una SUMA de cuadrados como x² + 49 o x² + 16 NO se factoriza en binomios reales. Dos números del mismo signo dejan término central distinto de cero, y signos opuestos dejan menos en la constante, así que a² + b² no se factoriza en los reales.'),
        L('A three-term polynomial is a perfect-square trinomial when both ends are positive squares (a² and b²) AND the middle term equals ±2ab. In 9x² − 12x + 4, the roots are 3x and 2; checking 2·3x·2 = 12x matches the middle term with a minus sign, giving (3x − 2)².',
          'Un polinomio de tres términos es un trinomio cuadrado perfecto cuando sus dos extremos son cuadrados positivos (a² y b²) Y el término central vale ±2ab. En 9x² − 12x + 4, las raíces son 3x y 2; comprobar 2·3x·2 = 12x coincide con el centro con signo menos, dando (3x − 2)².'),
      ],
      visuals: [
        {
          after: 1,
          graphic: {
            kind: 'compare',
            title: L('Difference of squares ✓ vs. Sum of squares ✗', 'Diferencia de cuadrados ✓ frente a suma de cuadrados ✗'),
            cols: [
              {
                heading: L('Minus sign: factors ✓', 'Signo menos: se factoriza ✓'),
                tone: 'good',
                steps: [
                  { parts: ['4x² − 25'] },
                  { parts: ['(2x)² − 5²'], note: L('Take square root of each term', 'Saca raíz de cada término') },
                  { parts: ['(2x + 5)(2x − 5)'], badge: { tone: 'good', text: L('Opposite signs', 'Signos opuestos') } },
                ],
                footer: L('+10x and −10x add to 0.', '+10x y −10x suman 0.'),
              },
              {
                heading: L('Plus sign: prime ✗', 'Signo más: no se factoriza ✗'),
                tone: 'bad',
                steps: [
                  { parts: ['x² + 16'] },
                  { parts: ['(x + 4)(x − 4) = x² − 16'], note: L('Wrong last sign', 'Último signo mal') },
                  { parts: ['(x + 4)² = x² + 8x + 16'], badge: { tone: 'bad', text: L('Extra +8x', 'Sobra +8x') } },
                ],
                footer: L('No real binomials give x² + 16.', 'Ningún binomio real da x² + 16.'),
              },
            ],
          },
        },
        {
          after: 2,
          graphic: {
            kind: 'ladder',
            title: L('Checking a perfect-square trinomial: 9x² − 12x + 4', 'Comprobar un trinomio cuadrado perfecto: 9x² − 12x + 4'),
            steps: [
              { parts: ['9x² − 12x + 4'], note: L('Check both ends: (3x)² and 2²', 'Revisa ambos extremos: (3x)² y 2²') },
              { parts: ['2 · (3x) · 2 = 12x'], note: L('Does 2ab match the middle term? Yes ✓', '¿2ab coincide con el centro? Sí ✓') },
              { parts: ['(3x − 2)²'], badge: { tone: 'good', text: L('Copy middle sign (−)', 'Copia el signo central (−)') } },
            ],
            check: L('Check: (3x − 2)² = 9x² − 12x + 4 ✓', 'Comprueba: (3x − 2)² = 9x² − 12x + 4 ✓'),
          },
        },
      ],
      keyPoints: [
        { label: L('Difference of squares', 'Diferencia de cuadrados'), text: L('a² − b² = (a + b)(a − b) — take the square root of BOTH coefficient and variable: 4x² − 1 = (2x + 1)(2x − 1).', 'a² − b² = (a + b)(a − b): saca raíz tanto del coeficiente como de la variable: 4x² − 1 = (2x + 1)(2x − 1).') },
        { label: L('Sum of squares does not factor', 'Suma de cuadrados no se factoriza'), text: L('a² + b² (like x² + 16 or x² + 9) cannot be factored into real binomials.', 'a² + b² (como x² + 16 o x² + 9) no puede factorizarse en binomios reales.') },
        { label: L('Perfect-square trinomial test', 'Prueba del cuadrado perfecto'), text: L('Verify all 3 checks: first term = a², last term = +b², and middle term = ±2ab.', 'Comprueba los 3 pasos: primer término = a², último = +b² y centro = ±2ab.') },
        { label: L('Watch higher even powers', 'Atención a potencias pares'), text: L('x⁴ − 1 factors first as (x² + 1)(x² − 1), and x² − 1 factors again into (x + 1)(x − 1).', 'x⁴ − 1 se factoriza primero como (x² + 1)(x² − 1), y x² − 1 vuelve a factorizarse en (x + 1)(x − 1).') },
      ],
      watchOut: L('Do not forget to take the square root of the leading coefficient, and do not confuse a² − b² with (a − b)². In 4x² − 1, √(4x²) is 2x (not 4x), so it factors as (2x + 1)(2x − 1) — whereas (2x − 1)² would expand to 4x² − 4x + 1.',
        'No olvides sacar la raíz cuadrada del coeficiente principal, ni confundas a² − b² con (a − b)². En 4x² − 1, √(4x²) es 2x (no 4x), así que se factoriza como (2x + 1)(2x − 1), mientras que (2x − 1)² daría 4x² − 4x + 1.'),
      callout: L('A sum of squares such as x² + 9 does not factor.', 'Una suma de cuadrados como x² + 9 no se factoriza.'),
      interactive: {
        kind: 'tiles',
        goal: L('Cut a 3 × 3 corner out of an x × x square, then slide the L-shape that is left into a rectangle and read its sides.', 'Recorta una esquina de 3 × 3 de un cuadrado de x × x, desliza la L que queda hasta formar un rectángulo y lee sus lados.'),
        hint: L('One side grows by 3 and the other shrinks by 3, so x² − 9 = (x + 3)(x − 3).', 'Un lado crece 3 y el otro se acorta 3, así que x² − 9 = (x + 3)(x − 3).'),
        params: { mode: 'difference', n: 3 },
      },
      examples: SPECIAL_FACTOR, figure: SPECIAL_FACTOR_FIGURE,
      quiz: quiz('10.3', 'factor-special', [
        { q: ['Factor x² − 25.', 'Factoriza x² − 25.'], choices: ['(x − 5)²', '(x + 5)(x − 5)', '(x + 5)²', '(x − 25)(x + 1)'], answer: 1,
          why: ['x² and 25 = 5² are squares with a minus sign between them, so x² − 25 = (x + 5)(x − 5). Check: x² − 5x + 5x − 25 = x² − 25 ✓. (x − 5)² would give a middle term of −10x.',
            'x² y 25 = 5² son cuadrados con un signo menos entre ellos, así que x² − 25 = (x + 5)(x − 5). Comprobación: x² − 5x + 5x − 25 = x² − 25 ✓. (x − 5)² daría un término central de −10x.'] },
        { q: ['Factor x² + 6x + 9.', 'Factoriza x² + 6x + 9.'], choices: ['(x + 3)²', '(x + 3)(x − 3)', '(x + 9)(x + 1)', '(x + 6)(x + 3)'], answer: 0,
          why: ['x² and 9 = 3² are squares, and the middle term is 2·x·3 = 6x, so x² + 6x + 9 = (x + 3)². (x + 3)(x − 3) is x² − 9, and (x + 9)(x + 1) has the right product but a middle term of 10x.',
            'x² y 9 = 3² son cuadrados, y el término central es 2·x·3 = 6x, así que x² + 6x + 9 = (x + 3)². (x + 3)(x − 3) es x² − 9, y (x + 9)(x + 1) tiene el producto correcto pero un término central de 10x.'] },
        { q: ['Factor 4x² − 1.', 'Factoriza 4x² − 1.'], choices: ['(4x + 1)(4x − 1)', '(2x − 1)²', '(2x + 1)(2x − 1)', '4(x + 1)(x − 1)'], answer: 2,
          why: ['4x² = (2x)² and 1 = 1², so 4x² − 1 = (2x + 1)(2x − 1). Using 4x as the root gives 16x², and 4 is not a factor of both terms, so it cannot come out as a GCF.',
            '4x² = (2x)² y 1 = 1², así que 4x² − 1 = (2x + 1)(2x − 1). Usar 4x como raíz da 16x², y 4 no divide a los dos términos, así que no puede salir como MCD.'] },
        { q: ['Which of these does not factor into binomials?', '¿Cuál de estos no se factoriza en binomios?'], choices: ['x² − 16', 'x² + 8x + 16', 'x² + 16', 'x² − 8x + 16'], answer: 2,
          why: ['x² + 16 is a sum of squares: no two numbers multiply to +16 and add to 0, so it does not factor. The others are (x + 4)(x − 4), (x + 4)² and (x − 4)².',
            'x² + 16 es una suma de cuadrados: no hay dos números que multiplicados den +16 y sumados den 0, así que no se factoriza. Los otros son (x + 4)(x − 4), (x + 4)² y (x − 4)².'] },
        { q: ['Factor 25x² − 20x + 4.', 'Factoriza 25x² − 20x + 4.'], choices: ['(5x + 2)²', '(5x + 2)(5x − 2)', '(5x − 4)(5x − 1)', '(5x − 2)²'], answer: 3,
          why: ['25x² = (5x)² and 4 = 2², and the middle term is 2·5x·2 = 20x with a minus sign, so 25x² − 20x + 4 = (5x − 2)². (5x + 2)² has +20x, and (5x + 2)(5x − 2) has no middle term at all.',
            '25x² = (5x)² y 4 = 2², y el término central es 2·5x·2 = 20x con signo menos, así que 25x² − 20x + 4 = (5x − 2)². (5x + 2)² tiene +20x, y (5x + 2)(5x − 2) no tiene término central.'] },
      ]),
    },
    {
      id: '10.4', unitId: 'u10', skill: 'factor-strategy', minutes: 15,
      title: L('Factoring Completely: a Strategy', 'Factorizar por completo: una estrategia'),
      objective: L('Choose the right method and factor polynomials completely.', 'Elegir el método adecuado y factorizar polinomios por completo.'),
      teach: [
        L('When an SAT polynomial appears with no hint on which method to use, follow the same 4-step factoring checklist every time. Step 1: ALWAYS pull out the greatest common factor (GCF) first — both numbers and shared variables like x. Pulling out the GCF shrinks numbers and exposes hidden patterns: 3x² − 27 becomes 3(x² − 9), and 2x³ + 10x² + 12x becomes 2x(x² + 5x + 6).',
          'Cuando aparece un polinomio en el SAT sin pista sobre qué método usar, sigue siempre la misma lista de 4 pasos. Paso 1: saca SIEMPRE primero el máximo común divisor (MCD): tanto números como variables compartidas como x. Sacar el MCD reduce los números y expone patrones ocultos: 3x² − 27 pasa a 3(x² − 9), y 2x³ + 10x² + 12x pasa a 2x(x² + 5x + 6).'),
        L('Step 2: count the remaining terms inside the parentheses. With 2 terms, check for a difference of squares a² − b² = (a + b)(a − b), turning 3(x² − 9) into 3(x + 3)(x − 3). With 3 terms, test for a perfect-square trinomial first; otherwise factor x² + bx + c directly or use a·c / trial factoring, turning 2x(x² + 5x + 6) into 2x(x + 2)(x + 3).',
          'Paso 2: cuenta los términos restantes dentro del paréntesis. Con 2 términos, busca una diferencia de cuadrados a² − b² = (a + b)(a − b), pasando 3(x² − 9) a 3(x + 3)(x − 3). Con 3 términos, revisa primero si es cuadrado perfecto; si no, factoriza x² + bx + c directo o usa el método a·c y tanteo, pasando 2x(x² + 5x + 6) a 2x(x + 2)(x + 3).'),
        L('Step 3: inspect every factor and factor again if a piece is still a difference of squares — for instance, x⁴ − 16 = (x² + 4)(x² − 4) = (x² + 4)(x − 2)(x + 2). Step 4: keep the GCF out front, stop on prime sums of squares like x² + 4 or x² + 9 (which do not factor over the reals), and expand to check.',
          'Paso 3: revisa cada factor y factoriza otra vez si alguna parte sigue siendo diferencia de cuadrados — por ejemplo, x⁴ − 16 = (x² + 4)(x² − 4) = (x² + 4)(x − 2)(x + 2). Paso 4: conserva el MCD delante, detente en sumas de cuadrados primas como x² + 4 o x² + 9 (no se factorizan en los reales), y desarrolla para comprobar.'),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'scene',
            title: L('The 4-step factoring checklist', 'La lista de 4 pasos para factorizar'),
            frames: [
              { scene: { kind: 'flow', focus: 0, nodes: [
                { label: L('1. Factor out the GCF', '1. Saca el MCD'), value: L('numbers & x', 'números y x') },
                { label: L('2. Count the terms', '2. Cuenta los términos'), value: L('2 → a² − b² · 3 → trinomial', '2 → a² − b² · 3 → trinomio') },
                { label: L('3. Check every factor again', '3. Revisa cada factor'), value: L('anything left?', '¿queda algo?') },
                { label: L('4. Expand to verify', '4. Desarrolla y comprueba'), value: '✓' },
              ] }, caption: L('Step 1: ALWAYS pull out the GCF first (numbers and variables).', 'Paso 1: saca SIEMPRE el MCD primero (números y variables).') },
              { scene: { kind: 'flow', focus: 1, nodes: [
                { label: L('1. Factor out the GCF', '1. Saca el MCD'), value: L('numbers & x', 'números y x') },
                { label: L('2. Count the terms', '2. Cuenta los términos'), value: L('2 → a² − b² · 3 → trinomial', '2 → a² − b² · 3 → trinomio') },
                { label: L('3. Check every factor again', '3. Revisa cada factor'), value: L('anything left?', '¿queda algo?') },
                { label: L('4. Expand to verify', '4. Desarrolla y comprueba'), value: '✓' },
              ] }, caption: L('Step 2: 2 terms → difference of squares? 3 terms → perfect square or AC.', 'Paso 2: 2 términos → ¿diferencia de cuadrados? 3 términos → cuadrado perfecto o AC.') },
              { scene: { kind: 'flow', focus: 2, nodes: [
                { label: L('1. Factor out the GCF', '1. Saca el MCD'), value: L('numbers & x', 'números y x') },
                { label: L('2. Count the terms', '2. Cuenta los términos'), value: L('2 → a² − b² · 3 → trinomial', '2 → a² − b² · 3 → trinomio') },
                { label: L('3. Check every factor again', '3. Revisa cada factor'), value: L('anything left?', '¿queda algo?') },
                { label: L('4. Expand to verify', '4. Desarrolla y comprueba'), value: '✓' },
              ] }, caption: L('Step 3: Look inside every bracket — can any factor split further?', 'Paso 3: mira dentro de cada paréntesis: ¿algún factor se divide más?') },
              { scene: { kind: 'flow', focus: 3, nodes: [
                { label: L('1. Factor out the GCF', '1. Saca el MCD'), value: L('numbers & x', 'números y x') },
                { label: L('2. Count the terms', '2. Cuenta los términos'), value: L('2 → a² − b² · 3 → trinomial', '2 → a² − b² · 3 → trinomio') },
                { label: L('3. Check every factor again', '3. Revisa cada factor'), value: L('anything left?', '¿queda algo?') },
                { label: L('4. Expand to verify', '4. Desarrolla y comprueba'), value: '✓' },
              ] }, caption: L('Step 4: Multiply your factors back to confirm they match the original.', 'Paso 4: multiplica tus factores para confirmar que vuelven al original.') },
            ],
          },
        },
        {
          after: 2,
          graphic: {
            kind: 'compare',
            title: L('How pulling out the GCF unlocks the next step', 'Cómo sacar el MCD desbloquea el siguiente paso'),
            cols: [
              {
                heading: L('2 terms after GCF: 3x² − 27', '2 términos tras MCD: 3x² − 27'),
                tone: 'accent',
                steps: [
                  { parts: ['3x² − 27'], op: '3( )' },
                  { parts: ['3(x² − 9)'], op: 'a² − b²' },
                  { parts: ['3(x + 3)(x − 3)'], badge: { tone: 'good', text: L('Complete', 'Completo') } },
                ],
                footer: L('x² − 9 splits further!', '¡x² − 9 se factoriza más!'),
              },
              {
                heading: L('3 terms after GCF: 2x³ + 10x² + 12x', '3 términos tras MCD: 2x³ + 10x² + 12x'),
                tone: 'accent2',
                steps: [
                  { parts: ['2x³ + 10x² + 12x'], op: '2x' },
                  { parts: ['2x(x² + 5x + 6)'], op: '2 · 3 = 6' },
                  { parts: ['2x(x + 2)(x + 3)'], badge: { tone: 'good', text: L('Complete', 'Completo') } },
                ],
                footer: L('Keep 2x out front.', 'Mantén 2x delante.'),
              },
            ],
          },
        },
      ],
      keyPoints: [
        { label: L('Always check GCF first', 'Busca siempre el MCD primero'), text: L('Check both numbers and variables: in x³ − 9x, pulling out x reveals x(x² − 9) = x(x + 3)(x − 3).', 'Revisa números y variables: en x³ − 9x, sacar x revela x(x² − 9) = x(x + 3)(x − 3).') },
        { label: L('Count the remaining terms', 'Cuenta los términos restantes'), text: L('2 terms → look for a² − b²; 3 terms → look for perfect square or trinomial pairs.', '2 términos → busca a² − b²; 3 términos → busca cuadrado perfecto o parejas de trinomio.') },
        { label: L('Factor completely', 'Factoriza por completo'), text: L('Keep going until no factor can break down any further and no bracket still hides a common factor.', 'Sigue hasta que ningún factor se divida más y ningún paréntesis esconda un factor común.') },
        { label: L('Keep every factor', 'Conserva cada factor'), text: L('Never drop the GCF you pulled out — it is part of the final product.', 'Nunca borres el MCD que sacaste: forma parte del producto final.') },
      ],
      watchOut: L('Do not stop halfway after pulling out the GCF, and do not leave a common factor inside one of the brackets. Writing 2x² − 8 = 2(x² − 4) or 3x² + 15x + 18 = (3x + 6)(x + 3) is unfinished — finish completely to 2(x + 2)(x − 2) and 3(x + 2)(x + 3).',
        'No te detengas a medias tras sacar el MCD, ni dejes un factor común dentro de un paréntesis. Escribir 2x² − 8 = 2(x² − 4) o 3x² + 15x + 18 = (3x + 6)(x + 3) queda incompleto: termina en 2(x + 2)(x − 2) y 3(x + 2)(x + 3).'),
      callout: L('You are done only when no factor can be factored again.', 'Solo has terminado cuando ningún factor se puede factorizar más.'),
      interactive: {
        kind: 'steps',
        goal: L('Factor three polynomials completely. At each stage, choose the next move: take out the GCF, use a difference of squares, use a trinomial method, or stop.', 'Factoriza tres polinomios por completo. En cada etapa, elige el siguiente paso: sacar el MCD, usar la diferencia de cuadrados, usar un método para trinomios o parar.'),
        hint: L('Start with the GCF. Then count the terms of what is left inside the parentheses.', 'Empieza por el MCD. Después cuenta los términos de lo que queda dentro del paréntesis.'),
        params: { examples: STRATEGY_GAME },
      },
      examples: STRATEGY, figure: STRATEGY_FIGURE,
      quiz: quiz('10.4', 'factor-strategy', [
        { q: ['When you factor any polynomial, what should you look for first?', 'Al factorizar cualquier polinomio, ¿qué debes buscar primero?'],
          choices: [['A difference of squares', 'Una diferencia de cuadrados'], ['A greatest common factor (GCF)', 'Un máximo común divisor (MCD)'], ['Two numbers with product c and sum b', 'Dos números con producto c y suma b'], ['A way to expand it', 'Una forma de desarrollarlo']], answer: 1,
          why: ['Look for a GCF first. Taking it out makes every later step smaller, and starting with a pattern or the AC method can leave a common factor behind.',
            'Busca primero un MCD. Sacarlo hace más pequeños todos los pasos siguientes, y empezar con un patrón o con el método AC puede dejar atrás un factor común.'] },
        { q: ['Factor completely: 2x² − 8', 'Factoriza por completo: 2x² − 8'], choices: ['2(x² − 4)', '(2x + 4)(x − 2)', '2(x + 2)(x − 2)', '2(x − 2)²'], answer: 2,
          why: ['The GCF is 2: 2(x² − 4). Then x² − 4 is a difference of squares, so 2x² − 8 = 2(x + 2)(x − 2). 2(x² − 4) is correct but not finished.',
            'El MCD es 2: 2(x² − 4). Después x² − 4 es una diferencia de cuadrados, así que 2x² − 8 = 2(x + 2)(x − 2). 2(x² − 4) es correcto pero no está terminado.'] },
        { q: ['Factor completely: 3x² + 15x + 18', 'Factoriza por completo: 3x² + 15x + 18'], choices: ['3(x + 2)(x + 3)', '3(x² + 5x + 6)', '(3x + 6)(x + 3)', '3(x + 1)(x + 6)'], answer: 0,
          why: ['The GCF is 3: 3(x² + 5x + 6). Then 2 and 3 multiply to 6 and add to 5, so 3x² + 15x + 18 = 3(x + 2)(x + 3). In (3x + 6)(x + 3) the factor 3x + 6 still contains a 3.',
            'El MCD es 3: 3(x² + 5x + 6). Después 2 y 3 multiplicados dan 6 y sumados dan 5, así que 3x² + 15x + 18 = 3(x + 2)(x + 3). En (3x + 6)(x + 3) el factor 3x + 6 aún contiene un 3.'] },
        { q: ['Factor completely: x³ − 9x', 'Factoriza por completo: x³ − 9x'], choices: ['x(x² − 9)', 'x(x + 3)(x − 3)', '(x + 3)(x − 3)', 'x(x − 3)²'], answer: 1,
          why: ['The GCF is x: x(x² − 9). Then x² − 9 is a difference of squares, so x³ − 9x = x(x + 3)(x − 3). Dropping the x would lose a factor.',
            'El MCD es x: x(x² − 9). Después x² − 9 es una diferencia de cuadrados, así que x³ − 9x = x(x + 3)(x − 3). Si quitas la x, pierdes un factor.'] },
        { q: ['Factor completely: 4x² − 4x − 24', 'Factoriza por completo: 4x² − 4x − 24'], choices: ['4(x + 3)(x − 2)', '(4x − 12)(x + 2)', '4(x² − x − 6)', '4(x − 3)(x + 2)'], answer: 3,
          why: ['The GCF is 4: 4(x² − x − 6). Then −3 and 2 multiply to −6 and add to −1, so 4x² − 4x − 24 = 4(x − 3)(x + 2). Check: 4(x² + 2x − 3x − 6) = 4x² − 4x − 24 ✓. Swapping the signs gives +4x in the middle.',
            'El MCD es 4: 4(x² − x − 6). Después −3 y 2 multiplicados dan −6 y sumados dan −1, así que 4x² − 4x − 24 = 4(x − 3)(x + 2). Comprobación: 4(x² + 2x − 3x − 6) = 4x² − 4x − 24 ✓. Si intercambias los signos, el centro sale +4x.'] },
      ]),
    },
  ],
}

/* ---------- Practice generators: each asks for one missing number in an identity ---------- */

const POW = ['', 'x', 'x²', 'x³']
/** A polynomial from its coefficients, highest power first: poly([2, −1, −6]) = '2x² − x − 6'. */
const poly = (cs: number[]) => cs.map((c, i) => ({ c, p: cs.length - 1 - i })).filter(t => t.c).map((t, i) => {
  const body = `${Math.abs(t.c) === 1 && t.p ? '' : Math.abs(t.c)}${POW[t.p]}`
  return (t.c < 0 ? (i ? ' − ' : '−') : i ? ' + ' : '') + body
}).join('')
// An x-term after other terms: ' + 6x', ' − x'.
const xt = (v: number) => (v ? `${v < 0 ? ' − ' : ' + '}${Math.abs(v) === 1 ? '' : Math.abs(v)}x` : '')
const px = (p: number) => (p === 1 ? 'x' : `${p}x`)
const find = (k: string, eq: string): [string, string] => [`Find ${k}: ${eq}`, `Halla ${k}: ${eq}`]

function specialProducts(rand: Rand = Math.random): Question {
  const s = 'special-products'
  switch (int(rand, 0, 3)) {
    case 0: {
      const k = nonZero(rand, -9, 9), sq = `(x${term(k)})²`, full = `x²${xt(2 * k)} + ${k * k}`
      return int(rand, 0, 1)
        ? make(s, find('b', `${sq} = x² + bx + ${k * k}`), n(2 * k), [
          `${sq} = x² + 2·${par(k)}·x + ${par(k)}², which is ${full}, so b = ${n(2 * k)}.`, `${sq} = x² + 2·${par(k)}·x + ${par(k)}², que es ${full}, así que b = ${n(2 * k)}.`])
        : make(s, find('c', `${sq} = x²${xt(2 * k)} + c`), n(k * k), [
          `${sq} = ${full}: the last term is ${par(k)}² = ${k * k}, so c = ${k * k}.`, `${sq} = ${full}: el último término es ${par(k)}² = ${k * k}, así que c = ${k * k}.`])
    }
    case 1: {
      const p = int(rand, 2, 5), k = nonZero(rand, -5, 5), b = 2 * p * k
      return make(s, find('b', `(${p}x${term(k)})² = ${p * p}x² + bx + ${k * k}`), n(b), [
        `The middle term is twice the product of ${p}x and ${n(k)}: 2·${p}x·${par(k)} = ${n(b)}x, so b = ${n(b)}.`,
        `El término central es el doble del producto de ${p}x y ${n(k)}: 2·${p}x·${par(k)} = ${n(b)}x, así que b = ${n(b)}.`])
    }
    case 2: {
      const p = [1, 1, 2, 3][int(rand, 0, 3)], k = int(rand, 2, 9), lead = p === 1 ? 'x²' : `${p * p}x²`
      return make(s, find('c', `(${px(p)} + ${k})(${px(p)} − ${k}) = ${lead} − c`), n(k * k), [
        `The middle terms −${px(p * k)} and +${px(p * k)} cancel, leaving ${lead} − ${k}² = ${lead} − ${k * k}. So c = ${k * k}.`,
        `Los términos centrales −${px(p * k)} y +${px(p * k)} se cancelan, y queda ${lead} − ${k}² = ${lead} − ${k * k}. Así que c = ${k * k}.`])
    }
    default: {
      const m = 10 * int(rand, 2, 9), d = int(rand, 1, 4), v = m * m - d * d
      const a = `${m + d} × ${m - d} = (${m} + ${d})(${m} − ${d})`, b = `${m}² − ${d}² = ${m * m} − ${d * d} = ${v}`
      return make(s, [`Use a difference of squares to work out ${m + d} × ${m - d}.`, `Usa una diferencia de cuadrados para calcular ${m + d} × ${m - d}.`], n(v), [`${a}, which is ${b}.`, `${a}, que es ${b}.`])
    }
  }
}

function factorAx2(rand: Rand = Math.random): Question {
  const a = [2, 3, 5][int(rand, 0, 2)]
  let c = 0, d = 0
  // (ax + c)(x + d) with no common factor and a nonzero middle term
  while (!c || gcd(a, Math.abs(c)) !== 1 || a * d + c === 0) { c = nonZero(rand, -5, 5); d = nonZero(rand, -6, 6) }
  const tri = poly([a, a * d + c, c * d]), expand = `(${a}x${term(c)})(x${term(d)}) = ${a}x²${xt(a * d)}${xt(c)}${term(c * d)}`
  const check = [`${expand}, which is ${tri} ✓`, `${expand}, que es ${tri} ✓`]
  return int(rand, 0, 1)
    ? make('factor-ax2', find('k', `${tri} = (${a}x${term(c)})(x + k)`), n(d), [
      `The constant terms multiply to ${n(c * d)}: ${n(c)} × k = ${n(c * d)}, so k = ${n(d)}. Check: ${check[0]}.`,
      `Los términos constantes multiplicados dan ${n(c * d)}: ${n(c)} × k = ${n(c * d)}, así que k = ${n(d)}. Comprobación: ${check[1]}.`])
    : make('factor-ax2', find('k', `${tri} = (${a}x + k)(x${term(d)})`), n(c), [
      `The constant terms multiply to ${n(c * d)}: k × ${par(d)} = ${n(c * d)}, so k = ${n(c)}. Check: ${check[0]}.`,
      `Los términos constantes multiplicados dan ${n(c * d)}: k × ${par(d)} = ${n(c * d)}, así que k = ${n(c)}. Comprobación: ${check[1]}.`])
}

function factorSpecial(rand: Rand = Math.random): Question {
  const s = 'factor-special', p = [1, 1, 2, 3][int(rand, 0, 3)]
  let k = 0
  while (k === 0 || (p === 1 && k === 1) || gcd(p, k) !== 1) k = int(rand, 1, 9)
  const first = p === 1 ? 'x²' : `${p * p}x² = (${p}x)²`, lead = p === 1 ? 'x²' : `${p * p}x²`
  if (int(rand, 0, 1)) {
    const eq = `${lead} − ${k * k} = (${px(p)} + k)(${px(p)} − k)`
    return make(s, [`Find the positive number k: ${eq}`, `Halla el número positivo k: ${eq}`], n(k), [
      `${first} and ${k * k} = ${k}² are squares with a minus sign between them, so ${lead} − ${k * k} = (${px(p)} + ${k})(${px(p)} − ${k}) and k = ${k}.`,
      `${first} y ${k * k} = ${k}² son cuadrados con un signo menos entre ellos, así que ${lead} − ${k * k} = (${px(p)} + ${k})(${px(p)} − ${k}) y k = ${k}.`])
  }
  const sign = int(rand, 0, 1) ? 1 : -1, op = sign > 0 ? '+' : '−', tri = poly([p * p, 2 * p * k * sign, k * k])
  return make(s, find('k', `${tri} = (${px(p)} ${op} k)²`), n(k), [
    `${first} and ${k * k} = ${k}² are squares, and the middle term is 2·${px(p)}·${k} = ${px(2 * p * k)} with a ${sign > 0 ? 'plus' : 'minus'} sign, so ${tri} = (${px(p)} ${op} ${k})² and k = ${k}.`,
    `${first} y ${k * k} = ${k}² son cuadrados, y el término central es 2·${px(p)}·${k} = ${px(2 * p * k)} con signo ${sign > 0 ? 'más' : 'menos'}, así que ${tri} = (${px(p)} ${op} ${k})² y k = ${k}.`])
}

/** GCF first, then a trinomial or a difference of squares: g(x + p)(x + q), times x half the time. */
function completely(rand: Rand = Math.random): Question {
  const g = int(rand, 2, 5), withX = int(rand, 0, 1) === 1, p = nonZero(rand, -6, 6), q = nonZero(rand, -6, 6)
  const inner = [1, p + q, p * q], gf = withX ? `${g}x` : `${g}`, innerS = poly(inner)
  const full = poly([...inner.map(v => v * g), ...(withX ? [0] : [])]), result = `${gf}(x${term(p)})(x${term(q)})`
  const [en, es] = p + q === 0
    ? [`${innerS} is a difference of squares, so you get ${result} and k = ${n(q)}.`, `${innerS} es una diferencia de cuadrados, así que queda ${result} y k = ${n(q)}.`]
    : [`${n(p)} and ${n(q)} multiply to ${n(p * q)} and add to ${n(p + q)}, so you get ${result} and k = ${n(q)}.`, `${n(p)} y ${n(q)} multiplicados dan ${n(p * q)} y sumados dan ${n(p + q)}, así que queda ${result} y k = ${n(q)}.`]
  return make('factor-strategy', find('k', `${full} = ${gf}(x${term(p)})(x + k)`), n(q), [
    `Take out the GCF ${gf}: ${gf}(${innerS}). Then ${en}`, `Saca el MCD ${gf}: ${gf}(${innerS}). Después, ${es}`])
}

// 10.4 mixes its own questions with the 10.1–10.3 kinds.
function factorStrategy(rand: Rand = Math.random): Question {
  const q = [specialProducts, factorAx2, factorSpecial, completely, completely][int(rand, 0, 4)](rand)
  return { ...q, skill: 'factor-strategy' }
}

/** Practice generators for this unit, keyed by lesson skill. */
export const P10: Partial<Record<string, (rand?: Rand) => Question>> = {
  'special-products': specialProducts,
  'factor-ax2': factorAx2,
  'factor-special': factorSpecial,
  'factor-strategy': factorStrategy,
}
