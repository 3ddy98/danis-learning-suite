// Unit 11: lessons 11.x. Spec: docs/NEXT-COURSE-PLAN.md section 5; format: docs/AUTHORING.md.
import { L, type Question, type Unit } from '../../types'
import type { Rand } from '../../assessmentLogic'
import { quiz } from './kit'
import { int, nonZero, n, term, par, coef, make } from '../practiceKit'

export const U11: Unit = {
  id: 'u11',
  title: L('Quadratic Functions', 'Funciones cuadráticas'),
  summary: L('Parabolas, vertex form, zeros by factoring, and maximum and minimum problems.', 'Parábolas, forma de vértice, ceros por factorización, y problemas de máximos y mínimos.'),
  lessons: [
    {
      id: '11.1', unitId: 'u11', skill: 'quadratic-graphs', minutes: 14,
      title: L('Parabolas & Their Features', 'La parábola y sus elementos'),
      objective: L('Identify a parabola’s vertex, axis of symmetry, zeros, y-intercept and direction.', 'Identificar el vértice, el eje de simetría, los ceros, la intersección con el eje y y la dirección de una parábola.'),
      teach: [
        L('y = x² draws a U-shaped curve called a parabola. It passes through (−2, 4), (−1, 1), (0, 0), (1, 1) and (2, 4): every height on the left of 0 is repeated on the right, so the curve is symmetric about the vertical line through its turning point, the vertex. A thrown ball, the jet of a fountain and the cable of a suspension bridge all follow parabolas.',
          'y = x² dibuja una curva en forma de U llamada parábola. Pasa por (−2, 4), (−1, 1), (0, 0), (1, 1) y (2, 4): cada altura a la izquierda de 0 se repite a la derecha, así que la curva es simétrica respecto a la recta vertical que pasa por su punto de giro, el vértice. Una pelota lanzada, el chorro de una fuente y el cable de un puente colgante siguen parábolas.'),
        L('In y = ax² + bx + c each number tells you something. If a > 0 the parabola opens up and has a minimum; if a < 0 it opens down and has a maximum. The bigger a is, ignoring its sign, the narrower the curve. c is the y-intercept, because x = 0 leaves y = c. The axis of symmetry is x = −b/(2a), and the zeros are where the curve crosses the x-axis. For y = x² − 4x + 3 the axis is x = 4/2 = 2, y(2) = 4 − 8 + 3 = −1 gives the vertex (2, −1), and the zeros are 1 and 3.',
          'En y = ax² + bx + c cada número dice algo. Si a > 0 la parábola abre hacia arriba y tiene un mínimo; si a < 0 abre hacia abajo y tiene un máximo. Cuanto mayor es a, sin contar el signo, más estrecha es la curva. c es la intersección con el eje y, porque x = 0 deja y = c. El eje de simetría es x = −b/(2a), y los ceros son los puntos donde la curva corta el eje x. Para y = x² − 4x + 3 el eje es x = 4/2 = 2, y(2) = 4 − 8 + 3 = −1 da el vértice (2, −1), y los ceros son 1 y 3.'),
      ],
      callout: L('The vertex sits exactly halfway between the two zeros, so the axis is their average.', 'El vértice queda justo a medio camino entre los dos ceros, así que el eje es su promedio.'),
      interactive: {
        kind: 'graph',
        goal: L('Use the a, b and c sliders to match the target parabola: it opens down, has its vertex at (1, 4), crosses the x-axis at −1 and 3, and meets the y-axis at 3. The features panel shows what your curve is doing.',
          'Usa los controles a, b y c para igualar la parábola objetivo: abre hacia abajo, tiene el vértice en (1, 4), corta el eje x en −1 y 3, y corta el eje y en 3. El panel de elementos muestra lo que hace tu curva.'),
        hint: L('Set a first: a negative a opens down. Then c is the y-intercept, so c = 3. Last, move b until the axis x = −b/(2a) lands on x = 1.',
          'Ajusta primero a: una a negativa abre hacia abajo. Luego c es la intersección con el eje y, así que c = 3. Por último, mueve b hasta que el eje x = −b/(2a) caiga en x = 1.'),
        params: { mode: 'curve', target: { type: 'quad', a: -1, b: 2, c: 3 }, start: { type: 'quad', a: 1, b: 0, c: 0 }, sliders: ['a', 'b', 'c'] },
      },
      quiz: quiz('11.1', 'quadratic-graphs', [
        { q: ['Does y = −2x² + 3 open up or down, and what does its vertex give?', '¿y = −2x² + 3 abre hacia arriba o hacia abajo, y qué da su vértice?'],
          choices: [['Down, with a maximum', 'Hacia abajo, con un máximo'], ['Up, with a minimum', 'Hacia arriba, con un mínimo'], ['Down, with a minimum', 'Hacia abajo, con un mínimo'], ['Up, with a maximum', 'Hacia arriba, con un máximo']], answer: 0,
          why: ['The sign of a decides it: a = −2 is negative, so the parabola opens down and the vertex is its highest point, a maximum. The + 3 only lifts the curve; it does not flip it.',
            'Lo decide el signo de a: a = −2 es negativo, así que la parábola abre hacia abajo y el vértice es su punto más alto, un máximo. El + 3 solo sube la curva; no le da la vuelta.'] },
        { q: ['What is the y-intercept of y = x² + 5x − 7?', '¿Cuál es la intersección con el eje y de y = x² + 5x − 7?'],
          choices: ['−7', '7', '5', '1'], answer: 0,
          why: ['On the y-axis x = 0, so every x-term vanishes: y = 0 + 0 − 7 = −7. The y-intercept is c, sign included.',
            'En el eje y, x = 0, así que todos los términos con x desaparecen: y = 0 + 0 − 7 = −7. La intersección con el eje y es c, con su signo.'] },
        { q: ['Find the axis of symmetry of y = x² + 8x + 1.', 'Halla el eje de simetría de y = x² + 8x + 1.'],
          choices: ['x = −4', 'x = 4', 'x = −8', 'x = 1'], answer: 0,
          why: ['x = −b/(2a) = −8/2 = −4. Check the symmetry: y(−3) = 9 − 24 + 1 = −14 and y(−5) = 25 − 40 + 1 = −14 match.',
            'x = −b/(2a) = −8/2 = −4. Comprueba la simetría: y(−3) = 9 − 24 + 1 = −14 e y(−5) = 25 − 40 + 1 = −14 coinciden.'] },
        { q: ['A parabola crosses the x-axis at −1 and 5. What is its axis of symmetry?', 'Una parábola corta el eje x en −1 y 5. ¿Cuál es su eje de simetría?'],
          choices: ['x = 2', 'x = 3', 'x = 4', 'x = 6'], answer: 0,
          why: ['The axis sits halfway between the zeros, at their average: (−1 + 5)/2 = 4/2 = 2. The gap between the zeros is 6, and half of it, 3, is how far each zero is from the axis, not where the axis is.',
            'El eje está a medio camino entre los ceros, en su promedio: (−1 + 5)/2 = 4/2 = 2. La distancia entre los ceros es 6, y su mitad, 3, es lo que dista cada cero del eje, no dónde está el eje.'] },
        { q: ['Find the vertex of y = x² − 2x − 3.', 'Halla el vértice de y = x² − 2x − 3.'],
          choices: ['(1, −4)', '(−1, 0)', '(1, −3)', '(1, 0)'], answer: 0,
          why: ['The axis is x = −(−2)/2 = 1, and y(1) = 1 − 2 − 3 = −4, so the vertex is (1, −4). Check: y = (x + 1)(x − 3) has zeros −1 and 3, and 1 is halfway between them.',
            'El eje es x = −(−2)/2 = 1, e y(1) = 1 − 2 − 3 = −4, así que el vértice es (1, −4). Comprobación: y = (x + 1)(x − 3) tiene ceros −1 y 3, y 1 está a medio camino entre ellos.'] },
      ]),
    },
    {
      id: '11.2', unitId: 'u11', skill: 'vertex-form', minutes: 14,
      title: L('Vertex Form & Transformations', 'Forma de vértice y transformaciones'),
      objective: L('Read and use y = a(x − h)² + k, and describe shifts, stretches and reflections.', 'Leer y usar y = a(x − h)² + k, y describir traslaciones, estiramientos y reflexiones.'),
      teach: [
        L('In y = a(x − h)² + k the vertex is (h, k), so you can read it straight off the equation. y = (x − 3)² + 2 is y = x² moved 3 to the right and 2 up, with its vertex at (3, 2). Watch the sign inside the bracket: (x − 3) moves the graph right and (x + 3) moves it left, because x + 3 is x − (−3).',
          'En y = a(x − h)² + k el vértice es (h, k), así que se lee directamente en la ecuación. y = (x − 3)² + 2 es y = x² desplazada 3 a la derecha y 2 hacia arriba, con el vértice en (3, 2). Fíjate en el signo dentro del paréntesis: (x − 3) mueve la gráfica a la derecha y (x + 3) la mueve a la izquierda, porque x + 3 es x − (−3).'),
        L('The number a changes the shape. If a is above 1 or below −1, the parabola is narrower than y = x²; if a is between −1 and 1, it is wider; and if a < 0 it flips upside down. Expanding gives standard form back: (x − 3)² + 2 is x² − 6x + 9 + 2, which is x² − 6x + 11. These moves work for any graph: the absolute value V from lesson 8.3 shifts in exactly the same way.',
          'El número a cambia la forma. Si a es mayor que 1 o menor que −1, la parábola es más estrecha que y = x²; si a está entre −1 y 1, es más ancha; y si a < 0 se da la vuelta. Al desarrollar vuelves a la forma estándar: (x − 3)² + 2 es x² − 6x + 9 + 2, es decir, x² − 6x + 11. Estos movimientos sirven para cualquier gráfica: la V del valor absoluto de la lección 8.3 se desplaza exactamente igual.'),
      ],
      callout: L('y = (x + 4)² moves left, not right: its vertex is at x = −4.', 'y = (x + 4)² se mueve a la izquierda, no a la derecha: su vértice está en x = −4.'),
      interactive: {
        kind: 'graph',
        goal: L('Drag the vertex and set a so that your parabola matches the target, y = −2(x + 1)² + 5.', 'Arrastra el vértice y ajusta a para que tu parábola coincida con la objetivo, y = −2(x + 1)² + 5.'),
        hint: L('The vertex is (h, k) = (−1, 5): x + 1 means 1 to the left. Then a = −2: the minus flips it, and the 2 makes it narrower.', 'El vértice es (h, k) = (−1, 5): x + 1 significa 1 a la izquierda. Luego a = −2: el signo menos le da la vuelta y el 2 la estrecha.'),
        params: { mode: 'curve', target: { type: 'vertex', a: -2, h: -1, k: 5 }, start: { type: 'vertex', a: 1, h: 0, k: 0 }, sliders: ['a', 'h', 'k'] },
      },
      quiz: quiz('11.2', 'vertex-form', [
        { q: ['What is the vertex of y = (x − 4)² + 1?', '¿Cuál es el vértice de y = (x − 4)² + 1?'],
          choices: ['(4, 1)', '(−4, 1)', '(1, 4)', '(4, −1)'], answer: 0,
          why: ['Match it with y = a(x − h)² + k: h = 4 and k = 1, so the vertex is (4, 1). The minus in (x − 4) belongs to the form; h itself is 4.',
            'Compárala con y = a(x − h)² + k: h = 4 y k = 1, así que el vértice es (4, 1). El signo menos de (x − 4) es parte de la forma; h vale 4.'] },
        { q: ['What is the vertex of y = (x + 2)² − 7?', '¿Cuál es el vértice de y = (x + 2)² − 7?'],
          choices: ['(−2, −7)', '(2, −7)', '(−2, 7)', '(2, 7)'], answer: 0,
          why: ['x + 2 is x − (−2), so h = −2, and k = −7. The vertex is (−2, −7): y = x² moved 2 left and 7 down.',
            'x + 2 es x − (−2), así que h = −2, y k = −7. El vértice es (−2, −7): y = x² desplazada 2 a la izquierda y 7 hacia abajo.'] },
        { q: ['Move y = x² 5 units left and 3 units down. What is the new equation?', 'Desplaza y = x² 5 unidades a la izquierda y 3 hacia abajo. ¿Cuál es la nueva ecuación?'],
          choices: ['y = (x + 5)² − 3', 'y = (x − 5)² − 3', 'y = (x + 3)² − 5', 'y = (x − 5)² + 3'], answer: 0,
          why: ['Left 5 puts the vertex at x = −5, so the bracket is x − (−5) = x + 5. Down 3 means k = −3. Together: y = (x + 5)² − 3, with vertex (−5, −3).',
            '5 a la izquierda pone el vértice en x = −5, así que el paréntesis es x − (−5) = x + 5. 3 hacia abajo significa k = −3. Juntos: y = (x + 5)² − 3, con vértice (−5, −3).'] },
        { q: ['Which of these parabolas is narrower than y = x²?', '¿Cuál de estas parábolas es más estrecha que y = x²?'],
          choices: ['y = 3x²', 'y = 0.5x²', 'y = x² + 3', 'y = (x − 3)²'], answer: 0,
          why: ['a = 3 stretches every height by 3, so the curve climbs faster and looks narrower: at x = 1 it is already at 3, where y = x² is at 1. a = 0.5 makes it wider, and + 3 or x − 3 only move the graph without changing its shape.',
            'a = 3 multiplica cada altura por 3, así que la curva sube más rápido y se ve más estrecha: en x = 1 ya está en 3, donde y = x² está en 1. a = 0.5 la ensancha, y + 3 o x − 3 solo mueven la gráfica sin cambiar su forma.'] },
        { q: ['A parabola has vertex (2, −3) and passes through (3, −1). What is a in y = a(x − 2)² − 3?', 'Una parábola tiene vértice (2, −3) y pasa por (3, −1). ¿Cuánto vale a en y = a(x − 2)² − 3?'],
          choices: ['2', '−1', '−4', '1'], answer: 0,
          why: ['Put the point (3, −1) into the equation: −1 = a(3 − 2)² − 3 = a − 3. Add 3 to both sides: a = 2. Check: 2(1)² − 3 = −1.',
            'Sustituye el punto (3, −1) en la ecuación: −1 = a(3 − 2)² − 3 = a − 3. Suma 3 a ambos lados: a = 2. Comprobación: 2(1)² − 3 = −1.'] },
      ]),
    },
    {
      id: '11.3', unitId: 'u11', skill: 'solve-by-factoring', minutes: 14,
      title: L('Zeros: Solving by Factoring', 'Ceros: resolver factorizando'),
      objective: L('Solve quadratic equations by factoring with the zero product property, and connect the solutions to x-intercepts.', 'Resolver ecuaciones cuadráticas factorizando con la propiedad del producto cero, y relacionar las soluciones con los cortes con el eje x.'),
      teach: [
        L('If two numbers multiply to 0, at least one of them is 0: if A·B = 0, then A = 0 or B = 0. So (x − 2)(x + 5) = 0 splits into x − 2 = 0 or x + 5 = 0, which gives x = 2 or x = −5. These are exactly the x-intercepts of y = (x − 2)(x + 5), the points where the height y is 0.',
          'Si dos números multiplicados dan 0, al menos uno de ellos es 0: si A·B = 0, entonces A = 0 o B = 0. Así, (x − 2)(x + 5) = 0 se separa en x − 2 = 0 o x + 5 = 0, y da x = 2 o x = −5. Son justo los cortes con el eje x de y = (x − 2)(x + 5), los puntos donde la altura y vale 0.'),
        L('The property only works with 0 on one side, so move everything there first: x² + 3x = 10 becomes x² + 3x − 10 = 0, then (x + 5)(x − 2) = 0, so x = −5 or x = 2. And never divide both sides by x: in x² = 4x, dividing leaves only x = 4 and loses x = 0. Instead write x² − 4x = 0 and factor: x(x − 4) = 0, so x = 0 or x = 4.',
          'La propiedad solo funciona con 0 en un lado, así que primero pasa todo a ese lado: x² + 3x = 10 se convierte en x² + 3x − 10 = 0, luego (x + 5)(x − 2) = 0, así que x = −5 o x = 2. Y nunca dividas ambos lados entre x: en x² = 4x, dividir deja solo x = 4 y pierde x = 0. En su lugar escribe x² − 4x = 0 y factoriza: x(x − 4) = 0, así que x = 0 o x = 4.'),
      ],
      callout: L('Set the equation to 0 before you factor, and never divide both sides by x.', 'Iguala la ecuación a 0 antes de factorizar, y nunca dividas ambos lados entre x.'),
      interactive: {
        kind: 'graph',
        goal: L('Solve x² − 2x = 3 on the graph: drag the two zeros along the x-axis until your curve is y = x² − 2x − 3. Where it crosses the axis are the solutions.',
          'Resuelve x² − 2x = 3 en la gráfica: arrastra los dos ceros por el eje x hasta que tu curva sea y = x² − 2x − 3. Donde corta el eje están las soluciones.'),
        hint: L('First move the 3 across: x² − 2x − 3 = 0. Two numbers that multiply to −3 and add to −2 are −3 and 1, so (x − 3)(x + 1) = 0.',
          'Primero pasa el 3 al otro lado: x² − 2x − 3 = 0. Dos números que multiplicados dan −3 y sumados dan −2 son −3 y 1, así que (x − 3)(x + 1) = 0.'),
        params: { mode: 'curve', target: { type: 'factored', a: 1, p: -1, q: 3 }, start: { type: 'factored', a: 1, p: 0, q: 1 }, sliders: ['p', 'q'] },
      },
      quiz: quiz('11.3', 'solve-by-factoring', [
        { q: ['Solve (x − 3)(x + 8) = 0.', 'Resuelve (x − 3)(x + 8) = 0.'],
          choices: [['x = 3 or x = −8', 'x = 3 o x = −8'], ['x = −3 or x = 8', 'x = −3 o x = 8'], ['x = 3 or x = 8', 'x = 3 o x = 8'], 'x = −24'], answer: 0,
          why: ['Set each factor to 0: x − 3 = 0 gives x = 3, and x + 8 = 0 gives x = −8. Each solution has the opposite sign of the number in its bracket.',
            'Iguala cada factor a 0: x − 3 = 0 da x = 3, y x + 8 = 0 da x = −8. Cada solución tiene el signo contrario al número de su paréntesis.'] },
        { q: ['Solve x² + 5x + 6 = 0.', 'Resuelve x² + 5x + 6 = 0.'],
          choices: [['x = −2 or x = −3', 'x = −2 o x = −3'], ['x = 2 or x = 3', 'x = 2 o x = 3'], ['x = −1 or x = −6', 'x = −1 o x = −6'], ['x = −2 or x = 3', 'x = −2 o x = 3']], answer: 0,
          why: ['Two numbers that multiply to 6 and add to 5 are 2 and 3, so (x + 2)(x + 3) = 0 and x = −2 or x = −3. Check: (−2)² + 5(−2) + 6 = 4 − 10 + 6 = 0.',
            'Dos números que multiplicados dan 6 y sumados dan 5 son 2 y 3, así que (x + 2)(x + 3) = 0 y x = −2 o x = −3. Comprobación: (−2)² + 5(−2) + 6 = 4 − 10 + 6 = 0.'] },
        { q: ['Solve x² = 9x.', 'Resuelve x² = 9x.'],
          choices: [['x = 0 or x = 9', 'x = 0 o x = 9'], 'x = 9', ['x = 3 or x = −3', 'x = 3 o x = −3'], ['x = 0 or x = −9', 'x = 0 o x = −9']], answer: 0,
          why: ['Bring everything to one side: x² − 9x = 0. Factor out x: x(x − 9) = 0, so x = 0 or x = 9. Dividing by x would lose x = 0, which works: 0² = 9 · 0.',
            'Pasa todo a un lado: x² − 9x = 0. Saca factor común x: x(x − 9) = 0, así que x = 0 o x = 9. Dividir entre x perdería x = 0, que sí funciona: 0² = 9 · 0.'] },
        { q: ['Solve x² − 2x = 15.', 'Resuelve x² − 2x = 15.'],
          choices: [['x = 5 or x = −3', 'x = 5 o x = −3'], ['x = −5 or x = 3', 'x = −5 o x = 3'], ['x = 15 or x = 17', 'x = 15 o x = 17'], ['x = 3 or x = 5', 'x = 3 o x = 5']], answer: 0,
          why: ['First get 0 on one side: x² − 2x − 15 = 0. Two numbers that multiply to −15 and add to −2 are −5 and 3, so (x − 5)(x + 3) = 0 and x = 5 or x = −3. Check: 25 − 10 = 15 and 9 + 6 = 15.',
            'Primero deja 0 en un lado: x² − 2x − 15 = 0. Dos números que multiplicados dan −15 y sumados dan −2 son −5 y 3, así que (x − 5)(x + 3) = 0 y x = 5 o x = −3. Comprobación: 25 − 10 = 15 y 9 + 6 = 15.'] },
        { q: ['A rectangular rug is 4 m longer than it is wide, and its area is 45 m². How wide is it, in metres?', 'Una alfombra rectangular mide 4 m más de largo que de ancho, y su área es 45 m². ¿Cuánto mide de ancho, en metros?'],
          choices: ['5', '9', '−9', '11.25'], answer: 0,
          why: ['Call the width w, so the length is w + 4 and w(w + 4) = 45. Then w² + 4w − 45 = 0, which factors as (w + 9)(w − 5) = 0. A width cannot be −9, so w = 5 m, and the length is 9 m: 5 × 9 = 45.',
            'Llama w al ancho, así que el largo es w + 4 y w(w + 4) = 45. Entonces w² + 4w − 45 = 0, que se factoriza como (w + 9)(w − 5) = 0. Un ancho no puede ser −9, así que w = 5 m, y el largo es 9 m: 5 × 9 = 45.'] },
      ]),
    },
    {
      id: '11.4', unitId: 'u11', skill: 'quadratic-optimization', minutes: 15,
      title: L('Maximum & Minimum Problems', 'Problemas de máximos y mínimos'),
      objective: L('Use the vertex to find the highest or lowest value in a situation.', 'Usar el vértice para hallar el valor más alto o más bajo en una situación.'),
      teach: [
        L('When a quantity follows a parabola, its best value sits at the vertex. A ball thrown upwards is h = −5t² + 20t + 1 metres high after t seconds. The axis is t = −b/(2a) = −20/(−10) = 2, so the ball is highest after 2 seconds, at h(2) = −20 + 40 + 1 = 21 m.',
          'Cuando una cantidad sigue una parábola, su mejor valor está en el vértice. Una pelota lanzada hacia arriba está a h = −5t² + 20t + 1 metros de altura a los t segundos. El eje es t = −b/(2a) = −20/(−10) = 2, así que la pelota llega a lo más alto a los 2 segundos, a h(2) = −20 + 40 + 1 = 21 m.'),
        L('The same idea finds the best design or the best price. With 40 m of fence around a rectangular garden, a width of w leaves 20 − w for the length, so the area is A = w(20 − w). Its zeros are 0 and 20, so the top is at w = 10: a square with 10 m sides and an area of 100 m². A shop that sells 200 − 10p items at a price of p takes R = p(200 − 10p); its zeros are 0 and 20, so the best price is p = 10, for a revenue of 10 × 100 = 1000. Always read both coordinates of the vertex: when or which, and how much.',
          'La misma idea encuentra el mejor diseño o el mejor precio. Con 40 m de valla alrededor de un huerto rectangular, un ancho w deja 20 − w para el largo, así que el área es A = w(20 − w). Sus ceros son 0 y 20, así que el máximo está en w = 10: un cuadrado de 10 m de lado y 100 m² de área. Una tienda que vende 200 − 10p artículos a un precio p ingresa R = p(200 − 10p); sus ceros son 0 y 20, así que el mejor precio es p = 10, con unos ingresos de 10 × 100 = 1000. Lee siempre las dos coordenadas del vértice: cuándo o cuál, y cuánto.'),
      ],
      callout: L('The vertex answers two questions: its x says when or which, and its y says how much.', 'El vértice responde dos preguntas: su x dice cuándo o cuál, y su y dice cuánto.'),
      interactive: {
        kind: 'graph',
        goal: L('40 m of fence makes a rectangle with area A = w(20 − w). Slide the point along the curve to find the width that gives the largest area.', 'Con 40 m de valla se forma un rectángulo de área A = w(20 − w). Desliza el punto por la curva hasta hallar el ancho que da el área máxima.'),
        hint: L('The curve is symmetric: its top is halfway between the zeros w = 0 and w = 20.', 'La curva es simétrica: su punto más alto está a medio camino entre los ceros w = 0 y w = 20.'),
        params: { mode: 'trace', f: { type: 'factored', a: -1, p: 0, q: 20 }, ask: 'max', panel: 'rectangle' },
      },
      quiz: quiz('11.4', 'quadratic-optimization', [
        { q: ['For a parabola that opens down, what does the vertex give?', 'En una parábola que abre hacia abajo, ¿qué da el vértice?'],
          choices: [['The maximum value', 'El valor máximo'], ['The minimum value', 'El valor mínimo'], ['The y-intercept', 'La intersección con el eje y'], ['A zero', 'Un cero']], answer: 0,
          why: ['Opening down, the curve rises to the vertex and falls after it, so the vertex is the highest point: the maximum. The y-intercept is c, and the zeros are where the height is 0.',
            'Al abrir hacia abajo, la curva sube hasta el vértice y baja después, así que el vértice es el punto más alto: el máximo. La intersección con el eje y es c, y los ceros son donde la altura vale 0.'] },
        { q: ['A ball is h = −5t² + 30t metres high after t seconds. After how many seconds is it highest?', 'Una pelota está a h = −5t² + 30t metros de altura a los t segundos. ¿A los cuántos segundos está más alta?'],
          choices: ['3', '6', '−3', '45'], answer: 0,
          why: ['t = −b/(2a) = −30/(−10) = 3. The ball lands when h = 0 again, at t = 6, and the top is halfway between t = 0 and t = 6.',
            't = −b/(2a) = −30/(−10) = 3. La pelota vuelve a h = 0 en t = 6, y el punto más alto está a medio camino entre t = 0 y t = 6.'] },
        { q: ['A ball is h = −5t² + 30t metres high after t seconds. What is its greatest height, in metres?', 'Una pelota está a h = −5t² + 30t metros de altura a los t segundos. ¿Cuál es su altura máxima, en metros?'],
          choices: ['45', '3', '135', '90'], answer: 0,
          why: ['Put the time of the top, t = 3, into the formula: h(3) = −5(3)² + 30(3), which is −45 + 90 = 45 m. The 3 is when; the 45 is how high.',
            'Sustituye el instante del punto más alto, t = 3, en la fórmula: h(3) = −5(3)² + 30(3), es decir, −45 + 90 = 45 m. El 3 es cuándo; el 45 es a qué altura.'] },
        { q: ['You have 60 m of fence for a rectangular pen. What is the largest area it can enclose, in m²?', 'Tienes 60 m de valla para un corral rectangular. ¿Cuál es el área máxima que puede encerrar, en m²?'],
          choices: ['225', '900', '15', '200'], answer: 0,
          why: ['The fence covers two widths and two lengths, so a width of w leaves 30 − w for the length and A = w(30 − w). Its zeros are 0 and 30, so the top is at w = 15: a 15 × 15 square with A = 225 m².',
            'La valla cubre dos anchos y dos largos, así que un ancho w deja 30 − w para el largo y A = w(30 − w). Sus ceros son 0 y 30, así que el máximo está en w = 15: un cuadrado de 15 × 15 con A = 225 m².'] },
        { q: ['At a price of p dollars, a stall’s daily revenue is R = p(100 − 5p). What price gives the most revenue, in dollars?', 'Con un precio de p dólares, los ingresos diarios de un puesto son R = p(100 − 5p). ¿Qué precio da los mayores ingresos, en dólares?'],
          choices: ['10', '20', '500', '50'], answer: 0,
          why: ['R is 0 at p = 0 and when 100 − 5p = 0, at p = 20. The top is halfway, at p = 10, where R = 10 × 50 = 500 dollars. Check with −b/(2a): R = −5p² + 100p, so p = −100/(−10) = 10.',
            'R vale 0 en p = 0 y cuando 100 − 5p = 0, en p = 20. El máximo está a medio camino, en p = 10, donde R = 10 × 50 = 500 dólares. Comprueba con −b/(2a): R = −5p² + 100p, así que p = −100/(−10) = 10.'] },
      ]),
    },
  ],
}

/* ---------- Practice generators: typed answers only (a number, or x = number) ---------- */

const pickOf = <T>(rand: Rand, xs: T[]) => xs[int(rand, 0, xs.length - 1)]
/** ax² + bx + c in the lessons' style: "−x² + 6x − 5", "2x² − 8", "x² + x". */
export const poly = (a: number, b: number, c: number) =>
  `${coef(a)}x²${b === 1 ? ' + x' : b === -1 ? ' − x' : b ? `${term(b)}x` : ''}${term(c)}`

function axisVertex(rand: Rand = Math.random): Question {
  const a = pickOf(rand, [1, 1, -1, 2, -2, 3]), h = nonZero(rand, -5, 5), k = int(rand, -9, 9)
  const b = -2 * a * h, c = a * h * h + k, f = `y = ${poly(a, b, c)}`, axis = `x = −b/(2a) = ${n(-b)}/${par(2 * a)} = ${n(h)}`
  if (int(rand, 0, 1)) return make('quadratic-graphs', [`Find the axis of symmetry of ${f}.`, `Halla el eje de simetría de ${f}.`], `x = ${n(h)}`,
    [`The axis is ${axis}.`, `El eje es ${axis}.`])
  const at = `y(${n(h)}) = ${n(a * h * h)}${term(b * h)}${term(c)} = ${n(k)}`
  return make('quadratic-graphs', [`Find the y-coordinate of the vertex of ${f}.`, `Halla la coordenada y del vértice de ${f}.`], n(k), [
    `The axis is ${axis}. Put that x back in: ${at}, so the vertex is (${n(h)}, ${n(k)}).`,
    `El eje es ${axis}. Sustituye esa x: ${at}, así que el vértice es (${n(h)}, ${n(k)}).`])
}

function vertexRead(rand: Rand = Math.random): Question {
  const a = pickOf(rand, [1, 1, -1, 2, -2, 3, -3]), h = nonZero(rand, -6, 6), k = int(rand, -9, 9)
  const f = `y = ${coef(a)}(x${term(-h)})²${term(k)}`, s = 'vertex-form', v = `(${n(h)}, ${n(k)})`
  const [hEn, hEs] = h > 0 ? [`(x − ${h}) means h = ${h}`, `(x − ${h}) significa h = ${h}`] : [`x + ${-h} is x − (${n(h)}), so h = ${n(h)}`, `x + ${-h} es x − (${n(h)}), así que h = ${n(h)}`]
  const why: [string, string] = [`In y = a(x − h)² + k the vertex is (h, k). Here ${hEn} and k = ${n(k)}: the vertex is ${v}.`,
    `En y = a(x − h)² + k el vértice es (h, k). Aquí ${hEs} y k = ${n(k)}: el vértice es ${v}.`]
  switch (int(rand, 0, 2)) {
    case 0: return make(s, [`What is the x-coordinate of the vertex of ${f}?`, `¿Cuál es la coordenada x del vértice de ${f}?`], n(h), why)
    case 1: return make(s, [`What is the y-coordinate of the vertex of ${f}?`, `¿Cuál es la coordenada y del vértice de ${f}?`], n(k), why)
    default: return make(s, [`Find the axis of symmetry of ${f}.`, `Halla el eje de simetría de ${f}.`], `x = ${n(h)}`,
      [`${why[0]} The axis is the vertical line through it: x = ${n(h)}.`, `${why[1]} El eje es la recta vertical que pasa por él: x = ${n(h)}.`])
  }
}

/** Solve x² + bx + c = 0 (sometimes with c moved across) built from two whole-number roots; asks for one root so it can be typed. */
export function factorSolve(rand: Rand = Math.random): Question {
  let r1 = int(rand, -9, 9), r2 = int(rand, -9, 9)
  while (r2 === r1) r2 = int(rand, -9, 9)
  if (r2 === 0) [r1, r2] = [r2, r1] // a zero root goes first: x(x − 4)
  const b = -(r1 + r2), c = r1 * r2, fac = (r: number) => (r === 0 ? 'x' : `(x${term(-r)})`), product = `${fac(r1)}${fac(r2)} = 0`
  const moved = c !== 0 && int(rand, 0, 1) === 1, eq = moved ? `${poly(1, b, 0)} = ${n(-c)}` : `${poly(1, b, c)} = 0`
  const big = int(rand, 0, 1) === 1, ans = big ? Math.max(r1, r2) : Math.min(r1, r2)
  const [zEn, zEs] = moved ? [`Get 0 on one side: ${poly(1, b, c)} = 0. `, `Deja 0 en un lado: ${poly(1, b, c)} = 0. `] : ['', '']
  const [fEn, fEs] = c === 0 ? [`Factor out x: ${product}`, `Saca factor común x: ${product}`]
    : [`Two numbers that multiply to ${n(c)} and add to ${n(b)} are ${n(-r1)} and ${n(-r2)}, so ${product}`, `Dos números que multiplicados dan ${n(c)} y sumados dan ${n(b)} son ${n(-r1)} y ${n(-r2)}, así que ${product}`]
  return make('solve-by-factoring', [`Solve ${eq}. Give the ${big ? 'larger' : 'smaller'} solution.`, `Resuelve ${eq}. Da la solución ${big ? 'mayor' : 'menor'}.`], `x = ${n(ans)}`, [
    `${zEn}${fEn}, and x = ${n(r1)} or x = ${n(r2)}. The ${big ? 'larger' : 'smaller'} is ${n(ans)}.`,
    `${zEs}${fEs}, y x = ${n(r1)} o x = ${n(r2)}. La ${big ? 'mayor' : 'menor'} es ${n(ans)}.`])
}

function vertexInContext(rand: Rand = Math.random): Question {
  const s = 'quadratic-optimization'
  switch (int(rand, 0, 3)) {
    case 0: case 1: {
      const t = int(rand, 1, 4), b = 10 * t, c = int(rand, 0, 3), top = 5 * t * t + c, f = `h = −5t² + ${b}t${term(c)}`
      const when = `t = −b/(2a) = −${b}/(−10) = ${t}`
      const ball: [string, string] = [`A ball is ${f} metres high after t seconds.`, `Una pelota está a ${f} metros de altura a los t segundos.`]
      if (int(rand, 0, 1)) return make(s, [`${ball[0]} After how many seconds is it highest?`, `${ball[1]} ¿A los cuántos segundos está más alta?`], n(t),
        [`The top is at the vertex: ${when}.`, `Lo más alto está en el vértice: ${when}.`])
      const at = `h(${t}) = −5(${t})² + ${b}(${t})${term(c)}`, sum = `${n(-5 * t * t)} + ${b * t}${term(c)} = ${top}`
      return make(s, [`${ball[0]} What is its greatest height, in metres?`, `${ball[1]} ¿Cuál es su altura máxima, en metros?`], n(top),
        [`The top is at ${when}. Then ${at}, which is ${sum} m.`, `Lo más alto está en ${when}. Entonces ${at}, es decir, ${sum} m.`])
    }
    case 2: {
      const side = int(rand, 3, 25), half = 2 * side
      return make(s, [`You have ${4 * side} m of fence for a rectangular pen. What is the largest area it can enclose, in m²?`, `Tienes ${4 * side} m de valla para un corral rectangular. ¿Cuál es el área máxima que puede encerrar, en m²?`], n(side * side), [
        `A width of w leaves ${half} − w for the length, so A = w(${half} − w). Its zeros are 0 and ${half}, so the top is at w = ${side}: a ${side} × ${side} square with area ${side * side} m².`,
        `Un ancho w deja ${half} − w para el largo, así que A = w(${half} − w). Sus ceros son 0 y ${half}, así que el máximo está en w = ${side}: un cuadrado de ${side} × ${side} con área ${side * side} m².`])
    }
    default: {
      const m = pickOf(rand, [2, 4, 5, 10]), p = int(rand, 2, 15), A = 2 * m * p
      return make(s, [`At a price of p dollars, a stall’s daily revenue is R = p(${A} − ${m}p). What price gives the most revenue, in dollars?`, `Con un precio de p dólares, los ingresos diarios de un puesto son R = p(${A} − ${m}p). ¿Qué precio da los mayores ingresos, en dólares?`], n(p), [
        `R is 0 at p = 0 and when ${A} − ${m}p = 0, at p = ${2 * p}. The top is halfway, at p = ${p}, where R = ${p} × ${A - m * p} = ${m * p * p} dollars.`,
        `R vale 0 en p = 0 y cuando ${A} − ${m}p = 0, en p = ${2 * p}. El máximo está a medio camino, en p = ${p}, donde R = ${p} × ${A - m * p} = ${m * p * p} dólares.`])
    }
  }
}

/** Practice generators for this unit, keyed by lesson skill. */
export const P11: Partial<Record<string, (rand?: Rand) => Question>> = {
  'quadratic-graphs': axisVertex,
  'vertex-form': vertexRead,
  'solve-by-factoring': factorSolve,
  'quadratic-optimization': vertexInContext,
}
