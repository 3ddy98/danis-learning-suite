// Unit 12: lessons 12.x. Spec: docs/NEXT-COURSE-PLAN.md section 5; format: docs/AUTHORING.md.
import { L, type Example, type Fn, type Lesson, type LText, type Question, type Scene, type Unit } from '../../../types'
import type { Rand } from '../../../assessmentLogic'
import { quiz } from './kit'
import { int, nonZero, n, term, par, coef, gcd, make, undo } from '../practiceKit'
import { poly, factorSolve, no, plane, quad, line } from './u11'

/* ---------- Worked examples and figures ---------- */
type PlaneScene = Extract<Scene, { kind: 'plane' }>
type More = Omit<PlaneScene, 'kind' | 'x' | 'y' | 'fns'>
const ROOT = L('Take ± the square root of both sides', 'Saca la raíz cuadrada de ambos lados, con ±')
const READ_ABC = L('Read a, b and c', 'Lee a, b y c')
const ABC_WHY = L('Match ax² + bx + c = 0 term by term, signs included.', 'Compara con ax² + bx + c = 0 término a término, con los signos.')
const WORK_D = L('Work out D = b² − 4ac', 'Calcula D = b² − 4ac')
const INTO_FORMULA = L('Put into x = (−b ± √D)/(2a)', 'Sustituye en x = (−b ± √D)/(2a)')
const SQUARE_LEFT = L('Write the left side as a square', 'Escribe el lado izquierdo como un cuadrado')
const EACH_FACTOR = L('Set each factor to 0', 'Iguala cada factor a 0')
const ZERO_RULE = L('A product is 0 only when one of its factors is 0.', 'Un producto vale 0 solo si uno de sus factores vale 0.')

/* 12.1: square roots. The main example is also the Expression Lab game. */
const P121 = (k: number, more: More = {}, a = 2) => plane([-6, 4], [-2, 20], {
  fns: [{ f: { type: 'vertex', a, h: -1, k: 0 }, label: a === 2 ? 'y = 2(x + 1)²' : 'y = (x + 1)²' }, { f: line(0, k), tone: 'accent2', label: `y = ${k}` }], ...more })
const squareRootGame: Example = {
  title: L('Solve 2(x + 1)² = 18', 'Resuelve 2(x + 1)² = 18'),
  start: '2(x + 1)² = 18',
  scene: P121(18),
  steps: [
    { op: 'both', do: L('Divide both sides by 2', 'Divide ambos lados entre 2'), sym: '÷2', focus: '2', parts: ['2', '(x + 1)²', '18'], math: '(x + 1)² = 9',
      why: L('The 2 multiplies the square, so it comes off first.', 'El 2 multiplica al cuadrado, así que se quita primero.'),
      scene: P121(9, {}, 1),
      alts: [
        no('Take the square root first', 'Saca primero la raíz cuadrada', 'The 2 is outside the square: the root of 2(x + 1)² is not x + 1.', 'El 2 está fuera del cuadrado: la raíz de 2(x + 1)² no es x + 1.'),
        no('Subtract 18 from both sides', 'Resta 18 a ambos lados', 'That gives 2(x + 1)² − 18 = 0, which is no simpler. Peel the 2 off the square first.', 'Eso da 2(x + 1)² − 18 = 0, que no es más sencillo. Quita primero el 2 del cuadrado.'),
      ] },
    { op: 'both', do: ROOT, sym: '±√', focus: '(x + 1)²', math: 'x + 1 = ±3',
      why: L('3² and (−3)² are both 9, so x + 1 can be 3 or −3.', '3² y (−3)² valen 9, así que x + 1 puede ser 3 o −3.'),
      alts: [
        no('Take only the positive root', 'Saca solo la raíz positiva', 'That loses x + 1 = −3, which works too.', 'Eso pierde x + 1 = −3, que también funciona.'),
        no('Leave the 9 unrooted: x + 1 = ±9', 'Deja el 9 sin raíz: x + 1 = ±9', 'Taking the square root applies to both sides: √9 = 3, not 9.', 'Sacar la raíz cuadrada se aplica a ambos lados: √9 = 3, no 9.'),
      ] },
    { op: 'split', do: L('Split into two equations', 'Separa en dos ecuaciones'), focus: '±3', math: 'x + 1 = 3 | x + 1 = −3',
      why: L('± is shorthand for two separate cases.', '± resume dos casos separados.'),
      alts: [
        no('Keep only x + 1 = 3', 'Quédate solo con x + 1 = 3', '(−3)² is 9 too: dropping x + 1 = −3 loses the answer x = −4.', '(−3)² también es 9: quitar x + 1 = −3 pierde la respuesta x = −4.'),
        no('Flip the sign of 1 too: x − 1 = −3', 'Cambia también el signo del 1: x − 1 = −3', '± applies only to 3; the left side stays x + 1 in both branches.', '± afecta solo al 3; el lado izquierdo sigue siendo x + 1 en ambas ramas.'),
      ] },
    { op: 'both', do: L('Subtract 1 from both sides', 'Resta 1 a ambos lados'), sym: '−1', focus: '+ 1', math: 'x = 2 | x = −4',
      why: L('Undo the + 1 to leave x alone.', 'Deshaz el + 1 para dejar x sola.'),
      scene: P121(9, { points: [{ x: 2, y: 9, label: '2', tone: 'accent' }, { x: -4, y: 9, label: '−4', tone: 'accent' }] }, 1),
      alts: [
        no('Add 1: x = 4 | x = −2', 'Suma 1: x = 4 | x = −2', 'x + 1 means 1 was added, so subtract 1 in each branch.', 'x + 1 significa que se sumó 1, así que resta 1 en cada rama.'),
        no('Subtract 1 only from 3: x = 2 | x = −3', 'Resta 1 solo al 3: x = 2 | x = −3', 'Both branches have x + 1, so subtract 1 in each: −3 − 1 = −4.', 'Ambas ramas tienen x + 1, así que resta 1 en cada una: −3 − 1 = −4.'),
      ] },
  ],
  check: { math: '2(2 + 1)² = 18 | 2(−4 + 1)² = 18', why: L('Both give 2 × 9 = 18.', 'Las dos dan 2 × 9 = 18.') },
  answer: L('x = 2 or x = −4', 'x = 2 o x = −4'),
}
const P121b = (more: More = {}, after = false) => plane([-4, 4], [-8, 10], {
  fns: after ? [{ f: quad(1, 0, 0), label: 'y = x²' }, { f: line(0, 7), tone: 'accent2', label: 'y = 7' }] : [{ f: quad(1, 0, -7), label: 'y = x² − 7' }], ...more })
const P121c = (more: More = {}, d = false) => plane([0, 5], [0, 100], {
  yScale: 20, fns: [{ f: quad(5, 0, 0), from: 0, label: 'd = 5t²' }, ...(d ? [{ f: line(0, 80), tone: 'accent2' as const, label: 'd = 80' }] : [])], ...more })
const EX121: Example[] = [
  squareRootGame,
  {
    title: L('Solve x² − 7 = 0', 'Resuelve x² − 7 = 0'),
    start: 'x² − 7 = 0',
    scene: P121b(),
    steps: [
      { op: 'both', do: L('Add 7 to both sides', 'Suma 7 a ambos lados'), sym: '+7', focus: '− 7', math: 'x² = 7',
        why: L('Get the square alone before taking a root.', 'Deja el cuadrado solo antes de sacar la raíz.'),
        scene: P121b({}, true),
        alts: [
          no('Take the square root now: x − √7 = 0', 'Saca la raíz ya: x − √7 = 0', 'A square root does not split over a minus: √(x² − 7) is not x − √7.', 'La raíz no se reparte sobre una resta: √(x² − 7) no es x − √7.'),
          no('Subtract 7 from both sides: x² = −7', 'Resta 7 a ambos lados: x² = −7', '7 is subtracted from x², so undo − 7 by adding 7 to both sides.', '7 se resta de x², así que deshaz − 7 sumando 7 a ambos lados.'),
        ] },
      { op: 'both', do: ROOT, sym: '±√', focus: 'x²', math: 'x = ±√7',
        why: L('Both √7 and −√7 square to 7.', 'Tanto √7 como −√7 al cuadrado dan 7.'),
        alts: [
          no('Divide by 2: x = 3.5', 'Divide entre 2: x = 3.5', 'Halving undoes doubling, not squaring: 3.5² is 12.25, not 7.', 'Dividir entre 2 deshace el doble, no el cuadrado: 3.5² es 12.25, no 7.'),
          no('Take only x = √7', 'Toma solo x = √7', '(−√7)² is 7 as well, so there are two solutions.', '(−√7)² también es 7, así que hay dos soluciones.'),
        ] },
      { op: 'split', do: L('Split into two answers', 'Separa en dos respuestas'), focus: '±√7', math: 'x = √7 | x = −√7',
        why: L('± is shorthand for the two cases; √7 is not a whole number, about 2.65.', '± resume los dos casos; √7 no es entero, es aproximadamente 2.65.'),
        scene: P121b({ points: [{ x: 2.65, y: 7, label: '√7', tone: 'accent' }, { x: -2.65, y: 7, label: '−√7', tone: 'accent' }] }, true),
        alts: [
          no('Round to x = ±3', 'Redondea a x = ±3', '3² = 9, not 7. Keep √7 exact, or say about 2.65.', '3² = 9, no 7. Deja √7 exacto, o di aproximadamente 2.65.'),
          no('Keep only x = √7', 'Quédate solo con x = √7', '±√7 represents two solutions; (−√7)² = 7 works as well.', '±√7 representa dos soluciones; (−√7)² = 7 también funciona.'),
        ] },
    ],
    check: { math: '(±√7)² − 7 = 0', why: L('Squaring √7 or −√7 gives 7, and 7 − 7 = 0.', 'Al cuadrado, √7 y −√7 dan 7, y 7 − 7 = 0.') },
    answer: L('x = √7 or x = −√7, about ±2.65', 'x = √7 o x = −√7, aproximadamente ±2.65'),
  },
  {
    title: L('A stone falls d = 5t² metres in t seconds. How long does it take to fall 80 m?', 'Una piedra cae d = 5t² metros en t segundos. ¿Cuánto tarda en caer 80 m?'),
    start: 'd = 5t²',
    scene: P121c(),
    steps: [
      { op: 'substitute', do: L('Put in d = 80', 'Sustituye d = 80'), focus: 'd', math: '80 = 5t²',
        why: L('The distance is known; the time is the unknown.', 'La distancia se conoce; el tiempo es la incógnita.'),
        scene: P121c({}, true),
        alts: [
          no('Put in t = 80', 'Sustituye t = 80', '80 is the distance d, not the time t.', '80 es la distancia d, no el tiempo t.'),
          no('Multiply 80 by 5: d = 400', 'Multiplica 80 por 5: d = 400', '80 is already the distance d; set 80 = 5t² to solve for t.', '80 ya es la distancia d; plantea 80 = 5t² para despejar t.'),
        ] },
      { op: 'both', do: L('Divide both sides by 5', 'Divide ambos lados entre 5'), sym: '÷5', focus: '5t²', math: '16 = t²',
        why: L('5 multiplies t², so dividing by 5 undoes it.', '5 multiplica a t², así que dividir entre 5 lo deshace.'),
        alts: [
          no('Subtract 5: 75 = t²', 'Resta 5: 75 = t²', '5t² is 5 times t², not 5 plus t²: undo it by dividing.', '5t² es 5 por t², no 5 más t²: se deshace dividiendo.'),
          no('Take the square root before dividing by 5', 'Saca la raíz cuadrada antes de dividir entre 5', 'Only t is squared, not 5; divide by 5 first so t² stands alone.', 'Solo t está al cuadrado, no el 5; divide primero entre 5 para aislar t².'),
        ] },
      { op: 'split', do: ROOT, focus: 't²', math: 't = 4 | t = −4',
        why: L('4² = 16 and (−4)² = 16.', '4² = 16 y (−4)² = 16.'),
        alts: [
          no('Write t = 8', 'Escribe t = 8', '8 is half of 16. The square root is 4, because 4 · 4 = 16.', '8 es la mitad de 16. La raíz cuadrada es 4, porque 4 · 4 = 16.'),
          no('Square 16 to get t = 256', 'Eleva 16 al cuadrado para obtener t = 256', 'To undo squaring, take the square root of 16 (which is 4), do not square it again.', 'Para deshacer el cuadrado, saca la raíz cuadrada de 16 (que es 4), no lo eleves otra vez.'),
        ] },
      { op: 'rewrite', do: L('Keep the answer that fits', 'Quédate con la que tiene sentido'), math: 't = 4',
        why: L('Time after the drop cannot be negative, so t = −4 is rejected.', 'El tiempo tras soltarla no puede ser negativo, así que t = −4 se descarta.'),
        scene: P121c({ points: [{ x: 4, y: 80, label: '(4, 80)' }] }, true),
        alts: [
          no('Keep t = −4 too', 'Quédate también con t = −4', '−4 solves the equation, but it would mean before the stone was dropped.', '−4 resuelve la ecuación, pero sería antes de soltar la piedra.'),
          no('Say there is no solution because −4 is negative', 'Di que no hay solución porque −4 es negativo', 'Only t = −4 is rejected; the positive root t = 4 s fits the drop.', 'Solo t = −4 se descarta; la raíz positiva t = 4 s encaja con la caída.'),
        ] },
    ],
    check: { math: '5(4)² = 80', why: L('5 · 16 = 80, so after 4 s the stone has fallen 80 m.', '5 · 16 = 80, así que a los 4 s la piedra ha caído 80 m.') },
    answer: L('4 seconds', '4 segundos'),
  },
]
const FIG121: Lesson['figure'] = {
  scene: plane([-7, 7], [-2, 30], { yScale: 5, fns: [{ f: quad(1, 0, 0), label: 'y = x²' }, { f: line(0, 25), tone: 'accent2', label: 'y = 25' }],
    points: [{ x: -5, y: 25, label: '−5', tone: 'accent' }, { x: 5, y: 25, label: '5', tone: 'accent' }] }),
  caption: L('x² = 25 asks where y = x² reaches height 25. It does so twice, at x = −5 and x = 5: two solutions.', 'x² = 25 pregunta dónde y = x² llega a la altura 25. Lo hace dos veces, en x = −5 y x = 5: dos soluciones.'),
}

/* 12.2: completing the square, drawn as an area with its corner missing */
const SQ = (h: string, corner: string, missing: boolean): Scene =>
  ({ kind: 'area', rows: ['x', h], cols: ['x', h], cells: [['x²', `${h}x`], [`${h}x`, corner]], ...(missing ? { missing: [[1, 1]] } : { focus: [[1, 1]] }) })
const EX122: Example[] = [
  {
    title: L('Solve x² + 6x − 7 = 0 by completing the square', 'Resuelve x² + 6x − 7 = 0 completando el cuadrado'),
    start: 'x² + 6x − 7 = 0',
    scene: SQ('3', '9', true),
    steps: [
      { op: 'both', do: L('Add 7 to both sides', 'Suma 7 a ambos lados'), sym: '+7', focus: '− 7', math: 'x² + 6x = 7',
        why: L('Clear the constant, so the left side is only the x² and x terms.', 'Quita la constante, para que a la izquierda queden solo los términos en x² y x.'),
        alts: [
          no('Factor instead', 'Factoriza en su lugar', 'Here (x + 7)(x − 1) works, but completing the square also works when nothing factors.', 'Aquí (x + 7)(x − 1) funciona, pero completar el cuadrado sirve también cuando nada se factoriza.'),
          no('Subtract 7 from both sides: x² + 6x = −7', 'Resta 7 a ambos lados: x² + 6x = −7', '7 is subtracted on the left, so undo − 7 by adding 7 to both sides.', '7 se resta a la izquierda, así que deshaz − 7 sumando 7 a ambos lados.'),
        ] },
      { op: 'both', do: L('Add (6/2)² = 9 to both sides', 'Suma (6/2)² = 9 a ambos lados'), sym: '+9', focus: '+ 6x', math: 'x² + 6x + 9 = 16',
        why: L('Half of 6 is 3, and the missing 3 by 3 corner is 9; add it to both sides.', 'La mitad de 6 es 3, y la esquina de 3 por 3 que falta es 9; súmala en ambos lados.'),
        scene: SQ('3', '9', false),
        alts: [
          no('Add 9 on the left only', 'Suma 9 solo a la izquierda', 'Then the sides are no longer equal: the right side gets 9 too, 7 + 9 = 16.', 'Entonces los lados dejan de ser iguales: la derecha también recibe 9, 7 + 9 = 16.'),
          no('Add 36, which is 6²', 'Suma 36, que es 6²', 'The corner is (half of 6)², which is 3² = 9.', 'La esquina es (la mitad de 6)², es decir 3² = 9.'),
        ] },
      { op: 'factor', do: SQUARE_LEFT, focus: 'x² + 6x + 9', math: '(x + 3)² = 16',
        why: L('The pieces now make a whole square with side x + 3.', 'Las piezas forman ahora un cuadrado entero de lado x + 3.'),
        alts: [
          no('Write it as (x + 9)²', 'Escríbelo como (x + 9)²', 'The side is x + 3: (x + 9)² would be x² + 18x + 81.', 'El lado es x + 3: (x + 9)² sería x² + 18x + 81.'),
          no('Write it as (x + 6)²', 'Escríbelo como (x + 6)²', 'The number inside the square is half of b: 6/2 = 3, because (x + 6)² expands to x² + 12x + 36.', 'El número dentro del cuadrado es la mitad de b: 6/2 = 3, porque (x + 6)² da x² + 12x + 36.'),
        ] },
      { op: 'both', do: ROOT, sym: '±√', focus: '(x + 3)²', math: 'x + 3 = ±4',
        why: L('4² and (−4)² are both 16.', '4² y (−4)² valen 16.'),
        alts: [
          no('Take only x + 3 = 4', 'Toma solo x + 3 = 4', 'x + 3 = −4 works too, and it gives the second solution.', 'x + 3 = −4 también sirve, y da la segunda solución.'),
          no('Write x + 3 = ±8', 'Escribe x + 3 = ±8', '8 is half of 16, not its square root; √16 = 4 because 4 · 4 = 16.', '8 es la mitad de 16, no su raíz cuadrada; √16 = 4 porque 4 · 4 = 16.'),
        ] },
      { op: 'split', do: L('Subtract 3 and split', 'Resta 3 y separa'), focus: '±4', math: 'x = 1 | x = −7',
        why: L('x = −3 + 4 = 1 or x = −3 − 4 = −7.', 'x = −3 + 4 = 1 o x = −3 − 4 = −7.'),
        alts: [
          no('Add 3: x = 7 | x = −1', 'Suma 3: x = 7 | x = −1', 'x + 3 means 3 was added, so subtract 3 from both values.', 'x + 3 significa que se sumó 3, así que resta 3 a los dos valores.'),
          no('Subtract 3 from 4 only: x = 1 | x = −4', 'Resta 3 solo al 4: x = 1 | x = −4', 'Subtract 3 in both branches: 4 − 3 = 1 and −4 − 3 = −7.', 'Resta 3 en ambas ramas: 4 − 3 = 1 y −4 − 3 = −7.'),
        ] },
    ],
    check: { math: '1 + 6 − 7 = 0 | 49 − 42 − 7 = 0', why: L('x = 1: 1 + 6 − 7 = 0. x = −7: 49 − 42 − 7 = 0.', 'x = 1: 1 + 6 − 7 = 0. x = −7: 49 − 42 − 7 = 0.') },
    answer: L('x = 1 or x = −7', 'x = 1 o x = −7'),
  },
  {
    title: L('Write y = x² − 8x + 10 in vertex form', 'Escribe y = x² − 8x + 10 en forma de vértice'),
    start: 'y = x² − 8x + 10',
    scene: SQ('−4', '16', true),
    steps: [
      { op: 'evaluate', do: L('Find the corner: (half of −8)²', 'Halla la esquina: (la mitad de −8)²'), focus: '− 8x', math: '(−8/2)² = 16',
        why: L('Half of −8 is −4, and (−4)² = 16 makes x² − 8x + 16 a perfect square.', 'La mitad de −8 es −4, y (−4)² = 16 hace de x² − 8x + 16 un cuadrado perfecto.'),
        alts: [
          no('Use (−8)² = 64', 'Usa (−8)² = 64', 'The corner is (half of b)²: 4 by 4, which is 16.', 'La esquina es (la mitad de b)²: 4 por 4, es decir 16.'),
          no('Write (−4)² = −16', 'Escribe (−4)² = −16', 'Squaring a negative number always gives a positive: (−4)(−4) = +16.', 'Elevar un negativo al cuadrado siempre da positivo: (−4)(−4) = +16.'),
        ] },
      { op: 'rewrite', do: L('Add 16 and take it away again', 'Suma 16 y vuelve a restarlo'), math: 'y = x² − 8x + 16 − 6',
        why: L('+ 16 − 16 changes nothing, and −16 + 10 = −6.', '+ 16 − 16 no cambia nada, y −16 + 10 = −6.'),
        scene: SQ('−4', '16', false),
        alts: [
          no('Just add 16', 'Suma 16 sin más', 'There is no other side to balance, so adding 16 alone changes y. Take it away again.', 'No hay otro lado que equilibrar, así que sumar 16 sin más cambia y. Vuelve a restarlo.'),
          no('Add 16 twice: + 16 + 10 = + 26', 'Suma 16 dos veces: + 16 + 10 = + 26', 'To keep y unchanged on one side, subtract the same 16 you added: 10 − 16 = −6.', 'Para que y no cambie en un solo lado, resta los mismos 16 que sumaste: 10 − 16 = −6.'),
        ] },
      { op: 'factor', do: L('Write the square', 'Escribe el cuadrado'), focus: 'x² − 8x + 16', math: 'y = (x − 4)² − 6',
        why: L('x² − 8x + 16 is (x − 4)², so the vertex is (4, −6).', 'x² − 8x + 16 es (x − 4)², así que el vértice es (4, −6).'),
        scene: plane([-1, 8], [-7, 6], { fns: [{ f: { type: 'vertex', a: 1, h: 4, k: -6 }, label: 'y = (x − 4)² − 6' }], points: [{ x: 4, y: -6, label: '(4, −6)' }] }),
        alts: [
          no('Write (x − 8)² − 6', 'Escribe (x − 8)² − 6', 'The side is half of −8: (x − 8)² would give −16x.', 'El lado es la mitad de −8: (x − 8)² daría −16x.'),
          no('Write (x + 4)² − 6', 'Escribe (x + 4)² − 6', '(x + 4)² expands to x² + 8x + 16; keep the minus sign from −8x to get (x − 4)².', '(x + 4)² da x² + 8x + 16; conserva el signo menos de −8x para obtener (x − 4)².'),
        ] },
    ],
    check: { math: '10 = (0 − 4)² − 6', why: L('At x = 0 both forms give 10: 16 − 6 = 10.', 'En x = 0 las dos formas dan 10: 16 − 6 = 10.') },
    answer: L('y = (x − 4)² − 6, with vertex (4, −6)', 'y = (x − 4)² − 6, con vértice (4, −6)'),
  },
  {
    title: L('Solve x² − 4x = 1', 'Resuelve x² − 4x = 1'),
    start: 'x² − 4x = 1',
    scene: SQ('−2', '4', true),
    steps: [
      { op: 'both', do: L('Add (−4/2)² = 4 to both sides', 'Suma (−4/2)² = 4 a ambos lados'), sym: '+4', focus: '− 4x', math: 'x² − 4x + 4 = 5',
        why: L('Half of −4 is −2, and (−2)² = 4 fills the corner.', 'La mitad de −4 es −2, y (−2)² = 4 llena la esquina.'),
        scene: SQ('−2', '4', false),
        alts: [
          no('Add 16, which is 4²', 'Suma 16, que es 4²', 'The corner is (half of b)² = (−2)² = 4, not b².', 'La esquina es (la mitad de b)² = (−2)² = 4, no b².'),
          no('Add 4 on the left only: x² − 4x + 4 = 1', 'Suma 4 solo a la izquierda: x² − 4x + 4 = 1', 'Both sides must get 4 to keep the balance: 1 + 4 = 5.', 'Los dos lados deben recibir 4 para mantener la balanza: 1 + 4 = 5.'),
        ] },
      { op: 'factor', do: SQUARE_LEFT, focus: 'x² − 4x + 4', math: '(x − 2)² = 5',
        why: L('x² − 4x + 4 is (x − 2)(x − 2).', 'x² − 4x + 4 es (x − 2)(x − 2).'),
        alts: [
          no('Write (x + 2)²', 'Escribe (x + 2)²', '(x + 2)² gives +4x; here the middle term is −4x.', '(x + 2)² da +4x; aquí el término del medio es −4x.'),
          no('Write (x − 4)²', 'Escribe (x − 4)²', 'The number inside is half of −4, which is −2; (x − 4)² would give −8x + 16.', 'El número interior es la mitad de −4, es decir −2; (x − 4)² daría −8x + 16.'),
        ] },
      { op: 'both', do: ROOT, sym: '±√', focus: '(x − 2)²', math: 'x − 2 = ±√5',
        why: L('5 is not a perfect square, so the roots stay as ±√5.', '5 no es un cuadrado perfecto, así que las raíces quedan como ±√5.'),
        alts: [
          no('Write x − 2 = ±5', 'Escribe x − 2 = ±5', '5² is 25, not 5: the root of 5 is √5, about 2.24.', '5² es 25, no 5: la raíz de 5 es √5, aproximadamente 2.24.'),
          no('Take only x − 2 = √5', 'Toma solo x − 2 = √5', '(−√5)² = 5 too, so include ± to keep both solutions.', '(−√5)² = 5 también, así que incluye ± para conservar ambas soluciones.'),
        ] },
      { op: 'both', do: L('Add 2 to both sides', 'Suma 2 a ambos lados'), sym: '+2', focus: '− 2', math: 'x = 2 ± √5',
        why: L('Adding 2 undoes the − 2.', 'Sumar 2 deshace el − 2.'),
        alts: [
          no('Subtract 2: x = −2 ± √5', 'Resta 2: x = −2 ± √5', 'x − 2 means 2 was taken away, so add 2 to undo it.', 'x − 2 significa que se restó 2, así que suma 2 para deshacerlo.'),
          no('Combine 2 and √5 into √7', 'Junta 2 y √5 en √7', '2 is rational and √5 is irrational; they cannot combine under one root, so leave 2 ± √5.', '2 es racional y √5 es irracional; no se pueden juntar bajo una raíz, así que deja 2 ± √5.'),
        ] },
    ],
    check: { math: '(2 ± √5 − 2)² = 5', why: L('Put x = 2 ± √5 into (x − 2)², the start with its square completed: (±√5)² = 5.', 'Pon x = 2 ± √5 en (x − 2)², la ecuación inicial con el cuadrado completado: (±√5)² = 5.') },
    answer: L('x = 2 + √5 or x = 2 − √5, about 4.24 and −0.24', 'x = 2 + √5 o x = 2 − √5, aproximadamente 4.24 y −0.24'),
  },
]
const FIG122: Lesson['figure'] = {
  scene: SQ('3', '9', true),
  caption: L('x² + 6x is a square with a corner missing. The two 3x strips need a 3 by 3 corner, 9, to make (x + 3)².', 'x² + 6x es un cuadrado al que le falta una esquina. Las dos tiras de 3x necesitan una esquina de 3 por 3, es decir 9, para formar (x + 3)².'),
}

/* 12.3: the formula and the discriminant */
const P123 = (f: Fn, label: string, x: [number, number], y: [number, number]) => (more: More = {}) => plane(x, y, { fns: [{ f, label }], ...more })
const P123a = P123(quad(1, -4, 1), 'y = x² − 4x + 1', [-1, 5], [-4, 6])
const P123b = P123(quad(2, 3, -2), 'y = 2x² + 3x − 2', [-3, 2], [-4, 6])
const P123c = P123(quad(1, 2, 5), 'y = x² + 2x + 5', [-4, 3], [-2, 10])
const EX123: Example[] = [
  {
    title: L('Solve x² − 4x + 1 = 0 with the formula', 'Resuelve x² − 4x + 1 = 0 con la fórmula'),
    start: 'x² − 4x + 1 = 0',
    scene: P123a(),
    steps: [
      { op: 'rewrite', do: READ_ABC, focus: 'x² − 4x + 1', math: 'a = 1, b = −4, c = 1', why: ABC_WHY,
        alts: [
          no('Read b = 4', 'Lee b = 4', 'The sign belongs to the term: −4x means b = −4.', 'El signo pertenece al término: −4x significa b = −4.'),
          no('Read a = 0 because x² has no written number', 'Lee a = 0 porque x² no tiene número escrito', 'x² means 1 · x², so a = 1; if a were 0 there would be no x² term.', 'x² significa 1 · x², así que a = 1; si a fuera 0 no habría término x².'),
        ] },
      { op: 'evaluate', do: WORK_D, math: 'D = 16 − 4 = 12',
        why: L('(−4)² − 4 · 1 · 1 = 16 − 4. D > 0, so there are two real solutions.', '(−4)² − 4 · 1 · 1 = 16 − 4. D > 0, así que hay dos soluciones reales.'),
        alts: [
          no('Write (−4)² as −16', 'Escribe (−4)² como −16', 'A negative times a negative is positive: (−4)² = 16.', 'Negativo por negativo es positivo: (−4)² = 16.'),
          no('Write D = 16 + 4 = 20', 'Escribe D = 16 + 4 = 20', 'The discriminant subtracts 4ac: a = 1 and c = 1 are positive, so 16 − 4 = 12.', 'El discriminante resta 4ac: a = 1 y c = 1 son positivos, así que 16 − 4 = 12.'),
        ] },
      { op: 'substitute', do: INTO_FORMULA, math: 'x = (4 ± √12)/2',
        why: L('−b is −(−4) = 4, and 2a is 2.', '−b es −(−4) = 4, y 2a es 2.'),
        alts: [
          no('Put −4 on top', 'Pon −4 arriba', 'The formula starts with −b, and −(−4) = 4.', 'La fórmula empieza con −b, y −(−4) = 4.'),
          no('Forget the square root: x = (4 ± 12)/2', 'Olvida la raíz cuadrada: x = (4 ± 12)/2', 'The formula uses √D, not D itself: keep √12.', 'La fórmula usa √D, no D sin raíz: conserva √12.'),
        ] },
      { op: 'evaluate', do: L('Simplify: √12 = 2√3', 'Simplifica: √12 = 2√3'), focus: '(4 ± √12)/2', math: 'x = 2 ± √3',
        why: L('√12 = √4 · √3 = 2√3, and dividing both terms by 2 gives 2 ± √3.', '√12 = √4 · √3 = 2√3, y al dividir los dos términos entre 2 queda 2 ± √3.'),
        scene: P123a({ points: [{ x: 3.73, y: 0, label: '≈ 3.73', tone: 'accent' }, { x: 0.27, y: 0, label: '≈ 0.27', tone: 'accent' }] }),
        alts: [
          no('Divide only the 4 by 2: 2 ± √12', 'Divide solo el 4 entre 2: 2 ± √12', 'The 2 underneath divides the whole top, both 4 and √12.', 'El 2 de abajo divide todo el numerador, el 4 y también √12.'),
          no('Divide 12 inside the root by 2: 2 ± √6', 'Divide el 12 dentro de la raíz entre 2: 2 ± √6', 'A 2 outside a radical cannot divide straight into √12; rewrite √12 = 2√3 first, then divide by 2.', 'Un 2 fuera de la raíz no divide directo a √12; escribe primero √12 = 2√3 y luego divide entre 2.'),
        ] },
    ],
    check: { math: '(2 ± √3)² − 4(2 ± √3) + 1 = 0', why: L('(2 + √3)² = 7 + 4√3; take away 8 + 4√3 and add 1 to get 0. The same works with −.', '(2 + √3)² = 7 + 4√3; resta 8 + 4√3 y suma 1 para obtener 0. Lo mismo vale con −.') },
    answer: L('x = 2 ± √3, about 3.73 and 0.27', 'x = 2 ± √3, aproximadamente 3.73 y 0.27'),
  },
  {
    title: L('Solve 2x² + 3x − 2 = 0', 'Resuelve 2x² + 3x − 2 = 0'),
    start: '2x² + 3x − 2 = 0',
    scene: P123b(),
    steps: [
      { op: 'rewrite', do: READ_ABC, focus: '2x² + 3x − 2', math: 'a = 2, b = 3, c = −2', why: ABC_WHY,
        alts: [
          no('Read c = 2', 'Lee c = 2', 'The constant is − 2: its sign comes with it, so c = −2.', 'La constante es − 2: su signo va con ella, así que c = −2.'),
          no('Swap a and b: a = 3, b = 2', 'Intercambia a y b: a = 3, b = 2', 'a goes with x² (a = 2) and b goes with x (b = 3).', 'a acompaña a x² (a = 2) y b acompaña a x (b = 3).'),
        ] },
      { op: 'evaluate', do: WORK_D, math: 'D = 9 + 16 = 25',
        why: L('3² − 4 · 2 · (−2) = 9 + 16: subtracting a negative adds.', '3² − 4 · 2 · (−2) = 9 + 16: restar un negativo suma.'),
        alts: [
          no('Write D = 9 − 16', 'Escribe D = 9 − 16', 'c is −2, so −4ac = −4 · 2 · (−2) = +16.', 'c es −2, así que −4ac = −4 · 2 · (−2) = +16.'),
          no('Use 4c without a: D = 9 + 8 = 17', 'Usa 4c sin a: D = 9 + 8 = 17', 'Include a = 2 in 4ac: 4 · 2 · (−2) = −16, so D = 9 − (−16) = 25.', 'Incluye a = 2 en 4ac: 4 · 2 · (−2) = −16, así que D = 9 − (−16) = 25.'),
        ] },
      { op: 'substitute', do: INTO_FORMULA, math: 'x = (−3 ± 5)/4',
        why: L('√25 = 5, −b = −3 and 2a = 4.', '√25 = 5, −b = −3 y 2a = 4.'),
        alts: [
          no('Divide by 2', 'Divide entre 2', 'The bottom is 2a, and a = 2, so it is 4.', 'El denominador es 2a, y a = 2, así que es 4.'),
          no('Factor instead', 'Factoriza en su lugar', 'Fine too: D = 25 is a perfect square, so (2x − 1)(x + 2) = 0 gives the same answers.', 'También vale: D = 25 es un cuadrado perfecto, así que (2x − 1)(x + 2) = 0 da las mismas respuestas.'),
        ] },
      { op: 'split', do: L('Work out each sign', 'Calcula cada signo'), focus: '(−3 ± 5)/4', math: 'x = 1/2 | x = −2',
        why: L('(−3 + 5)/4 = 2/4 = 1/2 and (−3 − 5)/4 = −8/4 = −2.', '(−3 + 5)/4 = 2/4 = 1/2 y (−3 − 5)/4 = −8/4 = −2.'),
        scene: P123b({ points: [{ x: 0.5, y: 0, label: '1/2', tone: 'accent' }, { x: -2, y: 0, label: '−2', tone: 'accent' }] }),
        alts: [
          no('Work out (−3 − 5)/4 as −1/2', 'Calcula (−3 − 5)/4 como −1/2', '−3 − 5 is −8, and −8/4 = −2.', '−3 − 5 es −8, y −8/4 = −2.'),
          no('Work out (−3 + 5)/4 as 2', 'Calcula (−3 + 5)/4 como 2', '−3 + 5 = 2 is the numerator only; still divide by 4 to get 2/4 = 1/2.', '−3 + 5 = 2 es solo el numerador; falta dividir entre 4 para obtener 2/4 = 1/2.'),
        ] },
    ],
    check: { math: '1/2 + 3/2 − 2 = 0 | 8 − 6 − 2 = 0', why: L('x = 1/2: 2 · 1/4 + 3/2 − 2 = 0. x = −2: 8 − 6 − 2 = 0.', 'x = 1/2: 2 · 1/4 + 3/2 − 2 = 0. x = −2: 8 − 6 − 2 = 0.') },
    answer: L('x = 1/2 or x = −2', 'x = 1/2 o x = −2'),
  },
  {
    title: L('How many real solutions has x² + 2x + 5 = 0?', '¿Cuántas soluciones reales tiene x² + 2x + 5 = 0?'),
    start: 'x² + 2x + 5 = 0',
    scene: P123c(),
    steps: [
      { op: 'rewrite', do: READ_ABC, focus: 'x² + 2x + 5', math: 'a = 1, b = 2, c = 5', why: ABC_WHY,
        alts: [
          no('Skip straight to the formula', 'Ve directo a la fórmula', 'Allowed, but D first tells you whether there are any real solutions at all.', 'Se puede, pero D primero te dice si hay alguna solución real.'),
          no('Read a = 0', 'Lee a = 0', 'An unwritten coefficient on x² is 1, not 0; if a = 0 the equation would be linear.', 'Un coeficiente no escrito en x² es 1, no 0; si a = 0 la ecuación sería lineal.'),
        ] },
      { op: 'evaluate', do: WORK_D, math: 'D = 4 − 20 = −16',
        why: L('2² − 4 · 1 · 5 = 4 − 20.', '2² − 4 · 1 · 5 = 4 − 20.'),
        alts: [
          no('Write D = 4 + 20', 'Escribe D = 4 + 20', 'D is b² minus 4ac: 4 − 4 · 1 · 5 = 4 − 20.', 'D es b² menos 4ac: 4 − 4 · 1 · 5 = 4 − 20.'),
          no('Compute 4ac as 4 + 1 + 5 = 10', 'Calcula 4ac como 4 + 1 + 5 = 10', '4ac multiplies the three numbers: 4 · 1 · 5 = 20, giving D = 4 − 20 = −16.', '4ac multiplica los tres números: 4 · 1 · 5 = 20, dando D = 4 − 20 = −16.'),
        ] },
      { op: 'rewrite', do: L('Read the sign of D', 'Mira el signo de D'), focus: '−16', math: 'D < 0',
        why: L('No real number squares to a negative, so √D is not real: no real solutions, and the parabola misses the x-axis.', 'Ningún número real al cuadrado da negativo, así que √D no es real: no hay soluciones reales, y la parábola no toca el eje x.'),
        scene: P123c({ points: [{ x: -1, y: 4, label: '(−1, 4)' }] }),
        alts: [
          no('Take √−16 = −4', 'Toma √−16 = −4', '(−4)² = 16, not −16: no real number squares to a negative.', '(−4)² = 16, no −16: ningún número real al cuadrado da negativo.'),
          no('Say there is 1 solution because D is not 0', 'Di que hay 1 solución porque D no es 0', 'D = 0 gives 1 real solution; D < 0 means 0 real solutions because √(−16) is not real.', 'D = 0 da 1 solución real; D < 0 significa 0 soluciones reales porque √(−16) no es real.'),
        ] },
    ],
    check: { math: '(x + 1)² + 4 ≥ 4', why: L('x² + 2x + 5 is (x + 1)² + 4, never below 4, so it is never 0.', 'x² + 2x + 5 es (x + 1)² + 4, nunca menor que 4, así que nunca vale 0.') },
    answer: L('None: D = −16 is negative, so there are no real solutions.', 'Ninguna: D = −16 es negativo, así que no hay soluciones reales.'),
  },
]
const FIG123: Lesson['figure'] = {
  scene: plane([-4, 4], [-4, 6], {
    fns: [{ f: quad(1, 0, -3), tone: 'good' }, { f: quad(1, 0, 0), tone: 'accent' }, { f: quad(1, 0, 2), tone: 'bad' }],
    points: [{ x: -1.73, y: 0, tone: 'good' }, { x: 1.73, y: 0, tone: 'good' }, { x: 0, y: 0, tone: 'accent' }],
    label: L('Three copies of y = x², one above another: the lowest crosses the x-axis twice, the middle one touches it at 0, the highest misses it.', 'Tres copias de y = x², una sobre otra: la más baja corta el eje x dos veces, la del medio lo toca en 0 y la más alta no lo toca.') }),
  caption: L('The same parabola at three heights. The lowest (green) crosses the x-axis twice: D > 0. The middle one touches it once: D = 0. The highest (red) misses it: D < 0.', 'La misma parábola a tres alturas. La más baja (verde) corta el eje x dos veces: D > 0. La del medio lo toca una vez: D = 0. La más alta (roja) no lo toca: D < 0.'),
}

/* 12.4: choosing a method. Every example and game round starts with the choice, read off the flow chart. */
const METHODS = (focus?: number): Scene => ({ kind: 'flow', focus, nodes: [
  { label: L('No x term?', '¿Sin término en x?'), value: L('Square roots', 'Raíces cuadradas') },
  { label: L('Is D a perfect square?', '¿D es un cuadrado perfecto?'), value: L('Factor', 'Factoriza') },
  { label: L('a = 1 and b even?', '¿a = 1 y b par?'), value: L('Complete the square', 'Completa el cuadrado') },
  { label: L('Otherwise', 'Si no'), value: L('The formula', 'La fórmula') },
] })
const CHOOSE = {
  roots: L('Choose square roots', 'Elige raíces cuadradas'),
  factor: L('Choose factoring', 'Elige factorizar'),
  complete: L('Choose completing the square', 'Elige completar el cuadrado'),
  formula: L('Choose the formula', 'Elige la fórmula'),
}
const pick = (method: keyof typeof CHOOSE, whyEn: string, whyEs: string) => ({ do: CHOOSE[method], why: L(whyEn, whyEs) })
const methodMain: Example = {
  title: L('Solve x² + 10x + 7 = 0 the quickest way', 'Resuelve x² + 10x + 7 = 0 por el camino más rápido'),
  start: 'x² + 10x + 7 = 0',
  scene: METHODS(),
  steps: [
    { op: 'evaluate', do: CHOOSE.complete, math: 'D = 100 − 28 = 72',
      why: L('72 is not a perfect square, so it will not factor nicely; but a = 1 and b = 10 is even, so halving b gives whole numbers.', '72 no es un cuadrado perfecto, así que no se factoriza bien; pero a = 1 y b = 10 es par, así que la mitad de b es entera.'),
      scene: METHODS(2),
      alts: [
        pick('factor', 'No two whole numbers multiply to 7 and add to 10: D = 72 is not a perfect square.', 'No hay dos enteros cuyo producto sea 7 y cuya suma sea 10: D = 72 no es un cuadrado perfecto.'),
        pick('formula', 'It works, but it gives (−10 ± √72)/2 to simplify; with b even, completing the square is shorter.', 'Funciona, pero da (−10 ± √72)/2 para simplificar; con b par, completar el cuadrado es más corto.'),
      ] },
    { op: 'both', do: L('Back to the equation: subtract 7 from both sides', 'Vuelve a la ecuación: resta 7 a ambos lados'), focus: '72', math: 'x² + 10x = −7',
      why: L('Clear the constant to leave room for the square’s corner.', 'Quita la constante para dejar sitio a la esquina del cuadrado.'),
      alts: [
        no('Add 25 first', 'Suma 25 primero', 'Then the left side is x² + 10x + 32, not a perfect square: clear the 7 first.', 'Entonces la izquierda es x² + 10x + 32, que no es un cuadrado perfecto: quita antes el 7.'),
        no('Add 7 to both sides: x² + 10x = 7', 'Suma 7 a ambos lados: x² + 10x = 7', '+ 7 on the left is undone by subtracting 7, giving −7 on the right.', '+ 7 a la izquierda se deshace restando 7, dejando −7 a la derecha.'),
      ] },
    { op: 'both', do: L('Add (10/2)² = 25 and write the square', 'Suma (10/2)² = 25 y escribe el cuadrado'), sym: '+25', focus: '+ 10x', math: '(x + 5)² = 18',
      why: L('25 fills the corner, so x² + 10x + 25 = (x + 5)², and −7 + 25 = 18.', '25 llena la esquina, así que x² + 10x + 25 = (x + 5)², y −7 + 25 = 18.'),
      alts: [
        no('Add 25 on the left only', 'Suma 25 solo a la izquierda', 'Both sides must get 25, or the equation stops being true: −7 + 25 = 18.', 'Los dos lados deben recibir 25, o la ecuación deja de ser cierta: −7 + 25 = 18.'),
        no('Add 10² = 100 to both sides', 'Suma 10² = 100 a ambos lados', 'The missing corner is (half of 10)² = 5² = 25, not 10².', 'La esquina que falta es (la mitad de 10)² = 5² = 25, no 10².'),
      ] },
    { op: 'both', do: ROOT, sym: '±√', focus: '(x + 5)²', math: 'x + 5 = ±3√2',
      why: L('√18 = √9 · √2 = 3√2, and both signs square to 18.', '√18 = √9 · √2 = 3√2, y los dos signos al cuadrado dan 18.'),
      alts: [
        no('Write x + 5 = ±9', 'Escribe x + 5 = ±9', '9 is half of 18. √18 = 3√2, about 4.24.', '9 es la mitad de 18. √18 = 3√2, aproximadamente 4.24.'),
        no('Simplify √18 as 2√3', 'Simplifica √18 como 2√3', '18 = 9 · 2, not 4 · 3, so √18 = √9 · √2 = 3√2.', '18 = 9 · 2, no 4 · 3, así que √18 = √9 · √2 = 3√2.'),
      ] },
    { op: 'both', do: L('Subtract 5 from both sides', 'Resta 5 a ambos lados'), sym: '−5', focus: '+ 5', math: 'x = −5 ± 3√2',
      why: L('Subtracting 5 undoes the + 5.', 'Restar 5 deshace el + 5.'),
      alts: [
        no('Add 5: x = 5 ± 3√2', 'Suma 5: x = 5 ± 3√2', 'x + 5 means 5 was added, so subtract 5.', 'x + 5 significa que se sumó 5, así que resta 5.'),
        no('Combine −5 and 3√2 into −2√2', 'Junta −5 y 3√2 en −2√2', '−5 and 3√2 are not like terms; keep the rational and radical parts separate.', '−5 y 3√2 no son términos semejantes; mantén separadas la parte racional y la radical.'),
      ] },
  ],
  check: { math: '(−5 ± 3√2 + 5)² = 18', why: L('Put x = −5 ± 3√2 into (x + 5)², the start with its square completed: (±3√2)² = 9 · 2 = 18.', 'Pon x = −5 ± 3√2 en (x + 5)², la ecuación inicial con el cuadrado completado: (±3√2)² = 9 · 2 = 18.') },
  answer: L('x = −5 ± 3√2, about −0.76 and −9.24', 'x = −5 ± 3√2, aproximadamente −0.76 y −9.24'),
}
const EX124: Example[] = [
  methodMain,
  {
    title: L('Solve 3x² − 7x + 1 = 0 the quickest way', 'Resuelve 3x² − 7x + 1 = 0 por el camino más rápido'),
    start: '3x² − 7x + 1 = 0',
    scene: METHODS(),
    steps: [
      { op: 'evaluate', do: CHOOSE.formula, math: 'D = 49 − 12 = 37',
        why: L('37 is not a perfect square, so there are no whole-number factors, and a = 3 would bring fractions into completing the square.', '37 no es un cuadrado perfecto, así que no hay factores enteros, y con a = 3 completar el cuadrado traería fracciones.'),
        scene: METHODS(3),
        alts: [
          pick('factor', 'D = 37 is not a perfect square, so it does not factor over whole numbers.', 'D = 37 no es un cuadrado perfecto, así que no se factoriza con enteros.'),
          pick('complete', 'Possible, but a = 3 and b = −7 give (x − 7/6)²: fractions all the way.', 'Se puede, pero a = 3 y b = −7 dan (x − 7/6)²: fracciones todo el rato.'),
        ] },
      { op: 'substitute', do: INTO_FORMULA, math: 'x = (7 ± √37)/6',
        why: L('−b = −(−7) = 7, and 2a = 6.', '−b = −(−7) = 7, y 2a = 6.'),
        alts: [
          no('Put 2 underneath', 'Pon 2 abajo', 'The bottom is 2a, and a = 3, so it is 6.', 'El denominador es 2a, y a = 3, así que es 6.'),
          no('Start with −7 on top', 'Empieza con −7 arriba', 'The formula starts with −b, and −(−7) = 7.', 'La fórmula empieza con −b, y −(−7) = 7.'),
        ] },
      { op: 'split', do: L('Estimate each root', 'Estima cada raíz'), focus: '(7 ± √37)/6', math: 'x ≈ 2.18 | x ≈ 0.15',
        why: L('√37 ≈ 6.08: (7 + 6.08)/6 ≈ 2.18 and (7 − 6.08)/6 ≈ 0.15.', '√37 ≈ 6.08: (7 + 6.08)/6 ≈ 2.18 y (7 − 6.08)/6 ≈ 0.15.'),
        alts: [
          no('Cancel to 7/6 ± √37', 'Simplifica a 7/6 ± √37', 'The 6 divides both terms: (7 ± √37)/6 is 7/6 ± √37/6.', 'El 6 divide los dos términos: (7 ± √37)/6 es 7/6 ± √37/6.'),
          no('Replace √37 with 6 and skip the decimal', 'Sustituye √37 por 6 sin decimales', '6² = 36 is close, but √37 ≈ 6.08 changes the hundredths digit in both roots.', '6² = 36 está cerca, pero √37 ≈ 6.08 cambia la cifra de las centésimas en ambas raíces.'),
        ] },
    ],
    check: { math: '3(2.18)² − 7(2.18) + 1 ≈ 0', why: L('14.26 − 15.26 + 1 ≈ 0, and 0.15 works the same way.', '14.26 − 15.26 + 1 ≈ 0, y con 0.15 pasa lo mismo.') },
    answer: L('x = (7 ± √37)/6, about 2.18 and 0.15', 'x = (7 ± √37)/6, aproximadamente 2.18 y 0.15'),
  },
  {
    title: L('Solve x² + x − 20 = 0 the quickest way', 'Resuelve x² + x − 20 = 0 por el camino más rápido'),
    start: 'x² + x − 20 = 0',
    scene: METHODS(),
    steps: [
      { op: 'evaluate', do: CHOOSE.factor, math: 'D = 1 + 80 = 81',
        why: L('81 = 9² is a perfect square, so the quadratic factors over whole numbers.', '81 = 9² es un cuadrado perfecto, así que la cuadrática se factoriza con enteros.'),
        scene: METHODS(1),
        alts: [
          pick('complete', 'b = 1 is odd, so halves appear: (x + 1/2)². Factoring is quicker.', 'b = 1 es impar, así que salen mitades: (x + 1/2)². Factorizar es más rápido.'),
          pick('formula', 'It works, (−1 ± 9)/2, but factoring gets there in one line.', 'Funciona, (−1 ± 9)/2, pero factorizando se llega en una línea.'),
        ] },
      { op: 'factor', do: L('Back to the equation: factor', 'Vuelve a la ecuación: factoriza'), math: '(x + 5)(x − 4) = 0',
        why: L('5 and −4 multiply to −20 and add to 1.', '5 y −4 multiplicados dan −20 y sumados dan 1.'),
        alts: [
          no('Factor as (x − 5)(x + 4)', 'Factoriza como (x − 5)(x + 4)', 'Those add to −1; the x term here is +x.', 'Esos suman −1; aquí el término en x es +x.'),
          no('Factor as (x + 10)(x − 2)', 'Factoriza como (x + 10)(x − 2)', '10 and −2 have product −20, but they add to 8 instead of 1.', '10 y −2 tienen producto −20, pero suman 8 en lugar de 1.'),
        ] },
      { op: 'split', do: EACH_FACTOR, focus: '(x + 5)(x − 4)', math: 'x = −5 | x = 4', why: ZERO_RULE,
        alts: [
          no('Read the roots as 5 and −4', 'Lee las raíces como 5 y −4', 'x + 5 = 0 gives x = −5: the sign flips.', 'x + 5 = 0 da x = −5: el signo cambia.'),
          no('Keep only x = 4', 'Quédate solo con x = 4', 'Both branches solve the equation: (−5)² + (−5) − 20 = 25 − 5 − 20 = 0.', 'Ambas ramas resuelven la ecuación: (−5)² + (−5) − 20 = 25 − 5 − 20 = 0.'),
        ] },
    ],
    check: { math: '25 − 5 − 20 = 0 | 16 + 4 − 20 = 0', why: L('x = −5: 25 − 5 − 20 = 0. x = 4: 16 + 4 − 20 = 0.', 'x = −5: 25 − 5 − 20 = 0. x = 4: 16 + 4 − 20 = 0.') },
    answer: L('x = −5 or x = 4', 'x = −5 o x = 4'),
  },
]
/** The game: four new equations, one per method. */
const methodGame: Example[] = [
  {
    title: L('Solve 2x² = 50', 'Resuelve 2x² = 50'),
    start: '2x² = 50',
    scene: METHODS(),
    steps: [
      { op: 'both', do: L('Choose square roots: divide by 2', 'Elige raíces cuadradas: divide entre 2'), sym: '÷2', focus: '2', math: 'x² = 25',
        why: L('There is no x term, so get x² alone and take roots.', 'No hay término en x, así que deja x² solo y saca raíces.'),
        scene: METHODS(0),
        alts: [
          no('Choose factoring: subtract 50', 'Elige factorizar: resta 50', 'It works, 2(x − 5)(x + 5) = 0, but square roots finish in two moves.', 'Funciona, 2(x − 5)(x + 5) = 0, pero con raíces se acaba en dos pasos.'),
          no('Choose the formula: subtract 50', 'Elige la fórmula: resta 50', 'It works with b = 0, but here it is the long way round.', 'Funciona con b = 0, pero aquí es el camino largo.'),
        ] },
      { op: 'split', do: ROOT, focus: 'x²', math: 'x = 5 | x = −5',
        why: L('5² and (−5)² are both 25.', '5² y (−5)² valen 25.'),
        alts: [no('Take only x = 5', 'Toma solo x = 5', '(−5)² = 25 too, so −5 is also a solution.', '(−5)² = 25 también, así que −5 también es solución.')] },
    ],
    check: { math: '2(±5)² = 50', why: L('5² and (−5)² are 25, and 2 · 25 = 50.', '5² y (−5)² valen 25, y 2 · 25 = 50.') },
    answer: L('x = 5 or x = −5', 'x = 5 o x = −5'),
  },
  {
    title: L('Solve x² − 3x − 10 = 0', 'Resuelve x² − 3x − 10 = 0'),
    start: 'x² − 3x − 10 = 0',
    scene: METHODS(),
    steps: [
      { op: 'evaluate', do: CHOOSE.factor, math: 'D = 9 + 40 = 49',
        why: L('49 = 7² is a perfect square, so it factors over whole numbers.', '49 = 7² es un cuadrado perfecto, así que se factoriza con enteros.'),
        scene: METHODS(1),
        alts: [
          pick('complete', 'b = −3 is odd, so halves appear: (x − 3/2)². Factoring is quicker.', 'b = −3 es impar, así que salen mitades: (x − 3/2)². Factorizar es más rápido.'),
          pick('formula', 'It works, (3 ± 7)/2, but factoring gets there in one line.', 'Funciona, (3 ± 7)/2, pero factorizando se llega en una línea.'),
        ] },
      { op: 'factor', do: L('Factor', 'Factoriza'), math: '(x − 5)(x + 2) = 0',
        why: L('−5 and 2 multiply to −10 and add to −3.', '−5 y 2 multiplicados dan −10 y sumados dan −3.'),
        alts: [no('Factor as (x + 5)(x − 2)', 'Factoriza como (x + 5)(x − 2)', 'Those add to +3; you need −3.', 'Esos suman +3; necesitas −3.')] },
      { op: 'split', do: EACH_FACTOR, focus: '(x − 5)(x + 2)', math: 'x = 5 | x = −2', why: ZERO_RULE,
        alts: [no('Read the roots as −5 and 2', 'Lee las raíces como −5 y 2', 'x − 5 = 0 gives x = 5: the sign flips.', 'x − 5 = 0 da x = 5: el signo cambia.')] },
    ],
    check: { math: '25 − 15 − 10 = 0 | 4 + 6 − 10 = 0', why: L('x = 5: 25 − 15 − 10 = 0. x = −2: 4 + 6 − 10 = 0.', 'x = 5: 25 − 15 − 10 = 0. x = −2: 4 + 6 − 10 = 0.') },
    answer: L('x = 5 or x = −2', 'x = 5 o x = −2'),
  },
  {
    title: L('Solve x² − 6x + 4 = 0', 'Resuelve x² − 6x + 4 = 0'),
    start: 'x² − 6x + 4 = 0',
    scene: METHODS(),
    steps: [
      { op: 'evaluate', do: CHOOSE.complete, math: 'D = 36 − 16 = 20',
        why: L('20 is not a perfect square, so there are no whole-number factors; but a = 1 and b = −6 is even.', '20 no es un cuadrado perfecto, así que no hay factores enteros; pero a = 1 y b = −6 es par.'),
        scene: METHODS(2),
        alts: [
          pick('factor', 'No two whole numbers multiply to 4 and add to −6: D = 20 is not a perfect square.', 'No hay dos enteros cuyo producto sea 4 y cuya suma sea −6: D = 20 no es un cuadrado perfecto.'),
          pick('formula', 'It works, (6 ± √20)/2, but √20 then needs simplifying; with b even, completing the square is shorter.', 'Funciona, (6 ± √20)/2, pero luego hay que simplificar √20; con b par, completar el cuadrado es más corto.'),
        ] },
      { op: 'both', do: L('Back to the equation: subtract 4 from both sides', 'Vuelve a la ecuación: resta 4 a ambos lados'), math: 'x² − 6x = −4',
        why: L('Clear the constant to leave room for the corner.', 'Quita la constante para dejar sitio a la esquina.'),
        alts: [no('Add 4 to both sides', 'Suma 4 a ambos lados', '+ 4 is undone by subtracting 4, not by adding it.', '+ 4 se deshace restando 4, no sumándolo.')] },
      { op: 'both', do: L('Add (−6/2)² = 9 and write the square', 'Suma (−6/2)² = 9 y escribe el cuadrado'), sym: '+9', math: '(x − 3)² = 5',
        why: L('Half of −6 is −3 and (−3)² = 9; −4 + 9 = 5.', 'La mitad de −6 es −3 y (−3)² = 9; −4 + 9 = 5.'),
        alts: [no('Add 36, which is 6²', 'Suma 36, que es 6²', 'The corner is (half of b)², which is (−3)² = 9.', 'La esquina es (la mitad de b)², es decir (−3)² = 9.')] },
      { op: 'both', do: ROOT, sym: '±√', focus: '(x − 3)²', math: 'x − 3 = ±√5',
        why: L('√5 and −√5 both square to 5.', '√5 y −√5 al cuadrado dan 5.'),
        alts: [no('Take only x − 3 = √5', 'Toma solo x − 3 = √5', '−√5 squares to 5 too: keep the ±.', '−√5 al cuadrado también da 5: conserva el ±.')] },
      { op: 'both', do: L('Add 3 to both sides', 'Suma 3 a ambos lados'), sym: '+3', focus: '− 3', math: 'x = 3 ± √5',
        why: L('Adding 3 undoes the − 3.', 'Sumar 3 deshace el − 3.'),
        alts: [no('Subtract 3: x = −3 ± √5', 'Resta 3: x = −3 ± √5', 'x − 3 means 3 was taken away, so add 3.', 'x − 3 significa que se restó 3, así que suma 3.')] },
    ],
    check: { math: '(3 ± √5 − 3)² = 5', why: L('Put x = 3 ± √5 into (x − 3)², the start with its square completed: (±√5)² = 5.', 'Pon x = 3 ± √5 en (x − 3)², la ecuación inicial con el cuadrado completado: (±√5)² = 5.') },
    answer: L('x = 3 ± √5', 'x = 3 ± √5'),
  },
  {
    title: L('Solve 2x² + 5x − 1 = 0', 'Resuelve 2x² + 5x − 1 = 0'),
    start: '2x² + 5x − 1 = 0',
    scene: METHODS(),
    steps: [
      { op: 'evaluate', do: CHOOSE.formula, math: 'D = 25 + 8 = 33',
        why: L('33 is not a perfect square and a = 2, so no shortcut fits; the formula always works.', '33 no es un cuadrado perfecto y a = 2, así que no hay atajo; la fórmula funciona siempre.'),
        scene: METHODS(3),
        alts: [
          pick('factor', 'D = 33 is not a perfect square: there are no whole-number factors.', 'D = 33 no es un cuadrado perfecto: no hay factores enteros.'),
          pick('complete', 'With a = 2 and b = 5 you get (x + 5/4)²: quarters all the way.', 'Con a = 2 y b = 5 sale (x + 5/4)²: cuartos todo el rato.'),
        ] },
      { op: 'substitute', do: INTO_FORMULA, math: 'x = (−5 ± √33)/4',
        why: L('−b = −5 and 2a = 4.', '−b = −5 y 2a = 4.'),
        alts: [
          no('Put 2 underneath', 'Pon 2 abajo', 'The bottom is 2a = 4, not 2.', 'El denominador es 2a = 4, no 2.'),
          no('Start with 5 on top', 'Empieza con 5 arriba', 'The formula starts with −b, and b = 5, so −5.', 'La fórmula empieza con −b, y b = 5, así que −5.'),
        ] },
    ],
    check: { math: '2(0.186)² + 5(0.186) − 1 ≈ 0', why: L('x ≈ 0.186 gives 0.069 + 0.93 − 1 ≈ 0; x ≈ −2.69 works too.', 'x ≈ 0.186 da 0.069 + 0.93 − 1 ≈ 0; x ≈ −2.69 también sirve.') },
    answer: L('x = (−5 ± √33)/4, about 0.19 and −2.69', 'x = (−5 ± √33)/4, aproximadamente 0.19 y −2.69'),
  },
]
const FIG124: Lesson['figure'] = {
  scene: METHODS(),
  caption: L('Ask the questions from the top and stop at the first yes. The formula at the bottom always works.', 'Haz las preguntas desde arriba y para en el primer sí. La fórmula del final funciona siempre.'),
}

/* 12.5: choosing a model from differences */
const diffRow = (en: string, es: string, values: string[]) => ({ label: L(en, es), values })
const T125a = (diffs: { label: LText; values: string[] }[] = []): Scene => ({ kind: 'table', head: ['x', 'y'], rows: [0, 1, 2, 3, 4].map(x => [String(x), String(x * x + 2 * x + 2)]), diffs })
const T125b = (diffs: { label: LText; values: string[] }[] = []): Scene => ({ kind: 'table', head: [L('year', 'año'), '$'], rows: [['0', '500'], ['1', '520'], ['2', '540.8']], diffs })
const T125c = (diffs: { label: LText; values: string[] }[] = []): Scene => ({ kind: 'table', head: ['km', '$'], rows: [['0', '3'], ['1', '5'], ['2', '7'], ['3', '9']], diffs })
const FIRST = (values: string[]) => diffRow('1st differences', '1.ª diferencias', values)
const FIRST_STEP = L('Take the first differences', 'Calcula las primeras diferencias')
const MODEL = L('Write the model', 'Escribe el modelo')
const EX125: Example[] = [
  {
    title: L('Which model fits y = 2, 5, 10, 17, 26 for x = 0 to 4?', '¿Qué modelo encaja con y = 2, 5, 10, 17, 26 para x = 0 a 4?'),
    start: 'y = 2, 5, 10, 17, 26',
    scene: T125a(),
    steps: [
      { op: 'evaluate', do: FIRST_STEP, math: 'Δy = 3, 5, 7, 9',
        why: L('5 − 2, 10 − 5, 17 − 10 and 26 − 17 are not equal, so it is not linear.', '5 − 2, 10 − 5, 17 − 10 y 26 − 17 no son iguales, así que no es lineal.'),
        scene: T125a([FIRST(['+3', '+5', '+7', '+9'])]),
        alts: [
          no('Call it linear: y goes up every time', 'Di que es lineal: y sube cada vez', 'Linear needs the same rise at every step; 3, 5, 7, 9 keeps growing.', 'Lo lineal necesita la misma subida en cada paso; 3, 5, 7, 9 sigue creciendo.'),
          no('Subtract backwards: 2 − 5 = −3', 'Resta al revés: 2 − 5 = −3', 'First differences subtract each term from the next one: 5 − 2 = 3, since y is increasing.', 'Las primeras diferencias restan cada valor al siguiente: 5 − 2 = 3, pues y crece.'),
        ] },
      { op: 'evaluate', do: L('Take the second differences', 'Calcula las segundas diferencias'), math: 'Δ²y = 2, 2, 2',
        why: L('The differences of the differences (Δ²y) are constant, and that means a quadratic model.', 'Las diferencias de las diferencias (Δ²y) son constantes, y eso indica un modelo cuadrático.'),
        scene: T125a([FIRST(['+3', '+5', '+7', '+9']), diffRow('2nd differences', '2.ª diferencias', ['+2', '+2', '+2'])]),
        alts: [
          no('Call it exponential: the differences grow', 'Di que es exponencial: las diferencias crecen', 'Exponential needs a constant ratio, and 5/2 = 2.5 but 10/5 = 2.', 'Lo exponencial necesita una razón constante, y 5/2 = 2.5 pero 10/5 = 2.'),
          no('Stop after Δy and call it neither', 'Para tras Δy y di que no es ninguno', 'When first differences are not constant, always test second differences and ratios before ruling out a family.', 'Cuando las primeras diferencias no son constantes, prueba siempre segundas diferencias y razones antes de descartar una familia.'),
        ] },
      { op: 'substitute', do: L('Find a, b and c', 'Halla a, b y c'), math: 'y = x² + 2x + 2',
        why: L('The second difference is 2a, so a = 1; x = 0 gives c = 2; x = 1 gives 1 + b + 2 = 5, so b = 2.', 'La segunda diferencia es 2a, así que a = 1; x = 0 da c = 2; x = 1 da 1 + b + 2 = 5, así que b = 2.'),
        scene: plane([-1, 5], [0, 30], { yScale: 5, fns: [{ f: quad(1, 2, 2), label: 'y = x² + 2x + 2' }], points: [0, 1, 2, 3, 4].map(x => ({ x, y: x * x + 2 * x + 2 })) }),
        alts: [
          no('Use a = 2, the second difference', 'Usa a = 2, la segunda diferencia', 'The second difference is 2a, so a = 2/2 = 1. With a = 2, x = 4 would give 38, not 26.', 'La segunda diferencia es 2a, así que a = 2/2 = 1. Con a = 2, x = 4 daría 38, no 26.'),
          no('Write y = x² + 2, dropping the bx term', 'Escribe y = x² + 2, omitiendo el término bx', 'At x = 1, x² + 2 gives 3, not 5; check x = 1 to find b = 2.', 'En x = 1, x² + 2 da 3, no 5; revisa x = 1 para hallar b = 2.'),
        ] },
    ],
    check: { math: '26 = 4² + 2(4) + 2', why: L('16 + 8 + 2 = 26: the last point fits, and so do the others.', '16 + 8 + 2 = 26: el último punto encaja, y los demás también.') },
    answer: L('Quadratic: y = x² + 2x + 2', 'Cuadrático: y = x² + 2x + 2'),
  },
  {
    title: L('$500 earns 4% interest a year. Which model fits?', '$500 ganan un 4% de interés al año. ¿Qué modelo encaja?'),
    start: 'y = 500, 520, 540.8',
    scene: T125b(),
    steps: [
      { op: 'evaluate', do: FIRST_STEP, math: 'Δy = 20, 20.8',
        why: L('520 − 500 = 20 but 540.8 − 520 = 20.8: not constant, so not linear.', '520 − 500 = 20 pero 540.8 − 520 = 20.8: no es constante, así que no es lineal.'),
        scene: T125b([FIRST(['+20', '+20.8'])]),
        alts: [
          no('Call it linear: + 20 a year', 'Di que es lineal: + 20 al año', 'Only the first year adds 20; the second adds 20.80, because interest earns interest.', 'Solo el primer año suma 20; el segundo suma 20.80, porque los intereses generan intereses.'),
          no('Call it quadratic from only 2 differences', 'Di que es cuadrática con solo 2 diferencias', 'Two differences give only one second difference (0.8), which cannot prove it stays constant; test the ratios instead.', 'Dos diferencias dan solo una segunda diferencia (0.8), insuficiente para probar constancia; prueba las razones.'),
        ] },
      { op: 'evaluate', do: L('Take the ratios', 'Calcula las razones'), math: '520 ÷ 500 = 1.04',
        why: L('540.8 ÷ 520 is 1.04 too: a constant ratio means exponential.', '540.8 ÷ 520 también da 1.04: una razón constante indica un modelo exponencial.'),
        scene: T125b([FIRST(['+20', '+20.8']), diffRow('ratios', 'razones', ['×1.04', '×1.04'])]),
        alts: [
          no('Use 1.4 as the factor', 'Usa 1.4 como factor', '4% is 0.04, so growing by 4% multiplies by 1 + 0.04 = 1.04.', '4% es 0.04, así que crecer un 4% multiplica por 1 + 0.04 = 1.04.'),
          no('Use 0.04 as the growth factor', 'Usa 0.04 como factor de crecimiento', 'Multiplying by 0.04 would shrink $500 to $20; add 1 to keep the original 100%, giving 1.04.', 'Multiplicar por 0.04 reduciría $500 a $20; suma 1 para conservar el 100% original, dando 1.04.'),
        ] },
      { op: 'substitute', do: MODEL, math: 'y = 500(1.04)ˣ',
        why: L('Start at 500 and multiply by 1.04 for each year x.', 'Empieza en 500 y multiplica por 1.04 cada año x.'),
        alts: [
          no('Write y = 500 + 4x', 'Escribe y = 500 + 4x', 'Adding the same amount is linear; a percentage rate multiplies.', 'Sumar siempre lo mismo es lineal; un porcentaje multiplica.'),
          no('Write y = 1.04(500)ˣ', 'Escribe y = 1.04(500)ˣ', 'The starting value 500 goes in front, and the growth factor 1.04 is the base raised to x.', 'El valor inicial 500 va delante, y el factor de crecimiento 1.04 es la base elevada a x.'),
        ] },
    ],
    check: { math: '540.8 = 500(1.04)²', why: L('500 · 1.0816 = 540.8: year 2 fits.', '500 · 1.0816 = 540.8: el año 2 encaja.') },
    answer: L('Exponential: y = 500(1.04)ˣ', 'Exponencial: y = 500(1.04)ˣ'),
  },
  {
    title: L('A taxi costs $3 plus $2 per km. Which model fits?', 'Un taxi cuesta $3 más $2 por km. ¿Qué modelo encaja?'),
    start: 'y = 3, 5, 7, 9',
    scene: T125c(),
    steps: [
      { op: 'evaluate', do: FIRST_STEP, math: 'Δy = 2, 2, 2',
        why: L('Each km adds the same $2: constant differences mean linear.', 'Cada km suma los mismos $2: diferencias constantes indican un modelo lineal.'),
        scene: T125c([FIRST(['+2', '+2', '+2'])]),
        alts: [
          no('Call it exponential: it keeps growing', 'Di que es exponencial: no deja de crecer', 'Exponential grows by the same factor; this grows by the same amount, + 2.', 'Lo exponencial crece por el mismo factor; esto crece en la misma cantidad, + 2.'),
          no('Call it quadratic because there is a starting fee', 'Di que es cuadrática porque hay una tarifa inicial', 'A starting fee just sets the y-intercept b = 3; constant first differences (+2) always mean linear.', 'Una tarifa inicial solo fija el corte con y en b = 3; primeras diferencias constantes (+2) siempre indican lineal.'),
        ] },
      { op: 'substitute', do: MODEL, math: 'y = 2x + 3',
        why: L('The slope is the $2 per km and the intercept is the $3 start.', 'La pendiente son los $2 por km y la ordenada al origen es el inicio de $3.'),
        scene: plane([-1, 5], [0, 14], { fns: [{ f: line(2, 3), label: 'y = 2x + 3' }], points: [0, 1, 2, 3].map(x => ({ x, y: 2 * x + 3 })) }),
        alts: [
          no('Write y = 3x + 2', 'Escribe y = 3x + 2', 'The 3 is paid once; the 2 is paid per km, so 2 multiplies x.', 'El 3 se paga una vez; el 2 se paga por km, así que 2 multiplica a x.'),
          no('Drop the starting fee: y = 2x', 'Omite la tarifa inicial: y = 2x', 'At x = 0 km the table shows $3, not $0, so include + 3 as the y-intercept.', 'En x = 0 km la tabla muestra $3, no $0, así que incluye + 3 como intersección con el eje y.'),
        ] },
    ],
    check: { math: '9 = 2(3) + 3', why: L('3 km costs 3 + 6 = $9.', '3 km cuestan 3 + 6 = $9.') },
    answer: L('Linear: y = 2x + 3', 'Lineal: y = 2x + 3'),
  },
]
const FIG125: Lesson['figure'] = {
  scene: { kind: 'table', head: ['x', '0', '1', '2', '3', L('each step', 'cada paso')],
    rows: [[L('linear', 'lineal'), '3', '5', '7', '9', '+2'], [L('quadratic', 'cuadrática'), '2', '5', '10', '17', '+3, +5, +7'], [L('exponential', 'exponencial'), '1', '2', '4', '8', '×2']] },
  caption: L('Read the steps from one value to the next: linear adds the same amount, quadratic’s steps grow by the same amount (+3, +5, +7), and exponential multiplies by the same factor.', 'Lee los pasos de un valor al siguiente: lo lineal suma la misma cantidad, en lo cuadrático los pasos crecen lo mismo (+3, +5, +7) y lo exponencial multiplica por el mismo factor.'),
}

export const U12: Unit = {
  id: 'u12',
  title: L('Solving Quadratic Equations', 'Ecuaciones cuadráticas'),
  summary: L('Square roots, completing the square, the quadratic formula, choosing a method, and choosing a model.', 'Raíces cuadradas, completar el cuadrado, la fórmula cuadrática, elegir un método y elegir un modelo.'),
  lessons: [
    {
      id: '12.1', unitId: 'u12', skill: 'solve-square-roots', minutes: 12,
      examples: EX121, figure: FIG121,
      title: L('Solving with Square Roots', 'Resolver con raíces cuadradas'),
      objective: L('Solve ax² + c = d and a(x − h)² = k by taking square roots.', 'Resolver ax² + c = d y a(x − h)² = k sacando raíces cuadradas.'),
      teach: [
        L('When a quadratic equation has no x term — only x² or a squared bracket like (x − 4)² — you can solve it directly with square roots. Every positive number has TWO square roots: x² = 25 is satisfied by both 5 (5² = 25) and −5 ((−5)² = 25), written together as x = ±5.',
          'Cuando una ecuación cuadrática no tiene término en x — solo x² o un paréntesis al cuadrado como (x − 4)² — puedes resolverla directamente con raíces cuadradas. Todo número positivo tiene DOS raíces cuadradas: x² = 25 se cumple con 5 (5² = 25) y con −5 ((−5)² = 25), escritos juntos como x = ±5.'),
        L('Always isolate the squared piece FIRST before taking ± the square root. In 3x² − 12 = 0, add 12 to both sides (3x² = 12) and divide by 3 (x² = 4) before taking roots to get x = ±2. When a bracket is squared, like (x − 4)² = 9, keep the bracket intact and split into x − 4 = 3 or x − 4 = −3, giving x = 7 or x = 1.',
          'Aísla siempre la parte al cuadrado PRIMERO antes de sacar ± la raíz cuadrada. En 3x² − 12 = 0, suma 12 a ambos lados (3x² = 12) y divide entre 3 (x² = 4) antes de sacar raíces para obtener x = ±2. Con un paréntesis al cuadrado, como (x − 4)² = 9, mantenlo entero y sepáralo en x − 4 = 3 o x − 4 = −3, dando x = 7 o x = 1.'),
        L('Not every root is a whole number, and some equations have no real root at all. For x² = 10, the exact solutions are x = ±√10 (about ±3.16). For x² + 9 = 0, subtracting 9 gives x² = −9, which has no real solution because squaring any real number never produces a negative. In real contexts like a 50 m² square garden, keep only the positive side length √50 = 5√2 ≈ 7.07 m.',
          'No toda raíz es entera, y algunas ecuaciones no tienen ninguna raíz real. En x² = 10, las soluciones exactas son x = ±√10 (cerca de ±3.16). En x² + 9 = 0, restar 9 da x² = −9, sin solución real porque elevar al cuadrado ningún número real da negativo. En contextos reales como un jardín cuadrado de 50 m², conserva solo el lado positivo √50 = 5√2 ≈ 7.07 m.'),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'ladder',
            title: L('Isolate x² first, then take ±√: 3x² − 12 = 0', 'Aísla x² primero y luego saca ±√: 3x² − 12 = 0'),
            steps: [
              { parts: ['3x² − 12', '0'], op: '+12', note: L('Add 12 to both sides', 'Suma 12 a ambos lados') },
              { parts: ['3x²', '12'], op: '÷3', note: L('Divide by 3 so x² is alone', 'Divide entre 3 para dejar x² sola') },
              { parts: ['x²', '4'], op: '±√', note: L('Take both positive and negative roots', 'Saca la raíz positiva y la negativa') },
              { parts: ['x', '±2'], badge: { tone: 'good', text: L('x = 2 or x = −2', 'x = 2 o x = −2') } },
            ],
            check: L('Check: 3(2)² − 12 = 0 and 3(−2)² − 12 = 0 ✓', 'Comprueba: 3(2)² − 12 = 0 y 3(−2)² − 12 = 0 ✓'),
          },
        },
        {
          after: 2,
          graphic: {
            kind: 'compare',
            title: L('Squared bracket vs. Negative right side', 'Paréntesis al cuadrado frente a lado derecho negativo'),
            cols: [
              {
                heading: L('Keep bracket whole: (x − 4)² = 9', 'Mantén el paréntesis: (x − 4)² = 9'),
                tone: 'accent',
                steps: [
                  { parts: ['(x − 4)²', '9'], op: '±√' },
                  { parts: ['x − 4 = 3  |  x − 4 = −3'], op: '+4' },
                  { parts: ['x = 7  |  x = 1'], badge: { tone: 'good', text: L('2 roots', '2 raíces') } },
                ],
                footer: L('Add 4 to both +3 and −3.', 'Suma 4 tanto a +3 como a −3.'),
              },
              {
                heading: L('Negative square: x² + 9 = 0', 'Cuadrado negativo: x² + 9 = 0'),
                tone: 'bad',
                steps: [
                  { parts: ['x² + 9', '0'], op: '−9' },
                  { parts: ['x²', '−9'], badge: { tone: 'bad', text: L('No real solution', 'Sin solución real') } },
                ],
                footer: L('No real number squares to −9.', 'Ningún real al cuadrado da −9.'),
              },
            ],
          },
        },
      ],
      keyPoints: [
        { label: L('Isolate the square first', 'Aísla primero el cuadrado'), text: L('In 4x² = 100, divide by 4 first (x² = 25) before taking the root (x = ±5).', 'En 4x² = 100, divide primero entre 4 (x² = 25) antes de sacar la raíz (x = ±5).') },
        { label: L('Always include ±', 'Incluye siempre ±'), text: L('Taking the square root of both sides yields 2 branches: positive and negative.', 'Sacar la raíz cuadrada a ambos lados da 2 ramas: positiva y negativa.') },
        { label: L('Keep brackets intact', 'Conserva los paréntesis'), text: L('For (x − 3)² = 25, split x − 3 = ±5 first, then add 3 to get x = 8 or x = −2.', 'En (x − 3)² = 25, separa x − 3 = ±5 primero y luego suma 3 para hallar x = 8 o x = −2.') },
        { label: L('Negative right side → no real root', 'Lado negativo → sin raíz real'), text: L('If isolating leaves x² = negative, stop — there is no real solution.', 'Si al aislar queda x² = negativo, detente: no hay solución real.') },
      ],
      watchOut: L('Do not take the square root before dividing away the leading coefficient, and do not forget the negative branch. In 4x² = 100, dividing by 4 gives x² = 25 and x = ±5 — whereas taking √100 = 10 without dividing by 4 gives the wrong answer ±10.',
        'No saques la raíz cuadrada antes de dividir entre el coeficiente principal, ni olvides la rama negativa. En 4x² = 100, dividir entre 4 da x² = 25 y x = ±5, mientras que sacar √100 = 10 sin dividir entre 4 da la respuesta errónea ±10.'),
      callout: L('Don’t forget the negative root, unless the situation rules it out.', 'No olvides la raíz negativa, salvo que la situación la descarte.'),
      interactive: {
        kind: 'steps',
        goal: L('Solve 2(x + 1)² = 18 one move at a time: pick each next step.', 'Resuelve 2(x + 1)² = 18 paso a paso: elige cada movimiento.'),
        hint: L('Peel from the outside in: divide by 2, take ± the square root, then subtract 1.', 'Quita capas de fuera hacia dentro: divide entre 2, saca la raíz con ± y luego resta 1.'),
        params: { example: squareRootGame },
      },
      quiz: quiz('12.1', 'solve-square-roots', [
        { q: ['Solve x² = 49.', 'Resuelve x² = 49.'],
          choices: ['x = ±7', 'x = 7', 'x = 24.5', 'x = 2401'], answer: 0,
          why: ['7² = 49 and (−7)² = 49, so x = 7 or x = −7, written x = ±7.', '7² = 49 y (−7)² = 49, así que x = 7 o x = −7, que se escribe x = ±7.'] },
        { q: ['Solve x² − 16 = 0.', 'Resuelve x² − 16 = 0.'],
          choices: ['x = ±4', 'x = 4', 'x = ±8', 'x = ±16'], answer: 0,
          why: ['Add 16 to both sides: x² = 16. Then x = 4 or x = −4. Check: (−4)² − 16 = 0.', 'Suma 16 a ambos lados: x² = 16. Entonces x = 4 o x = −4. Comprobación: (−4)² − 16 = 0.'] },
        { q: ['Solve (x − 3)² = 25.', 'Resuelve (x − 3)² = 25.'],
          choices: [['x = 8 or x = −2', 'x = 8 o x = −2'], 'x = 8', ['x = 2 or x = −8', 'x = 2 o x = −8'], ['x = 28 or x = −22', 'x = 28 o x = −22']], answer: 0,
          why: ['Keep the bracket whole and take both roots: x − 3 = 5 or x − 3 = −5. Then add 3: x = 8 or x = −2.', 'Mantén el paréntesis entero y saca las dos raíces: x − 3 = 5 o x − 3 = −5. Luego suma 3: x = 8 o x = −2.'] },
        { q: ['Solve 4x² = 100.', 'Resuelve 4x² = 100.'],
          choices: ['x = ±5', 'x = ±10', 'x = ±25', 'x = 5'], answer: 0,
          why: ['Divide by 4 first so the square is alone: x² = 25. Then x = 5 or x = −5. Check: 4 · 5² = 100.', 'Divide primero entre 4 para dejar solo el cuadrado: x² = 25. Entonces x = 5 o x = −5. Comprobación: 4 · 5² = 100.'] },
        { q: ['Solve x² + 9 = 0.', 'Resuelve x² + 9 = 0.'],
          choices: [['No real solution', 'No tiene solución real'], 'x = ±3', 'x = −3', 'x = −9'], answer: 0,
          why: ['Subtract 9: x² = −9. A real number squared is never negative (3² = 9 and (−3)² = 9 too), so no real x works. The graph of y = x² + 9 never reaches the x-axis.',
            'Resta 9: x² = −9. Un número real al cuadrado nunca es negativo (3² = 9 y también (−3)² = 9), así que ninguna x real sirve. La gráfica de y = x² + 9 nunca llega al eje x.'] },
      ]),
    },
    {
      id: '12.2', unitId: 'u12', skill: 'completing-square', minutes: 16,
      examples: EX122, figure: FIG122,
      title: L('Completing the Square', 'Completar el cuadrado'),
      objective: L('Rewrite x² + bx + c in vertex form, and solve equations by completing the square.', 'Reescribir x² + bx + c en forma de vértice y resolver ecuaciones completando el cuadrado.'),
      teach: [
        L('Picture x² + 6x as algebra tiles: 1 x-by-x square and 6 x-strips. Split the 6 strips evenly — 3 along the right edge and 3 along the bottom — and you form an almost-complete square with a 3-by-3 corner missing. Adding (6/2)² = 9 unit tiles fills that corner to make a perfect square: x² + 6x + 9 = (x + 3)².',
          'Imagina x² + 6x con fichas algebraicas: 1 cuadrado de x por x y 6 tiras x. Reparte las 6 tiras por igual — 3 en el borde derecho y 3 en el borde inferior — y formas un cuadrado casi completo al que le falta una esquina de 3 por 3. Sumar (6/2)² = 9 fichas unidad llena esa esquina y forma un cuadrado perfecto: x² + 6x + 9 = (x + 3)².'),
        L('That single recipe — take half of b and square it, (b/2)² — solves equations that do not factor neatly. For x² + 6x − 7 = 0, add 7 to both sides (x² + 6x = 7), add (6/2)² = 9 to BOTH sides to keep the balance ((x + 3)² = 16), then take ±√ to get x + 3 = ±4, giving x = 1 or x = −7.',
          'Esa misma receta — tomar la mitad de b y elevarla al cuadrado, (b/2)² — resuelve ecuaciones que no se factorizan con facilidad. En x² + 6x − 7 = 0, suma 7 a ambos lados (x² + 6x = 7), suma (6/2)² = 9 a AMBOS lados para mantener el equilibrio ((x + 3)² = 16), y saca ±√ para obtener x + 3 = ±4, dando x = 1 o x = −7.'),
        L('The exact same move converts standard form into vertex form on one side of an equation: add AND subtract (b/2)² so the expression’s value stays unchanged. Thus y = x² + 6x + 5 becomes (x² + 6x + 9) − 9 + 5 = (x + 3)² − 4, revealing the vertex (−3, −4). Completing the square is also how the quadratic formula is derived.',
          'Exactamente el mismo paso convierte la forma estándar en forma de vértice en un solo lado: suma Y resta (b/2)² para que el valor de la expresión no cambie. Así y = x² + 6x + 5 pasa a (x² + 6x + 9) − 9 + 5 = (x + 3)² − 4, mostrando el vértice (−3, −4). Completar el cuadrado es además de donde sale la fórmula cuadrática.'),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'scene',
            title: L('Geometric view: filling the missing corner of x² + 6x', 'Vista geométrica: llenar la esquina que falta en x² + 6x'),
            frames: [
              {
                scene: { kind: 'area', rows: ['x', '3'], cols: ['x', '3'], cells: [['x²', '3x'], ['3x', '9']], missing: [[1, 1]] },
                caption: L('Split 6x into 3x + 3x along 2 sides: a 3 × 3 corner is missing.', 'Reparte 6x en 3x + 3x por 2 lados: falta una esquina de 3 × 3.'),
              },
              {
                scene: { kind: 'area', rows: ['x', '3'], cols: ['x', '3'], cells: [['x²', '3x'], ['3x', '9']], focus: [[1, 1]] },
                caption: L('Drop (6/2)² = 3² = 9 unit tiles into the corner.', 'Coloca (6/2)² = 3² = 9 fichas unidad en la esquina.'),
              },
              {
                scene: { kind: 'area', rows: ['x', '3'], cols: ['x', '3'], cells: [['x²', '3x'], ['3x', '9']] },
                caption: L('Complete square: x² + 6x + 9 = (x + 3)².', 'Cuadrado completo: x² + 6x + 9 = (x + 3)².'),
              },
            ],
          },
        },
        {
          after: 1,
          graphic: {
            kind: 'ladder',
            title: L('Solving x² + 6x − 7 = 0 by completing the square', 'Resolver x² + 6x − 7 = 0 completando el cuadrado'),
            steps: [
              { parts: ['x² + 6x − 7', '0'], op: '+7', note: L('Move the constant term to the right', 'Pasa el término constante a la derecha') },
              { parts: ['x² + 6x', '7'], op: '+9', note: L('Add (6/2)² = 9 to BOTH sides', 'Suma (6/2)² = 9 a AMBOS lados') },
              { parts: ['x² + 6x + 9', '16'], note: L('Write left side as a squared binomial', 'Escribe el lado izquierdo como binomio al cuadrado') },
              { parts: ['(x + 3)²', '16'], op: '±√', note: L('Take ± the square root of both sides', 'Saca ± la raíz cuadrada de ambos lados') },
              { parts: ['x + 3 = 4  |  x + 3 = −4'], op: '−3' },
              { parts: ['x = 1  |  x = −7'], badge: { tone: 'good', text: L('2 roots', '2 raíces') } },
            ],
            check: L('Check: 1² + 6(1) − 7 = 0 and (−7)² + 6(−7) − 7 = 0 ✓', 'Comprueba: 1² + 6(1) − 7 = 0 y (−7)² + 6(−7) − 7 = 0 ✓'),
          },
        },
      ],
      keyPoints: [
        { label: L('Magic corner number', 'Número de la esquina'), text: L('To turn x² + bx into a square, add (b/2)²: for x² + 10x add (10/2)² = 25 to get (x + 5)².', 'Para hacer cuadrado x² + bx, suma (b/2)²: en x² + 10x suma (10/2)² = 25 para obtener (x + 5)².') },
        { label: L('Keep the sign of b/2', 'Conserva el signo de b/2'), text: L('In x² − 8x + 16, half of −8 is −4, so it writes as (x − 4)² (and (−4)² = +16 is always positive).', 'En x² − 8x + 16, la mitad de −8 es −4, así que queda (x − 4)² (y (−4)² = +16 es siempre positivo).') },
        { label: L('Equations: add to both sides', 'Ecuaciones: suma a ambos lados'), text: L('In x² − 6x = 2, adding 9 to both sides gives (x − 3)² = 11 and x = 3 ± √11.', 'En x² − 6x = 2, sumar 9 a ambos lados da (x − 3)² = 11 y x = 3 ± √11.') },
        { label: L('Vertex form: add and subtract', 'Forma de vértice: suma y resta'), text: L('On one side of y = x² + 2x − 3, add 1 and subtract 1: (x + 1)² − 1 − 3 = (x + 1)² − 4.', 'En un lado de y = x² + 2x − 3, suma 1 y resta 1: (x + 1)² − 1 − 3 = (x + 1)² − 4.') },
      ],
      watchOut: L('Do not forget to balance the equation when completing the square. In x² + 4x = 5, adding 4 ONLY to the left gives (x + 2)² = 5 (wrong!); adding 4 to BOTH sides gives (x + 2)² = 9, so x = 1 or x = −5.',
        'No olvides equilibrar la ecuación al completar el cuadrado. En x² + 4x = 5, sumar 4 SOLO a la izquierda da (x + 2)² = 5 (¡error!); sumar 4 a AMBOS lados da (x + 2)² = 9, así que x = 1 o x = −5.'),
      callout: L('Add (b/2)² to both sides, not just one: the balance rule still holds.', 'Suma (b/2)² a ambos lados, no solo a uno: la regla de la balanza sigue valiendo.'),
      interactive: {
        kind: 'tiles',
        goal: L('Complete the square for x² + 6x: split the x-tiles along two sides of the x² tile, then add the missing corner.', 'Completa el cuadrado de x² + 6x: reparte las fichas x a lo largo de dos lados de la ficha x² y añade la esquina que falta.'),
        hint: L('Put 3 x-tiles on each side. The corner is 3 by 3, so it needs 9 unit tiles: x² + 6x + 9 = (x + 3)².', 'Pon 3 fichas x en cada lado. La esquina es de 3 por 3, así que necesita 9 fichas unidad: x² + 6x + 9 = (x + 3)².'),
        params: { mode: 'complete', b: 6 },
      },
      quiz: quiz('12.2', 'completing-square', [
        { q: ['What number must you add to x² + 10x to make a perfect square?', '¿Qué número debes sumar a x² + 10x para obtener un cuadrado perfecto?'],
          choices: ['25', '5', '100', '20'], answer: 0,
          why: ['Half of 10 is 5, and 5² = 25: x² + 10x + 25 = (x + 5)².', 'La mitad de 10 es 5, y 5² = 25: x² + 10x + 25 = (x + 5)².'] },
        { q: ['Write x² − 8x + 16 as a square.', 'Escribe x² − 8x + 16 como un cuadrado.'],
          choices: ['(x − 4)²', '(x + 4)²', '(x − 8)²', '(x − 4)(x + 4)'], answer: 0,
          why: ['Half of −8 is −4, and (−4)² = 16, so x² − 8x + 16 = (x − 4)². Check: (x − 4)² = x² − 8x + 16.', 'La mitad de −8 es −4, y (−4)² = 16, así que x² − 8x + 16 = (x − 4)². Comprobación: (x − 4)² = x² − 8x + 16.'] },
        { q: ['Solve x² + 4x = 5 by completing the square.', 'Resuelve x² + 4x = 5 completando el cuadrado.'],
          choices: [['x = 1 or x = −5', 'x = 1 o x = −5'], ['x = −1 or x = 5', 'x = −1 o x = 5'], 'x = −2 ± √5', ['x = 3 or x = −3', 'x = 3 o x = −3']], answer: 0,
          why: ['Half of 4 is 2, so add 2² = 4 to both sides: x² + 4x + 4 = 9, that is (x + 2)² = 9. Then x + 2 = 3 or x + 2 = −3, so x = 1 or x = −5. Check: 1 + 4 = 5 and 25 − 20 = 5.',
            'La mitad de 4 es 2, así que suma 2² = 4 a ambos lados: x² + 4x + 4 = 9, es decir, (x + 2)² = 9. Entonces x + 2 = 3 o x + 2 = −3, así que x = 1 o x = −5. Comprobación: 1 + 4 = 5 y 25 − 20 = 5.'] },
        { q: ['Write y = x² + 2x − 3 in vertex form.', 'Escribe y = x² + 2x − 3 en forma de vértice.'],
          choices: ['y = (x + 1)² − 4', 'y = (x + 1)² − 3', 'y = (x − 1)² − 4', 'y = (x + 1)² − 2'], answer: 0,
          why: ['Add and take away (2/2)² = 1: y = (x² + 2x + 1) − 1 − 3 = (x + 1)² − 4. The vertex is (−1, −4). Check: (x + 1)² − 4 is x² + 2x + 1 − 4, which is x² + 2x − 3.',
            'Suma y resta (2/2)² = 1: y = (x² + 2x + 1) − 1 − 3 = (x + 1)² − 4. El vértice es (−1, −4). Comprobación: (x + 1)² − 4 es x² + 2x + 1 − 4, es decir, x² + 2x − 3.'] },
        { q: ['Solve x² − 6x = 2.', 'Resuelve x² − 6x = 2.'],
          choices: ['x = 3 ± √11', 'x = −3 ± √11', 'x = 3 ± √2', 'x = 3 ± √7'], answer: 0,
          why: ['Half of −6 is −3, so add (−3)² = 9 to both sides: x² − 6x + 9 = 11, that is (x − 3)² = 11. Then x − 3 = √11 or x − 3 = −√11, so x = 3 ± √11, about 6.32 and −0.32.',
            'La mitad de −6 es −3, así que suma (−3)² = 9 a ambos lados: x² − 6x + 9 = 11, es decir, (x − 3)² = 11. Entonces x − 3 = √11 o x − 3 = −√11, así que x = 3 ± √11, unos 6.32 y −0.32.'] },
      ]),
    },
    {
      id: '12.3', unitId: 'u12', skill: 'quadratic-formula', minutes: 16,
      examples: EX123, figure: FIG123,
      title: L('The Quadratic Formula & the Discriminant', 'La fórmula cuadrática y el discriminante'),
      objective: L('Solve any quadratic with the quadratic formula, and use the discriminant to count the solutions.', 'Resolver cualquier cuadrática con la fórmula cuadrática y usar el discriminante para contar las soluciones.'),
      teach: [
        L('Completing the square works on any quadratic, and applying it once to the general equation ax² + bx + c = 0 produces the quadratic formula: x = (−b ± √D)/(2a), where D = b² − 4ac. It solves EVERY quadratic — even ones with messy irrational roots that never factor cleanly.',
          'Completar el cuadrado funciona con cualquier cuadrática, y aplicarlo una vez a la ecuación general ax² + bx + c = 0 produce la fórmula cuadrática: x = (−b ± √D)/(2a), donde D = b² − 4ac. Resuelve TODA cuadrática, incluso las de raíces irracionales que no se factorizan.'),
        L('Before substituting, set the equation equal to 0 and list a, b, and c with their signs — in 3x² − 5x + 2 = 0, a = 3, b = −5, and c = 2. Next compute the discriminant D = b² − 4ac: D > 0 gives 2 real solutions, D = 0 gives exactly 1, and D < 0 gives 0. This also solves unknown-coefficient problems fast: for x² + kx + 9 = 0, D = k² − 36, so exactly 1 real solution requires k² − 36 = 0 (k = ±6), no real solutions requires k² < 36 (−6 < k < 6), and 2 real solutions requires |k| > 6.',
          'Antes de sustituir, iguala la ecuación a 0 y apunta a, b y c con sus signos: en 3x² − 5x + 2 = 0, a = 3, b = −5 y c = 2. Luego calcula el discriminante D = b² − 4ac: D > 0 da 2 soluciones reales, D = 0 da exactamente 1 y D < 0 da 0. Esto también resuelve rápido problemas con parámetro: en x² + kx + 9 = 0, D = k² − 36, así que exactamente 1 solución real exige k² − 36 = 0 (k = ±6), ninguna solución real exige k² < 36 (−6 < k < 6) y 2 soluciones reales exige |k| > 6.'),
        L('Finally, substitute D into x = (−b ± √D)/(2a) and split the ± into both roots, dividing the ENTIRE numerator by 2a. For 2x² + 3x − 2 = 0, D = 3² − 4(2)(−2) = 9 + 16 = 25, so x = (−3 ± 5)/4 gives x = 1/2 or x = −2.',
          'Por último, sustituye D en x = (−b ± √D)/(2a) y separa el ± en ambas raíces, dividiendo TODO el numerador entre 2a. Para 2x² + 3x − 2 = 0, D = 3² − 4(2)(−2) = 9 + 16 = 25, así que x = (−3 ± 5)/4 da x = 1/2 o x = −2.'),
      ],
      visuals: [
        {
          after: 1,
          graphic: {
            kind: 'diagram',
            title: L('Quadratic formula & the 3 discriminant cases', 'Fórmula cuadrática y los 3 casos del discriminante'),
            variant: 'discriminant',
          },
        },
        {
          after: 2,
          graphic: {
            kind: 'ladder',
            title: L('Solving 2x² + 3x − 2 = 0 with the quadratic formula', 'Resolver 2x² + 3x − 2 = 0 con la fórmula cuadrática'),
            steps: [
              { parts: ['a = 2, b = 3, c = −2'], note: L('Read a, b, and c from ax² + bx + c = 0', 'Lee a, b y c de ax² + bx + c = 0') },
              { parts: ['D', '3² − 4(2)(−2)'], note: L('Watch signs: −4(2)(−2) = +16', 'Vigila signos: −4(2)(−2) = +16') },
              { parts: ['D', '9 + 16 = 25'], note: L('D > 0 → 2 real solutions (√25 = 5)', 'D > 0 → 2 soluciones reales (√25 = 5)') },
              { parts: ['x', '(−3 ± 5) / 4'], op: '+ / −', note: L('Split the ± and divide both by 4', 'Separa el ± y divide ambos entre 4') },
              { parts: ['x = 1/2  |  x = −2'], badge: { tone: 'good', text: L('2 real roots', '2 raíces reales') } },
            ],
          },
        },
      ],
      keyPoints: [
        { label: L('Standard form first', 'Forma estándar primero'), text: L('Always rearrange to ax² + bx + c = 0 before reading a, b, and c with their signs.', 'Reordena siempre a ax² + bx + c = 0 antes de leer a, b y c con sus signos.') },
        { label: L('Discriminant D = b² − 4ac', 'Discriminante D = b² − 4ac'), text: L('D > 0 → 2 real solutions; D = 0 → 1 real solution; D < 0 → 0 real solutions. For an unknown coefficient k, solve the matching condition on b² − 4ac (such as k² − 36 = 0 for 1 root).', 'D > 0 → 2 soluciones reales; D = 0 → 1 solución real; D < 0 → 0 soluciones reales. Con un coeficiente desconocido k, resuelve la condición en b² − 4ac (como k² − 36 = 0 para 1 raíz).') },
        { label: L('Signs in −b and b²', 'Signos en −b y b²'), text: L('If b is negative, −b is positive, and b² is ALWAYS positive (for instance, (−5)² = 25).', 'Si b es negativo, −b es positivo, y b² es SIEMPRE positivo (por ejemplo, (−5)² = 25).') },
        { label: L('Divide the whole top by 2a', 'Divide todo el numerador entre 2a'), text: L('In x = (2 ± 2√2)/2, divide BOTH terms by 2 to simplify to x = 1 ± √2.', 'En x = (2 ± 2√2)/2, divide AMBOS términos entre 2 para simplificar a x = 1 ± √2.') },
      ],
      watchOut: L('Do not forget to simplify the sign of −4ac when c is negative, and do not divide only the first term by 2a. In x² − 2x − 1 = 0, D = (−2)² − 4(1)(−1) = 4 + 4 = 8 (not 0), and (2 ± 2√2)/2 simplifies to 1 ± √2, not 1 ± 2√2.',
        'No olvides el signo de −4ac cuando c es negativo, ni dividas solo el primer término entre 2a. En x² − 2x − 1 = 0, D = (−2)² − 4(1)(−1) = 4 + 4 = 8 (no 0), y (2 ± 2√2)/2 se simplifica a 1 ± √2, no a 1 ± 2√2.'),
      callout: L('When b is negative, −b is positive, and b² is never negative: (−4)² = 16.', 'Si b es negativo, −b es positivo, y b² nunca es negativo: (−4)² = 16.'),
      interactive: {
        kind: 'graph',
        goal: L('Use the a, b and c sliders and the D meter: make the parabola cross the x-axis twice, then touch it once, then miss it.', 'Usa los controles a, b y c y el medidor de D: haz que la parábola corte el eje x dos veces, luego que lo toque una vez y luego que no llegue a tocarlo.'),
        hint: L('c lifts or lowers the parabola. From y = x² − 4x + 1 (D = 12), c = 4 makes D = 16 − 16 = 0, and any bigger c makes D negative.', 'c sube o baja la parábola. Desde y = x² − 4x + 1 (D = 12), c = 4 hace D = 16 − 16 = 0, y cualquier c mayor hace D negativo.'),
        params: { mode: 'discriminant', start: { type: 'quad', a: 1, b: -4, c: 1 } },
      },
      quiz: quiz('12.3', 'quadratic-formula', [
        { q: ['In 3x² − 5x + 2 = 0, what is b?', 'En 3x² − 5x + 2 = 0, ¿cuánto vale b?'],
          choices: ['−5', '5', '3', '2'], answer: 0,
          why: ['b is the number in front of x, sign included: the term is −5x, so b = −5. a = 3 and c = 2.', 'b es el número que acompaña a x, con su signo: el término es −5x, así que b = −5. a = 3 y c = 2.'] },
        { q: ['What is the discriminant of x² + 6x + 9 = 0?', '¿Cuál es el discriminante de x² + 6x + 9 = 0?'],
          choices: ['0', '72', '36', '1'], answer: 0,
          why: ['D = b² − 4ac, which here is 6² − 4 · 1 · 9 = 36 − 36 = 0. D = 0 means one solution: x² + 6x + 9 = (x + 3)², which only touches the axis at x = −3. 1 is the number of solutions, not D.',
            'D = b² − 4ac, que aquí vale 6² − 4 · 1 · 9 = 36 − 36 = 0. D = 0 significa una solución: x² + 6x + 9 = (x + 3)², que solo toca el eje en x = −3. 1 es el número de soluciones, no D.'] },
        { q: ['How many real solutions does 2x² + x + 3 = 0 have?', '¿Cuántas soluciones reales tiene 2x² + x + 3 = 0?'],
          choices: ['0', '2', '1'], answer: 0,
          why: ['D = b² − 4ac, which here is 1² − 4 · 2 · 3 = 1 − 24 = −23. A negative D has no real square root, so there are no real solutions: the parabola stays above the x-axis.',
            'D = b² − 4ac, que aquí vale 1² − 4 · 2 · 3 = 1 − 24 = −23. Un D negativo no tiene raíz cuadrada real, así que no hay soluciones reales: la parábola queda por encima del eje x.'] },
        { q: ['Solve x² + 2x − 8 = 0 with the formula.', 'Resuelve x² + 2x − 8 = 0 con la fórmula.'],
          choices: [['x = 2 or x = −4', 'x = 2 o x = −4'], ['x = −2 or x = 4', 'x = −2 o x = 4'], ['x = 4 or x = −8', 'x = 4 o x = −8'], ['No real solution', 'No tiene solución real']], answer: 0,
          why: ['a = 1, b = 2 and c = −8, so D = 4 + 32 = 36 and √D = 6. x = (−2 ± 6)/2 gives x = 4/2 = 2 or x = −8/2 = −4. Check: 4 + 4 − 8 = 0.',
            'a = 1, b = 2 y c = −8, así que D = 4 + 32 = 36 y √D = 6. x = (−2 ± 6)/2 da x = 4/2 = 2 o x = −8/2 = −4. Comprobación: 4 + 4 − 8 = 0.'] },
        { q: ['Solve x² − 2x − 1 = 0.', 'Resuelve x² − 2x − 1 = 0.'],
          choices: ['x = 1 ± √2', 'x = −1 ± √2', 'x = 1 ± √8', 'x = 1'], answer: 0,
          why: ['a = 1, b = −2 and c = −1, so D = (−2)² − 4 · 1 · (−1) = 4 + 4 = 8 and √8 = 2√2. x = (2 ± 2√2)/2 = 1 ± √2, about 2.41 and −0.41: divide both parts of the top by 2.',
            'a = 1, b = −2 y c = −1, así que D = (−2)² − 4 · 1 · (−1) = 4 + 4 = 8 y √8 = 2√2. x = (2 ± 2√2)/2 = 1 ± √2, unos 2.41 y −0.41: divide entre 2 las dos partes del numerador.'] },
      ]),
    },
    {
      id: '12.4', unitId: 'u12', skill: 'quadratic-methods', minutes: 14,
      examples: EX124, figure: FIG124,
      title: L('Choosing a Method', 'Elegir un método'),
      objective: L('Pick the quickest way to solve a quadratic: square roots, factoring, completing the square or the formula.', 'Elegir el camino más rápido para resolver una cuadrática: raíces cuadradas, factorización, completar el cuadrado o la fórmula.'),
      teach: [
        L('You have 4 full solving tools — square roots, factoring, completing the square, and the quadratic formula — plus one huge shortcut when a question asks only for the sum or product of roots. Scanning the equation’s structure first saves time and keeps arithmetic clean.',
          'Tienes 4 herramientas completas — raíces cuadradas, factorización, completar el cuadrado y la fórmula cuadrática — más un gran atajo cuando solo piden la suma o el producto de las raíces. Observar primero la estructura de la ecuación ahorra tiempo y evita cuentas largas.'),
        L('Follow this rapid 5-step decision ladder: (1) No x term (b = 0), like 5x² = 80? Isolate the square and take ±√. (2) Asked ONLY for the sum or product of solutions? Skip solving and use −b/a or c/a directly! (3) Clean factor pair — or integer coefficients whose discriminant D = b² − 4ac is a perfect square like 49 or 81? Factor it, as in x² + x − 20 = 0. (4) a = 1 and even b, like x² + 10x + 7 = 0? Completing the square avoids fractions.',
          'Sigue esta escalera rápida de 5 pasos: (1) ¿Sin término en x (b = 0), como 5x² = 80? Aísla el cuadrado y saca ±√. (2) ¿Solo piden la suma o el producto de las soluciones? Salta la resolución y usa −b/a o c/a directo. (3) ¿Factores limpios, o coeficientes enteros con discriminante D = b² − 4ac cuadrado perfecto como 49 u 81? Factoriza, como en x² + x − 20 = 0. (4) ¿a = 1 y b par, como x² + 10x + 7 = 0? Completar el cuadrado evita fracciones.'),
        L('(5) Whenever none of those shortcuts fit — ugly leading coefficients, odd b, or exact irrational roots as in 3x² − 7x + 1 = 0, where a ≠ 1 and D = 37 is not a perfect square — go straight to the quadratic formula. It solves every quadratic without fail, and checking D first also warns you immediately if no real solution exists.',
          '(5) Cuando ningún atajo encaje — coeficientes principales incómodos, b impar o raíces irracionales exactas como en 3x² − 7x + 1 = 0, donde a ≠ 1 y D = 37 no es cuadrado perfecto — ve directo a la fórmula cuadrática. Resuelve toda cuadrática sin fallo, y revisar D primero te avisa al instante si no existe solución real.'),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'scene',
            title: L('4-step decision chart for choosing a method', 'Guía en 4 pasos para elegir método'),
            frames: [
              { scene: { kind: 'flow', focus: 0, nodes: [
                { label: L('1. No x term (b = 0)?', '1. ¿Sin término en x (b = 0)?'), value: L('Square roots', 'Raíces cuadradas') },
                { label: L('2. Factors cleanly (D is a square)?', '2. ¿Factoriza (D cuadrado perfecto)?'), value: L('Factoring', 'Factorización') },
                { label: L('3. a = 1 and b is even?', '3. ¿a = 1 y b es par?'), value: L('Complete the square', 'Completar cuadrado') },
                { label: L('4. Anything else', '4. Cualquier otro caso'), value: L('Quadratic formula', 'Fórmula cuadrática') },
              ] }, caption: L('Check first: missing x term → isolate x² and take ±√.', 'Mira primero: sin término en x → aísla x² y saca ±√.') },
              { scene: { kind: 'flow', focus: 1, nodes: [
                { label: L('1. No x term (b = 0)?', '1. ¿Sin término en x (b = 0)?'), value: L('Square roots', 'Raíces cuadradas') },
                { label: L('2. Factors cleanly (D is a square)?', '2. ¿Factoriza (D cuadrado perfecto)?'), value: L('Factoring', 'Factorización') },
                { label: L('3. a = 1 and b is even?', '3. ¿a = 1 y b es par?'), value: L('Complete the square', 'Completar cuadrado') },
                { label: L('4. Anything else', '4. Cualquier otro caso'), value: L('Quadratic formula', 'Fórmula cuadrática') },
              ] }, caption: L('Next: perfect-square D (0, 1, 4, 9, …, 49) guarantees it factors!', 'Luego: D cuadrado perfecto (0, 1, 4, 9, …, 49) garantiza que factoriza.') },
              { scene: { kind: 'flow', focus: 2, nodes: [
                { label: L('1. No x term (b = 0)?', '1. ¿Sin término en x (b = 0)?'), value: L('Square roots', 'Raíces cuadradas') },
                { label: L('2. Factors cleanly (D is a square)?', '2. ¿Factoriza (D cuadrado perfecto)?'), value: L('Factoring', 'Factorización') },
                { label: L('3. a = 1 and b is even?', '3. ¿a = 1 y b es par?'), value: L('Complete the square', 'Completar cuadrado') },
                { label: L('4. Anything else', '4. Cualquier otro caso'), value: L('Quadratic formula', 'Fórmula cuadrática') },
              ] }, caption: L('If a = 1 and b is even, half of b is a clean whole number.', 'Si a = 1 y b es par, la mitad de b es un entero limpio.') },
              { scene: { kind: 'flow', focus: 3, nodes: [
                { label: L('1. No x term (b = 0)?', '1. ¿Sin término en x (b = 0)?'), value: L('Square roots', 'Raíces cuadradas') },
                { label: L('2. Factors cleanly (D is a square)?', '2. ¿Factoriza (D cuadrado perfecto)?'), value: L('Factoring', 'Factorización') },
                { label: L('3. a = 1 and b is even?', '3. ¿a = 1 y b es par?'), value: L('Complete the square', 'Completar cuadrado') },
                { label: L('4. Anything else', '4. Cualquier otro caso'), value: L('Quadratic formula', 'Fórmula cuadrática') },
              ] }, caption: L('Otherwise, the quadratic formula handles every remaining case.', 'Si no, la fórmula cuadrática resuelve cualquier caso restante.') },
            ],
          },
        },
        {
          after: 2,
          graphic: {
            kind: 'compare',
            title: L('4 equations, 4 fastest methods side by side', '4 ecuaciones y sus 4 métodos más rápidos'),
            cols: [
              {
                heading: L('Square roots: 5x² = 80', 'Raíces: 5x² = 80'),
                tone: 'accent',
                steps: [
                  { parts: ['x²', '16'], op: '±√' },
                  { parts: ['x', '±4'], badge: { tone: 'good', text: L('No x term', 'Sin término x') } },
                ],
              },
              {
                heading: L('Factor: x² + x − 20 = 0', 'Factorizar: x² + x − 20 = 0'),
                tone: 'good',
                steps: [
                  { parts: ['(x + 5)(x − 4)', '0'] },
                  { parts: ['x = −5  |  x = 4'], badge: { tone: 'good', text: L('D = 81 = 9²', 'D = 81 = 9²') } },
                ],
              },
              {
                heading: L('Complete: x² + 10x + 7 = 0', 'Completar: x² + 10x + 7 = 0'),
                tone: 'accent2',
                steps: [
                  { parts: ['(x + 5)²', '18'], op: '±√' },
                  { parts: ['x', '−5 ± 3√2'], badge: { tone: 'info', text: L('a = 1, b even', 'a = 1, b par') } },
                ],
              },
              {
                heading: L('Formula: 3x² − 7x + 1 = 0', 'Fórmula: 3x² − 7x + 1 = 0'),
                tone: 'accent',
                steps: [
                  { parts: ['D', '49 − 12 = 37'] },
                  { parts: ['x', '(7 ± √37)/6'], badge: { tone: 'info', text: L('Always works', 'Siempre sirve') } },
                ],
              },
            ],
          },
        },
      ],
      keyPoints: [
        { label: L('No x term → square roots', 'Sin x → raíces cuadradas'), text: L('Equations like 3x² = 27 or (x − 3)² = 25 solve fastest by isolating the square.', 'Ecuaciones como 3x² = 27 o (x − 3)² = 25 salen más rápido aislando el cuadrado.') },
        { label: L('Perfect-square D → factors', 'D cuadrado perfecto → factoriza'), text: L('When coefficients are whole numbers and D = b² − 4ac is a perfect square (like 49), the quadratic factors cleanly.', 'Con coeficientes enteros y D = b² − 4ac cuadrado perfecto (como 49), la cuadrática factoriza limpio.') },
        { label: L('a = 1, even b → complete square', 'a = 1, b par → completar'), text: L('Halving an even b avoids fractions and quickly yields exact radical roots.', 'Sacar la mitad a un b par evita fracciones y da raíces exactas rápido.') },
        { label: L('Universal backup → formula', 'Respaldo universal → fórmula'), text: L('Use x = (−b ± √D)/(2a) whenever a ≠ 1 and the equation does not factor easily.', 'Usa x = (−b ± √D)/(2a) cuando a ≠ 1 y la ecuación no factoriza fácil.') },
      ],
      watchOut: L('Do not waste time trying to factor a quadratic when D is not a perfect square, and do not divide by 2 instead of 2a in the formula. For 3x² − 7x + 1 = 0, a = 3 gives denominator 2a = 6, so x = (7 ± √37)/6, not (7 ± √37)/2.',
        'No pierdas tiempo intentando factorizar cuando D no es cuadrado perfecto, ni dividas entre 2 en vez de 2a en la fórmula. En 3x² − 7x + 1 = 0, a = 3 da denominador 2a = 6, así que x = (7 ± √37)/6, no (7 ± √37)/2.'),
      callout: L('Check D first: a perfect-square D means the quadratic factors.', 'Mira D primero: si es un cuadrado perfecto, la cuadrática se factoriza.'),
      interactive: {
        kind: 'steps',
        goal: L('Solve four equations the quickest way: for each one, choose the method first, then each move.', 'Resuelve cuatro ecuaciones por el camino más rápido: en cada una, elige primero el método y luego cada paso.'),
        hint: L('Ask in order: no x term? Square roots. Is D a perfect square? Factor. a = 1 and b even? Complete the square. Otherwise, the formula.', 'Pregunta en orden: ¿sin término en x? Raíces cuadradas. ¿D es un cuadrado perfecto? Factoriza. ¿a = 1 y b par? Completa el cuadrado. Si no, la fórmula.'),
        params: { examples: methodGame },
      },
      quiz: quiz('12.4', 'quadratic-methods', [
        { q: ['What is the quickest method for 3x² = 27?', '¿Cuál es el método más rápido para 3x² = 27?'],
          choices: [['Square roots', 'Raíces cuadradas'], ['Factoring', 'Factorización'], ['Completing the square', 'Completar el cuadrado'], ['The quadratic formula', 'La fórmula cuadrática']], answer: 0,
          why: ['There is no x term, so get the square alone: x² = 9, and x = 3 or x = −3. Factoring and the formula also work, but take longer, and with b = 0 there is no square to complete.',
            'No hay término en x, así que deja solo el cuadrado: x² = 9, y x = 3 o x = −3. Factorizar y la fórmula también funcionan, pero tardan más, y con b = 0 no hay cuadrado que completar.'] },
        { q: ['What is the quickest method for x² + 7x + 12 = 0?', '¿Cuál es el método más rápido para x² + 7x + 12 = 0?'],
          choices: [['Factoring', 'Factorización'], ['Square roots', 'Raíces cuadradas'], ['Completing the square', 'Completar el cuadrado'], ['The quadratic formula', 'La fórmula cuadrática']], answer: 0,
          why: ['3 × 4 = 12 and 3 + 4 = 7, so (x + 3)(x + 4) = 0 and x = −3 or x = −4. Square roots do not work with an x term, completing the square brings halves because b is odd, and the formula is longer.',
            '3 × 4 = 12 y 3 + 4 = 7, así que (x + 3)(x + 4) = 0 y x = −3 o x = −4. Las raíces cuadradas no sirven con un término en x, completar el cuadrado trae mitades porque b es impar, y la fórmula es más larga.'] },
        { q: ['A quadratic with whole-number coefficients has b² − 4ac = 49. What does that tell you?', 'Una cuadrática con coeficientes enteros tiene b² − 4ac = 49. ¿Qué te dice eso?'],
          choices: [['It factors', 'Se puede factorizar'], ['It has no real solutions', 'No tiene soluciones reales'], ['It has exactly one solution', 'Tiene exactamente una solución'], ['Only the formula will solve it', 'Solo la fórmula la resuelve']], answer: 0,
          why: ['49 = 7² is a perfect square, so √D = 7 is whole and the formula gives fractions with no roots left: the quadratic factors. D is positive, so it also has two solutions.',
            '49 = 7² es un cuadrado perfecto, así que √D = 7 es entero y la fórmula da fracciones sin raíces: la cuadrática se factoriza. D es positivo, así que además tiene dos soluciones.'] },
        { q: ['Solve 5x² = 80.', 'Resuelve 5x² = 80.'],
          choices: ['x = ±4', 'x = 4', 'x = ±16', 'x = ±√75'], answer: 0,
          why: ['No x term, so use square roots: divide by 5 to get x² = 16, then x = 4 or x = −4. Check: 5 · 16 = 80.', 'Sin término en x, usa raíces cuadradas: divide entre 5 para obtener x² = 16, luego x = 4 o x = −4. Comprobación: 5 · 16 = 80.'] },
        { q: ['Solve 3x² − 7x + 1 = 0.', 'Resuelve 3x² − 7x + 1 = 0.'],
          choices: ['x = (7 ± √37)/6', 'x = (−7 ± √37)/6', 'x = (7 ± √61)/6', 'x = (7 ± √37)/2'], answer: 0,
          why: ['D = (−7)² − 4 · 3 · 1 = 49 − 12 = 37: not a perfect square, and a ≠ 1, so use the formula. −b = 7 and 2a = 6, so x = (7 ± √37)/6, about 2.18 and 0.15.',
            'D = (−7)² − 4 · 3 · 1 = 49 − 12 = 37: no es un cuadrado perfecto, y a ≠ 1, así que usa la fórmula. −b = 7 y 2a = 6, así que x = (7 ± √37)/6, unos 2.18 y 0.15.'] },
      ]),
    },
    {
      id: '12.5', unitId: 'u12', skill: 'choose-model', minutes: 15,
      examples: EX125, figure: FIG125,
      title: L('Linear, Exponential or Quadratic?', '¿Lineal, exponencial o cuadrática?'),
      objective: L('Decide which family fits a table, graph or situation, and use it to predict.', 'Decidir qué familia se ajusta a una tabla, una gráfica o una situación, y usarla para predecir.'),
      teach: [
        L('Every function in Algebra I belongs to one of three families — linear, quadratic, or exponential — and you can tell them apart from tables, graphs, or word clues. In a table with equal x steps, start with first differences (Δy): if the same amount is added each step, like 7, 10, 13, 16 (+3 every time), the model is linear and its graph is a straight line with constant slope.',
          'Toda función de Álgebra I pertenece a una de tres familias — lineal, cuadrática o exponencial — y puedes distinguirlas por tablas, gráficas o pistas verbales. En una tabla con pasos iguales en x, mira las primeras diferencias (Δy): si se suma lo mismo en cada paso, como 7, 10, 13, 16 (+3 siempre), el modelo es lineal y su gráfica es una recta de pendiente constante.'),
        L('When Δy changes, test two patterns. First, check second differences (Δ²y): for 1, 4, 9, 16, Δy = 3, 5, 7 and Δ²y = 2, 2 — constant Δ²y means quadratic, whose graph is a symmetric U-shaped curve that turns at a peak or valley. Second, check consecutive ratios yₙ₊₁ / yₙ: for 3, 6, 12, 24, every ratio is ×2 — a constant ratio means exponential, a J-shaped curve leveling toward a horizontal asymptote.',
          'Cuando Δy cambia, prueba dos patrones. Primero revisa las segundas diferencias (Δ²y): en 1, 4, 9, 16, Δy = 3, 5, 7 y Δ²y = 2, 2 — un Δ²y constante indica cuadrática, cuya gráfica es una U simétrica que gira en una cima o valle. Segundo revisa las razones seguidas yₙ₊₁ / yₙ: en 3, 6, 12, 24, cada razón es ×2 — razón constante indica exponencial, una curva en J que se aplana hacia una asíntota horizontal.'),
        L('Word problems carry equally sharp clues. Adding or subtracting a fixed amount per unit ($3 plus $2 per km) signals linear. Projectile height under gravity, area optimization, or a pattern that rises then falls signals quadratic. Growing or decaying by a fixed percent or factor each interval (4% annual interest, doubling, or a car losing 20% per year) signals exponential — and eventually outgrows every linear or quadratic trend.',
          'Los problemas verbales traen pistas igual de claras. Sumar o restar una cantidad fija por unidad ($3 más $2 por km) señala lineal. La altura de un proyectil por gravedad, maximizar un área o subir y luego bajar señala cuadrática. Crecer o caer un porcentaje o factor fijo en cada intervalo (4% de interés anual, duplicar o un coche que pierde 20% al año) señala exponencial, que acaba superando a toda recta o parábola.'),
      ],
      visuals: [
        {
          after: 1,
          graphic: {
            kind: 'scene',
            title: L('Testing tables with equal x steps: Δy, Δ²y, and ratios', 'Probar tablas con pasos iguales en x: Δy, Δ²y y razones'),
            frames: [
              {
                scene: { kind: 'table', head: ['x', 'y'], rows: [['0', '7'], ['1', '10'], ['2', '13'], ['3', '16']],
                  diffs: [{ label: 'Δy', values: ['+3', '+3', '+3'] }] },
                caption: L('Linear: first differences Δy are constant (+3, +3, +3).', 'Lineal: las primeras diferencias Δy son constantes (+3, +3, +3).'),
              },
              {
                scene: { kind: 'table', head: ['x', 'y'], rows: [['1', '1'], ['2', '4'], ['3', '9'], ['4', '16']],
                  diffs: [{ label: 'Δy', values: ['+3', '+5', '+7'] }, { label: 'Δ²y', values: ['+2', '+2'] }] },
                caption: L('Quadratic: first differences grow, while second differences Δ²y stay constant (+2, +2).', 'Cuadrática: las primeras crecen, pero las segundas diferencias Δ²y son constantes (+2, +2).'),
              },
              {
                scene: { kind: 'table', head: ['x', 'y'], rows: [['0', '3'], ['1', '6'], ['2', '12'], ['3', '24']],
                  diffs: [{ label: L('ratio', 'razón'), values: ['×2', '×2', '×2'] }] },
                caption: L('Exponential: every y multiplies by the same ratio (×2, ×2, ×2).', 'Exponencial: cada y se multiplica por la misma razón (×2, ×2, ×2).'),
              },
            ],
          },
        },
        {
          after: 2,
          graphic: {
            kind: 'compare',
            title: L('Three function families compared', 'Comparación de las tres familias de funciones'),
            cols: [
              {
                heading: L('Linear', 'Lineal'),
                tone: 'accent',
                steps: [
                  { parts: ['y = mx + b'] },
                  { parts: ['Δy = +d'], badge: { tone: 'info', text: L('Add same d', 'Suma mismo d') } },
                ],
                footer: L('Straight line · fixed rate per step.', 'Recta · tasa fija por paso.'),
              },
              {
                heading: L('Quadratic', 'Cuadrática'),
                tone: 'accent2',
                steps: [
                  { parts: ['y = ax² + bx + c'] },
                  { parts: ['Δ²y = 2a'], badge: { tone: 'info', text: L('2nd diff constant', '2ª dif. constante') } },
                ],
                footer: L('Parabola · rises & falls, peak/valley.', 'Parábola · sube y baja, cima/valle.'),
              },
              {
                heading: L('Exponential', 'Exponencial'),
                tone: 'good',
                steps: [
                  { parts: ['y = a·bˣ'] },
                  { parts: ['yₙ₊₁ / yₙ = b'], badge: { tone: 'good', text: L('Multiply by b', 'Multiplica por b') } },
                ],
                footer: L('J-curve · fixed % growth or decay.', 'Curva J · % fijo de crecimiento o caída.'),
              },
            ],
          },
        },
      ],
      keyPoints: [
        { label: L('Linear test', 'Prueba lineal'), text: L('Constant first differences (+d) when x increases in equal steps; graph is a straight line.', 'Primeras diferencias constantes (+d) con pasos iguales en x; la gráfica es una recta.') },
        { label: L('Quadratic test', 'Prueba cuadrática'), text: L('First differences grow evenly, making second differences constant (Δ²y = 2a); graph is a parabola.', 'Las primeras diferencias crecen igual, dejando segundas diferencias constantes (Δ²y = 2a); parábola.') },
        { label: L('Exponential test', 'Prueba exponencial'), text: L('Constant multiplicative ratio (×b) between consecutive outputs; % growth (b > 1) or % decay (0 < b < 1).', 'Razón multiplicativa constante (×b) entre salidas seguidas; % de crecimiento (b > 1) o caída (0 < b < 1).') },
        { label: L('Check equal x steps first', 'Revisa pasos iguales en x'), text: L('Difference and ratio tests require the x-values in your table to be evenly spaced.', 'Las pruebas de diferencias y razones exigen que los valores de x estén igualmente espaciados.') },
      ],
      watchOut: L('Do not assume any table that speeds up is exponential. In 3, 7, 13, 21, 31, the jumps grow (+4, +6, +8, +10), yet the ratios change (7/3 ≠ 13/7) while the second differences stay constant (+2, +2, +2) — so it is quadratic, not exponential.',
        'No supongas que toda tabla que se acelera es exponencial. En 3, 7, 13, 21, 31, los saltos crecen (+4, +6, +8, +10), pero las razones cambian (7/3 ≠ 13/7) mientras las segundas diferencias son constantes (+2, +2, +2): es cuadrática, no exponencial.'),
      callout: L('Check the differences, then the second differences, then the ratios.', 'Mira las diferencias, luego las diferencias segundas y después las razones.'),
      interactive: {
        kind: 'graph',
        goal: L('Choose the family that fits these points, then set its sliders until the curve passes through them.', 'Elige la familia que se ajusta a estos puntos y luego mueve sus controles hasta que la curva pase por ellos.'),
        hint: L('The differences are 3, 5, 7, 9 and the second differences are all 2: quadratic. Second differences of 2 mean a = 1, and the value at x = 0 gives c = 2.', 'Las diferencias son 3, 5, 7, 9 y las segundas son todas 2: cuadrática. Diferencias segundas de 2 significan a = 1, y el valor en x = 0 da c = 2.'),
        params: { mode: 'fit', points: [[0, 2], [1, 5], [2, 10], [3, 17], [4, 26]], families: ['line', 'exp', 'quad'], tolerance: 0.5, x: [-1, 5], y: [0, 30] },
      },
      quiz: quiz('12.5', 'choose-model', [
        { q: ['The values 7, 10, 13, 16 come from equal steps in x. What kind of model fits them?', 'Los valores 7, 10, 13, 16 vienen de pasos iguales en x. ¿Qué tipo de modelo se ajusta?'],
          choices: [['Linear', 'Lineal'], ['Quadratic', 'Cuadrático'], ['Exponential', 'Exponencial']], answer: 0,
          why: ['The first differences are 3, 3, 3: the same amount is added each step, so the model is linear.', 'Las diferencias primeras son 3, 3, 3: se suma lo mismo en cada paso, así que el modelo es lineal.'] },
        { q: ['The values 2, 6, 18, 54 come from equal steps in x. What kind of model fits them?', 'Los valores 2, 6, 18, 54 vienen de pasos iguales en x. ¿Qué tipo de modelo se ajusta?'],
          choices: [['Exponential', 'Exponencial'], ['Linear', 'Lineal'], ['Quadratic', 'Cuadrático']], answer: 0,
          why: ['Each value is the one before times 3 (6 ÷ 2 = 18 ÷ 6 = 54 ÷ 18 = 3). A constant ratio means exponential.', 'Cada valor es el anterior por 3 (6 ÷ 2 = 18 ÷ 6 = 54 ÷ 18 = 3). Una razón constante significa exponencial.'] },
        { q: ['The values 0, 1, 4, 9, 16 come from equal steps in x. What kind of model fits them?', 'Los valores 0, 1, 4, 9, 16 vienen de pasos iguales en x. ¿Qué tipo de modelo se ajusta?'],
          choices: [['Quadratic', 'Cuadrático'], ['Linear', 'Lineal'], ['Exponential', 'Exponencial']], answer: 0,
          why: ['The first differences 1, 3, 5, 7 are not constant, but the second differences are 2, 2, 2: quadratic. These are the squares, y = x².', 'Las diferencias primeras 1, 3, 5, 7 no son constantes, pero las segundas son 2, 2, 2: cuadrático. Son los cuadrados, y = x².'] },
        { q: ['A car loses 20% of its value every year. What describes its value over time?', 'Un coche pierde el 20% de su valor cada año. ¿Qué describe su valor con el tiempo?'],
          choices: [['Exponential decay', 'Decrecimiento exponencial'], ['Linear decay', 'Decrecimiento lineal'], ['Exponential growth', 'Crecimiento exponencial'], ['Quadratic', 'Cuadrático']], answer: 0,
          why: ['Losing 20% means multiplying by 0.8 every year: a constant ratio below 1, so exponential decay. The amount lost shrinks each year, so it is not linear.', 'Perder el 20% significa multiplicar por 0.8 cada año: una razón constante menor que 1, así que es decrecimiento exponencial. Lo que se pierde es menos cada año, así que no es lineal.'] },
        { q: ['The values 3, 7, 13, 21, 31 come from equal steps in x. What kind of model fits them?', 'Los valores 3, 7, 13, 21, 31 vienen de pasos iguales en x. ¿Qué tipo de modelo se ajusta?'],
          choices: [['Quadratic', 'Cuadrático'], ['Exponential', 'Exponencial'], ['Linear', 'Lineal']], answer: 0,
          why: ['The first differences 4, 6, 8, 10 grow, and the ratios (7/3, then 13/7) change, but the second differences are 2, 2, 2: quadratic. Growth that speeds up is not always exponential.',
            'Las diferencias primeras 4, 6, 8, 10 crecen, y las razones (7/3, luego 13/7) cambian, pero las segundas son 2, 2, 2: cuadrático. Que el crecimiento se acelere no siempre significa exponencial.'] },
      ]),
    },
  ],
}

/* ---------- Practice generators: typed answers only (a number, or x = number) ---------- */

const pickOf = <T>(rand: Rand, xs: T[]) => xs[int(rand, 0, xs.length - 1)]
/** num/den in lowest terms, sign on top: "3", "−3/2". */
const frac = (num: number, den: number) => {
  const g = gcd(num, den) * Math.sign(den)
  return den / g === 1 ? n(num / g) : `${n(num / g)}/${den / g}`
}
const larger = (big: boolean): [string, string] => (big ? ['larger', 'mayor'] : ['smaller', 'menor'])

function sqrtSolve(rand: Rand = Math.random): Question {
  const s = 'solve-square-roots'
  switch (int(rand, 0, 2)) {
    case 0: {
      const r = int(rand, 1, 12), a = int(rand, 1, 5), c = int(rand, 0, 2) ? int(rand, -30, 30) : 0, sq = a * r * r
      const [uEn, uEs] = undo(c)
      const [cEn, cEs] = c ? [`${uEn}: ${coef(a)}x² = ${sq}. `, `${uEs}: ${coef(a)}x² = ${sq}. `] : ['', '']
      const [dEn, dEs] = a > 1 ? [`Divide by ${a}: x² = ${r * r}. `, `Divide entre ${a}: x² = ${r * r}. `] : ['', '']
      return make(s, [`Solve ${coef(a)}x²${term(c)} = ${n(sq + c)}. Give the positive solution.`, `Resuelve ${coef(a)}x²${term(c)} = ${n(sq + c)}. Da la solución positiva.`], `x = ${r}`, [
        `${cEn}${dEn}So x = ${r} or x = −${r}, and the positive solution is ${r}.`,
        `${cEs}${dEs}Así que x = ${r} o x = −${r}, y la solución positiva es ${r}.`])
    }
    case 1: {
      const h = nonZero(rand, -6, 6), r = int(rand, 1, 8), a = pickOf(rand, [1, 1, 2, 3]), big = int(rand, 0, 1) === 1, [wEn, wEs] = larger(big)
      const inner = `x${term(-h)}`, ans = big ? h + r : h - r
      const [dEn, dEs] = a > 1 ? [`Divide by ${a}: (${inner})² = ${r * r}. `, `Divide entre ${a}: (${inner})² = ${r * r}. `] : ['', '']
      const roots = `x = ${n(h)} + ${r} = ${n(h + r)} or x = ${n(h)} − ${r} = ${n(h - r)}`
      return make(s, [`Solve ${coef(a)}(${inner})² = ${a * r * r}. Give the ${wEn} solution.`, `Resuelve ${coef(a)}(${inner})² = ${a * r * r}. Da la solución ${wEs}.`], `x = ${n(ans)}`, [
        `${dEn}Take both roots: ${inner} = ${r} or ${inner} = −${r}, so ${roots}. The ${wEn} is ${n(ans)}.`,
        `${dEs}Saca las dos raíces: ${inner} = ${r} o ${inner} = −${r}, así que ${roots.replace(' or ', ' o ')}. La ${wEs} es ${n(ans)}.`])
    }
    default: {
      const t = int(rand, 1, 8), d = 5 * t * t
      return make(s, [`A dropped object falls d = 5t² metres in t seconds. How many seconds does it take to fall ${d} m?`, `Un objeto que se deja caer recorre d = 5t² metros en t segundos. ¿Cuántos segundos tarda en caer ${d} m?`], n(t), [
        `5t² = ${d}, so t² = ${t * t} and t = ${t} or t = −${t}. A time cannot be negative, so t = ${t} s.`,
        `5t² = ${d}, así que t² = ${t * t} y t = ${t} o t = −${t}. Un tiempo no puede ser negativo, así que t = ${t} s.`])
    }
  }
}

function completeSquare(rand: Rand = Math.random): Question {
  const s = 'completing-square'
  switch (int(rand, 0, 2)) {
    case 0: {
      const h = nonZero(rand, -7, 7), sq = `${par(h)}² = ${h * h}`
      return make(s, [`What number must you add to ${poly(1, 2 * h, 0)} to make a perfect square?`, `¿Qué número debes sumar a ${poly(1, 2 * h, 0)} para obtener un cuadrado perfecto?`], n(h * h), [
        `Half of ${n(2 * h)} is ${n(h)}, and ${sq}: ${poly(1, 2 * h, h * h)} = (x${term(h)})².`,
        `La mitad de ${n(2 * h)} es ${n(h)}, y ${sq}: ${poly(1, 2 * h, h * h)} = (x${term(h)})².`])
    }
    case 1: {
      const h = nonZero(rand, -7, 7), c = int(rand, -12, 12), q = c - h * h, f = poly(1, 2 * h, c)
      const work = `(${poly(1, 2 * h, h * h)}) − ${h * h}${term(c)}`, done = `(x${term(h)})²${term(q)}`
      return make(s, [`Complete the square to write ${f} as (x + p)² + q. What is q?`, `Completa el cuadrado para escribir ${f} como (x + p)² + q. ¿Cuánto vale q?`], n(q), [
        `Add and take away ${par(h)}² = ${h * h}: ${f} is ${work}, which is ${done}. So q = ${n(q)}.`,
        `Suma y resta ${par(h)}² = ${h * h}: ${f} es ${work}, es decir, ${done}. Así que q = ${n(q)}.`])
    }
    default: {
      let r1 = 0, r2 = 0
      while (r1 + r2 === 0) { r1 = int(rand, -9, 9); r2 = r1 + 2 * nonZero(rand, -5, 5) } // same parity, so b is even and the roots are whole
      const h = -(r1 + r2) / 2, C = -r1 * r2, r = Math.abs(r1 - r2) / 2, big = int(rand, 0, 1) === 1, [wEn, wEs] = larger(big), ans = big ? Math.max(r1, r2) : Math.min(r1, r2)
      const work = `(x${term(h)})² = ${n(C)}${term(h * h)} = ${r * r}`, roots = `x = ${n(-h)} + ${r} = ${n(r - h)} or x = ${n(-h)} − ${r} = ${n(-h - r)}`
      return make(s, [`Solve ${poly(1, 2 * h, 0)} = ${n(C)} by completing the square. Give the ${wEn} solution.`, `Resuelve ${poly(1, 2 * h, 0)} = ${n(C)} completando el cuadrado. Da la solución ${wEs}.`], `x = ${n(ans)}`, [
        `Add ${par(h)}² = ${h * h} to both sides: ${work}. Then x${term(h)} = ${r} or x${term(h)} = −${r}, so ${roots}. The ${wEn} is ${n(ans)}.`,
        `Suma ${par(h)}² = ${h * h} a ambos lados: ${work}. Entonces x${term(h)} = ${r} o x${term(h)} = −${r}, así que ${roots.replace(' or ', ' o ')}. La ${wEs} es ${n(ans)}.`])
    }
  }
}

function formula(rand: Rand = Math.random): Question {
  const s = 'quadratic-formula'
  // Split by words so no maths run is too wide for a phone.
  const dWork = (a: number, b: number, c: number, es = false) =>
    `D = b² − 4ac: ${es ? 'aquí' : 'here'} ${par(b)}² − 4 · ${par(a)} · ${par(c)}${es ? ', es decir,' : ', which is'} ${b * b}${term(-4 * a * c)} = ${n(b * b - 4 * a * c)}`
  switch (int(rand, 0, 2)) {
    case 0: {
      const a = nonZero(rand, -4, 4), b = nonZero(rand, -9, 9), c = nonZero(rand, -9, 9), eq = `${poly(a, b, c)} = 0`
      return make(s, [`Find the discriminant of ${eq}.`, `Halla el discriminante de ${eq}.`], n(b * b - 4 * a * c),
        [`a = ${n(a)}, b = ${n(b)} and c = ${n(c)}, so ${dWork(a, b, c)}.`, `a = ${n(a)}, b = ${n(b)} y c = ${n(c)}, así que ${dWork(a, b, c, true)}.`])
    }
    case 1: {
      const want = int(rand, 0, 2)
      let a = 1, b = 0, c = 0
      if (want === 1) { a = pickOf(rand, [1, 1, 2, -1]); const r = nonZero(rand, -5, 5); b = -2 * a * r; c = a * r * r }
      else do { a = nonZero(rand, -3, 3); b = int(rand, -8, 8); c = nonZero(rand, -9, 9) } while (Math.sign(b * b - 4 * a * c) !== (want ? 1 : -1))
      const [en, es] = [['D is negative, so there are 0 real solutions.', 'D = 0, so there is exactly 1 real solution.', 'D is positive, so there are 2 real solutions.'][want],
        ['D es negativo, así que hay 0 soluciones reales.', 'D = 0, así que hay exactamente 1 solución real.', 'D es positivo, así que hay 2 soluciones reales.'][want]]
      return make(s, [`How many real solutions does ${poly(a, b, c)} = 0 have?`, `¿Cuántas soluciones reales tiene ${poly(a, b, c)} = 0?`], `${want}`,
        [`${dWork(a, b, c)}. ${en}`, `${dWork(a, b, c, true)}. ${es}`])
    }
    default: {
      // (ax − p)(x − r) = 0 with a = 1 or 2: whole or half roots, so the typed answer is exact.
      const a = pickOf(rand, [1, 1, 2]), r = int(rand, -6, 6)
      let p = r
      while (a === 1 ? p === r : p % 2 === 0) p = int(rand, -7, 7)
      const b = -(a * r + p), c = p * r, root = Math.abs(a * r - p), big = int(rand, 0, 1) === 1, [wEn, wEs] = larger(big)
      const x1 = frac(-b + root, 2 * a), x2 = frac(-b - root, 2 * a), shown = big === (a * r > p) ? n(r) : frac(p, a)
      const x = `x = (${n(-b)} ± ${root})/${2 * a}`
      return make(s, [`Solve ${poly(a, b, c)} = 0 with the formula. Give the ${wEn} solution.`, `Resuelve ${poly(a, b, c)} = 0 con la fórmula. Da la solución ${wEs}.`], `x = ${shown}`, [
        `a = ${n(a)}, b = ${n(b)} and c = ${n(c)}. ${dWork(a, b, c)}, so √D = ${root}. ${x} gives x = ${x1} or x = ${x2}. The ${wEn} is ${shown}.`,
        `a = ${n(a)}, b = ${n(b)} y c = ${n(c)}. ${dWork(a, b, c, true)}, así que √D = ${root}. ${x} da x = ${x1} o x = ${x2}. La ${wEs} es ${shown}.`])
    }
  }
}

// 12.4 practises the earlier methods mixed together, which is the point of the lesson.
const MIXED = [factorSolve, sqrtSolve, completeSquare, formula]
const methods = (rand: Rand = Math.random): Question => ({ ...pickOf(rand, MIXED)(rand), skill: 'quadratic-methods' })

/** A table from one of the three families; the learner names it to predict the next value (typed, so a number). */
function nextValue(rand: Rand = Math.random): Question {
  const fam = int(rand, 0, 2), xs = [0, 1, 2, 3, 4]
  let ys: number[], why: [string, string]
  if (fam === 0) {
    const y0 = int(rand, -5, 12), d = nonZero(rand, -6, 9)
    ys = xs.map(x => y0 + d * x)
    why = [`The differences are all ${n(d)}: linear. Add ${n(d)} once more: ${n(ys[3])}${term(d)} = ${n(ys[4])}.`, `Las diferencias son todas ${n(d)}: lineal. Suma ${n(d)} una vez más: ${n(ys[3])}${term(d)} = ${n(ys[4])}.`]
  } else if (fam === 1) {
    const a = pickOf(rand, [1, 2, -1, 3]), b = int(rand, -4, 4), c = int(rand, 0, 9)
    ys = xs.map(x => a * x * x + b * x + c)
    const ds = [1, 2, 3].map(i => ys[i] - ys[i - 1]), next = ds[2] + 2 * a, list = ds.map(n).join(', ')
    why = [`The differences ${list} change, but the second differences are all ${n(2 * a)}: quadratic. The next difference is ${n(ds[2])}${term(2 * a)} = ${n(next)}, so y = ${n(ys[3])}${term(next)} = ${n(ys[4])}.`,
      `Las diferencias ${list} cambian, pero las segundas son todas ${n(2 * a)}: cuadrática. La siguiente diferencia es ${n(ds[2])}${term(2 * a)} = ${n(next)}, así que y = ${n(ys[3])}${term(next)} = ${n(ys[4])}.`]
  } else if (int(rand, 0, 2)) {
    const y0 = int(rand, 1, 5), r = pickOf(rand, [2, 3])
    ys = xs.map(x => y0 * r ** x)
    why = [`Each value is the one before times ${r}: exponential. So y = ${ys[3]} × ${r} = ${ys[4]}.`, `Cada valor es el anterior por ${r}: exponencial. Así que y = ${ys[3]} × ${r} = ${ys[4]}.`]
  } else {
    const m = int(rand, 1, 5)
    ys = xs.map(x => 16 * m / 2 ** x)
    why = [`Each value is half the one before: exponential. So y = ${ys[3]} ÷ 2 = ${ys[4]}.`, `Cada valor es la mitad del anterior: exponencial. Así que y = ${ys[3]} ÷ 2 = ${ys[4]}.`]
  }
  const shown = ys.slice(0, 4).map(n).join(', ')
  return make('choose-model', [`For x = 0, 1, 2, 3 the values of y are ${shown}. Is the pattern linear, quadratic or exponential? Use it to find y at x = 4.`,
    `Para x = 0, 1, 2, 3 los valores de y son ${shown}. ¿El patrón es lineal, cuadrático o exponencial? Úsalo para hallar y en x = 4.`], n(ys[4]), why)
}

/** Practice generators for this unit, keyed by lesson skill. */
export const P12: Partial<Record<string, (rand?: Rand) => Question>> = {
  'solve-square-roots': sqrtSolve,
  'completing-square': completeSquare,
  'quadratic-formula': formula,
  'quadratic-methods': methods,
  'choose-model': nextValue,
}
