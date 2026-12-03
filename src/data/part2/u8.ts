// Unit 8: lessons 8.x. Spec: docs/NEXT-COURSE-PLAN.md section 5; format: docs/AUTHORING.md.
import { L, type Question, type Unit } from '../../types'
import type { Rand } from '../../assessmentLogic'
import { quiz } from './kit'
import { int, nonZero, n, term, par, coef, make, undo } from '../practiceKit'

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
        L('A formula is an equation with several letters. To solve for one letter, treat the others as numbers and undo what surrounds it, just as you would solve 3x = 12. In d = rt (distance = rate × time), solve for t by dividing both sides by r: t = d/r.',
          'Una fórmula es una ecuación con varias letras. Para despejar una letra, trata las demás como números y deshaz lo que la rodea, igual que al resolver 3x = 12. En d = rt (distancia = rapidez × tiempo), despeja t dividiendo ambos lados entre r: t = d/r.'),
        L('Some formulas take two steps. To solve P = 2l + 2w (the perimeter of a rectangle) for w, subtract 2l from both sides, then divide both sides by 2: w = (P − 2l)/2. In the same way, F = 1.8C + 32 becomes C = (F − 32)/1.8. Rearrange once, then reuse the result for as many values as you like, the way a spreadsheet column does.',
          'Algunas fórmulas piden dos pasos. Para despejar w en P = 2l + 2w (el perímetro de un rectángulo de largo l y ancho w), resta 2l a ambos lados y luego divide ambos lados entre 2: w = (P − 2l)/2. Del mismo modo, F = 1.8C + 32 se convierte en C = (F − 32)/1.8. Despeja una vez y reutiliza el resultado con todos los valores que quieras, como hace una columna de una hoja de cálculo.'),
      ],
      callout: L('Divide the whole side: (P − 2l)/2, not P − 2l/2.', 'Divide todo el lado: (P − 2l)/2, no P − 2l/2.'),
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
        L('Point-slope form is y − y₁ = m(x − x₁): it builds a line from one point (x₁, y₁) and the slope m. The line through (2, 3) with slope 4 is y − 3 = 4(x − 2). Use it when the point you know is not the y-intercept: a taxi that charges $14 for a 4 km ride and $2.50 for each extra km is y − 14 = 2.5(x − 4).',
          'La forma punto-pendiente es y − y₁ = m(x − x₁): construye una recta con un punto (x₁, y₁) y la pendiente m. La recta que pasa por (2, 3) con pendiente 4 es y − 3 = 4(x − 2). Úsala cuando el punto que conoces no es la intersección con el eje y: un taxi que cobra $14 por un viaje de 4 km y $2.50 por cada km extra es y − 14 = 2.5(x − 4).'),
        L('Standard form is Ax + By = C. Its intercepts come quickly: in 3x + 2y = 12, putting x = 0 gives y = 6, and putting y = 0 gives x = 4. Solving for y gives slope-intercept form, y = −1.5x + 6. All three forms describe the same line, and each one answers a different question fastest.',
          'La forma estándar es Ax + By = C. Sus intersecciones con los ejes salen rápido: en 3x + 2y = 12, con x = 0 queda y = 6, y con y = 0 queda x = 4. Al despejar y se obtiene la forma pendiente-intercepto, y = −1.5x + 6. Las tres formas describen la misma recta, y cada una responde más rápido a una pregunta distinta.'),
      ],
      callout: L('Mind the signs. Through (−1, 5), point-slope form is y − 5 = m(x + 1).', 'Cuidado con los signos. Por (−1, 5), la forma punto-pendiente es y − 5 = m(x + 1).'),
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
        L('|x − 3| = 5 asks which numbers are 5 away from 3. There are two: 8 and −2. Split it into x − 3 = 5 or x − 3 = −5. A tolerance works the same way: a 500 g bag of rice may be off by up to 5 g, so its weight w meets |w − 500| ≤ 5.',
          '|x − 3| = 5 pregunta qué números están a 5 de distancia de 3. Hay dos: 8 y −2. Se separa en x − 3 = 5 o x − 3 = −5. Una tolerancia funciona igual: una bolsa de arroz de 500 g puede desviarse hasta 5 g, así que su peso w cumple |w − 500| ≤ 5.'),
        L('Isolate the absolute value before you split: 2|x + 1| − 4 = 6 gives 2|x + 1| = 10, then |x + 1| = 5, so x = 4 or x = −6. An absolute value is never negative, so |x| = −3 has no solution. The graph of y = |x| is a V with its vertex at (0, 0), and y = |x − h| + k moves the vertex to (h, k). For inequalities, |x − c| < d is one interval between two ends, while |x − c| > d is two rays pointing away from c.',
          'Aísla el valor absoluto antes de separar: 2|x + 1| − 4 = 6 da 2|x + 1| = 10, luego |x + 1| = 5, así que x = 4 o x = −6. Un valor absoluto nunca es negativo, por eso |x| = −3 no tiene solución. La gráfica de y = |x| es una V con el vértice en (0, 0), e y = |x − h| + k lleva el vértice a (h, k). En las desigualdades, |x − c| < d es un solo intervalo entre dos extremos, mientras que |x − c| > d son dos semirrectas que se alejan de c.'),
      ],
      callout: L('Isolate |…| before splitting. |x| = −3 has no solution.', 'Aísla |…| antes de separar. |x| = −3 no tiene solución.'),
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
        L('y > 2x + 1 is every point above the line y = 2x + 1. Draw the line dashed for > or <, because the line itself is left out, and solid for ≥ or ≤. To choose a side, test a point that is not on the line: (0, 0) gives 0 > 1, which is false, so shade the side without the origin.',
          'y > 2x + 1 son todos los puntos por encima de la recta y = 2x + 1. Dibuja la recta discontinua para > o <, porque la recta misma queda fuera, y continua para ≥ o ≤. Para elegir el lado, prueba un punto que no esté en la recta: (0, 0) da 0 > 1, que es falso, así que sombrea el lado que no contiene el origen.'),
        L('The solutions of a system are where the shadings overlap. Say tutoring pays $20 an hour (x hours) and café work pays $15 an hour (y hours), and you want to earn at least $300 while working at most 20 hours. That is 20x + 15y ≥ 300 and x + y ≤ 20. The plan (10, 8) works: 20(10) + 15(8) = 320 ≥ 300 and 10 + 8 = 18 ≤ 20.',
          'Las soluciones de un sistema están donde los sombreados se superponen. Supón que dar clases particulares paga $20 la hora (x horas) y trabajar en una cafetería paga $15 la hora (y horas), y quieres ganar al menos $300 trabajando como mucho 20 horas. Eso es 20x + 15y ≥ 300 y x + y ≤ 20. El plan (10, 8) sirve: 20(10) + 15(8) = 320 ≥ 300 y 10 + 8 = 18 ≤ 20.'),
      ],
      callout: L('A dashed line means the line itself is not included. Test a point to pick the side.', 'Una recta discontinua significa que la recta misma no está incluida. Prueba un punto para elegir el lado.'),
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
        L('Real data rarely sits exactly on a line. Plot pairs such as (hours of practice, score) as points and a trend often shows. A line of best fit runs through the middle of the points, with about as many above it as below. Its slope is the typical rate: how much y changes, on average, for each step of 1 in x.',
          'Los datos reales casi nunca caen exactamente sobre una recta. Si dibujas pares como (horas de práctica, puntuación) como puntos, a menudo aparece una tendencia. Una recta de mejor ajuste pasa por el medio de los puntos, con más o menos tantos por encima como por debajo. Su pendiente es la tasa típica: cuánto cambia y, en promedio, por cada paso de 1 en x.'),
        L('Use the line\'s equation to predict: if y = 6x + 52 fits the data, 6 hours predicts 6(6) + 52 = 88. Predict only near the data you have, because far outside it the trend may not hold. A residual is actual minus predicted. A point above the line has a positive residual and a point below it a negative one; the closer the residuals are to 0, the better the line fits.',
          'Usa la ecuación de la recta para predecir: si y = 6x + 52 se ajusta a los datos, 6 horas predicen 6(6) + 52 = 88. Predice solo cerca de los datos que tienes, porque muy lejos de ellos la tendencia puede no mantenerse. Un residuo es el valor real menos el predicho. Un punto por encima de la recta tiene residuo positivo y uno por debajo, residuo negativo; cuanto más cerca de 0 estén los residuos, mejor se ajusta la recta.'),
      ],
      callout: L('A good fit balances the points above and below it. It does not have to touch any of them.', 'Un buen ajuste equilibra los puntos de arriba y de abajo. No tiene por qué tocar ninguno.'),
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
