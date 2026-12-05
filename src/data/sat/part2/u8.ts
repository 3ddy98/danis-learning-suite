// Unit 8: lessons 8.x. Spec: docs/NEXT-COURSE-PLAN.md section 5; format: docs/AUTHORING.md.
import { L, type Fn, type Lesson, type Question, type Scene, type Unit } from '../../../types'
import type { Rand } from '../../../assessmentLogic'
import { quiz } from './kit'
import { int, nonZero, n, term, par, coef, make, undo } from '../practiceKit'

// Worked examples and figures (docs/AUTHORING.md): the spec's worked example first, then its two "more examples".
type Plane = Extract<Scene, { kind: 'plane' }>
type NumberLine = Extract<Scene, { kind: 'numberline' }>
const line = (m: number, b: number): Fn => ({ type: 'line', m, b })

// 8.1 Rearranging Formulas
const FORMULA_EXAMPLES: Lesson['examples'] = [
  {
    title: L('Solve A = ½bh for h', 'Despeja h en A = ½bh'),
    start: 'A = ½bh',
    scene: { kind: 'balance', left: ['A'], right: ['½bh'] },
    steps: [
      {
        op: 'both', do: L('Multiply both sides by 2', 'Multiplica ambos lados por 2'), sym: '×2', focus: '½bh', math: '2A = bh',
        why: L('Doubling both sides clears the ½ and keeps them equal.', 'Duplicar ambos lados quita el ½ y los mantiene iguales.'),
        scene: { kind: 'balance', left: ['2A'], right: ['bh'], arrive: [['A'], ['½bh']] },
        alts: [
          { do: L('Divide both sides by 2', 'Divide ambos lados entre 2'), why: L('That makes ¼bh. Multiplying by 2 is what undoes ½.', 'Eso da ¼bh. Lo que deshace el ½ es multiplicar por 2.') },
          { do: L('Multiply only the right side by 2', 'Multiplica solo el lado derecho por 2'), why: L('Then the sides are no longer equal: the right becomes bh while the left is still A.', 'Entonces los lados dejan de ser iguales: el derecho pasa a bh y el izquierdo sigue siendo A.') },
        ],
      },
      {
        op: 'both', do: L('Divide both sides by b', 'Divide ambos lados entre b'), sym: '÷b', focus: 'bh', math: '2A/b = h',
        why: L('h is multiplied by b, so dividing by b leaves h alone.', 'h está multiplicada por b, así que dividir entre b la deja sola.'),
        scene: { kind: 'balance', left: ['2A/b'], right: ['h'] },
        alts: [
          { do: L('Subtract b from both sides', 'Resta b a ambos lados'), why: L('bh means b times h. Subtracting b leaves bh − b, not h.', 'bh significa b por h. Restar b deja bh − b, no h.') },
          { do: L('Divide both sides by h instead', 'Divide ambos lados entre h en su lugar'),
            why: L('Dividing by h isolates b = 2A/h, not h. Divide by b to leave h alone.', 'Dividir entre h despeja b = 2A/h, no h. Divide entre b para dejar h sola.') },
        ],
      },
      {
        op: 'rewrite', do: L('Swap the sides so h comes first', 'Intercambia los lados para que h quede primero'), math: 'h = 2A/b',
        why: L('Swapping the two sides of an equation keeps it true.', 'Intercambiar los dos lados de una ecuación la mantiene cierta.'),
        alts: [
          { do: L('Write h = b/2A', 'Escribe h = b/2A'), why: L('Each side moves whole. Swapping sides does not turn a fraction upside down.', 'Cada lado se mueve entero. Intercambiar los lados no le da la vuelta a una fracción.') },
          { do: L('Change the sign to h = −2A/b when swapping sides', 'Cambia el signo a h = −2A/b al intercambiar los lados'),
            why: L('Swapping left and right sides keeps both signs unchanged: 2A/b = h means h = 2A/b.', 'Intercambiar el lado izquierdo y el derecho mantiene ambos signos iguales: 2A/b = h significa h = 2A/b.') },
        ],
      },
    ],
    check: { math: '½·4·6 = 12', why: L('With A = 12 and b = 4, the formula gives h = 24/4 = 6, and a triangle with base 4 and height 6 has area 12.', 'Con A = 12 y b = 4, la fórmula da h = 24/4 = 6, y un triángulo de base 4 y altura 6 tiene área 12.') },
    answer: L('h = 2A/b', 'h = 2A/b'),
  },
  {
    title: L('Solve y = mx + b for x', 'Despeja x en y = mx + b'),
    start: 'y = mx + b',
    scene: { kind: 'balance', left: ['y'], right: ['mx', 'b'] },
    steps: [
      {
        op: 'both', do: L('Subtract b from both sides', 'Resta b a ambos lados'), sym: '−b', focus: '+ b', math: 'y − b = mx',
        why: L('Undo the + b first, so the x-term is alone on its side.', 'Deshaz primero el + b, para que el término con x quede solo en su lado.'),
        scene: { kind: 'balance', left: ['y', '−b'], right: ['mx'], arrive: [['−b'], ['−b']], leave: [[], ['b']] },
        alts: [
          { do: L('Subtract b from the right side only', 'Resta b solo del lado derecho'), why: L('Whatever you do to one side you do to the other, or the equation stops being true.', 'Lo que hagas a un lado hazlo también al otro, o la ecuación deja de ser cierta.') },
          { do: L('Divide both sides by m first', 'Divide primero ambos lados entre m'),
            why: L('Dividing first creates a fraction b/m: y/m = x + b/m. Undoing + b first keeps one clean fraction.', 'Dividir primero crea una fracción b/m: y/m = x + b/m. Deshacer + b primero deja una sola fracción limpia.') },
        ],
      },
      {
        op: 'both', do: L('Divide both sides by m', 'Divide ambos lados entre m'), sym: '÷m', focus: 'mx', math: '(y − b)/m = x',
        why: L('x is multiplied by m. Divide the whole left side, y − b, by m.', 'x está multiplicada por m. Divide todo el lado izquierdo, y − b, entre m.'),
        scene: { kind: 'balance', left: ['(y − b)/m'], right: ['x'] },
        alts: [
          { do: L('Divide only y by m: y/m − b', 'Divide solo y entre m: y/m − b'), why: L('Both terms of y − b must be divided, so keep them together in brackets.', 'Hay que dividir los dos términos de y − b, así que mantenlos juntos entre paréntesis.') },
          { do: L('Subtract m from both sides: y − b − m = x', 'Resta m a ambos lados: y − b − m = x'),
            why: L('mx means m times x. Undo multiplication by dividing both sides by m, not subtracting.', 'mx significa m por x. Deshaz la multiplicación dividiendo ambos lados entre m, no restando.') },
        ],
      },
      {
        op: 'rewrite', do: L('Swap the sides so x comes first', 'Intercambia los lados para que x quede primero'), math: 'x = (y − b)/m',
        why: L('Same equation, written with x on the left.', 'Es la misma ecuación, con x a la izquierda.'),
        alts: [
          { do: L('Drop the brackets: x = y − b/m', 'Quita los paréntesis: x = y − b/m'), why: L('Without brackets only b is divided by m. The brackets keep y − b together.', 'Sin paréntesis solo b se divide entre m. El paréntesis mantiene junto y − b.') },
          { do: L('Flip the fraction: x = m/(y − b)', 'Da la vuelta a la fracción: x = m/(y − b)'),
            why: L('Swapping sides keeps the fraction identical; y − b stays in the numerator and m stays in the denominator.', 'Intercambiar los lados mantiene la fracción igual; y − b sigue en el numerador y m en el denominador.') },
        ],
      },
    ],
    check: { math: '(11 − 3)/2 = 4', why: L('Try m = 2, b = 3 and x = 4: then y = 2(4) + 3 = 11, and the formula gives back x = 4.', 'Prueba m = 2, b = 3 y x = 4: entonces y = 2(4) + 3 = 11, y la fórmula devuelve x = 4.') },
    answer: L('x = (y − b)/m', 'x = (y − b)/m'),
  },
  {
    title: L('Solve I = Prt for r', 'Despeja r en I = Prt'),
    start: 'I = P·r·t',
    scene: { kind: 'balance', left: ['I'], right: ['P·r·t'] },
    steps: [
      {
        op: 'both', do: L('Divide both sides by Pt', 'Divide ambos lados entre Pt'), sym: '÷Pt', focus: 'P·r·t', math: 'I/(Pt) = r',
        why: L('r is multiplied by P and by t, so dividing by Pt undoes both at once.', 'r está multiplicada por P y por t, así que dividir entre Pt deshace las dos cosas a la vez.'),
        scene: { kind: 'balance', left: ['I/(Pt)'], right: ['r'] },
        alts: [
          { do: L('Subtract P and t from both sides', 'Resta P y t a ambos lados'), why: L('P, r and t are multiplied together, so undo them by dividing.', 'P, r y t están multiplicadas, así que se deshacen dividiendo.') },
          { do: L('Divide both sides by P only', 'Divide ambos lados solo entre P'), why: L('r is still multiplied by t: I/P = rt. Divide by t as well.', 'r sigue multiplicada por t: I/P = rt. Divide también entre t.') },
        ],
      },
      {
        op: 'rewrite', do: L('Swap the sides so r comes first', 'Intercambia los lados para que r quede primero'), math: 'r = I/(Pt)',
        why: L('Same equation, written with r on the left.', 'Es la misma ecuación, con r a la izquierda.'),
        alts: [
          { do: L('Drop the brackets: r = I/P·t', 'Quita los paréntesis: r = I/P·t'), why: L('That reads as (I/P) times t. The brackets keep Pt together under the line.', 'Eso se lee como (I/P) por t. El paréntesis mantiene Pt junto debajo de la línea.') },
          { do: L('Put I in the denominator: r = Pt/I', 'Pon I en el denominador: r = Pt/I'),
            why: L('You divided I by Pt, so I stays on top and Pt stays below the fraction bar.', 'Dividiste I entre Pt, así que I queda arriba y Pt debajo de la barra de fracción.') },
        ],
      },
    ],
    check: { math: '30/(200·3) = 0.05', why: L('$200 at a rate of 0.05 for 3 years earns 200·0.05·3 = $30, and the formula gives back r = 0.05.', '$200 a una tasa de 0.05 durante 3 años producen 200·0.05·3 = $30, y la fórmula devuelve r = 0.05.') },
    answer: L('r = I/(Pt)', 'r = I/(Pt)'),
  },
]
const FORMULA_FIGURE: Lesson['figure'] = {
  scene: { kind: 'balance', left: ['A'], right: ['½bh'] },
  caption: L('A formula balances like an equation: A on one pan, ½bh on the other. Double both pans, then divide both by b, and h is left alone: h = 2A/b.', 'Una fórmula se equilibra como una ecuación: A en un platillo y ½bh en el otro. Duplica los dos platillos, divide los dos entre b y h queda sola: h = 2A/b.'),
}

// 8.2 Point-Slope & Standard Form
const ANCHOR: Plane = { kind: 'plane', x: [-2, 4], y: [-6, 8] }
const TWO_POINTS: Plane = { kind: 'plane', x: [-1, 4], y: [-4, 10] }
const INTERCEPTS: Plane = { kind: 'plane', x: [-1, 6], y: [-1, 7] }

const FORMS_EXAMPLES: Lesson['examples'] = [
  {
    title: L('The line through (2, 3) with slope 4', 'La recta que pasa por (2, 3) con pendiente 4'),
    start: '(2, 3), m = 4',
    scene: { ...ANCHOR, points: [{ x: 2, y: 3, label: '(2, 3)', tone: 'accent2' }] },
    steps: [
      {
        op: 'substitute', do: L('Put the point and the slope into y − y₁ = m(x − x₁)', 'Pon el punto y la pendiente en y − y₁ = m(x − x₁)'), math: 'y − 3 = 4(x − 2)',
        why: L('Point-slope form is built from one point, (x₁, y₁) = (2, 3), and the slope m = 4.', 'La forma punto-pendiente se arma con un punto, (x₁, y₁) = (2, 3), y la pendiente m = 4.'),
        scene: { ...ANCHOR, fns: [{ f: line(4, -5), label: 'y − 3 = 4(x − 2)' }], stairs: { x: 2, y: 3, run: 1, rise: 4, count: 1 },
          points: [{ x: 2, y: 3, label: '(2, 3)', tone: 'accent2' }, { x: 3, y: 7, tone: 'accent2' }] },
        alts: [
          { do: L('Write y − 2 = 4(x − 3)', 'Escribe y − 2 = 4(x − 3)'), why: L('Swapped: x₁ = 2 goes with x, and y₁ = 3 goes with y.', 'Al revés: x₁ = 2 va con x, e y₁ = 3 va con y.') },
          { do: L('Write y + 3 = 4(x + 2)', 'Escribe y + 3 = 4(x + 2)'), why: L('The form subtracts the point: y − 3 and x − 2. With + signs the line would pass through (−2, −3).', 'La forma resta el punto: y − 3 y x − 2. Con signos + la recta pasaría por (−2, −3).') },
        ],
      },
      {
        op: 'distribute', do: L('Multiply out the brackets', 'Quita los paréntesis'), focus: '4(x − 2)', math: 'y − 3 = 4x − 8',
        why: L('4 times x is 4x, and 4 times −2 is −8.', '4 por x es 4x, y 4 por −2 es −8.'),
        alts: [
          { do: L('Write 4x − 2', 'Escribe 4x − 2'), why: L('The 4 multiplies both terms in the brackets: 4 · 2 = 8.', 'El 4 multiplica los dos términos del paréntesis: 4 · 2 = 8.') },
          { do: L('Write 4x + 8', 'Escribe 4x + 8'),
            why: L('4 times −2 is −8, because a positive times a negative is negative.', '4 por −2 es −8, porque positivo por negativo da negativo.') },
        ],
      },
      {
        op: 'both', do: L('Add 3 to both sides', 'Suma 3 a ambos lados'), sym: '+3', focus: '− 3', math: 'y = 4x − 5',
        why: L('That leaves y alone: −8 + 3 = −5. Now the intercept shows, (0, −5).', 'Así y queda sola: −8 + 3 = −5. Ahora se ve el intercepto, (0, −5).'),
        scene: { ...ANCHOR, fns: [{ f: line(4, -5), label: 'y = 4x − 5' }], points: [{ x: 2, y: 3, label: '(2, 3)', tone: 'accent2' }, { x: 0, y: -5, label: '(0, −5)', tone: 'accent' }] },
        alts: [
          { do: L('Subtract 3 from both sides', 'Resta 3 a ambos lados'), why: L('That leaves y − 6 on the left. Adding 3 is what undoes − 3.', 'Eso deja y − 6 a la izquierda. Lo que deshace − 3 es sumar 3.') },
          { do: L('Add 3 to 4x as well: y = 7x − 5', 'Suma 3 también a 4x: y = 7x − 5'),
            why: L('3 is a constant, so it combines only with −8, not with 4x: −8 + 3 = −5.', '3 es una constante, así que solo se junta con −8, no con 4x: −8 + 3 = −5.') },
        ],
      },
    ],
    check: { math: '3 = 4(2) − 5', why: L('x = 2 gives y = 3, so the line passes through (2, 3).', 'x = 2 da y = 3, así que la recta pasa por (2, 3).') },
    answer: L('y − 3 = 4(x − 2), which is y = 4x − 5.', 'y − 3 = 4(x − 2), que es y = 4x − 5.'),
  },
  {
    title: L('Find the intercepts of 3x + 2y = 12', 'Halla los interceptos de 3x + 2y = 12'),
    start: '3x + 2y = 12',
    scene: INTERCEPTS,
    steps: [
      {
        op: 'substitute', do: L('Put x = 0 to find where it crosses the y-axis', 'Pon x = 0 para hallar dónde corta el eje y'), focus: '3x', math: '3(0) + 2y = 12',
        why: L('Every point on the y-axis has x = 0.', 'Todos los puntos del eje y tienen x = 0.'),
        alts: [
          { do: L('Put y = 0 to find the y-intercept', 'Pon y = 0 para hallar el intercepto con el eje y'), why: L('y = 0 is the x-axis. On the y-axis it is x that is 0.', 'y = 0 es el eje x. Sobre el eje y, la que vale 0 es x.') },
          { do: L('Read the y-intercept directly as (0, 12)', 'Lee el intercepto con el eje y directo como (0, 12)'),
            why: L('12 is the constant C in standard form, not b. Divide 12 by the coefficient 2 of y to get 6.', '12 es la constante C de la forma estándar, no b. Divide 12 entre el coeficiente 2 de y para obtener 6.') },
        ],
      },
      {
        op: 'both', do: L('3(0) is 0; divide both sides by 2', '3(0) es 0; divide ambos lados entre 2'), sym: '÷2', focus: '2y', math: 'y = 6',
        why: L('2y = 12, so y = 6: the line crosses the y-axis at (0, 6).', '2y = 12, así que y = 6: la recta corta el eje y en (0, 6).'),
        scene: { ...INTERCEPTS, points: [{ x: 0, y: 6, label: '(0, 6)', tone: 'accent' }] },
        alts: [
          { do: L('Subtract 2 from both sides', 'Resta 2 a ambos lados'), why: L('2y is 2 times y, so undo it by dividing.', '2y es 2 por y, así que se deshace dividiendo.') },
          { do: L('Keep 3 + 2y = 12 and subtract 3', 'Deja 3 + 2y = 12 y resta 3'),
            why: L('3(0) = 0, not 3. That term vanishes completely, leaving 2y = 12.', '3(0) = 0, no 3. Ese término desaparece por completo y queda 2y = 12.') },
        ],
      },
      {
        op: 'substitute', do: L('Now put y = 0 to find where it crosses the x-axis', 'Ahora pon y = 0 para hallar dónde corta el eje x'), math: '3x + 2(0) = 12',
        why: L('Every point on the x-axis has y = 0.', 'Todos los puntos del eje x tienen y = 0.'),
        alts: [
          { do: L('Use y = 6 again', 'Usa otra vez y = 6'), why: L('y = 6 was the y-intercept. On the x-axis, y is 0.', 'y = 6 era el intercepto con el eje y. Sobre el eje x, y vale 0.') },
          { do: L('Put x = 0 a second time', 'Pon x = 0 una segunda vez'),
            why: L('x = 0 already gave the y-intercept (0, 6). To cross the x-axis, set y = 0.', 'x = 0 ya dio el intercepto en y, (0, 6). Para cortar el eje x, pon y = 0.') },
        ],
      },
      {
        op: 'both', do: L('Divide both sides by 3', 'Divide ambos lados entre 3'), sym: '÷3', focus: '3x', math: 'x = 4',
        why: L('3x = 12, so x = 4: the line crosses the x-axis at (4, 0). Join the two intercepts.', '3x = 12, así que x = 4: la recta corta el eje x en (4, 0). Une los dos interceptos.'),
        scene: { ...INTERCEPTS, fns: [{ f: line(-1.5, 6), label: '3x + 2y = 12' }], points: [{ x: 0, y: 6, label: '(0, 6)', tone: 'accent' }, { x: 4, y: 0, label: '(4, 0)', tone: 'accent2' }] },
        alts: [
          { do: L('Divide by 2 again', 'Divide otra vez entre 2'), why: L('Now x is multiplied by 3, so divide by 3.', 'Ahora x está multiplicada por 3, así que divide entre 3.') },
          { do: L('Write the x-intercept as (0, 4)', 'Escribe el intercepto en x como (0, 4)'),
            why: L('Here x = 4 and y = 0, so the ordered pair is (4, 0), not (0, 4).', 'Aquí x = 4 e y = 0, así que el par ordenado es (4, 0), no (0, 4).') },
        ],
      },
    ],
    check: { math: '3(4) + 2(0) = 12, 3(0) + 2(6) = 12', why: L('Both intercepts make the equation true.', 'Los dos interceptos cumplen la ecuación.') },
    answer: L('It crosses the y-axis at (0, 6) and the x-axis at (4, 0).', 'Corta el eje y en (0, 6) y el eje x en (4, 0).'),
  },
  {
    title: L('The line through (1, 2) and (3, 8)', 'La recta que pasa por (1, 2) y (3, 8)'),
    start: '(1, 2), (3, 8)',
    scene: { ...TWO_POINTS, points: [{ x: 1, y: 2, label: '(1, 2)', tone: 'accent2' }, { x: 3, y: 8, label: '(3, 8)', tone: 'accent2' }] },
    steps: [
      {
        op: 'evaluate', do: L('Find the slope: rise over run', 'Halla la pendiente: subida entre avance'), math: 'm = 6 ÷ 2 = 3',
        why: L('y goes up 8 − 2 = 6 while x goes 3 − 1 = 2 across.', 'y sube 8 − 2 = 6 mientras x avanza 3 − 1 = 2.'),
        scene: { ...TWO_POINTS, stairs: { x: 1, y: 2, run: 1, rise: 3, count: 2 }, points: [{ x: 1, y: 2, label: '(1, 2)', tone: 'accent2' }, { x: 3, y: 8, label: '(3, 8)', tone: 'accent2' }] },
        alts: [
          { do: L('Work out 2 ÷ 6', 'Calcula 2 ÷ 6'), why: L('That is run over rise, 1/3. Slope puts the change in y on top.', 'Eso es avance entre subida, 1/3. La pendiente pone arriba el cambio en y.') },
          { do: L('Subtract in opposite orders: (8 − 2) ÷ (1 − 3) = −3', 'Resta en órdenes opuestos: (8 − 2) ÷ (1 − 3) = −3'),
            why: L('Subtract both coordinates in the same order: (8 − 2) ÷ (3 − 1) = 6 ÷ 2 = 3.', 'Resta ambas coordenadas en el mismo orden: (8 − 2) ÷ (3 − 1) = 6 ÷ 2 = 3.') },
        ],
      },
      {
        op: 'substitute', do: L('Use point-slope form with (1, 2)', 'Usa la forma punto-pendiente con (1, 2)'), math: 'y − 2 = 3(x − 1)',
        why: L('Either point works; (1, 2) has the smaller numbers.', 'Sirve cualquiera de los dos puntos; (1, 2) tiene los números más pequeños.'),
        alts: [
          { do: L('Write y − 1 = 3(x − 2)', 'Escribe y − 1 = 3(x − 2)'), why: L('Swapped: in (1, 2), x₁ = 1 and y₁ = 2.', 'Al revés: en (1, 2), x₁ = 1 e y₁ = 2.') },
          { do: L('Mix coordinates from both points: y − 8 = 3(x − 1)', 'Mezcla coordenadas de los dos puntos: y − 8 = 3(x − 1)'),
            why: L('Both x₁ and y₁ must come from the same point: either (1, 2) or (3, 8).', 'Tanto x₁ como y₁ deben venir del mismo punto: o (1, 2) o (3, 8).') },
        ],
      },
      {
        op: 'distribute', do: L('Multiply out the brackets', 'Quita los paréntesis'), focus: '3(x − 1)', math: 'y − 2 = 3x − 3',
        why: L('3 times x is 3x, and 3 times −1 is −3.', '3 por x es 3x, y 3 por −1 es −3.'),
        alts: [
          { do: L('Write 3x − 1', 'Escribe 3x − 1'), why: L('The 3 multiplies both terms in the brackets: 3 · 1 = 3.', 'El 3 multiplica los dos términos del paréntesis: 3 · 1 = 3.') },
          { do: L('Write y − 2 = 3x + 3', 'Escribe y − 2 = 3x + 3'),
            why: L('3 times −1 is −3, not +3.', '3 por −1 es −3, no +3.') },
        ],
      },
      {
        op: 'both', do: L('Add 2 to both sides', 'Suma 2 a ambos lados'), sym: '+2', focus: '− 2', math: 'y = 3x − 1',
        why: L('−3 + 2 = −1, so the line crosses the y-axis at (0, −1).', '−3 + 2 = −1, así que la recta corta el eje y en (0, −1).'),
        scene: { ...TWO_POINTS, fns: [{ f: line(3, -1), label: 'y = 3x − 1' }],
          points: [{ x: 1, y: 2, label: '(1, 2)', tone: 'accent2' }, { x: 3, y: 8, label: '(3, 8)', tone: 'accent2' }, { x: 0, y: -1, label: '(0, −1)', tone: 'accent' }] },
        alts: [
          { do: L('Write y = 3x − 5', 'Escribe y = 3x − 5'), why: L('Undo − 2 by adding 2: −3 + 2 = −1, not −5.', 'Deshaz el − 2 sumando 2: −3 + 2 = −1, no −5.') },
          { do: L('Add 2 to the 3x term: y = 5x − 3', 'Suma 2 al término 3x: y = 5x − 3'),
            why: L('2 is a constant, so add it to −3 instead of 3x: −3 + 2 = −1.', '2 es una constante, así que súmalo a −3 en vez de a 3x: −3 + 2 = −1.') },
        ],
      },
    ],
    check: { math: '8 = 3(3) − 1', why: L('The other point, (3, 8), is on the line too.', 'El otro punto, (3, 8), también está en la recta.') },
    answer: L('m = 3, and the line is y = 3x − 1.', 'm = 3, y la recta es y = 3x − 1.'),
  },
]
const FORMS_FIGURE: Lesson['figure'] = {
  scene: { ...ANCHOR, fns: [{ f: line(4, -5), label: 'y = 4x − 5' }], stairs: { x: 2, y: 3, run: 1, rise: 4, count: 1 },
    points: [{ x: 2, y: 3, label: '(2, 3)', tone: 'accent2' }, { x: 0, y: -5, label: '(0, −5)', tone: 'accent' }, { x: 1.25, y: 0, label: '(1.25, 0)', tone: 'accent' }] },
  caption: L('The line through (2, 3) with slope 4 rises 4 for each 1 across. y − 3 = 4(x − 2), y = 4x − 5 and 4x − y = 5 all describe it.', 'La recta que pasa por (2, 3) con pendiente 4 sube 4 por cada 1 de avance. y − 3 = 4(x − 2), y = 4x − 5 y 4x − y = 5 la describen.'),
}

// 8.3 Absolute Value
const CENTRE = L('centre', 'centro')
const AROUND_3: NumberLine = { kind: 'numberline', min: -4, max: 10 }
const BAG: NumberLine = { kind: 'numberline', min: 490, max: 510, points: [{ v: 500, label: CENTRE }] }
const AROUND_MINUS_1: NumberLine = { kind: 'numberline', min: -8, max: 6 }

const ABS_EXAMPLES: Lesson['examples'] = [
  {
    title: L('Solve |x − 3| = 5', 'Resuelve |x − 3| = 5'),
    start: '|x − 3| = 5',
    scene: { ...AROUND_3, points: [{ v: 3, label: CENTRE }] },
    steps: [
      {
        op: 'split', do: L('Split: x − 3 is 5 or −5', 'Separa: x − 3 vale 5 o −5'), math: 'x − 3 = 5 | x − 3 = −5',
        why: L('Two numbers have absolute value 5: 5 and −5.', 'Dos números tienen valor absoluto 5: 5 y −5.'),
        scene: { ...AROUND_3, points: [{ v: 3 }], hops: [{ from: 3, to: 8, label: '+5' }, { from: 3, to: -2, label: '−5' }] },
        alts: [
          { do: L('Drop the bars: x − 3 = 5', 'Quita las barras: x − 3 = 5'), why: L('That finds only one answer. −5 has absolute value 5 too.', 'Así solo sale una respuesta. −5 también tiene valor absoluto 5.') },
          { do: L('Write x − 3 = 5 or x + 3 = −5', 'Escribe x − 3 = 5 o x + 3 = −5'), why: L('Only the right side changes sign; the inside, x − 3, stays as it is.', 'Solo cambia de signo el lado derecho; lo de dentro, x − 3, queda igual.') },
        ],
      },
      {
        op: 'both', do: L('Add 3 in each case', 'Suma 3 en cada caso'), sym: '+3', focus: '− 3', math: 'x = 8 | x = −2',
        why: L('5 + 3 = 8 and −5 + 3 = −2: the two numbers 5 away from 3.', '5 + 3 = 8 y −5 + 3 = −2: los dos números a 5 de distancia de 3.'),
        scene: { ...AROUND_3, points: [{ v: 3 }, { v: -2, tone: 'good' }, { v: 8, tone: 'good' }],
          hops: [{ from: 3, to: 8, label: '+5' }, { from: 3, to: -2, label: '−5' }] },
        alts: [
          { do: L('Write x = 8 or x = −8', 'Escribe x = 8 o x = −8'), why: L('The second case is −5 + 3, which is −2. The two answers are not always opposites.', 'El segundo caso es −5 + 3, que es −2. Las dos respuestas no siempre son opuestas.') },
          { do: L('Subtract 3 in each case: x = 2 or x = −8', 'Resta 3 en cada caso: x = 2 o x = −8'),
            why: L('Undo − 3 by adding 3 to both sides: 5 + 3 = 8 and −5 + 3 = −2.', 'Deshaz − 3 sumando 3 a ambos lados: 5 + 3 = 8 y −5 + 3 = −2.') },
        ],
      },
    ],
    check: { math: '|8 − 3| = 5, |−2 − 3| = 5', why: L('Both are 5 away from 3.', 'Los dos están a 5 de distancia de 3.') },
    answer: L('x = 8 or x = −2', 'x = 8 o x = −2'),
  },
  {
    title: L('A 500 g bag may be off by 5 g: solve |w − 500| ≤ 5', 'Una bolsa de 500 g puede desviarse 5 g: resuelve |w − 500| ≤ 5'),
    start: '|w − 500| ≤ 5',
    scene: BAG,
    steps: [
      {
        op: 'rewrite', do: L('Within 5 of 500: w − 500 is between −5 and 5', 'A 5 o menos de 500: w − 500 está entre −5 y 5'), math: '−5 ≤ w − 500 ≤ 5',
        why: L('A distance of at most 5 allows any gap from −5 to 5, both limits at once.', 'Una distancia de 5 como máximo permite cualquier diferencia de −5 a 5, con los dos límites a la vez.'),
        scene: { ...BAG, spans: [{ from: 495, to: 500, label: '5' }, { from: 500, to: 505, label: '5' }] },
        alts: [
          { do: L('Write w − 500 ≤ 5 or w − 500 ≤ −5', 'Escribe w − 500 ≤ 5 o w − 500 ≤ −5'),
            why: L('The lower limit points the other way, w − 500 ≥ −5, and both limits hold at once.', 'El límite inferior va al revés, w − 500 ≥ −5, y los dos límites se cumplen a la vez.') },
          { do: L('Write w − 500 ≤ −5 or w − 500 ≥ 5', 'Escribe w − 500 ≤ −5 o w − 500 ≥ 5'),
            why: L('Those are the outer rays for ≥ 5. Here ≤ 5 means within 5 of 500, so w − 500 stays between −5 and 5.', 'Esas son las semirrectas exteriores para ≥ 5. Aquí ≤ 5 significa a 5 o menos de 500, así que w − 500 queda entre −5 y 5.') },
        ],
      },
      {
        op: 'both', do: L('Add 500 to all three parts', 'Suma 500 a las tres partes'), sym: '+500', focus: '− 500', math: '495 ≤ w ≤ 505',
        why: L('Adding the same number everywhere keeps the inequality true.', 'Sumar el mismo número en todas partes mantiene la desigualdad.'),
        scene: { ...BAG, shade: [{ from: 495, to: 505 }], points: [{ v: 495, tone: 'good' }, { v: 500, label: CENTRE }, { v: 505, tone: 'good' }] },
        alts: [
          { do: L('Add 500 to the middle only', 'Suma 500 solo a la parte del medio'), why: L('All three parts must change together, or the limits no longer fit w.', 'Las tres partes deben cambiar juntas, o los límites dejan de corresponder a w.') },
          { do: L('Add 500 to the middle and right only: −5 ≤ w ≤ 505', 'Suma 500 solo al medio y a la derecha: −5 ≤ w ≤ 505'),
            why: L('The left bound −5 must increase by 500 as well: −5 + 500 = 495.', 'El límite izquierdo −5 también debe subir 500: −5 + 500 = 495.') },
        ],
      },
    ],
    check: { math: '|495 − 500| = 5, |505 − 500| = 5', why: L('The ends are exactly 5 g from 500, and ≤ includes them.', 'Los extremos están justo a 5 g de 500, y ≤ los incluye.') },
    answer: L('495 ≤ w ≤ 505: the bag weighs from 495 g to 505 g.', '495 ≤ w ≤ 505: la bolsa pesa de 495 g a 505 g.'),
  },
  {
    title: L('Solve 2|x + 1| − 4 = 6', 'Resuelve 2|x + 1| − 4 = 6'),
    start: '2|x + 1| − 4 = 6',
    scene: AROUND_MINUS_1,
    steps: [
      {
        op: 'both', do: L('Add 4 to both sides', 'Suma 4 a ambos lados'), sym: '+4', focus: '− 4', math: '2|x + 1| = 10',
        why: L('Get the absolute value alone before splitting, so undo − 4 first.', 'Deja solo el valor absoluto antes de separar, así que deshaz primero el − 4.'),
        alts: [
          { do: L('Split now: 2(x + 1) − 4 = 6 or 2(x + 1) − 4 = −6', 'Separa ya: 2(x + 1) − 4 = 6 o 2(x + 1) − 4 = −6'),
            why: L('Splitting only works once the absolute value is alone. Here the −6 case gives x = −2, which does not check.', 'Separar solo funciona cuando el valor absoluto está solo. Aquí el caso −6 da x = −2, que no cumple la ecuación.') },
          { do: L('Subtract 4 from 6 to get 2|x + 1| = 2', 'Resta 4 a 6 para obtener 2|x + 1| = 2'),
            why: L('To undo − 4, add 4 to both sides: 6 + 4 = 10.', 'Para deshacer − 4, suma 4 a ambos lados: 6 + 4 = 10.') },
        ],
      },
      {
        op: 'both', do: L('Divide both sides by 2', 'Divide ambos lados entre 2'), sym: '÷2', focus: '2|x + 1|', math: '|x + 1| = 5',
        why: L('The 2 multiplies the absolute value, so divide it away. Now it reads: x is 5 away from −1.', 'El 2 multiplica al valor absoluto, así que se quita dividiendo. Ahora dice: x está a 5 de distancia de −1.'),
        scene: { ...AROUND_MINUS_1, points: [{ v: -1, label: CENTRE }] },
        alts: [
          { do: L('Subtract 2 from both sides', 'Resta 2 a ambos lados'), why: L('2|x + 1| is 2 times |x + 1|; subtracting 2 does not undo multiplying.', '2|x + 1| es 2 por |x + 1|; restar 2 no deshace una multiplicación.') },
          { do: L('Distribute 2 inside the bars: |2x + 1| = 10', 'Distribuye el 2 dentro de las barras: |2x + 1| = 10'),
            why: L('That forgot to multiply the 1 by 2, changing the equation. Dividing both sides by 2 is cleaner and keeps |x + 1| = 5.', 'Eso olvidó multiplicar el 1 por 2, cambiando la ecuación. Dividir ambos lados entre 2 es más limpio y deja |x + 1| = 5.') },
        ],
      },
      {
        op: 'split', do: L('Split: x + 1 is 5 or −5', 'Separa: x + 1 vale 5 o −5'), math: 'x + 1 = 5 | x + 1 = −5',
        why: L('Now the absolute value is alone, and both 5 and −5 have absolute value 5.', 'Ahora el valor absoluto está solo, y tanto 5 como −5 tienen valor absoluto 5.'),
        scene: { ...AROUND_MINUS_1, points: [{ v: -1 }], hops: [{ from: -1, to: 4, label: '+5' }, { from: -1, to: -6, label: '−5' }] },
        alts: [
          { do: L('Solve only x + 1 = 5', 'Resuelve solo x + 1 = 5'), why: L('That misses x = −6. −5 has absolute value 5 too.', 'Así se pierde x = −6. −5 también tiene valor absoluto 5.') },
          { do: L('Flip the inside sign too: x + 1 = 5 or x − 1 = −5', 'Cambia también el signo interior: x + 1 = 5 o x − 1 = −5'),
            why: L('Keep the expression inside the bars, x + 1, unchanged in both cases; only the right side becomes +5 and −5.', 'Mantén la expresión dentro de las barras, x + 1, igual en los dos casos; solo el lado derecho pasa a +5 y −5.') },
        ],
      },
      {
        op: 'both', do: L('Subtract 1 in each case', 'Resta 1 en cada caso'), sym: '−1', focus: '+ 1', math: 'x = 4 | x = −6',
        why: L('These are the two numbers 5 away from −1.', 'Son los dos números a 5 de distancia de −1.'),
        scene: { ...AROUND_MINUS_1, points: [{ v: -1 }, { v: -6, tone: 'good' }, { v: 4, tone: 'good' }],
          hops: [{ from: -1, to: 4, label: '+5' }, { from: -1, to: -6, label: '−5' }] },
        alts: [
          { do: L('Write x = 4 or x = −4', 'Escribe x = 4 o x = −4'), why: L('−5 − 1 is −6: subtract 1 in both cases.', '−5 − 1 es −6: resta 1 en los dos casos.') },
          { do: L('Add 1 in each case: x = 6 or x = −4', 'Suma 1 en cada caso: x = 6 o x = −4'),
            why: L('Undo + 1 by subtracting 1 from both sides: 5 − 1 = 4 and −5 − 1 = −6.', 'Deshaz + 1 restando 1 a ambos lados: 5 − 1 = 4 y −5 − 1 = −6.') },
        ],
      },
    ],
    check: { math: '2|4 + 1| − 4 = 6, 2|−6 + 1| − 4 = 6', why: L('Both make the left side 2(5) − 4 = 6.', 'Las dos hacen que el lado izquierdo valga 2(5) − 4 = 6.') },
    answer: L('x = 4 or x = −6', 'x = 4 o x = −6'),
  },
]
const ABS_FIGURE: Lesson['figure'] = {
  scene: { ...AROUND_3, points: [{ v: 3 }, { v: -2, tone: 'good' }, { v: 8, tone: 'good' }], hops: [{ from: 3, to: 8, label: '5' }, { from: 3, to: -2, label: '5' }] },
  caption: L('|x − 3| = 5 asks for the numbers 5 away from 3. Step 5 to the right and 5 to the left: x = 8 or x = −2.', '|x − 3| = 5 pide los números que están a 5 de distancia de 3. Avanza 5 a la derecha y 5 a la izquierda: x = 8 o x = −2.'),
}

// 8.4 Systems of Linear Inequalities
const OVERLAP: Plane = { kind: 'plane', x: [-2, 6], y: [-1, 8],
  fns: [{ f: line(1, 2), dashed: true, label: 'y = x + 2' }, { f: line(-1, 6), label: 'y = −x + 6' }],
  shade: [{ f: line(1, 2), side: 'above' }, { f: line(-1, 6), side: 'below' }] }
const HALF: Plane = { kind: 'plane', x: [-2, 6], y: [-2, 6] }
const PLAN: Plane = { kind: 'plane', x: [-2, 22], y: [-2, 22],
  fns: [{ f: line(-4 / 3, 20), label: '20x + 15y = 300' }, { f: line(-1, 20), label: 'x + y = 20', from: 0 }],
  shade: [{ f: line(-4 / 3, 20), side: 'above' }, { f: line(-1, 20), side: 'below' }] }

const REGION_EXAMPLES: Lesson['examples'] = [
  {
    title: L('Is (1, 4) in both y > x + 2 and y ≤ −x + 6?', '¿Está (1, 4) en y > x + 2 y también en y ≤ −x + 6?'),
    start: 'y > x + 2, y ≤ −x + 6',
    scene: OVERLAP,
    steps: [
      {
        op: 'substitute', do: L('Put x = 1 and y = 4 into both', 'Pon x = 1 e y = 4 en las dos'), math: '4 > 1 + 2, 4 ≤ −1 + 6',
        why: L('A point solves the system only if it makes every inequality true.', 'Un punto resuelve el sistema solo si cumple todas las desigualdades.'),
        alts: [
          { do: L('Put x = 4 and y = 1 into both', 'Pon x = 4 e y = 1 en las dos'), why: L('In (1, 4), x comes first: x = 1 and y = 4.', 'En (1, 4), x va primero: x = 1 e y = 4.') },
          { do: L('Check only the first inequality: 4 > 1 + 2', 'Comprueba solo la primera desigualdad: 4 > 1 + 2'),
            why: L('A system requires both inequalities to hold at once. You must test (1, 4) in y ≤ −x + 6 too.', 'Un sistema exige que se cumplan ambas desigualdades a la vez. Debes probar (1, 4) también en y ≤ −x + 6.') },
        ],
      },
      {
        op: 'evaluate', do: L('Work out each right side', 'Calcula cada lado derecho'), math: '4 > 3, 4 ≤ 5',
        why: L('4 > 3 is true, and 4 ≤ 5 is true.', '4 > 3 es verdad, y 4 ≤ 5 también.'),
        alts: [
          { do: L('Check only the first: 4 > 3, so yes', 'Comprueba solo la primera: 4 > 3, así que sí'), why: L('One true inequality is not enough. The point must pass both.', 'Una desigualdad cierta no basta. El punto tiene que cumplir las dos.') },
          { do: L('Compute −1 + 6 as −7 and reject (1, 4)', 'Calcula −1 + 6 como −7 y rechaza (1, 4)'),
            why: L('−1 + 6 = 5, not −7. Since 4 ≤ 5 is true, (1, 4) passes the second inequality.', '−1 + 6 = 5, no −7. Como 4 ≤ 5 es verdad, (1, 4) cumple la segunda desigualdad.') },
        ],
      },
      {
        op: 'graph', do: L('Plot (1, 4)', 'Ubica (1, 4)'), math: '(1, 4)',
        why: L('It sits above the dashed line and below the solid one, where the two shadings overlap.', 'Queda por encima de la recta discontinua y por debajo de la continua, donde se superponen los dos sombreados.'),
        scene: { ...OVERLAP, points: [{ x: 1, y: 4, label: '(1, 4)', tone: 'good' }] },
        alts: [
          { do: L('Shade below the dashed line y = x + 2', 'Sombrea por debajo de la recta discontinua y = x + 2'), why: L('y > x + 2 means y-values above the line, so its shading goes above.', 'y > x + 2 significa valores de y por encima de la recta, así que su sombreado va arriba.') },
          { do: L('Shade above the solid line y = −x + 6', 'Sombrea por encima de la recta continua y = −x + 6'),
            why: L('y ≤ −x + 6 uses ≤, so its solutions sit on or below the line, not above it.', 'y ≤ −x + 6 usa ≤, así que sus soluciones están sobre la recta o por debajo, no encima.') },
        ],
      },
    ],
    check: { math: '4 − 1 > 2, 1 + 4 ≤ 6', why: L('Rearranged, the conditions say y − x > 2 and x + y ≤ 6. For (1, 4), 3 > 2 and 5 ≤ 6.', 'Reordenadas, las condiciones dicen y − x > 2 y x + y ≤ 6. Para (1, 4), 3 > 2 y 5 ≤ 6.') },
    answer: L('Yes: (1, 4) makes both true, so it is in the overlap.', 'Sí: (1, 4) cumple las dos, así que está en la zona común.'),
  },
  {
    title: L('Graph y ≤ −x + 4 with a test point', 'Grafica y ≤ −x + 4 con un punto de prueba'),
    start: 'y ≤ −x + 4',
    scene: HALF,
    steps: [
      {
        op: 'graph', do: L('Draw the boundary y = −x + 4 as a solid line', 'Traza la frontera y = −x + 4 con línea continua'), math: 'y = −x + 4',
        why: L('≤ includes equal, so the points on the line count and the line is solid.', '≤ incluye la igualdad, así que los puntos de la recta cuentan y la línea es continua.'),
        scene: { ...HALF, fns: [{ f: line(-1, 4), label: 'y = −x + 4' }] },
        alts: [
          { do: L('Draw it dashed', 'Trázala discontinua'), why: L('Dashed is for < and >. With ≤ the line itself is part of the answer.', 'La discontinua es para < y >. Con ≤ la recta misma es parte de la respuesta.') },
          { do: L('Draw the line sloping upward with slope +1', 'Traza la recta subiendo con pendiente +1'),
            why: L('In y = −x + 4, the slope is −1, so the line goes down 1 unit for every 1 unit right.', 'En y = −x + 4, la pendiente es −1, así que la recta baja 1 unidad por cada 1 unidad a la derecha.') },
        ],
      },
      {
        op: 'substitute', do: L('Test the point (0, 0)', 'Prueba el punto (0, 0)'), math: '0 ≤ 4',
        why: L('(0, 0) is not on the line, and 0 ≤ 0 + 4 is true.', '(0, 0) no está en la recta, y 0 ≤ 0 + 4 es verdad.'),
        scene: { ...HALF, fns: [{ f: line(-1, 4), label: 'y = −x + 4' }], points: [{ x: 0, y: 0, label: '(0, 0)', tone: 'accent2' }] },
        alts: [
          { do: L('Test a point on the line, like (4, 0)', 'Prueba un punto de la recta, como (4, 0)'), why: L('A point on the boundary always gives an equality, so it cannot tell you which side to shade.', 'Un punto de la frontera siempre da una igualdad, así que no te dice qué lado sombrear.') },
          { do: L('Plug in (0, 0) and write 0 ≤ 0', 'Sustituye (0, 0) y escribe 0 ≤ 0'),
            why: L('Keep the + 4 on the right side: when x = 0, the right side equals 0 + 4 = 4, giving 0 ≤ 4.', 'Conserva el + 4 en el lado derecho: cuando x = 0, el lado derecho vale 0 + 4 = 4, lo que da 0 ≤ 4.') },
        ],
      },
      {
        op: 'graph', do: L('Shade the side with (0, 0): below the line', 'Sombrea el lado de (0, 0): por debajo de la recta'), math: 'y ≤ −x + 4',
        why: L('(0, 0) is a solution, so every point on its side of the line is too.', '(0, 0) es solución, así que todos los puntos de su lado de la recta también lo son.'),
        scene: { ...HALF, fns: [{ f: line(-1, 4), label: 'y = −x + 4' }], shade: [{ f: line(-1, 4), side: 'below' }], points: [{ x: 0, y: 0, label: '(0, 0)', tone: 'good' }] },
        alts: [
          { do: L('Shade above the line', 'Sombrea por encima de la recta'), why: L('(0, 0) passed the test and it lies below the line, so shade below.', '(0, 0) pasó la prueba y está por debajo de la recta, así que sombrea abajo.') },
          { do: L('Shade above because the slope −1 is negative', 'Sombrea arriba porque la pendiente −1 es negativa'),
            why: L('A negative slope does not flip the shading. Since y ≤ −x + 4 and (0, 0) works, shade below the line.', 'Una pendiente negativa no cambia el lado sombreado. Como y ≤ −x + 4 y (0, 0) cumple, sombrea abajo.') },
        ],
      },
    ],
    check: { math: '1 ≤ −2 + 4', why: L('(2, 1) is in the shading, and 1 ≤ 2 is true.', '(2, 1) está en la zona sombreada, y 1 ≤ 2 es verdad.') },
    answer: L('A solid line y = −x + 4 with the region below it shaded.', 'Una recta continua y = −x + 4 con la región de abajo sombreada.'),
  },
  {
    title: L('Tutoring and café hours: at least $300 in at most 20 hours', 'Horas de tutoría y de cafetería: al menos $300 en 20 horas como máximo'),
    start: '20x + 15y ≥ 300, x + y ≤ 20',
    scene: PLAN,
    steps: [
      {
        op: 'substitute', do: L('Test the plan of 10 hours tutoring and 8 at the café', 'Prueba el plan de 10 horas de tutoría y 8 en la cafetería'), math: '200 + 120 ≥ 300, 10 + 8 ≤ 20',
        why: L('x is tutoring hours at $20 and y is café hours at $15, so the pay is 20(10) + 15(8).', 'x son las horas de tutoría a $20 e y las de cafetería a $15, así que el pago es 20(10) + 15(8).'),
        alts: [
          { do: L('Put x = 8 and y = 10', 'Pon x = 8 e y = 10'), why: L('x counts tutoring hours, so x = 10. Swapping them changes the pay.', 'x cuenta las horas de tutoría, así que x = 10. Intercambiarlas cambia el pago.') },
          { do: L('Test only the pay inequality: 20(10) + 15(8) ≥ 300', 'Prueba solo la desigualdad del pago: 20(10) + 15(8) ≥ 300'),
            why: L('A valid plan must meet both limits. Always check total hours x + y ≤ 20 as well.', 'Un plan válido debe cumplir los dos límites. Revisa siempre también las horas totales x + y ≤ 20.') },
        ],
      },
      {
        op: 'evaluate', do: L('Work out the pay and the hours', 'Calcula el pago y las horas'), math: '320 ≥ 300, 18 ≤ 20',
        why: L('200 + 120 = 320 dollars in 18 hours: both are true.', '200 + 120 = 320 dólares en 18 horas: las dos son verdad.'),
        alts: [
          { do: L('Pay $35 an hour for all 18 hours', 'Paga $35 la hora por las 18 horas'), why: L('The jobs pay different rates. Each rate multiplies its own hours.', 'Los trabajos pagan tarifas distintas. Cada tarifa multiplica sus propias horas.') },
          { do: L('Reject the plan because 320 is not equal to 300', 'Rechaza el plan porque 320 no es igual a 300'),
            why: L('≥ 300 means at least $300, so earning $320 satisfies the goal.', '≥ 300 significa al menos $300, así que ganar $320 cumple la meta.') },
        ],
      },
      {
        op: 'graph', do: L('Plot (10, 8)', 'Ubica (10, 8)'), math: '(10, 8)',
        why: L('It lies above the pay line and below the hours line, inside the overlap.', 'Queda por encima de la recta del pago y por debajo de la de las horas, dentro de la zona común.'),
        scene: { ...PLAN, points: [{ x: 10, y: 8, label: '(10, 8)', tone: 'good' }] },
        alts: [
          { do: L('Shade below 20x + 15y = 300', 'Sombrea por debajo de 20x + 15y = 300'), why: L('At least $300 means more pay, the side away from (0, 0): above the line.', 'Al menos $300 significa más pago, el lado lejos de (0, 0): por encima de la recta.') },
          { do: L('Shade above x + y = 20', 'Sombrea por encima de x + y = 20'),
            why: L('x + y ≤ 20 means at most 20 total hours, so shade below the line toward (0, 0).', 'x + y ≤ 20 significa como máximo 20 horas totales, así que sombrea debajo de la recta hacia (0, 0).') },
        ],
      },
    ],
    check: { math: '320 − 300 = 20, 20 − 18 = 2', why: L('The plan earns $20 more than the goal, with 2 hours to spare.', 'El plan gana $20 más que la meta, y sobran 2 horas.') },
    answer: L('Yes: 10 hours of tutoring and 8 at the café earn $320 in 18 hours.', 'Sí: 10 horas de tutoría y 8 en la cafetería dan $320 en 18 horas.'),
  },
]
const REGION_FIGURE: Lesson['figure'] = {
  scene: { ...OVERLAP, points: [{ x: 1, y: 4, label: '(1, 4)', tone: 'good' }] },
  caption: L('y > x + 2 is shaded above a dashed line and y ≤ −x + 6 below a solid one. Where the shadings overlap both are true, and the test point (1, 4) sits there.', 'y > x + 2 se sombrea por encima de una recta discontinua, e y ≤ −x + 6 por debajo de una continua. Donde se superponen los sombreados se cumplen las dos, y el punto de prueba (1, 4) está ahí.'),
}

// 8.5 Lines of Best Fit
const STUDY_FIT = line(6, 52), DRINKS_FIT = line(-3, 90)
// Zoomed in (y from 60) so the residual of 3 is long enough to see beside the dots.
const STUDY: Plane = { kind: 'plane', x: [1, 9], y: [60, 100], fns: [{ f: STUDY_FIT, label: 'y = 6x + 52' }],
  points: [[2, 66], [3, 68], [4, 78], [5, 85], [6, 86], [7, 96], [8, 98]].map(([x, y]) => ({ x, y })) }
const DRINKS: Plane = { kind: 'plane', x: [0, 30], y: [0, 100], fns: [{ f: DRINKS_FIT, label: 'y = −3x + 90' }],
  points: [[5, 77], [10, 58], [12, 57], [16, 41], [18, 34], [20, 32], [25, 13], [28, 8]].map(([x, y]) => ({ x, y })) }
const DAY = { x: 22, y: 18, label: '(22, 18)', tone: 'accent2' as const }
const STUDY_RESIDUAL: Plane = { ...STUDY, segments: [{ from: [5, 82], to: [5, 85], tone: 'ink' }] }

const FIT_EXAMPLES: Lesson['examples'] = [
  {
    title: L('Hours of practice and test score: the line y = 6x + 52', 'Horas de práctica y nota: la recta y = 6x + 52'),
    start: 'y = 6x + 52',
    scene: STUDY,
    steps: [
      {
        op: 'substitute', do: L('Predict for 5 hours: put x = 5', 'Predice para 5 horas: pon x = 5'), focus: '6x', math: 'y = 6(5) + 52',
        why: L('x is the hours of practice, so the line\'s y at x = 5 is the predicted score.', 'x son las horas de práctica, así que la y de la recta en x = 5 es la nota predicha.'),
        alts: [
          { do: L('Put y = 5', 'Pon y = 5'), why: L('5 is the number of hours, which is x. y is the score the line predicts.', '5 es el número de horas, que es x. y es la nota que predice la recta.') },
          { do: L('Use the actual score 85 directly as the prediction', 'Usa la nota real 85 directo como la predicción'),
            why: L('85 is the observed score, not the line prediction. Plug x = 5 into y = 6x + 52 to get what the line predicts.', '85 es la nota observada, no la predicción de la recta. Sustituye x = 5 en y = 6x + 52 para hallar lo que predice la recta.') },
        ],
      },
      {
        op: 'evaluate', do: L('Work it out', 'Calcula'), focus: '6(5) + 52', math: 'y = 82',
        why: L('6(5) = 30, and 30 + 52 = 82.', '6(5) = 30, y 30 + 52 = 82.'),
        scene: { ...STUDY, trace: { f: STUDY_FIT, x: 5 }, points: [...(STUDY.points ?? []), { x: 5, y: 82, label: '(5, 82)', hollow: true, tone: 'accent2' }] },
        alts: [
          { do: L('Work out 6(5 + 52)', 'Calcula 6(5 + 52)'), why: L('Multiply 5 by 6 first, then add 52.', 'Primero multiplica 5 por 6 y después suma 52.') },
          { do: L('Forget to add 52 and predict y = 30', 'Olvida sumar 52 y predice y = 30'),
            why: L('6(5) = 30 is only the gain from 5 hours. Add the starting value 52: 30 + 52 = 82.', '6(5) = 30 es solo la subida de 5 horas. Suma el valor inicial 52: 30 + 52 = 82.') },
        ],
      },
      {
        op: 'evaluate', do: L('Residual: actual minus predicted', 'Residuo: real menos predicho'), math: '85 − 82 = 3',
        why: L('The student practised 5 hours and scored 85, so the point sits 3 above the line.', 'El estudiante practicó 5 horas y sacó 85, así que el punto queda 3 por encima de la recta.'),
        scene: STUDY_RESIDUAL,
        alts: [
          { do: L('Work out 82 − 85 = −3', 'Calcula 82 − 85 = −3'), why: L('A residual is actual minus predicted. A point above the line has a positive residual.', 'Un residuo es real menos predicho. Un punto por encima de la recta tiene residuo positivo.') },
          { do: L('Add actual and predicted: 85 + 82 = 167', 'Suma real y predicho: 85 + 82 = 167'),
            why: L('A residual is the vertical gap between actual and predicted, found by subtracting: 85 − 82 = 3.', 'Un residuo es la diferencia vertical entre real y predicho, que se halla restando: 85 − 82 = 3.') },
        ],
      },
    ],
    check: { math: '82 + 3 = 85', why: L('The prediction plus the residual gives back the actual score.', 'La predicción más el residuo devuelve la nota real.') },
    answer: L('The line predicts 82. The actual score, 85, is 3 above it: a residual of 3.', 'La recta predice 82. La nota real, 85, está 3 por encima: un residuo de 3.'),
  },
  {
    title: L('Reading a trend: hot drinks on warm days', 'Leer una tendencia: bebidas calientes en días cálidos'),
    start: 'y = −3x + 90',
    scene: DRINKS,
    steps: [
      {
        op: 'rewrite', do: L('Read the slope', 'Lee la pendiente'), focus: '−3x', math: 'm = −3',
        why: L('x is the day\'s temperature in °C and y the hot drinks a café sells. The number times x is the slope.', 'x es la temperatura del día en °C e y las bebidas calientes que vende una cafetería. El número que multiplica a x es la pendiente.'),
        alts: [
          { do: L('Read the slope as 90', 'Lee la pendiente como 90'), why: L('90 is the value at x = 0. The slope is the number multiplying x.', '90 es el valor en x = 0. La pendiente es el número que multiplica a x.') },
          { do: L('Drop the minus sign and read m = 3', 'Quita el signo menos y lee m = 3'),
            why: L('Keep the sign attached to the coefficient of x: −3x has slope m = −3, not 3.', 'Conserva el signo unido al coeficiente de x: −3x tiene pendiente m = −3, no 3.') },
        ],
      },
      {
        op: 'rewrite', do: L('Read the sign: the trend goes down', 'Lee el signo: la tendencia baja'), math: 'm < 0',
        why: L('A negative slope means a downward trend: on warmer days the café sells fewer hot drinks.', 'Una pendiente negativa significa una tendencia a la baja: en los días más cálidos la cafetería vende menos bebidas calientes.'),
        alts: [
          { do: L('Call it an upward trend: the numbers are big', 'Di que la tendencia sube: los números son grandes'), why: L('90 says where the line starts. The minus sign on the slope says it goes down.', '90 dice dónde empieza la recta. El signo menos de la pendiente dice que baja.') },
          { do: L('Say there is no trend because points do not sit on the line', 'Di que no hay tendencia porque los puntos no caen sobre la recta'),
            why: L('Real data points almost never sit exactly on a line. Here they cluster closely along a downward path.', 'Los puntos reales casi nunca caen exactos sobre una recta. Aquí se agrupan cerca de una trayectoria descendente.') },
        ],
      },
      {
        op: 'evaluate', do: L('Put it in numbers: 10 °C warmer', 'Ponlo en números: 10 °C más'), math: '−3(10) = −30',
        why: L('Along the line, each 10 °C warmer means about 30 fewer hot drinks.', 'Sobre la recta, cada 10 °C más significa unas 30 bebidas calientes menos.'),
        scene: { ...DRINKS, stairs: { x: 10, y: 60, run: 10, rise: -30, count: 1 } },
        alts: [
          { do: L('Say 30 more drinks', 'Di que son 30 bebidas más'), why: L('The slope is negative, so the change is down: 30 fewer.', 'La pendiente es negativa, así que el cambio es hacia abajo: 30 menos.') },
          { do: L('Add 90 to the change: −3(10) + 90 = 60 fewer drinks', 'Suma 90 al cambio: −3(10) + 90 = 60 bebidas menos'),
            why: L('90 is the predicted sales at 0 °C, not part of the change. A 10 °C rise changes sales by −3(10) = −30 drinks.', '90 son las ventas predichas a 0 °C, no parte del cambio. Subir 10 °C cambia las ventas en −3(10) = −30 bebidas.') },
        ],
      },
    ],
    check: { math: '30 − 60 = −30', why: L('The line gives −3(10) + 90 = 60 drinks at 10 °C and −3(20) + 90 = 30 at 20 °C: 30 fewer.', 'La recta da −3(10) + 90 = 60 bebidas a 10 °C y −3(20) + 90 = 30 a 20 °C: 30 menos.') },
    answer: L('A downward trend: about 3 fewer hot drinks for each degree warmer.', 'Una tendencia a la baja: unas 3 bebidas calientes menos por cada grado más.'),
  },
  {
    title: L('A point below the line: a negative residual', 'Un punto por debajo de la recta: un residuo negativo'),
    start: 'y = −3x + 90',
    scene: { ...DRINKS, points: [...(DRINKS.points ?? []), DAY] },
    steps: [
      {
        op: 'substitute', do: L('Predict for a 22 °C day', 'Predice para un día de 22 °C'), focus: '−3x', math: 'y = −3(22) + 90',
        why: L('On a 22 °C day the café sold 18 hot drinks. First find what the line predicts.', 'Un día de 22 °C la cafetería vendió 18 bebidas calientes. Primero halla lo que predice la recta.'),
        alts: [
          { do: L('Put y = 22', 'Pon y = 22'), why: L('The temperature is x. y is the number of drinks the line predicts.', 'La temperatura es x. y es el número de bebidas que predice la recta.') },
          { do: L('Plug x = 18 into the line instead', 'Sustituye x = 18 en la recta en su lugar'),
            why: L('18 is the actual number of drinks (y). The input temperature is x = 22.', '18 es el número real de bebidas (y). La temperatura de entrada es x = 22.') },
        ],
      },
      {
        op: 'evaluate', do: L('Work it out', 'Calcula'), focus: '−3(22) + 90', math: 'y = 24',
        why: L('−3(22) = −66, and −66 + 90 = 24.', '−3(22) = −66, y −66 + 90 = 24.'),
        scene: { ...DRINKS, trace: { f: DRINKS_FIT, x: 22 }, points: [...(DRINKS.points ?? []), DAY, { x: 22, y: 24, label: '(22, 24)', hollow: true, tone: 'accent2' }] },
        alts: [
          { do: L('Write −3(22) = 66', 'Escribe −3(22) = 66'), why: L('A negative times a positive is negative: −3(22) = −66.', 'Negativo por positivo da negativo: −3(22) = −66.') },
          { do: L('Subtract 90 from 66 to get −24', 'Resta 90 a 66 para obtener −24'),
            why: L('Since 90 is larger than 66, −66 + 90 = 24 is positive, not −24.', 'Como 90 es mayor que 66, −66 + 90 = 24 es positivo, no −24.') },
        ],
      },
      {
        op: 'evaluate', do: L('Residual: actual minus predicted', 'Residuo: real menos predicho'), math: '18 − 24 = −6',
        why: L('The café sold 6 fewer than the line predicts, so the point is 6 below the line.', 'La cafetería vendió 6 menos de lo que predice la recta, así que el punto está 6 por debajo.'),
        scene: { ...DRINKS, residuals: DRINKS_FIT, segments: [{ from: [22, 24], to: [22, 18], tone: 'bad' }],
          points: [...(DRINKS.points ?? []), DAY, { x: 22, y: 24, hollow: true, tone: 'accent2' }] },
        alts: [
          { do: L('Call the residual 6', 'Di que el residuo es 6'), why: L('The point is below the line, so the residual is negative: 18 − 24 = −6.', 'El punto está por debajo de la recta, así que el residuo es negativo: 18 − 24 = −6.') },
          { do: L('Subtract the temperature instead: 18 − 22 = −4', 'Resta la temperatura en su lugar: 18 − 22 = −4'),
            why: L('Compare actual y (18) with predicted y (24), not with x (22): 18 − 24 = −6.', 'Compara la y real (18) con la y predicha (24), no con x (22): 18 − 24 = −6.') },
        ],
      },
    ],
    check: { math: '24 + (−6) = 18', why: L('The prediction plus the residual gives back the actual 18.', 'La predicción más el residuo devuelve el valor real, 18.') },
    answer: L('The residual is −6: that day sits 6 drinks below the line.', 'El residuo es −6: ese día queda 6 bebidas por debajo de la recta.'),
  },
]
const FIT_FIGURE: Lesson['figure'] = {
  scene: STUDY_RESIDUAL,
  caption: L('Each dot is one student. The line y = 6x + 52 follows the trend, and the short vertical segment at 5 hours is a residual: 85 − 82 = 3.', 'Cada punto es un estudiante. La recta y = 6x + 52 sigue la tendencia, y el segmento vertical corto en 5 horas es un residuo: 85 − 82 = 3.'),
}

export const U8: Unit = {
  id: 'u8',
  title: L('Linear Models, Deeper', 'Modelos lineales a fondo'),
  summary: L('Rearranging formulas, other forms of a line, absolute value, systems of inequalities and lines of best fit.', 'Despejar fórmulas, otras formas de la recta, valor absoluto, sistemas de desigualdades y rectas de mejor ajuste.'),
  lessons: [
    {
      id: '8.1', unitId: 'u8', skill: 'literal-equations', minutes: 14,
      title: L('Rearranging Formulas', 'Despejar fórmulas'),
      objective: L('Solve a formula for any one of its letters with the same inverse steps as an equation.', 'Despejar cualquier letra de una fórmula con los mismos pasos inversos que en una ecuación.'),
      teach: [
        L('A literal equation or formula links several letters — like d = rt, A = ½bh, or P = 2l + 2w. To solve for one target letter, treat every other letter like an ordinary number and apply inverse operations. Clear fractions or denominators first by multiplying both sides: in A = ½bh, multiplying by 2 gives 2A = bh, so h = 2A/b.',
          'Una ecuación literal o fórmula une varias letras, como d = rt, A = ½bh o P = 2l + 2w. Para despejar una letra objetivo, trata las demás letras como números comunes y aplica operaciones inversas. Quita fracciones o denominadores primero multiplicando ambos lados: en A = ½bh, multiplicar por 2 da 2A = bh, así que h = 2A/b.'),
        L('Multi-step formulas follow the reverse order of operations, and parentheses keep multi-term numerators and denominators intact. In y = mx + b, subtract b first (y − b = mx), then divide the whole side by m to write x = (y − b)/m. Likewise, P = 2l + 2w yields w = (P − 2l)/2, and I = Prt gives r = I/(Pt).',
          'Las fórmulas de varios pasos siguen el orden inverso de operaciones, y los paréntesis protegen numeradores y denominadores con varios términos. En y = mx + b, resta b primero (y − b = mx) y divide todo el lado entre m para escribir x = (y − b)/m. Igual, P = 2l + 2w da w = (P − 2l)/2, e I = Prt da r = I/(Pt).'),
        L('When the target letter appears twice — inside parentheses like k(x + 1) = y or in two terms like ax + bx = c — distribute or gather target terms on one side, then factor out the letter: x(a + b) = c gives x = c/(a + b). Once rearranged, formulas like C = (F − 32)/1.8 convert values fast: F = 50 gives C = (50 − 32)/1.8 = 10.',
          'Cuando la letra objetivo aparece dos veces — dentro de paréntesis como k(x + 1) = y o en dos términos como ax + bx = c — distribuye o reúne sus términos en un lado y saca factor común: x(a + b) = c da x = c/(a + b). Una vez despejadas, fórmulas como C = (F − 32)/1.8 convierten rápido: F = 50 da C = (50 − 32)/1.8 = 10.'),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'compare',
            title: L('Same inverse steps: numbers vs. letters', 'Los mismos pasos inversos: números frente a letras'),
            cols: [
              {
                heading: L('Ordinary equation (solve for x)', 'Ecuación común (despeja x)'),
                tone: 'accent',
                steps: [
                  { parts: ['2x + 6', '20'], op: '−6' },
                  { parts: ['2x', '14'], op: '÷2' },
                  { parts: ['x', '7'], badge: { tone: 'good', text: L('x isolated', 'x despejada') } },
                ],
                footer: L('Undo +6, then undo ×2.', 'Deshaz +6 y luego ×2.'),
              },
              {
                heading: L('Formula P = 2l + 2w (solve for w)', 'Fórmula P = 2l + 2w (despeja w)'),
                tone: 'accent2',
                steps: [
                  { parts: ['2w + 2l', 'P'], op: '−2l' },
                  { parts: ['2w', 'P − 2l'], op: '÷2' },
                  { parts: ['w', '(P − 2l)/2'], badge: { tone: 'good', text: L('w isolated', 'w despejada') } },
                ],
                footer: L('Undo +2l, then divide the whole side by 2.', 'Deshaz +2l y divide todo el lado entre 2.'),
              },
            ],
          },
        },
        {
          after: 2,
          graphic: {
            kind: 'ladder',
            title: L('Rearranging F = 1.8C + 32 for C', 'Despejar C en F = 1.8C + 32'),
            steps: [
              { parts: ['F', '1.8C + 32'], op: '−32', note: L('Subtract 32 from both sides first', 'Resta 32 a ambos lados primero') },
              { parts: ['F − 32', '1.8C'], op: '÷1.8', note: L('Divide the entire side F − 32 by 1.8', 'Divide todo el lado F − 32 entre 1.8') },
              { parts: ['(F − 32)/1.8', 'C'], note: L('Swap sides to read C first', 'Intercambia los lados para leer C primero') },
              { parts: ['C', '(F − 32)/1.8'], badge: { tone: 'good', text: L('Ready to reuse', 'Lista para reutilizar') } },
            ],
            check: L('Check at F = 50: C = (50 − 32)/1.8 = 18/1.8 = 10 ✓', 'Comprueba con F = 50: C = (50 − 32)/1.8 = 18/1.8 = 10 ✓'),
          },
        },
      ],
      keyPoints: [
        { label: L('Treat other letters as numbers', 'Trata otras letras como números'), text: L('You cannot combine P − 2l into a single number, so simply leave the operation written.', 'No puedes combinar P − 2l en un solo número, así que deja escrita la operación.') },
        { label: L('Reverse order of operations', 'Orden inverso de operaciones'), text: L('Undo addition or subtraction outside the target term before undoing multiplication or division.', 'Deshaz la suma o resta fuera del término objetivo antes de deshacer multiplicación o división.') },
        { label: L('Group the whole numerator', 'Agrupa todo el numerador'), text: L('Use parentheses when dividing a sum or difference: write (P − 2l)/2 and (F − 32)/1.8.', 'Usa paréntesis al dividir una suma o resta: escribe (P − 2l)/2 y (F − 32)/1.8.') },
        { label: L('Test with easy numbers', 'Comprueba con números sencillos'), text: L('Pick values that satisfy the original formula and verify your rearranged formula gives back the target value.', 'Elige valores que cumplan la fórmula original y comprueba que la despejada devuelva la letra objetivo.') },
      ],
      watchOut: L('Do not divide only one term when undoing a coefficient. In F = 1.8C + 32, dividing by 1.8 before subtracting 32 gives F/1.8 = C + 32/1.8, not C = F/1.8 − 32. Subtract 32 first, then divide the whole side: C = (F − 32)/1.8.',
        'No dividas solo un término al quitar un coeficiente. En F = 1.8C + 32, dividir entre 1.8 antes de restar 32 da F/1.8 = C + 32/1.8, no C = F/1.8 − 32. Resta 32 primero y divide todo el lado: C = (F − 32)/1.8.'),
      callout: L('Divide the whole side: (P − 2l)/2, not P − 2l/2.', 'Divide todo el lado: (P − 2l)/2, no P − 2l/2.'),
      examples: FORMULA_EXAMPLES, figure: FORMULA_FIGURE,
      interactive: {
        kind: 'balance',
        goal: L('Solve P = 2l + 2w for w on the balance. Treat P and l like numbers, and isolate w with two inverse steps.', 'Despeja w en P = 2l + 2w con la balanza. Trata P y l como números y aísla w con dos pasos inversos.'),
        hint: L('First take 2l off both pans. Then split both sides into 2 equal groups: the whole side P − 2l is divided, not just one term.', 'Primero quita 2l de ambos platillos. Después reparte cada lado en 2 grupos iguales: se divide todo el lado P − 2l, no solo un término.'),
        params: { left: ['P'], right: ['2l', '2w'], solveFor: 'w' },
      },
      quiz: quiz('8.1', 'literal-equations', [
        { q: ['Solve d = rt for r.', 'Despeja r en d = rt.'],
          choices: ['r = dt', 'r = d/t', 'r = t/d', 'r = d − t'], answer: 1,
          why: ['r is multiplied by t, so divide both sides by t: r = d/t. Multiplying or subtracting does not undo a product.', 'r está multiplicada por t, así que divide ambos lados entre t: r = d/t. Multiplicar o restar no deshace un producto.'] },
        { q: ['Solve y = x + k for x.', 'Despeja x en y = x + k.'],
          choices: ['x = y + k', 'x = k − y', 'x = y − k', 'x = y/k'], answer: 2,
          why: ['k is added to x, so subtract k from both sides: x = y − k. Check: (y − k) + k = y.', 'A x se le suma k, así que resta k a ambos lados: x = y − k. Comprobación: (y − k) + k = y.'] },
        { q: ['Solve P = 2l + 2w for l.', 'Despeja l en P = 2l + 2w.'],
          choices: ['l = (P − 2w)/2', 'l = (P − w)/2', 'l = 2P − 2w', 'l = P/(2w)'], answer: 0,
          why: ['Subtract 2w from both sides: P − 2w = 2l. Then divide the whole side by 2: l = (P − 2w)/2. The other choices subtract only w, multiply instead of divide, or divide instead of subtract.',
            'Resta 2w a ambos lados: P − 2w = 2l. Después divide todo el lado entre 2: l = (P − 2w)/2. Las otras opciones restan solo w, multiplican en vez de dividir o dividen en vez de restar.'] },
        { q: ['Solve F = 1.8C + 32 for C.', 'Despeja C en F = 1.8C + 32.'],
          choices: ['C = F/1.8 − 32', 'C = (F + 32)/1.8', 'C = 1.8(F − 32)', 'C = (F − 32)/1.8'], answer: 3,
          why: ['Undo in reverse order: subtract 32 first (F − 32 = 1.8C), then divide by 1.8. Dividing first gives F/1.8 − 32, which undoes the steps in the wrong order.',
            'Deshaz en orden inverso: primero resta 32 (F − 32 = 1.8C) y luego divide entre 1.8. Dividir primero da F/1.8 − 32, que deshace los pasos en el orden equivocado.'] },
        { q: ['With C = (F − 32)/1.8, find C when F = 50.', 'Con C = (F − 32)/1.8, halla C cuando F = 50.'],
          choices: ['18', '10', '32.4', '122'], answer: 1,
          why: ['(50 − 32)/1.8 = 18/1.8 = 10, so 50 °F is 10 °C. 18 forgets to divide, and 122 is 1.8(50) + 32, the conversion the other way.',
            '(50 − 32)/1.8 = 18/1.8 = 10, así que 50 °F son 10 °C. 18 olvida dividir, y 122 es 1.8(50) + 32, la conversión al revés.'] },
      ]),
    },
    {
      id: '8.2', unitId: 'u8', skill: 'forms-of-lines', minutes: 14,
      title: L('Point-Slope & Standard Form', 'Formas punto-pendiente y estándar'),
      objective: L('Write a line from a point and a slope, and move between slope-intercept, point-slope and standard form.', 'Escribir una recta a partir de un punto y una pendiente, y pasar entre las formas pendiente-intercepto, punto-pendiente y estándar.'),
      teach: [
        L('When you know a line’s slope m and any point (x₁, y₁) — not just the y-intercept — point-slope form writes the line directly: y − y₁ = m(x − x₁). For the line through (2, 3) with slope 4, substitute directly to get y − 3 = 4(x − 2). If you start with two points, calculate m = (y₂ − y₁) ÷ (x₂ − x₁) first, then plug in either point.',
          'Cuando conoces la pendiente m de una recta y cualquier punto (x₁, y₁) — no solo el intercepto con el eje y — la forma punto-pendiente escribe la recta al instante: y − y₁ = m(x − x₁). Para la recta por (2, 3) con pendiente 4, sustituye y obtienes y − 3 = 4(x − 2). Si tienes dos puntos, calcula primero m = (y₂ − y₁) ÷ (x₂ − x₁) y usa cualquiera de los dos.'),
        L('Point-slope form converts to slope-intercept form (y = mx + b) by distributing m and isolating y, watching double negatives carefully: through (5, −2) with slope 1/2 gives y + 2 = (1/2)(x − 5). It also makes parallel and perpendicular lines effortless: parallel lines share the same slope (m₁ = m₂), while perpendicular lines have opposite-reciprocal slopes (m₁·m₂ = −1) — so perpendicular to slope 4 through (2, 3) is y − 3 = (−1/4)(x − 2).',
          'La forma punto-pendiente pasa a pendiente-intercepto (y = mx + b) distribuyendo m y despejando y, cuidando los dobles negativos: por (5, −2) con pendiente 1/2 da y + 2 = (1/2)(x − 5). También facilita rectas paralelas y perpendiculares: las paralelas tienen igual pendiente (m₁ = m₂), mientras las perpendiculares tienen pendientes recíprocas opuestas (m₁·m₂ = −1); así, perpendicular a pendiente 4 por (2, 3) es y − 3 = (−1/4)(x − 2).'),
        L('Standard form writes both variables on one side: Ax + By = C. It unlocks three fast SAT shortcuts: setting x = 0 gives y-intercept C/B, setting y = 0 gives x-intercept C/A, and solving for y gives slope m = −A/B. For 3x + 2y = 12, those shortcuts read y-intercept 12/2 = 6 at (0, 6), x-intercept 12/3 = 4 at (4, 0), and slope m = −3/2 = −1.5 immediately.',
          'La forma estándar coloca ambas variables en un lado: Ax + By = C. Da tres atajos rápidos del SAT: con x = 0 sale el intercepto en y igual a C/B, con y = 0 sale el intercepto en x igual a C/A, y despejar y da la pendiente m = −A/B. En 3x + 2y = 12, esos atajos dan intercepto en y 12/2 = 6 en (0, 6), intercepto en x 12/3 = 4 en (4, 0) y pendiente m = −3/2 = −1.5 al instante.'),
      ],
      visuals: [
        {
          after: 1,
          graphic: {
            kind: 'ladder',
            title: L('Point-slope to slope-intercept: (2, 3), m = 4', 'De punto-pendiente a pendiente-intercepto: (2, 3), m = 4'),
            steps: [
              { parts: ['y − 3', '4(x − 2)'], note: L('Substitute (x₁, y₁) = (2, 3) and m = 4', 'Sustituye (x₁, y₁) = (2, 3) y m = 4') },
              { parts: ['y − 3', '4x − 8'], op: '+3', note: L('Distribute 4, then add 3 to both sides', 'Distribuye 4 y suma 3 a ambos lados') },
              { parts: ['y', '4x − 5'], badge: { tone: 'good', text: L('Slope 4, intercept (0, −5)', 'Pendiente 4, intercepto (0, −5)') } },
            ],
            check: L('Check (2, 3): 4(2) − 5 = 8 − 5 = 3 ✓', 'Comprueba (2, 3): 4(2) − 5 = 8 − 5 = 3 ✓'),
          },
        },
        {
          after: 2,
          graphic: {
            kind: 'compare',
            title: L('Fast intercepts from Standard Form: 3x + 2y = 12', 'Interceptos rápidos en forma estándar: 3x + 2y = 12'),
            cols: [
              {
                heading: L('y-intercept (set x = 0)', 'Intercepto en y (pon x = 0)'),
                tone: 'accent',
                steps: [
                  { parts: ['3(0) + 2y', '12'] },
                  { parts: ['2y', '12'], op: '÷2' },
                  { parts: ['y', '6'], badge: { tone: 'good', text: L('(0, 6)', '(0, 6)') } },
                ],
                footer: L('Crosses the y-axis at (0, 6).', 'Corta el eje y en (0, 6).'),
              },
              {
                heading: L('x-intercept (set y = 0)', 'Intercepto en x (pon y = 0)'),
                tone: 'accent2',
                steps: [
                  { parts: ['3x + 2(0)', '12'] },
                  { parts: ['3x', '12'], op: '÷3' },
                  { parts: ['x', '4'], badge: { tone: 'good', text: L('(4, 0)', '(4, 0)') } },
                ],
                footer: L('Crosses the x-axis at (4, 0).', 'Corta el eje x en (4, 0).'),
              },
            ],
          },
        },
      ],
      keyPoints: [
        { label: L('Point-slope form', 'Forma punto-pendiente'), text: L('y − y₁ = m(x − x₁) uses slope m and any known point (x₁, y₁); from two points, compute m = (y₂ − y₁) ÷ (x₂ − x₁) first.', 'y − y₁ = m(x − x₁) usa la pendiente m y cualquier punto conocido (x₁, y₁); con dos puntos, calcula primero m = (y₂ − y₁) ÷ (x₂ − x₁).') },
        { label: L('Slope-intercept form', 'Forma pendiente-intercepto'), text: L('y = mx + b shows slope m and y-intercept (0, b) immediately; distribute and isolate y to convert from point-slope.', 'y = mx + b muestra al instante la pendiente m y el intercepto (0, b); distribuye y despeja y para pasar desde punto-pendiente.') },
        { label: L('Standard-form shortcuts', 'Atajos de forma estándar'), text: L('For Ax + By = C, the slope is m = −A/B, the x-intercept is C/A, and the y-intercept is C/B (set the other variable to 0).', 'En Ax + By = C, la pendiente es m = −A/B, el intercepto en x es C/A y el intercepto en y es C/B (poniendo la otra variable en 0).') },
        { label: L('Parallel vs. perpendicular', 'Paralelas frente a perpendiculares'), text: L('Parallel lines have equal slopes (m₁ = m₂); perpendicular lines have opposite-reciprocal slopes (m₁·m₂ = −1), ready for point-slope form.', 'Las rectas paralelas tienen igual pendiente (m₁ = m₂); las perpendiculares tienen pendientes recíprocas opuestas (m₁·m₂ = −1), listas para punto-pendiente.') },
      ],
      watchOut: L('Do not swap x₁ and y₁ or drop a double negative in point-slope form. For (5, −2), x₁ = 5 stays with x as (x − 5), while y₁ = −2 goes with y as y − (−2) = y + 2 — not y − 2.',
        'No intercambies x₁ e y₁ ni pierdas un doble negativo en punto-pendiente. Para (5, −2), x₁ = 5 va con x como (x − 5), mientras que y₁ = −2 va con y como y − (−2) = y + 2, no y − 2.'),
      callout: L('Mind the signs. Through (−1, 5), point-slope form is y − 5 = m(x + 1).', 'Cuidado con los signos. Por (−1, 5), la forma punto-pendiente es y − 5 = m(x + 1).'),
      examples: FORMS_EXAMPLES, figure: FORMS_FIGURE,
      interactive: {
        kind: 'graph',
        goal: L('Build the line through (2, 3) with slope 4: drag the anchor point onto (2, 3), then set the slope. Watch all three forms of the equation change as you drag.', 'Construye la recta que pasa por (2, 3) con pendiente 4: arrastra el punto ancla hasta (2, 3) y después ajusta la pendiente. Observa cómo cambian las tres formas de la ecuación mientras arrastras.'),
        hint: L('Slope 4 means up 4 for every 1 to the right. With the anchor on (2, 3), point-slope form reads y − 3 = 4(x − 2).', 'Pendiente 4 significa subir 4 por cada 1 a la derecha. Con el ancla en (2, 3), la forma punto-pendiente queda y − 3 = 4(x − 2).'),
        // Target y = 4x − 5. The anchor starts at (−1, −2), on the start line y = x − 1.
        params: { mode: 'line', target: { type: 'line', m: 4, b: -5 }, start: { type: 'line', m: 1, b: -1 }, handles: 'anchor', anchor: [-1, -2], stairs: true },
      },
      quiz: quiz('8.2', 'forms-of-lines', [
        { q: ['What is the slope of y − 4 = 3(x − 1)?', '¿Cuál es la pendiente de y − 4 = 3(x − 1)?'],
          choices: ['4', '1', '3', '−1'], answer: 2,
          why: ['In y − y₁ = m(x − x₁) the slope is the number in front of the bracket, so m = 3. The 4 and the 1 are the point (1, 4).', 'En y − y₁ = m(x − x₁) la pendiente es el número delante del paréntesis, así que m = 3. El 4 y el 1 son el punto (1, 4).'] },
        { q: ['Write the line through (5, −2) with slope 1/2 in point-slope form.', 'Escribe en forma punto-pendiente la recta que pasa por (5, −2) con pendiente 1/2.'],
          choices: ['y − 2 = (1/2)(x − 5)', 'y + 2 = (1/2)(x − 5)', 'y + 2 = (1/2)(x + 5)', 'y − 5 = (1/2)(x + 2)'], answer: 1,
          why: ['y − (−2) = (1/2)(x − 5), and subtracting −2 is adding 2: y + 2 = (1/2)(x − 5). The x-value keeps its minus because 5 is positive.',
            'y − (−2) = (1/2)(x − 5), y restar −2 es sumar 2: y + 2 = (1/2)(x − 5). La x conserva el menos porque 5 es positivo.'] },
        { q: ['What is the x-intercept of 2x + 5y = 20?', '¿Cuál es la intersección con el eje x de 2x + 5y = 20?'],
          choices: ['(10, 0)', '(0, 4)', '(4, 0)', '(20, 0)'], answer: 0,
          why: ['On the x-axis y = 0, so 2x = 20 and x = 10. (0, 4) is the y-intercept, and (20, 0) forgets to divide by 2.', 'Sobre el eje x, y = 0, así que 2x = 20 y x = 10. (0, 4) es la intersección con el eje y, y (20, 0) olvida dividir entre 2.'] },
        { q: ['Write y − 1 = 2(x + 3) in slope-intercept form.', 'Escribe y − 1 = 2(x + 3) en la forma pendiente-intercepto.'],
          choices: ['y = 2x + 5', 'y = 2x + 4', 'y = 2x + 7', 'y = 2x − 5'], answer: 2,
          why: ['Distribute: y − 1 = 2x + 6. Add 1 to both sides: y = 2x + 7. Forgetting to multiply the 3 gives 2x + 4; subtracting the 1 gives 2x + 5.',
            'Distribuye: y − 1 = 2x + 6. Suma 1 a ambos lados: y = 2x + 7. Si no se multiplica el 3 sale 2x + 4; si se resta el 1 sale 2x + 5.'] },
        { q: ['Which line passes through (1, 2) and (3, 8)?', '¿Qué recta pasa por (1, 2) y (3, 8)?'],
          choices: ['y = 3x + 2', 'y = 6x − 4', 'y = 3x + 5', 'y = 3x − 1'], answer: 3,
          why: ['Slope = (8 − 2) ÷ (3 − 1) = 3. Then y − 2 = 3(x − 1), so y = 3x − 1. Check (3, 8): 3·3 − 1 = 8.', 'Pendiente = (8 − 2) ÷ (3 − 1) = 3. Luego y − 2 = 3(x − 1), así que y = 3x − 1. Comprobación con (3, 8): 3·3 − 1 = 8.'] },
      ]),
    },
    {
      id: '8.3', unitId: 'u8', skill: 'absolute-value', minutes: 14,
      title: L('Absolute Value: Equations & Graphs', 'Valor absoluto: ecuaciones y gráficas'),
      objective: L('Solve |x − c| = d, write tolerances as absolute value inequalities, and read the V graph.', 'Resolver |x − c| = d, escribir tolerancias como desigualdades con valor absoluto y leer la gráfica en V.'),
      teach: [
        L('Absolute value measures distance on a number line, so |x − 3| = 5 asks: "Which numbers sit exactly 5 units away from 3?" Moving 5 right lands on 8 and moving 5 left lands on −2. Algebraically, split the equation into two cases: x − 3 = 5 or x − 3 = −5.',
          'El valor absoluto mide distancia en la recta numérica, así que |x − 3| = 5 pregunta: «¿qué números están exactamente a 5 unidades de 3?». Avanzar 5 a la derecha da 8 y 5 a la izquierda da −2. Algebraicamente, separa la ecuación en dos casos: x − 3 = 5 o x − 3 = −5.'),
        L('Always isolate the absolute value bars BEFORE splitting into two cases. In 2|x + 1| − 4 = 6, add 4 to both sides (2|x + 1| = 10) and divide by 2 (|x + 1| = 5) first — then split to get x = 4 or x = −6. If isolating leaves a negative number on the right, like |x| = −3, stop immediately: a distance can never be negative, so there is no solution.',
          'Aísla siempre las barras de valor absoluto ANTES de separar en dos casos. En 2|x + 1| − 4 = 6, suma 4 a ambos lados (2|x + 1| = 10) y divide entre 2 (|x + 1| = 5) primero; luego separa para hallar x = 4 o x = −6. Si al aislar queda un número negativo a la derecha, como |x| = −3, detente: una distancia nunca es negativa, así que no tiene solución.'),
        L('Tolerance intervals use absolute value inequalities: a 500 g bag that may be off by up to 5 g satisfies |w − 500| ≤ 5, which rewrites as one middle interval 495 ≤ w ≤ 505. By contrast, |x − 3| ≥ 5 ("at least 5 away") gives two outward rays: x ≤ −2 or x ≥ 8. On a grid, y = |x| draws a V-shape with vertex (0, 0), and y = |x − h| + k shifts that vertex to (h, k).',
          'Los márgenes de tolerancia usan desigualdades con valor absoluto: una bolsa de 500 g que puede variar hasta 5 g cumple |w − 500| ≤ 5, que es un solo intervalo central 495 ≤ w ≤ 505. En cambio, |x − 3| ≥ 5 («al menos a 5 de distancia») da dos semirrectas hacia fuera: x ≤ −2 o x ≥ 8. En la cuadrícula, y = |x| dibuja una V con vértice (0, 0), e y = |x − h| + k lleva el vértice a (h, k).'),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'scene',
            title: L('|x − 3| = 5 means 5 units away from 3', '|x − 3| = 5 significa a 5 unidades de 3'),
            frames: [
              { scene: { ...AROUND_3, points: [{ v: 3, label: CENTRE }] }, caption: L('Start at the centre, x = 3.', 'Empieza en el centro, x = 3.') },
              { scene: { ...AROUND_3, points: [{ v: 3 }], hops: [{ from: 3, to: 8, label: '+5' }, { from: 3, to: -2, label: '−5' }] }, caption: L('Step 5 to the right (+5) and 5 to the left (−5).', 'Avanza 5 a la derecha (+5) y 5 a la izquierda (−5).') },
              { scene: { ...AROUND_3, points: [{ v: 3 }, { v: -2, tone: 'good' }, { v: 8, tone: 'good' }], hops: [{ from: 3, to: 8, label: '+5' }, { from: 3, to: -2, label: '−5' }] }, caption: L('Two solutions: x = −2 and x = 8.', 'Dos soluciones: x = −2 y x = 8.') },
            ],
          },
        },
        {
          after: 1,
          graphic: {
            kind: 'ladder',
            title: L('Isolate first, then split: 2|x + 1| − 4 = 6', 'Aísla primero y luego separa: 2|x + 1| − 4 = 6'),
            steps: [
              { parts: ['2|x + 1| − 4', '6'], op: '+4', note: L('Add 4 to both sides', 'Suma 4 a ambos lados') },
              { parts: ['2|x + 1|', '10'], op: '÷2', note: L('Divide both sides by 2', 'Divide ambos lados entre 2') },
              { parts: ['|x + 1|', '5'], note: L('Now |…| is alone — split into +5 and −5', 'Ahora |…| está solo — separa en +5 y −5') },
              { parts: ['x + 1 = 5  |  x + 1 = −5'], op: '−1', note: L('Subtract 1 in both cases', 'Resta 1 en ambos casos') },
              { parts: ['x = 4  |  x = −6'], badge: { tone: 'good', text: L('2 solutions', '2 soluciones') } },
            ],
            check: L('Check: 2|4 + 1| − 4 = 6 and 2|−6 + 1| − 4 = 6 ✓', 'Comprueba: 2|4 + 1| − 4 = 6 y 2|−6 + 1| − 4 = 6 ✓'),
          },
        },
        {
          after: 2,
          graphic: {
            kind: 'compare',
            title: L('Three absolute value outcomes', 'Tres casos del valor absoluto'),
            cols: [
              {
                heading: L('Within (≤): between', 'Dentro de (≤): entre'),
                tone: 'accent',
                steps: [
                  { parts: ['|w − 500|', '5'], rel: '≤' },
                  { parts: ['−5', 'w − 500', '5'], rel: '≤', op: '+500' },
                  { parts: ['495', 'w', '505'], rel: '≤', badge: { tone: 'good', text: L('1 interval', '1 intervalo') } },
                ],
                footer: L('Tolerance: 495 g to 505 g.', 'Tolerancia: de 495 g a 505 g.'),
              },
              {
                heading: L('At least (≥): outside', 'Al menos (≥): fuera'),
                tone: 'accent2',
                steps: [
                  { parts: ['|x − 3|', '5'], rel: '≥' },
                  { parts: ['x − 3 ≤ −5  |  x − 3 ≥ 5'], op: '+3' },
                  { parts: ['x ≤ −2  |  x ≥ 8'], badge: { tone: 'info', text: L('2 rays', '2 semirrectas') } },
                ],
                footer: L('Points 5 or more away from 3.', 'Puntos a 5 o más de 3.'),
              },
              {
                heading: L('Negative right side', 'Lado derecho negativo'),
                tone: 'bad',
                steps: [
                  { parts: ['|x| + 4', '1'], op: '−4' },
                  { parts: ['|x|', '−3'], badge: { tone: 'bad', text: L('No solution', 'Sin solución') } },
                ],
                footer: L('Distance is never negative.', 'Una distancia nunca es negativa.'),
              },
            ],
          },
        },
      ],
      keyPoints: [
        { label: L('Distance meaning', 'Significado de distancia'), text: L('|x − c| = d means x sits d units left or right of centre c.', '|x − c| = d significa que x está a d unidades a la izquierda o derecha del centro c.') },
        { label: L('Isolate before splitting', 'Aísla antes de separar'), text: L('Undo any addition, subtraction, or multiplication outside the bars before writing the two cases.', 'Deshaz cualquier suma, resta o multiplicación fuera de las barras antes de escribir los dos casos.') },
        { label: L('≤ vs. ≥ inequalities', 'Desigualdades ≤ frente a ≥'), text: L('|x − c| ≤ d gives one interval c − d ≤ x ≤ c + d; |x − c| ≥ d gives two outer rays.', '|x − c| ≤ d da un intervalo c − d ≤ x ≤ c + d; |x − c| ≥ d da dos semirrectas exteriores.') },
        { label: L('V-shaped graph', 'Gráfica en V'), text: L('y = |x − h| + k is a V-graph whose vertex sits at (h, k).', 'y = |x − h| + k es una gráfica en V con vértice en (h, k).') },
      ],
      watchOut: L('Do not put ± on the final answer instead of splitting the inside expression. For |x − 2| = 7, the two cases are x − 2 = 7 (giving x = 9) and x − 2 = −7 (giving x = −5) — not x = ±9.',
        'No pongas ± en la respuesta final en vez de separar la expresión interior. En |x − 2| = 7, los dos casos son x − 2 = 7 (que da x = 9) y x − 2 = −7 (que da x = −5), no x = ±9.'),
      callout: L('Isolate |…| before splitting. |x| = −3 has no solution.', 'Aísla |…| antes de separar. |x| = −3 no tiene solución.'),
      examples: ABS_EXAMPLES, figure: ABS_FIGURE,
      interactive: {
        kind: 'numberline',
        goal: L('The centre 3 is marked. Place the two numbers that are 5 away from it, then shade every x with |x − 3| ≥ 5.', 'El centro 3 está marcado. Coloca los dos números que están a 5 de distancia de él y después sombrea todos los x con |x − 3| ≥ 5.'),
        hint: L('Count 5 steps left and 5 steps right from 3. "≥ 5" means at least 5 away, so the shading points outward, away from the centre, and includes both ends.', 'Cuenta 5 pasos a la izquierda y 5 a la derecha desde 3. «≥ 5» significa a 5 o más de distancia, así que el sombreado apunta hacia fuera, lejos del centro, e incluye los dos extremos.'),
        // Points −2 and 8; solution x ≤ −2 or x ≥ 8.
        params: { mode: 'abs', min: -5, max: 11, center: 3, dist: 5, region: 'outside' },
      },
      quiz: quiz('8.3', 'absolute-value', [
        { q: ['What are the solutions of |x| = 6?', '¿Cuáles son las soluciones de |x| = 6?'],
          choices: [['x = 6 only', 'solo x = 6'], ['x = 6 or x = −6', 'x = 6 o x = −6'], ['x = −6 only', 'solo x = −6'], ['no solution', 'no tiene solución']], answer: 1,
          why: ['Both 6 and −6 are 6 away from 0, so both work. Keeping only 6 forgets the negative side.', 'Tanto 6 como −6 están a 6 de distancia de 0, así que los dos sirven. Quedarse solo con 6 olvida el lado negativo.'] },
        { q: ['Solve |x − 2| = 7.', 'Resuelve |x − 2| = 7.'],
          choices: [['x = 9 only', 'solo x = 9'], ['x = 5 or x = −9', 'x = 5 o x = −9'], ['x = 9 or x = −9', 'x = 9 o x = −9'], ['x = 9 or x = −5', 'x = 9 o x = −5']], answer: 3,
          why: ['x − 2 = 7 gives x = 9, and x − 2 = −7 gives x = −5. Check: |9 − 2| = 7 and |−5 − 2| = 7. 9 or −9 puts the ± on the answer instead of on the 7.',
            'x − 2 = 7 da x = 9, y x − 2 = −7 da x = −5. Comprobación: |9 − 2| = 7 y |−5 − 2| = 7. 9 o −9 pone el ± en la respuesta en vez de en el 7.'] },
        { q: ['Solve |x| + 4 = 1.', 'Resuelve |x| + 4 = 1.'],
          choices: [['no solution', 'no tiene solución'], ['x = 3 or x = −3', 'x = 3 o x = −3'], ['x = −3', 'x = −3'], ['x = 5 or x = −5', 'x = 5 o x = −5']], answer: 0,
          why: ['Isolate first: |x| = 1 − 4 = −3. A distance is never negative, so no number works. Splitting |x| = −3 anyway gives the false answers ±3.',
            'Primero aísla: |x| = 1 − 4 = −3. Una distancia nunca es negativa, así que ningún número sirve. Separar |x| = −3 de todos modos da las respuestas falsas ±3.'] },
        { q: ['Solve 3|x − 1| = 12.', 'Resuelve 3|x − 1| = 12.'],
          choices: [['x = 13 or x = −11', 'x = 13 o x = −11'], ['x = 5 or x = −3', 'x = 5 o x = −3'], ['x = 5 only', 'solo x = 5'], ['x = 4 or x = −4', 'x = 4 o x = −4']], answer: 1,
          why: ['Divide by 3 first: |x − 1| = 4. Then x − 1 = 4 gives 5, and x − 1 = −4 gives −3. Forgetting to divide gives 13 or −11.', 'Primero divide entre 3: |x − 1| = 4. Luego x − 1 = 4 da 5, y x − 1 = −4 da −3. Si se olvida dividir sale 13 o −11.'] },
        { q: ['A part must be within 0.5 cm of 12 cm. Which lengths L are allowed?', 'Una pieza debe medir 12 cm con un margen de 0.5 cm. ¿Qué longitudes L se admiten?'],
          choices: [['L ≤ 11.5 or L ≥ 12.5', 'L ≤ 11.5 o L ≥ 12.5'], ['11.5 ≤ L ≤ 12', '11.5 ≤ L ≤ 12'], ['11.5 ≤ L ≤ 12.5', '11.5 ≤ L ≤ 12.5'], ['12 ≤ L ≤ 12.5', '12 ≤ L ≤ 12.5']], answer: 2,
          why: ['|L − 12| ≤ 0.5 means L is at most 0.5 from 12, on either side: 11.5 ≤ L ≤ 12.5. "L ≤ 11.5 or L ≥ 12.5" is the opposite, the lengths that are too far off.',
            '|L − 12| ≤ 0.5 significa que L está como mucho a 0.5 de 12, por cualquiera de los dos lados: 11.5 ≤ L ≤ 12.5. «L ≤ 11.5 o L ≥ 12.5» es lo contrario: las longitudes que se desvían demasiado.'] },
      ]),
    },
    {
      id: '8.4', unitId: 'u8', skill: 'systems-inequalities', minutes: 14,
      title: L('Systems of Linear Inequalities', 'Sistemas de desigualdades lineales'),
      objective: L('Graph a linear inequality as a half-plane and find the region that satisfies two at once.', 'Graficar una desigualdad lineal como un semiplano y hallar la región que cumple dos a la vez.'),
      teach: [
        L('A linear inequality in two variables, like y > x + 2, splits the coordinate plane along its boundary line y = x + 2. Use a dashed line for < or > (boundary points are NOT included) and a solid line for ≤ or ≥ (boundary points ARE included).',
          'Una desigualdad lineal en dos variables, como y > x + 2, divide el plano cartesiano por su recta frontera y = x + 2. Usa línea discontinua para < o > (los puntos de la recta NO se incluyen) y línea continua para ≤ o ≥ (los puntos de la recta SÍ se incluyen).'),
        L('To decide which half-plane to shade, test one point that is NOT on the line — usually (0, 0). In y > x + 2, substituting (0, 0) gives 0 > 2, which is false, so shade the opposite side (above the line). When y is isolated, y > … shades above and y ≤ … shades below, even if the slope is negative.',
          'Para decidir qué semiplano sombrear, prueba un punto que NO esté en la recta, casi siempre (0, 0). En y > x + 2, sustituir (0, 0) da 0 > 2, que es falso, así que sombrea el lado opuesto (encima de la recta). Cuando y está despejada, y > … sombrea arriba e y ≤ … sombrea abajo, incluso si la pendiente es negativa.'),
        L('A system of two inequalities asks for every point that satisfies BOTH rules at once — the region where the two shadings overlap. Real budgets and schedules work this way: earning at least $300 (20x + 15y ≥ 300) in at most 20 hours (x + y ≤ 20) allows plans like (10, 8), because 320 ≥ 300 and 18 ≤ 20.',
          'Un sistema de dos desigualdades busca todos los puntos que cumplen AMBAS reglas a la vez: la zona donde los dos sombreados se superponen. Presupuestos y horarios funcionan así: ganar al menos $300 (20x + 15y ≥ 300) en como mucho 20 horas (x + y ≤ 20) admite planes como (10, 8), porque 320 ≥ 300 y 18 ≤ 20.'),
      ],
      visuals: [
        {
          after: 1,
          graphic: {
            kind: 'scene',
            title: L('Graphing one inequality with a test point: y > x + 2', 'Graficar una desigualdad con punto de prueba: y > x + 2'),
            frames: [
              {
                scene: { kind: 'plane', x: [-2, 6], y: [-1, 8], fns: [{ f: line(1, 2), dashed: true, label: 'y = x + 2' }] },
                caption: L('Step 1: > is strict, so draw y = x + 2 as a dashed line.', 'Paso 1: > es estricto, así que traza y = x + 2 discontinua.'),
              },
              {
                scene: { kind: 'plane', x: [-2, 6], y: [-1, 8], fns: [{ f: line(1, 2), dashed: true, label: 'y = x + 2' }], points: [{ x: 0, y: 0, label: '(0, 0)', tone: 'bad' }] },
                caption: L('Step 2: test (0, 0) → 0 > 2 is false ✗ (leave this side unshaded).', 'Paso 2: prueba (0, 0) → 0 > 2 es falso ✗ (deja este lado sin sombrear).'),
              },
              {
                scene: { kind: 'plane', x: [-2, 6], y: [-1, 8], fns: [{ f: line(1, 2), dashed: true, label: 'y = x + 2' }], shade: [{ f: line(1, 2), side: 'above' }], points: [{ x: 0, y: 0, label: '(0, 0)', tone: 'bad' }] },
                caption: L('Step 3: shade the side without (0, 0) — above the line.', 'Paso 3: sombrea el lado sin (0, 0), por encima de la recta.'),
              },
            ],
          },
        },
        {
          after: 2,
          graphic: {
            kind: 'scene',
            title: L('System solutions sit in the overlap: y > x + 2 and y ≤ −x + 6', 'Las soluciones del sistema están en el cruce: y > x + 2 e y ≤ −x + 6'),
            frames: [
              {
                scene: { kind: 'plane', x: [-2, 6], y: [-1, 8], fns: [{ f: line(1, 2), dashed: true, label: 'y = x + 2' }], shade: [{ f: line(1, 2), side: 'above' }] },
                caption: L('First half-plane: above the dashed line y = x + 2.', 'Primer semiplano: encima de la recta discontinua y = x + 2.'),
              },
              {
                scene: OVERLAP,
                caption: L('Add y ≤ −x + 6: solid boundary, shaded below.', 'Añade y ≤ −x + 6: frontera continua, sombreada abajo.'),
              },
              {
                scene: { ...OVERLAP, points: [{ x: 1, y: 4, label: '(1, 4)', tone: 'good' }] },
                caption: L('(1, 4) sits in the overlap: 4 > 3 ✓ and 4 ≤ 5 ✓.', '(1, 4) está en la zona común: 4 > 3 ✓ y 4 ≤ 5 ✓.'),
              },
            ],
          },
        },
      ],
      keyPoints: [
        { label: L('Dashed vs. solid boundary', 'Frontera discontinua frente a continua'), text: L('Use dashed for < or > (excludes the line) and solid for ≤ or ≥ (includes the line).', 'Usa discontinua para < o > (excluye la recta) y continua para ≤ o ≥ (incluye la recta).') },
        { label: L('Test-point rule', 'Regla del punto de prueba'), text: L('Pick a point off the line such as (0, 0). If it makes the inequality true, shade its side; if false, shade the other side.', 'Elige un punto fuera de la recta, como (0, 0). Si cumple la desigualdad, sombrea su lado; si no, el otro.') },
        { label: L('Overlap = system solution', 'Zona común = solución'), text: L('A point solves a system only if it satisfies EVERY inequality in the system.', 'Un punto resuelve un sistema solo si cumple TODAS sus desigualdades.') },
        { label: L('Translating limits', 'Traducir límites'), text: L('"At most 30" means ≤ 30; "at least $200" means ≥ 200.', '«Como mucho 30» significa ≤ 30; «al menos $200» significa ≥ 200.') },
      ],
      watchOut: L('Do not test a point lying right on the boundary line, and remember a point on a dashed line is NOT a solution. For y > x and y < 4, (2, 2) lies on the dashed boundary y = x (2 > 2 is false), so it fails the system.',
        'No pruebes un punto situado sobre la frontera, y recuerda que un punto sobre una línea discontinua NO es solución. Para y > x e y < 4, (2, 2) está sobre la frontera discontinua y = x (2 > 2 es falso), así que no cumple el sistema.'),
      callout: L('A dashed line means the line itself is not included. Test a point to pick the side.', 'Una recta discontinua significa que la recta misma no está incluida. Prueba un punto para elegir el lado.'),
      examples: REGION_EXAMPLES, figure: REGION_FIGURE,
      interactive: {
        kind: 'graph',
        goal: L('Graph the system y > x + 1 and y ≤ −x + 5. For each boundary line, choose solid or dashed and the side to shade. Then drop a point where the shadings overlap.', 'Grafica el sistema y > x + 1, y ≤ −x + 5. Para cada recta límite, elige continua o discontinua y el lado que se sombrea. Después coloca un punto donde los sombreados se superponen.'),
        hint: L('> leaves its line out (dashed); ≤ keeps it (solid). Test (0, 0): 0 > 1 is false, so y > x + 1 shades the side away from the origin.', '> deja fuera su recta (discontinua); ≤ la incluye (continua). Prueba (0, 0): 0 > 1 es falso, así que y > x + 1 sombrea el lado opuesto al origen.'),
        // The lines cross at (2, 3); (0, 2) is inside the overlap.
        params: { mode: 'shade', ineqs: [{ f: { type: 'line', m: 1, b: 1 }, rel: '>' }, { f: { type: 'line', m: -1, b: 5 }, rel: '≤' }], point: true },
      },
      quiz: quiz('8.4', 'systems-inequalities', [
        { q: ['The graph of y < 3x − 1 uses…', 'La gráfica de y < 3x − 1 usa…'],
          choices: [['a solid line', 'una recta continua'], ['a dashed line', 'una recta discontinua'], ['no line, only shading', 'ninguna recta, solo sombreado'], ['a solid line with open circles', 'una recta continua con círculos abiertos']], answer: 1,
          why: ['< is strict: points on y = 3x − 1 make both sides equal, so they are not solutions. A dashed line shows that the boundary is left out. Open circles belong on a number line, not here.',
            '< es estricto: los puntos de y = 3x − 1 hacen iguales los dos lados, así que no son soluciones. Una recta discontinua indica que el límite queda fuera. Los círculos abiertos son de la recta numérica, no de aquí.'] },
        { q: ['Is (0, 0) a solution of y ≥ 2x − 5?', '¿Es (0, 0) una solución de y ≥ 2x − 5?'],
          choices: [['No: 0 ≥ −5 is false', 'No: 0 ≥ −5 es falso'], ['No: the origin is never a solution', 'No: el origen nunca es solución'], ['Yes: 0 ≥ −5 is true', 'Sí: 0 ≥ −5 es verdadero'], ['Only if the line is dashed', 'Solo si la recta es discontinua']], answer: 2,
          why: ['Put x = 0 and y = 0 in: 0 ≥ 2(0) − 5 = −5, which is true, so (0, 0) is in the shaded region.', 'Sustituye x = 0 e y = 0: 0 ≥ 2(0) − 5 = −5, que es verdadero, así que (0, 0) está en la región sombreada.'] },
        { q: ['Which point satisfies both y > x and y < 4?', '¿Qué punto cumple a la vez y > x, y < 4?'],
          choices: ['(3, 1)', '(1, 3)', '(2, 5)', '(2, 2)'], answer: 1,
          why: ['(1, 3): 3 > 1 and 3 < 4, so both hold. (3, 1) fails y > x, (2, 5) fails y < 4, and (2, 2) lies on the dashed line y = x, which is not included.',
            '(1, 3): 3 > 1 y 3 < 4, así que se cumplen las dos. (3, 1) no cumple y > x, (2, 5) no cumple y < 4, y (2, 2) está sobre la recta discontinua y = x, que no se incluye.'] },
        { q: ['For y ≤ −2x + 4, you shade…', 'Para y ≤ −2x + 4, se sombrea…'],
          choices: [['above the line, with the line solid', 'encima de la recta, con la recta continua'], ['below the line, with the line dashed', 'debajo de la recta, con la recta discontinua'],
            ['above the line, with the line dashed', 'encima de la recta, con la recta discontinua'], ['below the line, with the line solid', 'debajo de la recta, con la recta continua']], answer: 3,
          why: ['y ≤ … means the y-values at or below the line, and ≤ includes the line, so it is solid. Check with (0, 0): 0 ≤ 4 is true, and the origin is below the line. A negative slope does not flip the side.',
            'y ≤ … son los valores de y en la recta o por debajo, y ≤ incluye la recta, así que es continua. Comprueba con (0, 0): 0 ≤ 4 es verdadero, y el origen está debajo de la recta. Una pendiente negativa no cambia el lado.'] },
        { q: ['Adult tickets cost $10 (a) and child tickets $5 (c). The hall holds at most 30 people, and sales must reach at least $200. Which system fits?', 'Las entradas de adulto cuestan $10 (a) y las infantiles $5 (c). En la sala caben como mucho 30 personas, y la venta debe llegar al menos a $200. ¿Qué sistema corresponde?'],
          choices: [['a + c ≥ 30 and 10a + 5c ≤ 200', 'a + c ≥ 30 y 10a + 5c ≤ 200'], ['a + c ≤ 30 and 10a + 5c ≥ 200', 'a + c ≤ 30 y 10a + 5c ≥ 200'],
            ['a + c ≤ 30 and 5a + 10c ≥ 200', 'a + c ≤ 30 y 5a + 10c ≥ 200'], ['10a + 5c ≤ 30 and a + c ≥ 200', '10a + 5c ≤ 30 y a + c ≥ 200']], answer: 1,
          why: ['People: a + c ≤ 30 ("at most"). Money: 10a + 5c ≥ 200 ("at least"), with $10 for each adult and $5 for each child. The other systems flip the signs, swap the prices, or mix people with money.',
            'Personas: a + c ≤ 30 («como mucho»). Dinero: 10a + 5c ≥ 200 («al menos»), con $10 por cada adulto y $5 por cada niño. Los otros sistemas invierten los signos, cambian los precios o mezclan personas con dinero.'] },
      ]),
    },
    {
      id: '8.5', unitId: 'u8', skill: 'line-of-best-fit', minutes: 15,
      title: L('Lines of Best Fit', 'Rectas de mejor ajuste'),
      objective: L('Fit a line to data points, use it to predict, and find how far a point sits from the line.', 'Ajustar una recta a unos datos, usarla para predecir y hallar a qué distancia queda un punto de la recta.'),
      teach: [
        L('Real-world data points rarely lie on one exact straight line, yet a plot of paired points (x, y) often shows a clear trend. A line of best fit (ŷ = mx + b, where ŷ is the predicted y-value) cuts through the middle, balancing points above and below. An upward trend has a positive slope, a downward trend has a negative slope, and points packed tightly along the line show a strong association while a wide cloud shows a weak one.',
          'Los puntos de datos reales casi nunca caen sobre una recta exacta, pero una gráfica de pares (x, y) suele mostrar una tendencia clara. Una recta de mejor ajuste (ŷ = mx + b, donde ŷ es el valor predicho de y) cruza el medio equilibrando puntos arriba y abajo. Una tendencia al alza tiene pendiente positiva, una a la baja tiene pendiente negativa, y puntos muy pegados a la recta muestran una asociación fuerte mientras una nube amplia indica una débil.'),
        L('To predict with the line, substitute an x-value: if ŷ = 6x + 52 models practice hours and test scores, 5 hours predicts 6(5) + 52 = 82. Trust predictions inside or near the observed x-range, since far beyond the data a linear trend may break down. Remember too that a strong trend shows association, not proof that x drives y — warm weather can lift both cold-drink sales and pool visits at once.',
          'Para predecir con la recta, sustituye un valor de x: si ŷ = 6x + 52 modela horas de práctica y notas, 5 horas predicen 6(5) + 52 = 82. Confía en predicciones dentro o cerca del rango de x observado, pues muy lejos de los datos la tendencia lineal puede romperse. Recuerda además que una tendencia fuerte muestra asociación, no prueba de que x provoque y: el calor puede subir a la vez ventas de bebidas frías y visitas a la piscina.'),
        L('A residual measures the vertical gap from the line to an actual data point: residual = actual − predicted = y − ŷ. A point above the line has a positive residual (y > ŷ), and a point below has a negative residual (y < ŷ). For example, scoring 85 when the line predicts 82 gives residual 85 − 82 = 3. Residuals close to 0 signal a tight, reliable fit.',
          'Un residuo mide la distancia vertical desde la recta hasta un punto real: residuo = real − predicho = y − ŷ. Un punto encima de la recta tiene residuo positivo (y > ŷ), y uno debajo tiene residuo negativo (y < ŷ). Por ejemplo, sacar 85 cuando la recta predice 82 da residuo 85 − 82 = 3. Residuos cercanos a 0 indican un ajuste ceñido y fiable.'),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'scene',
            title: L('Fitting a line and predicting from y = 6x + 52', 'Ajustar una recta y predecir con y = 6x + 52'),
            frames: [
              {
                scene: { kind: 'plane', x: [1, 9], y: [60, 100], points: STUDY.points },
                caption: L('Plot the data points: scores trend upward as practice hours rise.', 'Dibuja los puntos de datos: las notas siguen una tendencia al alza.'),
              },
              {
                scene: STUDY,
                caption: L('Draw y = 6x + 52 through the middle, balancing points above and below.', 'Traza y = 6x + 52 por el medio, equilibrando puntos arriba y abajo.'),
              },
              {
                scene: { ...STUDY, trace: { f: STUDY_FIT, x: 5 }, points: [...(STUDY.points ?? []), { x: 5, y: 82, label: '(5, 82)', hollow: true, tone: 'accent2' }] },
                caption: L('Predict at x = 5: y = 6(5) + 52 = 82 (actual score is 85).', 'Predice en x = 5: y = 6(5) + 52 = 82 (la nota real es 85).'),
              },
            ],
          },
        },
        {
          after: 2,
          graphic: {
            kind: 'compare',
            title: L('Residual = actual − predicted', 'Residuo = real − predicho'),
            cols: [
              {
                heading: L('Point above the line (positive)', 'Punto arriba de la recta (positivo)'),
                tone: 'good',
                steps: [
                  { parts: ['85 − 82'], note: L('Actual 85, predicted 82', 'Real 85, predicho 82') },
                  { parts: ['+3'], badge: { tone: 'good', text: L('3 above line', '3 arriba') } },
                ],
                footer: L('Actual > predicted → positive residual.', 'Real > predicho → residuo positivo.'),
              },
              {
                heading: L('Point below the line (negative)', 'Punto debajo de la recta (negativo)'),
                tone: 'bad',
                steps: [
                  { parts: ['18 − 24'], note: L('Actual 18, predicted 24', 'Real 18, predicho 24') },
                  { parts: ['−6'], badge: { tone: 'bad', text: L('6 below line', '6 abajo') } },
                ],
                footer: L('Actual < predicted → negative residual.', 'Real < predicho → residuo negativo.'),
              },
            ],
          },
        },
      ],
      keyPoints: [
        { label: L('Balanced fit', 'Ajuste equilibrado'), text: L('A line of best fit does not have to pass through any specific data point; it balances points above and below.', 'Una recta de mejor ajuste no tiene que pasar por ningún punto concreto; equilibra puntos arriba y abajo.') },
        { label: L('Direction & strength', 'Dirección y fuerza'), text: L('Positive slope means y tends to rise with x; negative slope means y tends to fall. Points packed tightly along the line show a strong association, while a wide spread shows a weak one.', 'Pendiente positiva indica que y tiende a subir con x; negativa, que tiende a bajar. Puntos muy pegados a la recta muestran una asociación fuerte; muy separados, una débil.') },
        { label: L('Residual = y − ŷ', 'Residuo = y − ŷ'), text: L('Residual = actual − predicted = y − ŷ. Positive sits above the line; negative sits below; values near 0 mean a tight fit.', 'Residuo = real − predicho = y − ŷ. Positivo queda arriba de la recta; negativo debajo; valores cerca de 0 indican un ajuste ceñido.') },
        { label: L('Range & association', 'Rango y asociación'), text: L('Predictions stay most trustworthy inside the observed x-range, and a strong trend shows association rather than proving x makes y happen.', 'Las predicciones son más fiables dentro del rango de x observado, y una tendencia fuerte muestra asociación sin probar que x provoque y.') },
      ],
      watchOut: L('Do not subtract predicted minus actual when computing a residual. If a data point has actual y = 40 and the line predicts 34, the point sits above the line, so the residual is 40 − 34 = 6, not 34 − 40 = −6.',
        'No restes predicho menos real al calcular un residuo. Si un punto tiene valor real y = 40 y la recta predice 34, el punto queda encima de la recta, así que el residuo es 40 − 34 = 6, no 34 − 40 = −6.'),
      callout: L('A good fit balances the points above and below it. It does not have to touch any of them.', 'Un buen ajuste equilibra los puntos de arriba y de abajo. No tiene por qué tocar ninguno.'),
      examples: FIT_EXAMPLES, figure: FIT_FIGURE,
      interactive: {
        kind: 'graph',
        goal: L('Drag the line\'s slope and intercept until it runs through the middle of the points. Get the error meter under the mark, with about as many points above the line as below.', 'Arrastra la pendiente y la intersección de la recta hasta que pase por el medio de los puntos. Deja el medidor de error bajo la marca, con más o menos tantos puntos por encima de la recta como por debajo.'),
        hint: L('If most points sit above the line, raise it. If the points on the right are above it and those on the left below, make it steeper.', 'Si la mayoría de los puntos quedan por encima de la recta, súbela. Si los de la derecha quedan por encima y los de la izquierda por debajo, hazla más empinada.'),
        // Least-squares line y = x + 1: mean |residual| 0.58, root-mean-square 0.61; y = x and y = x + 2 both score 1.0 or more.
        params: { mode: 'fit', points: [[-5, -3.4], [-4, -3.7], [-3, -1.7], [-2, -1.5], [-1, 0.8], [0, 0.4], [1, 2.5], [2, 2.1], [3, 3.8], [4, 5.7]], families: ['line'], tolerance: 0.9 },
      },
      quiz: quiz('8.5', 'line-of-best-fit', [
        { q: ['In some data, y tends to fall as x rises. The line of best fit has…', 'En unos datos, y tiende a bajar cuando x sube. La recta de mejor ajuste tiene…'],
          choices: [['a positive slope', 'pendiente positiva'], ['a negative slope', 'pendiente negativa'], ['a slope of 0', 'pendiente 0'], ['no slope, because the points are not on a line', 'ninguna pendiente, porque los puntos no están en una recta']], answer: 1,
          why: ['A downward trend from left to right means y decreases as x increases, so the fitted line slopes down: its slope is negative. The points do not need to lie on the line for it to have a slope.',
            'Una tendencia que baja de izquierda a derecha significa que y disminuye cuando x aumenta, así que la recta ajustada baja: su pendiente es negativa. Los puntos no tienen que estar sobre la recta para que esta tenga pendiente.'] },
        { q: ['With the line y = 3x + 10, predict y at x = 8.', 'Con la recta y = 3x + 10, predice y para x = 8.'],
          choices: ['24', '54', '34', '21'], answer: 2,
          why: ['3(8) + 10 = 24 + 10 = 34. 24 forgets the + 10, and 54 adds before multiplying.', '3(8) + 10 = 24 + 10 = 34. 24 olvida el + 10, y 54 suma antes de multiplicar.'] },
        { q: ['A point\'s actual y is 40, and the line predicts 34. What is the residual?', 'El valor real de y de un punto es 40 y la recta predice 34. ¿Cuál es el residuo?'],
          choices: ['−6', '6', '74', '34'], answer: 1,
          why: ['Residual = actual − predicted = 40 − 34 = 6. It is positive because the point sits above the line. −6 subtracts the other way round.', 'Residuo = real − predicho = 40 − 34 = 6. Es positivo porque el punto queda por encima de la recta. −6 resta al revés.'] },
        { q: ['A line has 8 of the 10 data points above it. How should you move it?', 'Una recta tiene 8 de los 10 puntos de datos por encima. ¿Cómo deberías moverla?'],
          choices: [['Down, so even more points are above it', 'Hacia abajo, para que queden aún más puntos por encima'], ['Through the two points at the ends of the data', 'Por los dos puntos de los extremos de los datos'],
            ['Up, until about as many points are above it as below', 'Hacia arriba, hasta que haya más o menos tantos puntos por encima como por debajo'], ['Leave it: it already touches one point', 'Dejarla así: ya toca un punto']], answer: 2,
          why: ['With 8 points above, the line sits too low. Raising it shrinks those positive residuals until the points balance. A line of best fit does not need to pass through any particular point.',
            'Con 8 puntos por encima, la recta está demasiado baja. Al subirla se reducen esos residuos positivos hasta que los puntos se equilibran. Una recta de mejor ajuste no tiene que pasar por ningún punto en concreto.'] },
        { q: ['A line was fitted to data with x between 0 and 10. Which prediction is the least trustworthy?', 'Se ajustó una recta a datos con x entre 0 y 10. ¿Qué predicción es la menos fiable?'],
          choices: [['at x = 5', 'en x = 5'], ['at x = 9.5', 'en x = 9.5'], ['at x = 1', 'en x = 1'], ['at x = 60', 'en x = 60']], answer: 3,
          why: ['x = 60 is far outside the data, so nothing shows the trend lasts that long. Predictions between 0 and 10 lean on real points nearby.', 'x = 60 está muy lejos de los datos, así que nada indica que la tendencia dure tanto. Las predicciones entre 0 y 10 se apoyan en puntos reales cercanos.'] },
      ]),
    },
  ],
}

const holds = (rel: string, y: number, v: number) => (rel === '>' ? y > v : rel === '≥' ? y >= v : rel === '<' ? y < v : y <= v)

/** Point-slope to slope-intercept: type b. */
function pointSlope(rand: Rand = Math.random): Question {
  const x1 = nonZero(rand, -6, 6), y1 = int(rand, -9, 9), m = (int(rand, 0, 1) ? 1 : -1) * int(rand, 2, 5), b = y1 - m * x1
  const ps = `y${term(-y1)} = ${n(m)}(x${term(-x1)})`, dist = `${n(m)}x${term(-m * x1)}`, si = `y = ${n(m)}x${term(b)}`
  const [en, es] = undo(-y1)
  return make('forms-of-lines', [`Write ${ps} in slope-intercept form, y = mx + b. What is b?`, `Escribe ${ps} en la forma pendiente-intercepto, y = mx + b. ¿Cuánto vale b?`], n(b), y1
    ? [`Distribute: y${term(-y1)} = ${dist}. ${en}: ${si}, so b = ${n(b)}.`, `Distribuye: y${term(-y1)} = ${dist}. ${es}: ${si}, así que b = ${n(b)}.`]
    : [`Distribute: ${si}, so b = ${n(b)}.`, `Distribuye: ${si}, así que b = ${n(b)}.`])
}

/** |x − c| = d (sometimes with a term to move first): type the larger or the smaller solution. */
function absolute(rand: Rand = Math.random): Question {
  const c = nonZero(rand, -8, 8), d = int(rand, 1, 9), k = int(rand, 0, 1) ? 0 : nonZero(rand, -6, 6), big = int(rand, 0, 1) === 1
  const inside = `x${term(-c)}`, eq = `|${inside}|${term(k)} = ${n(d + k)}`, x = big ? c + d : c - d
  const [en, es] = undo(k)
  const first: [string, string] = k ? [`${en}: |${inside}| = ${d}. `, `${es}: |${inside}| = ${d}. `] : ['', '']
  return make('absolute-value', [
    `Solve ${eq}, then type the ${big ? 'larger' : 'smaller'} solution.`,
    `Resuelve ${eq} y escribe la solución ${big ? 'mayor' : 'menor'}.`], `x = ${n(x)}`, [
    `${first[0]}${inside} = ${d} gives x = ${n(c + d)}, and ${inside} = −${d} gives x = ${n(c - d)}. The ${big ? 'larger' : 'smaller'} is ${n(x)}.`,
    `${first[1]}${inside} = ${d} da x = ${n(c + d)}, y ${inside} = −${d} da x = ${n(c - d)}. La ${big ? 'mayor' : 'menor'} es ${n(x)}.`])
}

/** Count how many of three points lie in the overlap of two half-planes. */
function inRegion(rand: Rand = Math.random): Question {
  const rels = ['>', '≥', '<', '≤']
  const m1 = nonZero(rand, -3, 3), b1 = int(rand, -3, 4), r1 = rels[int(rand, 0, 3)]
  let m2 = nonZero(rand, -3, 3)
  while (m2 === m1) m2 = nonZero(rand, -3, 3)
  const b2 = int(rand, -2, 5), r2 = rels[int(rand, 0, 3)]
  const inside = (x: number, y: number) => holds(r1, y, m1 * x + b1) && holds(r2, y, m2 * x + b2)
  const pts: [number, number][] = []
  while (pts.length < 3) {
    // About half the points are drawn from inside the region, so every count from 0 to 3 turns up.
    const want = int(rand, 0, 1) === 1
    let p: [number, number] = [int(rand, -5, 5), int(rand, -5, 5)]
    for (let t = 0; t < 60 && inside(...p) !== want; t++) p = [int(rand, -5, 5), int(rand, -5, 5)]
    if (!pts.some(q => q[0] === p[0] && q[1] === p[1])) pts.push(p)
  }
  const count = pts.filter(p => inside(...p)).length
  const P = pts.map(([x, y]) => `(${n(x)}, ${n(y)})`)
  const sys = `y ${r1} ${coef(m1)}x${term(b1)}`, sys2 = `y ${r2} ${coef(m2)}x${term(b2)}`
  const tick = (ok: boolean) => (ok ? '✓' : '✗')
  const lines = pts.map(([x, y], i) => `${P[i]}: ${n(y)} ${r1} ${n(m1 * x + b1)} ${tick(holds(r1, y, m1 * x + b1))}, ${n(y)} ${r2} ${n(m2 * x + b2)} ${tick(holds(r2, y, m2 * x + b2))}`)
  return make('systems-inequalities', [
    `System: ${sys} and ${sys2}. How many of the points ${P[0]}, ${P[1]} and ${P[2]} satisfy both inequalities?`,
    `Sistema: ${sys}, ${sys2}. ¿Cuántos de los puntos ${P[0]}, ${P[1]} y ${P[2]} cumplen las dos desigualdades?`], n(count), [
    `Put each point into both inequalities. ${lines.join('; ')}. A point counts only with two ticks, so the answer is ${count}.`,
    `Sustituye cada punto en las dos desigualdades. ${lines.join('; ')}. Un punto cuenta solo con dos marcas ✓, así que la respuesta es ${count}.`])
}

/** Predict with a fitted line, or find a residual. */
function bestFit(rand: Rand = Math.random): Question {
  const s = 'line-of-best-fit', drinks = int(rand, 0, 2) === 0
  const m = drinks ? int(rand, 3, 8) : (int(rand, 0, 3) ? 1 : -1) * int(rand, 2, 9)
  const b = drinks ? nonZero(rand, -40, 20) : m > 0 ? int(rand, 5, 60) : int(rand, 60, 99)
  const x = drinks ? int(rand, 15, 32) : int(rand, 1, 6), pred = m * x + b
  const line = `y = ${n(m)}x${term(b)}`
  const intro: [string, string] = drinks
    ? [`For the day's high temperature x (in °C) and the cold drinks a kiosk sells y, the line of best fit is ${line}.`, `Para la temperatura máxima del día x (en °C) y las bebidas frías que vende un quiosco y, la recta de mejor ajuste es ${line}.`]
    : [`The line of best fit for a set of data is ${line}.`, `La recta de mejor ajuste de unos datos es ${line}.`]
  const calc = `${n(m)}(${x})${term(b)} = ${n(m * x)}${term(b)} = ${n(pred)}`
  if (int(rand, 0, 1)) return make(s, [`${intro[0]} Predict y when x = ${x}.`, `${intro[1]} Predice y cuando x = ${x}.`], n(pred), [
    `Put x = ${x} into the line: y = ${calc}.`, `Sustituye x = ${x} en la recta: y = ${calc}.`])
  const r = nonZero(rand, -8, 8), actual = pred + r
  return make(s, [`${intro[0]} One data point is (${x}, ${n(actual)}). Find its residual.`, `${intro[1]} Uno de los puntos es (${x}, ${n(actual)}). Halla su residuo.`], n(r), [
    `Predicted: ${calc}. Residual = actual − predicted = ${n(actual)} − ${par(pred)} = ${n(r)}, so the point is ${r > 0 ? 'above' : 'below'} the line.`,
    `Predicho: ${calc}. Residuo = real − predicho = ${n(actual)} − ${par(pred)} = ${n(r)}, así que el punto queda ${r > 0 ? 'por encima de' : 'por debajo de'} la recta.`])
}

/** Practice generators for this unit, keyed by lesson skill. 8.1 has none: its answers are formulas. */
export const P8: Partial<Record<string, (rand?: Rand) => Question>> = {
  'forms-of-lines': pointSlope,
  'absolute-value': absolute,
  'systems-inequalities': inRegion,
  'line-of-best-fit': bestFit,
}
