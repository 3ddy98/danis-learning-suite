import { L, type KeyPoint, type LearnVisualItem, type Lesson, type Question, type Unit } from '../types'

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

/* ---------- 4.3 in the new format: every move drawn on the plane ---------- */
const SLOPE_INTERCEPT: Lesson['examples'] = [
  {
    title: L('Graph y = 2x + 1', 'Grafica y = 2x + 1'),
    start: 'y = 2x + 1',
    scene: { kind: 'plane', x: [-3, 5], y: [-2, 6] },
    steps: [
      {
        op: 'rewrite', do: L('Read the slope m and the intercept b', 'Lee la pendiente m y el intercepto b'), focus: '2x + 1', math: 'm = 2, b = 1',
        why: L('In y = mx + b, the number times x is the slope and the number added on is where the line crosses the y-axis.', 'En y = mx + b, el número que multiplica a x es la pendiente y el número que se suma es donde la recta cruza el eje y.'),
        alts: [{ do: L('Read m = 1, b = 2', 'Lee m = 1, b = 2'), why: L('Swapped: the slope is the number multiplying x (2), and b is the number on its own (1).', 'Al revés: la pendiente es el número que multiplica a x (2), y b es el número solo (1).') }],
      },
      {
        op: 'graph', do: L('Plot b on the y-axis', 'Ubica b en el eje y'), focus: 'b = 1', math: '(0, 1)',
        why: L('At x = 0 the line is at y = b, so it crosses the y-axis at (0, 1).', 'En x = 0 la recta está en y = b, así que cruza el eje y en (0, 1).'),
        scene: { kind: 'plane', x: [-3, 5], y: [-2, 6], points: [{ x: 0, y: 1, label: '(0, 1)', tone: 'accent2' }] },
        alts: [{ do: L('Plot (1, 0)', 'Ubica (1, 0)'), why: L('b is a y-value: the point is 0 across and 1 up, on the y-axis.', 'b es un valor de y: el punto está 0 a la derecha y 1 arriba, sobre el eje y.') }],
      },
      {
        op: 'graph', do: L('From b, go right 1 and up 2, twice', 'Desde b, avanza 1 a la derecha y sube 2, dos veces'), focus: '(0, 1)', math: '(0, 1) → (1, 3) → (2, 5)',
        why: L('A slope of 2 means a rise of 2 for every run of 1.', 'Una pendiente de 2 significa subir 2 por cada avance de 1.'),
        scene: { kind: 'plane', x: [-3, 5], y: [-2, 6], stairs: { x: 0, y: 1, run: 1, rise: 2, count: 2 },
          points: [{ x: 0, y: 1, tone: 'accent2' }, { x: 1, y: 3, tone: 'accent2' }, { x: 2, y: 5, label: '(2, 5)', tone: 'accent2' }] },
        alts: [{ do: L('Go right 2 and up 1', 'Avanza 2 a la derecha y sube 1'), why: L('That is a slope of 1/2. Slope is rise over run: up 2 for each 1 across.', 'Esa es una pendiente de 1/2. La pendiente es subida entre avance: sube 2 por cada 1 a la derecha.') }],
      },
      {
        op: 'graph', do: L('Draw the line through the points', 'Traza la recta por los puntos'), math: 'y = 2x + 1',
        why: L('Two points fix a line and the third confirms it. Extend it in both directions.', 'Dos puntos fijan una recta y el tercero lo confirma. Extiéndela en ambos sentidos.'),
        scene: { kind: 'plane', x: [-3, 5], y: [-2, 6], fns: [{ f: { type: 'line', m: 2, b: 1 }, label: 'y = 2x + 1' }], stairs: { x: 0, y: 1, run: 1, rise: 2, count: 2 },
          points: [{ x: 0, y: 1, tone: 'accent2' }, { x: 1, y: 3, tone: 'accent2' }, { x: 2, y: 5, tone: 'accent2' }] },
      },
    ],
    check: { math: '5 = 2(2) + 1', why: L('The point (2, 5) is on the line: put x = 2 into the equation and you get y = 5.', 'El punto (2, 5) está en la recta: pon x = 2 en la ecuación y obtienes y = 5.') },
    answer: L('y = 2x + 1 crosses the y-axis at (0, 1) and rises 2 for every 1 across.', 'y = 2x + 1 cruza el eje y en (0, 1) y sube 2 por cada 1 de avance.'),
  },
  {
    title: L('Graph y = −x + 4', 'Grafica y = −x + 4'),
    start: 'y = −x + 4',
    scene: { kind: 'plane', x: [-2, 6], y: [-2, 6] },
    steps: [
      {
        op: 'rewrite', do: L('Read the slope m and the intercept b', 'Lee la pendiente m y el intercepto b'), focus: '−x + 4', math: 'm = −1, b = 4',
        why: L('−x is −1 times x, so the slope is −1. The 4 is where the line crosses the y-axis.', '−x es −1 por x, así que la pendiente es −1. El 4 es donde la recta cruza el eje y.'),
        alts: [{ do: L('Read m = 1, b = 4', 'Lee m = 1, b = 4'), why: L('The minus sign belongs to the slope: −x is −1 times x, so m = −1.', 'El signo menos pertenece a la pendiente: −x es −1 por x, así que m = −1.') }],
      },
      {
        op: 'graph', do: L('Plot b on the y-axis', 'Ubica b en el eje y'), focus: 'b = 4', math: '(0, 4)',
        why: L('The line crosses the y-axis at y = b, which is (0, 4).', 'La recta cruza el eje y en y = b, que es (0, 4).'),
        scene: { kind: 'plane', x: [-2, 6], y: [-2, 6], points: [{ x: 0, y: 4, label: '(0, 4)', tone: 'accent2' }] },
      },
      {
        op: 'graph', do: L('From b, go right 1 and down 1, twice', 'Desde b, avanza 1 a la derecha y baja 1, dos veces'), focus: '(0, 4)', math: '(0, 4) → (1, 3) → (2, 2)',
        why: L('A negative slope falls: each step to the right goes down 1.', 'Una pendiente negativa baja: cada paso a la derecha desciende 1.'),
        scene: { kind: 'plane', x: [-2, 6], y: [-2, 6], stairs: { x: 0, y: 4, run: 1, rise: -1, count: 2 },
          points: [{ x: 0, y: 4, tone: 'accent2' }, { x: 1, y: 3, tone: 'accent2' }, { x: 2, y: 2, label: '(2, 2)', tone: 'accent2' }] },
        alts: [{ do: L('Go right 1 and up 1', 'Avanza 1 a la derecha y sube 1'), why: L('That would be a slope of +1. With m = −1 the line falls as you move right.', 'Esa sería una pendiente de +1. Con m = −1 la recta baja al avanzar a la derecha.') }],
      },
      {
        op: 'graph', do: L('Draw the line through the points', 'Traza la recta por los puntos'), math: 'y = −x + 4',
        why: L('The points line up; the line through them is the graph.', 'Los puntos quedan alineados; la recta que pasa por ellos es la gráfica.'),
        scene: { kind: 'plane', x: [-2, 6], y: [-2, 6], fns: [{ f: { type: 'line', m: -1, b: 4 }, label: 'y = −x + 4' }], stairs: { x: 0, y: 4, run: 1, rise: -1, count: 2 },
          points: [{ x: 0, y: 4, tone: 'accent2' }, { x: 1, y: 3, tone: 'accent2' }, { x: 2, y: 2, tone: 'accent2' }] },
      },
    ],
    check: { math: '2 = −2 + 4', why: L('Put x = 2 into the equation: −2 + 4 = 2, so (2, 2) is on the line.', 'Pon x = 2 en la ecuación: −2 + 4 = 2, así que (2, 2) está en la recta.') },
    answer: L('y = −x + 4 crosses the y-axis at (0, 4) and falls 1 for every 1 across.', 'y = −x + 4 cruza el eje y en (0, 4) y baja 1 por cada 1 de avance.'),
  },
  {
    title: L('Read the equation of a line', 'Lee la ecuación de una recta'),
    start: 'y = mx + b',
    scene: { kind: 'plane', x: [-2, 6], y: [-4, 4], fns: [{ f: { type: 'line', m: 0.5, b: -2 } }] },
    steps: [
      {
        op: 'graph', do: L('Find where the line crosses the y-axis', 'Halla dónde cruza la recta el eje y'), focus: 'b', math: 'b = −2',
        why: L('The line meets the y-axis at (0, −2), and that y-value is b.', 'La recta corta el eje y en (0, −2), y ese valor de y es b.'),
        scene: { kind: 'plane', x: [-2, 6], y: [-4, 4], fns: [{ f: { type: 'line', m: 0.5, b: -2 } }], points: [{ x: 0, y: -2, label: '(0, −2)', tone: 'accent2' }] },
        alts: [{ do: L('Read where it crosses the x-axis', 'Lee dónde cruza el eje x'), why: L('That point, (4, 0), is where y = 0. b is where the line meets the y-axis.', 'Ese punto, (4, 0), es donde y = 0. b es donde la recta corta el eje y.') }],
      },
      {
        op: 'graph', do: L('From (0, −2), count rise over run', 'Desde (0, −2), cuenta subida entre avance'), focus: 'b = −2', math: 'm = 1/2, b = −2',
        why: L('From (0, −2), go right 2 and up 1 to land on the line again: a rise of 1 over a run of 2.', 'Desde (0, −2), avanza 2 a la derecha y sube 1 para volver a la recta: subida 1 entre avance 2.'),
        scene: { kind: 'plane', x: [-2, 6], y: [-4, 4], fns: [{ f: { type: 'line', m: 0.5, b: -2 } }], stairs: { x: 0, y: -2, run: 2, rise: 1, count: 2 },
          points: [{ x: 0, y: -2, tone: 'accent2' }, { x: 2, y: -1, tone: 'accent2' }, { x: 4, y: 0, tone: 'accent2' }] },
        alts: [{ do: L('Count run over rise: m = 2', 'Cuenta avance entre subida: m = 2'), why: L('Slope is rise over run, up over across: 1/2, not 2.', 'La pendiente es subida entre avance: 1/2, no 2.') }],
      },
      {
        op: 'substitute', do: L('Put m and b into y = mx + b', 'Pon m y b en y = mx + b'), focus: 'm = 1/2, b = −2', math: 'y = (1/2)x − 2',
        why: L('The slope multiplies x and b is added at the end; adding −2 is subtracting 2.', 'La pendiente multiplica a x y b se suma al final; sumar −2 es restar 2.'),
        scene: { kind: 'plane', x: [-2, 6], y: [-4, 4], fns: [{ f: { type: 'line', m: 0.5, b: -2 }, label: 'y = (1/2)x − 2' }], stairs: { x: 0, y: -2, run: 2, rise: 1, count: 2 },
          points: [{ x: 0, y: -2, tone: 'accent2' }, { x: 2, y: -1, tone: 'accent2' }, { x: 4, y: 0, tone: 'accent2' }] },
      },
    ],
    check: { math: '0 = (1/2)(4) − 2', why: L('The line passes through (4, 0): half of 4 is 2, and 2 − 2 = 0.', 'La recta pasa por (4, 0): la mitad de 4 es 2, y 2 − 2 = 0.') },
    answer: L('y = (1/2)x − 2', 'y = (1/2)x − 2'),
  },
]
const SLOPE_INTERCEPT_FIGURE: Lesson['figure'] = {
  scene: { kind: 'plane', x: [-3, 5], y: [-2, 6], fns: [{ f: { type: 'line', m: 2, b: 1 }, label: 'y = 2x + 1' }], stairs: { x: 0, y: 1, run: 1, rise: 2, count: 2 },
    points: [{ x: 0, y: 1, label: 'b', tone: 'accent2' }] },
  caption: L('Start at b on the y-axis, then climb by the slope m each step.', 'Empieza en b sobre el eje y, luego sube según la pendiente m en cada paso.'),
}

export const UNITS_4_6: Unit[] = [
  {
    id: 'u4', title: L('Graphing & Linear Functions', 'Graficar y funciones lineales'),
    summary: L('Coordinate plane, slope, slope-intercept form, writing equations.', 'Plano coordenado, pendiente, forma pendiente-intercepto, escribir ecuaciones.'),
    lessons: [
      mk({
        id: '4.1', unitId: 'u4', skill: 'coordinate-plane',
        title: ['The Coordinate Plane & Plotting', 'El plano coordenado y ubicar puntos'],
        objective: ['Plot and read ordered pairs (x, y) across all four quadrants and on both axes.', 'Ubicar y leer pares ordenados (x, y) en los cuatro cuadrantes y sobre ambos ejes.'],
        teach: [
          [
            'The coordinate plane crosses two perpendicular number lines — the horizontal x-axis and vertical y-axis — at the origin (0, 0). Every location has an ordered pair (x, y): starting at (0, 0), move right or left by x first, then up or down by y. Thus (3, −2) sits 3 right and 2 down.',
            'El plano coordenado cruza dos rectas numéricas perpendiculares —el eje horizontal x y el vertical y— en el origen (0, 0). Cada punto tiene un par ordenado (x, y): desde (0, 0), avanza primero en x (derecha o izquierda) y luego en y (arriba o abajo). Así, (3, −2) queda 3 a la derecha y 2 abajo.',
          ],
          [
            'Order matters: (3, −2) and (−2, 3) land in completely different quadrants. The axes split the plane into four quadrants numbered counterclockwise from top-right, and points with a 0 coordinate sit right ON an axis:',
            'El orden importa: (3, −2) y (−2, 3) caen en cuadrantes distintos. Los ejes dividen el plano en cuatro cuadrantes numerados en sentido antihorario desde arriba a la derecha, y los puntos con una coordenada 0 quedan justo SOBRE un eje:',
          ],
          [
            'Remember which coordinate is 0 on each axis: on the horizontal x-axis you never go up or down, so y = 0 (like (4, 0)); on the vertical y-axis you never move left or right, so x = 0 (like (0, 3)).',
            'Recuerda qué coordenada vale 0 en cada eje: en el eje horizontal x no subes ni bajas, así que y = 0 (como (4, 0)); en el eje vertical y no vas a izquierda ni derecha, así que x = 0 (como (0, 3)).',
          ],
        ],
        visuals: [
          { after: 1, graphic: { kind: 'diagram', title: L('Four quadrants & points on the axes', 'Cuatro cuadrantes y puntos sobre los ejes'), variant: 'quadrants' } },
        ],
        keyPoints: [
          [['Origin (0, 0)', 'Origen (0, 0)'], ['The starting point where the x-axis and y-axis intersect.', 'El punto de partida donde se cruzan el eje x y el eje y.']],
          [['Horizontal first, vertical second', 'Horizontal primero, vertical después'], ['In (x, y), positive x goes right, negative x goes left; positive y goes up, negative y goes down.', 'En (x, y), x positiva va a la derecha y negativa a la izquierda; y positiva sube y negativa baja.']],
          [['Four quadrants', 'Cuatro cuadrantes'], ['I (+, +) top-right, II (−, +) top-left, III (−, −) bottom-left, IV (+, −) bottom-right.', 'I (+, +) arriba-derecha, II (−, +) arriba-izquierda, III (−, −) abajo-izquierda, IV (+, −) abajo-derecha.']],
          [['Points on the axes', 'Puntos sobre los ejes'], ['On the x-axis, y = 0 (like (5, 0)); on the y-axis, x = 0 (like (0, −3)).', 'En el eje x, y = 0 (como (5, 0)); en el eje y, x = 0 (como (0, −3)).']],
        ],
        watchOut: [
          'Do not swap x and y, and do not mix up which coordinate is 0 on an axis. (−4, 1) goes left 4 then up 1 (not down 4, right 1); and a point on the x-axis has y = 0, not x = 0.',
          'No intercambies x e y, ni confundas qué coordenada vale 0 en cada eje. (−4, 1) avanza 4 a la izquierda y 1 arriba (no 4 abajo y 1 a la derecha); y un punto en el eje x tiene y = 0, no x = 0.',
        ],
        exTitle: ['Plot (−2, 4)', 'Ubica (−2, 4)'],
        exSteps: [
          ['Move along x from the origin: go left 2 to x = −2', 'Avanza en x desde el origen: ve 2 a la izquierda hasta x = −2'],
          ['Move along y and mark the point: go up 4 to land at (−2, 4)', 'Avanza en y y marca el punto: sube 4 hasta quedar en (−2, 4)'],
        ],
        exAnswer: '(−2, 4)',
        callout: ['x always comes first — "along the corridor, then up or down the stairs."', 'x siempre va primero: «por el pasillo, y luego sube o baja las escaleras».'],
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
        objective: ['Calculate slope from two points, identify the four slope types, and interpret slope as a rate of change.', 'Calcular la pendiente entre dos puntos, distinguir los cuatro tipos de pendiente e interpretarla como tasa de cambio.'],
        teach: [
          [
            'Slope (m) measures steepness and direction: rise divided by run between any two points (x₁, y₁) and (x₂, y₂), written m = (y₂ − y₁)/(x₂ − x₁). A ramp\'s incline, a roof pitch, and a wage of $15/hour are all slopes — each measures how much y changes per 1 step in x.',
            'La pendiente (m) mide inclinación y dirección: subida entre avance entre dos puntos (x₁, y₁) y (x₂, y₂), escrita m = (y₂ − y₁)/(x₂ − x₁). Una rampa, la inclinación de un techo y ganar $15/hora son pendientes: miden cuánto cambia y por cada paso de 1 en x.',
          ],
          [
            'Reading left to right, lines fall into four slope types — notice why horizontal (0/run = 0) and vertical (rise/0 = undefined) differ:',
            'Leyendo de izquierda a derecha, existen cuatro tipos de pendiente —observa por qué horizontal (0/avance = 0) y vertical (subida/0 = indefinida) son distintas:',
          ],
          [
            'It does not matter which point you label Point 1 or Point 2, as long as you subtract in the EXACT SAME order on top and bottom:',
            'No importa a qué punto llames Punto 1 o Punto 2, siempre que restes exactamente en el MISMO orden arriba y abajo:',
          ],
        ],
        visuals: [
          { after: 1, graphic: { kind: 'diagram', title: L('The four types of slope (read left to right)', 'Los cuatro tipos de pendiente (de izquierda a derecha)'), variant: 'slopes' } },
          {
            after: 2,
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
        ],
        keyPoints: [
          [['Formula (rise over run)', 'Fórmula (subida entre avance)'], ['m = (y₂ − y₁)/(x₂ − x₁) — vertical change on top, horizontal change on the bottom.', 'm = (y₂ − y₁)/(x₂ − x₁): cambio vertical arriba y cambio horizontal abajo.']],
          [['Positive vs negative', 'Positiva vs negativa'], ['Positive rises left-to-right; negative falls left-to-right.', 'La positiva sube de izquierda a derecha; la negativa baja.']],
          [['Zero vs undefined', 'Cero vs indefinida'], ['Horizontal lines have slope 0 (0/run = 0); vertical lines have undefined slope (rise/0).', 'Las rectas horizontales tienen pendiente 0 (0/avance = 0); las verticales, indefinida (subida/0).']],
          [['Real-world rate', 'Tasa en la vida real'], ['Earning $15 per hour is a slope of 15 dollars per 1 hour.', 'Ganar $15 por hora es una pendiente de 15 dólares por 1 hora.']],
        ],
        watchOut: [
          'Do not flip the fraction upside down (run/rise) or swap the order of points halfway through: using (6 − 2)/(1 − 3) gives −2 instead of +2. Also keep 0 (flat) and undefined (vertical) distinct.',
          'No pongas la fracción al revés (avance/subida) ni cambies el orden de los puntos a mitad del cálculo: (6 − 2)/(1 − 3) da −2 en vez de +2. Y distingue bien 0 (horizontal) de indefinida (vertical).',
        ],
        exTitle: ['Slope through (1, 2) and (3, 6)', 'Pendiente por (1, 2) y (3, 6)'],
        exSteps: [
          ['Substitute both points into the slope formula: m = (6 − 2)/(3 − 1)', 'Sustituye ambos puntos en la fórmula: m = (6 − 2)/(3 − 1)'],
          ['Subtract top and bottom: m = 4/2', 'Resta numerador y denominador: m = 4/2'],
          ['Simplify the fraction: m = 2', 'Simplifica la fracción: m = 2'],
        ],
        exAnswer: 'm = 2',
        callout: ['A slope of 2 means: for every 1 step to the right, the line rises 2 units (a constant rate of +2 per step).', 'Una pendiente de 2 significa: por cada 1 paso a la derecha, la recta sube 2 unidades (una tasa constante de +2 por paso).'],
        kind: 'graph', goal: ['Set the line slope to 2 using the slider and watch it steepen.', 'Ajusta la pendiente a 2 con el control y observa cómo se inclina.'], hint: ['Slope 2 = rise 2 for run 1.', 'Pendiente 2 = sube 2 por avance 1.'], params: { targetM: 2, targetB: 0, m: 0, b: 0 },
        quiz: eq('slope', [
          ['Slope of (0,0) to (2, 6)?', '¿Pendiente de (0,0) a (2, 6)?', ['3', '1/3', '6', '2'], 0, 'm = (6 − 0)/(2 − 0) = 6/2 = 3.', 'm = (6 − 0)/(2 − 0) = 6/2 = 3.'],
          ['A horizontal line has slope:', 'Una recta horizontal tiene pendiente:', ['Undefined / Indefinida', '1', '0', '−1'], 2, 'A horizontal line has 0 rise over any non-zero run: 0 / run = 0.', 'Una recta horizontal tiene subida 0 sobre cualquier avance distinto de cero: 0 / avance = 0.'],
          ['Slope of (1,5) to (4,5)?', '¿Pendiente de (1,5) a (4,5)?', ['3', '0', '5', 'Undefined / Indefinida'], 1, 'Both points have y = 5, so m = (5 − 5)/(4 − 1) = 0/3 = 0 (horizontal line).', 'Ambos puntos tienen y = 5, así que m = (5 − 5)/(4 − 1) = 0/3 = 0 (recta horizontal).'],
          ['Slope of (2,1) to (5,7)?', '¿Pendiente de (2,1) a (5,7)?', ['2', '6', '3', '1/2'], 0, 'm = (7 − 1)/(5 − 2) = 6/3 = 2.', 'm = (7 − 1)/(5 − 2) = 6/3 = 2.'],
          ['A worker earns $15/hour. As a slope this is:', 'Un trabajador gana $15/hora. Como pendiente es:', ['15 dollars per hour / 15 dólares por hora', '1/15', '0', 'Undefined / Indefinida'], 0, 'Slope is rate of change: rise/run = $15 earned per 1 hour worked.', 'La pendiente es tasa de cambio: subida/avance = $15 ganados por cada 1 hora trabajada.'],
        ]),
      }),
      { ...mk({
        id: '4.3', unitId: 'u4', skill: 'slope-intercept',
        title: ['Slope-Intercept Form y = mx + b', 'Forma pendiente-intercepto y = mx + b'],
        objective: ['Read m and b from y = mx + b, graph lines from slope and intercept, and interpret both in context.', 'Leer m y b en y = mx + b, graficar rectas desde pendiente e intercepto e interpretar ambos en contexto.'],
        teach: [
          [
            'Slope-intercept form, y = mx + b, displays a line\'s two key numbers at a glance: m is the slope (rate per 1 unit of x), and b is the y-intercept where the line crosses the y-axis at (0, b) — because at x = 0, y = m(0) + b = b. Always keep any minus sign attached to b:',
            'La forma pendiente-intercepto, y = mx + b, muestra de inmediato los dos números clave de la recta: m es la pendiente (tasa por 1 unidad de x) y b es el intercepto en y donde la recta cruza el eje y en (0, b) —porque en x = 0, y = m(0) + b = b—. Conserva siempre el signo menos pegado a b:',
          ],
          [
            'To graph y = 2x + 1, start at (0, 1) on the y-axis, then step out the slope: write 2 as 2/1 ("up 2, right 1") to reach (1, 3) and (2, 5). For a negative slope (−1 = −1/1), step down 1 and right 1; for 1/2, step up 1 and right 2. In a real model like y = 15x + 40, $40 is the flat starting fee and $15 is the hourly rate.',
            'Para graficar y = 2x + 1, parte de (0, 1) en el eje y y avanza con la pendiente: piensa en 2 como 2/1 («sube 2, derecha 1») para llegar a (1, 3) y (2, 5). Con pendiente negativa (−1 = −1/1), baja 1 y avanza 1 a la derecha; con 1/2, sube 1 y avanza 2. En un modelo real como y = 15x + 40, $40 es la tarifa fija inicial y $15 es la tarifa por hora.',
          ],
          [
            'Watch for invisible coefficients of 1 and −1 whenever no number sits in front of x:',
            'Fíjate en los coeficientes invisibles 1 y −1 cuando no aparece ningún número delante de x:',
          ],
        ],
        visuals: [
          { after: 0, graphic: { kind: 'diagram', title: L('Reading m and b directly from y = 3x − 4', 'Leer m y b directamente de y = 3x − 4'), variant: 'slope-int' } },
          {
            after: 2,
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
        ],
        keyPoints: [
          [['Slope (m)', 'Pendiente (m)'], ['The coefficient of x — how much y rises or falls each time x increases by 1.', 'El coeficiente de x: cuánto sube o baja y cada vez que x aumenta en 1.']],
          [['y-intercept (b)', 'Intercepto en y (b)'], ['The constant term — the starting value at x = 0, plotted at (0, b) on the y-axis.', 'El término constante: el valor inicial en x = 0, ubicado en (0, b) sobre el eje y.']],
          [['Hidden 1 and −1', '1 y −1 invisibles'], ['y = x + 2 means m = 1; y = −x + 5 means m = −1.', 'y = x + 2 tiene m = 1; y = −x + 5 tiene m = −1.']],
          [['Minus belongs to b', 'El signo menos es de b'], ['In y = 3x − 4, the y-intercept is b = −4, crossing at (0, −4).', 'En y = 3x − 4, el intercepto en y es b = −4 y cruza en (0, −4).']],
        ],
        watchOut: [
          'Do not drop the minus sign on b (in y = 3x − 4, b is −4, not +4), do not plot b on the x-axis, and do not read the slope of y = −x + 5 as 5 — the slope is the coefficient of x, which is −1.',
          'No pierdas el signo menos de b (en y = 3x − 4, b vale −4, no +4), no ubiques b en el eje x y no leas la pendiente de y = −x + 5 como 5: la pendiente es el coeficiente de x, que es −1.',
        ],
        exTitle: ['Graph y = 2x + 1', 'Grafica y = 2x + 1'],
        exSteps: [
          ['Read m and b: m = 2 and b = 1', 'Lee m y b: m = 2 y b = 1'],
          ['Plot the y-intercept on the y-axis: (0, 1)', 'Ubica el intercepto en el eje y: (0, 1)'],
          ['Step by slope 2 (up 2, right 1): (1, 3), then (2, 5)', 'Avanza según pendiente 2 (sube 2, derecha 1): (1, 3) y luego (2, 5)'],
        ],
        exAnswer: 'y = 2x + 1',
        callout: ['To graph y = mx + b, anchor your pencil at (0, b) on the y-axis first, then step out the slope m.', 'Para graficar y = mx + b, apoya primero el lápiz en (0, b) sobre el eje y y luego avanza usando la pendiente m.'],
        kind: 'graph', goal: ['Match the hidden target line y = 2x + 1 with the sliders.', 'Iguala la recta objetivo y = 2x + 1 con los controles.'], hint: ['Set intercept first, then slope.', 'Ajusta primero el intercepto, luego la pendiente.'], params: { targetM: 2, targetB: 1, m: 1, b: 0 },
        quiz: eq('slope-intercept', [
          ['In y = 3x − 4, the y-intercept is:', 'En y = 3x − 4, el intercepto en y es:', ['3', '−4', '4', '0'], 1, 'Rewrite y = 3x − 4 as y = 3x + (−4): the minus sign belongs to b, so b = −4.', 'Lee y = 3x − 4 como y = 3x + (−4): el signo menos pertenece a b, así que b = −4.'],
          ['Slope of y = −x + 5?', '¿Pendiente de y = −x + 5?', ['5', '1', '−1', '0'], 2, '−x means −1·x, so the slope m is −1 (5 is the y-intercept b).', '−x significa −1·x, así que la pendiente m es −1 (5 es el intercepto b).'],
          ['Line with m=1, b=2:', 'Recta con m=1, b=2:', ['y = x + 2', 'y = 2x + 1', 'y = x − 2', 'y = 2x'], 0, 'Substitute m = 1 and b = 2 into y = mx + b: y = 1x + 2 = x + 2.', 'Sustituye m = 1 y b = 2 en y = mx + b: y = 1x + 2 = x + 2.'],
          ['At x=0, y = 4x + 3 equals:', 'En x=0, y = 4x + 3 vale:', ['4', '3', '7', '0'], 1, 'Substitute x = 0: y = 4(0) + 3 = 3, which is always the y-intercept b.', 'Sustituye x = 0: y = 4(0) + 3 = 3, que es siempre el intercepto b.'],
          ['Cost y = 15x + 40 (x = hours). The $40 is:', 'Costo y = 15x + 40 (x = horas). Los $40 son:', ['Hourly rate / Tarifa por hora', 'Flat fee / Tarifa fija', 'Total / Total', 'Hours / Horas'], 1, 'At x = 0 hours, y = 40: b is the starting flat fee, while $15 is the hourly rate.', 'En x = 0 horas, y = 40: b es la tarifa fija inicial, mientras $15 es la tarifa por hora.'],
        ]),
      }), examples: SLOPE_INTERCEPT, figure: SLOPE_INTERCEPT_FIGURE },
      mk({
        id: '4.4', unitId: 'u4', skill: 'writing-equations',
        title: ['Writing Equations from Data', 'Escribir ecuaciones desde datos'],
        objective: ['Write y = mx + b from a table or any two points, even when x = 0 is not listed.', 'Escribir y = mx + b desde una tabla o dos puntos cualesquiera, incluso cuando x = 0 no aparece.'],
        teach: [
          [
            'To build y = mx + b from a table or two data points, find the same two numbers: the constant slope m and the starting value b (y when x = 0). For (0, 10), (1, 25), (2, 40), y grows by +15 per step and starts at 10, giving y = 15x + 10. Always check how much x steps between rows:',
            'Para construir y = mx + b desde una tabla o dos puntos, busca los mismos dos números: la pendiente constante m y el valor inicial b (y cuando x = 0). Con (0, 10), (1, 25), (2, 40), y crece +15 por paso y parte de 10, dando y = 15x + 10. Revisa siempre cuánto avanza x entre filas:',
          ],
          [
            'What if x = 0 is NOT in your table — say you only know (1, 7) and (3, 13)? Compute m first, then substitute m and either point into y = mx + b to solve for b:',
            '¿Qué pasa si x = 0 NO aparece en la tabla —por ejemplo, solo conoces (1, 7) y (3, 13)—? Calcula primero m y luego sustituye m y cualquiera de los puntos en y = mx + b para despejar b:',
          ],
          [
            'If solving yields b = 0 — or the table includes (0, 0), like (0, 0), (1, 7), (2, 14) — the line is proportional and simplifies to y = 7x. Always verify your finished equation on a second point before trusting it.',
            'Si al despejar obtienes b = 0 —o la tabla incluye (0, 0), como (0, 0), (1, 7), (2, 14)—, la relación es proporcional y se simplifica a y = 7x. Comprueba siempre tu ecuación final en un segundo punto antes de confiar en ella.',
          ],
        ],
        visuals: [
          { after: 0, graphic: { kind: 'diagram', title: L('When x jumps by 2, divide Δy by Δx', 'Cuando x salta de 2 en 2, divide Δy entre Δx'), variant: 'table-rate' } },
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
        ],
        keyPoints: [
          [['Step 1 — compute slope m', 'Paso 1: calcula la pendiente m'], ['Use m = (y₂ − y₁)/(x₂ − x₁) so jumps in x larger than 1 are divided properly.', 'Usa m = (y₂ − y₁)/(x₂ − x₁) para dividir correctamente cuando x salta más de 1.']],
          [['Step 2 — find intercept b', 'Paso 2: halla el intercepto b'], ['Read y directly at x = 0 if given; otherwise substitute m and one point into y = mx + b and solve for b.', 'Lee y directamente en x = 0 si está en la tabla; si no, sustituye m y un punto en y = mx + b y despeja b.']],
          [['Proportional lines (b = 0)', 'Rectas proporcionales (b = 0)'], ['If the line passes through (0, 0), b = 0 and the rule is simply y = mx.', 'Si la recta pasa por (0, 0), b = 0 y la regla es simplemente y = mx.']],
          [['Verify on a second point', 'Comprueba en un segundo punto'], ['Substitute another table row into your finished equation to make sure it matches.', 'Sustituye otra fila de la tabla en tu ecuación final para confirmar que coincide.']],
        ],
        watchOut: [
          'Do not read the difference in y as the slope when x steps by more than 1 (between (0, 2) and (2, 6), m is 4/2 = 2, not 4), and never mistake the y-value at x = 1 for the y-intercept b.',
          'No tomes el salto de y como pendiente cuando x avanza más de 1 (entre (0, 2) y (2, 6), m es 4/2 = 2, no 4), ni confundas el valor de y en x = 1 con el intercepto b.',
        ],
        exTitle: ['Table: (0,10), (1,25), (2,40)', 'Tabla: (0,10), (1,25), (2,40)'],
        exSteps: [
          ['Find slope from two rows: m = (25 − 10)/(1 − 0) = 15', 'Halla la pendiente con dos filas: m = (25 − 10)/(1 − 0) = 15'],
          ['Read the y-intercept where x is 0: b = 10 → y = 15x + 10', 'Lee el intercepto donde x vale 0: b = 10 → y = 15x + 10'],
          ['Check with row (2, 40): 15(2) + 10 = 40 ✓', 'Comprueba con la fila (2, 40): 15(2) + 10 = 40 ✓'],
        ],
        exAnswer: 'y = 15x + 10',
        callout: ['Find m first with rise/run, find b at x = 0 (or by substituting one point), then verify your equation against a second table row.', 'Halla primero m con subida/avance, encuentra b en x = 0 (o sustituyendo un punto) y comprueba tu ecuación con una segunda fila.'],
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
        objective: ['Find the solution of a linear system as the intersection of two lines, and recognize parallel or identical lines.', 'Hallar la solución de un sistema lineal como el punto de intersección de dos rectas y reconocer rectas paralelas o idénticas.'],
        teach: [
          [
            'A system of linear equations asks what ordered pair (x, y) makes BOTH equations true at the exact same time. When you graph both lines on one plane, the intersection point where they cross is the shared solution.',
            'Un sistema de ecuaciones lineales pregunta qué par ordenado (x, y) hace verdaderas AMBAS ecuaciones a la vez. Al graficar ambas rectas en un mismo plano, el punto de intersección donde se cruzan es la solución común.',
          ],
          [
            'Two lines have exactly three possible arrangements, and you can predict the outcome directly from their slopes m and y-intercepts b:',
            'Dos rectas tienen exactamente tres disposiciones posibles, y puedes predecir cuál ocurrirá comparando sus pendientes m y sus interceptos b:',
          ],
          [
            'Never trust your eyes alone when reading a crossing — substitute the candidate point (x, y) into BOTH original equations to confirm it works in both:',
            'Nunca confíes solo en la vista al leer un cruce: sustituye el punto candidato (x, y) en AMBAS ecuaciones originales para confirmar que cumple las dos:',
          ],
        ],
        visuals: [
          { after: 1, graphic: { kind: 'diagram', title: L('Three possible outcomes for two lines', 'Tres resultados posibles para dos rectas'), variant: 'sys-cases' } },
          {
            after: 2,
            graphic: {
              kind: 'compare',
              title: L('Verify (1, 2) in BOTH equations', 'Comprueba (1, 2) en AMBAS ecuaciones'),
              cols: [
                {
                  heading: L('Equation 1: y = x + 1', 'Ecuación 1: y = x + 1'),
                  tone: 'good',
                  steps: [
                    { parts: ['2', '1 + 1'] },
                    { parts: ['2', '2'], badge: { tone: 'good', text: L('True ✓', 'Verdadero ✓') } },
                  ],
                },
                {
                  heading: L('Equation 2: y = −x + 3', 'Ecuación 2: y = −x + 3'),
                  tone: 'good',
                  steps: [
                    { parts: ['2', '−1 + 3'] },
                    { parts: ['2', '2'], badge: { tone: 'good', text: L('True ✓', 'Verdadero ✓') } },
                  ],
                },
              ],
            },
          },
        ],
        keyPoints: [
          [['One solution', 'Una solución'], ['Different slopes — the lines cross at one intersection point (x, y).', 'Pendientes distintas: las rectas se cruzan en un único punto (x, y).']],
          [['No solution (parallel)', 'Sin solución (paralelas)'], ['Same slope m, different y-intercept b (e.g., y = 2x + 1 and y = 2x − 3) — they never meet.', 'Misma pendiente m, distinto intercepto b (ej. y = 2x + 1 e y = 2x − 3): nunca se cruzan.']],
          [['Infinitely many solutions', 'Infinitas soluciones'], ['Same slope m and same y-intercept b — both equations draw the exact same line.', 'Misma pendiente m y mismo intercepto b: ambas ecuaciones dibujan la misma recta.']],
          [['Check in BOTH equations', 'Comprueba en AMBAS ecuaciones'], ['A point solves the system only if it satisfies equation 1 AND equation 2.', 'Un punto resuelve el sistema solo si cumple la ecuación 1 Y la ecuación 2.']],
        ],
        watchOut: [
          'Do not check a point in only one equation — (0, 1) sits on y = x + 1, but fails y = −x + 3 because 1 ≠ 3. And do not assume two lines with the same slope are the same line; check b too.',
          'No compruebes un punto solo en una ecuación: (0, 1) está en y = x + 1, pero falla en y = −x + 3 porque 1 ≠ 3. Y no supongas que dos rectas con la misma pendiente son la misma: revisa también b.',
        ],
        exTitle: ['Solve y = x + 1 and y = −x + 3 by graphing', 'Resuelve y = x + 1 e y = −x + 3 graficando'],
        exSteps: [
          ['Graph both lines from b and m: y = x + 1 starts at (0, 1); y = −x + 3 starts at (0, 3)', 'Grafica ambas rectas desde b y m: y = x + 1 parte de (0, 1); y = −x + 3 parte de (0, 3)'],
          ['Read the intersection point: the lines cross at (1, 2)', 'Lee el punto de intersección: las rectas se cruzan en (1, 2)'],
          ['Verify in both equations: 2 = 1 + 1 ✓ and 2 = −1 + 3 ✓', 'Comprueba en ambas ecuaciones: 2 = 1 + 1 ✓ y 2 = −1 + 3 ✓'],
        ],
        exAnswer: '(1, 2)',
        callout: ['The intersection point is a promise kept by both equations at the same time — always verify it in both originals.', 'El punto de intersección es una promesa cumplida por ambas ecuaciones a la vez: compruébalo siempre en las dos originales.'],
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
        objective: ['Solve systems algebraically by substituting an equivalent expression for one variable.', 'Resolver sistemas algebraicamente sustituyendo una variable por una expresión equivalente.'],
        teach: [
          [
            'Substitution solves a system with exact algebra. When one equation already isolates a variable — like y = x + 2 — replace y in the OTHER equation with (x + 2) inside parentheses to get one equation in a single unknown:',
            'La sustitución resuelve un sistema con álgebra exacta. Cuando una ecuación ya tiene una variable despejada —como y = x + 2—, reemplaza y en la OTRA ecuación por (x + 2) entre paréntesis para obtener una ecuación con una sola incógnita:',
          ],
          [
            'After finding the first variable, you are halfway done — substitute it back into the simpler equation to get the second coordinate so your answer is a complete ordered pair (x, y).',
            'Al hallar la primera variable vas a mitad de camino: sustitúyela de vuelta en la ecuación más simple para obtener la segunda coordenada y dar el par ordenado completo (x, y).',
          ],
          [
            'The same method works when x is isolated instead of y, and also catches parallel lines cleanly whenever the variable disappears into a false statement:',
            'El mismo método sirve si x está despejada en vez de y, y también detecta rectas paralelas cuando la variable desaparece dejando una igualdad falsa:',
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
            after: 2,
            graphic: {
              kind: 'compare',
              title: L('Substituting x, and spotting no solution', 'Sustituir x y detectar sin solución'),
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
                  footer: L('An always-true line like 6 = 6 means infinitely many solutions.', 'Una línea siempre cierta como 6 = 6 significa infinitas soluciones.'),
                },
              ],
            },
          },
        ],
        keyPoints: [
          [['1. Spot the lone variable', '1. Detecta la variable despejada'], ['Works equally well whether y = … or x = … is isolated (or isolate an easy variable first).', 'Funciona igual si está despejada y = … o x = … (o despeja primero una variable sencilla).']],
          [['2. Substitute in parentheses', '2. Sustituye entre paréntesis'], ['Replace the variable in the OTHER equation inside parentheses, e.g. 2(y + 2) + y = 13.', 'Reemplaza la variable en la OTRA ecuación usando paréntesis, por ej. 2(y + 2) + y = 13.']],
          [['3. Find BOTH values', '3. Halla AMBOS valores'], ['After solving for the first variable, substitute back into the simpler equation for the second.', 'Tras hallar la primera variable, sustituye de vuelta en la ecuación más simple para obtener la segunda.']],
          [['4. Special outcomes', '4. Casos especiales'], ['False line (0 = 4) → no solution (parallel); always-true line (6 = 6) → infinite solutions.', 'Igualdad falsa (0 = 4) → sin solución (paralelas); siempre cierta (6 = 6) → infinitas soluciones.']],
        ],
        watchOut: [
          'Do not substitute an equation back into itself (that only produces 8 = 8), do not stop after finding only x, and do not forget parentheses when a coefficient multiplies the substituted expression: 2(y + 2) is 2y + 4, not 2y + 2.',
          'No sustituyas una ecuación dentro de sí misma (solo obtendrás 8 = 8), no te detengas al encontrar solo x y no olvides los paréntesis cuando un coeficiente multiplica la expresión sustituida: 2(y + 2) es 2y + 4, no 2y + 2.',
        ],
        exTitle: ['Solve y = x + 2 and x + y = 8', 'Resuelve y = x + 2 y x + y = 8'],
        exSteps: [
          ['Substitute (x + 2) for y: x + (x + 2) = 8', 'Sustituye y por (x + 2): x + (x + 2) = 8'],
          ['Combine like terms and solve for x: 2x + 2 = 8 → x = 3', 'Combina términos y despeja x: 2x + 2 = 8 → x = 3'],
          ['Substitute 3 back for y: y = 3 + 2 = 5 → (3, 5)', 'Sustituye 3 para hallar y: y = 3 + 2 = 5 → (3, 5)'],
        ],
        exAnswer: '(3, 5)',
        callout: ['Substitution shines whenever one variable is already isolated — swap it into the other equation in parentheses, solve, then return for the second coordinate.', 'La sustitución brilla cuando una variable ya está despejada: reemplázala entre paréntesis en la otra ecuación, resuelve y regresa por la segunda coordenada.'],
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
        objective: ['Solve systems by adding or subtracting aligned equations — scaling an equation first when needed — to eliminate one variable.', 'Resolver sistemas sumando o restando ecuaciones alineadas —multiplicando una primero si hace falta— para eliminar una variable.'],
        teach: [
          [
            'Elimination stacks like terms and adds the two equations so opposite coefficients add to zero. Adding two equations is valid because both sides of the second equation are equal — you are adding equal amounts to both sides of the first:',
            'La eliminación alinea términos semejantes y suma ambas ecuaciones para que los coeficientes opuestos sumen cero. Sumar dos ecuaciones es válido porque ambos lados de la segunda son iguales: sumas cantidades iguales en ambos lados de la primera:',
          ],
          [
            'When nothing cancels yet, multiply EVERY term of one equation (including the right-hand side!) to create opposites — multiplying by a negative and adding avoids subtraction sign errors:',
            'Cuando todavía nada se elimina, multiplica CADA término de una ecuación (¡incluido el lado derecho!) para crear opuestos: multiplicar por un negativo y sumar evita errores de signo al restar:',
          ],
          [
            'Choose your strategy by looking at structure: substitution is fastest when one variable is already isolated (y = 3x − 1), while elimination shines when both equations sit lined up in ax + by = c form.',
            'Elige tu estrategia según la estructura: la sustitución es más rápida si una variable ya está despejada (y = 3x − 1), mientras la eliminación brilla cuando ambas ecuaciones están alineadas en forma ax + by = c.',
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
        ],
        keyPoints: [
          [['Align like terms first', 'Alinea términos semejantes'], ['Stack x under x, y under y, = under =, and constants under constants.', 'Coloca x bajo x, y bajo y, = bajo = y constantes bajo constantes.']],
          [['Opposites add to zero', 'Opuestos suman cero'], ['When one variable has opposite coefficients (+2y and −2y), add the equations to eliminate it.', 'Cuando una variable tiene coeficientes opuestos (+2y y −2y), suma las ecuaciones para eliminarla.']],
          [['Scale every term', 'Multiplica cada término'], ['If nothing matches yet, multiply ALL terms of one equation (left AND right sides) to make opposites.', 'Si nada coincide aún, multiplica TODOS los términos de una ecuación (izquierda Y derecha) para crear opuestos.']],
          [['Choose your method', 'Elige tu estrategia'], ['Use substitution when a variable is isolated; use elimination when equations are lined up in ax + by = c form.', 'Usa sustitución si una variable está despejada; usa eliminación si están alineadas como ax + by = c.']],
        ],
        watchOut: [
          'When scaling an equation to create opposites, never forget to multiply the constant on the right side too! Multiplying x + y = 6 by −2 gives −2x − 2y = −12, never −2x − 2y = 6.',
          'Al multiplicar una ecuación para crear opuestos, nunca olvides multiplicar también la constante del lado derecho: multiplicar x + y = 6 por −2 da −2x − 2y = −12, nunca −2x − 2y = 6.',
        ],
        exTitle: ['Solve x + y = 10 and x − y = 2', 'Resuelve x + y = 10 y x − y = 2'],
        exSteps: [
          ['Add the equations (+y and −y add to 0): 2x = 12', 'Suma las ecuaciones (+y y −y suman 0): 2x = 12'],
          ['Divide both sides by 2: x = 6', 'Divide ambos lados entre 2: x = 6'],
          ['Substitute 6 into the first equation: 6 + y = 10 → y = 4', 'Sustituye 6 en la primera ecuación: 6 + y = 10 → y = 4'],
        ],
        exAnswer: '(6, 4)',
        callout: ['Elimination shines when equations line up with opposite coefficients — or when one quick multiplication makes them opposites.', 'La eliminación brilla cuando las ecuaciones se alinean con coeficientes opuestos, o cuando una multiplicación rápida los vuelve opuestos.'],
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
        objective: ['Model two-plan comparisons, totals, and number puzzles as systems and interpret break-even points.', 'Modelar comparaciones de planes, totales y acertijos numéricos como sistemas e interpretar puntos de equilibrio.'],
        teach: [
          [
            'Whenever a problem compares two options or asks for two unknowns, write one equation per independent fact. Comparing two phone plans — Plan A (y = 30 + 0.10m) and Plan B (y = 50 + 0.05m) — sets their costs equal to find the break-even point where both cost the same.',
            'Cuando un problema compara dos opciones o busca dos incógnitas, escribe una ecuación por cada dato independiente. Comparar dos planes telefónicos —Plan A (y = 30 + 0.10m) y Plan B (y = 50 + 0.05m)— iguala sus costos para hallar el punto de equilibrio donde ambos cuestan lo mismo.',
          ],
          [
            'Solving 30 + 0.10m = 50 + 0.05m gives m = 400 minutes ($70 each). That cutoff splits the decision: low usage favors the lower starting fee (Plan A), while usage above break-even always favors the lower per-unit rate (Plan B):',
            'Resolver 30 + 0.10m = 50 + 0.05m da m = 400 minutos ($70 cada uno). Ese corte divide la decisión: con poco uso gana la tarifa base menor (Plan A), mientras que por encima del equilibrio siempre gana la menor tarifa por unidad (Plan B):',
          ],
          [
            'Systems also solve sum-and-difference puzzles and two-item receipts — name both unknowns first, then pick elimination or substitution:',
            'Los sistemas también resuelven acertijos de suma y diferencia y recibos de dos artículos: nombra ambas incógnitas y elige eliminación o sustitución:',
          ],
        ],
        visuals: [
          { after: 1, graphic: { kind: 'diagram', title: L('Break-even splits the decision into two zones', 'El punto de equilibrio divide la decisión en dos zonas'), variant: 'breakeven' } },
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
          [['Two unknowns → two equations', 'Dos incógnitas → dos ecuaciones'], ['Define both letters clearly first (e.g., c = coffee price, t = tea price), then translate each fact.', 'Define primero ambas letras con claridad (ej. c = precio del café, t = precio del té) y traduce cada dato.']],
          [['Break-even point', 'Punto de equilibrio'], ['Set Plan A equal to Plan B (cost A = cost B) to find where the two lines intersect.', 'Iguala el Plan A con el Plan B (costo A = costo B) para hallar dónde se cruzan ambas rectas.']],
          [['Before vs after break-even', 'Antes vs después del equilibrio'], ['Lower base fee wins at low usage; lower per-unit rate wins at high usage.', 'La tarifa base menor gana con uso bajo; la tarifa por unidad menor gana con uso alto.']],
          [['Sum & difference / receipts', 'Suma y diferencia / recibos'], ['Use elimination when totals pair up (x + y = 20, x − y = 4); use substitution when one price is given.', 'Usa eliminación si los totales se alinean (x + y = 20, x − y = 4); usa sustitución si ya conoces un precio.']],
        ],
        watchOut: [
          'Do not guess which plan is cheaper past break-even — test one value above the cutoff (e.g., 500 minutes: Plan A is $80, Plan B is $75) to be 100% certain, and check whether the question asks for the larger or smaller number.',
          'No adivines qué plan es más barato después del equilibrio: prueba un valor por encima del corte (por ej. 500 minutos: Plan A cuesta $80, Plan B cuesta $75) para estar seguro, y revisa si piden el número mayor o el menor.',
        ],
        exTitle: ['Break-even of the two phone plans', 'Equilibrio de los dos planes telefónicos'],
        exSteps: [
          ['Set both plan costs equal: 30 + 0.10m = 50 + 0.05m', 'Iguala los costos de ambos planes: 30 + 0.10m = 50 + 0.05m'],
          ['Subtract 0.05m and 30 from both sides: 0.05m = 20', 'Resta 0.05m y 30 en ambos lados: 0.05m = 20'],
          ['Divide both sides by 0.05: m = 400 min', 'Divide ambos lados entre 0.05: m = 400 min'],
        ],
        exAnswer: '400 min',
        callout: ['Break-even analysis turns "which plan is better?" into one clear cutoff number: low usage favors the smaller base fee, high usage favors the smaller per-unit rate.', 'El análisis de equilibrio convierte «¿qué plan conviene más?» en un punto de corte claro: con poco uso gana la tarifa base menor y con mucho uso gana la tarifa por unidad menor.'],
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
        objective: ['Simplify products, powers of powers, and quotients with the same base, and model repeated percentage growth.', 'Simplificar productos, potencias de potencias y cocientes con la misma base, y modelar crecimiento porcentual repetido.'],
        teach: [
          [
            'An exponent counts repeated multiplication: x³ means x · x · x (three factors of the base x), and any bare term carries an invisible exponent of 1 (x = x¹, 5 = 5¹). Exponents compress repeated multiplication cleanly — including compound savings growing by 5% yearly (×1.05ᵗ).',
            'Un exponente cuenta multiplicaciones repetidas: x³ significa x · x · x (tres factores de la base x), y cualquier término sin exponente lleva un exponente invisible de 1 (x = x¹, 5 = 5¹). Los exponentes comprimen multiplicaciones repetidas, incluido el ahorro compuesto que crece 5% anual (×1.05ᵗ).',
          ],
          [
            'Never memorize exponent rules blindly — expand a small example to see why multiplying adds exponents (xᵃ · xᵇ = xᵃ⁺ᵇ), a power of a power multiplies them ((xᵃ)ᵇ = xᵃᵇ), and dividing subtracts them (xᵃ / xᵇ = xᵃ⁻ᵇ):',
            'Nunca memorices las leyes de exponentes a ciegas: expande un ejemplo pequeño para ver por qué multiplicar suma exponentes (xᵃ · xᵇ = xᵃ⁺ᵇ), potencia de potencia los multiplica ((xᵃ)ᵇ = xᵃᵇ) y dividir los resta (xᵃ / xᵇ = xᵃ⁻ᵇ):',
          ],
          [
            'Always keep the BASE unchanged — even when the base is a number — and remember that compound growth multiplies year over year rather than adding a flat dollar amount:',
            'Mantén siempre la BASE sin cambios —incluso cuando la base es un número— y recuerda que el crecimiento compuesto multiplica año tras año en vez de sumar una cantidad fija:',
          ],
        ],
        visuals: [
          { after: 1, graphic: { kind: 'diagram', title: L('Why the product & quotient rules work', 'Por qué funcionan las reglas del producto y cociente'), variant: 'exp-expand' } },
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
                    { parts: ['2³ · 2² = 2⁵ = 32'], badge: { tone: 'good', text: L('5 factors of 2 ✓', '5 factores de 2 ✓') } },
                    { parts: ['4⁵ = 1024'], badge: { tone: 'bad', text: L('Never multiply bases ✗', 'Nunca multipliques bases ✗') } },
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
          [['Product rule (×)', 'Regla del producto (×)'], ['xᵃ · xᵇ = xᵃ⁺ᵇ — same base multiplied? Keep the base and ADD exponents (2³ · 2² = 2⁵ = 32).', 'xᵃ · xᵇ = xᵃ⁺ᵇ: ¿misma base multiplicada? Conserva la base y SUMA exponentes (2³ · 2² = 2⁵ = 32).']],
          [['Power of a power', 'Potencia de potencia'], ['(xᵃ)ᵇ = xᵃᵇ — exponent outside parentheses? MULTIPLY the exponents ((x³)² = x⁶).', '(xᵃ)ᵇ = xᵃᵇ: ¿exponente fuera del paréntesis? MULTIPLICA los exponentes ((x³)² = x⁶).']],
          [['Quotient rule (÷)', 'Regla del cociente (÷)'], ['xᵃ / xᵇ = xᵃ⁻ᵇ — same base divided? Keep the base and SUBTRACT exponents (x⁷ / x⁴ = x³).', 'xᵃ / xᵇ = xᵃ⁻ᵇ: ¿misma base dividida? Conserva la base y RESTA exponentes (x⁷ / x⁴ = x³).']],
          [['Invisible exponent 1', 'Exponente 1 invisible'], ['5⁴ ÷ 5 means 5⁴ ÷ 5¹ = 5³ = 125.', '5⁴ ÷ 5 significa 5⁴ ÷ 5¹ = 5³ = 125.']],
        ],
        watchOut: [
          'Never multiply the bases in 2³ · 2² (it is 2⁵ = 32, NOT 4⁵ = 1024), and never add exponents when adding like terms (x² + x² = 2x², NOT x⁴ — exponent rules apply to multiplication and division, never addition).',
          'Nunca multipliques las bases en 2³ · 2² (es 2⁵ = 32, NO 4⁵ = 1024), ni sumes exponentes al sumar términos semejantes (x² + x² = 2x², NO x⁴: las reglas de exponentes aplican a multiplicación y división, nunca a la suma).',
        ],
        exTitle: ['Simplify x³ · x² and (x²)³', 'Simplifica x³ · x² y (x²)³'],
        exSteps: [
          ['Product rule (add exponents): x³ · x² = x⁵', 'Regla del producto (suma exponentes): x³ · x² = x⁵'],
          ['Power of a power (multiply exponents): (x²)³ = x⁶', 'Potencia de potencia (multiplica exponentes): (x²)³ = x⁶'],
        ],
        exAnswer: 'x⁵, x⁶',
        callout: ['Keep the base the same: multiply powers → add exponents; raise a power to a power → multiply exponents; divide powers → subtract exponents.', 'Conserva igual la base: multiplicar potencias → suma exponentes; potencia de potencia → multiplica exponentes; dividir potencias → resta exponentes.'],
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
        objective: ['Add, subtract, and multiply polynomials using like terms, sign distribution, and the distributive property.', 'Sumar, restar y multiplicar polinomios usando términos semejantes, distribución de signos y la propiedad distributiva.'],
        teach: [
          [
            'A polynomial sums or subtracts terms with whole-number powers of a variable (monomial = 1 term, binomial = 2, trinomial = 3). Adding combines like terms ((3x + 2) + (x + 5) = 4x + 7). Subtracting distributes an invisible −1 to EVERY term in the second parentheses first:',
            'Un polinomio suma o resta términos con potencias enteras de una variable (monomio = 1 término, binomio = 2, trinomio = 3). Sumar combina semejantes ((3x + 2) + (x + 5) = 4x + 7). Restar distribuye primero un −1 invisible a CADA término del segundo paréntesis:',
          ],
          [
            'When multiplying, keep x + x = 2x distinct from x · x = x². A monomial distributes once (x(x + 4) = x² + 4x), while two binomials distribute every term of the first across every term of the second — pictured cleanly as a four-region area box:',
            'Al multiplicar, distingue x + x = 2x de x · x = x². Un monomio distribuye una vez (x(x + 4) = x² + 4x), mientras dos binomios multiplican cada término del primero por cada término del segundo, lo que se visualiza como un rectángulo de cuatro áreas:',
          ],
          [
            'After expanding two binomials, combine the two middle x-terms. Sometimes they are exact opposites and add to zero: in (x − 3)(x + 3) = x² + 3x − 3x − 9, +3x and −3x add to 0, leaving x² − 9.',
            'Tras expandir dos binomios, combina los dos términos centrales en x. A veces son opuestos exactos y suman cero: en (x − 3)(x + 3) = x² + 3x − 3x − 9, +3x y −3x suman 0 y queda x² − 9.',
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
        ],
        keyPoints: [
          [['Add polynomials', 'Sumar polinomios'], ['Combine like terms; exponents stay unchanged ((3x + 2) + (x + 5) = 4x + 7).', 'Combina términos semejantes; los exponentes no cambian ((3x + 2) + (x + 5) = 4x + 7).']],
          [['Subtract polynomials', 'Restar polinomios'], ['Distribute −1 to EVERY term in the second parentheses before combining.', 'Distribuye −1 a CADA término del segundo paréntesis antes de combinar.']],
          [['Double distribution / area', 'Doble distribución / área'], ['Every term in the first factor multiplies every term in the second, forming 4 regions for two binomials.', 'Cada término del primer factor multiplica a cada término del segundo, formando 4 áreas en dos binomios.']],
          [['Opposite middle terms', 'Términos medios opuestos'], ['In (x − 3)(x + 3), +3x and −3x add to 0, leaving x² − 9.', 'En (x − 3)(x + 3), +3x y −3x suman 0 y queda x² − 9.']],
        ],
        watchOut: [
          'Two frequent mistakes: forgetting to flip the second sign when subtracting ((5x + 4) − (2x + 1) is 3x + 3, not 3x + 5), and skipping the middle terms when multiplying binomials ((x + 1)(x + 2) is x² + 3x + 2, never x² + 2).',
          'Dos errores frecuentes: olvidar cambiar el segundo signo al restar ((5x + 4) − (2x + 1) es 3x + 3, no 3x + 5) y saltarse los términos medios al multiplicar binomios ((x + 1)(x + 2) es x² + 3x + 2, nunca x² + 2).',
        ],
        exTitle: ['Multiply (x + 2)(x + 3)', 'Multiplica (x + 2)(x + 3)'],
        exSteps: [
          ['Distribute every term of (x + 2) across (x + 3): x·x + x·3 + 2·x + 2·3', 'Distribuye cada término de (x + 2) en (x + 3): x·x + x·3 + 2·x + 2·3'],
          ['Simplify each product: x² + 3x + 2x + 6', 'Simplifica cada producto: x² + 3x + 2x + 6'],
          ['Combine the middle like terms: x² + 5x + 6', 'Combina los términos semejantes del centro: x² + 5x + 6'],
        ],
        exAnswer: 'x² + 5x + 6',
        callout: ['Multiplying two binomials is simply the distributive property applied twice — every term on one side of the rectangle multiplies every term on the other.', 'Multiplicar dos binomios es simplemente aplicar dos veces la propiedad distributiva: cada término de un lado del rectángulo multiplica a cada término del otro.'],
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
        objective: ['Find the greatest common factor of coefficients and variables, factor it out, and verify by distributing.', 'Hallar el máximo común divisor de coeficientes y variables, extraerlo como factor y comprobar distribuyendo.'],
        teach: [
          [
            'Factoring is the reverse of the distributive property: you rewrite a sum as a product of factors. Always start with the greatest common factor (GCF) — the largest factor dividing evenly into every term (in 6x + 9, both terms divide by 3, giving 3(2x + 3)).',
            'Factorizar es la operación inversa de la propiedad distributiva: reescribes una suma como producto de factores. Empieza siempre por el máximo común divisor (MCD), el mayor factor que divide exactamente a todos los términos (en 6x + 9, ambos dividen entre 3, dando 3(2x + 3)).',
          ],
          [
            'Build the GCF in two steps: take the largest integer dividing all coefficients (GCF of 12 and 18 is 6), and if EVERY term shares the variable, take its lowest exponent:',
            'Construye el MCD en dos pasos: toma el mayor entero que divida a todos los coeficientes (MCD de 12 y 18 es 6) y, si TODOS los términos comparten la variable, toma su menor exponente:',
          ],
          [
            'When the GCF equals an entire term, dividing that term by itself leaves 1 — NEVER 0! Check every answer by distributing the GCF back through the parentheses:',
            'Cuando el MCD coincide con un término completo, dividir ese término entre sí mismo deja 1, ¡NUNCA 0! Comprueba cada respuesta distribuyendo el MCD de vuelta:',
          ],
        ],
        visuals: [
          {
            after: 1,
            graphic: {
              kind: 'ladder',
              title: L('Factor numeric & variable GCF: 5x² + 10x', 'Factoriza el MCD numérico y variable: 5x² + 10x'),
              steps: [
                { parts: ['5x² + 10x'], op: 'GCF = 5x', note: L('5 divides 5 & 10; lowest power is x¹', '5 divide a 5 y 10; menor potencia x¹') },
                { parts: ['5x(x + 2)'], badge: { tone: 'good', text: L('5x · x + 5x · 2 = 5x² + 10x', '5x · x + 5x · 2 = 5x² + 10x') } },
              ],
            },
          },
          {
            after: 2,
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
        ],
        keyPoints: [
          [['Numeric GCF', 'MCD numérico'], ['Find the largest whole number that divides every coefficient evenly (GCF of 12 and 18 is 6).', 'Halla el mayor entero que divide exactamente a todos los coeficientes (MCD de 12 y 18 es 6).']],
          [['Variable GCF', 'MCD de variables'], ['Only include a variable if EVERY term has it, and use its lowest exponent (5x² + 10x → 5x).', 'Incluye una variable solo si TODOS los términos la tienen, con su menor exponente (5x² + 10x → 5x).']],
          [['Keep the 1 placeholder', 'Conserva el 1'], ['A term divided by itself equals 1, not 0: 4x² + 2x = 2x(2x + 1).', 'Un término dividido entre sí mismo da 1, no 0: 4x² + 2x = 2x(2x + 1).']],
          [['Check by distributing', 'Comprueba distribuyendo'], ['Multiply the GCF back through every term inside — you must recover the exact original polynomial.', 'Multiplica el MCD de vuelta por cada término interior: debes recuperar exactamente el polinomio original.']],
        ],
        watchOut: [
          'Do not drop the + 1 when factoring out an entire term (4x² + 2x is 2x(2x + 1), never 2x(2x)), and remember to divide EVERY term by the GCF (6x + 9 is 3(2x + 3), never 3(2x + 9)).',
          'No borres el + 1 al extraer un término completo (4x² + 2x es 2x(2x + 1), nunca 2x(2x)), y recuerda dividir TODOS los términos entre el MCD (6x + 9 es 3(2x + 3), nunca 3(2x + 9)).',
        ],
        exTitle: ['Factor 4x² + 2x', 'Factoriza 4x² + 2x'],
        exSteps: [
          ['Find the GCF of 4x² and 2x: GCF = 2x', 'Halla el MCD de 4x² y 2x: MCD = 2x'],
          ['Divide each term by 2x: 2x(2x + 1)', 'Divide cada término entre 2x: 2x(2x + 1)'],
          ['Check by distributing back: 2x·2x + 2x·1 = 4x² + 2x ✓', 'Comprueba distribuyendo: 2x·2x + 2x·1 = 4x² + 2x ✓'],
        ],
        exAnswer: '2x(2x + 1)',
        callout: ['Factoring out the GCF always comes first; if the only shared factor is 1, the polynomial has no common factor to pull out.', 'Extraer el MCD siempre va primero; si el único factor común es 1, el polinomio ya no tiene factor común que extraer.'],
        kind: 'tiles', goal: ['Group the tiles of 6x + 9 into 3 equal groups to reveal the GCF.', 'Agrupa las fichas de 6x + 9 en 3 grupos iguales para revelar el MCD.'], hint: ['What divides both 6x and 9?', '¿Qué divide tanto a 6x como a 9?'], params: { mode: 'gcf', a: 6, b: 9 },
        quiz: eq('factor-gcf', [
          ['Factor: 6x + 9', 'Factoriza: 6x + 9', ['3(2x + 3)', '6(x + 9)', '3(2x + 9)', '9(6x + 1)'], 0, 'The GCF of 6x and 9 is 3. Dividing each term by 3 leaves 3(2x + 3).', 'El MCD de 6x y 9 es 3. Dividir cada término entre 3 deja 3(2x + 3).'],
          ['Factor: 5x² + 10x', 'Factoriza: 5x² + 10x', ['5(x² + 2)', '5x(x + 2)', 'x(5x + 10)', '5x(x + 10)'], 1, 'Both terms share 5 and x (lowest power x¹), so GCF = 5x, giving 5x(x + 2).', 'Ambos términos comparten 5 y x (menor potencia x¹), así que MCD = 5x, dando 5x(x + 2).'],
          ['GCF of 12 and 18?', '¿MCD de 12 y 18?', ['3', '6', '9', '36'], 1, 'Common divisors of 12 and 18 are 1, 2, 3, and 6; the greatest is 6.', 'Los divisores comunes de 12 y 18 son 1, 2, 3 y 6; el mayor es 6.'],
          ['Factor: 7y − 14', 'Factoriza: 7y − 14', ['7(y − 2)', '7(y + 2)', '14(y − 1)', 'y(7 − 14)'], 0, 'GCF is 7; divide each term by 7 while keeping the minus sign: 7(y − 2).', 'El MCD es 7; divide cada término entre 7 conservando el signo menos: 7(y − 2).'],
          ['Check 3(2x + 3) by expanding:', 'Comprueba 3(2x + 3) expandiendo:', ['6x + 3', '6x + 9', '5x + 6', '2x + 9'], 1, 'Distribute 3 to both terms: 3 · 2x + 3 · 3 = 6x + 9 ✓.', 'Distribuye el 3 a ambos términos: 3 · 2x + 3 · 3 = 6x + 9 ✓.'],
        ]),
      }),
      mk({
        id: '6.4', unitId: 'u6', skill: 'factor-trinomials',
        title: ['Factoring Simple Trinomials', 'Factorizar trinomios simples'],
        objective: ['Factor x² + bx + c into two binomials by finding two integers whose product is c and whose sum is b.', 'Factorizar x² + bx + c en dos binomios hallando dos enteros cuyo producto sea c y cuya suma sea b.'],
        teach: [
          [
            'Expanding (x + p)(x + q) produces x² + (p + q)x + pq — the constant c is the PRODUCT and the middle coefficient b is the SUM. Factoring x² + bx + c runs the area box in reverse to find p and q:',
            'Expandir (x + p)(x + q) produce x² + (p + q)x + pq: la constante c es el PRODUCTO y el coeficiente central b es la SUMA. Factorizar x² + bx + c recorre el modelo de área al revés para hallar p y q:',
          ],
          [
            'Before guessing numbers, read the signs of c and b — they immediately tell you the signs of both factors:',
            'Antes de probar números, lee los signos de c y b: te revelan al instante los signos de ambos factores:',
          ],
          [
            'To find the pair systematically, list factor pairs of |c| starting from 1 — for x² + 8x + 12, check 1 × 12 (sum 13), 2 × 6 (sum 8 ✓), 3 × 4 (sum 7) to get (x + 2)(x + 6) — then expand back with the distributive property to verify every sign.',
            'Para hallar el par en orden, enumera pares de factores de |c| desde 1 —en x² + 8x + 12, revisa 1 × 12 (suma 13), 2 × 6 (suma 8 ✓), 3 × 4 (suma 7) para llegar a (x + 2)(x + 6)— y expande de vuelta con la distributiva para comprobar los signos.',
          ],
        ],
        visuals: [
          { after: 0, graphic: { kind: 'diagram', title: L('Read the area box in reverse: x² + 5x + 6 = (x + 2)(x + 3)', 'Lee el área al revés: x² + 5x + 6 = (x + 2)(x + 3)'), variant: 'area' } },
          {
            after: 1,
            graphic: {
              kind: 'compare',
              title: L('The three sign patterns for x² + bx + c', 'Los tres patrones de signos para x² + bx + c'),
              cols: [
                {
                  heading: L('c > 0, b > 0 → both +', 'c > 0, b > 0 → ambos +'),
                  tone: 'accent',
                  steps: [
                    { parts: ['x² + 7x + 10'], op: '2 × 5 = 10,  2 + 5 = 7' },
                    { parts: ['(x + 2)(x + 5)'], badge: { tone: 'good', text: L('(+, +)', '(+, +)') } },
                  ],
                },
                {
                  heading: L('c > 0, b < 0 → both −', 'c > 0, b < 0 → ambos −'),
                  tone: 'accent2',
                  steps: [
                    { parts: ['x² − 5x + 6'], op: '(−2)(−3) = 6,  −2 − 3 = −5' },
                    { parts: ['(x − 2)(x − 3)'], badge: { tone: 'good', text: L('(−, −)', '(−, −)') } },
                  ],
                },
                {
                  heading: L('c < 0 → opposite signs', 'c < 0 → signos opuestos'),
                  tone: 'good',
                  steps: [
                    { parts: ['x² + x − 6'], op: '3(−2) = −6,  3 − 2 = +1' },
                    { parts: ['(x + 3)(x − 2)'], badge: { tone: 'good', text: L('Larger takes b\'s sign', 'Mayor toma signo de b') } },
                  ],
                },
              ],
            },
          },
        ],
        keyPoints: [
          [['Product c, sum b', 'Producto c, suma b'], ['In x² + bx + c = (x + p)(x + q), always match p · q = c and p + q = b.', 'En x² + bx + c = (x + p)(x + q), busca siempre p · q = c y p + q = b.']],
          [['c > 0 and b > 0', 'c > 0 y b > 0'], ['Both numbers are positive: (x + )(x + ).', 'Ambos números son positivos: (x + )(x + ).']],
          [['c > 0 and b < 0', 'c > 0 y b < 0'], ['Both numbers are negative: (x − )(x − ), since negative × negative = positive.', 'Ambos números son negativos: (x − )(x − ), ya que negativo × negativo = positivo.']],
          [['c < 0 (opposite signs)', 'c < 0 (signos opuestos)'], ['One positive, one negative: (x + )(x − ), with the larger-magnitude number taking b\'s sign.', 'Uno positivo y otro negativo: (x + )(x − ), y el de mayor magnitud toma el signo de b.']],
        ],
        watchOut: [
          'Do not put two plus signs when c is positive and b is negative (x² − 5x + 6 is (x − 2)(x − 3), not (x + 2)(x + 3)), and when c is negative, verify the middle sign by expanding: (x − 3)(x + 2) gives −x, whereas (x + 3)(x − 2) gives +x.',
          'No pongas dos signos más cuando c es positivo y b es negativo (x² − 5x + 6 es (x − 2)(x − 3), no (x + 2)(x + 3)), y cuando c es negativo comprueba el signo central expandiendo: (x − 3)(x + 2) da −x, mientras (x + 3)(x − 2) da +x.',
        ],
        exTitle: ['Factor x² + 5x + 6', 'Factoriza x² + 5x + 6'],
        exSteps: [
          ['Find two numbers with product 6 and sum 5: 2 and 3 (2 × 3 = 6, 2 + 3 = 5)', 'Halla dos números con producto 6 y suma 5: 2 y 3 (2 × 3 = 6, 2 + 3 = 5)'],
          ['Write the binomial factors: (x + 2)(x + 3)', 'Escribe los factores binómicos: (x + 2)(x + 3)'],
          ['Check by distributing: x² + 3x + 2x + 6 = x² + 5x + 6 ✓', 'Comprueba distribuyendo: x² + 3x + 2x + 6 = x² + 5x + 6 ✓'],
        ],
        exAnswer: '(x + 2)(x + 3)',
        callout: ['List factor pairs of c in order starting from 1, let the signs of c and b choose the signs, then expand back to verify.', 'Enumera en orden los pares de factores de c desde 1, deja que los signos de c y b elijan los signos y expande de vuelta para comprobar.'],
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
