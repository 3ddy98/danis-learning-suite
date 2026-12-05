import { L, type KeyPoint, type LearnVisualItem, type Lesson, type Question, type Unit } from '../../types'

let n = 2000
const q = (skill: string, en: string, es: string, choices: string[], answer: number, exEn: string, exEs: string, d: 1 | 2 | 3 = 1): Question =>
  ({ id: `q${++n}`, skill, prompt: L(en, es), choices: choices.map(c => L(c, c)), answer, explanation: L(exEn, exEs), difficulty: d })

interface Spec {
  id: string; unitId: string; skill: string
  title: [string, string]; objective: [string, string]
  teach: [string, string][]
  visuals: LearnVisualItem[]
  keyPoints: [[string, string], [string, string]][]
  watchOut: [string, string]
  exTitle: [string, string]; exSteps: [string, string][]; exAnswer: string
  callout: [string, string]
  kind: Lesson['interactive']['kind']; goal: [string, string]; hint: [string, string]
  params: Record<string, number | number[] | string>
  quiz: Question[]
}
function mk(s: Spec): Lesson {
  const keyPoints: KeyPoint[] = s.keyPoints.map(([lbl, txt]) => ({ label: L(...lbl), text: L(...txt) }))
  return {
    id: s.id, unitId: s.unitId, skill: s.skill, minutes: 14,
    title: L(...s.title), objective: L(...s.objective),
    teach: s.teach.map(([en, es]) => L(en, es)),
    visuals: s.visuals,
    keyPoints,
    watchOut: L(...s.watchOut),
    example: { title: L(...s.exTitle), steps: s.exSteps.map(([a, b]) => L(a, b)), answer: L(s.exAnswer, s.exAnswer) },
    callout: L(...s.callout),
    interactive: { kind: s.kind, goal: L(...s.goal), hint: L(...s.hint), params: s.params },
    quiz: s.quiz,
  }
}
const eq = (skill: string, items: [string, string, string[], number, string, string][]): Question[] =>
  items.map(([en, es, ch, a, xe, xs], i) => q(skill, en, es, ch, a, xe, xs, Math.min(3, i + 1) as 1 | 2 | 3))

export const UNITS_4_6: Unit[] = [
  {
    id: 'u4', title: L('Graphing & Linear Functions', 'Graficar y funciones lineales'),
    summary: L('Coordinate plane, slope, slope-intercept form, writing equations.', 'Plano coordenado, pendiente, forma pendiente-intercepto, escribir ecuaciones.'),
    lessons: [
      mk({
        id: '4.1', unitId: 'u4', skill: 'coordinate-plane',
        title: ['The Coordinate Plane & Plotting', 'El plano coordenado y ubicar puntos'],
        objective: ['Plot and read ordered pairs (x, y) across all four quadrants and axes, reflect points across axes, and find midpoints.', 'Ubicar y leer pares ordenados (x, y) en los cuatro cuadrantes y ejes, reflejar puntos sobre los ejes y hallar puntos medios.'],
        teach: [
          [
            'The coordinate plane crosses two perpendicular number lines — the horizontal x-axis and vertical y-axis — at the origin (0, 0). Every point has an ordered pair (x, y): start at (0, 0), move right or left by x first, then up or down by y. Thus (3, −2) sits 3 right and 2 down, whereas (−2, 3) sits 2 left and 3 up. Order matters.',
            'El plano coordenado cruza dos rectas perpendiculares —el eje horizontal x y el vertical y— en el origen (0, 0). Cada punto tiene un par ordenado (x, y): desde (0, 0), avanza primero en x (derecha o izquierda) y luego en y (arriba o abajo). Así, (3, −2) queda 3 derecha y 2 abajo, mientras (−2, 3) queda 2 izquierda y 3 arriba. El orden importa.',
          ],
          [
            'The axes split the plane into four quadrants numbered counterclockwise: I (+, +), II (−, +), III (−, −), and IV (+, −). Points with a 0 coordinate sit directly on an axis as intercepts. Every x-axis intercept has y = 0, like (4, 0), with zero vertical shift; every y-axis intercept has x = 0, like (0, 3), with zero horizontal shift.',
            'Los ejes dividen el plano en cuatro cuadrantes en sentido antihorario: I (+, +), II (−, +), III (−, −) y IV (+, −). Los puntos con coordenada 0 caen sobre un eje como interceptos. Todo intercepto en el eje x tiene y = 0, como (4, 0), sin cambio vertical; todo intercepto en el eje y tiene x = 0, como (0, 3), sin avance horizontal.',
          ],
          [
            'Two coordinate ideas recur on the SAT: reflections and midpoints. Reflecting across the x-axis keeps x and flips y, sending (3, 2) to (3, −2); reflecting across the y-axis keeps y and flips x, sending (3, 2) to (−3, 2). For the midpoint between (x₁, y₁) and (x₂, y₂), average each coordinate: ((x₁ + x₂)/2, (y₁ + y₂)/2). Between (1, 2) and (5, 6), the midpoint is (3, 4).',
            'Dos ideas del plano se repiten en el SAT: reflexiones y puntos medios. Reflejar sobre el eje x conserva x e invierte y, llevando (3, 2) a (3, −2); reflejar sobre el eje y conserva y e invierte x, llevando (3, 2) a (−3, 2). El punto medio entre (x₁, y₁) y (x₂, y₂) promedia cada coordenada: ((x₁ + x₂)/2, (y₁ + y₂)/2). Entre (1, 2) y (5, 6) queda (3, 4).',
          ],
        ],
        visuals: [
          { after: 0, graphic: { kind: 'diagram', title: L('Four quadrants & points on the axes', 'Cuatro cuadrantes y puntos sobre los ejes'), variant: 'quadrants' } },
          {
            after: 1,
            graphic: {
              kind: 'scene',
              title: L('Sign rules for Quadrants I–IV & both axes', 'Reglas de signos para los cuadrantes I–IV y ambos ejes'),
              frames: [
                {
                  scene: {
                    kind: 'table',
                    head: [L('Region', 'Región'), L('Signs', 'Signos'), L('Example', 'Ejemplo')],
                    rows: [
                      [L('Quadrant I', 'Cuadrante I'), '(+, +)', '(3, 2)'],
                      [L('Quadrant II', 'Cuadrante II'), '(−, +)', '(−3, 2)'],
                      [L('Quadrant III', 'Cuadrante III'), '(−, −)', '(−3, −2)'],
                      [L('Quadrant IV', 'Cuadrante IV'), '(+, −)', '(3, −2)'],
                      [L('x-axis', 'Eje x'), '(x, 0)', '(4, 0)'],
                      [L('y-axis', 'Eje y'), '(0, y)', '(0, 3)'],
                    ],
                    focus: { col: 1 },
                  },
                  caption: L('Read quadrant signs counterclockwise: I (+, +), II (−, +), III (−, −), IV (+, −).', 'Lee los signos en sentido antihorario: I (+, +), II (−, +), III (−, −), IV (+, −).'),
                },
                {
                  scene: {
                    kind: 'table',
                    head: [L('Region', 'Región'), L('Signs', 'Signos'), L('Example', 'Ejemplo')],
                    rows: [
                      [L('Quadrant I', 'Cuadrante I'), '(+, +)', '(3, 2)'],
                      [L('Quadrant II', 'Cuadrante II'), '(−, +)', '(−3, 2)'],
                      [L('Quadrant III', 'Cuadrante III'), '(−, −)', '(−3, −2)'],
                      [L('Quadrant IV', 'Cuadrante IV'), '(+, −)', '(3, −2)'],
                      [L('x-axis', 'Eje x'), '(x, 0)', '(4, 0)'],
                      [L('y-axis', 'Eje y'), '(0, y)', '(0, 3)'],
                    ],
                    focus: { row: 4 },
                  },
                  caption: L('Points on the x-axis have y = 0; reflecting (3, 2) across the x-axis flips y to (3, −2).', 'Los puntos del eje x tienen y = 0; reflejar (3, 2) sobre el eje x invierte y a (3, −2).'),
                },
                {
                  scene: {
                    kind: 'table',
                    head: [L('Region', 'Región'), L('Signs', 'Signos'), L('Example', 'Ejemplo')],
                    rows: [
                      [L('Quadrant I', 'Cuadrante I'), '(+, +)', '(3, 2)'],
                      [L('Quadrant II', 'Cuadrante II'), '(−, +)', '(−3, 2)'],
                      [L('Quadrant III', 'Cuadrante III'), '(−, −)', '(−3, −2)'],
                      [L('Quadrant IV', 'Cuadrante IV'), '(+, −)', '(3, −2)'],
                      [L('x-axis', 'Eje x'), '(x, 0)', '(4, 0)'],
                      [L('y-axis', 'Eje y'), '(0, y)', '(0, 3)'],
                    ],
                    focus: { row: 5 },
                  },
                  caption: L('Points on the y-axis have x = 0; reflecting (3, 2) across the y-axis flips x to (−3, 2).', 'Los puntos del eje y tienen x = 0; reflejar (3, 2) sobre el eje y invierte x a (−3, 2).'),
                },
              ],
            },
          },
        ],
        keyPoints: [
          [['Ordered pairs & origin', 'Pares ordenados y origen'], ['Start at the origin (0, 0); in (x, y), move horizontally first (right +, left −) and vertically second (up +, down −).', 'Parte del origen (0, 0); en (x, y), avanza horizontalmente primero (derecha +, izquierda −) y verticalmente después (arriba +, abajo −).']],
          [['Quadrants & axis intercepts', 'Cuadrantes e interceptos'], ['Quadrants run I (+, +), II (−, +), III (−, −), IV (+, −); on the x-axis y = 0, and on the y-axis x = 0.', 'Los cuadrantes siguen I (+, +), II (−, +), III (−, −), IV (+, −); en el eje x es y = 0 y en el eje y es x = 0.']],
          [['Reflections across axes', 'Reflexiones sobre los ejes'], ['Reflecting across the x-axis sends (x, y) → (x, −y); reflecting across the y-axis sends (x, y) → (−x, y).', 'Reflejar sobre el eje x envía (x, y) → (x, −y); reflejar sobre el eje y envía (x, y) → (−x, y).']],
          [['Midpoint formula', 'Fórmula del punto medio'], ['Average the coordinates: ((x₁ + x₂)/2, (y₁ + y₂)/2); between (1, 2) and (5, 6) sits (3, 4).', 'Promedia las coordenadas: ((x₁ + x₂)/2, (y₁ + y₂)/2); entre (1, 2) y (5, 6) queda (3, 4).']],
        ],
        watchOut: [
          'Do not swap x and y or flip the wrong sign: (−4, 1) moves left 4 then up 1 (not down 4, right 1); a point on the x-axis has y = 0, not x = 0; and reflecting (3, 2) across the x-axis changes y to (3, −2), not x.',
          'No intercambies x e y ni inviertas el signo equivocado: (−4, 1) va 4 a la izquierda y 1 arriba (no 4 abajo y 1 a la derecha); un punto en el eje x tiene y = 0, no x = 0; y reflejar (3, 2) sobre el eje x cambia y a (3, −2), no x.',
        ],
        exTitle: ['Plot (−2, 4)', 'Ubica (−2, 4)'],
        exSteps: [
          ['Move along x from the origin: go left 2 to x = −2', 'Avanza en x desde el origen: ve 2 a la izquierda hasta x = −2'],
          ['Move along y and mark the point: go up 4 to land at (−2, 4)', 'Avanza en y y marca el punto: sube 4 hasta quedar en (−2, 4)'],
        ],
        exAnswer: '(−2, 4)',
        callout: ['Move along x first and y second; crossing an axis flips the opposite coordinate, and midpoints average both.', 'Avanza primero en x y luego en y; cruzar un eje invierte la coordenada opuesta y el punto medio promedia ambas.'],
        kind: 'graph', goal: ['Click a grid point to place the dot on (3, 2): first move right along x, then up along y.', 'Haz clic en un punto de la cuadrícula para colocar el punto en (3, 2): primero a la derecha en x, luego arriba en y.'], hint: ['Right 3, up 2.', 'Derecha 3, arriba 2.'], params: { mode: 'point', targetX: 3, targetY: 2, m: 0, b: 0 },
        quiz: eq('coordinate-plane', [
          ['The point (0, 0) is called:', 'El punto (0, 0) se llama:', ['Origin / Origen', 'Quadrant / Cuadrante', 'Axis / Eje', 'Slope / Pendiente'], 0, 'The origin is (0, 0), where the x-axis and y-axis meet.', 'El origen es (0, 0), donde se cruzan el eje x y el eje y.'],
          ['In (−4, 1), you move:', 'En (−4, 1), te mueves:', ['Right 4, up 1 / Derecha 4, arriba 1', 'Left 4, up 1 / Izquierda 4, arriba 1', 'Left 4, down 1 / Izquierda 4, abajo 1', 'Down 4, left 1 / Abajo 4, izquierda 1'], 1, 'x = −4 moves 4 units left; y = 1 moves 1 unit up.', 'x = −4 mueve 4 unidades a la izquierda; y = 1 mueve 1 unidad hacia arriba.'],
          ['Which point is in the bottom-left quadrant?', '¿Qué punto está abajo a la izquierda?', ['(2, 3)', '(−2, 3)', '(−2, −3)', '(2, −3)'], 2, 'Quadrant III (bottom-left) has both x and y negative: (−2, −3).', 'El cuadrante III (abajo a la izquierda) tiene x e y negativas: (−2, −3).'],
          ['A point on the x-axis has:', 'Un punto en el eje x tiene:', ['x = 0', 'y = 0', 'x = y', 'y = 1'], 1, 'Lying on the horizontal x-axis means zero vertical shift, so y = 0.', 'Estar sobre el eje horizontal x implica desplazamiento vertical cero, es decir y = 0.'],
          ['Read the point 5 right, 1 down:', 'Lee el punto 5 a la derecha, 1 abajo:', ['(−5, 1)', '(5, −1)', '(1, 5)', '(−1, 5)'], 1, '5 right gives x = 5, and 1 down gives y = −1, so (x, y) = (5, −1).', '5 a la derecha da x = 5 y 1 hacia abajo da y = −1, así que (x, y) = (5, −1).'],
        ]),
      }),
      mk({
        id: '4.2', unitId: 'u4', skill: 'slope',
        title: ['Slope', 'Pendiente'],
        objective: ['Calculate slope from two points, distinguish all four slope types, and identify parallel and perpendicular slopes.', 'Calcular la pendiente entre dos puntos, distinguir los cuatro tipos de pendiente e identificar pendientes paralelas y perpendiculares.'],
        teach: [
          [
            'Slope (m) measures steepness and direction as rise over run between (x₁, y₁) and (x₂, y₂): m = (y₂ − y₁)/(x₂ − x₁). In real contexts — a ramp\'s grade or a wage of $15/hour — slope is the constant rate showing how much y changes per 1 unit in x. Left to right, positive slopes rise, negative slopes fall, and steeper lines have larger |m|.',
            'La pendiente (m) mide inclinación y dirección como subida entre avance entre (x₁, y₁) y (x₂, y₂): m = (y₂ − y₁)/(x₂ − x₁). En contextos reales —una rampa o un salario de $15/hora— es la tasa constante de cambio en y por 1 unidad de x. De izquierda a derecha, las positivas suben, las negativas bajan y mayor |m| indica más inclinación.',
          ],
          [
            'Two special lines stand apart. A horizontal line like y = 5 has 0 rise, so m = 0. A vertical line like x = 3 has 0 run, causing division by 0, so its vertical slope is undefined. With the formula, either point may come first as long as you keep the EXACT SAME subtraction order on top and bottom.',
            'Dos rectas especiales destacan. Una recta horizontal como y = 5 tiene subida 0, así que m = 0. Una recta vertical como x = 3 tiene avance 0, causando división entre 0, así que su pendiente vertical es indefinida. En la fórmula, cualquier punto puede ir primero si mantienes el MISMO orden de resta arriba y abajo.',
          ],
          [
            'On the SAT, slope also determines how two lines relate. Parallel lines never cross and share equal slopes (m₁ = m₂) with different y-intercepts — for example, both have m = 2/3. Perpendicular lines meet at 90° with negative reciprocal slopes (m₁ · m₂ = −1): flip the fraction and reverse the sign, pairing 2/3 with −3/2 and 4 with −1/4. Horizontal and vertical lines are also perpendicular.',
            'En el SAT, la pendiente también define la relación entre rectas. Las paralelas nunca se cruzan y comparten igual pendiente (m₁ = m₂) con distinto intercepto, por ejemplo m = 2/3. Las perpendiculares forman 90° con pendientes recíprocas negativas (m₁ · m₂ = −1): invierte y cambia el signo, emparejando 2/3 con −3/2 y 4 con −1/4. Horizontal y vertical también son perpendiculares.',
          ],
        ],
        visuals: [
          { after: 0, graphic: { kind: 'diagram', title: L('The four types of slope (read left to right)', 'Los cuatro tipos de pendiente (de izquierda a derecha)'), variant: 'slopes' } },
          {
            after: 1,
            graphic: {
              kind: 'compare',
              title: L('Either point first gives the same slope for (1, 2) and (3, 6)', 'Cualquier punto primero da la misma pendiente para (1, 2) y (3, 6)'),
              cols: [
                {
                  heading: L('Point 2 minus Point 1', 'Punto 2 menos Punto 1'),
                  tone: 'accent',
                  steps: [
                    { parts: ['m', '(6 − 2)/(3 − 1)'] },
                    { parts: ['m', '4/2 = 2'], badge: { tone: 'good', text: L('m = 2', 'm = 2') } },
                  ],
                },
                {
                  heading: L('Point 1 minus Point 2', 'Punto 1 menos Punto 2'),
                  tone: 'accent2',
                  steps: [
                    { parts: ['m', '(2 − 6)/(1 − 3)'] },
                    { parts: ['m', '(−4)/(−2) = 2'], badge: { tone: 'good', text: L('Same m = 2!', '¡Misma m = 2!') } },
                  ],
                },
              ],
            },
          },
          {
            after: 2,
            graphic: {
              kind: 'compare',
              title: L('Parallel vs. perpendicular slopes', 'Pendientes paralelas frente a perpendiculares'),
              cols: [
                {
                  heading: L('Parallel: m₁ = m₂', 'Paralelas: m₁ = m₂'),
                  tone: 'accent',
                  steps: [
                    { parts: ['m₁ = 2/3,  m₂ = 2/3'] },
                    { parts: ['y = (2/3)x + 1,  y = (2/3)x − 4'], badge: { tone: 'good', text: L('Same slope', 'Misma pendiente') } },
                  ],
                  footer: L('Equal slopes and different y-intercepts mean the lines never meet.', 'Pendientes iguales e interceptos distintos indican que nunca se cruzan.'),
                },
                {
                  heading: L('Perpendicular: m₁ · m₂ = −1', 'Perpendiculares: m₁ · m₂ = −1'),
                  tone: 'accent2',
                  steps: [
                    { parts: ['m₁ = 2/3  →  m₂ = −3/2'] },
                    { parts: ['(2/3)(−3/2) = −1'], badge: { tone: 'good', text: L('Negative reciprocal', 'Recíproco negativo') } },
                  ],
                  footer: L('Flip the fraction and reverse the sign (4 pairs with −1/4).', 'Invierte la fracción y cambia el signo (4 empareja con −1/4).'),
                },
              ],
            },
          },
        ],
        keyPoints: [
          [['Formula & order', 'Fórmula y orden'], ['m = (y₂ − y₁)/(x₂ − x₁) puts vertical change on top; subtract in the same point order in numerator and denominator.', 'm = (y₂ − y₁)/(x₂ − x₁) pone el cambio vertical arriba; resta en el mismo orden de puntos en numerador y denominador.']],
          [['Horizontal vs. vertical', 'Horizontal vs. vertical'], ['Horizontal lines (y = c) have slope m = 0; vertical lines (x = c) have undefined slope because run is 0.', 'Las rectas horizontales (y = c) tienen pendiente m = 0; las verticales (x = c) tienen pendiente indefinida pues el avance es 0.']],
          [['Parallel lines', 'Rectas paralelas'], ['Equal slopes (m₁ = m₂) with different y-intercepts — lines rise at the exact same rate and never cross.', 'Pendientes iguales (m₁ = m₂) con distinto intercepto en y: suben a la misma tasa y nunca se cruzan.']],
          [['Perpendicular lines', 'Rectas perpendiculares'], ['Negative reciprocal slopes (m₁ · m₂ = −1): flip and negate, like 2/3 and −3/2, or 4 and −1/4.', 'Pendientes recíprocas negativas (m₁ · m₂ = −1): invierte y cambia el signo, como 2/3 y −3/2, o 4 y −1/4.']],
        ],
        watchOut: [
          'Do not flip rise/run upside down or swap point order halfway: (6 − 2)/(1 − 3) gives −2 instead of +2. Keep slope 0 (horizontal) distinct from undefined slope (vertical), and for perpendicular lines remember to BOTH flip and negate (2/3 → −3/2, not 3/2 or −2/3).',
          'No inviertas subida/avance ni cambies el orden de puntos a mitad: (6 − 2)/(1 − 3) da −2 en vez de +2. Distingue pendiente 0 (horizontal) de indefinida (vertical), y en rectas perpendiculares recuerda invertir Y cambiar el signo (2/3 → −3/2, no 3/2 ni −2/3).',
        ],
        exTitle: ['Slope through (1, 2) and (3, 6)', 'Pendiente por (1, 2) y (3, 6)'],
        exSteps: [
          ['Substitute both points into the slope formula: m = (6 − 2)/(3 − 1)', 'Sustituye ambos puntos en la fórmula: m = (6 − 2)/(3 − 1)'],
          ['Subtract top and bottom: m = 4/2', 'Resta numerador y denominador: m = 4/2'],
          ['Simplify the fraction: m = 2', 'Simplifica la fracción: m = 2'],
        ],
        exAnswer: 'm = 2',
        callout: ['Slope is rise over run: parallel lines share m₁ = m₂, while perpendicular lines satisfy m₁ · m₂ = −1.', 'La pendiente es subida entre avance: paralelas cumplen m₁ = m₂ y perpendiculares cumplen m₁ · m₂ = −1.'],
        kind: 'graph', goal: ['Set the line slope to 2 using the slider and watch it steepen.', 'Ajusta la pendiente a 2 con el control y observa cómo se inclina.'], hint: ['Slope 2 = rise 2 for run 1.', 'Pendiente 2 = sube 2 por avance 1.'], params: { targetM: 2, targetB: 0, m: 0, b: 0 },
        quiz: eq('slope', [
          ['Slope of (0,0) to (2, 6)?', '¿Pendiente de (0,0) a (2, 6)?', ['3', '1/3', '6', '2'], 0, 'm = (6 − 0)/(2 − 0) = 6/2 = 3.', 'm = (6 − 0)/(2 − 0) = 6/2 = 3.'],
          ['A horizontal line has slope:', 'Una recta horizontal tiene pendiente:', ['Undefined / Indefinida', '1', '0', '−1'], 2, 'A horizontal line has 0 rise over any non-zero run: 0 / run = 0.', 'Una recta horizontal tiene subida 0 sobre cualquier avance distinto de cero: 0 / avance = 0.'],
          ['Slope of (1,5) to (4,5)?', '¿Pendiente de (1,5) a (4,5)?', ['3', '0', '5', 'Undefined / Indefinida'], 1, 'Both points have y = 5, so m = (5 − 5)/(4 − 1) = 0/3 = 0 (horizontal line).', 'Ambos puntos tienen y = 5, así que m = (5 − 5)/(4 − 1) = 0/3 = 0 (recta horizontal).'],
          ['Slope of (2,1) to (5,7)?', '¿Pendiente de (2,1) a (5,7)?', ['2', '6', '3', '1/2'], 0, 'm = (7 − 1)/(5 − 2) = 6/3 = 2.', 'm = (7 − 1)/(5 − 2) = 6/3 = 2.'],
          ['A worker earns $15/hour. As a slope this is:', 'Un trabajador gana $15/hora. Como pendiente es:', ['15 dollars per hour / 15 dólares por hora', '1/15', '0', 'Undefined / Indefinida'], 0, 'Slope is rate of change: rise/run = $15 earned per 1 hour worked.', 'La pendiente es tasa de cambio: subida/avance = $15 ganados por cada 1 hora trabajada.'],
        ]),
      }),
      mk({
        id: '4.3', unitId: 'u4', skill: 'slope-intercept',
        title: ['Slope-Intercept Form y = mx + b', 'Forma pendiente-intercepto y = mx + b'],
        objective: ['Read, graph, and interpret m and b in y = mx + b, convert standard form Ax + By = C, and test whether a point lies on a line.', 'Leer, graficar e interpretar m y b en y = mx + b, convertir la forma general Ax + By = C y comprobar si un punto pertenece a una recta.'],
        teach: [
          [
            'Slope-intercept form, y = mx + b, shows a line\'s two key numbers at a glance: m is the slope (change in y per 1 unit of x), and b is the y-intercept at (0, b), since x = 0 gives y = b. Keep any minus sign attached to b (in y = 3x − 4, b = −4), and spot invisible coefficients 1 and −1.',
            'La forma pendiente-intercepto, y = mx + b, muestra dos números clave al instante: m es la pendiente (cambio en y por 1 unidad de x) y b es el intercepto en (0, b), pues x = 0 da y = b. Conserva el menos pegado a b (en y = 3x − 4, b = −4) y detecta los coeficientes invisibles 1 y −1.',
          ],
          [
            'To graph y = 2x + 1, plot (0, 1), then step up 2 and right 1 to (1, 3). In SAT word problems, attach exact units: in y = 15x + 40, $40 is the initial fee at x = 0 hours and $15 is the rate per 1 hour. In a draining tank y = −4x + 60, 60 is the starting gallons and −4 means losing 4 gallons per hour.',
            'Para graficar y = 2x + 1, marca (0, 1) y avanza 2 arriba y 1 derecha hasta (1, 3). En el SAT, asigna unidades exactas: en y = 15x + 40, $40 es la tarifa inicial en x = 0 horas y $15 es la tasa por 1 hora. En un tanque y = −4x + 60, 60 son los galones iniciales y −4 indica perder 4 galones por hora.',
          ],
          [
            'SAT lines often arrive in standard form Ax + By = C. Isolate y to find m and b: in 2x + 3y = 12, subtract 2x to get 3y = −2x + 12, then divide EVERY term by 3 for y = −(2/3)x + 4 (m = −A/B = −2/3). To test whether a point lies on a line, plug it in: (3, 2) works because 2(3) + 3(2) = 12, whereas (3, 5) fails.',
            'Muchas rectas del SAT llegan como Ax + By = C. Despeja y para leer m y b: en 2x + 3y = 12, resta 2x para tener 3y = −2x + 12 y divide CADA término entre 3 para y = −(2/3)x + 4 (m = −A/B = −2/3). Para probar si un punto pertenece a la recta, sustitúyelo: (3, 2) cumple pues 2(3) + 3(2) = 12, mientras (3, 5) falla.',
          ],
        ],
        visuals: [
          { after: 0, graphic: { kind: 'diagram', title: L('Reading m and b directly from y = 3x − 4', 'Leer m y b directamente de y = 3x − 4'), variant: 'slope-int' } },
          {
            after: 1,
            graphic: {
              kind: 'compare',
              title: L('Hidden coefficients in slope-intercept form', 'Coeficientes invisibles en forma pendiente-intercepto'),
              cols: [
                {
                  heading: L('Hidden +1: y = x + 2', '+1 invisible: y = x + 2'),
                  tone: 'accent',
                  steps: [
                    { parts: ['y', '1x + 2'] },
                    { parts: ['m = 1,  b = 2'], badge: { tone: 'info', text: L('Up 1, right 1 from (0, 2)', 'Sube 1, derecha 1 desde (0, 2)') } },
                  ],
                },
                {
                  heading: L('Hidden −1: y = −x + 5', '−1 invisible: y = −x + 5'),
                  tone: 'accent2',
                  steps: [
                    { parts: ['y', '−1x + 5'] },
                    { parts: ['m = −1,  b = 5'], badge: { tone: 'info', text: L('Down 1, right 1 from (0, 5)', 'Baja 1, derecha 1 desde (0, 5)') } },
                  ],
                },
              ],
            },
          },
          {
            after: 2,
            graphic: {
              kind: 'ladder',
              title: L('Convert Ax + By = C to y = mx + b: 2x + 3y = 12', 'Convierte Ax + By = C a y = mx + b: 2x + 3y = 12'),
              steps: [
                { parts: ['2x + 3y', '12'], op: '−2x', note: L('Move the x-term to the right', 'Pasa el término en x a la derecha') },
                { parts: ['3y', '−2x + 12'], op: '÷3', note: L('Divide EVERY term by 3', 'Divide CADA término entre 3') },
                { parts: ['y', '−(2/3)x + 4'], badge: { tone: 'good', text: L('m = −2/3,  b = 4', 'm = −2/3,  b = 4') } },
              ],
              check: L('Point (3, 2) lies on the line: 2(3) + 3(2) = 12', 'El punto (3, 2) está en la recta: 2(3) + 3(2) = 12'),
            },
          },
        ],
        keyPoints: [
          [['SAT meaning of m', 'Significado de m en el SAT'], ['Slope m is the rate of change in y-units per 1 x-unit (positive = increase, negative = decrease).', 'La pendiente m es la tasa de cambio en unidades de y por 1 unidad de x (positiva = aumenta, negativa = disminuye).']],
          [['SAT meaning of b', 'Significado de b en el SAT'], ['y-intercept b is the initial value when x = 0, plotted at (0, b); always keep its sign (y = 3x − 4 → b = −4).', 'El intercepto b es el valor inicial en x = 0, ubicado en (0, b); conserva siempre su signo (y = 3x − 4 → b = −4).']],
          [['Standard form Ax + By = C', 'Forma general Ax + By = C'], ['Solve for y by moving Ax and dividing EVERY term by B, revealing m = −A/B and b = C/B.', 'Despeja y pasando Ax y dividiendo CADA término entre B, lo que revela m = −A/B y b = C/B.']],
          [['Testing a point & hidden ±1', 'Probar un punto y ±1 invisible'], ['A point (x, y) lies on the line only if it makes the equation true; remember y = −x + 5 has m = −1.', 'Un punto (x, y) está en la recta solo si hace cierta la ecuación; recuerda que y = −x + 5 tiene m = −1.']],
        ],
        watchOut: [
          'Do not read m = 2 straight off 2x + 3y = 12 — isolate y first to get m = −2/3 and divide BOTH −2x and 12 by 3. Also keep the minus on b (y = 3x − 4 has b = −4, not +4) and never read the slope of y = −x + 5 as 5.',
          'No leas m = 2 directo de 2x + 3y = 12: despeja y primero para hallar m = −2/3 y divide TANTO −2x como 12 entre 3. Conserva también el menos de b (en y = 3x − 4 es b = −4, no +4) y nunca leas 5 como pendiente de y = −x + 5.',
        ],
        exTitle: ['Graph y = 2x + 1', 'Grafica y = 2x + 1'],
        exSteps: [
          ['Read m and b: m = 2 and b = 1', 'Lee m y b: m = 2 y b = 1'],
          ['Plot the y-intercept on the y-axis: (0, 1)', 'Ubica el intercepto en el eje y: (0, 1)'],
          ['Step by slope 2 (up 2, right 1): (1, 3), then (2, 5)', 'Avanza según pendiente 2 (sube 2, derecha 1): (1, 3) y luego (2, 5)'],
        ],
        exAnswer: 'y = 2x + 1',
        callout: ['Anchor at (0, b) and step by rate m; from Ax + By = C, isolate y first.', 'Parte de (0, b) y avanza según la tasa m; desde Ax + By = C, despeja y primero.'],
        kind: 'graph', goal: ['Match the hidden target line y = 2x + 1 with the sliders.', 'Iguala la recta objetivo y = 2x + 1 con los controles.'], hint: ['Set intercept first, then slope.', 'Ajusta primero el intercepto, luego la pendiente.'], params: { targetM: 2, targetB: 1, m: 1, b: 0 },
        quiz: eq('slope-intercept', [
          ['In y = 3x − 4, the y-intercept is:', 'En y = 3x − 4, el intercepto en y es:', ['3', '−4', '4', '0'], 1, 'Rewrite y = 3x − 4 as y = 3x + (−4): the minus sign belongs to b, so b = −4.', 'Lee y = 3x − 4 como y = 3x + (−4): el signo menos pertenece a b, así que b = −4.'],
          ['Slope of y = −x + 5?', '¿Pendiente de y = −x + 5?', ['5', '1', '−1', '0'], 2, '−x means −1·x, so the slope m is −1 (5 is the y-intercept b).', '−x significa −1·x, así que la pendiente m es −1 (5 es el intercepto b).'],
          ['Line with m=1, b=2:', 'Recta con m=1, b=2:', ['y = x + 2', 'y = 2x + 1', 'y = x − 2', 'y = 2x'], 0, 'Substitute m = 1 and b = 2 into y = mx + b: y = 1x + 2 = x + 2.', 'Sustituye m = 1 y b = 2 en y = mx + b: y = 1x + 2 = x + 2.'],
          ['At x=0, y = 4x + 3 equals:', 'En x=0, y = 4x + 3 vale:', ['4', '3', '7', '0'], 1, 'Substitute x = 0: y = 4(0) + 3 = 3, which is always the y-intercept b.', 'Sustituye x = 0: y = 4(0) + 3 = 3, que es siempre el intercepto b.'],
          ['Cost y = 15x + 40 (x = hours). The $40 is:', 'Costo y = 15x + 40 (x = horas). Los $40 son:', ['Hourly rate / Tarifa por hora', 'Flat fee / Tarifa fija', 'Total / Total', 'Hours / Horas'], 1, 'At x = 0 hours, y = 40: b is the starting flat fee, while $15 is the hourly rate.', 'En x = 0 horas, y = 40: b es la tarifa fija inicial, mientras $15 es la tarifa por hora.'],
        ]),
      }),
      mk({
        id: '4.4', unitId: 'u4', skill: 'writing-equations',
        title: ['Writing Equations from Data', 'Escribir ecuaciones desde datos'],
        objective: ['Write y = mx + b from tables with any Δx, from two points, or parallel/perpendicular to a given line through a point.', 'Escribir y = mx + b desde tablas con cualquier Δx, desde dos puntos, o paralela/perpendicular a una recta dada por un punto.'],
        teach: [
          [
            'To write y = mx + b from a table, find slope m and starting value b (y at x = 0). In (0, 10), (1, 25), (2, 40), x adds 1 while y adds 15, giving y = 15x + 10. Always inspect Δx first: when Δx ≠ 1 — like (0, 2), (2, 6), (4, 10) — divide Δy / Δx = 4/2 = 2, never 4.',
            'Para escribir y = mx + b desde una tabla, halla la pendiente m y el valor inicial b (y en x = 0). En (0, 10), (1, 25), (2, 40), x suma 1 e y suma 15, dando y = 15x + 10. Revisa primero Δx: si Δx ≠ 1 —como (0, 2), (2, 6), (4, 10)— divide Δy / Δx = 4/2 = 2, nunca 4.',
          ],
          [
            'When x = 0 is missing — say only (1, 7) and (3, 13) are given — first compute m = (13 − 7)/(3 − 1) = 3, then plug m and either point into y = mx + b to solve for b: 7 = 3(1) + b gives b = 4, so y = 3x + 4. When b = 0, the line is proportional (y = mx). Verify on the second point.',
            'Si falta x = 0 —por ejemplo, solo conoces (1, 7) y (3, 13)— calcula m = (13 − 7)/(3 − 1) = 3 y sustituye m y un punto en y = mx + b para despejar b: 7 = 3(1) + b da b = 4, dando y = 3x + 4. Si b = 0, la recta es proporcional (y = mx). Comprueba en el segundo punto.',
          ],
          [
            'The same solve-for-b routine answers a staple SAT prompt: write a line parallel or perpendicular to y = 2x − 1 through a given point. Parallel through (3, 10) keeps m = 2: 10 = 2(3) + b gives b = 4, so y = 2x + 4. Perpendicular through (4, 3) uses m = −1/2: 3 = (−1/2)(4) + b gives b = 5, so y = −(1/2)x + 5.',
            'La misma rutina resuelve una pregunta clásica del SAT: escribir una paralela o perpendicular a y = 2x − 1 por un punto dado. Paralela por (3, 10) conserva m = 2: 10 = 2(3) + b da b = 4, así y = 2x + 4. Perpendicular por (4, 3) usa m = −1/2: 3 = (−1/2)(4) + b da b = 5, así y = −(1/2)x + 5.',
          ],
        ],
        visuals: [
          { after: 0, graphic: { kind: 'diagram', title: L('When x jumps by 2, divide Δy by Δx', 'Cuando x salta 2 unidades, divide Δy entre Δx'), variant: 'table-rate' } },
          {
            after: 1,
            graphic: {
              kind: 'ladder',
              title: L('No x = 0 row? Solve for b using (1, 7) and (3, 13)', '¿Sin fila x = 0? Despeja b usando (1, 7) y (3, 13)'),
              steps: [
                { parts: ['m', '(13 − 7)/(3 − 1) = 3'], note: L('Step 1: find slope m', 'Paso 1: halla la pendiente m') },
                { parts: ['7', '3(1) + b'], op: '−3', note: L('Step 2: substitute (1, 7) into y = 3x + b', 'Paso 2: sustituye (1, 7) en y = 3x + b') },
                { parts: ['4', 'b'], badge: { tone: 'good', text: L('y = 3x + 4', 'y = 3x + 4') } },
              ],
              check: L('Verify with the second point (3, 13): 3(3) + 4 = 13', 'Verifica con el segundo punto (3, 13): 3(3) + 4 = 13'),
            },
          },
          {
            after: 2,
            graphic: {
              kind: 'compare',
              title: L('Parallel & perpendicular to y = 2x − 1 through a point', 'Paralela y perpendicular a y = 2x − 1 por un punto'),
              cols: [
                {
                  heading: L('Parallel through (3, 10)', 'Paralela por (3, 10)'),
                  tone: 'accent',
                  steps: [
                    { parts: ['m = 2'], note: L('Keep same slope', 'Conserva la pendiente') },
                    { parts: ['10', '2(3) + b'], op: '−6' },
                    { parts: ['4', 'b'], badge: { tone: 'good', text: L('y = 2x + 4', 'y = 2x + 4') } },
                  ],
                },
                {
                  heading: L('Perpendicular through (4, 3)', 'Perpendicular por (4, 3)'),
                  tone: 'accent2',
                  steps: [
                    { parts: ['m = −1/2'], note: L('Negative reciprocal', 'Recíproco negativo') },
                    { parts: ['3', '(−1/2)(4) + b'], op: '+2' },
                    { parts: ['5', 'b'], badge: { tone: 'good', text: L('y = −(1/2)x + 5', 'y = −(1/2)x + 5') } },
                  ],
                },
              ],
            },
          },
        ],
        keyPoints: [
          [['Divide Δy by Δx', 'Divide Δy entre Δx'], ['When a table skips x-values (Δx ≠ 1), always compute m = (y₂ − y₁)/(x₂ − x₁) instead of reading Δy alone.', 'Cuando una tabla salta valores de x (Δx ≠ 1), calcula siempre m = (y₂ − y₁)/(x₂ − x₁) y no tomes Δy solo.']],
          [['Find b from any point', 'Halla b con un punto'], ['When x = 0 is not listed, substitute m and one known point into y = mx + b and solve for b.', 'Si x = 0 no aparece, sustituye m y un punto conocido en y = mx + b y despeja b.']],
          [['Parallel & perpendicular lines', 'Rectas paralelas y perpendiculares'], ['Keep m for a parallel line or use −1/m for a perpendicular line, then solve for the new b using the given point.', 'Conserva m para una paralela o usa −1/m para una perpendicular, y luego despeja el nuevo b con el punto dado.']],
          [['Proportional & verify', 'Proporcional y verificar'], ['If the line hits (0, 0), b = 0 so y = mx; always verify your finished equation on another known point.', 'Si la recta pasa por (0, 0), b = 0 y queda y = mx; comprueba siempre tu ecuación final en otro punto conocido.']],
        ],
        watchOut: [
          'Do not read Δy as the slope when Δx ≠ 1 (between (0, 2) and (2, 6), m is 4/2 = 2, not 4), never confuse the y-value at x = 1 with b, and never reuse the old y-intercept when writing a parallel or perpendicular line — always solve for the new b.',
          'No leas Δy como pendiente cuando Δx ≠ 1 (entre (0, 2) y (2, 6), m es 4/2 = 2, no 4), nunca confundas el valor de y en x = 1 con b, ni reutilices el intercepto viejo al escribir una paralela o perpendicular: despeja siempre el nuevo b.',
        ],
        exTitle: ['Table: (0,10), (1,25), (2,40)', 'Tabla: (0,10), (1,25), (2,40)'],
        exSteps: [
          ['Find slope from two rows: m = (25 − 10)/(1 − 0) = 15', 'Halla la pendiente con dos filas: m = (25 − 10)/(1 − 0) = 15'],
          ['Read the y-intercept where x is 0: b = 10 → y = 15x + 10', 'Lee el intercepto donde x vale 0: b = 10 → y = 15x + 10'],
          ['Check with row (2, 40): 15(2) + 10 = 40 ✓', 'Comprueba con la fila (2, 40): 15(2) + 10 = 40 ✓'],
        ],
        exAnswer: 'y = 15x + 10',
        callout: ['Get m first from Δy/Δx or a parallel/perpendicular rule, solve for b with one point, then verify.', 'Obtén primero m con Δy/Δx o la regla paralela/perpendicular, despeja b con un punto y comprueba.'],
        kind: 'graph', goal: ['Reproduce the pay line y = 15x + 10 (scaled) with sliders: slope 3, intercept 2 on the demo graph.', 'Reproduce la recta de pago (a escala) con los controles: pendiente 3, intercepto 2.'], hint: ['Rate first, starting value second.', 'Primero la tasa, luego el valor inicial.'], params: { targetM: 3, targetB: 2, m: 1, b: 0 },
        quiz: eq('writing-equations', [
          ['Table (0,5),(1,8),(2,11): equation?', 'Tabla (0,5),(1,8),(2,11): ¿ecuación?', ['y = 3x + 5', 'y = 5x + 3', 'y = 3x − 5', 'y = 8x + 5'], 0, 'y increases by +3 per 1 step in x (m = 3), and at x = 0, y = 5 (b = 5): y = 3x + 5.', 'y crece +3 por cada paso de 1 en x (m = 3), y en x = 0 vale 5 (b = 5): y = 3x + 5.'],
          ['Two points (0,2),(2,6): slope?', 'Dos puntos (0,2),(2,6): ¿pendiente?', ['4', '2', '3', '1'], 1, 'Divide rise by run: m = (6 − 2)/(2 − 0) = 4/2 = 2.', 'Divide subida entre avance: m = (6 − 2)/(2 − 0) = 4/2 = 2.'],
          ['Slope 4, intercept −1:', 'Pendiente 4, intercepto −1:', ['y = 4x − 1', 'y = −x + 4', 'y = 4x + 1', 'y = x − 4'], 0, 'Substitute m = 4 and b = −1 into y = mx + b: y = 4x − 1.', 'Sustituye m = 4 y b = −1 en y = mx + b: y = 4x − 1.'],
          ['Table (0,0),(1,7),(2,14) models:', 'Tabla (0,0),(1,7),(2,14) modela:', ['y = 7x', 'y = x + 7', 'y = 7x + 7', 'y = 14x'], 0, 'm = 7 per step and b = 0 at (0, 0), giving the proportional line y = 7x.', 'm = 7 por paso y b = 0 en (0, 0), lo que da la recta proporcional y = 7x.'],
          ['Points (1,3),(3,9): equation?', 'Puntos (1,3),(3,9): ¿ecuación?', ['y = 3x', 'y = 3x + 3', 'y = 6x − 3', 'y = x + 2'], 0, 'Slope m = (9 − 3)/(3 − 1) = 6/2 = 3. Substitute (1, 3): 3 = 3(1) + b → b = 0, so y = 3x.', 'Pendiente m = (9 − 3)/(3 − 1) = 6/2 = 3. Sustituye (1, 3): 3 = 3(1) + b → b = 0, así que y = 3x.'],
        ]),
      }),
    ],
  },
  {
    id: 'u5', title: L('Systems of Equations', 'Sistemas de ecuaciones'),
    summary: L('Graphing, substitution, elimination, and real-world systems.', 'Graficación, sustitución, eliminación y sistemas reales.'),
    lessons: [
      mk({
        id: '5.1', unitId: 'u5', skill: 'systems-graphing',
        title: ['Solving by Graphing', 'Resolver graficando'],
        objective: ['Find a system\'s solution as the intersection of two lines, classify all three geometric cases, and apply the standard-form parameter test.', 'Hallar la solución de un sistema como intersección de dos rectas, clasificar los tres casos geométricos y aplicar la prueba de parámetros en forma general.'],
        teach: [
          [
            'A linear system asks for every ordered pair (x, y) making BOTH equations true simultaneously. Because every point on a line solves its own equation, the intersection where two lines cross is their shared solution. Never rely on sight alone — test the point in both originals: (1, 2) solves y = x + 1 and y = −x + 3 because 2 = 1 + 1 and 2 = −1 + 3.',
            'Un sistema lineal busca cada par ordenado (x, y) que cumple AMBAS ecuaciones a la vez. Como cada punto de una recta resuelve su ecuación, la intersección donde se cruzan es la solución común. No confíes solo en la vista: prueba en ambas originales; (1, 2) resuelve y = x + 1 e y = −x + 3 porque 2 = 1 + 1 y 2 = −1 + 3.',
          ],
          [
            'Two lines yield three possible outcomes from their slopes m and y-intercepts b. Different slopes (m₁ ≠ m₂) cross at 1 unique point. Equal slopes with different intercepts (m₁ = m₂, b₁ ≠ b₂), like y = 2x + 1 and y = 2x − 3, are parallel with 0 solutions. Equal slopes AND equal intercepts, like y = 2x + 1 and 2y = 4x + 2, are coincident with infinitely many solutions.',
            'Dos rectas dan tres resultados según sus pendientes m e interceptos b. Pendientes distintas (m₁ ≠ m₂) cruzan en 1 único punto. Igual pendiente con distinto intercepto (m₁ = m₂, b₁ ≠ b₂), como y = 2x + 1 e y = 2x − 3, son paralelas con 0 soluciones. Igual pendiente E igual intercepto, como y = 2x + 1 y 2y = 4x + 2, coinciden con infinitas soluciones.',
          ],
          [
            'On the SAT, standard-form systems a₁x + b₁y = c₁ and a₂x + b₂y = c₂ often include a parameter k. Compare ratios directly: a₁/a₂ = b₁/b₂ ≠ c₁/c₂ means no solution (parallel), while a₁/a₂ = b₁/b₂ = c₁/c₂ means infinitely many. For 2x + 3y = 5 and 4x + ky = 9, setting 2/4 = 3/k gives k = 6, and since 5/9 ≠ 1/2, there is no solution.',
            'En el SAT, los sistemas a₁x + b₁y = c₁ y a₂x + b₂y = c₂ suelen llevar un parámetro k. Compara razones directo: a₁/a₂ = b₁/b₂ ≠ c₁/c₂ indica sin solución (paralelas), mientras a₁/a₂ = b₁/b₂ = c₁/c₂ da infinitas. En 2x + 3y = 5 y 4x + ky = 9, 2/4 = 3/k da k = 6 y, como 5/9 ≠ 1/2, no hay solución.',
          ],
        ],
        visuals: [
          {
            after: 0,
            graphic: {
              kind: 'compare',
              title: L('Verify (1, 2) in BOTH equations', 'Comprueba (1, 2) en AMBAS ecuaciones'),
              cols: [
                {
                  heading: L('Equation 1: y = x + 1', 'Ecuación 1: y = x + 1'),
                  tone: 'good',
                  steps: [
                    { parts: ['2', '1 + 1'] },
                    { parts: ['2', '2'], badge: { tone: 'good', text: L('True', 'Verdadero') } },
                  ],
                },
                {
                  heading: L('Equation 2: y = −x + 3', 'Ecuación 2: y = −x + 3'),
                  tone: 'good',
                  steps: [
                    { parts: ['2', '−1 + 3'] },
                    { parts: ['2', '2'], badge: { tone: 'good', text: L('True', 'Verdadero') } },
                  ],
                },
              ],
            },
          },
          { after: 1, graphic: { kind: 'diagram', title: L('Three possible outcomes for two lines', 'Tres resultados posibles para dos rectas'), variant: 'sys-cases' } },
          {
            after: 2,
            graphic: {
              kind: 'compare',
              title: L('SAT parameter k test: 2x + 3y = 5 and 4x + ky = c', 'Prueba SAT de parámetro k: 2x + 3y = 5 y 4x + ky = c'),
              cols: [
                {
                  heading: L('No solution (c = 9): 4x + ky = 9', 'Sin solución (c = 9): 4x + ky = 9'),
                  tone: 'bad',
                  steps: [
                    { parts: ['2/4 = 3/k ≠ 5/9'] },
                    { parts: ['1/2 = 3/k  →  k = 6'], badge: { tone: 'info', text: L('k = 6, since 5/9 ≠ 1/2', 'k = 6, pues 5/9 ≠ 1/2') } },
                  ],
                },
                {
                  heading: L('Infinite solutions (c = 10): 4x + ky = 10', 'Infinitas soluciones (c = 10): 4x + ky = 10'),
                  tone: 'good',
                  steps: [
                    { parts: ['2/4 = 3/k = 5/10'] },
                    { parts: ['1/2 = 3/k = 1/2'], badge: { tone: 'good', text: L('k = 6 (exact ×2 multiple)', 'k = 6 (múltiplo exacto ×2)') } },
                  ],
                },
              ],
            },
          },
        ],
        keyPoints: [
          [['Intersection = shared solution', 'Intersección = solución común'], ['An ordered pair (x, y) solves a system only when it satisfies equation 1 AND equation 2 simultaneously.', 'Un par ordenado (x, y) resuelve un sistema solo cuando cumple la ecuación 1 Y la ecuación 2 a la vez.']],
          [['Three slope-intercept cases', 'Tres casos en y = mx + b'], ['Different m → 1 solution; same m, different b → 0 (parallel); same m and b → infinitely many (coincident).', 'Distinta m → 1 solución; misma m y distinto b → 0 (paralelas); misma m y mismo b → infinitas (coincidentes).']],
          [['SAT parameter ratio test', 'Prueba SAT de razones'], ['For a₁x + b₁y = c₁ and a₂x + b₂y = c₂, no solution holds when a₁/a₂ = b₁/b₂ ≠ c₁/c₂; all 3 equal gives infinite solutions.', 'En a₁x + b₁y = c₁ y a₂x + b₂y = c₂, no hay solución si a₁/a₂ = b₁/b₂ ≠ c₁/c₂; si las 3 coinciden, hay infinitas.']],
          [['Always verify both equations', 'Verifica siempre ambas'], ['Plug any candidate intersection back into both original equations to rule out graph-reading errors.', 'Sustituye cualquier cruce candidato en ambas ecuaciones originales para descartar errores de lectura.']],
        ],
        watchOut: [
          'Do not check a point in only one equation — (0, 1) sits on y = x + 1, but fails y = −x + 3 because 1 ≠ 3. And in standard form, always check the constant ratio too: 2x + 3y = 5 and 4x + 6y = 10 have infinitely many solutions (5/10 = 1/2), whereas 4x + 6y = 9 has no solution.',
          'No compruebes un punto solo en una ecuación: (0, 1) está en y = x + 1, pero falla en y = −x + 3 porque 1 ≠ 3. Y en forma general revisa también la razón constante: 2x + 3y = 5 y 4x + 6y = 10 tienen infinitas soluciones (5/10 = 1/2), mientras 4x + 6y = 9 no tiene solución.',
        ],
        exTitle: ['Solve y = x + 1 and y = −x + 3 by graphing', 'Resuelve y = x + 1 e y = −x + 3 graficando'],
        exSteps: [
          ['Graph both lines from b and m: y = x + 1 starts at (0, 1); y = −x + 3 starts at (0, 3)', 'Grafica ambas rectas desde b y m: y = x + 1 parte de (0, 1); y = −x + 3 parte de (0, 3)'],
          ['Read the intersection point: the lines cross at (1, 2)', 'Lee el punto de intersección: las rectas se cruzan en (1, 2)'],
          ['Verify in both equations: 2 = 1 + 1 ✓ and 2 = −1 + 3 ✓', 'Comprueba en ambas ecuaciones: 2 = 1 + 1 ✓ y 2 = −1 + 3 ✓'],
        ],
        exAnswer: '(1, 2)',
        callout: ['An intersection satisfies both equations; compare slopes and intercepts — or ratios a₁/a₂, b₁/b₂, c₁/c₂ — to classify outcomes.', 'La intersección cumple ambas ecuaciones; compara pendientes e interceptos —o razones a₁/a₂, b₁/b₂, c₁/c₂— para clasificar el resultado.'],
        kind: 'graph', goal: ['Move the second line so the two lines cross at (1, 2).', 'Mueve la segunda recta para que se crucen en (1, 2).'], hint: ['You need slope −1 and intercept 3.', 'Necesitas pendiente −1 e intercepto 3.'], params: { targetM: -1, targetB: 3, m: 1, b: 1, fixedM: 1, fixedB: 1 },
        quiz: eq('systems-graphing', [
          ['Solution of a system graphed is:', 'La solución de un sistema graficado es:', ['Y-intercept / Intercepto en y', 'Intersection point / Punto de intersección', 'Slope / Pendiente', 'Origin / Origen'], 1, 'Where the two lines cross is the single (x, y) that lies on both lines.', 'Donde se cruzan las dos rectas es el único (x, y) que pertenece a ambas.'],
          ['Parallel lines mean:', 'Rectas paralelas significan:', ['One solution / Una solución', 'No solution / Sin solución', 'Infinite solutions / Infinitas soluciones', 'x = 0'], 1, 'Parallel lines never intersect, so no (x, y) satisfies both equations.', 'Las rectas paralelas nunca se cruzan, así que ningún (x, y) cumple ambas ecuaciones.'],
          ['Is (2,5) a solution of y=x+3 and y=2x+1?', '¿Es (2,5) solución de y=x+3 e y=2x+1?', ['Yes / Sí', 'Only first / Solo la primera', 'Only second / Solo la segunda', 'No / No'], 0, 'Test both: 5 = 2 + 3 ✓ and 5 = 2(2) + 1 = 5 ✓, so (2, 5) solves the system.', 'Prueba ambas: 5 = 2 + 3 ✓ y 5 = 2(2) + 1 = 5 ✓, así que (2, 5) resuelve el sistema.'],
          ['Same line written twice gives:', 'La misma recta dos veces da:', ['No solution / Sin solución', 'One solution / Una solución', 'Infinite solutions / Infinitas soluciones', 'Two solutions / Dos soluciones'], 2, 'Every single point on the line satisfies both equations, giving infinitely many solutions.', 'Cada punto de la recta cumple ambas ecuaciones, lo que da infinitas soluciones.'],
          ['Lines y=2x+1 and y=2x−3 are:', 'Las rectas y=2x+1 e y=2x−3 son:', ['Perpendicular / Perpendiculares', 'Parallel / Paralelas', 'Same line / La misma', 'Crossing at (0,0) / Se cruzan en (0,0)'], 1, 'Both have slope m = 2 but different y-intercepts (1 vs −3), so they are parallel.', 'Ambas tienen pendiente m = 2 pero interceptos distintos (1 frente a −3), así que son paralelas.'],
        ]),
      }),
      mk({
        id: '5.2', unitId: 'u5', skill: 'substitution',
        title: ['Substitution', 'Sustitución'],
        objective: ['Solve systems by substituting isolated variables or matching expressions in parentheses, and interpret special algebraic outcomes.', 'Resolver sistemas sustituyendo variables despejadas o expresiones equivalentes entre paréntesis, e interpretar los casos especiales.'],
        teach: [
          [
            'Substitution converts a two-variable system into one exact single-variable equation. It wins whenever one variable is already isolated — like y = x + 2 or x = y + 4 — or has coefficient +1 or −1 so one clean move isolates it without fractions. Wrap the replacement inside protective parentheses in the OTHER equation: replacing y in x + y = 8 gives x + (x + 2) = 8 → x = 3, then y = 5.',
            'La sustitución convierte un sistema en una sola ecuación exacta con una incógnita. Conviene cuando una variable ya está despejada —como y = x + 2 o x = y + 4— o tiene coeficiente +1 o −1 para aislarla sin fracciones. Envuelve el reemplazo entre paréntesis en la OTRA ecuación: reemplazar y en x + y = 8 da x + (x + 2) = 8 → x = 3 y luego y = 5.',
          ],
          [
            'Parentheses prevent distribution errors when a coefficient sits in front, like 2(y + 2) + y = 13 → 2y + 4 + y = 13. On the SAT, also watch for expression substitution: you need not isolate a bare variable! Given 2x = y + 1 and 6x + y = 15, rewrite 6x as 3(2x) and substitute (y + 1) directly: 3(y + 1) + y = 15 → 4y + 3 = 15 → y = 3.',
            'Los paréntesis evitan errores al distribuir si hay un coeficiente delante, como 2(y + 2) + y = 13 → 2y + 4 + y = 13. En el SAT, busca la sustitución de expresiones: no siempre despejes una sola letra. Con 2x = y + 1 y 6x + y = 15, escribe 6x como 3(2x) y sustituye (y + 1) directo: 3(y + 1) + y = 15 → 4y + 3 = 15 → y = 3.',
          ],
          [
            'Finding one variable is only half the job — back-substitute into the simpler equation for the full pair (x, y). Substitution also flags special cases when every variable cancels: a false line like 0 = 5 or 0 = 4 means parallel lines (no solution), whereas an always-true identity like 0 = 0 means identical lines (infinitely many solutions).',
            'Hallar una variable es solo la mitad: sustituye de vuelta en la ecuación simple para el par completo (x, y). La sustitución también detecta casos especiales si se cancelan las variables: una línea falsa como 0 = 5 o 0 = 4 indica paralelas (sin solución), mientras una identidad cierta como 0 = 0 indica la misma recta (infinitas soluciones).',
          ],
        ],
        visuals: [
          {
            after: 0,
            graphic: {
              kind: 'ladder',
              title: L('Substitute y = x + 2 into x + y = 8', 'Sustituye y = x + 2 en x + y = 8'),
              steps: [
                { parts: ['x + (x + 2)', '8'], ops: ['x + x = 2x', null], note: L('Replace y with (x + 2), then combine', 'Reemplaza y por (x + 2) y combina') },
                { parts: ['2x + 2', '8'], op: '−2', note: L('Subtract 2 from both sides', 'Resta 2 en ambos lados') },
                { parts: ['2x', '6'], op: '÷2', note: L('Divide both sides by 2', 'Divide ambos lados entre 2') },
                { parts: ['x', '3'], badge: { tone: 'good', text: L('Then y = 3 + 2 = 5 → (3, 5)', 'Luego y = 3 + 2 = 5 → (3, 5)') } },
              ],
            },
          },
          {
            after: 1,
            graphic: {
              kind: 'ladder',
              title: L('SAT shortcut: substitute 2x = y + 1 into 6x + y = 15', 'Atajo SAT: sustituye 2x = y + 1 en 6x + y = 15'),
              steps: [
                { parts: ['3(2x) + y', '15'], note: L('Rewrite 6x as 3(2x) to skip fractions', 'Reescribe 6x como 3(2x) y evita fracciones') },
                { parts: ['3(y + 1) + y', '15'], ops: ['3y + 3 + y', null], note: L('Replace 2x with (y + 1) and distribute', 'Reemplaza 2x por (y + 1) y distribuye') },
                { parts: ['4y + 3', '15'], op: '−3', note: L('Combine like terms, then subtract 3', 'Combina términos y resta 3') },
                { parts: ['4y', '12'], op: '÷4', note: L('Divide both sides by 4', 'Divide ambos lados entre 4') },
                { parts: ['y', '3'], badge: { tone: 'good', text: L('2x = 3 + 1 = 4 → (2, 3)', '2x = 3 + 1 = 4 → (2, 3)') } },
              ],
            },
          },
          {
            after: 2,
            graphic: {
              kind: 'compare',
              title: L('Substituting x, and spotting false 0 = 4 vs. 0 = 0', 'Sustituir x y detectar falso 0 = 4 frente a 0 = 0'),
              cols: [
                {
                  heading: L('x isolated: x = y + 4,  x + y = 10', 'x despejada: x = y + 4,  x + y = 10'),
                  tone: 'accent',
                  steps: [
                    { parts: ['(y + 4) + y', '10'] },
                    { parts: ['2y + 4', '10'], op: '−4' },
                    { parts: ['2y', '6'], op: '÷2' },
                    { parts: ['y', '3'], badge: { tone: 'good', text: L('x = 7 → (7, 3)', 'x = 7 → (7, 3)') } },
                  ],
                },
                {
                  heading: L('Parallel lines: y = −x,  x + y = 4', 'Paralelas: y = −x,  x + y = 4'),
                  tone: 'bad',
                  steps: [
                    { parts: ['x + (−x)', '4'] },
                    { parts: ['0', '4'], badge: { tone: 'bad', text: L('False → No solution', 'Falso → Sin solución') } },
                  ],
                  footer: L('An always-true line like 0 = 0 means infinitely many solutions.', 'Una igualdad siempre cierta como 0 = 0 significa infinitas soluciones.'),
                },
              ],
            },
          },
        ],
        keyPoints: [
          [['When substitution wins', 'Cuándo conviene sustituir'], ['Pick substitution when x or y is isolated — or has coefficient +1 or −1 for a clean fraction-free isolation.', 'Elige sustitución si x o y está despejada, o tiene coeficiente +1 o −1 para aislarla sin fracciones.']],
          [['Protective parentheses', 'Paréntesis protectores'], ['Always substitute into the OTHER equation inside parentheses so multipliers distribute to every term: 2(y + 2) = 2y + 4.', 'Sustituye siempre en la OTRA ecuación entre paréntesis para distribuir a cada término: 2(y + 2) = 2y + 4.']],
          [['SAT expression shortcut', 'Atajo SAT de expresiones'], ['Substitute an entire matching block directly: in 6x + y = 15, replace 2x inside 3(2x) without ever dividing by 2.', 'Sustituye un bloque completo directo: en 6x + y = 15, reemplaza 2x dentro de 3(2x) sin dividir entre 2.']],
          [['Special outcomes (false vs. true)', 'Casos especiales (falso vs. cierto)'], ['After finding one value, back-substitute for the other; false 0 = 5 means no solution, true 0 = 0 means infinite solutions.', 'Al hallar una variable, vuelve por la otra; falso 0 = 5 indica sin solución y cierto 0 = 0 indica infinitas soluciones.']],
        ],
        watchOut: [
          'Do not substitute an equation back into itself (that only produces 0 = 0), do not stop after finding only x, and never drop parentheses when a number multiplies the replacement: 2(y + 2) is 2y + 4, never 2y + 2.',
          'No sustituyas una ecuación dentro de sí misma (solo producirás 0 = 0), no te detengas al hallar solo x y nunca omitas los paréntesis cuando un número multiplica el reemplazo: 2(y + 2) es 2y + 4, nunca 2y + 2.',
        ],
        exTitle: ['Solve y = x + 2 and x + y = 8', 'Resuelve y = x + 2 y x + y = 8'],
        exSteps: [
          ['Substitute (x + 2) for y: x + (x + 2) = 8', 'Sustituye y por (x + 2): x + (x + 2) = 8'],
          ['Combine like terms and solve for x: 2x + 2 = 8 → x = 3', 'Combina términos y despeja x: 2x + 2 = 8 → x = 3'],
          ['Substitute 3 back for y: y = 3 + 2 = 5 → (3, 5)', 'Sustituye 3 para hallar y: y = 3 + 2 = 5 → (3, 5)'],
        ],
        exAnswer: '(3, 5)',
        callout: ['Substitute an isolated variable — or matching expression block — inside parentheses into the other equation, solve, and back-substitute.', 'Sustituye una variable despejada —o un bloque equivalente— entre paréntesis en la otra ecuación, resuelve y busca la otra coordenada.'],
        kind: 'balance', goal: ['After substituting y = x + 2, the system became 2x + 2 = 8. Isolate x on the balance — predict each next step.', 'Tras sustituir y = x + 2, el sistema se convirtió en 2x + 2 = 8. Aísla x en la balanza prediciendo cada paso.'], hint: ['Combine x + (x + 2) into 2x + 2.', 'Combina x + (x + 2) en 2x + 2.'], params: { a: 2, b: 2, c: 8 },
        quiz: eq('substitution', [
          ['y = 2x, x + y = 9. x = ?', 'y = 2x, x + y = 9. ¿x = ?', ['3', '9', '6', '4.5'], 0, 'Substitute 2x for y: x + 2x = 9 → 3x = 9 → x = 3.', 'Sustituye y por 2x: x + 2x = 9 → 3x = 9 → x = 3.'],
          ['y = x − 1, x + y = 5. Solution?', 'y = x − 1, x + y = 5. ¿Solución?', ['(3, 2)', '(2, 3)', '(5, 4)', '(1, 0)'], 0, 'Substitute (x − 1) for y: x + (x − 1) = 5 → 2x − 1 = 5 → x = 3, then y = 3 − 1 = 2.', 'Sustituye y por (x − 1): x + (x − 1) = 5 → 2x − 1 = 5 → x = 3, luego y = 3 − 1 = 2.'],
          ['First step for y=3x, 2x+y=10:', 'Primer paso para y=3x, 2x+y=10:', ['Replace y with 3x / Reemplazar y por 3x', 'Add equations / Sumar ecuaciones', 'Graph / Graficar', 'Guess / Adivinar'], 0, 'Since y is already isolated as 3x, replace y with 3x in the second equation: 2x + 3x = 10.', 'Como y ya está despejada como 3x, reemplaza y por 3x en la segunda ecuación: 2x + 3x = 10.'],
          ['x = y + 4, x + y = 10. y = ?', 'x = y + 4, x + y = 10. ¿y = ?', ['7', '3', '4', '6'], 1, 'Substitute (y + 4) for x: (y + 4) + y = 10 → 2y + 4 = 10 → 2y = 6 → y = 3.', 'Sustituye x por (y + 4): (y + 4) + y = 10 → 2y + 4 = 10 → 2y = 6 → y = 3.'],
          ['y = −x, x + y = 4 gives:', 'y = −x, x + y = 4 da:', ['(2, −2)', 'No solution / Sin solución', '(4, 0)', 'Infinite / Infinitas'], 1, 'Substituting −x for y yields x − x = 4 → 0 = 4 (false), so the lines are parallel: no solution.', 'Al sustituir y por −x queda x − x = 4 → 0 = 4 (falso): rectas paralelas, sin solución.'],
        ]),
      }),
      mk({
        id: '5.3', unitId: 'u5', skill: 'elimination',
        title: ['Elimination', 'Eliminación'],
        objective: ['Solve aligned systems by scaling and adding or subtracting equations, and use direct combination shortcuts for SAT target expressions.', 'Resolver sistemas alineados multiplicando y sumando o restando ecuaciones, y usar atajos directos para expresiones objetivo del SAT.'],
        teach: [
          [
            'Elimination excels when both equations are aligned in standard ax + by = c form — x under x, y under y, = under =, and constants under constants. Adding two equations is valid because both sides of the second equation are equal: in x + y = 10 and x − y = 2, adding column by column makes +y and −y sum to 0, leaving 2x = 12 → x = 6 and y = 4.',
            'La eliminación sobresale cuando ambas ecuaciones están alineadas como ax + by = c: x bajo x, y bajo y, = bajo = y constantes bajo constantes. Sumar ecuaciones es válido porque ambos lados de la segunda son iguales: en x + y = 10 y x − y = 2, sumar por columnas hace que +y y −y sumen 0, dejando 2x = 12 → x = 6 e y = 4.',
          ],
          [
            'If nothing cancels yet, multiply EVERY term of one equation — or both — to create opposite coefficients, including the constant on the right. When coefficients match with the same sign, subtracting also eliminates a variable, but distribute the minus across EVERY term in the bottom equation (or multiply by a negative and add to prevent sign slips).',
            'Si nada se elimina aún, multiplica CADA término de una ecuación —o de ambas— para crear coeficientes opuestos, incluida la constante derecha. Cuando coinciden con el mismo signo, restar también elimina una variable, pero distribuye el menos a CADA término de la ecuación inferior (o multiplica por un negativo y suma para evitar errores de signo).',
          ],
          [
            'Before solving for x and y individually on the SAT, check the signature elimination shortcut: does adding or subtracting give the target expression directly? Adding 3x + 2y = 13 and 2x + 3y = 12 yields 5x + 5y = 25, so dividing by 5 gives x + y = 5 in one move; subtracting 2x + 3y = 9 from 5x + 2y = 17 immediately gives 3x − y = 8.',
            'Antes de hallar x e y por separado en el SAT, revisa el atajo clásico de eliminación: ¿sumar o restar entrega la expresión pedida? Sumar 3x + 2y = 13 y 2x + 3y = 12 da 5x + 5y = 25, y dividir entre 5 da x + y = 5 en un paso; restar 2x + 3y = 9 de 5x + 2y = 17 da directo 3x − y = 8.',
          ],
        ],
        visuals: [
          {
            after: 0,
            graphic: {
              kind: 'ladder',
              title: L('Add aligned equations: +y and −y add to 0', 'Suma ecuaciones alineadas: +y y −y suman 0'),
              steps: [
                { parts: ['x + y', '10'] },
                { parts: ['x − y', '2'], stackOp: '+', rule: true, note: L('Add column by column (+y − y = 0)', 'Suma por columnas (+y − y = 0)') },
                { parts: ['2x', '12'], op: '÷2', note: L('Divide both sides by 2', 'Divide ambos lados entre 2') },
                { parts: ['x', '6'], badge: { tone: 'good', text: L('6 + y = 10 → y = 4', '6 + y = 10 → y = 4') } },
              ],
            },
          },
          {
            after: 1,
            graphic: {
              kind: 'ladder',
              title: L('Scale first to create opposites: x + y = 4 and 2x + 3y = 9', 'Multiplica primero para crear opuestos: x + y = 4 y 2x + 3y = 9'),
              steps: [
                { parts: ['x + y', '4'], op: '×(−2)', note: L('Multiply EVERY term by −2', 'Multiplica CADA término por −2') },
                { parts: ['−2x − 2y', '−8'] },
                { parts: ['2x + 3y', '9'], stackOp: '+', rule: true, note: L('Add (−2x + 2x = 0)', 'Suma (−2x + 2x = 0)') },
                { parts: ['y', '1'], badge: { tone: 'good', text: L('Then x + 1 = 4 → x = 3', 'Luego x + 1 = 4 → x = 3') } },
              ],
            },
          },
          {
            after: 2,
            graphic: {
              kind: 'compare',
              title: L('SAT shortcut: combine equations directly for target expressions', 'Atajo SAT: combina ecuaciones directo para expresiones objetivo'),
              cols: [
                {
                  heading: L('Find x + y: add & divide', 'Halla x + y: suma y divide'),
                  tone: 'accent',
                  steps: [
                    { parts: ['3x + 2y', '13'] },
                    { parts: ['2x + 3y', '12'], stackOp: '+', rule: true },
                    { parts: ['5x + 5y', '25'], op: '÷5' },
                    { parts: ['x + y', '5'], badge: { tone: 'good', text: L('Done in 1 move', 'Listo en 1 paso') } },
                  ],
                },
                {
                  heading: L('Find 3x − y: subtract every term', 'Halla 3x − y: resta cada término'),
                  tone: 'accent2',
                  steps: [
                    { parts: ['5x + 2y', '17'] },
                    { parts: ['2x + 3y', '9'], stackOp: '−', rule: true },
                    { parts: ['3x − y', '8'], badge: { tone: 'good', text: L('No need for x, y', 'Sin hallar x ni y') } },
                  ],
                },
              ],
            },
          },
        ],
        keyPoints: [
          [['Align columns first', 'Alinea las columnas primero'], ['Stack x under x, y under y, = under =, and constants under constants before combining.', 'Coloca x bajo x, y bajo y, = bajo = y constantes bajo constantes antes de combinar.']],
          [['Scale one or both equations', 'Multiplica una o ambas'], ['Multiply EVERY term (left AND right sides) to create opposite coefficients, then add so one variable sums to 0.', 'Multiplica CADA término (izquierda Y derecha) para formar opuestos y luego suma para que una variable sume 0.']],
          [['Distribute subtraction cleanly', 'Distribuye bien la resta'], ['When subtracting equations, flip the sign of EVERY term in the bottom equation — or multiply by −1 and add.', 'Al restar ecuaciones, cambia el signo de CADA término de la ecuación inferior, o multiplica por −1 y suma.']],
          [['SAT direct-expression shortcut', 'Atajo SAT de expresión directa'], ['Check if adding or subtracting yields x + y or 3x − y directly before solving for x and y individually.', 'Revisa si sumar o restar entrega x + y o 3x − y directamente antes de despejar x e y por separado.']],
        ],
        watchOut: [
          'Never forget to scale the right-hand constant (multiplying x + y = 6 by −2 gives −2x − 2y = −12, never −2x − 2y = 6), and distribute subtraction to negative terms too: (5x + 2y) − (2x − 3y) equals 3x + 5y, not 3x − y.',
          'Nunca olvides multiplicar la constante del lado derecho (multiplicar x + y = 6 por −2 da −2x − 2y = −12, nunca −2x − 2y = 6), y distribuye la resta también a términos negativos: (5x + 2y) − (2x − 3y) da 3x + 5y, no 3x − y.',
        ],
        exTitle: ['Solve x + y = 10 and x − y = 2', 'Resuelve x + y = 10 y x − y = 2'],
        exSteps: [
          ['Add the equations (+y and −y add to 0): 2x = 12', 'Suma las ecuaciones (+y y −y suman 0): 2x = 12'],
          ['Divide both sides by 2: x = 6', 'Divide ambos lados entre 2: x = 6'],
          ['Substitute 6 into the first equation: 6 + y = 10 → y = 4', 'Sustituye 6 en la primera ecuación: 6 + y = 10 → y = 4'],
        ],
        exAnswer: '(6, 4)',
        callout: ['Align terms, scale every term to build opposites, and check if adding or subtracting directly answers the target expression.', 'Alinea términos, escala cada término para crear opuestos y revisa si sumar o restar responde directo la expresión pedida.'],
        kind: 'balance', goal: ['Adding the two equations cancelled y and left 2x = 12. Predict the final step on the balance.', 'Sumar las dos ecuaciones canceló y y dejó 2x = 12. Predice el paso final en la balanza.'], hint: ['Add the equations: y and −y cancel.', 'Suma las ecuaciones: y y −y se cancelan.'], params: { a: 2, b: 0, c: 12 },
        quiz: eq('elimination', [
          ['x + y = 7, x − y = 3. x = ?', 'x + y = 7, x − y = 3. ¿x = ?', ['5', '2', '10', '4'], 0, 'Add the equations (+y and −y add to 0): 2x = 10 → x = 5.', 'Suma las ecuaciones (+y y −y suman 0): 2x = 10 → x = 5.'],
          ['2x + y = 9, x − y = 3. x = ?', '2x + y = 9, x − y = 3. ¿x = ?', ['3', '4', '6', '12'], 1, 'Add the equations: (2x + x) + (y − y) = 9 + 3 → 3x = 12 → x = 4.', 'Suma las ecuaciones: (2x + x) + (y − y) = 9 + 3 → 3x = 12 → x = 4.'],
          ['In x+y=5, 3x−y=7, adding cancels:', 'En x+y=5, 3x−y=7, al sumar se cancela:', ['x', 'y', 'Both / Ambos', 'Nothing / Nada'], 1, '+y and −y are opposites, so they add to zero when you add the equations.', '+y y −y son opuestos, así que suman cero al sumar las ecuaciones.'],
          ['x + 2y = 8, x − 2y = 4. y = ?', 'x + 2y = 8, x − 2y = 4. ¿y = ?', ['6', '1', '2', '4'], 1, 'Adding gives 2x = 12 → x = 6. Substitute into x + 2y = 8: 6 + 2y = 8 → 2y = 2 → y = 1.', 'Al sumar queda 2x = 12 → x = 6. Sustituye en x + 2y = 8: 6 + 2y = 8 → 2y = 2 → y = 1.'],
          ['To cancel x in x+y=4 and 2x+3y=9, multiply first eq by:', 'Para cancelar x en x+y=4 y 2x+3y=9, multiplica la primera por:', ['2 (subtract) / 2 (restar)', '3', '0', '−1 only / Solo −1'], 0, 'Multiplying x + y = 4 by 2 gives 2x + 2y = 8, matching 2x so subtracting eliminates x (or multiply by −2 and add).', 'Multiplicar x + y = 4 por 2 da 2x + 2y = 8, igualando 2x para eliminarlo al restar (o multiplica por −2 y suma).'],
        ]),
      }),
      mk({
        id: '5.4', unitId: 'u5', skill: 'systems-word-problems',
        title: ['Systems Word Problems', 'Problemas verbales con sistemas'],
        objective: ['Translate break-even plans, count-and-value problems, and mixture totals into systems, solve cleanly, and verify what the question asks.', 'Traducir comparaciones de equilibrio, problemas de cantidad-valor y mezclas a sistemas, resolver con precisión y verificar qué pregunta el enunciado.'],
        teach: [
          [
            'When a word problem involves two unknowns or compares two plans, define both variables with clear units first (such as a = adult tickets, s = student tickets) and write one equation per independent fact. For two phone plans — Plan A (y = 30 + 0.10m) and Plan B (y = 50 + 0.05m) — setting costs equal finds break-even at m = 400 minutes ($70 each): smaller base fee wins below 400, smaller rate wins above.',
            'Cuando un problema tiene dos incógnitas o compara dos planes, define primero ambas variables con unidades claras (como a = boletos de adulto, s = boletos de estudiante) y escribe una ecuación por dato independiente. Con Plan A (y = 30 + 0.10m) y Plan B (y = 50 + 0.05m), igualar costos halla el equilibrio en m = 400 minutos ($70 cada uno): menor base gana antes de 400 y menor tasa gana después.',
          ],
          [
            'Two other classic SAT structures pair a total-count equation with a total-value or mixture equation. For 50 tickets earning $480 at $12 adult and $8 student, write a + s = 50 and 12a + 8s = 480, keeping matching units inside each equation. For 10 liters of 20% and 50% solutions yielding 3.2 liters of pure acid, write x + y = 10 and 0.20x + 0.50y = 3.2.',
            'Otras dos estructuras clásicas del SAT unen una ecuación de total con una de valor o mezcla. Para 50 boletos por $480 a $12 adulto y $8 estudiante, escribe a + s = 50 y 12a + 8s = 480, conservando unidades iguales en cada ecuación. Para 10 litros al 20% y 50% con 3.2 litros de ácido puro, escribe x + y = 10 y 0.20x + 0.50y = 3.2.',
          ],
          [
            'Sum-and-difference puzzles (x + y = 20, x − y = 4) and two-item receipts (3c + 2t = 21, c = 5) use the same choice: elimination when columns align, substitution when one value is known. Always reread the final SAT prompt to confirm whether it asks for x, y, x + y, or x − y.',
            'Acertijos de suma y diferencia (x + y = 20, x − y = 4) y recibos (3c + 2t = 21, c = 5) siguen igual: eliminación si se alinean columnas, sustitución si conoces un valor. Relee siempre la pregunta final del SAT para confirmar si pide x, y, x + y o x − y.',
          ],
        ],
        visuals: [
          { after: 0, graphic: { kind: 'diagram', title: L('Break-even splits the decision into two zones', 'El punto de equilibrio divide la decisión en dos zonas'), variant: 'breakeven' } },
          {
            after: 1,
            graphic: {
              kind: 'ladder',
              title: L('SAT count + value: 50 tickets totaling $480 ($12 adult, $8 student)', 'SAT cantidad + valor: 50 boletos por $480 ($12 adulto, $8 estudiante)'),
              steps: [
                { parts: ['a + s', '50'], op: '×(−8)', note: L('Count equation (scale by −8)', 'Ecuación de cantidad (por −8)') },
                { parts: ['−8a − 8s', '−400'] },
                { parts: ['12a + 8s', '480'], stackOp: '+', rule: true, note: L('Value equation (add to cancel s)', 'Ecuación de valor (suma para cancelar s)') },
                { parts: ['4a', '80'], op: '÷4', note: L('Divide both sides by 4', 'Divide ambos lados entre 4') },
                { parts: ['a', '20'], badge: { tone: 'good', text: L('s = 30 → 10 more student tickets', 's = 30 → 10 boletos más de estudiante') } },
              ],
            },
          },
          {
            after: 2,
            graphic: {
              kind: 'compare',
              title: L('Two other everyday system patterns', 'Otros dos patrones cotidianos de sistemas'),
              cols: [
                {
                  heading: L('Sum 20, difference 4', 'Suma 20, diferencia 4'),
                  tone: 'accent',
                  steps: [
                    { parts: ['x + y', '20'] },
                    { parts: ['x − y', '4'], stackOp: '+', rule: true },
                    { parts: ['2x', '24'], op: '÷2' },
                    { parts: ['x', '12'], badge: { tone: 'good', text: L('Larger 12, smaller 8', 'Mayor 12, menor 8') } },
                  ],
                },
                {
                  heading: L('3 coffees + 2 teas = $21 (c = $5)', '3 cafés + 2 tés = $21 (c = $5)'),
                  tone: 'accent2',
                  steps: [
                    { parts: ['3(5) + 2t', '21'] },
                    { parts: ['15 + 2t', '21'], op: '−15' },
                    { parts: ['2t', '6'], op: '÷2' },
                    { parts: ['t', '3'], badge: { tone: 'good', text: L('Tea = $3', 'Té = $3') } },
                  ],
                },
              ],
            },
          },
        ],
        keyPoints: [
          [['Define variables with units', 'Define variables con unidades'], ['Label both letters clearly first (e.g., a = adult tickets, s = student tickets) so every equation keeps matching units.', 'Nombra primero ambas letras con claridad (ej. a = boletos de adulto, s = boletos de estudiante) para mantener unidades coherentes.']],
          [['Count + value & mixtures', 'Cantidad + valor y mezclas'], ['Pair one total-count equation (a + s = 50) with one total-value or ingredient equation (12a + 8s = 480).', 'Empareja una ecuación de total de unidades (a + s = 50) con una de valor o ingrediente total (12a + 8s = 480).']],
          [['Break-even comparisons', 'Comparaciones de equilibrio'], ['Set Cost A = Cost B to find the cutoff; lower base fee wins below break-even, lower per-unit rate wins above.', 'Iguala Costo A = Costo B para hallar el corte; menor tarifa base gana antes y menor tarifa unitaria gana después.']],
          [['Verify the target quantity', 'Verifica la cantidad pedida'], ['Before answering, confirm whether the prompt asks for x, y, x + y, or x − y (not just the first variable solved).', 'Antes de responder, confirma si piden x, y, x + y o x − y (no solo la primera variable que despejaste).']],
        ],
        watchOut: [
          'Do not guess which plan is cheaper past break-even — test one value above the cutoff (at 500 minutes, Plan A is $80 while Plan B is $75). Also never stop at x = 20 if the question asks for y = 30 or the difference y − x = 10.',
          'No adivines qué plan es más barato después del equilibrio: prueba un valor sobre el corte (en 500 minutos, el Plan A cuesta $80 mientras el Plan B cuesta $75). Y nunca te detengas en x = 20 si piden y = 30 o la diferencia y − x = 10.',
        ],
        exTitle: ['Break-even of the two phone plans', 'Equilibrio de los dos planes telefónicos'],
        exSteps: [
          ['Set both plan costs equal: 30 + 0.10m = 50 + 0.05m', 'Iguala los costos de ambos planes: 30 + 0.10m = 50 + 0.05m'],
          ['Subtract 0.05m and 30 from both sides: 0.05m = 20', 'Resta 0.05m y 30 en ambos lados: 0.05m = 20'],
          ['Divide both sides by 0.05: m = 400 min', 'Divide ambos lados entre 0.05: m = 400 min'],
        ],
        exAnswer: '400 min',
        callout: ['Define variables, write one equation per fact, and verify if you need x, y, x + y, or x − y.', 'Define variables, escribe una ecuación por dato y confirma si piden x, y, x + y o x − y.'],
        kind: 'budget', goal: ['Find the usage where both plans cost the same by adjusting minutes.', 'Halla el uso donde ambos planes cuestan lo mismo ajustando los minutos.'], hint: ['Plan A starts cheaper but grows faster.', 'El plan A empieza más barato pero crece más rápido.'], params: { mode: 'compare', target: 400, fixed: 30, per: 10 },
        quiz: eq('systems-word-problems', [
          ['Break-even means:', 'Punto de equilibrio significa:', ['Costs equal / Costos iguales', 'Cost is zero / Costo cero', 'Most expensive / Más caro', 'No users / Sin usuarios'], 0, 'At the break-even point both options cost the exact same amount.', 'En el punto de equilibrio ambas opciones cuestan exactamente lo mismo.'],
          ['Plan A: 20+2x, Plan B: 50. Equal when x = ?', 'Plan A: 20+2x, Plan B: 50. ¿Iguales cuando x = ?', ['15', '30', '35', '10'], 0, 'Set costs equal: 20 + 2x = 50 → subtract 20 (2x = 30) → divide by 2: x = 15.', 'Iguala costos: 20 + 2x = 50 → resta 20 (2x = 30) → divide entre 2: x = 15.'],
          ['Two numbers sum 20, differ by 4. Larger?', 'Dos números suman 20, difieren en 4. ¿El mayor?', ['12', '8', '16', '10'], 0, 'Write x + y = 20 and x − y = 4. Adding gives 2x = 24 → x = 12 (the larger; y = 8).', 'Escribe x + y = 20 y x − y = 4. Al sumar queda 2x = 24 → x = 12 (el mayor; y = 8).'],
          ['3 coffees + 2 teas = $21; coffee $5. Tea?', '3 cafés + 2 tés = $21; café $5. ¿Té?', ['$3', '$7', '$5', '$2'], 0, 'Substitute c = 5 into 3c + 2t = 21: 15 + 2t = 21 → 2t = 6 → t = $3.', 'Sustituye c = 5 en 3c + 2t = 21: 15 + 2t = 21 → 2t = 6 → t = $3.'],
          ['After break-even, the plan with lower per-unit rate:', 'Tras el equilibrio, el plan con menor tarifa por unidad:', ['Becomes cheaper / Se vuelve más barato', 'Becomes pricier / Se encarece', 'Stays equal / Queda igual', 'Disappears / Desaparece'], 0, 'A lower per-unit rate climbs more slowly, so it stays cheaper at any usage above break-even.', 'Una tarifa por unidad menor sube más despacio, así que resulta más barata por encima del equilibrio.'],
        ]),
      }),
    ],
  },
  {
    id: 'u6', title: L('Exponents & Factoring Intro', 'Exponentes e introducción a la factorización'),
    summary: L('Exponent rules, polynomials, GCF and simple trinomial factoring.', 'Reglas de exponentes, polinomios, MCD y trinomios simples.'),
    lessons: [
      mk({
        id: '6.1', unitId: 'u6', skill: 'exponent-rules',
        title: ['Exponent Rules', 'Reglas de exponentes'],
        objective: ['Apply all core positive-integer exponent laws, rewrite matching bases, handle negative bases accurately, and model compound growth.', 'Aplicar las leyes básicas de exponentes enteros positivos, reescribir bases comunes, manejar bases negativas con precisión y modelar crecimiento compuesto.'],
        teach: [
          [
            'An exponent counts repeated multiplication: x³ means x · x · x, and bare terms carry an invisible 1 (x = x¹, 5 = 5¹). Expanding small examples proves the four core positive-integer laws: product xᵃ · xᵇ = xᵃ⁺ᵇ (add exponents), quotient xᵃ / xᵇ = xᵃ⁻ᵇ (subtract), power of a power (xᵃ)ᵇ = xᵃᵇ (multiply), and power of a product (ab)ⁿ = aⁿbⁿ, distributing to EVERY factor — so (3x²)³ = 3³(x²)³ = 27x⁶.',
            'Un exponente cuenta multiplicaciones repetidas: x³ significa x · x · x, y todo término sin exponente lleva 1 invisible (x = x¹, 5 = 5¹). Expandir ejemplos prueba las cuatro leyes clave para enteros positivos: producto xᵃ · xᵇ = xᵃ⁺ᵇ (suma), cociente xᵃ / xᵇ = xᵃ⁻ᵇ (resta), potencia de potencia (xᵃ)ᵇ = xᵃᵇ (multiplica) y potencia de producto (ab)ⁿ = aⁿbⁿ en CADA factor: (3x²)³ = 3³(x²)³ = 27x⁶.',
          ],
          [
            'Product and quotient laws require IDENTICAL bases, and the base stays unchanged: 2³ · 2² = 2⁵ = 32, never 4⁵. That drives a classic SAT move — rewriting composite bases as prime powers so bases match. Since 4 = 2², rewrite 4ˣ = (2²)ˣ = 2²ˣ, turning 4ˣ · 2³ into 2²ˣ⁺³; likewise 9ˣ = 3²ˣ and 8ˣ = 2³ˣ.',
            'Las reglas de producto y cociente exigen bases IDÉNTICAS, y la base no cambia: 2³ · 2² = 2⁵ = 32, nunca 4⁵. Eso impulsa un truco clásico del SAT: reescribir bases compuestas como potencias primas para igualarlas. Como 4 = 2², reescribe 4ˣ = (2²)ˣ = 2²ˣ y convierte 4ˣ · 2³ en 2²ˣ⁺³; igual 9ˣ = 3²ˣ y 8ˣ = 2³ˣ.',
          ],
          [
            'Check parentheses on negatives carefully: in (−3)² = (−3)(−3) = 9, the minus sits inside and gets squared; in −3² = −(3 · 3) = −9, the exponent applies ONLY to 3 first. Exponents also model compound growth: $100 growing 5% yearly multiplies by 1.05 each year, reaching 100 × 1.05² = $110.25 after 2 years.',
            'Cuida los paréntesis en negativos: en (−3)² = (−3)(−3) = 9, el menos va dentro y se eleva al cuadrado; en −3² = −(3 · 3) = −9, el exponente aplica SOLO al 3 primero. Los exponentes también modelan crecimiento compuesto: $100 al 5% anual se multiplican por 1.05 cada año, llegando a 100 × 1.05² = $110.25 tras 2 años.',
          ],
        ],
        visuals: [
          { after: 0, graphic: { kind: 'diagram', title: L('Why the product & quotient rules work', 'Por qué funcionan las reglas del producto y cociente'), variant: 'exp-expand' } },
          {
            after: 1,
            graphic: {
              kind: 'compare',
              title: L('SAT base rewriting & negative-base parentheses', 'Reescritura de bases en el SAT y paréntesis en bases negativas'),
              cols: [
                {
                  heading: L('Match bases first: 4ˣ · 2³', 'Iguala bases primero: 4ˣ · 2³'),
                  tone: 'accent',
                  steps: [
                    { parts: ['4ˣ · 2³'], op: '4 = 2²', note: L('Rewrite 4 as a power of 2', 'Reescribe 4 como potencia de 2') },
                    { parts: ['(2²)ˣ · 2³'], op: '(2²)ˣ = 2²ˣ' },
                    { parts: ['2²ˣ⁺³'], badge: { tone: 'good', text: L('Same base 2', 'Misma base 2') } },
                  ],
                },
                {
                  heading: L('Parentheses matter: (−3)² vs. −3²', 'El paréntesis importa: (−3)² frente a −3²'),
                  tone: 'accent2',
                  steps: [
                    { parts: ['(−3)² = (−3)(−3) = 9'], badge: { tone: 'good', text: L('Base is −3', 'La base es −3') } },
                    { parts: ['−3² = −(3 · 3) = −9'], badge: { tone: 'info', text: L('Base is 3 only', 'La base es solo 3') } },
                  ],
                },
              ],
            },
          },
          {
            after: 2,
            graphic: {
              kind: 'compare',
              title: L('Numeric bases & compound growth', 'Bases numéricas y crecimiento compuesto'),
              cols: [
                {
                  heading: L('Keep the base: 2³ · 2²', 'Conserva la base: 2³ · 2²'),
                  tone: 'good',
                  steps: [
                    { parts: ['2³ · 2² = 2⁵ = 32'], badge: { tone: 'good', text: L('5 factors of 2', '5 factores de 2') } },
                    { parts: ['4⁵ = 1024'], badge: { tone: 'bad', text: L('Never multiply bases', 'Nunca multipliques bases') } },
                  ],
                },
                {
                  heading: L('$100 at 5% yearly (×1.05)', '$100 al 5% anual (×1.05)'),
                  tone: 'accent',
                  steps: [
                    { parts: ['100 × 1.05²'], op: '1.05² = 1.1025' },
                    { parts: ['$110.25'], badge: { tone: 'good', text: L('After 2 years', 'Tras 2 años') } },
                  ],
                },
              ],
            },
          },
        ],
        keyPoints: [
          [['Product & quotient rules', 'Reglas del producto y cociente'], ['xᵃ · xᵇ = xᵃ⁺ᵇ and xᵃ / xᵇ = xᵃ⁻ᵇ — keep matching bases unchanged (2³ · 2² = 2⁵ = 32; 5⁴ ÷ 5¹ = 5³ = 125).', 'xᵃ · xᵇ = xᵃ⁺ᵇ y xᵃ / xᵇ = xᵃ⁻ᵇ: conserva la base igual (2³ · 2² = 2⁵ = 32; 5⁴ ÷ 5¹ = 5³ = 125).']],
          [['Power of power & product', 'Potencia de potencia y producto'], ['(xᵃ)ᵇ = xᵃᵇ multiplies exponents, and (ab)ⁿ = aⁿbⁿ applies the exponent to EVERY factor ((3x²)³ = 27x⁶).', '(xᵃ)ᵇ = xᵃᵇ multiplica exponentes y (ab)ⁿ = aⁿbⁿ aplica el exponente a CADA factor ((3x²)³ = 27x⁶).']],
          [['SAT base matching', 'Igualar bases en el SAT'], ['Rewrite composite bases as powers of the same prime first: 4ˣ = (2²)ˣ = 2²ˣ before combining exponents.', 'Reescribe bases compuestas como potencias de un mismo primo primero: 4ˣ = (2²)ˣ = 2²ˣ antes de combinar exponentes.']],
          [['Negative-sign parentheses', 'Paréntesis con signo menos'], ['(−3)² = 9 squares −3, whereas −3² = −9 squares 3 first and then negates the result.', '(−3)² = 9 eleva −3 al cuadrado, mientras −3² = −9 eleva primero 3 y luego aplica el signo menos.']],
        ],
        watchOut: [
          'Never multiply bases in 2³ · 2² (it is 2⁵ = 32, not 4⁵ = 1024), never forget the coefficient in (3x²)³ = 27x⁶ (not 3x⁶), never confuse (−3)² = 9 with −3² = −9, and never add exponents when adding like terms (x² + x² = 2x², not x⁴).',
          'Nunca multipliques las bases en 2³ · 2² (es 2⁵ = 32, no 4⁵ = 1024), no olvides el coeficiente en (3x²)³ = 27x⁶ (no 3x⁶), no confundas (−3)² = 9 con −3² = −9 y nunca sumes exponentes al sumar términos semejantes (x² + x² = 2x², no x⁴).',
        ],
        exTitle: ['Simplify x³ · x² and (x²)³', 'Simplifica x³ · x² y (x²)³'],
        exSteps: [
          ['Product rule (add exponents): x³ · x² = x⁵', 'Regla del producto (suma exponentes): x³ · x² = x⁵'],
          ['Power of a power (multiply exponents): (x²)³ = x⁶', 'Potencia de potencia (multiplica exponentes): (x²)³ = x⁶'],
        ],
        exAnswer: 'x⁵, x⁶',
        callout: ['Match bases first, apply outer exponents to every factor inside parentheses, and keep (−3)² = 9 distinct from −3² = −9.', 'Iguala bases primero, aplica el exponente externo a cada factor del paréntesis y distingue (−3)² = 9 de −3² = −9.'],
        kind: 'machine', goal: ['Run the growth machine: discover what repeated ×1.05 does over years.', 'Ejecuta la máquina de crecimiento: descubre qué hace ×1.05 repetido.'], hint: ['Each year multiplies, it does not add $5.', 'Cada año multiplica, no suma $5.'], params: { rule: 'growth', a: 2, b: 3 },
        quiz: eq('exponent-rules', [
          ['x² · x³ = ?', 'x² · x³ = ?', ['x⁶', 'x⁵', '2x⁵', 'x'], 1, 'Same base multiplied: add exponents (2 + 3 = 5), keeping x: x⁵.', 'Misma base multiplicada: suma exponentes (2 + 3 = 5), conservando x: x⁵.'],
          ['(x³)² = ?', '(x³)² = ?', ['x⁵', 'x⁶', 'x⁹', '2x³'], 1, 'Power of a power: multiply exponents (3 × 2 = 6), giving x⁶.', 'Potencia de potencia: multiplica exponentes (3 × 2 = 6), lo que da x⁶.'],
          ['x⁷ / x⁴ = ?', 'x⁷ / x⁴ = ?', ['x³', 'x¹¹', 'x²⁸', '3'], 0, 'Same base divided: subtract exponents (7 − 4 = 3), giving x³.', 'Misma base dividida: resta exponentes (7 − 4 = 3), lo que da x³.'],
          ['2³ · 2² = ?', '2³ · 2² = ?', ['32', '16', '64', '12'], 0, 'Keep base 2 and add exponents: 2³ · 2² = 2⁵ = 32 (not 4⁵).', 'Conserva la base 2 y suma exponentes: 2³ · 2² = 2⁵ = 32 (no 4⁵).'],
          ['$100 growing ×1.05 yearly: after 2 years?', '$100 creciendo ×1.05 al año: ¿tras 2 años?', ['$110', '$110.25', '$105', '$210'], 1, 'Multiply by 1.05 twice: 100 × 1.05² = 100 × 1.1025 = $110.25.', 'Multiplica por 1.05 dos veces: 100 × 1.05² = 100 × 1.1025 = $110.25.'],
        ]),
      }),
      mk({
        id: '6.2', unitId: 'u6', skill: 'polynomials',
        title: ['Polynomials: Add, Subtract, Multiply', 'Polinomios: sumar, restar, multiplicar'],
        objective: ['Write polynomials in standard form, add and subtract by distributing signs, and multiply binomials while avoiding the (a + b)² trap.', 'Escribir polinomios en forma estándar, sumar y restar distribuyendo signos y multiplicar binomios evitando la trampa de (a + b)².'],
        teach: [
          [
            'A polynomial adds or subtracts terms with whole-number powers (monomial = 1 term, binomial = 2, trinomial = 3). Write polynomials in standard form — descending degree — to read the degree and leading coefficient at once: −4x³ + 5x² − x + 7 has degree 3 and leading coefficient −4. Adding combines like terms; subtracting distributes −1 to EVERY term in the second parentheses first.',
            'Un polinomio suma o resta términos con potencias enteras (monomio = 1 término, binomio = 2, trinomio = 3). Escríbelos en forma estándar —grado descendente— para leer grado y coeficiente principal al instante: −4x³ + 5x² − x + 7 tiene grado 3 y coeficiente principal −4. Sumar combina semejantes; restar distribuye primero −1 a CADA término del segundo paréntesis.',
          ],
          [
            'When multiplying, separate addition (x + x = 2x) from multiplication (x · x = x²). A monomial distributes once: x(x + 4) = x² + 4x. Two binomials distribute twice — FOIL (First, Outer, Inner, Last) or a 4-region area box — so every term multiplies every term in the other factor: (x + 2)(x + 3) = x² + 3x + 2x + 6 = x² + 5x + 6.',
            'Al multiplicar, distingue suma (x + x = 2x) de producto (x · x = x²). Un monomio distribuye una vez: x(x + 4) = x² + 4x. Dos binomios distribuyen dos veces —FOIL o un rectángulo de 4 áreas— para multiplicar cada término por cada término del otro factor: (x + 2)(x + 3) = x² + 3x + 2x + 6 = x² + 5x + 6.',
          ],
          [
            'Two special products show up constantly on the SAT. Avoid the (a + b)² ≠ a² + b² trap: squaring a binomial means multiplying by itself, so (x + 3)² = (x + 3)(x + 3) = x² + 6x + 9, NEVER x² + 9. By contrast, conjugates cancel their middle terms: (x − 3)(x + 3) = x² + 3x − 3x − 9 = x² − 9.',
            'Dos productos notables salen constantemente en el SAT. Evita la trampa (a + b)² ≠ a² + b²: elevar un binomio al cuadrado es multiplicarlo por sí mismo, así que (x + 3)² = (x + 3)(x + 3) = x² + 6x + 9, NUNCA x² + 9. En cambio, los conjugados cancelan los términos centrales: (x − 3)(x + 3) = x² + 3x − 3x − 9 = x² − 9.',
          ],
        ],
        visuals: [
          {
            after: 0,
            graphic: {
              kind: 'arcs',
              title: L('Subtracting distributes −1 to both terms: (5x + 4) − (2x + 1)', 'Restar distribuye −1 a ambos términos: (5x + 4) − (2x + 1)'),
              factor: '−1',
              terms: ['2x', '+ 1'],
              products: ['−1 · 2x', '−1 · 1'],
              result: '5x + 4 − 2x − 1  =  3x + 3',
            },
          },
          { after: 1, graphic: { kind: 'diagram', title: L('Area model for (x + 2)(x + 3)', 'Modelo de área para (x + 2)(x + 3)'), variant: 'area' } },
          {
            after: 2,
            graphic: {
              kind: 'compare',
              title: L('Avoid the (a + b)² ≠ a² + b² trap: expand (x + 3)²', 'Evita la trampa (a + b)² ≠ a² + b²: expande (x + 3)²'),
              cols: [
                {
                  heading: L('Right: write (x + 3)(x + 3)', 'Correcto: escribe (x + 3)(x + 3)'),
                  tone: 'good',
                  steps: [
                    { parts: ['(x + 3)²'] },
                    { parts: ['(x + 3)(x + 3)'] },
                    { parts: ['x² + 3x + 3x + 9'] },
                    { parts: ['x² + 6x + 9'], badge: { tone: 'good', text: L('Keep middle 6x', 'Conserva el 6x central') } },
                  ],
                },
                {
                  heading: L('Trap: squaring each term alone', 'Trampa: elevar cada término aparte'),
                  tone: 'bad',
                  steps: [
                    { parts: ['(x + 3)²'] },
                    { parts: ['x² + 9'], badge: { tone: 'bad', text: L('Missing 6x!', '¡Falta 6x!') } },
                  ],
                  footer: L('Test x = 1: (1 + 3)² = 16, whereas 1² + 9 = 10.', 'Prueba x = 1: (1 + 3)² = 16, mientras 1² + 9 = 10.'),
                },
              ],
            },
          },
        ],
        keyPoints: [
          [['Standard form & degree', 'Forma estándar y grado'], ['Order terms by descending exponent; in −4x³ + 5x² − x + 7, the degree is 3 and leading coefficient is −4.', 'Ordena los términos por exponente descendente; en −4x³ + 5x² − x + 7, el grado es 3 y el coeficiente principal es −4.']],
          [['Subtract by distributing −1', 'Restar distribuyendo −1'], ['Flip the sign of EVERY term in the second parentheses before combining like terms: (5x + 4) − (2x + 1) = 3x + 3.', 'Cambia el signo de CADA término del segundo paréntesis antes de combinar: (5x + 4) − (2x + 1) = 3x + 3.']],
          [['FOIL / area-box product', 'FOIL / modelo de área'], ['Multiply every term of the first polynomial by every term of the second, then combine like middle terms.', 'Multiplica cada término del primer polinomio por cada término del segundo y combina los términos centrales semejantes.']],
          [['Special binomial products', 'Productos notables'], ['Never drop the middle term: (x + 3)² = x² + 6x + 9 (not x² + 9), while conjugates cancel: (x − 3)(x + 3) = x² − 9.', 'Nunca borres el término central: (x + 3)² = x² + 6x + 9 (no x² + 9), mientras los conjugados se cancelan: (x − 3)(x + 3) = x² − 9.']],
        ],
        watchOut: [
          'Two top SAT traps: distributing −1 to only the first term ((5x + 4) − (2x + 1) is 3x + 3, not 3x + 5), and squaring a binomial term-by-term ((x + 3)² = x² + 6x + 9, NEVER x² + 9 — testing x = 1 gives 16 ≠ 10).',
          'Dos trampas clásicas del SAT: distribuir −1 solo al primer término ((5x + 4) − (2x + 1) es 3x + 3, no 3x + 5) y elevar un binomio término a término ((x + 3)² = x² + 6x + 9, NUNCA x² + 9: al probar x = 1 da 16 ≠ 10).',
        ],
        exTitle: ['Multiply (x + 2)(x + 3)', 'Multiplica (x + 2)(x + 3)'],
        exSteps: [
          ['Distribute every term of (x + 2) across (x + 3): x·x + x·3 + 2·x + 2·3', 'Distribuye cada término de (x + 2) en (x + 3): x·x + x·3 + 2·x + 2·3'],
          ['Simplify each product: x² + 3x + 2x + 6', 'Simplifica cada producto: x² + 3x + 2x + 6'],
          ['Combine the middle like terms: x² + 5x + 6', 'Combina los términos semejantes del centro: x² + 5x + 6'],
        ],
        exAnswer: 'x² + 5x + 6',
        callout: ['Order by descending degree, distribute −1 to every subtracted term, and expand (a + b)² as (a + b)(a + b).', 'Ordena por grado descendente, distribuye −1 a cada término restado y expande (a + b)² como (a + b)(a + b).'],
        kind: 'tiles', goal: ['Build the rectangle (x + 2)(x + 3) with tiles and count each region.', 'Construye el rectángulo (x + 2)(x + 3) con fichas y cuenta cada región.'], hint: ['One x² tile, five x tiles, six units.', 'Una ficha x², cinco x, seis unidades.'], params: { mode: 'area', a: 2, b: 3 },
        quiz: eq('polynomials', [
          ['(3x + 2) + (x + 5) = ?', '(3x + 2) + (x + 5) = ?', ['4x + 7', '3x + 7', '4x + 5', '7x + 4'], 0, 'Combine like terms: (3x + x) + (2 + 5) = 4x + 7.', 'Combina términos semejantes: (3x + x) + (2 + 5) = 4x + 7.'],
          ['(5x + 4) − (2x + 1) = ?', '(5x + 4) − (2x + 1) = ?', ['3x + 5', '3x + 3', '7x + 3', '3x − 3'], 1, 'Distribute the minus sign to both terms: 5x + 4 − 2x − 1 = 3x + 3.', 'Distribuye el signo menos a ambos términos: 5x + 4 − 2x − 1 = 3x + 3.'],
          ['x(x + 4) = ?', 'x(x + 4) = ?', ['x² + 4', 'x² + 4x', '2x + 4', '4x²'], 1, 'Distribute x to both terms: x · x + x · 4 = x² + 4x.', 'Distribuye x a ambos términos: x · x + x · 4 = x² + 4x.'],
          ['(x + 1)(x + 2) = ?', '(x + 1)(x + 2) = ?', ['x² + 3x + 2', 'x² + 2', 'x² + x + 2', '2x + 3'], 0, 'Distribute every term: x² + 2x + x + 2 = x² + 3x + 2.', 'Distribuye cada término: x² + 2x + x + 2 = x² + 3x + 2.'],
          ['(x − 3)(x + 3) = ?', '(x − 3)(x + 3) = ?', ['x² − 9', 'x² + 9', 'x² − 6x − 9', 'x²'], 0, 'Distributing gives x² + 3x − 3x − 9; +3x and −3x add to 0, leaving x² − 9.', 'Al distribuir queda x² + 3x − 3x − 9; +3x y −3x suman 0, dejando x² − 9.'],
        ]),
      }),
      mk({
        id: '6.3', unitId: 'u6', skill: 'factor-gcf',
        title: ['Factoring Out the GCF', 'Factorizar el MCD'],
        objective: ['Extract the numeric and variable GCF across all terms, preserve + 1 placeholders, and factor out negative leading terms cleanly.', 'Extraer el MCD numérico y de variables en todos los términos, conservar el + 1 y factorizar términos iniciales negativos con precisión.'],
        teach: [
          [
            'Factoring reverses the distributive property: you rewrite a sum or difference as a product of factors. Pulling out the greatest common factor (GCF) is ALWAYS step 1 of any factoring problem, shrinking coefficients and exponents at once. In 6x + 9, both terms divide by 3, giving 3(2x + 3) — verify instantly by distributing 3 back through.',
            'Factorizar invierte la propiedad distributiva: reescribes una suma o resta como producto de factores. Extraer el máximo común divisor (MCD) es SIEMPRE el paso 1 al factorizar, pues reduce coeficientes y exponentes de inmediato. En 6x + 9, ambos dividen entre 3, dando 3(2x + 3); comprueba al instante distribuyendo 3 de vuelta.',
          ],
          [
            'Build the GCF in two parts: take the largest integer dividing EVERY coefficient (GCF of 12 and 18 is 6), then include a variable ONLY if EVERY term shares it, using its lowest exponent. In 6x³ − 9x² + 3x, 3 divides every coefficient and x¹ is the lowest power, so GCF = 3x, giving 3x(2x² − 3x + 1).',
            'Construye el MCD en dos partes: toma el mayor entero que divida a TODOS los coeficientes (MCD de 12 y 18 es 6) e incluye una variable SOLO si TODOS los términos la comparten, con su menor exponente. En 6x³ − 9x² + 3x, 3 divide cada coeficiente y x¹ es la menor potencia, así MCD = 3x y queda 3x(2x² − 3x + 1).',
          ],
          [
            'Watch two key SAT details. First, when the GCF matches an entire term, dividing that term by itself leaves + 1 — NEVER 0! Thus 3x ÷ 3x leaves + 1 above and 4x² + 2x becomes 2x(2x + 1). Second, when the leading term is negative — like −2x² + 6x − 4 — factor out −2 and flip EVERY inside sign to get −2(x² − 3x + 2).',
            'Cuida dos detalles clave en el SAT. Primero, cuando el MCD iguala un término completo, dividirlo entre sí mismo deja + 1, ¡NUNCA 0! Así 3x ÷ 3x deja + 1 arriba y 4x² + 2x queda 2x(2x + 1). Segundo, si el primer término es negativo —como −2x² + 6x − 4—, extrae −2 y cambia TODOS los signos interiores: −2(x² − 3x + 2).',
          ],
        ],
        visuals: [
          {
            after: 0,
            graphic: {
              kind: 'ladder',
              title: L('Factor numeric & variable GCF: 5x² + 10x', 'Factoriza el MCD numérico y variable: 5x² + 10x'),
              steps: [
                { parts: ['5x² + 10x'], op: '÷ 5x', note: L('5 divides 5 & 10; lowest power is x¹', '5 divide a 5 y 10; menor potencia x¹') },
                { parts: ['5x(x + 2)'], badge: { tone: 'good', text: L('5x · x + 5x · 2 = 5x² + 10x', '5x · x + 5x · 2 = 5x² + 10x') } },
              ],
            },
          },
          {
            after: 1,
            graphic: {
              kind: 'arcs',
              reverse: true,
              title: L('Keep the + 1 placeholder: factor 4x² + 2x', 'Conserva el + 1: factoriza 4x² + 2x'),
              factor: '2x',
              terms: ['4x²', '2x'],
              products: ['2x', '1'],
              result: '2x(2x + 1)',
              caption: L('Because 2x ÷ 2x = 1, the "+ 1" must stay inside so redistributing rebuilds 4x² + 2x.', 'Como 2x ÷ 2x = 1, el «+ 1» debe quedar dentro para que al distribuir recuperes 4x² + 2x.'),
            },
          },
          {
            after: 2,
            graphic: {
              kind: 'compare',
              title: L('3-term GCF & factoring out a negative leading term', 'MCD de 3 términos y factorizar un término inicial negativo'),
              cols: [
                {
                  heading: L('3 terms: 6x³ − 9x² + 3x', '3 términos: 6x³ − 9x² + 3x'),
                  tone: 'accent',
                  steps: [
                    { parts: ['6x³ − 9x² + 3x'], op: '÷ 3x' },
                    { parts: ['3x(2x² − 3x + 1)'], badge: { tone: 'good', text: L('Keep + 1', 'Conserva + 1') } },
                  ],
                },
                {
                  heading: L('Negative lead: −2x² + 6x − 4', 'Inicial negativo: −2x² + 6x − 4'),
                  tone: 'accent2',
                  steps: [
                    { parts: ['−2x² + 6x − 4'], op: '÷ (−2)' },
                    { parts: ['−2(x² − 3x + 2)'], badge: { tone: 'good', text: L('Every sign flips', 'Cada signo cambia') } },
                  ],
                },
              ],
            },
          },
        ],
        keyPoints: [
          [['Numeric + variable GCF', 'MCD numérico y variable'], ['Take the greatest integer dividing every coefficient times the lowest variable exponent present in EVERY term.', 'Toma el mayor entero que divida a todos los coeficientes por el menor exponente de variable presente en CADA término.']],
          [['Keep the + 1 placeholder', 'Conserva el + 1'], ['When an entire term factors out, dividing it by itself leaves 1, never 0: 6x³ − 9x² + 3x = 3x(2x² − 3x + 1).', 'Cuando un término completo sale en el MCD, dividirlo entre sí mismo deja 1, nunca 0: 6x³ − 9x² + 3x = 3x(2x² − 3x + 1).']],
          [['Factor out a negative lead', 'Factoriza un inicial negativo'], ['When the first term is negative, pull out the negative GCF and flip EVERY sign inside: −2x² + 6x − 4 = −2(x² − 3x + 2).', 'Si el primer término es negativo, extrae el MCD negativo y cambia TODOS los signos dentro: −2x² + 6x − 4 = −2(x² − 3x + 2).']],
          [['Verify by distributing', 'Comprueba distribuyendo'], ['Multiply the GCF back through every inside term — you must recover the exact original polynomial.', 'Multiplica el MCD de vuelta por cada término interior: debes recuperar exactamente el polinomio original.']],
        ],
        watchOut: [
          'Do not drop the + 1 when factoring out an entire term (4x² + 2x is 2x(2x + 1), never 2x(2x)), never forget to divide EVERY term (6x + 9 is 3(2x + 3), not 3(2x + 9)), and flip EVERY inside sign after factoring out a negative (−2x² + 6x − 4 is −2(x² − 3x + 2), not −2(x² + 3x − 4)).',
          'No borres el + 1 al extraer un término completo (4x² + 2x es 2x(2x + 1), nunca 2x(2x)), no olvides dividir CADA término (6x + 9 es 3(2x + 3), no 3(2x + 9)) y cambia TODOS los signos interiores al extraer un negativo (−2x² + 6x − 4 es −2(x² − 3x + 2), no −2(x² + 3x − 4)).',
        ],
        exTitle: ['Factor 4x² + 2x', 'Factoriza 4x² + 2x'],
        exSteps: [
          ['Find the GCF of 4x² and 2x: GCF = 2x', 'Halla el MCD de 4x² y 2x: MCD = 2x'],
          ['Divide each term by 2x: 2x(2x + 1)', 'Divide cada término entre 2x: 2x(2x + 1)'],
          ['Check by distributing back: 2x·2x + 2x·1 = 4x² + 2x ✓', 'Comprueba distribuyendo: 2x·2x + 2x·1 = 4x² + 2x ✓'],
        ],
        exAnswer: '2x(2x + 1)',
        callout: ['Always pull out the numeric and lowest-power variable GCF first — keeping + 1 placeholders and flipping signs after a negative GCF.', 'Extrae siempre primero el MCD numérico y de menor exponente, conservando los + 1 y cambiando signos tras un MCD negativo.'],
        kind: 'tiles', goal: ['Group the tiles of 6x + 9 into 3 equal groups to reveal the GCF.', 'Agrupa las fichas de 6x + 9 en 3 grupos iguales para revelar el MCD.'], hint: ['What divides both 6x and 9?', '¿Qué divide tanto a 6x como a 9?'], params: { mode: 'gcf', a: 6, b: 9 },
        quiz: eq('factor-gcf', [
          ['Factor: 6x + 9', 'Factoriza: 6x + 9', ['3(2x + 3)', '6(x + 9)', '3(2x + 9)', '9(6x + 1)'], 0, 'The GCF of 6x and 9 is 3. Dividing each term by 3 leaves 3(2x + 3).', 'El MCD de 6x y 9 es 3. Dividir cada término entre 3 deja 3(2x + 3).'],
          ['Factor out the GCF: 5x² + 10x', 'Saca el MCD: 5x² + 10x', ['5(x² + 2)', '5x(x + 2)', 'x(5x + 10)', '5x(x + 10)'], 1, 'Both terms share 5 and x (lowest power x¹), so GCF = 5x, giving 5x(x + 2).', 'Ambos términos comparten 5 y x (menor potencia x¹), así que MCD = 5x, dando 5x(x + 2).'],
          ['GCF of 12 and 18?', '¿MCD de 12 y 18?', ['3', '6', '9', '36'], 1, 'Common divisors of 12 and 18 are 1, 2, 3, and 6; the greatest is 6.', 'Los divisores comunes de 12 y 18 son 1, 2, 3 y 6; el mayor es 6.'],
          ['Factor: 7y − 14', 'Factoriza: 7y − 14', ['7(y − 2)', '7(y + 2)', '14(y − 1)', 'y(7 − 14)'], 0, 'GCF is 7; divide each term by 7 while keeping the minus sign: 7(y − 2).', 'El MCD es 7; divide cada término entre 7 conservando el signo menos: 7(y − 2).'],
          ['Check 3(2x + 3) by expanding:', 'Comprueba 3(2x + 3) expandiendo:', ['6x + 3', '6x + 9', '5x + 6', '2x + 9'], 1, 'Distribute 3 to both terms: 3 · 2x + 3 · 3 = 6x + 9 ✓.', 'Distribuye el 3 a ambos términos: 3 · 2x + 3 · 3 = 6x + 9 ✓.'],
        ]),
      }),
      mk({
        id: '6.4', unitId: 'u6', skill: 'factor-trinomials',
        title: ['Factoring Simple Trinomials', 'Factorizar trinomios simples'],
        objective: ['Factor simple trinomials x² + bx + c across all four sign patterns after checking for any GCF, and verify by expanding.', 'Factorizar trinomios simples x² + bx + c en los cuatro patrones de signos tras revisar cualquier MCD, y comprobar expandiendo.'],
        teach: [
          [
            'Expanding (x + p)(x + q) gives x² + (p + q)x + pq: c is the PRODUCT p · q and b is the SUM p + q. Factoring x² + bx + c runs the area box backwards to find integers p and q. Always check for a GCF first: 2x² + 10x + 12 = 2(x² + 5x + 6) = 2(x + 2)(x + 3).',
            'Expandir (x + p)(x + q) da x² + (p + q)x + pq: c es el PRODUCTO p · q y b es la SUMA p + q. Factorizar x² + bx + c recorre el área al revés para hallar enteros p y q. Revisa siempre el MCD primero: 2x² + 10x + 12 = 2(x² + 5x + 6) = 2(x + 2)(x + 3).',
          ],
          [
            'Read the signs of c and b first — they lock in all four sign patterns. When c > 0, both factors share b\'s sign: b > 0 gives (+, +) as in x² + 7x + 10 = (x + 2)(x + 5), and b < 0 gives (−, −) as in x² − 5x + 6 = (x − 2)(x − 3). When c < 0, signs are opposite and the larger magnitude matches b: x² + x − 6 = (x + 3)(x − 2), while x² − x − 6 = (x − 3)(x + 2).',
            'Lee primero los signos de c y b: fijan los cuatro patrones. Si c > 0, ambos factores llevan el signo de b: b > 0 da (+, +) en x² + 7x + 10 = (x + 2)(x + 5), y b < 0 da (−, −) en x² − 5x + 6 = (x − 2)(x − 3). Si c < 0, tienen signos opuestos y el mayor toma el signo de b: x² + x − 6 = (x + 3)(x − 2), mientras x² − x − 6 = (x − 3)(x + 2).',
          ],
          [
            'List factor pairs of |c| starting from 1: for x² + 8x + 12, check 1 × 12 (sum 13), 2 × 6 (sum 8), and 3 × 4 (sum 7) to get (x + 2)(x + 6). Always multiply back with FOIL to verify every sign.',
            'Enumera pares de factores de |c| desde 1: en x² + 8x + 12, revisa 1 × 12 (suma 13), 2 × 6 (suma 8) y 3 × 4 (suma 7) para llegar a (x + 2)(x + 6). Vuelve siempre a multiplicar con FOIL para comprobar los signos.',
          ],
        ],
        visuals: [
          { after: 0, graphic: { kind: 'diagram', title: L('Read the area box in reverse: x² + 5x + 6 = (x + 2)(x + 3)', 'Lee el área al revés: x² + 5x + 6 = (x + 2)(x + 3)'), variant: 'area' } },
          {
            after: 1,
            graphic: {
              kind: 'scene',
              title: L('All 4 sign patterns for x² + bx + c', 'Los 4 patrones de signos para x² + bx + c'),
              frames: [
                {
                  scene: {
                    kind: 'table',
                    head: [L('Signs of c, b', 'Signos de c, b'), L('Factor signs', 'Signos'), L('Example', 'Ejemplo')],
                    rows: [
                      ['c > 0,  b > 0', '(+, +)', 'x² + 7x + 10 = (x + 2)(x + 5)'],
                      ['c > 0,  b < 0', '(−, −)', 'x² − 5x + 6 = (x − 2)(x − 3)'],
                      ['c < 0,  b > 0', L('Opposite, larger +', 'Opuestos, mayor +'), 'x² + x − 6 = (x + 3)(x − 2)'],
                      ['c < 0,  b < 0', L('Opposite, larger −', 'Opuestos, mayor −'), 'x² − x − 6 = (x − 3)(x + 2)'],
                    ],
                    focus: { row: 0 },
                  },
                  caption: L('c > 0, b > 0: both factors positive (2 × 5 = 10, 2 + 5 = 7).', 'c > 0, b > 0: ambos factores positivos (2 × 5 = 10, 2 + 5 = 7).'),
                },
                {
                  scene: {
                    kind: 'table',
                    head: [L('Signs of c, b', 'Signos de c, b'), L('Factor signs', 'Signos'), L('Example', 'Ejemplo')],
                    rows: [
                      ['c > 0,  b > 0', '(+, +)', 'x² + 7x + 10 = (x + 2)(x + 5)'],
                      ['c > 0,  b < 0', '(−, −)', 'x² − 5x + 6 = (x − 2)(x − 3)'],
                      ['c < 0,  b > 0', L('Opposite, larger +', 'Opuestos, mayor +'), 'x² + x − 6 = (x + 3)(x − 2)'],
                      ['c < 0,  b < 0', L('Opposite, larger −', 'Opuestos, mayor −'), 'x² − x − 6 = (x − 3)(x + 2)'],
                    ],
                    focus: { row: 1 },
                  },
                  caption: L('c > 0, b < 0: both factors negative, since −2 × (−3) = 6 and −2 − 3 = −5.', 'c > 0, b < 0: ambos factores negativos, pues −2 × (−3) = 6 y −2 − 3 = −5.'),
                },
                {
                  scene: {
                    kind: 'table',
                    head: [L('Signs of c, b', 'Signos de c, b'), L('Factor signs', 'Signos'), L('Example', 'Ejemplo')],
                    rows: [
                      ['c > 0,  b > 0', '(+, +)', 'x² + 7x + 10 = (x + 2)(x + 5)'],
                      ['c > 0,  b < 0', '(−, −)', 'x² − 5x + 6 = (x − 2)(x − 3)'],
                      ['c < 0,  b > 0', L('Opposite, larger +', 'Opuestos, mayor +'), 'x² + x − 6 = (x + 3)(x − 2)'],
                      ['c < 0,  b < 0', L('Opposite, larger −', 'Opuestos, mayor −'), 'x² − x − 6 = (x − 3)(x + 2)'],
                    ],
                    focus: { row: 2 },
                  },
                  caption: L('c < 0, b > 0: opposite signs, larger magnitude positive (3 − 2 = +1).', 'c < 0, b > 0: signos opuestos, mayor magnitud positiva (3 − 2 = +1).'),
                },
                {
                  scene: {
                    kind: 'table',
                    head: [L('Signs of c, b', 'Signos de c, b'), L('Factor signs', 'Signos'), L('Example', 'Ejemplo')],
                    rows: [
                      ['c > 0,  b > 0', '(+, +)', 'x² + 7x + 10 = (x + 2)(x + 5)'],
                      ['c > 0,  b < 0', '(−, −)', 'x² − 5x + 6 = (x − 2)(x − 3)'],
                      ['c < 0,  b > 0', L('Opposite, larger +', 'Opuestos, mayor +'), 'x² + x − 6 = (x + 3)(x − 2)'],
                      ['c < 0,  b < 0', L('Opposite, larger −', 'Opuestos, mayor −'), 'x² − x − 6 = (x − 3)(x + 2)'],
                    ],
                    focus: { row: 3 },
                  },
                  caption: L('c < 0, b < 0: opposite signs, larger magnitude negative (−3 + 2 = −1).', 'c < 0, b < 0: signos opuestos, mayor magnitud negativa (−3 + 2 = −1).'),
                },
              ],
            },
          },
          {
            after: 2,
            graphic: {
              kind: 'ladder',
              title: L('Always check for a GCF first: 2x² + 10x + 12', 'Revisa siempre el MCD primero: 2x² + 10x + 12'),
              steps: [
                { parts: ['2x² + 10x + 12'], op: '÷ 2', note: L('Step 1: factor out GCF = 2', 'Paso 1: extrae el MCD = 2') },
                { parts: ['2(x² + 5x + 6)'], op: '2 × 3 = 6,  2 + 3 = 5', note: L('Step 2: factor x² + 5x + 6', 'Paso 2: factoriza x² + 5x + 6') },
                { parts: ['2(x + 2)(x + 3)'], badge: { tone: 'good', text: L('Completely factored', 'Factorizado por completo') } },
              ],
              check: L('Expand back to verify: 2(x² + 3x + 2x + 6) = 2x² + 10x + 12', 'Expande para comprobar: 2(x² + 3x + 2x + 6) = 2x² + 10x + 12'),
            },
          },
        ],
        keyPoints: [
          [['Check GCF first', 'Revisa el MCD primero'], ['Always factor out any shared constant or variable first (2x² + 10x + 12 = 2(x² + 5x + 6) = 2(x + 2)(x + 3)).', 'Extrae siempre primero cualquier constante o variable común (2x² + 10x + 12 = 2(x² + 5x + 6) = 2(x + 2)(x + 3)).']],
          [['Product c, sum b', 'Producto c, suma b'], ['In x² + bx + c = (x + p)(x + q), find integers p and q whose product is c and whose sum is b.', 'En x² + bx + c = (x + p)(x + q), busca enteros p y q cuyo producto sea c y cuya suma sea b.']],
          [['Same signs when c > 0', 'Signos iguales si c > 0'], ['b > 0 gives (+, +) and b < 0 gives (−, −), since negative times negative is positive.', 'b > 0 da (+, +) y b < 0 da (−, −), porque negativo por negativo da positivo.']],
          [['Opposite signs when c < 0', 'Signos opuestos si c < 0'], ['One + and one − with the larger magnitude taking b\'s sign; always multiply back out to verify.', 'Uno + y otro − con el de mayor magnitud tomando el signo de b; expande siempre de vuelta para comprobar.']],
        ],
        watchOut: [
          'Do not put two plus signs when c > 0 and b < 0 (x² − 5x + 6 is (x − 2)(x − 3), not (x + 2)(x + 3)), check the larger factor\'s sign when c < 0 ((x − 3)(x + 2) gives −x, whereas (x + 3)(x − 2) gives +x), and never skip checking for a GCF like 2 first.',
          'No pongas dos signos más cuando c > 0 y b < 0 (x² − 5x + 6 es (x − 2)(x − 3), no (x + 2)(x + 3)), revisa el signo del factor mayor cuando c < 0 ((x − 3)(x + 2) da −x, mientras (x + 3)(x − 2) da +x) y nunca omitas revisar un MCD como 2 primero.',
        ],
        exTitle: ['Factor x² + 5x + 6', 'Factoriza x² + 5x + 6'],
        exSteps: [
          ['Find two numbers with product 6 and sum 5: 2 and 3 (2 × 3 = 6, 2 + 3 = 5)', 'Halla dos números con producto 6 y suma 5: 2 y 3 (2 × 3 = 6, 2 + 3 = 5)'],
          ['Write the binomial factors: (x + 2)(x + 3)', 'Escribe los factores binómicos: (x + 2)(x + 3)'],
          ['Check by distributing: x² + 3x + 2x + 6 = x² + 5x + 6 ✓', 'Comprueba distribuyendo: x² + 3x + 2x + 6 = x² + 5x + 6 ✓'],
        ],
        exAnswer: '(x + 2)(x + 3)',
        callout: ['Pull out any GCF first, let the signs of c and b choose the factor signs, and expand back to verify.', 'Extrae primero cualquier MCD, deja que los signos de c y b elijan los signos de los factores y expande para comprobar.'],
        kind: 'tiles', goal: ['Arrange tiles into a rectangle for x² + 5x + 6 and read its side lengths.', 'Ordena las fichas en un rectángulo para x² + 5x + 6 y lee sus lados.'], hint: ['Sides are (x + 2) and (x + 3).', 'Los lados son (x + 2) y (x + 3).'], params: { mode: 'area', a: 2, b: 3, ask: 'factors' },
        quiz: eq('factor-trinomials', [
          ['Factor: x² + 7x + 10', 'Factoriza: x² + 7x + 10', ['(x+2)(x+5)', '(x+1)(x+10)', '(x+7)(x+10)', '(x−2)(x−5)'], 0, 'Both signs are positive: 2 × 5 = 10 and 2 + 5 = 7, giving (x + 2)(x + 5).', 'Ambos signos son positivos: 2 × 5 = 10 y 2 + 5 = 7, dando (x + 2)(x + 5).'],
          ['Factor: x² − 5x + 6', 'Factoriza: x² − 5x + 6', ['(x−2)(x−3)', '(x+2)(x+3)', '(x−1)(x−6)', '(x−5)(x+6)'], 0, 'Positive c and negative b mean both factors are negative: (−2)(−3) = 6 and −2 + (−3) = −5.', 'c positivo y b negativo indican ambos factores negativos: (−2)(−3) = 6 y −2 + (−3) = −5.'],
          ['Factor: x² + x − 6', 'Factoriza: x² + x − 6', ['(x+3)(x−2)', '(x−3)(x+2)', '(x+6)(x−1)', '(x+3)(x+2)'], 0, 'Opposite signs with larger positive: 3 × (−2) = −6 and 3 + (−2) = +1, giving (x + 3)(x − 2).', 'Signos opuestos con el mayor positivo: 3 × (−2) = −6 y 3 + (−2) = +1, dando (x + 3)(x − 2).'],
          ['For x² + 8x + 12, the pair is:', 'Para x² + 8x + 12, el par es:', ['3 and 4 / 3 y 4', '2 and 6 / 2 y 6', '1 and 12 / 1 y 12', '−2 and −6 / −2 y −6'], 1, '2 × 6 = 12 and 2 + 6 = 8.', '2 × 6 = 12 y 2 + 6 = 8.'],
          ['Expand (x+4)(x−1) to check:', 'Expande (x+4)(x−1) para comprobar:', ['x² + 3x − 4', 'x² − 4', 'x² + 5x − 4', 'x² + 3x + 4'], 0, 'Distribute every term: x² − x + 4x − 4 = x² + 3x − 4.', 'Distribuye cada término: x² − x + 4x − 4 = x² + 3x − 4.'],
        ]),
      }),
    ],
  },
]
