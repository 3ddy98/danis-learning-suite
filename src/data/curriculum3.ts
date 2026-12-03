import { L, type KeyPoint, type Lesson, type Question, type Unit } from '../types'

let n = 2000
const q = (skill: string, en: string, es: string, choices: string[], answer: number, exEn: string, exEs: string, d: 1 | 2 | 3 = 1): Question =>
  ({ id: `q${++n}`, skill, prompt: L(en, es), choices: choices.map(c => L(c, c)), answer, explanation: L(exEn, exEs), difficulty: d })

interface Spec {
  id: string; unitId: string; skill: string
  title: [string, string]; objective: [string, string]
  teach: [string, string][]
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
        objective: ['Plot and read ordered pairs (x, y) across all four quadrants and on both axes.', 'Ubicar y leer pares ordenados (x, y) en los cuatro cuadrantes y sobre ambos ejes.'],
        teach: [
          [
            'The coordinate plane pairs two perpendicular number lines: the horizontal x-axis and the vertical y-axis, crossing at the origin (0, 0). Every location on the plane has a unique address written as an ordered pair (x, y). Starting at (0, 0), the first number x tells you how far right (positive) or left (negative) to travel, and the second number y tells you how far up (positive) or down (negative) to travel — so (3, −2) sits 3 units right and 2 units down.',
            'El plano coordenado cruza dos rectas numéricas perpendiculares: el eje horizontal x y el eje vertical y, que se encuentran en el origen (0, 0). Cada punto del plano tiene una dirección única llamada par ordenado (x, y). Partiendo de (0, 0), el primer número x indica cuánto avanzar a la derecha (positivo) o a la izquierda (negativo), y el segundo número y indica cuánto subir (positivo) o bajar (negativo): así, (3, −2) queda 3 unidades a la derecha y 2 hacia abajo.',
          ],
          [
            'Order is built into the name "ordered pair": (3, −2) and (−2, 3) land in completely different corners of the plane. The two axes divide the plane into four quadrants, numbered counterclockwise from the top right: Quadrant I (+, +), Quadrant II (−, +), Quadrant III (−, −), and Quadrant IV (+, −). Looking at the signs alone tells you which region a point sits in before you even count grid squares — just like reading a map grid.',
            'El orden forma parte del nombre «par ordenado»: (3, −2) y (−2, 3) caen en esquinas completamente distintas del plano. Los dos ejes dividen el plano en cuatro cuadrantes, numerados en sentido antihorario desde arriba a la derecha: Cuadrante I (+, +), Cuadrante II (−, +), Cuadrante III (−, −) y Cuadrante IV (+, −). Con solo mirar los signos ya sabes en qué zona cae el punto antes siquiera de contar cuadros, igual que en un mapa.',
          ],
          [
            'What if one of the coordinates is 0? Then the point lies directly on an axis rather than inside a quadrant. Every point on the horizontal x-axis has zero height above or below the line, so y = 0 — for example (4, 0) or (−2, 0). Every point on the vertical y-axis sits neither left nor right of center, so x = 0 — for example (0, 3). Spotting points where x = 0 or y = 0 will soon help you graph entire lines in seconds.',
            '¿Qué ocurre si una de las coordenadas es 0? Entonces el punto queda directamente sobre un eje, no dentro de un cuadrante. Todo punto sobre el eje horizontal x tiene altura cero, así que y = 0 —por ejemplo (4, 0) o (−2, 0)—. Todo punto sobre el eje vertical y no está ni a la izquierda ni a la derecha del centro, así que x = 0 —por ejemplo (0, 3)—. Reconocer puntos con x = 0 o y = 0 te permitirá muy pronto graficar rectas completas en segundos.',
          ],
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
            'Slope (written m) measures how steep a straight line is and which way it tilts. It compares vertical change to horizontal change: m = rise / run. Given two points (x₁, y₁) and (x₂, y₂) — where the tiny subscripts simply label Point 1 and Point 2 — the slope formula is m = (y₂ − y₁)/(x₂ − x₁). In daily life, a ramp\'s incline, a roof pitch, and earning $15 per hour are all slopes: each tells you how much y changes for every 1 step in x.',
            'La pendiente (escrita m) mide qué tan inclinada está una recta y hacia dónde se inclina. Compara el cambio vertical con el cambio horizontal: m = subida / avance. Dados dos puntos (x₁, y₁) y (x₂, y₂) —donde los subíndices pequeños solo numeran Punto 1 y Punto 2—, la fórmula es m = (y₂ − y₁)/(x₂ − x₁). En la vida diaria, la inclinación de una rampa, un techo y ganar $15 por hora son pendientes: cada una indica cuánto cambia y por cada paso de 1 en x.',
          ],
          [
            'Reading left to right, lines fall into four slope types. Positive slope climbs uphill (m > 0), and negative slope drops downhill (m < 0); the larger |m| is, the steeper the line. Two flat-or-vertical cases are worth grounding in the formula: a horizontal line has zero rise — from (1, 5) to (4, 5), m = (5 − 5)/(4 − 1) = 0/3 = 0 — so its slope is 0. A vertical line has zero run, giving rise/0, and since division by zero is impossible, its slope is undefined.',
            'Leyendo de izquierda a derecha, existen cuatro tipos de pendiente. La positiva sube (m > 0) y la negativa baja (m < 0); cuanto mayor sea |m|, más empinada es la recta. Conviene entender bien los dos casos extremos desde la fórmula: una recta horizontal tiene subida cero —de (1, 5) a (4, 5), m = (5 − 5)/(4 − 1) = 0/3 = 0—, así que su pendiente es 0. Una recta vertical tiene avance cero (subida/0) y, como no se puede dividir entre cero, su pendiente es indefinida.',
          ],
          [
            'A straight line has the exact same slope between any two of its points — that constant steepness is what makes a line straight. It does not matter which point you call Point 1 and which you call Point 2, provided you subtract in the same order on top and bottom: for (1, 2) and (3, 6), (6 − 2)/(3 − 1) = 4/2 = 2, and reversing both gives (2 − 6)/(1 − 3) = (−4)/(−2) = 2 — identical.',
            'Una recta tiene exactamente la misma pendiente entre cualquier par de sus puntos: esa inclinación constante es lo que la hace recta. No importa a qué punto llames Punto 1 y a cuál Punto 2, siempre que restes en el mismo orden arriba y abajo: para (1, 2) y (3, 6), (6 − 2)/(3 − 1) = 4/2 = 2, y al invertir ambos da (2 − 6)/(1 − 3) = (−4)/(−2) = 2, exactamente igual.',
          ],
        ],
        keyPoints: [
          [['Formula (rise over run)', 'Fórmula (subida entre avance)'], ['m = (y₂ − y₁)/(x₂ − x₁) — vertical change on top, horizontal change on the bottom.', 'm = (y₂ − y₁)/(x₂ − x₁): cambio vertical arriba y cambio horizontal abajo.']],
          [['Positive vs negative', 'Positiva vs negativa'], ['Positive rises left-to-right; negative falls left-to-right.', 'La positiva sube de izquierda a derecha; la negativa baja.']],
          [['Zero vs undefined', 'Cero vs indefinida'], ['Horizontal lines have slope 0 (0 / run = 0); vertical lines have undefined slope (rise / 0).', 'Las rectas horizontales tienen pendiente 0 (0 / avance = 0); las verticales, pendiente indefinida (subida / 0).']],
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
      mk({
        id: '4.3', unitId: 'u4', skill: 'slope-intercept',
        title: ['Slope-Intercept Form y = mx + b', 'Forma pendiente-intercepto y = mx + b'],
        objective: ['Read m and b from y = mx + b, graph lines from slope and intercept, and interpret both in context.', 'Leer m y b en y = mx + b, graficar rectas desde pendiente e intercepto e interpretar ambos en contexto.'],
        teach: [
          [
            'Slope-intercept form, y = mx + b, puts a line\'s two defining numbers right where you can read them: m (the number multiplying x) is the slope, and b (the constant term) is the y-intercept — the height where the line crosses the y-axis at (0, b). Why does (0, b) always sit on the line? Substitute x = 0 into y = mx + b and you get y = m(0) + b = b. In a real cost formula like y = 15x + 40 (with x = hours), b = $40 is the flat starting fee before any hours pass, and m = $15 is the hourly rate.',
            'La forma pendiente-intercepto, y = mx + b, deja a simple vista los dos números que definen una recta: m (el número que multiplica a x) es la pendiente y b (el término constante) es el intercepto en y, la altura donde la recta cruza el eje y en (0, b). ¿Por qué (0, b) siempre pertenece a la recta? Al sustituir x = 0 en y = mx + b obtienes y = m(0) + b = b. En una fórmula de costo como y = 15x + 40 (con x = horas), b = $40 es la tarifa fija inicial y m = $15 es la tarifa por hora.',
          ],
          [
            'To graph y = 2x + 1, start by plotting the y-intercept (0, 1) on the y-axis. Then read the slope as stepping instructions from that point: think of 2 as 2/1 ("up 2, right 1") to land on (1, 3) and again on (2, 5). If the slope is negative, like −1 = −1/1, step down 1 and right 1; if it is a fraction like 1/2, step up 1 and right 2. Connect those points with a straight line.',
            'Para graficar y = 2x + 1, empieza ubicando el intercepto en y, (0, 1), sobre el eje y. Luego usa la pendiente como instrucciones de avance desde ese punto: piensa en 2 como 2/1 («sube 2, derecha 1») para llegar a (1, 3) y de nuevo a (2, 5). Si la pendiente es negativa, como −1 = −1/1, baja 1 y avanza 1 a la derecha; si es fracción como 1/2, sube 1 y avanza 2 a la derecha. Une esos puntos con una recta.',
          ],
          [
            'Watch for two compact notations in y = mx + b. First, a subtraction sign belongs to b: rewrite y = 3x − 4 mentally as y = 3x + (−4) so you read b = −4, not 4. Second, when no digit appears in front of x, remember the invisible 1 or −1: in y = x + 2 the slope is m = 1, and in y = −x + 5 the slope is m = −1. Never confuse the constant b with the coefficient of x — m is always attached to x.',
            'Fíjate en dos formas abreviadas muy comunes en y = mx + b. Primero, el signo de resta pertenece a b: lee y = 3x − 4 mentalmente como y = 3x + (−4) para ver que b = −4 y no 4. Segundo, cuando no hay número escrito delante de x, recuerda el 1 o −1 invisible: en y = x + 2 la pendiente es m = 1, y en y = −x + 5 la pendiente es m = −1. Nunca confundas la constante b con el coeficiente de x: m siempre acompaña a x.',
          ],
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
      }),
      mk({
        id: '4.4', unitId: 'u4', skill: 'writing-equations',
        title: ['Writing Equations from Data', 'Escribir ecuaciones desde datos'],
        objective: ['Write y = mx + b from a table or any two points, even when x = 0 is not listed.', 'Escribir y = mx + b desde una tabla o dos puntos cualesquiera, incluso cuando x = 0 no aparece.'],
        teach: [
          [
            'Real situations often hand you a table of data or two measurements and ask for the linear equation y = mx + b that fits them. You always need the same two ingredients: the constant slope m (rate of change) and the y-intercept b (the value of y when x = 0). Look at the pay table (0, 10), (1, 25), (2, 40): each extra hour adds +$15 (so m = 15), and at x = 0 hours the starting amount is $10 (so b = 10), giving y = 15x + 10.',
            'En la práctica, a menudo te dan una tabla de datos o dos mediciones y necesitas hallar la ecuación lineal y = mx + b que las describe. Siempre buscas los mismos dos ingredientes: la pendiente constante m (tasa de cambio) y el intercepto b (el valor de y cuando x = 0). Mira la tabla de pago (0, 10), (1, 25), (2, 40): cada hora extra suma +$15 (m = 15) y en x = 0 horas el monto inicial es $10 (b = 10), lo que da y = 15x + 10.',
          ],
          [
            'Two common variations require one extra step. First, check how much x changes between rows: from (0, 2) to (2, 6), y rises by 4 while x jumps by 2, so always divide rise by run — m = (6 − 2)/(2 − 0) = 4/2 = 2, not 4! Second, when no x = 0 row is given — say you only have (1, 7) and (3, 13) — find the slope first: m = (13 − 7)/(3 − 1) = 6/2 = 3. Then substitute m = 3 and either known point into y = mx + b and solve for b: 7 = 3(1) + b → b = 4, yielding y = 3x + 4.',
            'Dos situaciones frecuentes requieren un paso adicional. Primero, revisa cuánto avanza x entre filas: de (0, 2) a (2, 6), y sube 4 mientras x salta 2, así que divide siempre subida entre avance —m = (6 − 2)/(2 − 0) = 4/2 = 2, ¡no 4!—. Segundo, cuando no aparece la fila x = 0 —por ejemplo, solo tienes (1, 7) y (3, 13)—, calcula primero la pendiente: m = (13 − 7)/(3 − 1) = 6/2 = 3. Luego sustituye m = 3 y cualquiera de los dos puntos en y = mx + b para hallar b: 7 = 3(1) + b → b = 4, lo que da y = 3x + 4.',
          ],
          [
            'When a table includes (0, 0) — or when solving for b gives b = 0, as with (1, 3) and (3, 9) where m = 3 and 3 = 3(1) + b → b = 0 — the line passes straight through the origin and simplifies to y = 3x (a proportional relationship with zero flat fee). Whatever equation you build, test it on a second row or point before finishing: for y = 3x + 4 at (3, 13), 3(3) + 4 = 13 ✓.',
            'Cuando una tabla incluye (0, 0) —o al despejar b resulta b = 0, como con (1, 3) y (3, 9), donde m = 3 y 3 = 3(1) + b → b = 0—, la recta pasa por el origen y se simplifica a y = 3x (una relación proporcional sin tarifa fija). Sea cual sea la ecuación que construyas, compruébala con una segunda fila o punto antes de terminar: en y = 3x + 4 con (3, 13), 3(3) + 4 = 13 ✓.',
          ],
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
            'A system of linear equations asks a single question about two equations at once: what ordered pair (x, y) makes BOTH equations true at the same time? When you graph both lines on one coordinate plane, every point on the first line satisfies the first equation and every point on the second line satisfies the second equation — so the intersection point where the two lines cross is the shared solution.',
            'Un sistema de ecuaciones lineales hace una sola pregunta sobre dos ecuaciones a la vez: ¿qué par ordenado (x, y) hace verdaderas AMBAS ecuaciones al mismo tiempo? Al graficar ambas rectas en un mismo plano, cada punto de la primera recta cumple la primera ecuación y cada punto de la segunda cumple la segunda; por eso, el punto de intersección donde se cruzan es la solución común.',
          ],
          [
            'Two straight lines on a plane have exactly three possible arrangements, and you can predict which one will happen just by comparing their slopes m and y-intercepts b. Lines with different slopes always cross once (one solution). Lines with the same slope and different y-intercepts — like y = 2x + 1 and y = 2x − 3 — are parallel tracks that never meet (no solution). Lines with the exact same slope and same y-intercept lie on top of each other, sharing every point (infinitely many solutions).',
            'Dos rectas en un plano tienen exactamente tres disposiciones posibles, y puedes predecir cuál ocurrirá comparando sus pendientes m y sus interceptos b. Las rectas con pendientes distintas se cruzan una sola vez (una solución). Las rectas con la misma pendiente y distinto intercepto —como y = 2x + 1 e y = 2x − 3— son paralelas y nunca se encuentran (sin solución). Las rectas con igual pendiente e igual intercepto coinciden por completo y comparten todos sus puntos (infinitas soluciones).',
          ],
          [
            'Never trust your eyes alone when reading a crossing from a graph — always substitute the candidate point (x, y) into BOTH original equations. For y = x + 1 and y = −x + 3, testing (1, 2) gives 2 = 1 + 1 ✓ and 2 = −1 + 3 ✓, confirming the solution. Graphing is ideal for seeing the big picture quickly; in the next two lessons, algebra will find exact solutions even when two lines cross between grid corners.',
            'Nunca confíes solo en la vista al leer un cruce en una gráfica: sustituye siempre el punto candidato (x, y) en AMBAS ecuaciones originales. Para y = x + 1 e y = −x + 3, probar (1, 2) da 2 = 1 + 1 ✓ y 2 = −1 + 3 ✓, lo que confirma la solución. Graficar es ideal para ver el panorama general; en las dos lecciones siguientes, el álgebra hallará soluciones exactas incluso cuando el cruce caiga entre líneas de la cuadrícula.',
          ],
        ],
        keyPoints: [
          [['One solution', 'Una solución'], ['Different slopes — the lines cross at one intersection point (x, y).', 'Pendientes distintas: las rectas se cruzan en un único punto (x, y).']],
          [['No solution (parallel)', 'Sin solución (paralelas)'], ['Same slope m, different y-intercept b (e.g., y = 2x + 1 and y = 2x − 3) — they never meet.', 'Misma pendiente m, distinto intercepto b (ej. y = 2x + 1 e y = 2x − 3): nunca se cruzan.']],
          [['Infinitely many solutions', 'Infinitas soluciones'], ['Same slope m and same y-intercept b — both equations draw the exact same line.', 'Misma pendiente m y mismo intercepto b: ambas ecuaciones dibujan la misma recta.']],
          [['Check in BOTH equations', 'Comprueba en AMBAS ecuaciones'], ['A point is a solution of the system only if it satisfies equation 1 AND equation 2.', 'Un punto es solución del sistema solo si cumple la ecuación 1 Y la ecuación 2.']],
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
            'Substitution finds the exact solution of a system using algebra instead of reading a graph. When one equation already has a variable alone — like y = x + 2 — it tells you that y and x + 2 represent the exact same value. Replace y in the other equation (x + y = 8) with (x + 2). That turns a two-variable system into one familiar equation in a single unknown: x + (x + 2) = 8.',
            'La sustitución halla la solución exacta de un sistema usando álgebra en lugar de leer una gráfica. Cuando una ecuación ya tiene una variable despejada —como y = x + 2—, te dice que y y x + 2 representan exactamente el mismo valor. Reemplaza y en la otra ecuación (x + y = 8) por (x + 2): así conviertes un sistema de dos variables en una sola ecuación familiar con una incógnita: x + (x + 2) = 8.',
          ],
          [
            'Solve the single-variable equation first: x + (x + 2) = 8 → 2x + 2 = 8 → 2x = 6 → x = 3. Remember you are not finished yet — a system\'s solution is a pair (x, y)! Substitute x = 3 back into y = x + 2 to get y = 5, so the solution is (3, 5). The exact same steps work when x is isolated instead of y: for x = y + 4 and x + y = 10, substitute (y + 4) for x to get (y + 4) + y = 10 → 2y + 4 = 10 → y = 3, then x = 7. Always wrap the substituted expression in parentheses so coefficients or minus signs distribute to every term.',
            'Resuelve primero esa ecuación de una variable: x + (x + 2) = 8 → 2x + 2 = 8 → 2x = 6 → x = 3. Recuerda que aún no terminas: la solución de un sistema es un par (x, y). Sustituye x = 3 de vuelta en y = x + 2 para hallar y = 5, así que la solución es (3, 5). El mismo proceso sirve cuando x es la despejada: con x = y + 4 y x + y = 10, sustituye x por (y + 4) para obtener (y + 4) + y = 10 → 2y + 4 = 10 → y = 3 y luego x = 7. Encierra siempre entre paréntesis la expresión que sustituyes para que cualquier coeficiente o signo menos se distribuya a todos sus términos.',
          ],
          [
            'Just like multi-step equations, substitution reveals parallel or identical lines cleanly without drawing a graph. In y = −x and x + y = 4, substituting −x for y gives x + (−x) = 4 → 0 = 4, a false statement — proving the two lines are parallel and have no solution. If the variables ever disappear into an always-true statement like 6 = 6, both equations describe the same line (infinitely many solutions).',
            'Igual que en las ecuaciones de varios pasos, la sustitución detecta rectas paralelas o idénticas sin dibujar una gráfica. En y = −x y x + y = 4, sustituir y por −x da x + (−x) = 4 → 0 = 4, una igualdad falsa que demuestra que las rectas son paralelas y no tienen solución. Si las variables desaparecen dejando una igualdad siempre cierta como 6 = 6, ambas ecuaciones describen la misma recta (infinitas soluciones).',
          ],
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
            'Elimination solves a system by lining up like terms and combining the two equations so that one variable drops out. Why are we allowed to add two equations together? In x + y = 10 and x − y = 2, the second equation states that x − y and 2 are equal — so adding x − y to the left of the first equation and 2 to its right adds the exact same amount to both sides! Notice +y and −y add to 0, leaving 2x = 12 → x = 6; substituting 6 into x + y = 10 gives y = 4, so (6, 4).',
            'La eliminación resuelve un sistema alineando términos semejantes y combinando ambas ecuaciones para que una variable desaparezca. ¿Por qué es válido sumar dos ecuaciones? En x + y = 10 y x − y = 2, la segunda ecuación afirma que x − y y 2 son iguales; por eso sumar x − y a la izquierda de la primera ecuación y 2 a su derecha suma exactamente lo mismo en ambos lados. Como +y y −y suman 0, queda 2x = 12 → x = 6; al sustituir 6 en x + y = 10 resulta y = 4, es decir (6, 4).',
          ],
          [
            'If no pair of coefficients are opposites yet, you can create a matching pair by multiplying EVERY term of one equation (including the right-hand side!) by a non-zero number. Take x + y = 4 and 2x + 3y = 9: multiplying the first equation by 2 gives 2x + 2y = 8, and subtracting eliminates 2x (leaving y = 1). Even safer against sign slips: multiply the first equation by −2 to get −2x − 2y = −8, then ADD the two equations so −2x + 2x = 0 and y = 1 directly, giving x = 3.',
            'Si todavía no hay coeficientes opuestos, puedes crear una pareja multiplicando CADA término de una ecuación (¡incluido el lado derecho!) por un número distinto de cero. Mira x + y = 4 y 2x + 3y = 9: multiplicar la primera por 2 da 2x + 2y = 8 y restar elimina 2x (queda y = 1). Aún más seguro contra errores de signo: multiplica la primera por −2 para obtener −2x − 2y = −8 y luego SUMA ambas ecuaciones para que −2x + 2x = 0 y y = 1 directamente, con x = 3.',
          ],
          [
            'Notice how elimination and substitution complement each other — both always produce the exact same solution, so inspect the equations before choosing. When a variable is already alone (like y = 3x − 1), substitution is quickest. When both equations sit in aligned ax + by = c form (like 2x + y = 9 and x − y = 3), elimination avoids messy fractions and solves in two clean lines. Always substitute your final pair (x, y) into BOTH original equations to confirm.',
            'Observa cómo se complementan la eliminación y la sustitución: ambas dan exactamente la misma solución, así que analiza las ecuaciones antes de elegir. Cuando una variable ya está sola (como y = 3x − 1), la sustitución es más rápida. Cuando ambas ecuaciones están alineadas en la forma ax + by = c (como 2x + y = 9 y x − y = 3), la eliminación evita fracciones y resuelve en dos líneas limpias. Comprueba siempre tu par final (x, y) en AMBAS ecuaciones originales.',
          ],
        ],
        keyPoints: [
          [['Align like terms first', 'Alinea términos semejantes'], ['Stack x under x, y under y, = under =, and constants under constants.', 'Coloca x bajo x, y bajo y, = bajo = y constantes bajo constantes.']],
          [['Opposites add to zero', 'Opuestos suman cero'], ['When one variable has opposite coefficients (+2y and −2y), add the equations to eliminate it.', 'Cuando una variable tiene coeficientes opuestos (+2y y −2y), suma las ecuaciones para eliminarla.']],
          [['Scale every term', 'Multiplica cada término'], ['If nothing matches yet, multiply ALL terms of one equation (left AND right sides) to make opposites.', 'Si nada coincide aún, multiplica TODOS los términos de una ecuación (lados izquierdo Y derecho) para crear opuestos.']],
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
            'Whenever a real problem compares two options or asks for two unknown quantities, one equation is not enough — you need two independent facts, which give a system of two equations. Consider comparing two phone plans: Plan A costs y = 30 + 0.10m ($30 flat fee plus $0.10 per minute) and Plan B costs y = 50 + 0.05m ($50 flat fee plus $0.05 per minute). Setting their costs equal finds the break-even point — the exact usage where both plans cost the same.',
            'Cuando un problema real compara dos opciones o pide dos cantidades desconocidas, una sola ecuación no alcanza: necesitas dos datos independientes, que forman un sistema de dos ecuaciones. Piensa en comparar dos planes telefónicos: el Plan A cuesta y = 30 + 0.10m ($30 base más $0.10 por minuto) y el Plan B cuesta y = 50 + 0.05m ($50 base más $0.05 por minuto). Igualar ambos costos halla el punto de equilibrio: el uso exacto donde los dos planes cuestan lo mismo.',
          ],
          [
            'Solving 30 + 0.10m = 50 + 0.05m gives 0.05m = 20 → m = 400 minutes (at which point both plans cost $70). That single number splits the decision cleanly: below 400 minutes, Plan A (lower starting fee) is cheaper; above 400 minutes, Plan B (lower per-minute rate) wins! After any break-even point, the option with the smaller per-unit slope always becomes cheaper at high usage — the exact analysis people use for subscriptions, memberships, and rentals.',
            'Al resolver 30 + 0.10m = 50 + 0.05m obtienes 0.05m = 20 → m = 400 minutos (punto en que ambos planes cuestan $70). Ese único número divide la decisión con claridad: por debajo de 400 minutos gana el Plan A (tarifa inicial más baja); por encima de 400 minutos gana el Plan B (tarifa por minuto más baja). Pasado el equilibrio, la opción con menor tasa por unidad siempre resulta más barata cuando el uso es alto: exactamente así se comparan suscripciones, membresías y alquileres.',
          ],
          [
            'Systems also handle two-item receipts and sum-and-difference puzzles — write one equation per fact. For "two numbers sum to 20 and differ by 4", write x + y = 20 and x − y = 4; adding eliminates y to give 2x = 24 → x = 12 (the larger) and y = 8. For "3 coffees and 2 teas cost $21, and a coffee is $5", write 3c + 2t = 21 and c = 5; substituting c = 5 gives 15 + 2t = 21 → t = $3. Always name both variables clearly and verify your answer against both facts.',
            'Los sistemas también resuelven recibos con dos artículos y acertijos de suma y diferencia: escribe una ecuación por cada dato. Para «dos números suman 20 y difieren en 4», plantea x + y = 20 y x − y = 4; al sumar se elimina y y queda 2x = 24 → x = 12 (el mayor) y y = 8. Para «3 cafés y 2 tés cuestan $21, y un café cuesta $5», escribe 3c + 2t = 21 y c = 5; al sustituir c = 5 queda 15 + 2t = 21 → t = $3. Nombra siempre ambas variables y comprueba tu respuesta con los dos datos.',
          ],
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
            'An exponent simply counts repeated multiplication: x³ means x · x · x (three factors of the base x), and 2⁴ means 2 · 2 · 2 · 2 = 16. Any number or variable written without an exponent has an invisible exponent of 1 (x = x¹, 5 = 5¹). Exponents compress repeated multiplication cleanly — both in algebra and in compound growth, where savings growing by 5% per year multiply by 1.05 each year (after t years, ×1.05ᵗ).',
            'Un exponente simplemente cuenta multiplicaciones repetidas: x³ significa x · x · x (tres factores de la base x) y 2⁴ significa 2 · 2 · 2 · 2 = 16. Cualquier número o variable sin exponente escrito lleva un exponente invisible de 1 (x = x¹, 5 = 5¹). Los exponentes comprimen la multiplicación repetida con claridad, tanto en álgebra como en crecimiento compuesto, donde ahorros que crecen 5% al año se multiplican por 1.05 cada año (tras t años, ×1.05ᵗ).',
          ],
          [
            'You never need to memorize exponent laws blindly — expand a small example to see why each rule works! Product rule (xᵃ · xᵇ = xᵃ⁺ᵇ): x² · x³ = (x·x)·(x·x·x) = x⁵, so multiplying the same base adds the exponents. Power of a power ((xᵃ)ᵇ = xᵃᵇ): (x²)³ = x² · x² · x² = x⁶, three copies of two factors give 2 × 3 = 6, so nested exponents multiply. Quotient rule (xᵃ / xᵇ = xᵃ⁻ᵇ): in x⁷ / x⁴, four pairs of x/x divide to 1, leaving 7 − 4 = 3 factors of x (x³), so dividing same bases subtracts the exponents.',
            'Nunca hace falta memorizar las leyes de exponentes a ciegas: expande un ejemplo pequeño para ver por qué funciona cada regla. Regla del producto (xᵃ · xᵇ = xᵃ⁺ᵇ): x² · x³ = (x·x)·(x·x·x) = x⁵, así que multiplicar bases iguales suma exponentes. Potencia de una potencia ((xᵃ)ᵇ = xᵃᵇ): (x²)³ = x² · x² · x² = x⁶, tres copias de dos factores dan 2 × 3 = 6, así que los exponentes anidados se multiplican. Regla del cociente (xᵃ / xᵇ = xᵃ⁻ᵇ): en x⁷ / x⁴, cuatro parejas x/x se dividen en 1 y dejan 7 − 4 = 3 factores de x (x³), así que dividir bases iguales resta exponentes.',
          ],
          [
            'Notice two details that trip up beginners. First, the product rule keeps the BASE unchanged even for numeric bases: 2³ · 2² = (2·2·2)·(2·2) = 2⁵ = 32 (five factors of 2 — never multiply the bases into 4⁵!). Second, compound growth multiplies rather than adds: $100 growing by 5% each year becomes 100 × 1.05² = 100 × 1.1025 = $110.25 after 2 years, because the second year earns 5% on the first year\'s $5 too.',
            'Fíjate en dos detalles donde muchos se equivocan. Primero, la regla del producto mantiene la BASE igual incluso con bases numéricas: 2³ · 2² = (2·2·2)·(2·2) = 2⁵ = 32 (cinco factores de 2: ¡nunca multipliques las bases para sacar 4⁵!). Segundo, el crecimiento compuesto multiplica en vez de sumar: $100 que crecen 5% anual se convierten en 100 × 1.05² = 100 × 1.1025 = $110.25 tras 2 años, porque el segundo año también gana 5% sobre los $5 del primer año.',
          ],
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
            'A polynomial is an expression built by adding or subtracting terms with whole-number powers of a variable — named by how many terms it has: a monomial has 1 term (4x), a binomial has 2 (x + 3), and a trinomial has 3 (x² + 5x + 6). Adding polynomials simply combines like terms: (3x + 2) + (x + 5) = 4x + 7. Subtracting polynomials has one vital first step: distribute the minus sign (an invisible −1) to EVERY term inside the second parentheses, so (5x + 4) − (2x + 1) becomes 5x + 4 − 2x − 1 = 3x + 3.',
            'Un polinomio es una expresión formada al sumar o restar términos con potencias enteras no negativas de una variable; su nombre cuenta cuántos términos tiene: un monomio tiene 1 (4x), un binomio tiene 2 (x + 3) y un trinomio tiene 3 (x² + 5x + 6). Sumar polinomios consiste en combinar términos semejantes: (3x + 2) + (x + 5) = 4x + 7. Restar polinomios exige un primer paso crucial: distribuir el signo menos (un −1 invisible) a CADA término dentro del segundo paréntesis, así (5x + 4) − (2x + 1) pasa a 5x + 4 − 2x − 1 = 3x + 3.',
          ],
          [
            'When multiplying polynomials, keep adding and multiplying sharply separate: x + x = 2x, whereas x · x = x². For a monomial times a binomial, distribute once: x(x + 4) = x·x + x·4 = x² + 4x. For two binomials such as (x + 2)(x + 3), use the distributive property twice — every term in the first binomial multiplies every term in the second: x(x + 3) + 2(x + 3) = x² + 3x + 2x + 6 = x² + 5x + 6. On the reference rectangle with sides x + 2 and x + 3, those four products are literally the four regions of area.',
            'Al multiplicar polinomios, distingue con claridad sumar de multiplicar: x + x = 2x, mientras que x · x = x². Para un monomio por un binomio, distribuye una vez: x(x + 4) = x·x + x·4 = x² + 4x. Para dos binomios como (x + 2)(x + 3), aplica la propiedad distributiva dos veces —cada término del primer binomio multiplica a cada término del segundo—: x(x + 3) + 2(x + 3) = x² + 3x + 2x + 6 = x² + 5x + 6. En el rectángulo de referencia con lados x + 2 y x + 3, esos cuatro productos son literalmente las cuatro áreas.',
          ],
          [
            'After distributing two binomials, check the two middle x-terms — they are like terms and combine cleanly. Sometimes they are exact opposites and add to zero! Multiply (x − 3)(x + 3): distributing gives x² + 3x − 3x − 9, and +3x − 3x = 0, leaving x² − 9. (The acronym FOIL — First, Outer, Inner, Last — is a quick checklist for 2-by-2 binomials, while the distributive property and area model explain why it works and scale to any size polynomial.)',
            'Después de distribuir dos binomios, revisa los dos términos centrales en x: son semejantes y se combinan. ¡A veces son opuestos exactos y suman cero! Multiplica (x − 3)(x + 3): al distribuir obtienes x² + 3x − 3x − 9, y como +3x − 3x = 0, queda x² − 9. (El acrónimo FOIL —Primero, Externo, Interno, Último— sirve como recordatorio rápido para binomios de 2 por 2, pero la propiedad distributiva y el modelo de área explican por qué funciona y sirven para polinomios de cualquier tamaño.)',
          ],
        ],
        keyPoints: [
          [['Add polynomials', 'Sumar polinomios'], ['Combine like terms; exponents stay unchanged ((3x + 2) + (x + 5) = 4x + 7).', 'Combina términos semejantes; los exponentes no cambian ((3x + 2) + (x + 5) = 4x + 7).']],
          [['Subtract polynomials', 'Restar polinomios'], ['Distribute −1 to EVERY term in the second parentheses before combining.', 'Distribuye −1 a CADA término del segundo paréntesis antes de combinar.']],
          [['Double distribution / area', 'Doble distribución / área'], ['Every term in the first factor multiplies every term in the second, producing 4 regions for two binomials.', 'Cada término del primer factor multiplica a cada término del segundo, formando 4 áreas en dos binomios.']],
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
            'Factoring is the exact reverse of the distributive property: instead of multiplying out parentheses, you rewrite a sum as a product of factors. Always start by looking for the greatest common factor (GCF) — the largest factor that divides evenly into every term. In 6x + 9, both 6x and 9 are divisible by 3, so factor 3 out front and divide each term by 3 to see what stays inside: 3(2x + 3).',
            'Factorizar es exactamente la operación inversa de la propiedad distributiva: en vez de eliminar paréntesis multiplicando, reescribes una suma como un producto de factores. Empieza siempre buscando el máximo común divisor (MCD): el mayor factor que divide de forma exacta a todos los términos. En 6x + 9, tanto 6x como 9 son divisibles entre 3, así que extrae el 3 al frente y divide cada término entre 3 para ver qué queda dentro: 3(2x + 3).',
          ],
          [
            'Build the GCF in two steps: numbers first, variables second. For the numeric part, find the largest integer dividing every coefficient (for 12 and 18, the common divisors are 1, 2, 3, and 6, so the GCF is 6). For the variable part, check whether EVERY term contains the variable — if so, take its lowest exponent across all terms. In 5x² + 10x, the coefficients share 5 and both terms share x (lowest power x¹), so the GCF is 5x, giving 5x(x + 2).',
            'Construye el MCD en dos pasos: primero los números y luego las variables. Para la parte numérica, busca el mayor entero que divida a cada coeficiente (para 12 y 18, los divisores comunes son 1, 2, 3 y 6, así que el MCD es 6). Para la variable, revisa si TODOS los términos la contienen; si es así, toma el menor exponente que aparezca. En 5x² + 10x, los coeficientes comparten 5 y ambos términos tienen x (menor potencia x¹), por lo que el MCD es 5x, dando 5x(x + 2).',
          ],
          [
            'Watch carefully when the GCF equals an entire term, as in 4x² + 2x. Here the GCF is 2x: dividing 4x² ÷ 2x leaves 2x, and dividing 2x ÷ 2x leaves 1 (not 0!), so 4x² + 2x = 2x(2x + 1). Because factoring undoes distribution, checking is effortless — redistribute your answer back out: 2x · 2x + 2x · 1 = 4x² + 2x ✓. If multiplying back does not recreate every original term, something inside the parentheses needs fixing.',
            'Presta atención cuando el MCD coincide por completo con uno de los términos, como en 4x² + 2x. Aquí el MCD es 2x: al dividir 4x² ÷ 2x queda 2x, y al dividir 2x ÷ 2x queda 1 (¡no 0!), así que 4x² + 2x = 2x(2x + 1). Como factorizar deshace la distribución, comprobar es rapidísimo: vuelve a distribuir tu respuesta —2x · 2x + 2x · 1 = 4x² + 2x ✓—. Si al multiplicar de vuelta no recuperas exactamente la expresión original, falta un término o un 1 dentro del paréntesis.',
          ],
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
            'Look at what happens when you expand (x + p)(x + q) using the distributive property: you get x² + qx + px + pq = x² + (p + q)x + pq. The constant term c is the PRODUCT of p and q, and the middle coefficient b is their SUM! Factoring a simple trinomial x² + bx + c simply reverses that pattern: find two integers that multiply to c and add to b. For x² + 5x + 6, 2 × 3 = 6 and 2 + 3 = 5, so x² + 5x + 6 = (x + 2)(x + 3).',
            'Mira lo que ocurre al expandir (x + p)(x + q) con la propiedad distributiva: obtienes x² + qx + px + pq = x² + (p + q)x + pq. El término constante c es el PRODUCTO de p y q, y el coeficiente central b es su SUMA. Factorizar un trinomio simple x² + bx + c invierte exactamente ese patrón: busca dos enteros que al multiplicarse den c y al sumarse den b. En x² + 5x + 6, 2 × 3 = 6 y 2 + 3 = 5, así que x² + 5x + 6 = (x + 2)(x + 3).',
          ],
          [
            'Let the signs of c and b guide you before testing numbers. When c is positive and b is positive (x² + 7x + 10), both integers are positive: 2 and 5 give (x + 2)(x + 5). When c is positive and b is negative (x² − 5x + 6), a positive product with a negative sum means BOTH integers are negative: −2 × (−3) = 6 and −2 + (−3) = −5, giving (x − 2)(x − 3). When c is negative (x² + x − 6), the two integers have OPPOSITE signs — their sizes subtract to |b| and the larger one takes b\'s sign: +3 and −2 give 3 × (−2) = −6 and 3 + (−2) = +1, so (x + 3)(x − 2).',
            'Deja que los signos de c y b te guíen antes de probar números. Si c es positivo y b es positivo (x² + 7x + 10), ambos enteros son positivos: 2 y 5 dan (x + 2)(x + 5). Si c es positivo y b es negativo (x² − 5x + 6), un producto positivo con suma negativa significa que AMBOS enteros son negativos: −2 × (−3) = 6 y −2 + (−3) = −5, dando (x − 2)(x − 3). Si c es negativo (x² + x − 6), los dos enteros tienen signos OPUESTOS: sus tamaños se restan para dar |b| y el mayor toma el signo de b: +3 y −2 cumplen 3 × (−2) = −6 y 3 + (−2) = +1, así que queda (x + 3)(x − 2).',
          ],
          [
            'To avoid guessing randomly, list factor pairs of |c| in order starting from 1. For x² + 8x + 12, list 1 × 12 (sum 13), 2 × 6 (sum 8 ✓), 3 × 4 (sum 7) — the winner jumps right out as (x + 2)(x + 6). Finish every problem by expanding your two binomials back out with the distributive property to verify all three terms and their signs: (x + 4)(x − 1) = x² − x + 4x − 4 = x² + 3x − 4 ✓.',
            'Para no adivinar al azar, enumera en orden los pares de factores de |c| empezando por 1. Para x² + 8x + 12, lista 1 × 12 (suma 13), 2 × 6 (suma 8 ✓), 3 × 4 (suma 7): el par ganador salta a la vista como (x + 2)(x + 6). Termina siempre expandiendo tus dos binomios con la propiedad distributiva para confirmar los tres términos y sus signos: (x + 4)(x − 1) = x² − x + 4x − 4 = x² + 3x − 4 ✓.',
          ],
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
