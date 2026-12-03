import { L, type Lesson } from '../../types'
import type { Part1Lesson } from './index'

/* Part 1 units 3–4 in the new format: worked examples, figure and game config, laid over the curriculum files by id
   (see index.ts). Lesson text, Learn step and quiz stay in the curriculum files. Lessons here: 4.3 (pilot); the retrofit adds the rest. */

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

export const U3_4: Record<string, Part1Lesson> = {
  '4.3': { examples: SLOPE_INTERCEPT, figure: SLOPE_INTERCEPT_FIGURE },
}
