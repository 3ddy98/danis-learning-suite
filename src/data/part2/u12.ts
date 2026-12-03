// Unit 12: lessons 12.x. Spec: docs/NEXT-COURSE-PLAN.md section 5; format: docs/AUTHORING.md.
import { L, type Example, type Question, type Unit } from '../../types'
import type { Rand } from '../../assessmentLogic'
import { quiz } from './kit'
import { int, nonZero, n, term, par, coef, gcd, make, undo } from '../practiceKit'
import { poly, factorSolve } from './u11'

// Phase-1 placeholders for the Expression Lab (`steps`): short, correct, to be confirmed against docs/AUTHORING.md.
const squareRootGame: Example = {
  title: L('Solve 2(x + 1)² = 18', 'Resuelve 2(x + 1)² = 18'),
  start: '2(x + 1)² = 18',
  steps: [
    { op: 'both', do: L('Divide both sides by 2', 'Divide ambos lados entre 2'), sym: '÷2', focus: '2', parts: ['2', '(x + 1)²', '18'], math: '(x + 1)² = 9',
      why: L('The 2 multiplies the square, so it comes off first.', 'El 2 multiplica al cuadrado, así que se quita primero.'),
      alts: [{ do: L('Take the square root first', 'Sacar primero la raíz cuadrada'), why: L('The 2 is outside the square: the root of 2(x + 1)² is not x + 1.', 'El 2 está fuera del cuadrado: la raíz de 2(x + 1)² no es x + 1.') }] },
    { op: 'both', do: L('Take ± the square root of both sides', 'Saca la raíz cuadrada de ambos lados, con ±'), sym: '±√', focus: '(x + 1)²', parts: ['(x + 1)²', '9'], math: 'x + 1 = ±3',
      why: L('3² and (−3)² are both 9, so x + 1 can be 3 or −3.', '3² y (−3)² valen 9, así que x + 1 puede ser 3 o −3.'),
      alts: [{ do: L('Take only the positive root', 'Sacar solo la raíz positiva'), why: L('That loses x + 1 = −3, which works too.', 'Eso pierde x + 1 = −3, que también funciona.') }] },
    { op: 'split', do: L('Split into two equations', 'Separa en dos ecuaciones'), focus: '±3', math: 'x + 1 = 3 | x + 1 = −3',
      why: L('± is shorthand for two separate cases.', '± resume dos casos separados.') },
    { op: 'both', do: L('Subtract 1 from both sides', 'Resta 1 a ambos lados'), sym: '−1', focus: '+ 1', math: 'x = 2 | x = −4',
      why: L('Undo the + 1 to leave x alone.', 'Deshaz el + 1 para dejar x sola.') },
  ],
  check: { math: '2(2 + 1)² = 18 | 2(−4 + 1)² = 18', why: L('Both give 2 × 9 = 18.', 'Las dos dan 2 × 9 = 18.') },
  answer: L('x = 2 or x = −4', 'x = 2 o x = −4'),
}

const methodGame: Example = {
  title: L('Solve x² + 10x + 7 = 0', 'Resuelve x² + 10x + 7 = 0'),
  start: 'x² + 10x + 7 = 0',
  steps: [
    { op: 'both', do: L('Complete the square: move the 7 across', 'Completa el cuadrado: pasa el 7 al otro lado'), sym: '−7', focus: '+ 7', parts: ['x²', '+ 10x', '+ 7'], math: 'x² + 10x = −7',
      why: L('D = 100 − 28 = 72 is not a perfect square, but a = 1 and b = 10 is even.', 'D = 100 − 28 = 72 no es un cuadrado perfecto, pero a = 1 y b = 10 es par.'),
      alts: [{ do: L('Factor', 'Factorizar'), why: L('D = 72 is not a perfect square, so it does not factor with whole numbers.', 'D = 72 no es un cuadrado perfecto, así que no se factoriza con enteros.') },
        { do: L('Use the formula', 'Usar la fórmula'), why: L('It works, but with b even, completing the square is shorter.', 'Funciona, pero con b par completar el cuadrado es más corto.') }] },
    { op: 'both', do: L('Add (10/2)² = 25 to both sides', 'Suma (10/2)² = 25 a ambos lados'), sym: '+25', math: 'x² + 10x + 25 = 18',
      why: L('25 fills the corner of the square.', 'El 25 llena la esquina del cuadrado.') },
    { op: 'factor', do: L('Write the left side as a square', 'Escribe el lado izquierdo como un cuadrado'), focus: 'x² + 10x + 25', math: '(x + 5)² = 18',
      why: L('x² + 10x + 25 is a perfect square: (x + 5)².', 'x² + 10x + 25 es un cuadrado perfecto: (x + 5)².') },
    { op: 'both', do: L('Take ± the square root of both sides', 'Saca la raíz cuadrada de ambos lados, con ±'), sym: '±√', focus: '(x + 5)²', math: 'x + 5 = ±3√2',
      why: L('√18 = √9 · √2 = 3√2.', '√18 = √9 · √2 = 3√2.') },
    { op: 'both', do: L('Subtract 5 from both sides', 'Resta 5 a ambos lados'), sym: '−5', focus: '+ 5', math: 'x = −5 ± 3√2',
      why: L('Undo the + 5 to leave x alone.', 'Deshaz el + 5 para dejar x sola.') },
  ],
  check: { math: '(−5 ± 3√2)² + 10(−5 ± 3√2) + 7 = 0', why: L('Both values make the left side 0.', 'Los dos valores hacen 0 el lado izquierdo.') },
  answer: L('x = −5 ± 3√2', 'x = −5 ± 3√2'),
}

export const U12: Unit = {
  id: 'u12',
  title: L('Solving Quadratic Equations', 'Ecuaciones cuadráticas'),
  summary: L('Square roots, completing the square, the quadratic formula, choosing a method, and choosing a model.', 'Raíces cuadradas, completar el cuadrado, la fórmula cuadrática, elegir un método y elegir un modelo.'),
  lessons: [
    {
      id: '12.1', unitId: 'u12', skill: 'solve-square-roots', minutes: 12,
      title: L('Solving with Square Roots', 'Resolver con raíces cuadradas'),
      objective: L('Solve ax² + c = d and a(x − h)² = k by taking square roots.', 'Resolver ax² + c = d y a(x − h)² = k sacando raíces cuadradas.'),
      teach: [
        L('x² = 25 has two solutions, 5 and −5, because 5² = 25 and (−5)² = 25 too. You write both at once as x = ±5. The method: get the square alone on one side first, then take plus or minus the square root of both sides.',
          'x² = 25 tiene dos soluciones, 5 y −5, porque 5² = 25 y también (−5)² = 25. Las dos se escriben a la vez como x = ±5. El método: primero deja el cuadrado solo en un lado y luego saca la raíz cuadrada de ambos lados, con más o menos.'),
        L('3x² − 12 = 0 becomes 3x² = 12, then x² = 4, so x = 2 or x = −2. With a bracket, keep the bracket whole: (x − 4)² = 9 gives x − 4 = 3 or x − 4 = −3, so x = 7 or x = 1. The root is not always whole: x² = 10 gives x = √10 or x = −√10, about 3.16 and −3.16. And x² = −4 has no real solution, since no real number squared is negative. In a real situation, check which roots make sense: a square garden of 50 m² has sides of √50 = 5√2 ≈ 7.07 m, and the negative root is not a length.',
          '3x² − 12 = 0 pasa a 3x² = 12, luego x² = 4, así que x = 2 o x = −2. Con un paréntesis, mantenlo entero: (x − 4)² = 9 da x − 4 = 3 o x − 4 = −3, así que x = 7 o x = 1. La raíz no siempre es entera: x² = 10 da x = √10 o x = −√10, unos 3.16 y −3.16. Y x² = −4 no tiene solución real, porque ningún número real al cuadrado es negativo. En una situación real, comprueba qué raíces tienen sentido: un jardín cuadrado de 50 m² tiene lados de √50 = 5√2 ≈ 7.07 m, y la raíz negativa no es una longitud.'),
      ],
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
      title: L('Completing the Square', 'Completar el cuadrado'),
      objective: L('Rewrite x² + bx + c in vertex form, and solve equations by completing the square.', 'Reescribir x² + bx + c en forma de vértice y resolver ecuaciones completando el cuadrado.'),
      teach: [
        L('x² + 6x is an unfinished square. As tiles, it is an x-by-x square and six x-strips; put three strips along each of two sides and you get an L shape with a 3-by-3 gap in the corner. Adding (6/2)² = 9 unit tiles fills the gap: x² + 6x + 9 = (x + 3)².',
          'x² + 6x es un cuadrado sin terminar. Con fichas, es un cuadrado de x por x y seis tiras x; pon tres tiras a lo largo de cada uno de dos lados y sale una L con un hueco de 3 por 3 en la esquina. Añadir (6/2)² = 9 fichas unidad llena el hueco: x² + 6x + 9 = (x + 3)².'),
        L('To solve x² + 6x − 7 = 0, move the constant away: x² + 6x = 7. Add 9 to both sides to complete the square: (x + 3)² = 16. Then x + 3 = 4 or x + 3 = −4, so x = 1 or x = −7. The same move turns standard form into vertex form: y = x² + 6x + 5 becomes (x² + 6x + 9) − 9 + 5, which is y = (x + 3)² − 4, so the vertex is (−3, −4). Completing the square is also where the quadratic formula comes from.',
          'Para resolver x² + 6x − 7 = 0, aparta la constante: x² + 6x = 7. Suma 9 a ambos lados para completar el cuadrado: (x + 3)² = 16. Entonces x + 3 = 4 o x + 3 = −4, así que x = 1 o x = −7. El mismo paso convierte la forma estándar en forma de vértice: y = x² + 6x + 5 se convierte en (x² + 6x + 9) − 9 + 5, es decir, y = (x + 3)² − 4, así que el vértice es (−3, −4). Completar el cuadrado es también el origen de la fórmula cuadrática.'),
      ],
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
      title: L('The Quadratic Formula & the Discriminant', 'La fórmula cuadrática y el discriminante'),
      objective: L('Solve any quadratic with the quadratic formula, and use the discriminant to count the solutions.', 'Resolver cualquier cuadrática con la fórmula cuadrática y usar el discriminante para contar las soluciones.'),
      teach: [
        L('Every equation ax² + bx + c = 0 can be solved with one formula: x = (−b ± √D)/(2a), where D = b² − 4ac. It always works, even when the quadratic does not factor. Before you start, write down a, b and c with their signs: in 2x² − 3x − 5 = 0, a = 2, b = −3 and c = −5.',
          'Toda ecuación ax² + bx + c = 0 se resuelve con una sola fórmula: x = (−b ± √D)/(2a), donde D = b² − 4ac. Funciona siempre, incluso cuando la cuadrática no se factoriza. Antes de empezar, apunta a, b y c con sus signos: en 2x² − 3x − 5 = 0, a = 2, b = −3 y c = −5.'),
        L('D = b² − 4ac is called the discriminant, and it counts the solutions before you solve. If D > 0 there are two, and the parabola crosses the x-axis twice; if D = 0 there is one, and the parabola just touches the axis; if D < 0 there are none, and it misses the axis. For 2x² + 3x − 2 = 0, D = 9 + 16 = 25, so x = (−3 ± 5)/4, which gives x = 1/2 or x = −2.',
          'D = b² − 4ac se llama discriminante, y cuenta las soluciones antes de resolver. Si D > 0 hay dos, y la parábola corta el eje x dos veces; si D = 0 hay una, y la parábola solo toca el eje; si D < 0 no hay ninguna, y no llega al eje. Para 2x² + 3x − 2 = 0, D = 9 + 16 = 25, así que x = (−3 ± 5)/4, que da x = 1/2 o x = −2.'),
      ],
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
      title: L('Choosing a Method', 'Elegir un método'),
      objective: L('Pick the quickest way to solve a quadratic: square roots, factoring, completing the square or the formula.', 'Elegir el camino más rápido para resolver una cuadrática: raíces cuadradas, factorización, completar el cuadrado o la fórmula.'),
      teach: [
        L('Four methods, one question: which is quickest here? With no x term, use square roots. If it factors easily, factor. If a = 1 and b is even, completing the square is quick. Otherwise the formula always works. One test settles a lot: when the coefficients are whole numbers and the discriminant D = b² − 4ac is a perfect square, the quadratic factors.',
          'Cuatro métodos, una pregunta: ¿cuál es el más rápido aquí? Sin término en x, usa raíces cuadradas. Si se factoriza con facilidad, factoriza. Si a = 1 y b es par, completar el cuadrado es rápido. Si no, la fórmula funciona siempre. Una prueba resuelve mucho: cuando los coeficientes son enteros y el discriminante D = b² − 4ac es un cuadrado perfecto, la cuadrática se factoriza.'),
        L('A mixed set, side by side. 5x² = 80 has no x term: x² = 16, so x = 4 or x = −4. x² + x − 20 = 0 factors as (x + 5)(x − 4) = 0, so x = 4 or x = −5. x² + 10x + 7 = 0 has D = 72, not a perfect square, but b is even: (x + 5)² = 18, so x = −5 ± 3√2. 3x² − 7x + 1 = 0 fits no shortcut, so the formula gives x = (7 ± √37)/6. Practising the methods mixed together, not one at a time, is what builds the judgement.',
          'Un repaso mezclado, uno junto a otro. 5x² = 80 no tiene término en x: x² = 16, así que x = 4 o x = −4. x² + x − 20 = 0 se factoriza como (x + 5)(x − 4) = 0, así que x = 4 o x = −5. x² + 10x + 7 = 0 tiene D = 72, que no es un cuadrado perfecto, pero b es par: (x + 5)² = 18, así que x = −5 ± 3√2. 3x² − 7x + 1 = 0 no encaja en ningún atajo, así que la fórmula da x = (7 ± √37)/6. Practicar los métodos mezclados, y no uno cada vez, es lo que entrena el criterio.'),
      ],
      callout: L('Check D first: a perfect-square D means the quadratic factors.', 'Mira D primero: si es un cuadrado perfecto, la cuadrática se factoriza.'),
      interactive: {
        kind: 'steps',
        goal: L('Solve x² + 10x + 7 = 0 the quickest way: choose the method first, then each move.', 'Resuelve x² + 10x + 7 = 0 por el camino más rápido: elige primero el método y luego cada paso.'),
        hint: L('D = 72 is not a perfect square, so it will not factor. But a = 1 and b = 10 is even: complete the square.', 'D = 72 no es un cuadrado perfecto, así que no se factoriza. Pero a = 1 y b = 10 es par: completa el cuadrado.'),
        params: { example: methodGame },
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
      title: L('Linear, Exponential or Quadratic?', '¿Lineal, exponencial o cuadrática?'),
      objective: L('Decide which family fits a table, graph or situation, and use it to predict.', 'Decidir qué familia se ajusta a una tabla, una gráfica o una situación, y usarla para predecir.'),
      teach: [
        L('With equal steps in x, the changes in y tell the three families apart. Constant first differences mean linear. Constant second differences, the differences of the differences, mean quadratic. A constant ratio, where each y is the one before times the same number, means exponential.',
          'Con pasos iguales en x, los cambios en y distinguen las tres familias. Diferencias primeras constantes significan lineal. Diferencias segundas constantes, las diferencias de las diferencias, significan cuadrática. Una razón constante, en la que cada y es la anterior por el mismo número, significa exponencial.'),
        L('For 1, 4, 9, 16 the first differences are 3, 5, 7 and the second differences are 2, 2: quadratic. For 3, 6, 12, 24 the differences keep changing, but every value is the one before times 2: exponential. Situations have signatures too: a fixed monthly fee adds the same amount each month (linear), a thrown object rises and falls (quadratic), and interest or a video being shared grows by the same percentage each step (exponential).',
          'Para 1, 4, 9, 16 las diferencias primeras son 3, 5, 7 y las segundas son 2, 2: cuadrática. Para 3, 6, 12, 24 las diferencias cambian, pero cada valor es el anterior por 2: exponencial. Las situaciones también tienen su firma: una cuota mensual fija suma lo mismo cada mes (lineal), un objeto lanzado sube y baja (cuadrática), y el interés o un vídeo que se comparte crecen el mismo porcentaje en cada paso (exponencial).'),
      ],
      callout: L('Check the differences, then the second differences, then the ratios.', 'Mira las diferencias, luego las diferencias segundas y después las razones.'),
      interactive: {
        kind: 'graph',
        goal: L('Choose the family that fits these points, then set its sliders until the curve passes through them.', 'Elige la familia que se ajusta a estos puntos y luego mueve sus controles hasta que la curva pase por ellos.'),
        hint: L('The differences are 3, 5, 7, 9 and the second differences are all 2: quadratic. Second differences of 2 mean a = 1, and the value at x = 0 gives c = 2.', 'Las diferencias son 3, 5, 7, 9 y las segundas son todas 2: cuadrática. Diferencias segundas de 2 significan a = 1, y el valor en x = 0 da c = 2.'),
        params: { mode: 'fit', points: [[0, 2], [1, 5], [2, 10], [3, 17], [4, 26]], families: ['line', 'exp', 'quad'], tolerance: 1 },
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
