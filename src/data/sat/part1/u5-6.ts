import { L, type Example, type Fn, type Lesson, type Scene, type Txt } from '../../../types'
import type { Part1Lesson } from './index'

/* Part 1 units 5–6 in the new format: worked examples, figure and game config, laid over the curriculum files by id
   (see index.ts). Lesson text, Learn step and quiz stay in curriculum3.ts. */

type Plane = Extract<Scene, { kind: 'plane' }>
type XY = [number, number]
const line = (m: number, b: number): Fn => ({ type: 'line', m, b })
/** Two labelled lines on one plane: the first teal, the second amber; `more` adds points, stairs or guides. */
const two = (x: XY, y: XY, a: [Fn, Txt], b: [Fn, Txt], more: Partial<Plane> = {}): Scene =>
  ({ kind: 'plane', x, y, fns: [{ f: a[0], label: a[1], tone: 'accent' }, { f: b[0], label: b[1], tone: 'accent2' }], ...more })
const pt = (x: number, y: number) => ({ x, y, label: `(${x}, ${y})`, tone: 'ink' as const })
const bal = (left: string[], right: string[], more: Partial<Extract<Scene, { kind: 'balance' }>> = {}): Scene => ({ kind: 'balance', left, right, ...more })
const parts = (label: string, size: number, n: number) => Array.from({ length: n }, () => ({ label, size }))

/* ---------- 5.1 Solving by graphing: the crossing is the point both lines share ---------- */
const A51 = line(1, 1), B51 = line(-1, 3)
const sys51 = (more: Partial<Plane> = {}) => two([-3, 5], [-2, 6], [A51, 'y = x + 1'], [B51, 'y = −x + 3'], more)
const GRAPHING: Example[] = [
  {
    title: L('Solve y = x + 1 and y = −x + 3 by graphing', 'Resuelve y = x + 1 e y = −x + 3 graficando'),
    start: 'y = x + 1, y = −x + 3',
    scene: { kind: 'plane', x: [-3, 5], y: [-2, 6] },
    steps: [
      {
        op: 'graph', do: L('Graph y = x + 1: start at b = 1, then up 1 for each 1 right', 'Grafica y = x + 1: empieza en b = 1 y sube 1 por cada 1 a la derecha'),
        focus: 'y = x + 1', math: '(0, 1) → (1, 2) → (2, 3)',
        why: L('Slope 1 and intercept 1: the line starts at (0, 1) and climbs 1 for every 1 across.', 'Pendiente 1 e intercepto 1: la recta parte de (0, 1) y sube 1 por cada 1 de avance.'),
        scene: { kind: 'plane', x: [-3, 5], y: [-2, 6], fns: [{ f: A51, label: 'y = x + 1', tone: 'accent' }], stairs: { x: 0, y: 1, run: 1, rise: 1, count: 2 },
          points: [{ x: 0, y: 1, tone: 'accent' }, { x: 1, y: 2, tone: 'accent' }, { x: 2, y: 3, tone: 'accent' }] },
        alts: [
          { do: L('Start at (1, 0)', 'Empieza en (1, 0)'), why: L('b is where the line meets the y-axis, so the start is (0, 1): 0 across, 1 up.', 'b es donde la recta corta el eje y, así que el inicio es (0, 1): 0 a la derecha y 1 arriba.') },
          { do: L('Start at (0, 1) and go down 1 for each 1 right', 'Empieza en (0, 1) y baja 1 por cada 1 a la derecha'), why: L('In y = x + 1, the slope is +1, so the line rises as you move right.', 'En y = x + 1, la pendiente es +1, así que la recta sube al avanzar a la derecha.') },
        ],
      },
      {
        op: 'graph', do: L('Graph y = −x + 3: start at b = 3, then down 1 for each 1 right', 'Grafica y = −x + 3: empieza en b = 3 y baja 1 por cada 1 a la derecha'),
        math: '(0, 3) → (1, 2) → (2, 1)',
        why: L('Slope −1 and intercept 3: this line starts higher and falls 1 for every 1 across.', 'Pendiente −1 e intercepto 3: esta recta empieza más arriba y baja 1 por cada 1 de avance.'),
        scene: sys51({ stairs: { x: 0, y: 3, run: 1, rise: -1, count: 2 }, points: [{ x: 0, y: 3, tone: 'accent2' }, { x: 1, y: 2, tone: 'accent2' }, { x: 2, y: 1, tone: 'accent2' }] }),
        alts: [
          { do: L('Go up 1 for each 1 right', 'Sube 1 por cada 1 a la derecha'), why: L('−x means a slope of −1: the line falls as you move right. Going up would draw y = x + 3.', '−x significa pendiente −1: la recta baja al avanzar a la derecha. Subir dibujaría y = x + 3.') },
          { do: L('Start at (3, 0) on the x-axis', 'Empieza en (3, 0) sobre el eje x'), why: L('b = 3 is the y-intercept, so the line crosses the y-axis at (0, 3), not (3, 0).', 'b = 3 es el intercepto en y, así que la recta cruza el eje y en (0, 3), no en (3, 0).') },
        ],
      },
      {
        op: 'graph', do: L('Read where the lines cross', 'Lee dónde se cruzan las rectas'), focus: '(1, 2)', math: '(1, 2)',
        why: L('(1, 2) is in both lists of points: it is the one point that lies on both lines.', '(1, 2) está en las dos listas de puntos: es el único punto que está en ambas rectas.'),
        scene: sys51({ points: [pt(1, 2)] }),
        alts: [
          { do: L('Read the y-intercept (0, 1)', 'Lee el intercepto (0, 1)'), why: L('(0, 1) is only on the first line: y = −x + 3 gives 3 at x = 0, not 1.', '(0, 1) solo está en la primera recta: y = −x + 3 da 3 en x = 0, no 1.') },
          { do: L('Swap the coordinates and write (2, 1)', 'Intercambia las coordenadas y escribe (2, 1)'), why: L('x comes first and y second: the crossing sits at x = 1, y = 2, which is (1, 2).', 'x va primero e y después: el cruce está en x = 1, y = 2, que es (1, 2).') },
        ],
      },
    ],
    check: { math: '2 = 1 + 1, 2 = −1 + 3', why: L('Put x = 1, y = 2 into both equations: 1 + 1 = 2 and −1 + 3 = 2. Both hold.', 'Sustituye x = 1, y = 2 en ambas ecuaciones: 1 + 1 = 2 y −1 + 3 = 2. Las dos se cumplen.') },
    answer: L('(1, 2)', '(1, 2)'),
  },
  {
    title: L('Solve y = 2x and y = x + 3 by graphing', 'Resuelve y = 2x e y = x + 3 graficando'),
    start: 'y = 2x, y = x + 3',
    scene: { kind: 'plane', x: [-1, 11], y: [-1, 14] },
    steps: [
      {
        op: 'graph', do: L('Graph y = 2x: start at (0, 0), then up 2 for each 1 right', 'Grafica y = 2x: empieza en (0, 0) y sube 2 por cada 1 a la derecha'),
        focus: 'y = 2x', math: '(0, 0) → (1, 2) → (2, 4) → (3, 6)',
        why: L('y = 2x has b = 0, so it starts at the origin, and a slope of 2 climbs 2 for every 1 across.', 'y = 2x tiene b = 0, así que parte del origen, y una pendiente de 2 sube 2 por cada 1 de avance.'),
        scene: { kind: 'plane', x: [-1, 11], y: [-1, 14], fns: [{ f: line(2, 0), label: 'y = 2x', tone: 'accent' }], stairs: { x: 0, y: 0, run: 1, rise: 2, count: 3 } },
        alts: [
          { do: L('Go up 1 for each 2 right', 'Sube 1 por cada 2 a la derecha'), why: L('That is a slope of 1/2. The 2 in 2x is the rise for each 1 across.', 'Esa es una pendiente de 1/2. El 2 de 2x es lo que sube por cada 1 de avance.') },
          { do: L('Start at (0, 2) on the y-axis', 'Empieza en (0, 2) sobre el eje y'), why: L('2 multiplies x, so it is the slope; with no constant added, b = 0 and the line starts at (0, 0).', '2 multiplica a x, así que es la pendiente; sin constante sumada, b = 0 y la recta parte de (0, 0).') },
        ],
      },
      {
        op: 'graph', do: L('Graph y = x + 3: start at (0, 3), then up 1 for each 1 right', 'Grafica y = x + 3: empieza en (0, 3) y sube 1 por cada 1 a la derecha'),
        math: '(0, 3) → (1, 4) → (2, 5) → (3, 6)',
        why: L('This line starts higher but climbs more slowly, so the steeper y = 2x catches up with it.', 'Esta recta empieza más arriba pero sube más despacio, así que la más inclinada, y = 2x, la alcanza.'),
        scene: two([-1, 11], [-1, 14], [line(2, 0), 'y = 2x'], [line(1, 3), 'y = x + 3'], { stairs: { x: 0, y: 3, run: 1, rise: 1, count: 3 } }),
        alts: [
          { do: L('Stop at x = 1: the lines never meet', 'Para en x = 1: las rectas nunca se encuentran'), why: L('The slopes differ (2 and 1), so the lines must cross somewhere: keep going until the points match.', 'Las pendientes son distintas (2 y 1), así que las rectas se cruzan en algún punto: sigue hasta que los puntos coincidan.') },
          { do: L('Start at (0, 1) and go up 3 for each 1 right', 'Empieza en (0, 1) y sube 3 por cada 1 a la derecha'), why: L('Swapped m and b: in y = x + 3, the slope is 1 and the y-intercept is 3.', 'm y b están al revés: en y = x + 3, la pendiente es 1 y el intercepto en y es 3.') },
        ],
      },
      {
        op: 'graph', do: L('Read where the lines cross', 'Lee dónde se cruzan las rectas'), focus: '(3, 6)', math: '(3, 6)',
        why: L('(3, 6) ends both lists of points: there the two lines meet.', '(3, 6) cierra las dos listas de puntos: ahí se encuentran las dos rectas.'),
        scene: two([-1, 11], [-1, 14], [line(2, 0), 'y = 2x'], [line(1, 3), 'y = x + 3'], { points: [pt(3, 6)] }),
        alts: [
          { do: L('Read (0, 3), where the second line starts', 'Lee (0, 3), donde empieza la segunda recta'), why: L('(0, 3) is not on y = 2x: 2(0) = 0, not 3. Only a point on both lines solves the system.', '(0, 3) no está en y = 2x: 2(0) = 0, no 3. Solo un punto de las dos rectas resuelve el sistema.') },
          { do: L('Read (6, 3), swapping x and y', 'Lee (6, 3), intercambiando x e y'), why: L('At the crossing, x = 3 and y = 6, so the ordered pair is (3, 6), not (6, 3).', 'En el cruce, x = 3 e y = 6, así que el par ordenado es (3, 6), no (6, 3).') },
        ],
      },
    ],
    check: { math: '6 = 2(3), 6 = 3 + 3', why: L('Both equations hold at x = 3, y = 6: 2 × 3 = 6 and 3 + 3 = 6.', 'Las dos ecuaciones se cumplen en x = 3, y = 6: 2 × 3 = 6 y 3 + 3 = 6.') },
    answer: L('(3, 6)', '(3, 6)'),
  },
  {
    title: L('When lines never meet: y = 3x + 1 and y = 3x − 4', 'Cuando las rectas nunca se encuentran: y = 3x + 1 e y = 3x − 4'),
    start: 'y = 3x + 1, y = 3x − 4',
    scene: { kind: 'plane', x: [-1, 3], y: [-5, 7] },
    steps: [
      {
        op: 'rewrite', do: L('Read the slope and intercept of each line', 'Lee la pendiente y el intercepto de cada recta'), math: 'm = 3, b = 1 | m = 3, b = −4',
        why: L('In y = mx + b the number times x is the slope and the number added on is the intercept.', 'En y = mx + b, el número que multiplica a x es la pendiente y el número que se suma es el intercepto.'),
        alts: [
          { do: L('Read b = 3 for both lines', 'Lee b = 3 en ambas rectas'), why: L('3 multiplies x, so it is the slope m. The intercepts are the numbers on their own: 1 and −4.', '3 multiplica a x, así que es la pendiente m. Los interceptos son los números solos: 1 y −4.') },
          { do: L('Read b = 4 for the second line', 'Lee b = 4 en la segunda recta'), why: L('The minus sign belongs to the intercept: y = 3x − 4 has b = −4, below the x-axis.', 'El signo menos pertenece al intercepto: y = 3x − 4 tiene b = −4, por debajo del eje x.') },
        ],
      },
      {
        op: 'graph', do: L('Graph both lines from their intercepts', 'Grafica ambas rectas desde sus interceptos'), math: '(0, 1) → (1, 4) | (0, −4) → (1, −1)',
        why: L('Each line climbs 3 for every 1 across, so the gap between them is the same everywhere.', 'Cada recta sube 3 por cada 1 de avance, así que la distancia entre ellas es la misma en todas partes.'),
        scene: two([-1, 3], [-5, 7], [line(3, 1), 'y = 3x + 1'], [line(3, -4), 'y = 3x − 4'],
          { points: [{ x: 0, y: 1, tone: 'accent' }, { x: 1, y: 4, tone: 'accent' }, { x: 0, y: -4, tone: 'accent2' }, { x: 1, y: -1, tone: 'accent2' }] }),
        alts: [
          { do: L('Extend the lines until they cross', 'Prolonga las rectas hasta que se crucen'), why: L('With the same slope they rise side by side forever: extending them never closes the gap.', 'Con la misma pendiente suben lado a lado para siempre: prolongarlas nunca cierra la distancia.') },
          { do: L('Plot the second line starting at (0, 4)', 'Grafica la segunda recta empezando en (0, 4)'), why: L('b = −4 is below the x-axis, so the second line starts at (0, −4), not (0, 4).', 'b = −4 está por debajo del eje x, así que la segunda recta empieza en (0, −4), no en (0, 4).') },
        ],
      },
      {
        op: 'rewrite', do: L('Compare: same slope, different intercepts', 'Compara: misma pendiente, distinto intercepto'), math: '1 ≠ −4',
        why: L('Equal slopes with different intercepts mean parallel lines: they never meet, so no point solves both equations.', 'Pendientes iguales con interceptos distintos son rectas paralelas: nunca se encuentran, así que ningún punto cumple las dos ecuaciones.'),
        alts: [
          { do: L('Conclude there are infinitely many solutions', 'Concluye que hay infinitas soluciones'), why: L('That needs the same slope AND the same intercept: one line drawn twice. Here b is 1 and −4.', 'Eso requiere la misma pendiente Y el mismo intercepto: una recta dibujada dos veces. Aquí b vale 1 y −4.') },
          { do: L('Say the solution is (3, 3) because both slopes are 3', 'Di que la solución es (3, 3) porque ambas pendientes son 3'), why: L('The slope tells steepness, not a shared point. Parallel lines never intersect, so there is no solution.', 'La pendiente indica inclinación, no un punto común. Las rectas paralelas nunca se cruzan, así que no hay solución.') },
        ],
      },
    ],
    check: { math: '(3x + 1) − (3x − 4) = 5', why: L('Subtract one line from the other: at every x the first is exactly 5 above the second, so the gap never reaches 0.', 'Resta una recta de la otra: en cada x la primera está exactamente 5 por encima de la segunda, así que la distancia nunca llega a 0.') },
    answer: L('No solution: the lines are parallel.', 'Sin solución: las rectas son paralelas.'),
  },
]
const GRAPHING_FIGURE: Lesson['figure'] = {
  scene: sys51({ points: [pt(1, 2)] }),
  caption: L('Each line is every point that makes its equation true. Where they cross, at (1, 2), both equations are true at once: that point is the solution.', 'Cada recta son todos los puntos que cumplen su ecuación. Donde se cruzan, en (1, 2), las dos ecuaciones se cumplen a la vez: ese punto es la solución.'),
}

/* ---------- 5.2 Substitution: the balance for the one-letter equation, the plane for the answer ---------- */
const sys52a = (more: Partial<Plane> = {}) => two([-1, 8], [-1, 9], [line(1, 2), 'y = x + 2'], [line(-1, 8), 'x + y = 8'], more)
const sys52b = (more: Partial<Plane> = {}) => two([-1, 6], [-2, 12], [line(3, -1), 'y = 3x − 1'], [line(-1, 11), 'x + y = 11'], more)
const sys52c = (more: Partial<Plane> = {}) => two([-1, 8], [-3, 9], [line(1, -2), 'x = y + 2'], [line(-2, 13), '2x + y = 13'], more)
const SELF = { do: L('Substitute into the equation it came from', 'Sustituye en la misma ecuación de donde salió'), why: L('Putting the expression back into its own equation only gives something like 8 = 8, always true, and finds nothing. Use the OTHER equation.', 'Volver a poner la expresión en su propia ecuación solo da algo como 8 = 8, siempre cierto, y no halla nada. Usa la OTRA ecuación.') }
const SUBSTITUTION: Example[] = [
  {
    title: L('Solve y = x + 2 and x + y = 8', 'Resuelve y = x + 2 y x + y = 8'),
    start: 'y = x + 2, x + y = 8',
    scene: sys52a(),
    steps: [
      {
        op: 'substitute', do: L('Replace y in x + y = 8 with (x + 2)', 'Reemplaza y en x + y = 8 por (x + 2)'), focus: '+ y', math: 'x + (x + 2) = 8',
        why: L('The first equation says y and x + 2 are equal, so x + 2 can take y’s place. Now only x is unknown.', 'La primera ecuación dice que y y x + 2 son iguales, así que x + 2 puede ocupar el lugar de y. Ahora solo x es desconocida.'),
        scene: bal(['x', 'x', '2'], ['8'], { label: L('The left pan holds x and the x + 2 that replaced y; the right pan holds 8.', 'El platillo izquierdo tiene x y el x + 2 que reemplazó a y; el derecho tiene 8.') }),
        alts: [SELF, { do: L('Replace y with x', 'Reemplaza y por x'), why: L('y equals x + 2, not x: the 2 must come along, in brackets.', 'y es igual a x + 2, no a x: el 2 también debe ir, entre paréntesis.') }],
      },
      {
        op: 'combine', do: L('Combine like terms: x + x = 2x', 'Combina términos semejantes: x + x = 2x'), focus: 'x + (x + 2)', math: '2x + 2 = 8',
        why: L('The brackets only kept the substitution together. Two x’s make 2x, and the 2 stays.', 'Los paréntesis solo mantenían junta la sustitución. Dos x forman 2x, y el 2 se queda.'),
        scene: bal(['2x', '2'], ['8']),
        alts: [
          { do: L('Write x² + 2 = 8', 'Escribe x² + 2 = 8'), why: L('x + x is two x’s added: 2x. x² would be x times x.', 'x + x son dos x sumadas: 2x. x² sería x por x.') },
          { do: L('Combine all three terms into 4x = 8', 'Combina los tres términos en 4x = 8'), why: L('The 2 is a constant with no x, so only x + x combines: 2x + 2 = 8.', 'El 2 es una constante sin x, así que solo se combina x + x: 2x + 2 = 8.') },
        ],
      },
      {
        op: 'both', do: L('Subtract 2 from both sides', 'Resta 2 en ambos lados'), sym: '−2', focus: '+ 2', math: '2x = 6',
        why: L('Take the 2 off both pans so they stay level.', 'Quita el 2 de ambos platillos para que sigan nivelados.'),
        scene: bal(['2x'], ['6'], { leave: [['2'], ['2']] }),
        alts: [
          { do: L('Subtract 2 from the left side only', 'Resta 2 solo del lado izquierdo'), why: L('Then the sides are no longer equal and the scale tips. Whatever you do to one side, do to the other.', 'Entonces los lados dejan de ser iguales y la balanza se inclina. Lo que hagas a un lado, hazlo también al otro.') },
          { do: L('Add 2 to both sides', 'Suma 2 en ambos lados'), why: L('That gives 2x + 4 = 10 instead of clearing + 2. Undo addition by subtracting 2.', 'Eso da 2x + 4 = 10 en vez de quitar + 2. Deshaz la suma restando 2.') },
        ],
      },
      {
        op: 'both', do: L('Divide both sides by 2', 'Divide ambos lados entre 2'), sym: '÷2', focus: '2x', math: 'x = 3',
        why: L('2x is two equal groups of x; sharing both pans into 2 groups leaves one x balancing 3.', '2x son dos grupos iguales de x; repartir ambos platillos en 2 grupos deja una x equilibrando 3.'),
        scene: bal(['x'], ['3'], { groups: 2 }),
        alts: [
          { do: L('Subtract 2 from both sides', 'Resta 2 en ambos lados'), why: L('2x is 2 times x: undo a multiplication by dividing, not subtracting.', '2x es 2 por x: una multiplicación se deshace dividiendo, no restando.') },
          { do: L('Multiply both sides by 2', 'Multiplica ambos lados por 2'), why: L('That gives 4x = 12, moving further from x on its own. Undo × 2 with ÷ 2.', 'Eso da 4x = 12, alejándote de x sola. Deshaz × 2 con ÷ 2.') },
        ],
      },
      {
        op: 'substitute', do: L('Put x = 3 into y = x + 2', 'Sustituye x = 3 en y = x + 2'), focus: 'x = 3', math: 'x = 3, y = 3 + 2 = 5',
        why: L('Halfway is not done: the simpler equation turns x = 3 into the matching y.', 'A mitad de camino no basta: la ecuación más simple convierte x = 3 en la y que le corresponde.'),
        scene: sys52a({ points: [pt(3, 5)] }),
        alts: [
          { do: L('Stop: the answer is x = 3', 'Para: la respuesta es x = 3'), why: L('A system asks for a point (x, y). Without y the answer is only half there.', 'Un sistema pide un punto (x, y). Sin y la respuesta está a medias.') },
          { do: L('Substitute 3 for y instead of x: 3 = x + 2', 'Sustituye y por 3 en vez de x: 3 = x + 2'), why: L('We solved for x = 3, not y = 3: put 3 into the x-slot to find y = 5.', 'Despejamos x = 3, no y = 3: pon el 3 en el lugar de x para hallar y = 5.') },
        ],
      },
    ],
    check: { math: '5 = 3 + 2, 3 + 5 = 8', why: L('Put (3, 5) into both original equations: 3 + 2 = 5 and 3 + 5 = 8. Both hold.', 'Sustituye (3, 5) en las dos ecuaciones originales: 3 + 2 = 5 y 3 + 5 = 8. Las dos se cumplen.') },
    answer: L('(3, 5)', '(3, 5)'),
  },
  {
    title: L('Solve y = 3x − 1 and x + y = 11', 'Resuelve y = 3x − 1 y x + y = 11'),
    start: 'y = 3x − 1, x + y = 11',
    scene: sys52b(),
    steps: [
      {
        op: 'substitute', do: L('Replace y in x + y = 11 with (3x − 1)', 'Reemplaza y en x + y = 11 por (3x − 1)'), focus: '+ y', math: 'x + (3x − 1) = 11',
        why: L('y is already alone, so the whole expression 3x − 1 goes in its place, brackets and all.', 'y ya está despejada, así que toda la expresión 3x − 1 ocupa su lugar, con paréntesis y todo.'),
        scene: bal(['x', '3x', '−1'], ['11']),
        alts: [
          SELF,
          { do: L('Replace x with (3x − 1) instead of y', 'Reemplaza x por (3x − 1) en vez de y'), why: L('The first equation gives y = 3x − 1, so (3x − 1) replaces y, leaving one unknown x.', 'La primera ecuación da y = 3x − 1, así que (3x − 1) reemplaza a y, dejando una sola incógnita x.') },
        ],
      },
      {
        op: 'combine', do: L('Combine like terms: x + 3x = 4x', 'Combina términos semejantes: x + 3x = 4x'), focus: 'x + (3x − 1)', math: '4x − 1 = 11',
        why: L('x and 3x are like terms, together 4x. The −1 stays.', 'x y 3x son términos semejantes, juntos 4x. El −1 se queda.'),
        scene: bal(['4x', '−1'], ['11']),
        alts: [
          { do: L('Write 3x − 1 = 11', 'Escribe 3x − 1 = 11'), why: L('The x outside the brackets counts too: x + 3x = 4x.', 'La x de fuera del paréntesis también cuenta: x + 3x = 4x.') },
          { do: L('Combine 3x − 1 into 2x', 'Combina 3x − 1 en 2x'), why: L('−1 is a constant and cannot combine with 3x; combine x + 3x = 4x and keep − 1.', '−1 es una constante y no se puede combinar con 3x; combina x + 3x = 4x y conserva − 1.') },
        ],
      },
      {
        op: 'both', do: L('Add 1 to both sides', 'Suma 1 en ambos lados'), sym: '+1', focus: '− 1', math: '4x = 12',
        why: L('Adding 1 cancels the −1, because −1 + 1 = 0. Add the same 1 on the right.', 'Sumar 1 anula el −1, porque −1 + 1 = 0. Suma el mismo 1 a la derecha.'),
        scene: bal(['4x'], ['12'], { arrive: [['1'], ['1']], leave: [['−1'], []] }),
        alts: [
          { do: L('Subtract 1 from both sides', 'Resta 1 en ambos lados'), why: L('That gives 4x − 2 = 10: the −1 grows. Undo subtracting with adding.', 'Eso da 4x − 2 = 10: el −1 crece. Deshaz la resta con una suma.') },
          { do: L('Divide both sides by 4 first', 'Divide primero ambos lados entre 4'), why: L('Allowed, but it creates fractions: x − 1/4 = 11/4. Clear the − 1 first to keep whole numbers.', 'Se puede, pero crea fracciones: x − 1/4 = 11/4. Quita primero el − 1 para mantener enteros.') },
        ],
      },
      {
        op: 'both', do: L('Divide both sides by 4', 'Divide ambos lados entre 4'), sym: '÷4', focus: '4x', math: 'x = 3',
        why: L('4x is four equal groups of x; sharing both pans into 4 leaves one x balancing 3.', '4x son cuatro grupos iguales de x; repartir ambos platillos en 4 deja una x equilibrando 3.'),
        scene: bal(['x'], ['3'], { groups: 4 }),
        alts: [
          { do: L('Subtract 4 from both sides', 'Resta 4 en ambos lados'), why: L('4x is 4 times x: subtracting 4 does not undo a multiplication.', '4x es 4 por x: restar 4 no deshace una multiplicación.') },
          { do: L('Multiply both sides by 4', 'Multiplica ambos lados por 4'), why: L('That gives 16x = 48 instead of isolating x. Undo × 4 with ÷ 4.', 'Eso da 16x = 48 en vez de despejar x. Deshaz × 4 con ÷ 4.') },
        ],
      },
      {
        op: 'substitute', do: L('Put x = 3 into y = 3x − 1', 'Sustituye x = 3 en y = 3x − 1'), focus: 'x = 3', math: 'x = 3, y = 3(3) − 1 = 8',
        why: L('The equation with y alone hands you y in one line.', 'La ecuación con y despejada te da y en una sola línea.'),
        scene: sys52b({ points: [pt(3, 8)] }),
        alts: [
          { do: L('Write y = 33 − 1', 'Escribe y = 33 − 1'), why: L('3x with x = 3 is 3 times 3 = 9, not the digits 3 and 3 side by side. Write it as 3(3).', '3x con x = 3 es 3 por 3 = 9, no los dígitos 3 y 3 juntos. Escríbelo como 3(3).') },
          { do: L('Stop: the solution is x = 3', 'Para: la solución es x = 3'), why: L('A system of two equations needs both coordinates (x, y): substitute x = 3 to find y = 8.', 'Un sistema de dos ecuaciones necesita ambas coordenadas (x, y): sustituye x = 3 para hallar y = 8.') },
        ],
      },
    ],
    check: { math: '8 = 3(3) − 1, 3 + 8 = 11', why: L('Put (3, 8) into both equations: 9 − 1 = 8 and 3 + 8 = 11.', 'Sustituye (3, 8) en las dos ecuaciones: 9 − 1 = 8 y 3 + 8 = 11.') },
    answer: L('(3, 8)', '(3, 8)'),
  },
  {
    title: L('Solve x = y + 2 and 2x + y = 13', 'Resuelve x = y + 2 y 2x + y = 13'),
    start: 'x = y + 2, 2x + y = 13',
    scene: sys52c(),
    steps: [
      {
        op: 'substitute', do: L('Replace x in 2x + y = 13 with (y + 2)', 'Reemplaza x en 2x + y = 13 por (y + 2)'), focus: '2x', math: '2(y + 2) + y = 13',
        why: L('Here x is the letter on its own, so (y + 2) takes x’s place. The 2 in 2x now multiplies the whole bracket.', 'Aquí la letra despejada es x, así que (y + 2) ocupa su lugar. El 2 de 2x ahora multiplica todo el paréntesis.'),
        alts: [
          { do: L('Write 2y + 2 + y = 13', 'Escribe 2y + 2 + y = 13'), why: L('2x is 2 times x, so it becomes 2 times (y + 2). Without brackets the 2 only reaches the y.', '2x es 2 por x, así que se convierte en 2 por (y + 2). Sin paréntesis el 2 solo llega a la y.') },
          { do: L('Replace y with (y + 2) instead of x', 'Reemplaza y por (y + 2) en vez de x'), why: L('The first equation gives x = y + 2, so (y + 2) replaces x, not y.', 'La primera ecuación da x = y + 2, así que (y + 2) reemplaza a x, no a y.') },
        ],
      },
      {
        op: 'distribute', do: L('Distribute the 2, then combine the y-terms', 'Distribuye el 2 y luego combina los términos en y'), focus: '2(y + 2) + y', math: '3y + 4 = 13',
        why: L('2(y + 2) = 2y + 4, and 2y + y = 3y. The 4 is 2 × 2.', '2(y + 2) = 2y + 4, y 2y + y = 3y. El 4 es 2 × 2.'),
        scene: bal(['3y', '4'], ['13']),
        alts: [
          { do: L('Write 3y + 2 = 13', 'Escribe 3y + 2 = 13'), why: L('The 2 multiplies both terms in the bracket: 2 × 2 = 4, not 2.', 'El 2 multiplica los dos términos del paréntesis: 2 × 2 = 4, no 2.') },
          { do: L('Distribute 2 to the outside y too: 4y + 4 = 13', 'Distribuye el 2 también a la y de fuera: 4y + 4 = 13'), why: L('The 2 multiplies only what is inside (y + 2), giving 2y + 4; then 2y + y = 3y.', 'El 2 multiplica solo lo que está dentro de (y + 2), dando 2y + 4; luego 2y + y = 3y.') },
        ],
      },
      {
        op: 'both', do: L('Subtract 4 from both sides', 'Resta 4 en ambos lados'), sym: '−4', focus: '+ 4', math: '3y = 9',
        why: L('Take the 4 off both pans to leave the y-terms alone.', 'Quita el 4 de ambos platillos para dejar solos los términos en y.'),
        scene: bal(['3y'], ['9'], { leave: [['4'], ['4']] }),
        alts: [
          { do: L('Divide both sides by 3', 'Divide ambos lados entre 3'), why: L('Allowed, but 4 does not share into 3 evenly: y + 4/3 = 13/3. Take the 4 off first.', 'Se puede, pero 4 no se reparte en 3 partes enteras: y + 4/3 = 13/3. Quita primero el 4.') },
          { do: L('Add 4 to both sides', 'Suma 4 en ambos lados'), why: L('That gives 3y + 8 = 17: the constant grows instead of clearing. Undo + 4 with − 4.', 'Eso da 3y + 8 = 17: la constante crece en vez de desaparecer. Deshaz + 4 con − 4.') },
        ],
      },
      {
        op: 'both', do: L('Divide both sides by 3', 'Divide ambos lados entre 3'), sym: '÷3', focus: '3y', math: 'y = 3',
        why: L('3y is three equal groups of y; one group balances 3.', '3y son tres grupos iguales de y; un grupo equilibra 3.'),
        scene: bal(['y'], ['3'], { groups: 3 }),
        alts: [
          { do: L('Subtract 3 from both sides', 'Resta 3 en ambos lados'), why: L('3y is 3 times y: undo it by dividing.', '3y es 3 por y: se deshace dividiendo.') },
          { do: L('Multiply both sides by 3', 'Multiplica ambos lados por 3'), why: L('That gives 9y = 27 instead of one y. Undo × 3 with ÷ 3.', 'Eso da 9y = 27 en vez de una y. Deshaz × 3 con ÷ 3.') },
        ],
      },
      {
        op: 'substitute', do: L('Put y = 3 into x = y + 2', 'Sustituye y = 3 en x = y + 2'), focus: 'y = 3', math: 'y = 3, x = 3 + 2 = 5',
        why: L('The equation with x alone gives x straight away.', 'La ecuación con x despejada da x enseguida.'),
        scene: sys52c({ points: [pt(5, 3)] }),
        alts: [
          { do: L('Write the answer as (3, 5)', 'Escribe la respuesta como (3, 5)'), why: L('A point lists x first: x = 5 and y = 3 make (5, 3). (3, 5) is a different point.', 'Un punto pone primero x: x = 5 e y = 3 forman (5, 3). (3, 5) es otro punto.') },
          { do: L('Stop: the solution is y = 3', 'Para: la solución es y = 3'), why: L('We still need x to complete the point (x, y): put y = 3 into x = y + 2 to get x = 5.', 'Aún hace falta x para completar el punto (x, y): pon y = 3 en x = y + 2 para obtener x = 5.') },
        ],
      },
    ],
    check: { math: '5 = 3 + 2, 2(5) + 3 = 13', why: L('Put (5, 3) into both equations: 3 + 2 = 5 and 10 + 3 = 13.', 'Sustituye (5, 3) en las dos ecuaciones: 3 + 2 = 5 y 10 + 3 = 13.') },
    answer: L('(5, 3)', '(5, 3)'),
  },
]
const SUBSTITUTION_FIGURE: Lesson['figure'] = {
  scene: sys52a({ points: [pt(3, 5)] }),
  caption: L('Substitution finds this crossing without drawing: put x + 2 in place of y in x + y = 8, solve x + (x + 2) = 8 to get x = 3, then y = 3 + 2 = 5.', 'La sustitución halla este cruce sin dibujar: pon x + 2 en lugar de y en x + y = 8, resuelve x + (x + 2) = 8 para obtener x = 3 y luego y = 3 + 2 = 5.'),
}
// The game's system is new, so the learner solves one they have not watched.
const sys52g = (more: Partial<Plane> = {}) => two([-1, 6], [-1, 11], [line(1, 1), 'y = x + 1'], [line(-2, 10), '2x + y = 10'], more)
const SUBSTITUTION_GAME: Example = {
  title: L('Solve y = x + 1 and 2x + y = 10', 'Resuelve y = x + 1 y 2x + y = 10'),
  start: 'y = x + 1, 2x + y = 10',
  scene: sys52g(),
  steps: [
    {
      op: 'substitute', do: L('Replace y in 2x + y = 10 with (x + 1)', 'Reemplaza y en 2x + y = 10 por (x + 1)'), focus: '+ y', math: '2x + (x + 1) = 10',
      why: L('y and x + 1 are equal, so x + 1 can stand in for y. One unknown is left.', 'y y x + 1 son iguales, así que x + 1 puede ocupar el lugar de y. Queda una sola incógnita.'),
      scene: bal(['2x', 'x', '1'], ['10']),
      alts: [SELF, { do: L('Add the two equations', 'Suma las dos ecuaciones'), why: L('Nothing cancels that way: y + y gives 2y. Substitution uses the y that is already alone.', 'Así no se anula nada: y + y da 2y. La sustitución usa la y que ya está despejada.') }],
    },
    {
      op: 'combine', do: L('Combine like terms: 2x + x = 3x', 'Combina términos semejantes: 2x + x = 3x'), focus: '2x + (x + 1)', math: '3x + 1 = 10',
      why: L('2x and the x from the bracket are like terms, 3x together. The 1 stays.', '2x y la x del paréntesis son términos semejantes, juntos 3x. El 1 se queda.'),
      scene: bal(['3x', '1'], ['10']),
      alts: [{ do: L('Write 2x + 1 = 10', 'Escribe 2x + 1 = 10'), why: L('The x from the bracket counts too: 2x + x = 3x.', 'La x del paréntesis también cuenta: 2x + x = 3x.') }],
    },
    {
      op: 'both', do: L('Subtract 1 from both sides', 'Resta 1 en ambos lados'), sym: '−1', focus: '+ 1', math: '3x = 9',
      why: L('Take the 1 off both pans to keep them level.', 'Quita el 1 de ambos platillos para que sigan nivelados.'),
      scene: bal(['3x'], ['9'], { leave: [['1'], ['1']] }),
      alts: [{ do: L('Divide both sides by 3', 'Divide ambos lados entre 3'), why: L('Allowed, but it splits the 1 too: x + 1/3 = 10/3. Take the 1 off first.', 'Se puede, pero también parte el 1: x + 1/3 = 10/3. Quita primero el 1.') }],
    },
    {
      op: 'both', do: L('Divide both sides by 3', 'Divide ambos lados entre 3'), sym: '÷3', focus: '3x', math: 'x = 3',
      why: L('3x is three equal groups of x; one group balances 3.', '3x son tres grupos iguales de x; un grupo equilibra 3.'),
      scene: bal(['x'], ['3'], { groups: 3 }),
      alts: [{ do: L('Subtract 3 from both sides', 'Resta 3 en ambos lados'), why: L('3x is 3 times x: undo it by dividing.', '3x es 3 por x: se deshace dividiendo.') }],
    },
    {
      op: 'substitute', do: L('Put x = 3 into y = x + 1', 'Sustituye x = 3 en y = x + 1'), focus: 'x = 3', math: 'x = 3, y = 3 + 1 = 4',
      why: L('x alone is half an answer; y = x + 1 gives the matching y.', 'x sola es media respuesta; y = x + 1 da la y que le corresponde.'),
      scene: sys52g({ points: [pt(3, 4)] }),
      alts: [{ do: L('Stop: the answer is x = 3', 'Para: la respuesta es x = 3'), why: L('A system asks for a point (x, y): find y too.', 'Un sistema pide un punto (x, y): halla también y.') }],
    },
  ],
  check: { math: '4 = 3 + 1, 2(3) + 4 = 10', why: L('Put (3, 4) into both equations: 3 + 1 = 4 and 6 + 4 = 10.', 'Sustituye (3, 4) en las dos ecuaciones: 3 + 1 = 4 y 6 + 4 = 10.') },
  answer: L('(3, 4)', '(3, 4)'),
}

/* ---------- 5.3 Elimination: stack, add or subtract, then back-substitute ---------- */
const sys53a = (more: Partial<Plane> = {}) => two([-1, 11], [-3, 11], [line(-1, 10), 'x + y = 10'], [line(1, -2), 'x − y = 2'], more)
const sys53b = (more: Partial<Plane> = {}) => two([-1, 9], [-5, 12], [line(-2, 11), '2x + y = 11'], [line(1, -4), 'x − y = 4'], more)
const sys53c = (more: Partial<Plane> = {}) => two([-1, 8], [-1, 7], [line(-1, 6), 'x + y = 6'], [line(-2 / 3, 14 / 3), '2x + 3y = 14'], more)
const ELIMINATION: Example[] = [
  {
    title: L('Solve x + y = 10 and x − y = 2', 'Resuelve x + y = 10 y x − y = 2'),
    start: 'x + y = 10, x − y = 2',
    scene: sys53a(),
    steps: [
      {
        op: 'eliminate', do: L('Add the equations: +y and −y make 0', 'Suma las ecuaciones: +y y −y suman 0'), sym: '+', math: '2x = 12',
        why: L('Both sides of x − y = 2 are equal, so adding them to x + y = 10 adds the same amount to both sides. The y’s cancel.', 'Los dos lados de x − y = 2 son iguales, así que sumarlos a x + y = 10 suma lo mismo en ambos lados. Las y se anulan.'),
        alts: [
          { do: L('Add only the left sides: 2x = 10', 'Suma solo los lados izquierdos: 2x = 10'), why: L('The right sides are added too: 10 + 2 = 12. Otherwise the two sides stop being equal.', 'Los lados derechos también se suman: 10 + 2 = 12. Si no, los dos lados dejan de ser iguales.') },
          { do: L('Multiply the second equation by 2 first', 'Multiplica primero la segunda ecuación por 2'), why: L('No need: +y and −y are already opposites, so adding cancels y straight away.', 'No hace falta: +y y −y ya son opuestos, así que sumar anula y enseguida.') },
        ],
      },
      {
        op: 'both', do: L('Divide both sides by 2', 'Divide ambos lados entre 2'), sym: '÷2', focus: '2x', math: 'x = 6',
        why: L('2x is two x’s; halving both sides leaves one. On the graph, x = 6 is the vertical line through the crossing.', '2x son dos x; partir a la mitad ambos lados deja una. En la gráfica, x = 6 es la recta vertical que pasa por el cruce.'),
        scene: sys53a({ segments: [{ from: [6, -3], to: [6, 11], tone: 'muted' }] }),
        alts: [
          { do: L('Subtract 2 from both sides', 'Resta 2 en ambos lados'), why: L('2x is 2 times x: divide by 2, don’t subtract.', '2x es 2 por x: divide entre 2, no restes.') },
          { do: L('Multiply both sides by 2', 'Multiplica ambos lados por 2'), why: L('That gives 4x = 24, further from x on its own. Undo × 2 with ÷ 2.', 'Eso da 4x = 24, más lejos de x sola. Deshaz × 2 con ÷ 2.') },
        ],
      },
      {
        op: 'substitute', do: L('Put x = 6 into x + y = 10', 'Sustituye x = 6 en x + y = 10'), focus: 'x = 6', math: '6 + y = 10',
        why: L('Either original equation now gives y; x + y = 10 has no minus sign to trip on.', 'Cualquiera de las ecuaciones originales da ahora y; x + y = 10 no tiene signo menos con el que tropezar.'),
        alts: [
          { do: L('Put x = 6 into 2x = 12', 'Sustituye x = 6 en 2x = 12'), why: L('2x = 12 has no y in it: it only says 12 = 12. Use one of the original equations.', '2x = 12 no tiene y: solo dice 12 = 12. Usa una de las ecuaciones originales.') },
          { do: L('Stop: the solution is x = 6', 'Para: la solución es x = 6'), why: L('A system solution is a pair (x, y): substitute x = 6 into an original equation to find y.', 'La solución de un sistema es un par (x, y): sustituye x = 6 en una ecuación original para hallar y.') },
        ],
      },
      {
        op: 'both', do: L('Subtract 6 from both sides', 'Resta 6 en ambos lados'), sym: '−6', focus: '6', math: 'y = 4',
        why: L('The 6 is added to y, so taking 6 off both sides leaves y alone.', 'El 6 está sumado a y, así que quitar 6 de ambos lados deja y sola.'),
        scene: sys53a({ points: [pt(6, 4)] }),
        alts: [
          { do: L('Add 6 to both sides', 'Suma 6 en ambos lados'), why: L('That gives 12 + y = 16. Undo adding 6 by subtracting 6.', 'Eso da 12 + y = 16. Deshaz el + 6 restando 6.') },
          { do: L('Divide both sides by 6', 'Divide ambos lados entre 6'), why: L('6 is added to y, not multiplying y: undo + 6 by subtracting 6.', 'El 6 está sumado a y, no multiplicando a y: deshaz + 6 restando 6.') },
        ],
      },
    ],
    check: { math: '6 + 4 = 10, 6 − 4 = 2', why: L('Put (6, 4) into both equations: 6 + 4 = 10 and 6 − 4 = 2.', 'Sustituye (6, 4) en las dos ecuaciones: 6 + 4 = 10 y 6 − 4 = 2.') },
    answer: L('(6, 4)', '(6, 4)'),
  },
  {
    title: L('Solve 2x + y = 11 and x − y = 4', 'Resuelve 2x + y = 11 y x − y = 4'),
    start: '2x + y = 11, x − y = 4',
    scene: sys53b(),
    steps: [
      {
        op: 'eliminate', do: L('Add the equations: +y and −y make 0', 'Suma las ecuaciones: +y y −y suman 0'), sym: '+', math: '3x = 15',
        why: L('+y faces −y, so adding cancels y: 2x + x = 3x and 11 + 4 = 15.', '+y está frente a −y, así que sumar anula y: 2x + x = 3x y 11 + 4 = 15.'),
        alts: [
          { do: L('Subtract the equations', 'Resta las ecuaciones'), why: L('Then y does not cancel: y − (−y) = 2y, giving x + 2y = 7. Opposites cancel when you add.', 'Entonces y no se anula: y − (−y) = 2y, y queda x + 2y = 7. Los opuestos se anulan al sumar.') },
          { do: L('Add only the left sides: 3x = 11', 'Suma solo los lados izquierdos: 3x = 11'), why: L('Both right sides must be added too: 11 + 4 = 15, so the equation stays true.', 'También hay que sumar los dos lados derechos: 11 + 4 = 15, para que la ecuación siga siendo verdadera.') },
        ],
      },
      {
        op: 'both', do: L('Divide both sides by 3', 'Divide ambos lados entre 3'), sym: '÷3', focus: '3x', math: 'x = 5',
        why: L('3x is three equal groups of x; one group is 15 ÷ 3 = 5.', '3x son tres grupos iguales de x; un grupo es 15 ÷ 3 = 5.'),
        scene: sys53b({ segments: [{ from: [5, -5], to: [5, 12], tone: 'muted' }] }),
        alts: [
          { do: L('Subtract 3 from both sides', 'Resta 3 en ambos lados'), why: L('3x is 3 times x: undo it by dividing.', '3x es 3 por x: se deshace dividiendo.') },
          { do: L('Multiply both sides by 3', 'Multiplica ambos lados por 3'), why: L('That gives 9x = 45 instead of one x. Undo × 3 with ÷ 3.', 'Eso da 9x = 45 en vez de una x. Deshaz × 3 con ÷ 3.') },
        ],
      },
      {
        op: 'substitute', do: L('Put x = 5 into 2x + y = 11', 'Sustituye x = 5 en 2x + y = 11'), focus: 'x = 5', math: '2(5) + y = 11',
        why: L('Write 2(5) with brackets: 2x means 2 times x.', 'Escribe 2(5) con paréntesis: 2x significa 2 por x.'),
        alts: [
          { do: L('Write 25 + y = 11', 'Escribe 25 + y = 11'), why: L('2x with x = 5 is 2 times 5 = 10, not the digits 2 and 5 side by side.', '2x con x = 5 es 2 por 5 = 10, no los dígitos 2 y 5 juntos.') },
          { do: L('Put 5 in for y instead: 2x + 5 = 11', 'Pon 5 en lugar de y: 2x + 5 = 11'), why: L('We found x = 5, not y = 5: replace x in 2x + y = 11 so only y remains.', 'Hallamos x = 5, no y = 5: reemplaza x en 2x + y = 11 para que solo quede y.') },
        ],
      },
      {
        op: 'both', do: L('Subtract 10 from both sides', 'Resta 10 en ambos lados'), sym: '−10', focus: '2(5)', math: 'y = 1',
        why: L('2(5) is 10; taking 10 off both sides leaves y = 11 − 10 = 1.', '2(5) es 10; quitar 10 de ambos lados deja y = 11 − 10 = 1.'),
        scene: sys53b({ points: [pt(5, 1)] }),
        alts: [
          { do: L('Subtract 2 from both sides', 'Resta 2 en ambos lados'), why: L('2(5) is one amount, 10: take all of it away.', '2(5) es una sola cantidad, 10: quítala entera.') },
          { do: L('Add 10 to both sides', 'Suma 10 en ambos lados'), why: L('2(5) = 10 is added to y, so adding 10 gives 20 + y = 21 instead of isolating y.', '2(5) = 10 está sumado a y, así que sumar 10 da 20 + y = 21 en vez de despejar y.') },
        ],
      },
    ],
    check: { math: '2(5) + 1 = 11, 5 − 1 = 4', why: L('Put (5, 1) into both equations: 10 + 1 = 11 and 5 − 1 = 4.', 'Sustituye (5, 1) en las dos ecuaciones: 10 + 1 = 11 y 5 − 1 = 4.') },
    answer: L('(5, 1)', '(5, 1)'),
  },
  {
    title: L('Make opposites first: x + y = 6 and 2x + 3y = 14', 'Crea opuestos primero: x + y = 6 y 2x + 3y = 14'),
    start: 'x + y = 6, 2x + 3y = 14',
    scene: sys53c(),
    steps: [
      {
        op: 'both', do: L('Multiply every term of x + y = 6 by −2', 'Multiplica cada término de x + y = 6 por −2'), sym: '×(−2)', focus: 'x + y = 6', math: '−2x − 2y = −12, 2x + 3y = 14',
        why: L('Nothing cancels yet. −2x is the opposite of 2x, and multiplying every term, the 6 too, keeps the equation true: its line does not move.', 'Todavía no se anula nada. −2x es el opuesto de 2x, y multiplicar cada término, también el 6, mantiene la ecuación verdadera: su recta no se mueve.'),
        alts: [
          { do: L('Multiply only the left side: −2x − 2y = 6', 'Multiplica solo el lado izquierdo: −2x − 2y = 6'), why: L('The right side is multiplied too: 6 × (−2) = −12. Otherwise the equation is no longer true.', 'El lado derecho también se multiplica: 6 × (−2) = −12. Si no, la ecuación deja de ser verdadera.') },
          { do: L('Add the equations as they are', 'Suma las ecuaciones tal como están'), why: L('Nothing cancels: you get 3x + 4y = 20, still two unknowns.', 'No se anula nada: queda 3x + 4y = 20, todavía con dos incógnitas.') },
        ],
      },
      {
        op: 'eliminate', do: L('Add the equations: −2x and 2x make 0', 'Suma las ecuaciones: −2x y 2x suman 0'), sym: '+', math: 'y = 2',
        why: L('−2x + 2x = 0, −2y + 3y = y, and on the right −12 + 14 = 2.', '−2x + 2x = 0, −2y + 3y = y, y a la derecha −12 + 14 = 2.'),
        scene: sys53c({ segments: [{ from: [-1, 2], to: [8, 2], tone: 'muted' }] }),
        alts: [
          { do: L('Add to get 5y = 26', 'Suma para obtener 5y = 26'), why: L('Mind the signs: −2y + 3y = y and −12 + 14 = 2.', 'Cuidado con los signos: −2y + 3y = y y −12 + 14 = 2.') },
          { do: L('Subtract the equations instead', 'Resta las ecuaciones en su lugar'), why: L('Subtracting gives −4x − 5y = −26: opposites −2x and 2x cancel when you add.', 'Restar da −4x − 5y = −26: los opuestos −2x y 2x se anulan al sumar.') },
        ],
      },
      {
        op: 'substitute', do: L('Put y = 2 into x + y = 6', 'Sustituye y = 2 en x + y = 6'), focus: 'y = 2', math: 'x + 2 = 6',
        why: L('The original x + y = 6 is the simplest place to put y back.', 'La ecuación original x + y = 6 es el lugar más sencillo para devolver y.'),
        alts: [
          { do: L('Put y = 2 into −2x − 2y = −12', 'Sustituye y = 2 en −2x − 2y = −12'), why: L('That works too, but the scaled equation has more minus signs to slip on.', 'También funciona, pero la ecuación multiplicada tiene más signos menos con los que equivocarse.') },
          { do: L('Put 2 in for x instead: 2 + y = 6', 'Pon 2 en lugar de x: 2 + y = 6'), why: L('Elimination gave y = 2, not x = 2: put 2 in for y to solve for x.', 'La eliminación dio y = 2, no x = 2: pon 2 en lugar de y para despejar x.') },
        ],
      },
      {
        op: 'both', do: L('Subtract 2 from both sides', 'Resta 2 en ambos lados'), sym: '−2', focus: '+ 2', math: 'x = 4',
        why: L('The 2 is added to x, so subtract it from both sides.', 'El 2 está sumado a x, así que réstalo en ambos lados.'),
        scene: sys53c({ points: [pt(4, 2)] }),
        alts: [
          { do: L('Divide both sides by 2', 'Divide ambos lados entre 2'), why: L('x + 2 is x plus 2, not 2 times x: undo adding by subtracting.', 'x + 2 es x más 2, no 2 por x: deshaz la suma restando.') },
          { do: L('Add 2 to both sides', 'Suma 2 en ambos lados'), why: L('That gives x + 4 = 8 instead of clearing + 2. Undo addition by subtracting 2.', 'Eso da x + 4 = 8 en vez de quitar + 2. Deshaz la suma restando 2.') },
        ],
      },
    ],
    check: { math: '4 + 2 = 6, 2(4) + 3(2) = 14', why: L('Put (4, 2) into both original equations: 4 + 2 = 6 and 8 + 6 = 14.', 'Sustituye (4, 2) en las dos ecuaciones originales: 4 + 2 = 6 y 8 + 6 = 14.') },
    answer: L('(4, 2)', '(4, 2)'),
  },
]
const ELIMINATION_FIGURE: Lesson['figure'] = {
  scene: sys53a({ points: [pt(6, 4)] }),
  caption: L('Adding x + y = 10 and x − y = 2 cancels y: 2x = 12, so x = 6, and then y = 4. The crossing (6, 4) is that answer.', 'Sumar x + y = 10 y x − y = 2 anula y: 2x = 12, así que x = 6, y luego y = 4. El cruce (6, 4) es esa respuesta.'),
}
const sys53g = (more: Partial<Plane> = {}) => two([-1, 10], [-2, 10], [line(-1.5, 9.5), '3x + 2y = 19'], [line(0.5, -0.5), 'x − 2y = 1'], more)
const ELIMINATION_GAME: Example = {
  title: L('Solve 3x + 2y = 19 and x − 2y = 1', 'Resuelve 3x + 2y = 19 y x − 2y = 1'),
  start: '3x + 2y = 19, x − 2y = 1',
  scene: sys53g(),
  steps: [
    {
      op: 'eliminate', do: L('Add the equations: +2y and −2y make 0', 'Suma las ecuaciones: +2y y −2y suman 0'), sym: '+', math: '4x = 20',
      why: L('+2y and −2y are opposites, so adding the equations cancels y: 3x + x = 4x and 19 + 1 = 20.', '+2y y −2y son opuestos, así que sumar las ecuaciones anula y: 3x + x = 4x y 19 + 1 = 20.'),
      alts: [
        { do: L('Subtract the equations', 'Resta las ecuaciones'), why: L('Then 2y − (−2y) = 4y: y doubles instead of cancelling. Opposites cancel when you add.', 'Entonces 2y − (−2y) = 4y: y se duplica en vez de anularse. Los opuestos se anulan al sumar.') },
        { do: L('Multiply the second equation by 3 first', 'Multiplica primero la segunda ecuación por 3'), why: L('A step you don’t need: +2y and −2y already cancel.', 'Un paso que no hace falta: +2y y −2y ya se anulan.') },
      ],
    },
    {
      op: 'both', do: L('Divide both sides by 4', 'Divide ambos lados entre 4'), sym: '÷4', focus: '4x', math: 'x = 5',
      why: L('4x is four equal groups of x; one group is 20 ÷ 4 = 5.', '4x son cuatro grupos iguales de x; un grupo es 20 ÷ 4 = 5.'),
      scene: sys53g({ segments: [{ from: [5, -2], to: [5, 10], tone: 'muted' }] }),
      alts: [{ do: L('Subtract 4 from both sides', 'Resta 4 en ambos lados'), why: L('4x is 4 times x: undo it by dividing.', '4x es 4 por x: se deshace dividiendo.') }],
    },
    {
      op: 'substitute', do: L('Put x = 5 into 3x + 2y = 19', 'Sustituye x = 5 en 3x + 2y = 19'), focus: 'x = 5', math: '3(5) + 2y = 19',
      why: L('Back in an original equation, x = 5 leaves only y unknown.', 'De vuelta en una ecuación original, x = 5 deja solo y como incógnita.'),
      alts: [{ do: L('Put x = 5 into 4x = 20', 'Sustituye x = 5 en 4x = 20'), why: L('4x = 20 has no y: it only says 20 = 20. Use one of the original equations.', '4x = 20 no tiene y: solo dice 20 = 20. Usa una de las ecuaciones originales.') }],
    },
    {
      op: 'both', do: L('Subtract 15 from both sides', 'Resta 15 en ambos lados'), sym: '−15', focus: '3(5)', math: '2y = 4',
      why: L('3(5) is 15; taking 15 off both sides leaves 2y = 19 − 15 = 4.', '3(5) es 15; quitar 15 de ambos lados deja 2y = 19 − 15 = 4.'),
      alts: [{ do: L('Subtract 3 from both sides', 'Resta 3 en ambos lados'), why: L('3(5) is one amount, 15: take all of it away.', '3(5) es una sola cantidad, 15: quítala entera.') }],
    },
    {
      op: 'both', do: L('Divide both sides by 2', 'Divide ambos lados entre 2'), sym: '÷2', focus: '2y', math: 'y = 2',
      why: L('2y is two equal groups of y; one group is 2.', '2y son dos grupos iguales de y; un grupo es 2.'),
      scene: sys53g({ points: [pt(5, 2)] }),
      alts: [{ do: L('Subtract 2 from both sides', 'Resta 2 en ambos lados'), why: L('2y is 2 times y: divide, don’t subtract.', '2y es 2 por y: divide, no restes.') }],
    },
  ],
  check: { math: '3(5) + 2(2) = 19, 5 − 2(2) = 1', why: L('Put (5, 2) into both equations: 15 + 4 = 19 and 5 − 4 = 1.', 'Sustituye (5, 2) en las dos ecuaciones: 15 + 4 = 19 y 5 − 4 = 1.') },
  answer: L('(5, 2)', '(5, 2)'),
}

/* ---------- 5.4 Systems word problems: two plans as bars, then the crossing on the plane ---------- */
const PLAN_A = L('Plan A', 'Plan A'), PLAN_B = L('Plan B', 'Plan B')
const plans54 = two([0, 1200], [0, 120], [line(0.1, 30), PLAN_A], [line(0.05, 50), PLAN_B], { points: [pt(400, 70)] })
const WORD_PROBLEMS: Example[] = [
  {
    title: L('Break-even of the two phone plans', 'Equilibrio de los dos planes telefónicos'),
    start: '30 + 0.10m = 50 + 0.05m',
    scene: { kind: 'bar', bars: [{ label: PLAN_A, parts: [{ label: '30', size: 30 }, { label: '0.10m', size: 40, unknown: true }] }, { label: PLAN_B, parts: [{ label: '50', size: 50 }, { label: '0.05m', size: 20, unknown: true }] }],
      label: L('Plan A: a $30 fee plus 0.10m. Plan B: a $50 fee plus 0.05m. At break-even the two bars are the same length.', 'Plan A: una cuota de $30 más 0.10m. Plan B: una cuota de $50 más 0.05m. En el equilibrio las dos barras miden lo mismo.') },
    steps: [
      {
        op: 'both', do: L('Subtract 0.05m from both sides', 'Resta 0.05m en ambos lados'), sym: '−0.05m', focus: '+ 0.05m', math: '30 + 0.05m = 50',
        why: L('Gather the m-terms on one side. Both plans charge at least 0.05 a minute, so take that part off both bars.', 'Reúne los términos en m en un lado. Los dos planes cobran al menos 0.05 por minuto, así que quita esa parte de ambas barras.'),
        scene: { kind: 'bar', bars: [{ label: PLAN_A, parts: [{ label: '30', size: 30 }, { label: '0.05m', size: 20, unknown: true }] }, { label: PLAN_B, parts: [{ label: '50', size: 50 }] }] },
        alts: [
          { do: L('Add the rates: 0.10m + 0.05m = 0.15m', 'Suma las tarifas: 0.10m + 0.05m = 0.15m'), why: L('They sit on opposite sides of the =. To gather them, subtract 0.05m from both sides: 0.10m − 0.05m = 0.05m.', 'Están en lados opuestos del =. Para reunirlas, resta 0.05m en ambos lados: 0.10m − 0.05m = 0.05m.') },
          { do: L('Subtract 0.10m from both sides', 'Resta 0.10m en ambos lados'), why: L('Allowed, but it leaves 30 = 50 − 0.05m, with a negative m-term. Taking off 0.05m keeps it positive.', 'Se puede, pero deja 30 = 50 − 0.05m, con un término negativo en m. Quitar 0.05m lo mantiene positivo.') },
        ],
      },
      {
        op: 'both', do: L('Subtract 30 from both sides', 'Resta 30 en ambos lados'), sym: '−30', focus: '30', math: '0.05m = 20',
        why: L('Take the $30 fee off both sides: what is left on the right is the gap between the fees, 50 − 30 = 20.', 'Quita la cuota de $30 de ambos lados: lo que queda a la derecha es la diferencia entre las cuotas, 50 − 30 = 20.'),
        scene: { kind: 'bar', bars: [{ label: PLAN_A, parts: [{ label: '0.05m', size: 20, unknown: true }] }, { label: PLAN_B, parts: [{ label: '20', size: 20 }] }] },
        alts: [
          { do: L('Subtract 50 from both sides', 'Resta 50 en ambos lados'), why: L('The 50 is alone on the right: that gives 30 + 0.05m − 50 = 0, still tangled. Take off the 30 that sits with the m-term.', 'El 50 está solo a la derecha: eso da 30 + 0.05m − 50 = 0, todavía enredado. Quita el 30 que acompaña al término en m.') },
          { do: L('Add 30 to both sides', 'Suma 30 en ambos lados'), why: L('That gives 60 + 0.05m = 80 instead of removing the $30 fee. Undo + 30 with − 30.', 'Eso da 60 + 0.05m = 80 en vez de quitar la cuota de $30. Deshaz + 30 con − 30.') },
        ],
      },
      {
        op: 'both', do: L('Divide both sides by 0.05', 'Divide ambos lados entre 0.05'), sym: '÷0.05', focus: '0.05m', math: 'm = 400',
        why: L('0.05m is 0.05 times m. Dividing 20 by 0.05 counts how many 5-cent minutes make $20.', '0.05m es 0.05 por m. Dividir 20 entre 0.05 cuenta cuántos minutos de 5 centavos forman $20.'),
        scene: plans54,
        alts: [
          { do: L('Multiply both sides by 0.05', 'Multiplica ambos lados por 0.05'), why: L('That gives 0.0025m = 1, further away. Undo × 0.05 with ÷ 0.05.', 'Eso da 0.0025m = 1, más lejos. Deshaz × 0.05 con ÷ 0.05.') },
          { do: L('Divide 20 by 5 instead of 0.05', 'Divide 20 entre 5 en vez de 0.05'), why: L('5 cents is $0.05, not $5: 20 ÷ 5 = 4 minutes would be far too small, whereas 20 ÷ 0.05 = 400.', '5 centavos son $0.05, no $5: 20 ÷ 5 = 4 minutos sería demasiado poco, mientras que 20 ÷ 0.05 = 400.') },
        ],
      },
    ],
    check: { math: '30 + 0.10(400) = 50 + 0.05(400)', why: L('Plan A: 30 + 40 = 70. Plan B: 50 + 20 = 70. Both cost $70 at 400 minutes.', 'Plan A: 30 + 40 = 70. Plan B: 50 + 20 = 70. Los dos cuestan $70 con 400 minutos.') },
    answer: L('400 minutes, where both plans cost $70', '400 minutos, donde los dos planes cuestan $70'),
  },
  {
    title: L('Gym memberships: $40 + $15 a month or $100 + $5 a month', 'Gimnasios: $40 + $15 al mes o $100 + $5 al mes'),
    start: '40 + 15m = 100 + 5m',
    scene: { kind: 'bar', bars: [{ label: L('Gym A', 'Gimnasio A'), parts: [{ label: '40', size: 40 }, { label: '15m', size: 90, unknown: true }] }, { label: L('Gym B', 'Gimnasio B'), parts: [{ label: '100', size: 100 }, { label: '5m', size: 30, unknown: true }] }] },
    steps: [
      {
        op: 'both', do: L('Subtract 5m from both sides', 'Resta 5m en ambos lados'), sym: '−5m', focus: '+ 5m', math: '40 + 10m = 100',
        why: L('Take the smaller monthly part off both sides so the m-terms are on one side and stay positive.', 'Quita de ambos lados la parte mensual más pequeña para que los términos en m queden en un lado y sigan positivos.'),
        scene: { kind: 'bar', bars: [{ label: L('Gym A', 'Gimnasio A'), parts: [{ label: '40', size: 40 }, { label: '10m', size: 60, unknown: true }] }, { label: L('Gym B', 'Gimnasio B'), parts: [{ label: '100', size: 100 }] }] },
        alts: [
          { do: L('Subtract 15m from both sides', 'Resta 15m en ambos lados'), why: L('Allowed, but it leaves 40 = 100 − 10m, with a negative m-term to undo. Taking off the smaller 5m is tidier.', 'Se puede, pero deja 40 = 100 − 10m, con un término negativo en m que deshacer. Quitar el 5m, más pequeño, es más limpio.') },
          { do: L('Add 5m to both sides: 40 + 20m = 100 + 10m', 'Suma 5m en ambos lados: 40 + 20m = 100 + 10m'), why: L('Adding keeps m on both sides. Subtract 5m from both sides to clear it from the right.', 'Sumar deja m en ambos lados. Resta 5m en ambos lados para quitarla de la derecha.') },
        ],
      },
      {
        op: 'both', do: L('Subtract 40 from both sides', 'Resta 40 en ambos lados'), sym: '−40', focus: '40', math: '10m = 60',
        why: L('Take the joining fee off both sides: the $60 gap between the fees is paid back at $10 a month.', 'Quita la cuota de inscripción de ambos lados: la diferencia de $60 entre las cuotas se recupera a $10 por mes.'),
        scene: { kind: 'bar', bars: [{ label: L('Gym A', 'Gimnasio A'), parts: [{ label: '10m', size: 60, unknown: true }] }, { label: L('Gym B', 'Gimnasio B'), parts: [{ label: '60', size: 60 }] }] },
        alts: [
          { do: L('Divide both sides by 10', 'Divide ambos lados entre 10'), why: L('Allowed, but the 40 must be divided too: 4 + m = 10. Taking the fee off first is one step shorter.', 'Se puede, pero el 40 también se divide: 4 + m = 10. Quitar primero la cuota ahorra un paso.') },
          { do: L('Add 40 to both sides', 'Suma 40 en ambos lados'), why: L('That gives 80 + 10m = 140: adding the $40 fee doubles it instead of removing it.', 'Eso da 80 + 10m = 140: sumar la cuota de $40 la duplica en vez de quitarla.') },
        ],
      },
      {
        op: 'both', do: L('Divide both sides by 10', 'Divide ambos lados entre 10'), sym: '÷10', focus: '10m', math: 'm = 6',
        why: L('10m is 10 times m; 60 ÷ 10 = 6 months.', '10m es 10 por m; 60 ÷ 10 = 6 meses.'),
        scene: two([0, 12], [0, 240], [line(15, 40), L('Gym A', 'Gimnasio A')], [line(5, 100), L('Gym B', 'Gimnasio B')], { points: [pt(6, 130)] }),
        alts: [
          { do: L('Subtract 10 from both sides', 'Resta 10 en ambos lados'), why: L('10m is 10 times m: undo it by dividing.', '10m es 10 por m: se deshace dividiendo.') },
          { do: L('Multiply both sides by 10', 'Multiplica ambos lados por 10'), why: L('That gives 100m = 600 instead of isolating m. Undo × 10 with ÷ 10.', 'Eso da 100m = 600 en vez de despejar m. Deshaz × 10 con ÷ 10.') },
        ],
      },
    ],
    check: { math: '40 + 15(6) = 100 + 5(6)', why: L('Gym A: 40 + 90 = 130. Gym B: 100 + 30 = 130. Equal at 6 months.', 'Gimnasio A: 40 + 90 = 130. Gimnasio B: 100 + 30 = 130. Iguales a los 6 meses.') },
    answer: L('6 months, both $130. Under 6 months gym A is cheaper; over 6, gym B.', '6 meses, los dos $130. Con menos de 6 meses conviene el gimnasio A; con más, el B.'),
  },
  {
    title: L('Two receipts: 2 coffees + 1 tea = $13, 1 coffee + 2 teas = $14', 'Dos recibos: 2 cafés + 1 té = $13, 1 café + 2 tés = $14'),
    start: '2c + t = 13, c + 2t = 14',
    scene: { kind: 'bar', bars: [{ label: L('Receipt 1: $13', 'Recibo 1: $13'), parts: [...parts('c', 4, 2), { label: 't', size: 5 }] }, { label: L('Receipt 2: $14', 'Recibo 2: $14'), parts: [{ label: 'c', size: 4 }, ...parts('t', 5, 2)] }],
      label: L('Receipt 1: two coffees c and one tea t, $13. Receipt 2: one coffee and two teas, $14.', 'Recibo 1: dos cafés c y un té t, $13. Recibo 2: un café y dos tés, $14.') },
    steps: [
      {
        op: 'eliminate', do: L('Add the two receipts', 'Suma los dos recibos'), sym: '+', math: '3c + 3t = 27',
        why: L('Adding equal amounts to equal amounts keeps them equal: 2c + c = 3c, t + 2t = 3t and 13 + 14 = 27.', 'Sumar cantidades iguales a cantidades iguales mantiene la igualdad: 2c + c = 3c, t + 2t = 3t y 13 + 14 = 27.'),
        scene: { kind: 'bar', bars: [{ label: '3c + 3t = 27', parts: [...parts('c', 4, 3), ...parts('t', 5, 3)] }] },
        alts: [
          { do: L('Add the left sides only: 3c + 3t = 13', 'Suma solo los lados izquierdos: 3c + 3t = 13'), why: L('The totals add too: 13 + 14 = 27.', 'Los totales también se suman: 13 + 14 = 27.') },
          { do: L('Subtract the receipts directly: c − t = −1', 'Resta los recibos directamente: c − t = −1'), why: L('Allowed, though adding makes 3c + 3t = 27, which divides cleanly by 3 to give c + t = 9 with no minus signs.', 'Se puede, aunque sumar da 3c + 3t = 27, que se divide exacto entre 3 para dar c + t = 9 sin signos menos.') },
        ],
      },
      {
        op: 'both', do: L('Divide both sides by 3', 'Divide ambos lados entre 3'), sym: '÷3', focus: '3c + 3t', math: 'c + t = 9',
        why: L('Three coffees and three teas cost $27, so one coffee and one tea cost $9.', 'Tres cafés y tres tés cuestan $27, así que un café y un té cuestan $9.'),
        scene: { kind: 'bar', bars: [{ label: 'c + t = 9', parts: [{ label: 'c', size: 4 }, { label: 't', size: 5 }] }] },
        alts: [
          { do: L('Divide only the 27 by 3', 'Divide solo el 27 entre 3'), why: L('Every term is divided, both sides: c + t = 9, not 3c + 3t = 9.', 'Se divide cada término, en los dos lados: c + t = 9, no 3c + 3t = 9.') },
          { do: L('Subtract 3 from both sides', 'Resta 3 en ambos lados'), why: L('3 multiplies both c and t: subtracting 3 leaves 3c + 3t − 3 = 24 instead of finding c + t.', 'El 3 multiplica tanto a c como a t: restar 3 deja 3c + 3t − 3 = 24 en vez de hallar c + t.') },
        ],
      },
      {
        op: 'rewrite', do: L('Stack it under the first receipt', 'Colócala bajo el primer recibo'), math: '2c + t = 13, c + t = 9',
        why: L('Both lines have exactly one t, so subtracting them will cancel t.', 'Las dos líneas tienen exactamente una t, así que restarlas anulará t.'),
        scene: { kind: 'bar', bars: [{ label: L('Receipt 1: $13', 'Recibo 1: $13'), parts: [...parts('c', 4, 2), { label: 't', size: 5 }] }, { label: 'c + t = 9', parts: [{ label: 'c', size: 4 }, { label: 't', size: 5 }] }] },
        alts: [
          { do: L('Stack it under the second receipt', 'Colócala bajo el segundo recibo'), why: L('c + 2t = 14 has two t’s, so nothing cancels without scaling first. The first receipt has one t, like c + t = 9.', 'c + 2t = 14 tiene dos t, así que nada se anula sin multiplicar antes. El primer recibo tiene una t, como c + t = 9.') },
          { do: L('Stack it under 3c + 3t = 27', 'Colócala bajo 3c + 3t = 27'), why: L('c + t = 9 came from dividing 3c + 3t = 27 by 3, so they carry the same information and cannot separate c and t.', 'c + t = 9 salió de dividir 3c + 3t = 27 entre 3, así que traen la misma información y no separan c y t.') },
        ],
      },
      {
        op: 'eliminate', do: L('Subtract: the t’s cancel', 'Resta: las t se anulan'), sym: '−', math: 'c = 4',
        why: L('(2c + t) − (c + t) = c, and 13 − 9 = 4: the extra coffee on receipt 1 costs $4.', '(2c + t) − (c + t) = c, y 13 − 9 = 4: el café de más del recibo 1 cuesta $4.'),
        scene: { kind: 'bar', bars: [{ label: 'c = 4', parts: [{ label: 'c', size: 4 }] }] },
        alts: [
          { do: L('Add the two lines', 'Suma las dos líneas'), why: L('Then t does not cancel: 3c + 2t = 22.', 'Entonces t no se anula: 3c + 2t = 22.') },
          { do: L('Subtract only the left sides: c = 13', 'Resta solo los lados izquierdos: c = 13'), why: L('The right sides must be subtracted too: 13 − 9 = 4.', 'También hay que restar los lados derechos: 13 − 9 = 4.') },
        ],
      },
      {
        op: 'substitute', do: L('Put c = 4 into c + t = 9', 'Sustituye c = 4 en c + t = 9'), focus: 'c = 4', math: 'c = 4, t = 9 − 4 = 5',
        why: L('A coffee and a tea cost $9 together and the coffee is $4, so the tea is $5.', 'Un café y un té cuestan $9 juntos y el café cuesta $4, así que el té cuesta $5.'),
        scene: { kind: 'bar', bars: [{ label: L('Receipt 1: $13', 'Recibo 1: $13'), parts: [...parts('c = 4', 4, 2), { label: 't = 5', size: 5 }] }, { label: L('Receipt 2: $14', 'Recibo 2: $14'), parts: [{ label: 'c = 4', size: 4 }, ...parts('t = 5', 5, 2)] }] },
        alts: [
          { do: L('Stop: a coffee costs $4', 'Para: un café cuesta $4'), why: L('The question asks for both prices: find the tea too.', 'La pregunta pide los dos precios: halla también el del té.') },
          { do: L('Add 4 and 9 to get t = 13', 'Suma 4 y 9 para obtener t = 13'), why: L('4 + t = 9 means t is what remains of $9 after the $4 coffee: 9 − 4 = 5.', '4 + t = 9 significa que t es lo que queda de $9 tras el café de $4: 9 − 4 = 5.') },
        ],
      },
    ],
    check: { math: '2(4) + 5 = 13, 4 + 2(5) = 14', why: L('Both receipts add up: 8 + 5 = 13 and 4 + 10 = 14.', 'Los dos recibos cuadran: 8 + 5 = 13 y 4 + 10 = 14.') },
    answer: L('A coffee is $4 and a tea is $5', 'Un café cuesta $4 y un té $5'),
  },
]
const WORD_PROBLEMS_FIGURE: Lesson['figure'] = {
  scene: plans54,
  caption: L('Each line is one plan’s cost as the minutes grow. They cross at 400 minutes, where both cost $70: below that Plan A is cheaper, above it Plan B.', 'Cada recta es el costo de un plan según crecen los minutos. Se cruzan en 400 minutos, donde los dos cuestan $70: por debajo conviene el Plan A y por encima el Plan B.'),
}

/* ---------- 6.1 Exponent rules: an exponent counts factors ---------- */
const xs = (n: number) => parts('x', 1, n)
const EXPONENTS: Example[] = [
  {
    title: L('Simplify x³ · x² and (x²)³', 'Simplifica x³ · x² y (x²)³'),
    start: 'x³ · x² | (x²)³',
    scene: { kind: 'bar', bars: [{ label: 'x³ · x²', parts: [{ label: 'x³', size: 3 }, { label: 'x²', size: 2 }] }, { label: '(x²)³', parts: parts('x²', 2, 3) }],
      label: L('Each bar is a row of factors of x: x³ is 3 of them and x² is 2.', 'Cada barra es una fila de factores de x: x³ son 3 y x² son 2.') },
    steps: [
      {
        op: 'rewrite', do: L('Write each power as its factors', 'Escribe cada potencia como sus factores'), math: 'x·x·x · x·x | x·x · x·x · x·x',
        why: L('x³ is x · x · x and x² is x · x. (x²)³ means three copies of x² multiplied together.', 'x³ es x · x · x y x² es x · x. (x²)³ significa tres copias de x² multiplicadas.'),
        scene: { kind: 'bar', bars: [{ label: 'x³ · x²', parts: xs(5) }, { label: '(x²)³', parts: xs(6) }] },
        alts: [
          { do: L('Write x³ as 3x', 'Escribe x³ como 3x'), why: L('x³ is x times itself 3 times, x · x · x. 3x is x + x + x.', 'x³ es x multiplicada por sí misma 3 veces, x · x · x. 3x es x + x + x.') },
          { do: L('Write (x²)³ as x² + x² + x²', 'Escribe (x²)³ como x² + x² + x²'), why: L('An exponent repeats multiplication, not addition: (x²)³ is x² · x² · x².', 'Un exponente repite multiplicación, no suma: (x²)³ es x² · x² · x².') },
        ],
      },
      {
        op: 'rewrite', do: L('Count the factors of x', 'Cuenta los factores de x'), math: 'x⁵ | x⁶',
        why: L('3 + 2 = 5 factors, and 3 groups of 2 = 6 factors. That is why a product adds exponents and a power of a power multiplies them.', '3 + 2 = 5 factores, y 3 grupos de 2 = 6 factores. Por eso un producto suma los exponentes y una potencia de potencia los multiplica.'),
        scene: { kind: 'bar', bars: [{ label: 'x³ · x² = x⁵', parts: xs(5) }, { label: '(x²)³ = x⁶', parts: xs(6) }] },
        alts: [
          { do: L('Write x⁶ for both', 'Escribe x⁶ en los dos'), why: L('x³ · x² has 3 + 2 = 5 factors. Only the power of a power multiplies, 2 × 3 = 6.', 'x³ · x² tiene 3 + 2 = 5 factores. Solo la potencia de potencia multiplica, 2 × 3 = 6.') },
          { do: L('Write x⁵ for both', 'Escribe x⁵ en los dos'), why: L('(x²)³ is three groups of 2 factors: 2 × 3 = 6, not 2 + 3.', '(x²)³ son tres grupos de 2 factores: 2 × 3 = 6, no 2 + 3.') },
        ],
      },
    ],
    check: { math: '2³ · 2² = 2⁵ | (2²)³ = 2⁶', why: L('Try x = 2: 8 × 4 = 32 = 2⁵, and 4³ = 64 = 2⁶.', 'Prueba con x = 2: 8 × 4 = 32 = 2⁵, y 4³ = 64 = 2⁶.') },
    answer: L('x⁵ and x⁶', 'x⁵ y x⁶'),
  },
  {
    title: L('Simplify (2³)² and 5⁴ ÷ 5', 'Simplifica (2³)² y 5⁴ ÷ 5'),
    start: '(2³)² | 5⁴ ÷ 5',
    scene: { kind: 'bar', bars: [{ label: '(2³)²', parts: parts('2³', 3, 2) }, { label: '5⁴', parts: parts('5', 1, 4) }] },
    steps: [
      {
        op: 'rewrite', do: L('Power of a power: multiply the exponents, 3 × 2', 'Potencia de potencia: multiplica los exponentes, 3 × 2'), focus: '(2³)²', math: '2⁶ | 5⁴ ÷ 5',
        why: L('(2³)² is 2³ · 2³: two groups of three 2s, 6 factors in all.', '(2³)² es 2³ · 2³: dos grupos de tres 2, 6 factores en total.'),
        scene: { kind: 'bar', bars: [{ label: '(2³)² = 2⁶', parts: parts('2', 1, 6) }, { label: '5⁴', parts: parts('5', 1, 4) }] },
        alts: [
          { do: L('Add the exponents: 2⁵', 'Suma los exponentes: 2⁵'), why: L('Adding is for two powers multiplied side by side. Here 2³ is used twice: 3 × 2 = 6.', 'Sumar es para dos potencias multiplicadas una junto a otra. Aquí 2³ se usa dos veces: 3 × 2 = 6.') },
          { do: L('Square the base too: 4⁶', 'Eleva también la base al cuadrado: 4⁶'), why: L('The base 2 stays the same when multiplying exponents: (2³)² = 2⁶, not 4⁶.', 'La base 2 se queda igual al multiplicar los exponentes: (2³)² = 2⁶, no 4⁶.') },
        ],
      },
      {
        op: 'rewrite', do: L('Quotient: subtract the exponents, 4 − 1', 'Cociente: resta los exponentes, 4 − 1'), focus: '5⁴ ÷ 5', math: '2⁶ | 5³',
        why: L('5 is 5¹. Dividing by 5 cancels one of the four factors of 5, leaving three.', '5 es 5¹. Dividir entre 5 cancela uno de los cuatro factores de 5 y quedan tres.'),
        scene: { kind: 'bar', bars: [{ label: '(2³)² = 2⁶', parts: parts('2', 1, 6) }, { label: '5⁴ ÷ 5 = 5³', parts: parts('5', 1, 3) }] },
        alts: [
          { do: L('Divide the bases: 1⁴', 'Divide las bases: 1⁴'), why: L('Keep the base 5: dividing by 5 removes one factor of 5, it does not turn 5 into 1.', 'Conserva la base 5: dividir entre 5 quita un factor de 5, no convierte el 5 en 1.') },
          { do: L('Leave the exponent as 4: 5⁴', 'Deja el exponente en 4: 5⁴'), why: L('A lone 5 has an unwritten exponent of 1, so dividing subtracts 1: 4 − 1 = 3.', 'Un 5 solo tiene un exponente implícito de 1, así que dividir resta 1: 4 − 1 = 3.') },
        ],
      },
      {
        op: 'evaluate', do: L('Evaluate both powers', 'Evalúa ambas potencias'), math: '64 | 125',
        why: L('2⁶ = 2 × 2 × 2 × 2 × 2 × 2 = 64 and 5³ = 5 × 5 × 5 = 125.', '2⁶ = 2 × 2 × 2 × 2 × 2 × 2 = 64 y 5³ = 5 × 5 × 5 = 125.'),
        alts: [
          { do: L('Work out 2⁶ as 2 × 6 = 12', 'Calcula 2⁶ como 2 × 6 = 12'), why: L('2⁶ is six 2s multiplied together, not 2 times 6.', '2⁶ son seis 2 multiplicados entre sí, no 2 por 6.') },
          { do: L('Work out 5³ as 5 × 3 = 15', 'Calcula 5³ como 5 × 3 = 15'), why: L('5³ means three 5s multiplied together: 5 × 5 × 5 = 125, not 5 × 3.', '5³ son tres 5 multiplicados entre sí: 5 × 5 × 5 = 125, no 5 × 3.') },
        ],
      },
    ],
    check: { math: '(2³)² = 8² = 64 | 5⁴ ÷ 5 = 625 ÷ 5 = 125', why: L('The long way agrees: 2³ = 8 and 8² = 64; 5⁴ = 625 and 625 ÷ 5 = 125.', 'El camino largo coincide: 2³ = 8 y 8² = 64; 5⁴ = 625 y 625 ÷ 5 = 125.') },
    answer: L('64 and 125', '64 y 125'),
  },
  {
    title: L('$50 that doubles every year: how much after 3 years?', 'Unos $50 que se duplican cada año: ¿cuánto hay tras 3 años?'),
    start: '50 × 2 × 2 × 2',
    scene: { kind: 'bar', bars: [
      { label: L('Start: 50', 'Inicio: 50'), parts: parts('50', 50, 1) }, { label: L('Year 1: 50 × 2', 'Año 1: 50 × 2'), parts: parts('50', 50, 2) },
      { label: L('Year 2: 50 × 2 × 2', 'Año 2: 50 × 2 × 2'), parts: parts('50', 50, 4) }, { label: L('Year 3: 50 × 2 × 2 × 2', 'Año 3: 50 × 2 × 2 × 2'), parts: parts('50', 50, 8) },
    ] },
    steps: [
      {
        op: 'rewrite', do: L('Write the three doublings as one power: 2³', 'Escribe las tres duplicaciones como una potencia: 2³'), focus: '2 × 2 × 2', math: '50 × 2³',
        why: L('The exponent counts how many times the 2 is multiplied: once for each year.', 'El exponente cuenta cuántas veces se multiplica el 2: una por cada año.'),
        scene: { kind: 'bar', bars: [
          { label: L('Start: 50', 'Inicio: 50'), parts: parts('50', 50, 1) }, { label: L('Year 1: 50 × 2¹', 'Año 1: 50 × 2¹'), parts: parts('50', 50, 2) },
          { label: L('Year 2: 50 × 2²', 'Año 2: 50 × 2²'), parts: parts('50', 50, 4) }, { label: L('Year 3: 50 × 2³', 'Año 3: 50 × 2³'), parts: parts('50', 50, 8) },
        ] },
        alts: [
          { do: L('Write 50 × 2 × 3', 'Escribe 50 × 2 × 3'), why: L('Three doublings multiply by 2 three times, 2³ = 8, not by 2 × 3 = 6.', 'Tres duplicaciones multiplican por 2 tres veces, 2³ = 8, no por 2 × 3 = 6.') },
          { do: L('Write 50 × 3²', 'Escribe 50 × 3²'), why: L('The base is the factor being repeated (2), and the exponent counts how many times (3): 2³, not 3².', 'La base es el factor que se repite (2) y el exponente cuenta cuántas veces (3): 2³, no 3².') },
        ],
      },
      {
        op: 'evaluate', do: L('Evaluate the power first: 2³ = 8', 'Evalúa primero la potencia: 2³ = 8'), focus: '2³', math: '50 × 8',
        why: L('Exponents come before multiplication, and 2 × 2 × 2 = 8.', 'Los exponentes van antes que la multiplicación, y 2 × 2 × 2 = 8.'),
        alts: [
          { do: L('Multiply first: 50 × 2 = 100, then cube it', 'Multiplica primero: 50 × 2 = 100 y luego elévalo al cubo'), why: L('The exponent belongs to the 2 only. (50 × 2)³ would be a million.', 'El exponente pertenece solo al 2. (50 × 2)³ sería un millón.') },
          { do: L('Work out 2³ as 2 × 3 = 6', 'Calcula 2³ como 2 × 3 = 6'), why: L('2³ multiplies 2 by itself 3 times: 2 × 2 × 2 = 8, not 6.', '2³ es el 2 multiplicado por sí mismo 3 veces: 2 × 2 × 2 = 8, no 6.') },
        ],
      },
      {
        op: 'evaluate', do: L('Multiply: 50 × 8 = 400', 'Multiplica: 50 × 8 = 400'), focus: '50 × 8', math: '400',
        why: L('Eight blocks of 50 make 400.', 'Ocho bloques de 50 forman 400.'),
        scene: { kind: 'bar', bars: [{ label: L('Year 3: 50 × 2³', 'Año 3: 50 × 2³'), parts: parts('50', 50, 8) }], total: { size: 400, label: '400' } },
        alts: [
          { do: L('Add: 50 + 8 = 58', 'Suma: 50 + 8 = 58'), why: L('50 × 8 means 8 copies of 50, not 50 plus 8.', '50 × 8 significa 8 copias de 50, no 50 más 8.') },
          { do: L('Use 50 × 3 = 150 instead', 'Usa 50 × 3 = 150 en su lugar'), why: L('After 3 doublings the factor is 2³ = 8, not 3, so the total is 50 × 8 = 400.', 'Tras 3 duplicaciones el factor es 2³ = 8, no 3, así que el total es 50 × 8 = 400.') },
        ],
      },
    ],
    check: { math: '400 ÷ 2 ÷ 2 ÷ 2 = 50', why: L('Undo the three doublings: 400 → 200 → 100 → 50, the starting amount.', 'Deshaz las tres duplicaciones: 400 → 200 → 100 → 50, la cantidad inicial.') },
    answer: L('$400', '$400'),
  },
]
const EXPONENTS_FIGURE: Lesson['figure'] = {
  scene: { kind: 'flow', nodes: [
    { label: L('Start', 'Inicio'), value: '100' }, { label: L('After 1 year', 'Tras 1 año'), value: '100 × 1.05 = 105' },
    { label: L('After 2 years', 'Tras 2 años'), value: '100 × 1.05² = 110.25' }, { label: L('After 3 years', 'Tras 3 años'), value: '100 × 1.05³ ≈ 115.76' },
  ] },
  caption: L('Each year multiplies the whole amount by 1.05 again, so the exponent counts the years: 100 × 1.05ᵗ after t years. The base stays 1.05; only the count changes.', 'Cada año se multiplica otra vez toda la cantidad por 1.05, así que el exponente cuenta los años: 100 × 1.05ᵗ tras t años. La base sigue siendo 1.05; solo cambia la cuenta.'),
}

/* ---------- 6.2 Polynomials: the area model, region by region ---------- */
const POLYNOMIALS: Example[] = [
  {
    title: L('Multiply (x + 2)(x + 3)', 'Multiplica (x + 2)(x + 3)'),
    start: '(x + 2)(x + 3)',
    scene: { kind: 'area', rows: ['x', '2'], cols: ['x', '3'] },
    steps: [
      {
        op: 'distribute', do: L('Multiply every term of x + 2 by every term of x + 3', 'Multiplica cada término de x + 2 por cada término de x + 3'), focus: '(x + 2)(x + 3)', math: 'x·x + x·3 + 2·x + 2·3',
        why: L('Each term on one side of the rectangle meets each term on the other: four regions, four products.', 'Cada término de un lado del rectángulo se cruza con cada término del otro: cuatro regiones, cuatro productos.'),
        scene: { kind: 'area', rows: ['x', '2'], cols: ['x', '3'], cells: [['x·x', 'x·3'], ['2·x', '2·3']] },
        alts: [
          { do: L('Multiply the first terms and the last terms only: x² + 6', 'Multiplica solo los primeros y los últimos términos: x² + 6'), why: L('That fills only two of the four regions. The x·3 and 2·x strips are part of the rectangle too.', 'Eso llena solo dos de las cuatro regiones. Las tiras x·3 y 2·x también son parte del rectángulo.') },
          { do: L('Add the two binomials instead: 2x + 5', 'Suma los dos binomios en su lugar: 2x + 5'), why: L('Parentheses side by side mean multiplication, not addition: multiply each term of x + 2 by each term of x + 3.', 'Paréntesis juntos significan multiplicación, no suma: cada término de x + 2 se multiplica por cada término de x + 3.') },
        ],
      },
      {
        op: 'evaluate', do: L('Simplify each product', 'Simplifica cada producto'), math: 'x² + 3x + 2x + 6',
        why: L('x·x = x², x·3 = 3x, 2·x = 2x and 2·3 = 6.', 'x·x = x², x·3 = 3x, 2·x = 2x y 2·3 = 6.'),
        scene: { kind: 'area', rows: ['x', '2'], cols: ['x', '3'], cells: [['x²', '3x'], ['2x', '6']] },
        alts: [
          { do: L('Write x·x as 2x', 'Escribe x·x como 2x'), why: L('x + x is 2x; x times x is x², the square in the corner.', 'x + x es 2x; x por x es x², el cuadrado de la esquina.') },
          { do: L('Write 2·3 as 5', 'Escribe 2·3 como 5'), why: L('The dot means multiplication, not addition: 2·3 = 6, not 5.', 'El punto significa multiplicación, no suma: 2·3 = 6, no 5.') },
        ],
      },
      {
        op: 'combine', do: L('Combine the like terms: 3x + 2x = 5x', 'Combina los términos semejantes: 3x + 2x = 5x'), focus: '3x + 2x', math: 'x² + 5x + 6',
        why: L('The two x-strips are like terms. The x² and the 6 have nothing to combine with.', 'Las dos tiras x son términos semejantes. El x² y el 6 no tienen con qué combinarse.'),
        scene: { kind: 'area', rows: ['x', '2'], cols: ['x', '3'], cells: [['x²', '3x'], ['2x', '6']], focus: [[0, 1], [1, 0]] },
        alts: [
          { do: L('Combine 2x + 6 into 8x', 'Combina 2x + 6 en 8x'), why: L('6 has no x, so it is not a like term of 2x. Only 3x and 2x combine.', '6 no tiene x, así que no es semejante a 2x. Solo se combinan 3x y 2x.') },
          { do: L('Combine 3x + 2x into 5x²', 'Combina 3x + 2x en 5x²'), why: L('Adding like x-terms keeps the power of x unchanged: 3x + 2x = 5x, not 5x².', 'Sumar términos semejantes en x mantiene igual la potencia de x: 3x + 2x = 5x, no 5x².') },
        ],
      },
    ],
    check: { math: '(2 + 2)(2 + 3) = 2² + 5(2) + 6', why: L('Put x = 2 into both: 4 × 5 = 20 and 4 + 10 + 6 = 20.', 'Sustituye x = 2 en los dos: 4 × 5 = 20 y 4 + 10 + 6 = 20.') },
    answer: L('x² + 5x + 6', 'x² + 5x + 6'),
  },
  {
    title: L('Multiply (x − 2)(x + 5)', 'Multiplica (x − 2)(x + 5)'),
    start: '(x − 2)(x + 5)',
    scene: { kind: 'area', rows: ['x', '−2'], cols: ['x', '5'] },
    steps: [
      {
        op: 'distribute', do: L('Multiply every term of x − 2 by every term of x + 5', 'Multiplica cada término de x − 2 por cada término de x + 5'), focus: '(x − 2)(x + 5)', math: 'x·x + x·5 − 2·x − 2·5',
        why: L('The −2 is a term too: it multiplies both x and 5, and its minus sign comes along.', 'El −2 también es un término: multiplica a x y a 5, y su signo menos va con él.'),
        scene: { kind: 'area', rows: ['x', '−2'], cols: ['x', '5'], cells: [['x·x', 'x·5'], ['−2·x', '−2·5']] },
        alts: [
          { do: L('Use +2 for the second term', 'Usa +2 como segundo término'), why: L('The second term of x − 2 is −2. Its sign multiplies too, so the bottom row is −2x and −10.', 'El segundo término de x − 2 es −2. Su signo también multiplica, así que la fila de abajo es −2x y −10.') },
          { do: L('Multiply only first and last terms: x² − 10', 'Multiplica solo el primero y el último: x² − 10'), why: L('That misses both middle strips, x·5 and −2·x, which make +3x.', 'Eso omite las dos tiras del medio, x·5 y −2·x, que forman +3x.') },
        ],
      },
      {
        op: 'evaluate', do: L('Simplify each product', 'Simplifica cada producto'), math: 'x² + 5x − 2x − 10',
        why: L('x·x = x², x·5 = 5x, −2·x = −2x and −2·5 = −10.', 'x·x = x², x·5 = 5x, −2·x = −2x y −2·5 = −10.'),
        scene: { kind: 'area', rows: ['x', '−2'], cols: ['x', '5'], cells: [['x²', '5x'], ['−2x', '−10']] },
        alts: [
          { do: L('Write −2·5 as +10', 'Escribe −2·5 como +10'), why: L('A negative times a positive is negative: −2·5 = −10.', 'Un negativo por un positivo es negativo: −2·5 = −10.') },
          { do: L('Write −2·5 as 3', 'Escribe −2·5 como 3'), why: L('The dot means multiply, not add: −2·5 = −10, not −2 + 5.', 'El punto significa multiplicar, no sumar: −2·5 = −10, no −2 + 5.') },
        ],
      },
      {
        op: 'combine', do: L('Combine the like terms: 5x − 2x = 3x', 'Combina los términos semejantes: 5x − 2x = 3x'), focus: '5x − 2x', math: 'x² + 3x − 10',
        why: L('The red −2x strip cancels 2 of the 5 x-tiles, leaving 3x.', 'La tira roja −2x anula 2 de las 5 fichas x y quedan 3x.'),
        scene: { kind: 'area', rows: ['x', '−2'], cols: ['x', '5'], cells: [['x²', '5x'], ['−2x', '−10']], focus: [[0, 1], [1, 0]] },
        alts: [
          { do: L('Combine 5x − 2x into 7x', 'Combina 5x − 2x en 7x'), why: L('The 2x is subtracted: 5x − 2x = 3x.', 'El 2x se resta: 5x − 2x = 3x.') },
          { do: L('Combine 5x − 2x into −3x', 'Combina 5x − 2x en −3x'), why: L('5x is positive and larger than 2x, so 5x − 2x = +3x, not −3x.', '5x es positivo y mayor que 2x, así que 5x − 2x = +3x, no −3x.') },
        ],
      },
    ],
    check: { math: '(3 − 2)(3 + 5) = 3² + 3(3) − 10', why: L('Put x = 3 into both: 1 × 8 = 8 and 9 + 9 − 10 = 8.', 'Sustituye x = 3 en los dos: 1 × 8 = 8 y 9 + 9 − 10 = 8.') },
    answer: L('x² + 3x − 10', 'x² + 3x − 10'),
  },
  {
    title: L('Subtract (7x + 3) − (4x − 2)', 'Resta (7x + 3) − (4x − 2)'),
    start: '(7x + 3) − (4x − 2)',
    scene: { kind: 'tiles', groups: [{ x: 7, u: 3, label: '7x + 3' }, { x: 4, nu: 2, label: '4x − 2' }],
      label: L('7x + 3, and the 4x − 2 that is taken away from it.', '7x + 3, y el 4x − 2 que se le quita.') },
    steps: [
      {
        op: 'distribute', do: L('Distribute the minus sign to both terms', 'Distribuye el signo menos a ambos términos'), focus: '− (4x − 2)', math: '7x + 3 − 4x + 2',
        why: L('Subtracting a bracket subtracts each term: −(4x) = −4x and −(−2) = +2. Each tile flips to its opposite.', 'Restar un paréntesis resta cada término: −(4x) = −4x y −(−2) = +2. Cada ficha se cambia por su opuesta.'),
        scene: { kind: 'tiles', groups: [{ x: 7, u: 3, label: '7x + 3' }, { nx: 4, u: 2, label: '−4x + 2' }] },
        alts: [
          { do: L('Drop the brackets: 7x + 3 − 4x − 2', 'Quita los paréntesis: 7x + 3 − 4x − 2'), why: L('The minus reaches the −2 as well: −(−2) = +2. This is the classic slip.', 'El menos también llega al −2: −(−2) = +2. Es el error clásico.') },
          { do: L('Flip the signs of the first bracket too: −7x − 3 − 4x + 2', 'Cambia también los signos del primer paréntesis: −7x − 3 − 4x + 2'), why: L('The minus sign sits only in front of (4x − 2), so 7x + 3 keeps its original signs.', 'El signo menos está solo delante de (4x − 2), así que 7x + 3 conserva sus signos originales.') },
        ],
      },
      {
        op: 'rewrite', do: L('Group the like terms', 'Agrupa los términos semejantes'), math: '7x − 4x + 3 + 2',
        why: L('Terms can change places as long as each keeps its own sign.', 'Los términos pueden cambiar de lugar si cada uno conserva su signo.'),
        scene: { kind: 'tiles', groups: [{ x: 7, nx: 4, u: 5 }] },
        alts: [
          { do: L('Group them as 7x + 4x + 3 + 2', 'Agrúpalos como 7x + 4x + 3 + 2'), why: L('The 4x keeps its minus sign when it moves.', 'El 4x conserva su signo menos al moverse.') },
          { do: L('Combine 7x + 3 into 10x first', 'Combina 7x + 3 en 10x primero'), why: L('7x and 3 are unlike terms: group x-terms with x-terms and constants with constants.', '7x y 3 no son semejantes: agrupa términos en x con términos en x y constantes con constantes.') },
        ],
      },
      {
        op: 'combine', do: L('Combine: 7x − 4x = 3x and 3 + 2 = 5', 'Combina: 7x − 4x = 3x y 3 + 2 = 5'), math: '3x + 5',
        why: L('Four x-tiles and four −x tiles make zero pairs; 3 x-tiles and 5 units are left.', 'Cuatro fichas x y cuatro fichas −x forman pares cero; quedan 3 fichas x y 5 unidades.'),
        scene: { kind: 'tiles', groups: [{ x: 7, nx: 4, u: 5 }], pairs: 4, result: '3x + 5' },
        alts: [
          { do: L('Combine to 3x + 1', 'Combina para obtener 3x + 1'), why: L('3 + 2 = 5: the +2 came from subtracting −2.', '3 + 2 = 5: el +2 viene de restar −2.') },
          { do: L('Combine 3x + 5 into 8x', 'Combina 3x + 5 en 8x'), why: L('3x and 5 are unlike terms, so the simplified polynomial stays 3x + 5.', '3x y 5 no son términos semejantes, así que el polinomio simplificado queda en 3x + 5.') },
        ],
      },
    ],
    check: { math: '(7(2) + 3) − (4(2) − 2) = 3(2) + 5', why: L('Put x = 2 into both: 17 − 6 = 11 and 6 + 5 = 11.', 'Sustituye x = 2 en los dos: 17 − 6 = 11 y 6 + 5 = 11.') },
    answer: L('3x + 5', '3x + 5'),
  },
]
const POLYNOMIALS_FIGURE: Lesson['figure'] = {
  scene: { kind: 'area', rows: ['x', '2'], cols: ['x', '3'], cells: [['x²', '3x'], ['2x', '6']] },
  caption: L('The sides are x + 2 and x + 3. Each region is one side term times the other: x², 3x, 2x and 6. Together they make x² + 5x + 6.', 'Los lados son x + 2 y x + 3. Cada región es un término de un lado por uno del otro: x², 3x, 2x y 6. Juntas forman x² + 5x + 6.'),
}

/* ---------- 6.3 Factoring the GCF: the tiles share into equal groups; the GCF is how many, times any letter every tile shares ---------- */
const shares = (n: number, g: { x2?: number; x?: number; u?: number; nx?: number }, label: string) => Array.from({ length: n }, () => ({ ...g, label }))
const GCF: Example[] = [
  {
    title: L('Factor 4x² + 2x', 'Factoriza 4x² + 2x'),
    start: '4x² + 2x',
    scene: { kind: 'tiles', groups: [{ x2: 4, x: 2 }] },
    steps: [
      {
        op: 'rewrite', do: L('Find the GCF, 2x, and write each term as 2x times something', 'Halla el MCD, 2x, y escribe cada término como 2x por algo'), focus: '4x² + 2x', math: '2x · 2x + 2x · 1',
        why: L('4 and 2 share 2, and both terms have x (lowest power x¹), so the GCF is 2x. 2x ÷ 2x = 1, so the second term is 2x · 1.', '4 y 2 comparten el 2, y los dos términos tienen x (menor potencia x¹), así que el MCD es 2x. 2x ÷ 2x = 1, así que el segundo término es 2x · 1.'),
        scene: { kind: 'area', rows: ['2x'], cols: ['2x', '1'], cells: [['2x · 2x', '2x · 1']] },
        alts: [
          { do: L('Use 2 as the GCF', 'Usa 2 como MCD'), why: L('2 is common, but so is x: both terms have an x. 2(2x² + x) still has a common x inside.', '2 es común, pero x también: los dos términos tienen x. 2(2x² + x) todavía tiene una x común dentro.') },
          { do: L('Write the second term as 2x · 0', 'Escribe el segundo término como 2x · 0'), why: L('2x ÷ 2x = 1, not 0. 2x · 0 is 0, and the 2x would vanish.', '2x ÷ 2x = 1, no 0. 2x · 0 es 0, y el 2x desaparecería.') },
        ],
      },
      {
        op: 'factor', do: L('Take 2x out in front of a bracket', 'Saca 2x delante de un paréntesis'), math: '2x(2x + 1)',
        why: L('Both terms carry the factor 2x, so it moves outside; what is left of each term goes inside. In the picture, 2x is the height of the box and 2x + 1 its width.', 'Los dos términos llevan el factor 2x, así que sale fuera; lo que queda de cada término va dentro. En el dibujo, 2x es la altura de la caja y 2x + 1 su anchura.'),
        scene: { kind: 'area', rows: ['2x'], cols: ['2x', '1'], cells: [['4x²', '2x']] },
        alts: [
          { do: L('Write 2x(2x)', 'Escribe 2x(2x)'), why: L('That drops the + 1: 2x(2x) is only 4x². The 1 keeps the 2x term.', 'Eso pierde el + 1: 2x(2x) es solo 4x². El 1 conserva el término 2x.') },
          { do: L('Write 2x(4x² + 2x)', 'Escribe 2x(4x² + 2x)'), why: L('Divide each term by 2x before putting it inside: 2x(4x² + 2x) would expand to 8x³ + 4x².', 'Divide cada término entre 2x antes de ponerlo dentro: 2x(4x² + 2x) se expandiría a 8x³ + 4x².') },
        ],
      },
    ],
    check: { math: '2x(2x + 1) = 4x² + 2x', why: L('Distribute back: 2x · 2x = 4x² and 2x · 1 = 2x, the original.', 'Distribuye de vuelta: 2x · 2x = 4x² y 2x · 1 = 2x, el original.') },
    answer: L('2x(2x + 1)', '2x(2x + 1)'),
  },
  {
    title: L('Factor 10x + 15', 'Factoriza 10x + 15'),
    start: '10x + 15',
    scene: { kind: 'tiles', groups: [{ x: 10, u: 15 }] },
    steps: [
      {
        op: 'rewrite', do: L('Find the GCF, 5, and write each term as 5 times something', 'Halla el MCD, 5, y escribe cada término como 5 por algo'), focus: '10x + 15', math: '5 · 2x + 5 · 3',
        why: L('5 divides both 10 and 15, and nothing bigger does. 15 has no x, so x is not part of the GCF.', '5 divide a 10 y a 15, y nada mayor lo hace. 15 no tiene x, así que x no forma parte del MCD.'),
        scene: { kind: 'tiles', groups: shares(5, { x: 2, u: 3 }, '2x + 3') },
        alts: [
          { do: L('Use 5x as the GCF', 'Usa 5x como MCD'), why: L('15 has no x, so x is not common to both terms. The GCF is just 5.', '15 no tiene x, así que x no es común a los dos términos. El MCD es solo 5.') },
          { do: L('Use 10 as the GCF', 'Usa 10 como MCD'), why: L('10 divides 10x, but 15 is not divisible by 10. The largest whole number dividing both is 5.', '10 divide a 10x, pero 15 no es divisible entre 10. El mayor entero que divide a ambos es 5.') },
        ],
      },
      {
        op: 'factor', do: L('Take 5 out in front of a bracket', 'Saca 5 delante de un paréntesis'), math: '5(2x + 3)',
        why: L('Five equal groups of 2x + 3: the 5 goes outside and one group goes inside.', 'Cinco grupos iguales de 2x + 3: el 5 sale fuera y un grupo va dentro.'),
        scene: { kind: 'tiles', groups: shares(5, { x: 2, u: 3 }, '2x + 3'), result: '5(2x + 3)' },
        alts: [
          { do: L('Write 5(2x + 15)', 'Escribe 5(2x + 15)'), why: L('Every term is divided by 5: 15 ÷ 5 = 3.', 'Cada término se divide entre 5: 15 ÷ 5 = 3.') },
          { do: L('Write 5(5x + 10)', 'Escribe 5(5x + 10)'), why: L('Factoring divides each term by 5 rather than subtracting 5: 10x ÷ 5 = 2x and 15 ÷ 5 = 3.', 'Factorizar divide cada término entre 5 en vez de restar 5: 10x ÷ 5 = 2x y 15 ÷ 5 = 3.') },
        ],
      },
    ],
    check: { math: '5(2x + 3) = 10x + 15', why: L('Distribute back: 5 · 2x = 10x and 5 · 3 = 15.', 'Distribuye de vuelta: 5 · 2x = 10x y 5 · 3 = 15.') },
    answer: L('5(2x + 3)', '5(2x + 3)'),
  },
  {
    title: L('Factor 3x² − 6x', 'Factoriza 3x² − 6x'),
    start: '3x² − 6x',
    scene: { kind: 'tiles', groups: [{ x2: 3, nx: 6 }] },
    steps: [
      {
        op: 'rewrite', do: L('Find the GCF, 3x, and write each term as 3x times something', 'Halla el MCD, 3x, y escribe cada término como 3x por algo'), focus: '3x² − 6x', math: '3x · x − 3x · 2',
        why: L('3 divides 3 and 6, and both terms have x (lowest power x¹): the GCF is 3x. The minus sign stays between the terms.', '3 divide a 3 y a 6, y los dos términos tienen x (menor potencia x¹): el MCD es 3x. El signo menos se queda entre los términos.'),
        scene: { kind: 'area', rows: ['x', '−2'], cols: ['3x'], cells: [['3x · x'], ['3x · (−2)']] },
        alts: [
          { do: L('Use 3x² as the GCF', 'Usa 3x² como MCD'), why: L('6x has only one x, so the power both terms share is x¹: the GCF is 3x.', '6x tiene una sola x, así que la potencia que comparten es x¹: el MCD es 3x.') },
          { do: L('Use only 3 as the GCF', 'Usa solo 3 como MCD'), why: L('Both 3x² and −6x share a factor of x as well, so 3(x² − 2x) is not completely factored.', 'Tanto 3x² como −6x comparten también un factor x, así que 3(x² − 2x) no está completamente factorizado.') },
        ],
      },
      {
        op: 'factor', do: L('Take 3x out in front of a bracket', 'Saca 3x delante de un paréntesis'), math: '3x(x − 2)',
        why: L('3x leaves x from the first term and −2 from the second. In the picture, 3x is the width of the box and x − 2 its height.', '3x deja x del primer término y −2 del segundo. En el dibujo, 3x es la anchura de la caja y x − 2 su altura.'),
        scene: { kind: 'area', rows: ['x', '−2'], cols: ['3x'], cells: [['3x²'], ['−6x']] },
        alts: [
          { do: L('Write 3x(x + 2)', 'Escribe 3x(x + 2)'), why: L('The second term is −6x, and −6x ÷ 3x = −2: the minus stays.', 'El segundo término es −6x, y −6x ÷ 3x = −2: el menos se queda.') },
          { do: L('Write 3x(x − 6)', 'Escribe 3x(x − 6)'), why: L('Both terms must be divided by 3x: −6x ÷ 3x = −2, not −6.', 'Los dos términos deben dividirse entre 3x: −6x ÷ 3x = −2, no −6.') },
        ],
      },
    ],
    check: { math: '3x(x − 2) = 3x² − 6x', why: L('Distribute back: 3x · x = 3x² and 3x · (−2) = −6x.', 'Distribuye de vuelta: 3x · x = 3x² y 3x · (−2) = −6x.') },
    answer: L('3x(x − 2)', '3x(x − 2)'),
  },
]
const GCF_FIGURE: Lesson['figure'] = {
  scene: { kind: 'tiles', groups: shares(3, { x: 2, u: 3 }, '2x + 3'), result: '3(2x + 3)' },
  caption: L('The tiles of 6x + 9 share into 3 equal groups of 2x + 3, and into no bigger number of equal groups: 3 is the GCF, so 6x + 9 = 3(2x + 3).', 'Las fichas de 6x + 9 se reparten en 3 grupos iguales de 2x + 3, y en ningún número mayor de grupos iguales: 3 es el MCD, así que 6x + 9 = 3(2x + 3).'),
}

/* ---------- 6.4 Simple trinomials: the area model read backwards ---------- */
const hole = (c: string) => ({ kind: 'area' as const, rows: ['x', '?'], cols: ['x', '?'], cells: [['x²', '?'], ['?', c]], missing: [[0, 1], [1, 0]] as [number, number][] })
const TRINOMIALS: Example[] = [
  {
    title: L('Factor x² + 5x + 6', 'Factoriza x² + 5x + 6'),
    start: 'x² + 5x + 6',
    scene: { ...hole('6'), label: L('x² and 6 sit in opposite corners; the two strips and the sides are unknown.', 'x² y 6 están en esquinas opuestas; las dos tiras y los lados son desconocidos.') },
    steps: [
      {
        op: 'rewrite', do: L('List the factor pairs of 6', 'Enumera los pares de factores de 6'), math: '1 · 6 = 6, 2 · 3 = 6',
        why: L('The corner is 6 unit tiles, so the two numbers multiply to 6. Both are positive, because 6 and 5 are.', 'La esquina son 6 fichas unidad, así que el producto de los dos números es 6. Los dos son positivos, porque 6 y 5 lo son.'),
        alts: [
          { do: L('List pairs that add to 6', 'Enumera pares que sumen 6'), why: L('It is the other way round: the pair multiplies to c = 6 and adds to b = 5.', 'Es al revés: el producto del par es c = 6 y su suma es b = 5.') },
          { do: L('List the factor pairs of 5', 'Enumera los pares de factores de 5'), why: L('5 is the middle coefficient b, which is the target sum; the factor pairs come from c = 6.', '5 es el coeficiente central b, que es la suma buscada; los pares de factores salen de c = 6.') },
        ],
      },
      {
        op: 'evaluate', do: L('Add each pair', 'Suma cada par'), math: '1 + 6 = 7, 2 + 3 = 5',
        why: L('The two strips together must be 5x, so the pair must add to 5.', 'Las dos tiras juntas deben ser 5x, así que el par debe sumar 5.'),
        alts: [
          { do: L('Multiply each pair again', 'Multiplica otra vez cada par'), why: L('Every pair already multiplies to 6. The sum is what picks the right one.', 'El producto de cada par ya es 6. La suma es la que elige el correcto.') },
          { do: L('Subtract each pair: 6 − 1 = 5', 'Resta cada par: 6 − 1 = 5'), why: L('Since c = +6 and b = +5, both factors are positive and add together: 2 + 3 = 5, not 6 − 1.', 'Como c = +6 y b = +5, los dos factores son positivos y se suman: 2 + 3 = 5, no 6 − 1.') },
        ],
      },
      {
        op: 'factor', do: L('Use the pair that adds to 5: 2 and 3', 'Usa el par que suma 5: 2 y 3'), focus: '2 + 3 = 5', math: '(x + 2)(x + 3)',
        why: L('2 × 3 = 6 and 2 + 3 = 5, so the sides of the rectangle are x + 2 and x + 3.', '2 × 3 = 6 y 2 + 3 = 5, así que los lados del rectángulo son x + 2 y x + 3.'),
        scene: { kind: 'area', rows: ['x', '2'], cols: ['x', '3'], cells: [['x²', '3x'], ['2x', '6']], focus: [[0, 1], [1, 0]] },
        alts: [
          { do: L('Use 1 and 6', 'Usa 1 y 6'), why: L('1 × 6 = 6, but 1 + 6 = 7: the strips would make 7x, not 5x.', '1 × 6 = 6, pero 1 + 6 = 7: las tiras darían 7x, no 5x.') },
          { do: L('Write (x − 2)(x − 3)', 'Escribe (x − 2)(x − 3)'), why: L('That expands to x² − 5x + 6, giving −5x instead of +5x.', 'Eso se expande a x² − 5x + 6, dando −5x en lugar de +5x.') },
        ],
      },
    ],
    check: { math: '(x + 2)(x + 3) = x² + 5x + 6', why: L('Distribute back: x² + 3x + 2x + 6 = x² + 5x + 6.', 'Distribuye de vuelta: x² + 3x + 2x + 6 = x² + 5x + 6.') },
    answer: L('(x + 2)(x + 3)', '(x + 2)(x + 3)'),
  },
  {
    title: L('Factor x² − 7x + 12', 'Factoriza x² − 7x + 12'),
    start: 'x² − 7x + 12',
    scene: hole('12'),
    steps: [
      {
        op: 'rewrite', do: L('c > 0 and b < 0, so list negative pairs of 12', 'c > 0 y b < 0: enumera pares negativos de 12'), math: '(−1)(−12) = 12, (−2)(−6) = 12, (−3)(−4) = 12',
        why: L('A positive product with a negative sum means both numbers are negative.', 'Un producto positivo con una suma negativa significa que los dos números son negativos.'),
        alts: [
          { do: L('List positive pairs: 1 · 12, 2 · 6, 3 · 4', 'Enumera pares positivos: 1 · 12, 2 · 6, 3 · 4'), why: L('Positive pairs have positive sums, but b is −7. Both numbers must be negative.', 'Los pares positivos tienen sumas positivas, pero b es −7. Los dos números deben ser negativos.') },
          { do: L('List mixed-sign pairs of 12', 'Enumera pares de 12 con signos distintos'), why: L('One positive and one negative give a negative product, but c = +12 is positive, so both signs match.', 'Uno positivo y otro negativo dan un producto negativo, pero c = +12 es positivo, así que ambos signos coinciden.') },
        ],
      },
      {
        op: 'evaluate', do: L('Add each pair', 'Suma cada par'), math: '−1 − 12 = −13, −2 − 6 = −8, −3 − 4 = −7',
        why: L('The pair must add to b = −7.', 'El par debe sumar b = −7.'),
        alts: [
          { do: L('Add −3 and −4 to get 7', 'Suma −3 y −4 para obtener 7'), why: L('Two negatives add to a negative: −3 + (−4) = −7.', 'Dos negativos suman un negativo: −3 + (−4) = −7.') },
          { do: L('Find the pair that sums to −12', 'Busca el par que sume −12'), why: L('12 is the target product c; the target sum is the middle coefficient b = −7.', '12 es el producto buscado c; la suma buscada es el coeficiente central b = −7.') },
        ],
      },
      {
        op: 'factor', do: L('Use the pair that adds to −7: −3 and −4', 'Usa el par que suma −7: −3 y −4'), focus: '−3 − 4 = −7', math: '(x − 3)(x − 4)',
        why: L('(−3)(−4) = 12 and −3 − 4 = −7, so the sides are x − 3 and x − 4.', '(−3)(−4) = 12 y −3 − 4 = −7, así que los lados son x − 3 y x − 4.'),
        scene: { kind: 'area', rows: ['x', '−3'], cols: ['x', '−4'], cells: [['x²', '−4x'], ['−3x', '12']], focus: [[0, 1], [1, 0]] },
        alts: [
          { do: L('Write (x + 3)(x + 4)', 'Escribe (x + 3)(x + 4)'), why: L('That expands to x² + 7x + 12: the middle sign comes out wrong.', 'Eso da x² + 7x + 12 al expandir: el signo del medio sale mal.') },
          { do: L('Use −2 and −6: (x − 2)(x − 6)', 'Usa −2 y −6: (x − 2)(x − 6)'), why: L('(−2)(−6) = 12, but −2 − 6 = −8, which gives −8x instead of −7x.', '(−2)(−6) = 12, pero −2 − 6 = −8, lo que da −8x en vez de −7x.') },
        ],
      },
    ],
    check: { math: '(x − 3)(x − 4) = x² − 7x + 12', why: L('Distribute back: x² − 4x − 3x + 12 = x² − 7x + 12.', 'Distribuye de vuelta: x² − 4x − 3x + 12 = x² − 7x + 12.') },
    answer: L('(x − 3)(x − 4)', '(x − 3)(x − 4)'),
  },
  {
    title: L('Factor x² + 2x − 15', 'Factoriza x² + 2x − 15'),
    start: 'x² + 2x − 15',
    scene: hole('−15'),
    steps: [
      {
        op: 'rewrite', do: L('c < 0, so the signs differ; b > 0, so the bigger number is positive', 'c < 0: los signos son distintos; b > 0: el número mayor es positivo'), math: '15 · (−1) = −15, 5 · (−3) = −15',
        why: L('A negative product needs one positive and one negative number; a positive sum means the positive one is bigger.', 'Un producto negativo necesita un número positivo y otro negativo; una suma positiva significa que el positivo es el mayor.'),
        alts: [
          { do: L('Make both numbers negative', 'Haz negativos los dos números'), why: L('Two negatives multiply to a positive, but c is −15. The signs must differ.', 'Dos negativos multiplican un positivo, pero c es −15. Los signos deben ser distintos.') },
          { do: L('Make both numbers positive', 'Haz positivos los dos números'), why: L('Two positive numbers have a positive product, whereas c = −15 is negative, so one factor must be negative.', 'Dos números positivos tienen un producto positivo, mientras que c = −15 es negativo, así que un factor debe ser negativo.') },
        ],
      },
      {
        op: 'evaluate', do: L('Add each pair', 'Suma cada par'), math: '15 − 1 = 14, 5 − 3 = 2',
        why: L('The pair must add to b = 2.', 'El par debe sumar b = 2.'),
        alts: [
          { do: L('Take −5 and 3', 'Toma −5 y 3'), why: L('−5 + 3 = −2: the bigger number must be positive to get +2.', '−5 + 3 = −2: el número mayor debe ser positivo para obtener +2.') },
          { do: L('Add the positive values: 5 + 3 = 8', 'Suma los valores positivos: 5 + 3 = 8'), why: L('One factor is −3, not +3, so adding them gives 5 + (−3) = 2.', 'Un factor es −3, no +3, así que sumarlos da 5 + (−3) = 2.') },
        ],
      },
      {
        op: 'factor', do: L('Use the pair that adds to 2: 5 and −3', 'Usa el par que suma 2: 5 y −3'), focus: '5 − 3 = 2', math: '(x + 5)(x − 3)',
        why: L('5 · (−3) = −15 and 5 − 3 = 2, so the sides are x + 5 and x − 3.', '5 · (−3) = −15 y 5 − 3 = 2, así que los lados son x + 5 y x − 3.'),
        scene: { kind: 'area', rows: ['x', '5'], cols: ['x', '−3'], cells: [['x²', '−3x'], ['5x', '−15']], focus: [[0, 1], [1, 0]] },
        alts: [
          { do: L('Write (x − 5)(x + 3)', 'Escribe (x − 5)(x + 3)'), why: L('That expands to x² − 2x − 15: the middle term has the wrong sign.', 'Eso da x² − 2x − 15 al expandir: el término del medio tiene el signo equivocado.') },
          { do: L('Use 15 and −1: (x + 15)(x − 1)', 'Usa 15 y −1: (x + 15)(x − 1)'), why: L('15 · (−1) = −15, but 15 − 1 = 14: that gives +14x instead of +2x.', '15 · (−1) = −15, pero 15 − 1 = 14: eso da +14x en vez de +2x.') },
        ],
      },
    ],
    check: { math: '(x + 5)(x − 3) = x² + 2x − 15', why: L('Distribute back: x² − 3x + 5x − 15 = x² + 2x − 15.', 'Distribuye de vuelta: x² − 3x + 5x − 15 = x² + 2x − 15.') },
    answer: L('(x + 5)(x − 3)', '(x + 5)(x − 3)'),
  },
]
const TRINOMIALS_FIGURE: Lesson['figure'] = {
  scene: { kind: 'area', rows: ['x', '2'], cols: ['x', '3'], cells: [['x²', '3x'], ['2x', '6']], focus: [[0, 1], [1, 0]] },
  caption: L('Read the rectangle backwards: the corner 6 is 2 × 3, and the two strips 3x + 2x make the middle 5x. So the sides, x + 2 and x + 3, are the factors of x² + 5x + 6.', 'Lee el rectángulo al revés: la esquina 6 es 2 × 3, y las dos tiras 3x + 2x forman el 5x del medio. Así, los lados, x + 2 y x + 3, son los factores de x² + 5x + 6.'),
}

export const U5_6: Record<string, Part1Lesson> = {
  '5.1': {
    examples: GRAPHING, figure: GRAPHING_FIGURE,
    interactive: {
      kind: 'graph',
      goal: L('The first line, y = x + 1, stays put. Move the second line, with its b dot and slope square, so the two lines cross at (1, 2), then press Check.', 'La primera recta, y = x + 1, no se mueve. Mueve la segunda, con su punto b y su cuadrado de pendiente, para que las dos rectas se crucen en (1, 2) y pulsa «Comprobar».'),
      hint: L('Any line through (1, 2) with a different slope works. One is y = −x + 3: b = 3 and slope −1.', 'Sirve cualquier recta que pase por (1, 2) con otra pendiente. Una es y = −x + 3: b = 3 y pendiente −1.'),
      params: { mode: 'system', fixed: A51, target: B51, start: line(0, -2) },
    },
  },
  '5.2': {
    examples: SUBSTITUTION, figure: SUBSTITUTION_FIGURE,
    interactive: {
      kind: 'steps',
      goal: L('Solve y = x + 1 and 2x + y = 10 by substitution. Before each move, choose the next step; the balance and the graph follow your moves.', 'Resuelve y = x + 1 y 2x + y = 10 por sustitución. Antes de cada paso, elige el siguiente; la balanza y la gráfica siguen tus pasos.'),
      hint: L('y is already alone: put (x + 1) in its place in 2x + y = 10, solve for x, then go back to y = x + 1 for y.', 'y ya está despejada: pon (x + 1) en su lugar en 2x + y = 10, despeja x y luego vuelve a y = x + 1 para hallar y.'),
      params: { example: SUBSTITUTION_GAME },
    },
  },
  '5.3': {
    examples: ELIMINATION, figure: ELIMINATION_FIGURE,
    interactive: {
      kind: 'steps',
      goal: L('Solve 3x + 2y = 19 and x − 2y = 1 by elimination. Before each move, choose the next step; the graph shows where the answer lies.', 'Resuelve 3x + 2y = 19 y x − 2y = 1 por eliminación. Antes de cada paso, elige el siguiente; la gráfica muestra dónde está la respuesta.'),
      hint: L('+2y and −2y are opposites: add the equations so y cancels, solve for x, then put x back into an original equation for y.', '+2y y −2y son opuestos: suma las ecuaciones para anular y, despeja x y luego pon x en una ecuación original para hallar y.'),
      params: { example: ELIMINATION_GAME },
    },
  },
  '5.4': {
    examples: WORD_PROBLEMS, figure: WORD_PROBLEMS_FIGURE,
    interactive: {
      kind: 'budget',
      goal: L('Car share A costs $20 plus $0.50 per km; car share B costs $35 plus $0.25 per km. Change the distance and compare until both plans cost the same.', 'El coche compartido A cuesta $20 más $0.50 por km; el B cuesta $35 más $0.25 por km. Cambia la distancia y compara hasta que los dos planes cuesten lo mismo.'),
      hint: L('A starts $15 cheaper but costs $0.25 more per km. How many km until that $15 is used up?', 'A empieza $15 más barato, pero cuesta $0.25 más por km. ¿Cuántos km hacen falta para gastar esos $15?'),
      params: { mode: 'compare', a: { fixed: 20, per: 0.5 }, b: { fixed: 35, per: 0.25 }, unit: L('km', 'km') },
    },
  },
  '6.1': {
    examples: EXPONENTS, figure: EXPONENTS_FIGURE,
    interactive: {
      kind: 'machine',
      goal: L('$200 grows by 10% a year, so each year the machine multiplies the amount by 1.1. Type what comes out after each of 4 years.', '$200 crecen un 10% al año, así que cada año la máquina multiplica la cantidad por 1.1. Escribe lo que sale tras cada uno de 4 años.'),
      hint: L('Multiply last year’s amount by 1.1; don’t add $20 each time. Year 1 is 200 × 1.1 = 220.', 'Multiplica la cantidad del año anterior por 1.1; no sumes $20 cada vez. El año 1 es 200 × 1.1 = 220.'),
      params: { mode: 'growth', start: 200, rate: 0.1, years: 4 },
    },
  },
  '6.2': {
    examples: POLYNOMIALS, figure: POLYNOMIALS_FIGURE,
    interactive: {
      kind: 'tiles',
      goal: L('Build (x + 3)(x + 4) as a rectangle: pick a tile from the tray, tap the region it fills, then combine the like terms.', 'Construye (x + 3)(x + 4) como un rectángulo: elige una ficha de la bandeja, toca la región que llena y luego agrupa los términos semejantes.'),
      hint: L('x by x takes one x² tile, x by 4 takes 4 x-tiles, 3 by x takes 3, and 3 by 4 takes 12 unit tiles. Then 4x + 3x = 7x.', 'x por x lleva una ficha x², x por 4 lleva 4 fichas x, 3 por x lleva 3, y 3 por 4 lleva 12 fichas unidad. Luego 4x + 3x = 7x.'),
      params: { mode: 'area', f1: [1, 3], f2: [1, 4], ask: 'product' },
    },
  },
  '6.3': {
    examples: GCF, figure: GCF_FIGURE,
    interactive: {
      kind: 'tiles',
      goal: L('Share the tiles of 12x + 18 into equal groups, and keep sharing until a group won’t share any further. The number of groups is the GCF.', 'Reparte las fichas de 12x + 18 en grupos iguales y sigue repartiendo hasta que un grupo ya no se pueda repartir más. El número de grupos es el MCD.'),
      hint: L('2 or 3 groups work, but each group still shares evenly. The GCF of 12 and 18 is 6.', '2 o 3 grupos funcionan, pero cada grupo todavía se reparte en partes iguales. El MCD de 12 y 18 es 6.'),
      params: { mode: 'gcf', a: 12, b: 18, k: 6 },
    },
  },
  '6.4': {
    examples: TRINOMIALS, figure: TRINOMIALS_FIGURE,
    interactive: {
      kind: 'tiles',
      goal: L('Make one rectangle from the tiles of x² + 8x + 12: lay the 12 unit tiles in the corner, fill the gaps with the 8 x-tiles, and read the sides.', 'Forma un rectángulo con las fichas de x² + 8x + 12: coloca las 12 fichas unidad en la esquina, rellena los huecos con las 8 fichas x y lee los lados.'),
      hint: L('The gaps take as many x-tiles as the unit rectangle’s two sides add to: 1 × 12 gives 13, 3 × 4 gives 7, 2 × 6 gives 8.', 'Los huecos llevan tantas fichas x como suman los dos lados del rectángulo de unidades: 1 × 12 da 13, 3 × 4 da 7, 2 × 6 da 8.'),
      params: { mode: 'area', f1: [1, 2], f2: [1, 6], ask: 'factors' },
    },
  },
}
