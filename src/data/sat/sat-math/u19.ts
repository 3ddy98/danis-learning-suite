// Unit 19 (SAT Geometry & Trigonometry): Lines, Angles, Triangles & Similarity (lessons 19.1–19.4).
import { L, type Example, type HistoryNote, type Lesson, type Question, type Scene, type Unit } from '../../../types'
import type { Rand } from '../../../assessmentLogic'
import { quiz } from '../part2/kit'
import { int, make, n, term } from '../practiceKit'

/* ---------- Shared helpers ---------- */
type PlaneScene = Extract<Scene, { kind: 'plane' }>
type PlaneMore = Omit<PlaneScene, 'kind' | 'x' | 'y'>

const no = (doEn: string, doEs: string, whyEn: string, whyEs: string) => ({
  do: L(doEn, doEs),
  why: L(whyEn, whyEs),
})
const plane = (x: [number, number], y: [number, number], more: PlaneMore = {}): Scene => ({ kind: 'plane', x, y, ...more })
const pickOf = <T>(rand: Rand, xs: readonly T[]): T => xs[int(rand, 0, xs.length - 1)]

const note = (
  era: [string, string],
  title: [string, string],
  figure: [string, string],
  story: [string, string],
  termWord: [string, string],
  roots: [string, string],
  funFact: [string, string],
): HistoryNote => ({
  era: L(...era),
  title: L(...title),
  figure: L(...figure),
  story: L(...story),
  wordOrigin: { term: L(...termWord), roots: L(...roots) },
  funFact: L(...funFact),
})

/* ---------- 19.1 Worked examples, figure & interactive game ---------- */
const PAR_BASE: PlaneMore['segments'] = [
  { from: [-4, 2], to: [4, 2], tone: 'accent' },
  { from: [-4, -2], to: [4, -2], tone: 'accent' },
  { from: [-2, -4], to: [2, 4], tone: 'accent2' },
]

const P191_ALT = (solved = false): Scene => plane([-5, 5], [-5, 5], {
  segments: PAR_BASE,
  points: solved
    ? [{ x: 1, y: 2, label: '60°', tone: 'good' }, { x: -1, y: -2, label: '60°', tone: 'good' }]
    : [{ x: 1, y: 2, label: '4x − 12', tone: 'accent' }, { x: -1, y: -2, label: '2x + 24', tone: 'accent2' }],
  label: L('Two parallel lines cut by a transversal with alternate interior angles.', 'Dos rectas paralelas cortadas por una transversal con ángulos alternos internos.'),
})

const P191_COINT = (solved = false): Scene => plane([-5, 5], [-5, 5], {
  segments: PAR_BASE,
  points: solved
    ? [{ x: 1, y: 2, label: '85°', tone: 'accent' }, { x: -1, y: -2, label: '95°', tone: 'good' }]
    : [{ x: 1, y: 2, label: '5x − 15', tone: 'accent' }, { x: -1, y: -2, label: '3x + 35', tone: 'accent2' }],
  label: L('Two parallel lines cut by a transversal showing co-interior angles summing to 180°.', 'Dos rectas paralelas cortadas por una transversal mostrando ángulos colaterales internos que suman 180°.'),
})

const P191_BEND = (aux = false, solved = false): Scene => plane([-4, 4], [-4, 4], {
  segments: [
    { from: [-3.5, 3], to: [3.5, 3], tone: 'accent' },
    { from: [-3.5, -3], to: [3.5, -3], tone: 'accent' },
    { from: [-2, 3], to: [1, 0], tone: 'accent2' },
    { from: [1, 0], to: [-2, -3], tone: 'accent2' },
    ...(aux ? [{ from: [-3.5, 0] as [number, number], to: [3.5, 0] as [number, number], tone: 'good' as const }] : []),
  ],
  points: [
    { x: -2, y: 3, label: '38°', tone: 'accent' },
    { x: -2, y: -3, label: '47°', tone: 'accent' },
    { x: 1, y: 0, label: solved ? 'w = 85°' : aux ? '38° + 47°' : 'w', tone: solved ? 'good' : 'accent2' },
  ],
  label: L('Two parallel lines with a bent transversal and an auxiliary parallel line through the bend.', 'Dos rectas paralelas con una transversal quebrada y una recta paralela auxiliar por el vértice.'),
})

const EX191: Example[] = [
  {
    title: L('Alternate interior angles: (4x − 12)° and (2x + 24)°', 'Ángulos alternos internos: (4x − 12)° y (2x + 24)°'),
    start: '4x − 12 = 2x + 24',
    scene: P191_ALT(false),
    steps: [
      {
        op: 'both', do: L('Subtract 2x from both sides', 'Resta 2x a ambos lados'), sym: '−2x', focus: '2x', math: '2x − 12 = 24',
        why: L('Alternate interior angles between parallel lines are equal; collecting x on the left removes 2x from the right.', 'Los ángulos alternos internos entre paralelas son iguales; reunir x a la izquierda quita 2x de la derecha.'),
        alts: [
          no('Add the expressions to 180', 'Suma las expresiones a 180', 'Alternate interior angles are equal, not supplementary, so set them equal.', 'Los ángulos alternos internos son iguales, no suplementarios, así que iguala ambos.'),
          no('Add 2x to both sides', 'Suma 2x a ambos lados', 'Adding 2x gives 6x − 12 = 4x + 24 and does not eliminate x on the right.', 'Sumar 2x da 6x − 12 = 4x + 24 y no elimina x de la derecha.'),
        ],
      },
      {
        op: 'both', do: L('Add 12 to both sides', 'Suma 12 a ambos lados'), sym: '+12', focus: '− 12', math: '2x = 36',
        why: L('Adding 12 undoes − 12 and isolates 2x.', 'Sumar 12 deshace − 12 y aísla 2x.'),
        alts: [
          no('Subtract 12 from both sides', 'Resta 12 a ambos lados', 'Subtracting 12 gives 2x − 24 = 12 instead of canceling − 12.', 'Restar 12 da 2x − 24 = 12 en vez de cancelar − 12.'),
          no('Divide by 2 first', 'Divide entre 2 primero', 'Allowed, giving x − 6 = 12, though adding 12 first keeps the constant cleared immediately.', 'Se puede, dando x − 6 = 12, aunque sumar 12 primero despeja la constante de inmediato.'),
        ],
      },
      {
        op: 'both', do: L('Divide both sides by 2', 'Divide ambos lados entre 2'), sym: '÷2', focus: '2x', math: 'x = 18',
        why: L('Dividing by 2 undoes multiplying by 2.', 'Dividir entre 2 deshace la multiplicación por 2.'),
        alts: [
          no('Multiply both sides by 2', 'Multiplica ambos lados por 2', 'Multiplying gives 4x = 72 instead of isolating x.', 'Multiplicar da 4x = 72 en vez de aislar x.'),
          no('Stop here for the angle', 'Detente aquí para el ángulo', '18 is the value of x, not the angle measure; substitute x = 18 next.', '18 es el valor de x, no la medida del ángulo; sustituye x = 18 a continuación.'),
        ],
      },
      {
        op: 'substitute', do: L('Substitute x = 18 into 4x − 12', 'Sustituye x = 18 en 4x − 12'), focus: '18', math: '4(18) − 12 = 60',
        why: L('4 × 18 = 72 and 72 − 12 = 60, so each angle measures 60°.', '4 × 18 = 72 y 72 − 12 = 60, así que cada ángulo mide 60°.'),
        scene: P191_ALT(true),
        alts: [
          no('Compute 180 − 18', 'Calcula 180 − 18', '18 is x, not an angle in degrees; plug x = 18 into 4x − 12 first.', '18 es x, no un ángulo en grados; pon x = 18 en 4x − 12 primero.'),
          no('Compute 4(18) + 12', 'Calcula 4(18) + 12', 'The angle expression is 4x − 12, so subtract 12 instead of adding.', 'La expresión del ángulo es 4x − 12, así que resta 12 en lugar de sumar.'),
        ],
      },
    ],
    check: { math: '4(18) − 12 = 2(18) + 24', why: L('Both sides equal 60, confirming both alternate interior angles are 60°.', 'Ambos lados valen 60, confirmando que ambos ángulos alternos internos miden 60°.') },
    answer: L('x = 18, angle = 60°', 'x = 18, ángulo = 60°'),
  },
  {
    title: L('Co-interior angles: find the larger of (5x − 15)° and (3x + 35)°', 'Ángulos colaterales internos: halla el mayor de (5x − 15)° y (3x + 35)°'),
    start: '(5x − 15) + (3x + 35) = 180',
    scene: P191_COINT(false),
    steps: [
      {
        op: 'combine', do: L('Combine like terms on the left', 'Combina términos semejantes a la izquierda'), focus: '(5x − 15) + (3x + 35)', math: '8x + 20 = 180',
        why: L('Co-interior angles sum to 180°; combining 5x + 3x = 8x and −15 + 35 = 20 simplifies the left side.', 'Los ángulos colaterales internos suman 180°; combinar 5x + 3x = 8x y −15 + 35 = 20 simplifica la izquierda.'),
        alts: [
          no('Set 5x − 15 = 3x + 35', 'Iguala 5x − 15 = 3x + 35', 'Co-interior angles form a C-pattern and are supplementary (sum 180°), not equal.', 'Los ángulos colaterales internos forman una C y son suplementarios (suman 180°), no iguales.'),
          no('Combine constants as 15 + 35 = 50', 'Combina constantes como 15 + 35 = 50', 'Keep the minus sign on −15: −15 + 35 = 20, not 50.', 'Conserva el signo menos en −15: −15 + 35 = 20, no 50.'),
        ],
      },
      {
        op: 'both', do: L('Subtract 20 from both sides', 'Resta 20 a ambos lados'), sym: '−20', focus: '+ 20', math: '8x = 160',
        why: L('Subtracting 20 undoes + 20 and leaves 8x alone.', 'Restar 20 deshace + 20 y deja solo a 8x.'),
        alts: [
          no('Add 20 to both sides', 'Suma 20 a ambos lados', 'Adding 20 gives 8x + 40 = 200 instead of clearing + 20.', 'Sumar 20 da 8x + 40 = 200 en vez de quitar + 20.'),
          no('Divide by 8 first', 'Divide entre 8 primero', '20 is not divisible by 8, so dividing first introduces fractions (20/8 = 2.5).', '20 no es divisible entre 8, así que dividir primero produce fracciones (20/8 = 2.5).'),
        ],
      },
      {
        op: 'both', do: L('Divide both sides by 8', 'Divide ambos lados entre 8'), sym: '÷8', focus: '8x', math: 'x = 20',
        why: L('160 ÷ 8 = 20 isolates x.', '160 ÷ 8 = 20 aísla x.'),
        alts: [
          no('Subtract 8 from both sides', 'Resta 8 a ambos lados', '8 multiplies x, so divide by 8 rather than subtracting.', '8 multiplica a x, así que divide entre 8 en lugar de restar.'),
          no('Answer 20° right away', 'Responde 20° de inmediato', 'The question asks for the larger angle, not x; evaluate both expressions next.', 'La pregunta pide el ángulo mayor, no x; evalúa ambas expresiones a continuación.'),
        ],
      },
      {
        op: 'substitute', do: L('Evaluate both angles at x = 20', 'Evalúa ambos ángulos en x = 20'), focus: '20', math: '5(20) − 15 = 85, 3(20) + 35 = 95',
        why: L('The two angles are 85° and 95°, so the larger angle is 95°.', 'Los dos ángulos miden 85° y 95°, así que el ángulo mayor es 95°.'),
        scene: P191_COINT(true),
        alts: [
          no('Pick 5x − 15 because 5 > 3', 'Elige 5x − 15 porque 5 > 3', 'A bigger coefficient does not guarantee a larger angle: 85° < 95°.', 'Un coeficiente mayor no garantiza un ángulo mayor: 85° < 95°.'),
          no('Compute 180 − 20 = 160', 'Calcula 180 − 20 = 160', '20 is x, not one of the angles; plug x = 20 into each expression first.', '20 es x, no uno de los ángulos; sustituye x = 20 en cada expresión primero.'),
        ],
      },
    ],
    check: { math: '85 + 95 = 180', why: L('85° + 95° = 180°, confirming the co-interior angles are supplementary.', '85° + 95° = 180°, confirmando que los ángulos colaterales internos son suplementarios.') },
    answer: L('95°', '95°'),
  },
  {
    title: L('Crooked transversal between parallel lines: find bend angle w', 'Transversal quebrada entre paralelas: halla el ángulo w del quiebre'),
    start: 'a = 38, b = 47',
    scene: P191_BEND(false, false),
    steps: [
      {
        op: 'rewrite', do: L('Draw a parallel line through the bend so w = a + b', 'Traza una paralela por el vértice para escribir w = a + b'), focus: 'a = 38', math: 'w = 38 + b',
        why: L('An auxiliary parallel line splits w into upper angle a = 38° (alternate interior with the top line) and lower angle b.', 'Una recta paralela auxiliar divide w en el ángulo superior a = 38° (alterno interno con la recta superior) y el inferior b.'),
        scene: P191_BEND(true, false),
        alts: [
          no('Subtract 47 − 38', 'Resta 47 − 38', 'Both alternate interior parts sit inside the bend w, so they add together rather than subtract.', 'Ambas partes alternas internas quedan dentro de w, así que se suman en vez de restarse.'),
          no('Set w = 180 − 38 − 47', 'Plantea w = 180 − 38 − 47', 'The bend does not form a closed triangle with 38° and 47°; those two angles equal the two halves of w.', 'El quiebre no cierra un triángulo con 38° y 47°; esos dos ángulos igualan las dos partes de w.'),
        ],
      },
      {
        op: 'substitute', do: L('Substitute b = 47 from the lower alternate interior angle', 'Sustituye b = 47 del ángulo alterno interno inferior'), focus: 'b', math: 'w = 38 + 47',
        why: L('The auxiliary line is also parallel to the bottom line, so the lower part b equals 47°.', 'La recta auxiliar también es paralela a la inferior, así que la parte inferior b vale 47°.'),
        alts: [
          no('Use 180 − 47 = 133 for b', 'Usa 180 − 47 = 133 para b', 'Angle b and 47° are alternate interior (Z-pattern), so they are equal, not supplementary.', 'El ángulo b y 47° son alternos internos (patrón Z), así que son iguales, no suplementarios.'),
          no('Double 38 instead of using 47', 'Duplica 38 en vez de usar 47', 'The two segments meet the parallel lines at different angles, 38° and 47°.', 'Los dos segmentos cortan las paralelas con ángulos distintos, 38° y 47°.'),
        ],
      },
      {
        op: 'evaluate', do: L('Add 38 + 47', 'Suma 38 + 47'), focus: '38 + 47', math: 'w = 85',
        why: L('38 + 47 = 85 gives the exact interior bend angle.', '38 + 47 = 85 da el ángulo exacto del quiebre.'),
        scene: P191_BEND(true, true),
        alts: [
          no('Subtract 85 from 180', 'Resta 85 a 180', 'w is the sum 38° + 47° = 85° directly; 95° would be the reflex supplement, not w.', 'w es directamente la suma 38° + 47° = 85°; 95° sería su suplemento, no w.'),
          no('Drop the carry and write 75', 'Olvida la llevada y escribe 75', '30 + 40 = 70 and 8 + 7 = 15, so 70 + 15 = 85.', '30 + 40 = 70 y 8 + 7 = 15, así que 70 + 15 = 85.'),
        ],
      },
    ],
    check: { math: '38 + 47 = 85', why: L('The upper part 38° and lower part 47° add to 85°.', 'La parte superior de 38° y la inferior de 47° suman 85°.') },
    answer: L('w = 85°', 'w = 85°'),
  },
]

const FIG191: Lesson['figure'] = {
  scene: plane([-5, 5], [-5, 5], {
    segments: PAR_BASE,
    points: [
      { x: 1, y: 2, label: '60°', tone: 'accent' },
      { x: -1, y: 2, label: '120°', tone: 'accent2' },
      { x: -1, y: -2, label: '60°', tone: 'accent' },
      { x: 1, y: -2, label: '120°', tone: 'accent2' },
    ],
    label: L('Parallel lines cut by a transversal showing only two angle measures: 60° and 120°.', 'Rectas paralelas cortadas por una transversal mostrando solo dos medidas: 60° y 120°.'),
  }),
  caption: L('A transversal across parallel lines creates 8 angles, but only 2 measures appear: here 60° (all acute angles) and 120° (all obtuse angles), with 60° + 120° = 180°.', 'Una transversal sobre rectas paralelas forma 8 ángulos, pero solo aparecen 2 medidas: aquí 60° (todos los agudos) y 120° (todos los obtusos), con 60° + 120° = 180°.'),
}

const GAME191: Example = {
  title: L('Solve co-interior angles x + 2(2x + 15) = 180', 'Resuelve ángulos colaterales x + 2(2x + 15) = 180'),
  start: 'x + 2(2x + 15) = 180',
  scene: plane([-5, 5], [-5, 5], {
    segments: PAR_BASE,
    points: [{ x: 1, y: 2, label: 'x°', tone: 'accent' }, { x: -1, y: -2, label: '2(2x + 15)°', tone: 'accent2' }],
  }),
  steps: [
    {
      op: 'distribute', do: L('Distribute 2 across (2x + 15)', 'Distribuye 2 sobre (2x + 15)'), focus: '2(2x + 15)', parts: ['x', '2(2x + 15)', '180'], math: 'x + 4x + 30 = 180',
      why: L('Clear the parentheses first: 2(2x) = 4x and 2(15) = 30.', 'Elimina primero los paréntesis: 2(2x) = 4x y 2(15) = 30.'),
      alts: [
        no('Combine x first', 'Combina x primero', 'Do not combine x with the 2x inside parentheses until you multiply by 2.', 'No combines x con el 2x dentro del paréntesis hasta multiplicar por 2.'),
        no('Subtract 180 first', 'Resta 180 primero', 'Moving 180 makes the right side 0 without opening the parentheses.', 'Pasar 180 deja 0 a la derecha sin abrir los paréntesis.'),
      ],
    },
    {
      op: 'combine', do: L('Combine x + 4x', 'Combina x + 4x'), focus: 'x + 4x', parts: ['x + 4x', '+ 30', '180'], math: '5x + 30 = 180',
      why: L('1x + 4x = 5x simplifies the left side to a two-step equation.', '1x + 4x = 5x simplifica el lado izquierdo a una ecuación de dos pasos.'),
      alts: [
        no('Subtract 30 before combining x-terms', 'Resta 30 antes de combinar términos en x', 'Combine x + 4x = 5x first so only one x-term remains.', 'Combina primero x + 4x = 5x para que quede un solo término en x.'),
        no('Move 180 to the left', 'Pasa 180 a la izquierda', 'Keep constants on the right while combining like terms on the left.', 'Mantén las constantes a la derecha mientras combinas términos semejantes a la izquierda.'),
      ],
    },
    {
      op: 'both', do: L('Subtract 30 from both sides', 'Resta 30 a ambos lados'), sym: '−30', focus: '+ 30', parts: ['5x', '+ 30', '180'], math: '5 · x = 150',
      why: L('Subtracting 30 undoes + 30 and isolates the x-term.', 'Restar 30 deshace + 30 y aísla el término en x.'),
      alts: [
        no('Divide by 5 first', 'Divide entre 5 primero', 'Subtract 30 first so you divide only one number on the right.', 'Resta 30 primero para dividir un solo número en la derecha.'),
        no('Subtract 180 from both sides', 'Resta 180 a ambos lados', 'Subtracting 180 leaves 5x − 150 = 0 instead of isolating 5x.', 'Restar 180 deja 5x − 150 = 0 en vez de aislar 5x.'),
      ],
    },
    {
      op: 'both', do: L('Divide both sides by 5', 'Divide ambos lados entre 5'), sym: '÷5', focus: '5', parts: ['5', 'x', '150'], math: 'x = 30',
      why: L('150 ÷ 5 = 30, so the two co-interior angles measure 30° and 150°.', '150 ÷ 5 = 30, así que los dos ángulos colaterales miden 30° y 150°.'),
      scene: plane([-5, 5], [-5, 5], {
        segments: PAR_BASE,
        points: [{ x: 1, y: 2, label: '30°', tone: 'good' }, { x: -1, y: -2, label: '150°', tone: 'good' }],
      }),
      alts: [
        no('Move x instead of dividing by 5', 'Mueve x en vez de dividir entre 5', 'We want x alone on the left; divide both sides by its coefficient 5.', 'Queremos dejar x sola a la izquierda; divide ambos lados entre su coeficiente 5.'),
        no('Divide by 150', 'Divide entre 150', 'Dividing by 150 gives x/30 = 1 instead of solving for x.', 'Dividir entre 150 da x/30 = 1 en vez de despejar x.'),
      ],
    },
  ],
  check: { math: '30 + 2(2(30) + 15) = 180', why: L('30 + 2(75) = 30 + 150 = 180, confirming angles 30° and 150°.', '30 + 2(75) = 30 + 150 = 180, confirmando ángulos de 30° y 150°.') },
  answer: L('x = 30 (angles 30° and 150°)', 'x = 30 (ángulos de 30° y 150°)'),
}

/* ---------- 19.2 Worked examples, figure & interactive game ---------- */
const TRI_EXT = (aLab: string, cLab: string, extLab: string, tone: 'accent' | 'good' = 'accent'): Scene => plane([-1, 7], [-1, 5], {
  segments: [
    { from: [0, 0], to: [4, 0], tone: 'accent' },
    { from: [0, 0], to: [1, 3.5], tone: 'accent' },
    { from: [1, 3.5], to: [4, 0], tone: 'accent' },
    { from: [4, 0], to: [6.5, 0], tone: 'accent2' },
  ],
  points: [
    { x: 0, y: 0, label: aLab, tone },
    { x: 1, y: 3.5, label: cLab, tone },
    { x: 4, y: 0, label: extLab, tone: 'accent2' },
  ],
  label: L('Triangle with extended base ray illustrating the Exterior Angle Theorem.', 'Triángulo con base prolongada que ilustra el teorema del ángulo exterior.'),
})

const ISO_TRI = (vLab: string, bLab: string, extLab: string): Scene => plane([-1, 7], [-1, 5], {
  segments: [
    { from: [0, 0], to: [4, 0], tone: 'accent' },
    { from: [0, 0], to: [2, 4], tone: 'good' },
    { from: [4, 0], to: [2, 4], tone: 'good' },
    { from: [4, 0], to: [6.5, 0], tone: 'accent2' },
  ],
  points: [
    { x: 2, y: 4, label: vLab, tone: 'accent' },
    { x: 0, y: 0, label: bLab, tone: 'good' },
    { x: 4, y: 0, label: extLab, tone: 'accent2' },
  ],
  label: L('Isosceles triangle with two equal legs, equal base angles, and an exterior angle.', 'Triángulo isósceles con dos lados iguales, ángulos base iguales y un ángulo exterior.'),
})

const EX192: Example[] = [
  {
    title: L('Exterior angle 115° with remote angles (2x + 15)° and (x + 25)°', 'Ángulo exterior de 115° con remotos (2x + 15)° y (x + 25)°'),
    start: '(2x + 15) + (x + 25) = 115',
    scene: TRI_EXT('2x + 15', 'x + 25', '115°'),
    steps: [
      {
        op: 'combine', do: L('Combine like terms on the left', 'Combina términos semejantes a la izquierda'), focus: '(2x + 15) + (x + 25)', math: '3x + 40 = 115',
        why: L('By the Exterior Angle Theorem, the sum of the two remote interior angles equals the exterior angle 115°.', 'Por el teorema del ángulo exterior, la suma de los dos ángulos interiores no adyacentes iguala al exterior 115°.'),
        alts: [
          no('Set the sum equal to 180', 'Iguala la suma a 180', 'Only all 3 interior angles sum to 180°; the two remote angles sum to the exterior angle 115°.', 'Solo los 3 ángulos interiores suman 180°; los dos remotos suman el exterior 115°.'),
          no('Set 2x + 15 = x + 25', 'Iguala 2x + 15 = x + 25', 'Nothing states the triangle is isosceles, so the two remote angles need not be equal.', 'Nada indica que el triángulo sea isósceles, así que los dos ángulos remotos no tienen por qué ser iguales.'),
        ],
      },
      {
        op: 'both', do: L('Subtract 40 from both sides', 'Resta 40 a ambos lados'), sym: '−40', focus: '+ 40', math: '3x = 75',
        why: L('Subtracting 40 removes + 40 and isolates 3x.', 'Restar 40 quita + 40 y aísla 3x.'),
        alts: [
          no('Add 40 to both sides', 'Suma 40 a ambos lados', 'Adding 40 gives 3x + 80 = 155 instead of undoing + 40.', 'Sumar 40 da 3x + 80 = 155 en vez de deshacer + 40.'),
          no('Divide by 3 first', 'Divide entre 3 primero', '40 and 115 are not divisible by 3, creating awkward fractions.', '40 y 115 no son divisibles entre 3, lo que crea fracciones incómodas.'),
        ],
      },
      {
        op: 'both', do: L('Divide both sides by 3', 'Divide ambos lados entre 3'), sym: '÷3', focus: '3x', math: 'x = 25',
        why: L('75 ÷ 3 = 25 gives x.', '75 ÷ 3 = 25 da el valor de x.'),
        alts: [
          no('Subtract 3 from 75', 'Resta 3 a 75', '3 multiplies x, so divide by 3 instead of subtracting.', '3 multiplica a x, así que divide entre 3 en lugar de restar.'),
          no('Multiply 75 by 3', 'Multiplica 75 por 3', 'Multiplying gives 9x = 225 rather than solving for x.', 'Multiplicar da 9x = 225 en vez de despejar x.'),
        ],
      },
      {
        op: 'substitute', do: L('Find both remote angles at x = 25', 'Halla ambos ángulos remotos en x = 25'), focus: '25', math: '2(25) + 15 = 65, 25 + 25 = 50',
        why: L('Plugging in x = 25 gives 65° and 50°.', 'Sustituir x = 25 da 65° y 50°.'),
        scene: TRI_EXT('65°', '50°', '115°', 'good'),
        alts: [
          no('Use x = 25 as one angle', 'Usa x = 25 como un ángulo', 'The angles are 2x + 15 and x + 25, not x itself.', 'Los ángulos son 2x + 15 y x + 25, no x solo.'),
          no('Compute 180 − 65 = 115 for the second angle', 'Calcula 180 − 65 = 115 para el segundo ángulo', 'The two remote angles sum to 115°, so the second is 115° − 65° = 50°.', 'Los dos remotos suman 115°, así que el segundo es 115° − 65° = 50°.'),
        ],
      },
    ],
    check: { math: '65 + 50 = 115', why: L('65° + 50° = 115°, matching the exterior angle exactly.', '65° + 50° = 115°, igualando con exactitud al ángulo exterior.') },
    answer: L('x = 25; remote angles 65° and 50°', 'x = 25; ángulos remotos de 65° y 50°'),
  },
  {
    title: L('Isosceles triangle with vertex angle 44°: find base angle B and exterior E', 'Triángulo isósceles con ángulo en el vértice de 44°: halla base B y exterior E'),
    start: '44 + 2B = 180',
    scene: ISO_TRI('44°', 'B', 'E'),
    steps: [
      {
        op: 'both', do: L('Subtract 44 from both sides', 'Resta 44 a ambos lados'), sym: '−44', focus: '44', math: '2B = 136',
        why: L('Both base angles equal B, so they share the remaining 180° − 44° = 136°.', 'Ambos ángulos base valen B, así que reparten los 180° − 44° = 136° restantes.'),
        alts: [
          no('Set B = 44', 'Iguala B = 44', '44° is the vertex angle between the equal sides, not one of the two equal base angles.', '44° es el ángulo del vértice entre los lados iguales, no uno de los ángulos base.'),
          no('Divide 180 by 2 first', 'Divide 180 entre 2 primero', 'Subtract the 44° vertex angle first, or divide every term by 2 (22 + B = 90).', 'Resta primero el vértice de 44°, o divide cada término entre 2 (22 + B = 90).'),
        ],
      },
      {
        op: 'both', do: L('Divide both sides by 2', 'Divide ambos lados entre 2'), sym: '÷2', focus: '2B', math: 'B = 68',
        why: L('Splitting 136° equally gives 68° for each base angle.', 'Repartir 136° por igual da 68° para cada ángulo base.'),
        alts: [
          no('Leave B = 136', 'Deja B = 136', '136° is the sum of BOTH base angles; divide by 2 for one base angle.', '136° es la suma de AMBOS ángulos base; divide entre 2 para uno solo.'),
          no('Compute 180 − 136 = 44', 'Calcula 180 − 136 = 44', 'That just returns the vertex angle; divide 136 by 2 to get 68.', 'Eso solo devuelve el ángulo del vértice; divide 136 entre 2 para obtener 68.'),
        ],
      },
      {
        op: 'evaluate', do: L('Add the two remote interior angles for E', 'Suma los dos ángulos interiores remotos para E'), focus: '68', math: 'E = 44 + 68 = 112',
        why: L('The exterior angle at a base vertex equals the vertex angle plus the other base angle: 44° + 68° = 112°.', 'El ángulo exterior en la base iguala al vértice más el otro ángulo base: 44° + 68° = 112°.'),
        scene: ISO_TRI('44°', '68°', 'E = 112°'),
        alts: [
          no('Add 68 + 68 = 136', 'Suma 68 + 68 = 136', '136° is the exterior angle at the top vertex, not at the base vertex.', '136° es el ángulo exterior en el vértice superior, no en la base.'),
          no('Subtract 68 − 44 = 24', 'Resta 68 − 44 = 24', 'An exterior angle is the SUM of the two remote interior angles, never their difference.', 'Un ángulo exterior es la SUMA de los dos ángulos interiores remotos, nunca su diferencia.'),
        ],
      },
    ],
    check: { math: '44 + 68 + 68 = 180', why: L('Interior angles sum to 180°, and base + exterior = 68° + 112° = 180°.', 'Los ángulos interiores suman 180°, y base + exterior = 68° + 112° = 180°.') },
    answer: L('B = 68°, E = 112°', 'B = 68°, E = 112°'),
  },
  {
    title: L('Triangle Inequality: integer lengths for third side c with sides 7 and 11', 'Desigualdad triangular: longitudes enteras del lado c con lados 7 y 11'),
    start: '11 − 7 < c < 11 + 7',
    scene: { kind: 'numberline', min: 0, max: 20, step: 2, points: [{ v: 4, label: '4', open: true, tone: 'bad' }, { v: 18, label: '18', open: true, tone: 'bad' }], shade: [{ from: 4, to: 18, tone: 'accent' }] },
    steps: [
      {
        op: 'evaluate', do: L('Evaluate the lower bound 11 − 7', 'Evalúa el límite inferior 11 − 7'), focus: '11 − 7', math: '4 < c < 11 + 7',
        why: L('Any two sides must exceed the third, so c + 7 > 11 gives c > 4.', 'Dos lados deben superar al tercero, así que c + 7 > 11 da c > 4.'),
        alts: [
          no('Use ≤ instead of <', 'Usa ≤ en vez de <', 'If c = 4, then 4 + 7 = 11 collapses into a flat line segment, not a triangle.', 'Si c = 4, entonces 4 + 7 = 11 se aplasta en un segmento plano, no un triángulo.'),
          no('Set lower bound to 0', 'Fija el límite inferior en 0', 'Small sides like c = 2 fail because 2 + 7 = 9 < 11 cannot close the triangle.', 'Lados pequeños como c = 2 fallan porque 2 + 7 = 9 < 11 no cierra el triángulo.'),
        ],
      },
      {
        op: 'evaluate', do: L('Evaluate the upper bound 11 + 7', 'Evalúa el límite superior 11 + 7'), focus: '11 + 7', math: '4 < c < 18',
        why: L('The sum of the two given sides 7 + 11 = 18 sets the strict upper limit for c.', 'La suma de los dos lados dados 7 + 11 = 18 fija el límite superior estricto de c.'),
        alts: [
          no('Allow c = 18', 'Permite c = 18', 'At c = 18, 7 + 11 = 18 lies flat with zero area; c must be strictly less than 18.', 'Con c = 18, 7 + 11 = 18 queda plano con área cero; c debe ser estrictamente menor que 18.'),
          no('Multiply 7 × 11 = 77', 'Multiplica 7 × 11 = 77', 'The Triangle Inequality adds the two side lengths, never multiplies them.', 'La desigualdad triangular suma las longitudes de los dos lados, nunca las multiplica.'),
        ],
      },
      {
        op: 'rewrite', do: L('Find the smallest and largest integers strictly inside (4, 18)', 'Halla el menor y mayor entero estrictamente dentro de (4, 18)'), focus: '4 < c < 18', math: '5 ≤ c ≤ 17',
        why: L('Because 4 and 18 are excluded, the valid integer lengths run from 5 through 17.', 'Como 4 y 18 quedan excluidos, las longitudes enteras válidas van de 5 hasta 17.'),
        scene: { kind: 'numberline', min: 0, max: 20, step: 2, points: [{ v: 5, label: '5', tone: 'good' }, { v: 17, label: '17', tone: 'good' }], shade: [{ from: 5, to: 17, tone: 'good' }] },
        alts: [
          no('Include 4 and 18', 'Incluye 4 y 18', 'Strict inequality excludes both endpoints; only 5 through 17 form real triangles.', 'La desigualdad estricta excluye ambos extremos; solo del 5 al 17 forman triángulos.'),
          no('Pick 7 and 11', 'Elige 7 y 11', 'The third side does not have to sit between 7 and 11; lengths like 5 and 17 work too.', 'El tercer lado no tiene que estar entre 7 y 11; longitudes como 5 y 17 también sirven.'),
        ],
      },
    ],
    check: { math: '5 + 7 > 11, 7 + 11 > 17', why: L('12 > 11 and 18 > 17 both hold strictly, while 4 + 7 = 11 and 7 + 11 = 18 fail.', '12 > 11 y 18 > 17 se cumplen estrictamente, mientras que 4 + 7 = 11 y 7 + 11 = 18 fallan.') },
    answer: L('Smallest integer 5, largest integer 17', 'Entero menor 5, entero mayor 17'),
  },
]

const FIG192: Lesson['figure'] = {
  scene: TRI_EXT('55°', '65°', '120°', 'good'),
  caption: L('The exterior angle at the extended base equals the sum of the two remote interior angles: 55° + 65° = 120°, skipping the step of finding the 60° corner.', 'El ángulo exterior en la base prolongada iguala la suma de los dos ángulos interiores remotos: 55° + 65° = 120°, ahorrando hallar el ángulo de 60°.'),
}

const GAME192: Example = {
  title: L('Isosceles + exterior angle: solve 2(x + 12) = 3x − 14', 'Isósceles + ángulo exterior: resuelve 2(x + 12) = 3x − 14'),
  start: '2(x + 12) = 3x − 14',
  scene: ISO_TRI('3x − 14', 'x + 12', 'x + 12'),
  steps: [
    {
      op: 'distribute', do: L('Distribute 2 across (x + 12)', 'Distribuye 2 sobre (x + 12)'), focus: '2(x + 12)', parts: ['2(x + 12)', '3x', '− 14'], math: '2x + 24 = 3x − 14',
      why: L('Both base angles equal (x + 12)°, and their sum equals the vertex exterior angle: 2(x + 12) = 2x + 24.', 'Ambos ángulos base miden (x + 12)° y su suma iguala al exterior del vértice: 2(x + 12) = 2x + 24.'),
      alts: [
        no('Move 3x before distributing', 'Mueve 3x antes de distribuir', 'Expand 2(x + 12) first so you can combine the x-terms cleanly.', 'Desarrolla primero 2(x + 12) para poder combinar los términos en x.'),
        no('Add 14 first', 'Suma 14 primero', 'Open the parentheses on the left before moving constants across the equals sign.', 'Abre los paréntesis de la izquierda antes de mover constantes.'),
      ],
    },
    {
      op: 'both', do: L('Subtract 2x from both sides', 'Resta 2x a ambos lados'), sym: '−2x', focus: '2x', parts: ['2x', '+ 24', '− 14'], math: '24 = x − 14',
      why: L('Subtracting 2x gathers all x-terms on the right with a positive coefficient.', 'Restar 2x reúne todos los términos en x a la derecha con coeficiente positivo.'),
      alts: [
        no('Subtract 24 first', 'Resta 24 primero', 'Subtracting 24 still leaves x on both sides; collect x-terms on one side first.', 'Restar 24 aún deja x en ambos lados; reúne primero los términos en x.'),
        no('Add 14 before collecting x', 'Suma 14 antes de reunir x', 'Collect 2x with 3x first so x appears only once.', 'Reúne primero 2x con 3x para que x aparezca una sola vez.'),
      ],
    },
    {
      op: 'both', do: L('Add 14 to both sides', 'Suma 14 a ambos lados'), sym: '+14', focus: '− 14', parts: ['24', 'x', '− 14'], math: '38 = x',
      why: L('Adding 14 undoes − 14, giving x = 38 (base angles 50°, exterior angle 100°).', 'Sumar 14 deshace − 14, dando x = 38 (ángulos base de 50°, ángulo exterior de 100°).'),
      scene: ISO_TRI('E = 100°', '50°', '50°'),
      alts: [
        no('Subtract 24 from both sides', 'Resta 24 a ambos lados', 'Subtracting 24 gives 0 = x − 38 instead of isolating x.', 'Restar 24 da 0 = x − 38 en vez de aislar x.'),
        no('Move x to the left', 'Mueve x a la izquierda', 'x is already positive on the right; simply add 14 to undo − 14.', 'x ya es positiva a la derecha; basta sumar 14 para deshacer − 14.'),
      ],
    },
  ],
  check: { math: '2(38 + 12) = 3(38) − 14', why: L('2(50) = 100 and 114 − 14 = 100, so each base angle is 50° and the exterior angle is 100°.', '2(50) = 100 y 114 − 14 = 100, así que cada ángulo base es 50° y el exterior es 100°.') },
  answer: L('x = 38 (base angles 50°, exterior 100°)', 'x = 38 (ángulos base de 50°, exterior de 100°)'),
}

/* ---------- 19.3 Worked examples, figure & interactive game ---------- */
const NESTED_TRI = (topLab: string, botLab: string, midLab: string, baseLab: string, tone: 'accent' | 'good' = 'accent'): Scene => plane([-5, 5], [-1, 7], {
  segments: [
    { from: [0, 6], to: [-4, 0], tone: 'accent' },
    { from: [0, 6], to: [4, 0], tone: 'accent' },
    { from: [-4, 0], to: [4, 0], tone: 'accent2' },
    { from: [-2, 3], to: [2, 3], tone: 'good' },
  ],
  points: [
    { x: -1, y: 4.5, label: topLab, tone: 'accent' },
    { x: -3, y: 1.5, label: botLab, tone: 'accent' },
    { x: 0, y: 3, label: midLab, tone: 'good' },
    { x: 0, y: 0, label: baseLab, tone },
  ],
  label: L('Nested similar triangles with parallel bases.', 'Triángulos semejantes anidados con bases paralelas.'),
})

const BOWTIE = (solved = false): Scene => plane([-4, 4], [-4, 4], {
  segments: [
    { from: [-2, 2], to: [2, 2], tone: 'accent' },
    { from: [-3, -3], to: [3, -3], tone: 'accent2' },
    { from: [-2, 2], to: [3, -3], tone: 'ink' },
    { from: [2, 2], to: [-3, -3], tone: 'ink' },
  ],
  points: [
    { x: 0, y: 2, label: '8', tone: 'accent' },
    { x: -1, y: 1, label: '6', tone: 'accent' },
    { x: 1.5, y: -1.5, label: '9', tone: 'accent2' },
    { x: 0, y: -3, label: solved ? 'x = 12' : 'x', tone: solved ? 'good' : 'accent2' },
  ],
  label: L('Bowtie similar triangles between parallel bases.', 'Triángulos semejantes en reloj de arena entre bases paralelas.'),
})

const EX193: Example[] = [
  {
    title: L('Similar triangles: corresponding sides 8 and 12, find x matching 10', 'Triángulos semejantes: lados correspondientes 8 y 12, halla x que corresponde a 10'),
    start: '8 / 12 = 10 / x',
    scene: { kind: 'table', head: [L('Triangle', 'Triángulo'), L('Side 1', 'Lado 1'), L('Side 2', 'Lado 2')], rows: [[L('Small', 'Pequeño'), '8', '10'], [L('Large', 'Grande'), '12', 'x']] },
    steps: [
      {
        op: 'rewrite', do: L('Reduce 8 / 12 to lowest terms', 'Reduce 8 / 12 a su forma mínima'), focus: '8 / 12', math: '2 / 3 = 10 / x',
        why: L('Dividing top and bottom by 4 reveals the clean scale ratio 2 to 3.', 'Dividir numerador y denominador entre 4 revela la razón limpia de 2 a 3.'),
        alts: [
          no('Set 8 / 10 = x / 12', 'Plantea 8 / 10 = x / 12', 'That flips small/large on the right side; match small to large on both sides.', 'Eso invierte pequeño/grande a la derecha; empareja pequeño con grande en ambos lados.'),
          no('Add 4 to 10 to get 14', 'Suma 4 a 10 para obtener 14', 'Similar triangles scale by multiplying, never by adding a constant difference.', 'Los triángulos semejantes escalan multiplicando, nunca sumando una diferencia constante.'),
        ],
      },
      {
        op: 'rewrite', do: L('Cross-multiply the proportion', 'Multiplica en cruz la proporción'), focus: '10 / x', math: '2x = 30',
        why: L('Cross-multiplying 2 / 3 = 10 / x gives 2 · x = 3 · 10 = 30.', 'Multiplicar en cruz 2 / 3 = 10 / x da 2 · x = 3 · 10 = 30.'),
        alts: [
          no('Multiply straight across: 20 = 3x', 'Multiplica en línea: 20 = 3x', 'In a proportion a / b = c / d, multiply diagonally (a · d = b · c), not horizontally.', 'En una proporción a / b = c / d, multiplica en diagonal (a · d = b · c), no en línea.'),
          no('Write 3x = 20', 'Escribe 3x = 20', '2 pairs diagonally with x and 3 pairs with 10, giving 2x = 30.', '2 se empareja en diagonal con x y 3 con 10, dando 2x = 30.'),
        ],
      },
      {
        op: 'both', do: L('Divide both sides by 2', 'Divide ambos lados entre 2'), sym: '÷2', focus: '2x', math: 'x = 15',
        why: L('30 ÷ 2 = 15 gives the matching side length.', '30 ÷ 2 = 15 da la longitud del lado correspondiente.'),
        scene: { kind: 'table', head: [L('Triangle', 'Triángulo'), L('Side 1', 'Lado 1'), L('Side 2', 'Lado 2')], rows: [[L('Small', 'Pequeño'), '8', '10'], [L('Large', 'Grande'), '12', '15']], focus: { row: 1, col: 2 } },
        alts: [
          no('Multiply 30 by 2', 'Multiplica 30 por 2', '2 multiplies x, so divide by 2 to undo it.', '2 multiplica a x, así que divide entre 2 para deshacerlo.'),
          no('Divide 30 by 3', 'Divide 30 entre 3', 'The coefficient of x is 2, not 3.', 'El coeficiente de x es 2, no 3.'),
        ],
      },
    ],
    check: { math: '8 / 12 = 10 / 15', why: L('Both ratios reduce to 2 / 3, confirming scale factor 1.5.', 'Ambas razones se reducen a 2 / 3, confirmando el factor de escala 1.5.') },
    answer: L('x = 15', 'x = 15'),
  },
  {
    title: L('Bowtie parallel triangles: find base x from segments 6, 9, and 8', 'Triángulos en reloj de arena: halla la base x con segmentos 6, 9 y 8'),
    start: '6 / 9 = 8 / x',
    scene: BOWTIE(false),
    steps: [
      {
        op: 'rewrite', do: L('Reduce 6 / 9 by dividing by 3', 'Reduce 6 / 9 dividiendo entre 3'), focus: '6 / 9', math: '2 / 3 = 8 / x',
        why: L('Vertical and alternate interior angles prove AA similarity, and 6 / 9 reduces to 2 / 3.', 'Ángulos opuestos y alternos internos prueban semejanza AA, y 6 / 9 se reduce a 2 / 3.'),
        alts: [
          no('Set 6 / 8 = x / 9', 'Plantea 6 / 8 = x / 9', 'Small-to-large must stay in the same order on both sides: 6 / 9 = 8 / x.', 'Pequeño a grande debe mantener el mismo orden en ambos lados: 6 / 9 = 8 / x.'),
          no('Add 3 to 8 to get 11', 'Suma 3 a 8 para obtener 11', '9 is 1.5 times 6 (not + 3), so multiply 8 by 1.5 instead of adding 3.', '9 es 1.5 veces 6 (no + 3), así que multiplica 8 por 1.5 en lugar de sumar 3.'),
        ],
      },
      {
        op: 'rewrite', do: L('Cross-multiply 2 / 3 = 8 / x', 'Multiplica en cruz 2 / 3 = 8 / x'), focus: '8 / x', math: '2x = 24',
        why: L('2 · x = 3 · 8 = 24.', '2 · x = 3 · 8 = 24.'),
        alts: [
          no('Write 3x = 16', 'Escribe 3x = 16', 'Match diagonally: 2 multiplies x and 3 multiplies 8.', 'Multiplica en diagonal: 2 multiplica a x y 3 multiplica a 8.'),
          no('Add 3 + 8 = 11', 'Suma 3 + 8 = 11', 'Cross-multiplying multiplies 3 × 8 = 24 rather than adding.', 'Multiplicar en cruz calcula 3 × 8 = 24 en lugar de sumar.'),
        ],
      },
      {
        op: 'both', do: L('Divide both sides by 2', 'Divide ambos lados entre 2'), sym: '÷2', focus: '2x', math: 'x = 12',
        why: L('24 ÷ 2 = 12 gives the lower parallel base.', '24 ÷ 2 = 12 da la base paralela inferior.'),
        scene: BOWTIE(true),
        alts: [
          no('Divide 24 by 3', 'Divide 24 entre 3', 'The coefficient on x is 2, not 3.', 'El coeficiente de x es 2, no 3.'),
          no('Multiply 24 by 2', 'Multiplica 24 por 2', 'Divide by 2 to undo multiplying x by 2.', 'Divide entre 2 para deshacer la multiplicación por 2.'),
        ],
      },
    ],
    check: { math: '6 / 9 = 8 / 12', why: L('Both ratios equal 2 / 3, confirming the scale ratio.', 'Ambas razones valen 2 / 3, confirmando la razón de escala.') },
    answer: L('x = 12', 'x = 12'),
  },
  {
    title: L('Area scaling: bases 6 and 15, small area 16 — find large area A', 'Escala de áreas: bases 6 y 15, área pequeña 16 — halla el área grande A'),
    start: 'k = 15 / 6',
    scene: { kind: 'table', head: [L('Measure', 'Medida'), L('Small', 'Pequeño'), L('Large', 'Grande')], rows: [[L('Base', 'Base'), '6', '15'], [L('Area', 'Área'), '16', 'A']] },
    steps: [
      {
        op: 'rewrite', do: L('Simplify the length scale factor k', 'Simplifica el factor de escala lineal k'), focus: '15 / 6', math: 'k = 5 / 2',
        why: L('Dividing numerator and denominator by 3 gives exact scale factor k = 5 / 2 = 2.5.', 'Dividir numerador y denominador entre 3 da el factor exacto k = 5 / 2 = 2.5.'),
        alts: [
          no('Multiply 16 by 5 / 2 directly', 'Multiplica 16 por 5 / 2 directamente', '5 / 2 scales lengths, not area; you must square k to scale area.', '5 / 2 escala longitudes, no áreas; debes elevar k al cuadrado para el área.'),
          no('Use k = 6 / 15', 'Usa k = 6 / 15', 'We are scaling UP from small (6) to large (15), so k > 1.', 'Estamos escalando HACIA ARRIBA de pequeño (6) a grande (15), así que k > 1.'),
        ],
      },
      {
        op: 'evaluate', do: L('Square k to get the area scale factor k²', 'Eleva k al cuadrado para hallar el factor de área k²'), focus: '5 / 2', math: 'k² = 25 / 4',
        why: L('Both base and height multiply by 5 / 2, so area multiplies by (5 / 2)² = 25 / 4.', 'Tanto la base como la altura se multiplican por 5 / 2, así que el área se multiplica por (5 / 2)² = 25 / 4.'),
        alts: [
          no('Double k to get 5', 'Duplica k para obtener 5', 'Area scales by k × k = k², not by 2k.', 'El área escala por k × k = k², no por 2k.'),
          no('Square only the top: 25 / 2', 'Eleva solo el numerador: 25 / 2', 'Square both numerator and denominator: 5² / 2² = 25 / 4.', 'Eleva al cuadrado tanto numerador como denominador: 5² / 2² = 25 / 4.'),
        ],
      },
      {
        op: 'substitute', do: L('Multiply the small area 16 by k² = 25 / 4', 'Multiplica el área pequeña 16 por k² = 25 / 4'), focus: '25 / 4', math: 'A = 16 × 25 / 4',
        why: L('Large area = small area × k².', 'Área grande = área pequeña × k².'),
        alts: [
          no('Divide 16 by 25 / 4', 'Divide 16 entre 25 / 4', 'The larger triangle has the larger area, so multiply by 25 / 4 rather than dividing.', 'El triángulo mayor tiene mayor área, así que multiplica por 25 / 4 en vez de dividir.'),
          no('Add 25 / 4 to 16', 'Suma 25 / 4 a 16', 'Scale factors multiply the original area, never add to it.', 'Los factores de escala multiplican el área original, nunca se suman.'),
        ],
      },
      {
        op: 'evaluate', do: L('Simplify 16 ÷ 4 = 4, then 4 × 25', 'Simplifica 16 ÷ 4 = 4 y luego 4 × 25'), focus: '16 × 25 / 4', math: 'A = 100',
        why: L('16 / 4 = 4 and 4 × 25 = 100 gives the exact area.', '16 / 4 = 4 y 4 × 25 = 100 da el área exacta.'),
        scene: { kind: 'table', head: [L('Measure', 'Medida'), L('Small', 'Pequeño'), L('Large', 'Grande')], rows: [[L('Base', 'Base'), '6', '15'], [L('Area', 'Área'), '16', '100']], focus: { row: 1, col: 2 } },
        alts: [
          no('Multiply 16 × 25 = 400 and forget ÷ 4', 'Multiplica 16 × 25 = 400 y olvida ÷ 4', 'Divide by the denominator 4: 400 ÷ 4 = 100.', 'Divide entre el denominador 4: 400 ÷ 4 = 100.'),
          no('Compute 16 × 2.5 = 40', 'Calcula 16 × 2.5 = 40', '40 uses k instead of k² = 6.25; 16 × 6.25 = 100.', '40 usa k en vez de k² = 6.25; 16 × 6.25 = 100.'),
        ],
      },
    ],
    check: { math: '100 / 16 = (15 / 6)²', why: L('100 / 16 = 6.25 and (2.5)² = 6.25, confirming the area ratio equals k².', '100 / 16 = 6.25 y (2.5)² = 6.25, confirmando que la razón de áreas es k².') },
    answer: L('A = 100', 'A = 100'),
  },
]

const FIG193: Lesson['figure'] = {
  scene: NESTED_TRI('3', '3', '4', '8', 'good'),
  caption: L('Parallel bases make the small top triangle similar to the full large triangle (AA). The full left side is 3 + 3 = 6 (k = 2), doubling base 4 to 8 and quadrupling area by 2² = 4.', 'Las bases paralelas hacen semejante el triángulo pequeño superior al grande completo (AA). El lado completo es 3 + 3 = 6 (k = 2), duplicando la base de 4 a 8 y cuadruplicando el área por 2² = 4.'),
}

const GAME193: Example = {
  title: L('Nested parallel triangles: solve 6 / (6 + 4) = 9 / x', 'Triángulos paralelos anidados: resuelve 6 / (6 + 4) = 9 / x'),
  start: '6 / (6 + 4) = 9 / x',
  scene: NESTED_TRI('6', '4', '9', 'x'),
  steps: [
    {
      op: 'evaluate', do: L('Add 6 + 4 for the full large side', 'Suma 6 + 4 para el lado completo grande'), focus: '(6 + 4)', parts: ['6', '(6 + 4)', '9 / x'], math: '6 / 10 = 9 / x',
      why: L('The large triangle’s full left side is the top segment plus the bottom segment: 6 + 4 = 10.', 'El lado izquierdo completo del triángulo grande es el tramo superior más el inferior: 6 + 4 = 10.'),
      alts: [
        no('Cancel 6 with the 6 inside (6 + 4)', 'Cancela 6 con el 6 dentro de (6 + 4)', 'You cannot cancel across addition; add 6 + 4 = 10 first.', 'No puedes cancelar sobre una suma; suma 6 + 4 = 10 primero.'),
        no('Work on 9 / x first', 'Trabaja en 9 / x primero', 'Simplify the numeric denominator (6 + 4) on the left before solving for x.', 'Simplifica el denominador numérico (6 + 4) a la izquierda antes de despejar x.'),
      ],
    },
    {
      op: 'rewrite', do: L('Reduce 6 / 10 to 3 / 5', 'Reduce 6 / 10 a 3 / 5'), focus: '6 / 10', parts: ['6 / 10', '9', 'x'], math: '3 / 5 = 9 / x',
      why: L('Dividing top and bottom of 6 / 10 by 2 simplifies the ratio to 3 / 5.', 'Dividir arriba y abajo de 6 / 10 entre 2 simplifica la razón a 3 / 5.'),
      alts: [
        no('Divide by 9 first', 'Divide entre 9 primero', 'Reducing 6 / 10 to 3 / 5 first keeps the numbers small and clean.', 'Reducir 6 / 10 a 3 / 5 primero mantiene los números pequeños y limpios.'),
        no('Multiply by x before reducing', 'Multiplica por x antes de reducir', 'Reducing 6 / 10 first makes the next steps much easier mentally.', 'Reducir 6 / 10 primero facilita mucho el cálculo mental siguiente.'),
      ],
    },
    {
      op: 'both', do: L('Multiply both sides by x', 'Multiplica ambos lados por x'), sym: '×x', focus: 'x', parts: ['3 / 5', '9', 'x'], math: '3x / 5 = 9',
      why: L('Multiplying by x clears x out of the denominator.', 'Multiplicar por x saca a x del denominador.'),
      alts: [
        no('Divide by 3 / 5 right now', 'Divide entre 3 / 5 ahora', 'That leaves 1 / x on the right; clear x from the denominator first.', 'Eso deja 1 / x a la derecha; saca primero a x del denominador.'),
        no('Subtract 9 from both sides', 'Resta 9 a ambos lados', '9 is divided by x, not added; undo division by multiplying by x.', '9 está dividido entre x, no sumado; deshaz la división multiplicando por x.'),
      ],
    },
    {
      op: 'both', do: L('Multiply both sides by 5', 'Multiplica ambos lados por 5'), sym: '×5', focus: '5', parts: ['3x', '5', '9'], math: '3 · x = 45',
      why: L('Multiplying by 5 clears the denominator 5, giving 3 · x = 45.', 'Multiplicar por 5 quita el denominador 5, dando 3 · x = 45.'),
      alts: [
        no('Divide by 3 before clearing 5', 'Divide entre 3 antes de quitar el 5', 'Clear the denominator 5 first to keep whole numbers on both sides.', 'Quita primero el denominador 5 para mantener enteros en ambos lados.'),
        no('Divide by 9', 'Divide entre 9', 'Dividing by 9 gives x / 15 = 1 instead of isolating 3x.', 'Dividir entre 9 da x / 15 = 1 en vez de aislar 3x.'),
      ],
    },
    {
      op: 'both', do: L('Divide both sides by 3', 'Divide ambos lados entre 3'), sym: '÷3', focus: '3', parts: ['3', 'x', '45'], math: 'x = 15',
      why: L('45 ÷ 3 = 15 gives the exact length of the large base.', '45 ÷ 3 = 15 da la longitud exacta de la base grande.'),
      scene: NESTED_TRI('6', '4', '9', 'x = 15', 'good'),
      alts: [
        no('Move x instead of dividing by 3', 'Mueve x en vez de dividir entre 3', 'Divide both sides by the coefficient 3 to isolate x.', 'Divide ambos lados entre el coeficiente 3 para aislar x.'),
        no('Divide by 45', 'Divide entre 45', 'Dividing by 45 gives x / 15 = 1 instead of solving for x.', 'Dividir entre 45 da x / 15 = 1 en vez de despejar x.'),
      ],
    },
  ],
  check: { math: '6 / 10 = 9 / 15', why: L('Both ratios equal 3 / 5 = 0.6, verifying the large base is 15.', 'Ambas razones valen 3 / 5 = 0.6, verificando que la base grande es 15.') },
  answer: L('x = 15', 'x = 15'),
}

/* ---------- 19.4 Worked examples, figure & interactive game ---------- */
const RT_345 = (stage: 0 | 1 | 2): Scene => plane([0, 6], [0, 5], {
  segments: [
    { from: [1, 1], to: [5, 1], tone: 'accent' },
    { from: [5, 1], to: [5, 4], tone: 'accent' },
    ...(stage >= 1 ? [{ from: [1, 1] as [number, number], to: [5, 4] as [number, number], tone: stage === 2 ? 'good' as const : 'accent2' as const }] : []),
  ],
  points: [
    { x: 1, y: 1, label: '(1, 1)', tone: 'accent' },
    { x: 5, y: 1, label: '90°', tone: 'ink' },
    { x: 5, y: 4, label: '(5, 4)', tone: 'accent' },
    ...(stage >= 1 ? [{ x: 3, y: 2.5, label: stage === 2 ? 'c = 5' : 'c', tone: stage === 2 ? 'good' as const : 'accent2' as const }] : []),
  ],
  label: L('A 3–4–5 right triangle on the coordinate plane.', 'Un triángulo rectángulo 3–4–5 en el plano de coordenadas.'),
})

const DIST_SCENE = (solved = false): Scene => plane([-3, 6], [0, 10], {
  yScale: 2,
  segments: [
    { from: [-2, 1], to: [4, 1], tone: 'accent' },
    { from: [4, 1], to: [4, 9], tone: 'accent' },
    { from: [-2, 1], to: [4, 9], tone: solved ? 'good' : 'accent2' },
  ],
  points: [
    { x: -2, y: 1, label: '(−2, 1)', tone: 'accent' },
    { x: 4, y: 1, label: 'Δx = 6', tone: 'ink' },
    { x: 4, y: 9, label: '(4, 9)', tone: 'accent' },
    { x: 1, y: 5, label: solved ? 'd = 10' : 'd', tone: solved ? 'good' : 'accent2' },
  ],
  label: L('Coordinate distance between (−2, 1) and (4, 9) as a 6–8–10 right triangle.', 'Distancia entre (−2, 1) y (4, 9) como un triángulo rectángulo 6–8–10.'),
})

const EX194: Example[] = [
  {
    title: L('Find missing leg b when leg a = 10 and hypotenuse c = 26', 'Halla el cateto b cuando el cateto a = 10 y la hipotenusa c = 26'),
    start: '10² + b² = 26²',
    scene: { kind: 'table', head: [L('Triple', 'Terna'), 'a', 'b', 'c'], rows: [['5–12–13', '5', '12', '13'], ['×2', '10', 'b', '26']] },
    steps: [
      {
        op: 'evaluate', do: L('Square the known leg: 10² = 100', 'Eleva al cuadrado el cateto conocido: 10² = 100'), focus: '10²', math: '100 + b² = 26²',
        why: L('Put the hypotenuse 26 alone as c, then compute the squares.', 'Coloca la hipotenusa 26 sola como c y calcula los cuadrados.'),
        alts: [
          no('Write 10² + 26² = b²', 'Escribe 10² + 26² = b²', '26 is the hypotenuse c, not a leg; it must sit alone on the right side.', '26 es la hipotenusa c, no un cateto; debe quedar sola a la derecha.'),
          no('Compute 10 + b = 26', 'Calcula 10 + b = 26', 'Pythagoras adds the SQUARES of the sides, not the plain side lengths.', 'Pitágoras suma los CUADRADOS de los lados, no las longitudes sin elevar.'),
        ],
      },
      {
        op: 'evaluate', do: L('Square the hypotenuse: 26² = 676', 'Eleva al cuadrado la hipotenusa: 26² = 676'), focus: '26²', math: '100 + b² = 676',
        why: L('26 × 26 = 676.', '26 × 26 = 676.'),
        alts: [
          no('Compute 26 × 2 = 52', 'Calcula 26 × 2 = 52', 'Squaring multiplies 26 by itself (26 × 26 = 676), not by 2.', 'Elevar al cuadrado multiplica 26 por sí mismo (26 × 26 = 676), no por 2.'),
          no('Take √(100 + b²) = 10 + b', 'Saca √(100 + b²) = 10 + b', 'Square roots never split across addition; isolate b² first.', 'La raíz cuadrada nunca se reparte sobre una suma; aísla primero b².'),
        ],
      },
      {
        op: 'both', do: L('Subtract 100 from both sides', 'Resta 100 a ambos lados'), sym: '−100', focus: '100', math: 'b² = 576',
        why: L('676 − 100 = 576 isolates b².', '676 − 100 = 576 aísla b².'),
        alts: [
          no('Add 100 to 676', 'Suma 100 a 676', '100 is added to b², so subtract 100 to undo it.', '100 se suma a b², así que resta 100 para deshacerlo.'),
          no('Divide 676 by 100', 'Divide 676 entre 100', '100 is added, not multiplied; subtract 100 from both sides.', '100 se suma, no multiplica; resta 100 a ambos lados.'),
        ],
      },
      {
        op: 'both', do: L('Take the positive square root of 576', 'Saca la raíz cuadrada positiva de 576'), sym: '√', focus: 'b²', math: 'b = 24',
        why: L('24² = 576 (also spotted fast as 2 × 12 from the 5–12–13 triple!).', '24² = 576 (también se ve rápido como 2 × 12 de la terna 5–12–13).'),
        scene: { kind: 'table', head: [L('Triple', 'Terna'), 'a', 'b', 'c'], rows: [['5–12–13', '5', '12', '13'], ['×2', '10', '24', '26']], focus: { row: 1, col: 2 } },
        alts: [
          no('Divide 576 by 2 to get 288', 'Divide 576 entre 2 para obtener 288', 'Dividing by 2 undoes doubling, not squaring; √576 = 24.', 'Dividir entre 2 deshace el doble, no el cuadrado; √576 = 24.'),
          no('Keep b = −24 too', 'Conserva también b = −24', 'A geometric side length must be positive, so b = 24 only.', 'Una longitud geométrica debe ser positiva, así que solo vale b = 24.'),
        ],
      },
    ],
    check: { math: '10² + 24² = 26²', why: L('100 + 576 = 676 = 26², confirming the scaled 5–12–13 triple.', '100 + 576 = 676 = 26², confirmando la terna 5–12–13 escalada.') },
    answer: L('b = 24', 'b = 24'),
  },
  {
    title: L('Distance between (−2, 1) and (4, 9) using Pythagoras', 'Distancia entre (−2, 1) y (4, 9) usando Pitágoras'),
    start: 'd² = (4 − (−2))² + (9 − 1)²',
    scene: DIST_SCENE(false),
    steps: [
      {
        op: 'evaluate', do: L('Find the horizontal leg Δx = 4 − (−2) = 6', 'Halla el cateto horizontal Δx = 4 − (−2) = 6'), focus: '(4 − (−2))²', math: 'd² = 6² + (9 − 1)²',
        why: L('Subtracting a negative adds: 4 − (−2) = 6.', 'Restar un negativo suma: 4 − (−2) = 6.'),
        alts: [
          no('Compute 4 − 2 = 2', 'Calcula 4 − 2 = 2', 'The first x-coordinate is −2, so the horizontal span across 0 is 4 − (−2) = 6.', 'La primera coordenada x es −2, así que la distancia cruzando el 0 es 4 − (−2) = 6.'),
          no('Add x and y together: (4 + 9)²', 'Suma x con y: (4 + 9)²', 'Subtract x from x and y from y to get the two perpendicular legs.', 'Resta x con x e y con y para hallar los dos catetos perpendiculares.'),
        ],
      },
      {
        op: 'evaluate', do: L('Find the vertical leg Δy = 9 − 1 = 8', 'Halla el cateto vertical Δy = 9 − 1 = 8'), focus: '(9 − 1)²', math: 'd² = 6² + 8²',
        why: L('9 − 1 = 8 gives a 6–8–10 right triangle (double of 3–4–5).', '9 − 1 = 8 forma un triángulo rectángulo 6–8–10 (el doble de 3–4–5).'),
        alts: [
          no('Add 9 + 1 = 10', 'Suma 9 + 1 = 10', 'Vertical distance between y = 1 and y = 9 is the difference 9 − 1 = 8.', 'La distancia vertical entre y = 1 e y = 9 es la diferencia 9 − 1 = 8.'),
          no('Subtract 8² − 6²', 'Resta 8² − 6²', 'The distance d is the hypotenuse, so add the squared legs 6² + 8².', 'La distancia d es la hipotenusa, así que suma los cuadrados 6² + 8².') ,
        ],
      },
      {
        op: 'evaluate', do: L('Compute 6² + 8² = 36 + 64', 'Calcula 6² + 8² = 36 + 64'), focus: '6² + 8²', math: 'd² = 100',
        why: L('36 + 64 = 100.', '36 + 64 = 100.'),
        alts: [
          no('Add 6 + 8 = 14', 'Suma 6 + 8 = 14', 'Walking along the diagonal is shorter than walking both legs; square first.', 'Ir por la diagonal es más corto que recorrer ambos catetos; eleva al cuadrado primero.'),
          no('Compute (6 + 8)² = 196', 'Calcula (6 + 8)² = 196', 'Square each leg separately before adding: 6² + 8² = 100, not 14².', 'Eleva cada cateto por separado antes de sumar: 6² + 8² = 100, no 14².'),
        ],
      },
      {
        op: 'both', do: L('Take the positive square root of 100', 'Saca la raíz cuadrada positiva de 100'), sym: '√', focus: 'd²', math: 'd = 10',
        why: L('√100 = 10 gives the exact distance between the points.', '√100 = 10 da la distancia exacta entre los puntos.'),
        scene: DIST_SCENE(true),
        alts: [
          no('Stop at d = 100', 'Detente en d = 100', '100 is d², not d; take the square root to get d = 10.', '100 es d², no d; saca la raíz cuadrada para obtener d = 10.'),
          no('Divide 100 by 2 to get 50', 'Divide 100 entre 2 para obtener 50', 'Undo squaring with √100 = 10, not dividing by 2.', 'Deshaz el cuadrado con √100 = 10, no dividiendo entre 2.'),
        ],
      },
    ],
    check: { math: '6² + 8² = 10²', why: L('36 + 64 = 100 = 10², matching the scaled 3–4–5 triple.', '36 + 64 = 100 = 10², coincidiendo con la terna 3–4–5 escalada.') },
    answer: L('d = 10', 'd = 10'),
  },
  {
    title: L('30°–60°–90° triangle: long leg opposite 60° is 9, find short leg x and hypotenuse c', 'Triángulo 30°–60°–90°: cateto opuesto a 60° es 9, halla cateto corto x e hipotenusa c'),
    start: 'x√3 = 9',
    scene: { kind: 'table', head: [L('Angle', 'Ángulo'), '30°', '60°', '90°'], rows: [[L('Ratio', 'Razón'), 'x', 'x√3', '2x'], [L('Length', 'Lado'), 'x', '9', 'c']] },
    steps: [
      {
        op: 'both', do: L('Divide both sides by √3', 'Divide ambos lados entre √3'), sym: '÷√3', focus: '√3', math: 'x = 9 / √3',
        why: L('In a 30°–60°–90° triangle, the leg opposite 60° is x√3, so dividing by √3 gives the short leg x.', 'En un triángulo 30°–60°–90°, el cateto opuesto a 60° vale x√3, así que dividir entre √3 da el cateto corto x.'),
        alts: [
          no('Divide 9 by 2 to get 4.5', 'Divide 9 entre 2 para obtener 4.5', '9 is the long leg (x√3), not the hypotenuse (2x), so divide by √3.', '9 es el cateto largo (x√3), no la hipotenusa (2x), así que divide entre √3.'),
          no('Multiply 9 by √3', 'Multiplica 9 por √3', 'Going from the 60° leg down to the 30° leg shrinks the side, so divide by √3.', 'Pasar del cateto de 60° al de 30° acorta el lado, así que divide entre √3.'),
        ],
      },
      {
        op: 'rewrite', do: L('Rationalize 9 / √3 by multiplying top and bottom by √3', 'Racionaliza 9 / √3 multiplicando arriba y abajo por √3'), focus: '9 / √3', math: 'x = 3√3',
        why: L('(9√3) / (√3 · √3) = 9√3 / 3 = 3√3.', '(9√3) / (√3 · √3) = 9√3 / 3 = 3√3.'),
        alts: [
          no('Simplify 9 / √3 to 3', 'Simplifica 9 / √3 a 3', '9 ÷ 3 = 3, not 9 ÷ √3; keep the √3 factor to get 3√3.', '9 ÷ 3 = 3, no 9 ÷ √3; conserva el factor √3 para obtener 3√3.'),
          no('Write 9 / √3 as 3√2', 'Escribe 9 / √3 como 3√2', '√2 belongs to 45°–45°–90° triangles; 30°–60°–90° triangles use √3.', '√2 corresponde a triángulos 45°–45°–90°; los 30°–60°–90° usan √3.'),
        ],
      },
      {
        op: 'substitute', do: L('Double the short leg for hypotenuse c = 2x', 'Duplica el cateto corto para la hipotenusa c = 2x'), focus: '3√3', math: 'c = 6√3',
        why: L('In every 30°–60°–90° triangle, the hypotenuse is twice the short leg: 2(3√3) = 6√3.', 'En todo triángulo 30°–60°–90°, la hipotenusa es el doble del cateto corto: 2(3√3) = 6√3.'),
        scene: { kind: 'table', head: [L('Angle', 'Ángulo'), '30°', '60°', '90°'], rows: [[L('Ratio', 'Razón'), 'x', 'x√3', '2x'], [L('Length', 'Lado'), '3√3', '9', '6√3']], focus: { row: 1, col: 3 } },
        alts: [
          no('Double 9 to get 18', 'Duplica 9 para obtener 18', 'The hypotenuse is twice the SHORT leg (3√3), not twice the 60° leg (9).', 'La hipotenusa es el doble del cateto CORTO (3√3), no del cateto de 60° (9).'),
          no('Multiply 3√3 by √2', 'Multiplica 3√3 por √2', 'Multiplying by √2 is for 45°–45°–90°; here multiply the short leg by 2.', 'Multiplicar por √2 es para 45°–45°–90°; aquí multiplica el cateto corto por 2.'),
        ],
      },
    ],
    check: { math: '(3√3)² + 9² = (6√3)²', why: L('27 + 81 = 108 and (6√3)² = 36 × 3 = 108, verifying all three sides.', '27 + 81 = 108 y (6√3)² = 36 × 3 = 108, verificando los tres lados.') },
    answer: L('x = 3√3, c = 6√3', 'x = 3√3, c = 6√3'),
  },
]

const FIG194: Lesson['figure'] = {
  scene: RT_345(2),
  caption: L('A right triangle with legs 4 and 3 on the coordinate plane has hypotenuse c = √(4² + 3²) = 5 — the classic 3–4–5 Pythagorean triple.', 'Un triángulo rectángulo con catetos 4 y 3 en el plano tiene hipotenusa c = √(4² + 3²) = 5: la clásica terna pitagórica 3–4–5.'),
}

const EQ_TRI_SCENE = (hLab: string, solved = false): Scene => plane([-5, 5], [-1, 8], {
  segments: [
    { from: [-4, 0], to: [4, 0], tone: 'accent' },
    { from: [-4, 0], to: [0, 6.9], tone: 'accent' },
    { from: [4, 0], to: [0, 6.9], tone: 'accent' },
    { from: [0, 0], to: [0, 6.9], tone: solved ? 'good' : 'accent2' },
  ],
  points: [
    { x: 2, y: 0, label: '4', tone: 'accent' },
    { x: 2.3, y: 3.5, label: '8', tone: 'accent' },
    { x: 0, y: 3.5, label: hLab, tone: solved ? 'good' : 'accent2' },
  ],
  label: L('Equilateral triangle of side 8 split by its altitude h into two right triangles.', 'Triángulo equilátero de lado 8 dividido por su altura h en dos triángulos rectángulos.'),
})

const GAME194: Example = {
  title: L('Equilateral triangle of side 8: find altitude h and area A = 4h', 'Triángulo equilátero de lado 8: halla la altura h y el área A = 4h'),
  start: 'A = 4h, 4² + h² = 8²',
  scene: EQ_TRI_SCENE('h', false),
  steps: [
    {
      op: 'evaluate', do: L('Evaluate the half-base squared: 4² = 16', 'Evalúa la mitad de la base al cuadrado: 4² = 16'), focus: '4²', parts: ['4h', '4²', 'h²'], math: 'A = 4h, 16 + h² = 8²',
      why: L('The altitude splits base 8 into two halves of 4; start by computing 4² = 16.', 'La altura parte la base 8 en dos mitades de 4; empieza calculando 4² = 16.'),
      alts: [
        no('Compute A = 4h first', 'Calcula A = 4h primero', 'You must solve for the altitude h before you can compute the area A = 4h.', 'Debes despejar la altura h antes de poder calcular el área A = 4h.'),
        no('Take the root of h² now', 'Saca la raíz de h² ahora', 'Do not take a square root before isolating h² on one side.', 'No saques la raíz cuadrada antes de aislar h² en un lado.'),
      ],
    },
    {
      op: 'evaluate', do: L('Evaluate the hypotenuse squared: 8² = 64', 'Evalúa la hipotenusa al cuadrado: 8² = 64'), focus: '8²', parts: ['4h', '16', '8²'], math: 'A = 4h, 16 + h² = 64',
      why: L('8² = 64 simplifies the right side before subtracting 16.', '8² = 64 simplifica el lado derecho antes de restar 16.'),
      alts: [
        no('Evaluate 4h now', 'Evalúa 4h ahora', 'We still need the value of h from the second equation.', 'Todavía necesitamos el valor de h de la segunda ecuación.'),
        no('Subtract 16 before squaring 8', 'Resta 16 antes de elevar 8 al cuadrado', 'Evaluate 8² = 64 first so you subtract plain numbers cleanly.', 'Evalúa primero 8² = 64 para restar números enteros limpios.'),
      ],
    },
    {
      op: 'both', do: L('Subtract 16 from both sides of the second equation', 'Resta 16 a ambos lados de la segunda ecuación'), sym: '−16', focus: '16', parts: ['4h', '16', '64'], math: 'A = 4h, h² = 48',
      why: L('64 − 16 = 48 isolates h².', '64 − 16 = 48 aísla h².'),
      alts: [
        no('Substitute into 4h yet', 'Sustituye ya en 4h', 'Isolate h² and solve for h before plugging into A = 4h.', 'Aísla h² y halla h antes de sustituir en A = 4h.'),
        no('Subtract 64 from both sides', 'Resta 64 a ambos lados', 'Subtracting 64 leaves h² − 48 = 0 instead of isolating h².', 'Restar 64 deja h² − 48 = 0 en vez de aislar h².'),
      ],
    },
    {
      op: 'both', do: L('Take the positive square root and simplify √48 = 4√3', 'Saca la raíz positiva y simplifica √48 = 4√3'), sym: '√', focus: 'h²', parts: ['4h', 'h²', '48'], math: 'A = 4h, h = 4√3',
      why: L('√48 = √(16 · 3) = 4√3 (which also matches the 30°–60°–90° rule x√3 with x = 4).', '√48 = √(16 · 3) = 4√3 (que coincide con la regla 30°–60°–90° de x√3 con x = 4).'),
      scene: EQ_TRI_SCENE('h = 4√3', true),
      alts: [
        no('Plug 48 into 4h', 'Sustituye 48 en 4h', '48 is h², not h; take the square root first to get h = 4√3.', '48 es h², no h; saca primero la raíz cuadrada para hallar h = 4√3.'),
        no('Divide 48 by 2', 'Divide 48 entre 2', 'Undo squaring with a square root, not by dividing by 2.', 'Deshaz el cuadrado con una raíz cuadrada, no dividiendo entre 2.'),
      ],
    },
    {
      op: 'substitute', do: L('Substitute h = 4√3 into A = 4h', 'Sustituye h = 4√3 en A = 4h'), focus: '4h', parts: ['A', '4h', '4√3'], math: 'A = 16√3',
      why: L('Area = (1/2) × 8 × 4√3 = 4(4√3) = 16√3.', 'Área = (1/2) × 8 × 4√3 = 4(4√3) = 16√3.'),
      alts: [
        no('Stop at A alone', 'Detente solo en A', 'Replace h inside 4h with 4√3 to finish computing A.', 'Reemplaza h dentro de 4h por 4√3 para terminar de calcular A.'),
        no('Keep 4√3 as the area', 'Deja 4√3 como el área', '4√3 is the height h; multiply by half the base (4) to get area 16√3.', '4√3 es la altura h; multiplica por la mitad de la base (4) para obtener el área 16√3.'),
      ],
    },
  ],
  check: { math: '4² + (4√3)² = 8²', why: L('16 + 48 = 64 = 8², so h = 4√3 and area A = 4(4√3) = 16√3.', '16 + 48 = 64 = 8², así que h = 4√3 y el área A = 4(4√3) = 16√3.') },
  answer: L('h = 4√3 and A = 16√3', 'h = 4√3 y A = 16√3'),
}

/* ---------- Unit 19 Definition ---------- */
export const U19: Unit = {
  id: 'u19',
  title: L('Lines, Angles, Triangles & Similarity', 'Rectas, ángulos, triángulos y semejanza'),
  summary: L(
    'Parallel lines and transversals, triangle angle theorems, similar and congruent triangles, and Pythagorean & special right triangles.',
    'Rectas paralelas y transversales, teoremas de ángulos en triángulos, triángulos semejantes y congruentes, y Pitágoras con triángulos rectángulos especiales.',
  ),
  lessons: [
    /* ---------- 19.1 ---------- */
    {
      id: '19.1', unitId: 'u19', skill: 'angles-parallel-lines', minutes: 13,
      examples: EX191, figure: FIG191,
      title: L('Vertical, Supplementary & Parallel-Line Angles', 'Ángulos opuestos, suplementarios y en rectas paralelas'),
      objective: L(
        'Find unknown angles using complementary, supplementary, vertical, and parallel-line transversal relationships.',
        'Hallar ángulos desconocidos usando relaciones de ángulos complementarios, suplementarios, opuestos por el vértice y paralelas con transversal.',
      ),
      teach: [
        L(
          'Every SAT angle problem grows from 3 core facts. Complementary angles sum to 90° (a right angle), supplementary angles — including any linear pair sharing a straight line — sum to 180°, and vertical angles across an X-shaped crossing are equal. Knowing 1 angle at an intersection unlocks all 4: if one angle is 65°, its vertical partner is 65° and both adjacent angles are 180° − 65° = 115°.',
          'Todo problema de ángulos del SAT nace de 3 hechos clave. Los ángulos complementarios suman 90° (ángulo recto), los suplementarios —incluido todo par lineal sobre una recta— suman 180°, y los ángulos opuestos por el vértice en un cruce en X son iguales. Conocer 1 ángulo en un cruce revela los 4: si uno mide 65°, su opuesto mide 65° y ambos adyacentes miden 180° − 65° = 115°.',
        ),
        L(
          'When a transversal crosses 2 parallel lines, it creates 8 angles, yet only 2 distinct measures exist (unless the crossing is perpendicular, making all 8 equal to 90°). Corresponding angles (matching corners) and alternate interior angles (Z-pattern between the parallels) are equal. Co-interior (consecutive interior) angles on the same side of the transversal form a C-pattern and are supplementary, summing to 180°.',
          'Cuando una transversal cruza 2 rectas paralelas, forma 8 ángulos, pero solo existen 2 medidas distintas (salvo si es perpendicular y los 8 miden 90°). Los ángulos correspondientes (misma esquina) y los alternos internos (patrón Z entre paralelas) son iguales. Los colaterales internos (mismo lado de la transversal) forman una C y son suplementarios: suman 180°.',
        ),
        L(
          'On algebraic SAT items such as (4x − 12)° and (2x + 24)°, first decide whether the pair is equal (set them equal) or supplementary (sum to 180). Guard against two classic traps: never assume lines are parallel unless the problem explicitly states or marks them parallel, and always re-read whether the question asks for x or for the angle itself.',
          'En ejercicios algebraicos del SAT como (4x − 12)° y (2x + 24)°, decide primero si el par es igual (iguala ambas expresiones) o suplementario (súmalas a 180). Evita dos trampas clásicas: nunca supongas que dos rectas son paralelas salvo que el enunciado lo indique, y verifica siempre si piden x o el ángulo.',
        ),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'scene',
            title: L('Parallel lines + transversal: only 2 angle values across all 8 angles', 'Rectas paralelas + transversal: solo 2 valores en los 8 ángulos'),
            frames: [
              {
                scene: plane([-5, 5], [-5, 5], {
                  segments: [{ from: [-4, 2], to: [4, 2], tone: 'accent' }, { from: [-2, -4], to: [2, 4], tone: 'accent2' }],
                  points: [{ x: 1, y: 2, label: '65°', tone: 'accent' }, { x: -1, y: 2, label: '115°', tone: 'accent2' }],
                }),
                caption: L('At one crossing, adjacent angles form a linear pair: 65° + 115° = 180°.', 'En un cruce, los adyacentes forman par lineal: 65° + 115° = 180°.'),
              },
              {
                scene: plane([-5, 5], [-5, 5], {
                  segments: PAR_BASE,
                  points: [{ x: 1, y: 2, label: '65°', tone: 'accent' }, { x: -1, y: -2, label: '65°', tone: 'accent' }],
                }),
                caption: L('Add a parallel line: alternate interior & corresponding angles stay 65°.', 'Añade una paralela: alternos internos y correspondientes siguen en 65°.'),
              },
              {
                scene: plane([-5, 5], [-5, 5], {
                  segments: PAR_BASE,
                  points: [
                    { x: 1, y: 2, label: '65°', tone: 'accent' },
                    { x: -1, y: 2, label: '115°', tone: 'accent2' },
                    { x: -1, y: -2, label: '65°', tone: 'accent' },
                    { x: 1, y: -2, label: '115°', tone: 'accent2' },
                  ],
                }),
                caption: L('Co-interior angles also sum to 180°: all 8 angles are either 65° or 115°.', 'Los colaterales internos suman 180°: los 8 ángulos son solo 65° o 115°.'),
              },
            ],
          },
        },
        {
          after: 1,
          graphic: {
            kind: 'compare',
            title: L('Parallel-line pairs: Equal vs. Supplementary (180°)', 'Pares en paralelas: iguales frente a suplementarios (180°)'),
            cols: [
              {
                heading: L('Equal pairs: a = b', 'Pares iguales: a = b'),
                tone: 'good',
                steps: [
                  { parts: ['a', 'b'], note: L('Vertical angles (X-pattern)', 'Opuestos por el vértice (X)') },
                  { parts: ['a', 'b'], note: L('Corresponding (F-pattern)', 'Correspondientes (patrón F)') },
                  { parts: ['65°', '65°'], note: L('Alternate interior (Z-pattern)', 'Alternos internos (patrón Z)'), badge: { tone: 'good', text: L('Set equal', 'Iguala') } },
                ],
                footer: L('Acute = acute, obtuse = obtuse.', 'Agudo = agudo, obtuso = obtuso.'),
              },
              {
                heading: L('Supplementary: a + b = 180°', 'Suplementarios: a + b = 180°'),
                tone: 'accent2',
                steps: [
                  { parts: ['a + b', '180°'], note: L('Linear pair on a straight line', 'Par lineal sobre una recta') },
                  { parts: ['a + b', '180°'], note: L('Co-interior (C-pattern)', 'Colaterales internos (patrón C)') },
                  { parts: ['65° + 115°', '180°'], badge: { tone: 'info', text: L('Sum to 180°', 'Suman 180°') } },
                ],
                footer: L('1 acute + 1 obtuse = 180°.', '1 agudo + 1 obtuso = 180°.'),
              },
            ],
          },
        },
      ],
      keyPoints: [
        { label: L('90° vs. 180°', '90° frente a 180°'), text: L('Complementary angles sum to 90°; supplementary angles (and linear pairs) sum to 180°.', 'Los ángulos complementarios suman 90°; los suplementarios (y pares lineales) suman 180°.') },
        { label: L('Vertical angles match', 'Opuestos por el vértice iguales'), text: L('Across any X-shaped intersection, opposite vertical angles always have the same measure.', 'En todo cruce en X, los ángulos opuestos por el vértice siempre tienen la misma medida.') },
        { label: L('Two-angle shortcut', 'Atajo de dos ángulos'), text: L('Across parallel lines, all acute angles match and all obtuse angles match; any acute + obtuse = 180°.', 'En rectas paralelas, todos los agudos coinciden y todos los obtusos coinciden; agudo + obtuso = 180°.') },
        { label: L('Verify parallel first', 'Verifica primero el paralelismo'), text: L('Use parallel-line rules only when parallelism is given or proved by matching angles.', 'Usa reglas de paralelas solo cuando el paralelismo esté dado o demostrado.') },
      ],
      watchOut: L(
        'Do not set co-interior angles equal! If co-interior angles between parallel lines are (3x + 20)° and (2x + 10)°, writing 3x + 20 = 2x + 10 gives x = −10 (impossible). Co-interior angles sum to 180°: (3x + 20) + (2x + 10) = 180 gives 5x + 30 = 180, x = 30, and angles 110° and 70°.',
        '¡No iguales ángulos colaterales internos! Si dos ángulos colaterales entre paralelas miden (3x + 20)° y (2x + 10)°, escribir 3x + 20 = 2x + 10 da x = −10 (imposible). Suman 180°: (3x + 20) + (2x + 10) = 180 da 5x + 30 = 180, x = 30 y ángulos de 110° y 70°.',
      ),
      callout: L('Across parallel lines, every angle pair is either equal or sums to 180°.', 'En rectas paralelas, todo par de ángulos o bien es igual o suma 180°.'),
      interactive: {
        kind: 'steps',
        goal: L('Solve the co-interior angle equation x + 2(2x + 15) = 180 by tapping the part to act on at each step.', 'Resuelve la ecuación de ángulos colaterales x + 2(2x + 15) = 180 tocando la parte a operar en cada paso.'),
        hint: L('Distribute 2 across (2x + 15) first, combine x + 4x, subtract 30, then divide by 5.', 'Distribuye primero 2 sobre (2x + 15), combina x + 4x, resta 30 y luego divide entre 5.'),
        params: { example: GAME191 },
      },
      quiz: quiz('19.1', 'angles-parallel-lines', [
        {
          q: ['Two angles form a linear pair on a straight line. One angle measures 52°. What is the measure, in degrees, of the other angle?', 'Dos ángulos forman un par lineal sobre una recta. Uno mide 52°. ¿Cuánto mide, en grados, el otro ángulo?'],
          choices: ['38', '128', '52', '118'], answer: 1,
          why: ['A linear pair is supplementary (sum 180°): 180 − 52 = 128°. Check: 52 + 128 = 180.', 'Un par lineal es suplementario (suma 180°): 180 − 52 = 128°. Comprobación: 52 + 128 = 180.'],
        },
        {
          q: ['Parallel lines m and n are cut by a transversal. An interior angle on line m measures 114°. What is the measure, in degrees, of its co-interior angle on line n?', 'Las rectas paralelas m y n son cortadas por una transversal. Un ángulo interior en m mide 114°. ¿Cuánto mide, en grados, su ángulo colateral interno en n?'],
          choices: ['114', '24', '66', '76'], answer: 2,
          why: ['Co-interior angles between parallel lines sum to 180°: 180 − 114 = 66°. Check: 114 + 66 = 180.', 'Los ángulos colaterales internos entre paralelas suman 180°: 180 − 114 = 66°. Comprobación: 114 + 66 = 180.'],
        },
        {
          q: ['Parallel lines p and q are cut by a transversal, forming 8 angles. If one acute angle measures 48°, which statement must be true?', 'Las rectas paralelas p y q son cortadas por una transversal formando 8 ángulos. Si un ángulo agudo mide 48°, ¿qué afirmación es necesariamente cierta?'],
          choices: [
            ['Every obtuse angle measures 132° and every acute angle measures 48°.', 'Todo ángulo obtuso mide 132° y todo ángulo agudo mide 48°.'],
            ['Every obtuse angle measures 142° and every acute angle measures 48°.', 'Todo ángulo obtuso mide 142° y todo ángulo agudo mide 48°.'],
            ['Alternate interior angles sum to 180° while co-interior angles equal 48°.', 'Los alternos internos suman 180° y los colaterales internos miden 48°.'],
            ['The other four angles on line q depend on the distance between p and q.', 'Los otros cuatro ángulos en q dependen de la distancia entre p y q.'],
          ],
          answer: 0,
          why: ['Only 2 angle measures exist across parallel lines: 48° and 180° − 48° = 132°. Distance between parallel lines never changes the angles.', 'Solo existen 2 medidas en paralelas: 48° y 180° − 48° = 132°. La distancia entre las paralelas nunca cambia los ángulos.'],
        },
        {
          q: ['Parallel lines are cut by a transversal so that a pair of alternate interior angles measure (5x − 8)° and (3x + 26)°. What is the value of x?', 'Dos rectas paralelas son cortadas por una transversal de modo que dos ángulos alternos internos miden (5x − 8)° y (3x + 26)°. ¿Cuál es el valor de x?'],
          choices: ['9', '20', '77', '17'], answer: 3,
          why: ['Alternate interior angles are equal: 5x − 8 = 3x + 26 gives 2x = 34, so x = 17. Check: 5(17) − 8 = 77 and 3(17) + 26 = 77.', 'Los ángulos alternos internos son iguales: 5x − 8 = 3x + 26 da 2x = 34, así que x = 17. Comprobación: 5(17) − 8 = 77 y 3(17) + 26 = 77.'],
        },
        {
          q: ['Parallel lines are cut by a transversal so that two co-interior angles measure (4x + 12)° and (2x + 18)°. What is the measure, in degrees, of the larger angle?', 'Dos rectas paralelas son cortadas por una transversal de modo que dos ángulos colaterales internos miden (4x + 12)° y (2x + 18)°. ¿Cuánto mide, en grados, el ángulo mayor?'],
          choices: ['25', '68', '112', '122'], answer: 2,
          why: ['Co-interior angles sum to 180°: (4x + 12) + (2x + 18) = 180 gives 6x + 30 = 180, so x = 25. The angles are 4(25) + 12 = 112° and 2(25) + 18 = 68°; the larger is 112°.', 'Los colaterales internos suman 180°: (4x + 12) + (2x + 18) = 180 da 6x + 30 = 180, así que x = 25. Los ángulos miden 4(25) + 12 = 112° y 2(25) + 18 = 68°; el mayor es 112°.'],
        },
      ]),
    },

    /* ---------- 19.2 ---------- */
    {
      id: '19.2', unitId: 'u19', skill: 'triangle-theorems', minutes: 13,
      examples: EX192, figure: FIG192,
      title: L('Triangle Angle Sum, Exterior Angles & Isosceles Triangles', 'Suma de ángulos, ángulo exterior y triángulos isósceles'),
      objective: L(
        'Compute missing interior and exterior angles using triangle angle sums, isosceles symmetry, and the Triangle Inequality.',
        'Calcular ángulos interiores y exteriores usando la suma de ángulos del triángulo, la simetría isósceles y la desigualdad triangular.',
      ),
      teach: [
        L(
          'In every triangle, the 3 interior angles sum to 180° (A + B + C = 180°), because drawing a line parallel to the base through the top vertex aligns all 3 angles into a straight line. Extending any side forms an exterior angle supplementary to the adjacent corner. Since the two remote interior angles are also supplementary to that corner, the Exterior Angle Theorem gives a major SAT shortcut: exterior angle = sum of the two remote interior angles.',
          'En todo triángulo, los 3 ángulos interiores suman 180° (A + B + C = 180°), pues trazar una paralela a la base por el vértice superior reúne los 3 ángulos en una recta. Prolongar un lado crea un ángulo exterior suplementario al ángulo adyacente. Como los dos interiores remotos también son suplementarios a esa esquina, el teorema del ángulo exterior da un gran atajo del SAT: ángulo exterior = suma de los dos interiores remotos.',
        ),
        L(
          'Side lengths and opposite angles move together: the longest side always sits opposite the largest angle. An isosceles triangle has 2 equal sides (legs), forcing the 2 angles opposite those sides (the base angles) to match — so knowing 1 angle reveals all 3. An equilateral triangle has all 3 sides equal, locking every interior angle at 180° ÷ 3 = 60° (a 60°–60°–60° triangle).',
          'Los lados y los ángulos opuestos se corresponden: el lado mayor siempre se opone al ángulo mayor. Un triángulo isósceles tiene 2 lados iguales, lo que obliga a que los 2 ángulos opuestos a esos lados (los ángulos base) sean iguales: conocer 1 ángulo revela los 3. Un triángulo equilátero tiene los 3 lados iguales, fijando cada ángulo en 180° ÷ 3 = 60° (un triángulo 60°–60°–60°).',
        ),
        L(
          'Three lengths form a closed triangle only if the sum of any two strictly exceeds the third (a + b > c). Given sides a and b, the third side c must satisfy |a − b| < c < a + b — strict inequalities, because equality flattens the triangle to zero area. On SAT isosceles questions, always check whether the given angle is the vertex angle or a base angle before solving.',
          'Tres longitudes cierran un triángulo solo si la suma de cualesquiera dos supera estrictamente a la tercera (a + b > c). Dados los lados a y b, el tercer lado c debe cumplir |a − b| < c < a + b —desigualdades estrictas, pues la igualdad aplasta el triángulo con área cero. En problemas isósceles del SAT, verifica siempre si el ángulo dado es el del vértice o uno de la base.',
        ),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'scene',
            title: L('Exterior Angle Theorem: jump straight from 2 remote angles to the exterior', 'Teorema del ángulo exterior: pasa directo de 2 ángulos remotos al exterior'),
            frames: [
              {
                scene: TRI_EXT('55°', '65°', 'E'),
                caption: L('Start with two remote interior angles: 55° and 65°.', 'Empieza con dos ángulos interiores remotos: 55° y 65°.'),
              },
              {
                scene: TRI_EXT('55°', '65°', '60° | E'),
                caption: L('The third interior corner is 180° − 120° = 60°, supplementary to E.', 'El tercer ángulo interior mide 180° − 120° = 60°, suplementario a E.'),
              },
              {
                scene: TRI_EXT('55°', '65°', 'E = 120°', 'good'),
                caption: L('Shortcut: E = 55° + 65° = 120° without ever computing 60°!', 'Atajo: E = 55° + 65° = 120° sin tener que calcular 60°.'),
              },
            ],
          },
        },
        {
          after: 1,
          graphic: {
            kind: 'ladder',
            title: L('2-step SAT shortcut using the Exterior Angle Theorem', 'Atajo del SAT en 2 pasos con el teorema del ángulo exterior'),
            steps: [
              { parts: ['(2x + 10) + (x + 20)', '120'], note: L('Remote angles sum to exterior 120°', 'Los remotos suman el exterior 120°') },
              { parts: ['3x + 30', '120'], op: '−30', note: L('Combine like terms, then subtract 30', 'Combina términos y resta 30') },
              { parts: ['3x', '90'], op: '÷3', note: L('Divide both sides by 3', 'Divide ambos lados entre 3') },
              { parts: ['x', '30'], badge: { tone: 'good', text: L('Angles 70° and 50°', 'Ángulos de 70° y 50°') } },
            ],
            check: L('Check: 70° + 50° = 120°', 'Comprueba: 70° + 50° = 120°'),
          },
        },
      ],
      keyPoints: [
        { label: L('Interior sum = 180°', 'Suma interior = 180°'), text: L('In every triangle, A + B + C = 180°.', 'En todo triángulo, A + B + C = 180°.') },
        { label: L('Exterior Angle Theorem', 'Teorema del ángulo exterior'), text: L('Any exterior angle equals the sum of the 2 remote interior angles, saving an entire step.', 'Todo ángulo exterior equivale a la suma de los 2 interiores remotos, ahorrando un paso completo.') },
        { label: L('Isosceles & equilateral', 'Isósceles y equilátero'), text: L('Equal sides force equal opposite angles; equilateral triangles always have 60°–60°–60° angles.', 'Lados iguales implican ángulos opuestos iguales; un equilátero siempre tiene ángulos de 60°–60°–60°.') },
        { label: L('Triangle Inequality', 'Desigualdad triangular'), text: L('For sides a, b, c, strictly |a − b| < c < a + b (equality collapses flat).', 'Para lados a, b, c, estrictamente |a − b| < c < a + b (la igualdad lo aplasta).') },
      ],
      watchOut: L(
        'Do not confuse a vertex angle with a base angle in an isosceles triangle, and do not allow equality in the Triangle Inequality. With vertex angle 40°, the two base angles share 180° − 40° = 140°, giving 70° each (not 40° and 100°). Also, sides 5, 7, and 12 cannot make a triangle because 5 + 7 = 12 is not strictly greater than 12.',
        'No confundas el ángulo del vértice con uno de la base en un isósceles ni permitas igualdad en la desigualdad triangular. Con vértice de 40°, los dos ángulos base comparten 180° − 40° = 140°, dando 70° cada uno (no 40° y 100°). Además, lados 5, 7 y 12 no forman triángulo porque 5 + 7 = 12 no es estrictamente mayor que 12.',
      ),
      callout: L('An exterior angle equals the sum of the two remote interior angles.', 'Un ángulo exterior es igual a la suma de los dos ángulos interiores no adyacentes.'),
      interactive: {
        kind: 'steps',
        goal: L('Solve the isosceles exterior-angle equation 2(x + 12) = 3x − 14 by tapping the right part at each step.', 'Resuelve la ecuación isósceles de ángulo exterior 2(x + 12) = 3x − 14 tocando la parte correcta en cada paso.'),
        hint: L('Distribute 2 across (x + 12) first, subtract 2x from both sides, then add 14.', 'Distribuye primero 2 sobre (x + 12), resta 2x a ambos lados y luego suma 14.'),
        params: { example: GAME192 },
      },
      quiz: quiz('19.2', 'triangle-theorems', [
        {
          q: ['Two interior angles of a triangle measure 47° and 68°. What is the measure, in degrees, of the third interior angle?', 'Dos ángulos interiores de un triángulo miden 47° y 68°. ¿Cuánto mide, en grados, el tercer ángulo interior?'],
          choices: ['115', '55', '65', '75'], answer: 2,
          why: ['Interior angles sum to 180°: 47 + 68 = 115, and 180 − 115 = 65°. Check: 47 + 68 + 65 = 180.', 'Los ángulos interiores suman 180°: 47 + 68 = 115, y 180 − 115 = 65°. Comprobación: 47 + 68 + 65 = 180.'],
        },
        {
          q: ['Two remote interior angles of a triangle measure 54° and 73°. What is the measure, in degrees, of the exterior angle at the third vertex?', 'Dos ángulos interiores no adyacentes de un triángulo miden 54° y 73°. ¿Cuánto mide, en grados, el ángulo exterior en el tercer vértice?'],
          choices: ['127', '53', '117', '137'], answer: 0,
          why: ['By the Exterior Angle Theorem, exterior = 54 + 73 = 127°. Check: the adjacent interior angle is 180 − 127 = 53°.', 'Por el teorema del ángulo exterior, exterior = 54 + 73 = 127°. Comprobación: el interior adyacente es 180 − 127 = 53°.'],
        },
        {
          q: ['Two sides of a triangle have lengths 6 and 10. Which value CANNOT be the length of the third side?', 'Dos lados de un triángulo miden 6 y 10. ¿Qué valor NO puede ser la longitud del tercer lado?'],
          choices: ['5', '10', '15', '16'], answer: 3,
          why: ['By the Triangle Inequality, 10 − 6 < c < 10 + 6, so 4 < c < 16 strictly. A side of 16 gives 6 + 10 = 16, flattening the triangle.', 'Por la desigualdad triangular, 10 − 6 < c < 10 + 6, así que 4 < c < 16 estrictamente. Un lado de 16 da 6 + 10 = 16 y aplasta el triángulo.'],
        },
        {
          q: ['In an isosceles triangle, the two equal legs meet at a vertex angle of 52°. What is the measure, in degrees, of each base angle?', 'En un triángulo isósceles, los dos lados iguales forman un ángulo en el vértice de 52°. ¿Cuánto mide, en grados, cada ángulo de la base?'],
          choices: ['52', '64', '76', '128'], answer: 1,
          why: ['The two equal base angles share 180 − 52 = 128°, so each measures 128 ÷ 2 = 64°. Check: 52 + 64 + 64 = 180.', 'Los dos ángulos base iguales reparten 180 − 52 = 128°, así que cada uno mide 128 ÷ 2 = 64°. Comprobación: 52 + 64 + 64 = 180.'],
        },
        {
          q: ['In a triangle, two remote interior angles measure (2x + 12)° and (x + 18)°, and the exterior angle measures (4x − 4)°. What is the measure, in degrees, of the exterior angle?', 'En un triángulo, dos ángulos interiores remotos miden (2x + 12)° y (x + 18)°, y el ángulo exterior mide (4x − 4)°. ¿Cuánto mide, en grados, el ángulo exterior?'],
          choices: ['132', '34', '48', '80'], answer: 0,
          why: ['(2x + 12) + (x + 18) = 4x − 4 gives 3x + 30 = 4x − 4, so x = 34. The exterior angle is 4(34) − 4 = 132° (and remote angles 80° + 52° = 132°).', '(2x + 12) + (x + 18) = 4x − 4 da 3x + 30 = 4x − 4, así que x = 34. El exterior mide 4(34) − 4 = 132° (y los remotos 80° + 52° = 132°).'],
        },
      ]),
    },

    /* ---------- 19.3 ---------- */
    {
      id: '19.3', unitId: 'u19', skill: 'similar-congruent-triangles', minutes: 14,
      examples: EX193, figure: FIG193,
      title: L('Similar & Congruent Triangles (Scale Ratios)', 'Triángulos semejantes y congruentes (razones de escala)'),
      objective: L(
        'Prove triangles congruent or similar and use scale factor k and area factor k² to find unknown sides and areas.',
        'Demostrar congruencia o semejanza de triángulos y usar los factores k y k² para hallar lados y áreas desconocidos.',
      ),
      teach: [
        L(
          'Congruent triangles are exact copies (identical angles and side lengths), proved by 5 criteria: SSS, SAS, ASA, AAS, and HL for right triangles. Watch out: AAA guarantees only shape (similarity), and SSA can produce 2 different triangles. Similar triangles share equal corresponding angles with every side scaled by 1 constant factor k. On the SAT, AA similarity is king: once 2 angles match, the third must also match because every triangle sums to 180°.',
          'Los triángulos congruentes son copias exactas (mismos ángulos y lados), probados por 5 criterios: LLL (SSS), LAL (SAS), ALA (ASA), AAL (AAS) y HC (HL) en rectángulos. Cuidado: AAA solo asegura forma (semejanza) y LLA (SSA) puede formar 2 triángulos distintos. Los semejantes comparten ángulos iguales con cada lado escalado por 1 factor k. En el SAT manda AA: si coinciden 2 ángulos, el tercero coincide porque todo triángulo suma 180°.',
        ),
        L(
          'Two SAT layouts trigger AA similarity right away whenever parallel segments appear. In nested triangles (a segment parallel to the base inside a larger triangle), corresponding angles match; in bowtie triangles between parallel bases, vertical and alternate interior angles match. Match corresponding sides opposite equal angles — and in nested triangles, remember the large side is the FULL length (top piece plus bottom piece), not the bottom piece alone!',
          'Dos figuras del SAT activan semejanza AA en cuanto hay segmentos paralelos. En triángulos anidados (un segmento paralelo a la base dentro de un triángulo mayor) coinciden los ángulos correspondientes; en reloj de arena entre bases paralelas coinciden opuestos por el vértice y alternos internos. Empareja lados opuestos a ángulos iguales —y en anidados recuerda que el lado grande es la longitud COMPLETA (tramo superior más inferior), no solo el inferior.',
        ),
        L(
          'When every side scales by factor k, every linear measure — side, altitude, and perimeter — multiplies by k. Area, however, multiplies by k², because area = (1/2) · base · height scales both dimensions (k × k = k²). For instance, tripling all sides (k = 3) triples perimeter (×3) but multiplies area by 3² = 9.',
          'Cuando cada lado se escala por un factor k, toda medida lineal —lado, altura y perímetro— se multiplica por k. El área, en cambio, se multiplica por k², pues área = (1/2) · base · altura escala ambas dimensiones (k × k = k²). Por ejemplo, triplicar los lados (k = 3) triplica el perímetro (×3) pero multiplica el área por 3² = 9.',
        ),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'scene',
            title: L('Nested similar triangles with parallel bases (scale factor k = 2)', 'Triángulos semejantes anidados con bases paralelas (escala k = 2)'),
            frames: [
              {
                scene: NESTED_TRI('3', '3', '4', 'x'),
                caption: L('Parallel bases force equal corresponding angles (AA similarity).', 'Las bases paralelas obligan a ángulos correspondientes iguales (semejanza AA).'),
              },
              {
                scene: NESTED_TRI('3', '3 + 3 = 6', '4', 'x'),
                caption: L('Full large side = 3 + 3 = 6, so scale factor k = 6 / 3 = 2.', 'Lado completo grande = 3 + 3 = 6, así que el factor de escala es k = 6 / 3 = 2.'),
              },
              {
                scene: NESTED_TRI('3', '6', '4', '8', 'good'),
                caption: L('Base scales by k = 2 (4 × 2 = 8), while area scales by k² = 4!', 'La base escala por k = 2 (4 × 2 = 8), ¡mientras el área escala por k² = 4!'),
              },
            ],
          },
        },
        {
          after: 2,
          graphic: {
            kind: 'compare',
            title: L('Length ratio k vs. Area ratio k² (example: k = 3)', 'Razón lineal k frente a razón de área k² (ejemplo: k = 3)'),
            cols: [
              {
                heading: L('Lengths & Perimeter: × k', 'Longitudes y perímetro: × k'),
                tone: 'accent',
                steps: [
                  { parts: ['4 × 3', '12'], note: L('Each side multiplies by 3', 'Cada lado se multiplica por 3') },
                  { parts: ['12 × 3', '36'], badge: { tone: 'info', text: L('Linear: ×3', 'Lineal: ×3') } },
                ],
                footer: L('1D lengths scale by k.', 'Las medidas 1D escalan por k.'),
              },
              {
                heading: L('Area: × k²', 'Área: × k²'),
                tone: 'good',
                steps: [
                  { parts: ['k²', '3² = 9'], note: L('Square the scale factor first', 'Eleva primero la escala al cuadrado') },
                  { parts: ['6 × 9', '54'], badge: { tone: 'good', text: L('Area: ×9', 'Área: ×9') } },
                ],
                footer: L('2D area scales by k².', 'El área 2D escala por k².'),
              },
            ],
          },
        },
      ],
      keyPoints: [
        { label: L('Congruence vs. traps', 'Congruencia frente a trampas'), text: L('SSS, SAS, ASA, AAS, and HL prove congruence; AAA proves similarity only and SSA fails.', 'LLL (SSS), LAL (SAS), ALA (ASA), AAL (AAS) y HC (HL) prueban congruencia; AAA solo semejanza y LLA (SSA) falla.') },
        { label: L('AA similarity is king', 'La semejanza AA manda'), text: L('If 2 angles of one triangle match 2 angles of another, the triangles are similar.', 'Si 2 ángulos de un triángulo coinciden con 2 de otro, los triángulos son semejantes.') },
        { label: L('Full side in nested triangles', 'Lado completo en anidados'), text: L('Always pair top piece over (top + bottom) when comparing to the two parallel bases.', 'Empareja siempre el tramo superior sobre (superior + inferior) al comparar las dos bases paralelas.') },
        { label: L('Lengths × k, Area × k²', 'Lados × k, Área × k²'), text: L('Sides, altitudes, and perimeter scale by k, whereas area scales by k².', 'Lados, alturas y perímetro escalan por k, mientras que el área escala por k².') },
      ],
      watchOut: L(
        'Avoid two frequent SAT traps: (1) In nested triangles with top piece 6 and bottom piece 3, the full side is 6 + 3 = 9 (ratio 6 / 9 = 2 / 3), NOT 6 / 3 = 2. (2) Never scale area by k: doubling every side (k = 2) multiplies area by 2² = 4, not 2.',
        'Evita dos trampas frecuentes del SAT: (1) En triángulos anidados con tramo superior 6 e inferior 3, el lado completo es 6 + 3 = 9 (razón 6 / 9 = 2 / 3), NO 6 / 3 = 2. (2) Nunca escales áreas por k: duplicar cada lado (k = 2) multiplica el área por 2² = 4, no por 2.',
      ),
      callout: L('Match sides opposite equal angles, and square the scale factor for area: k².', 'Empareja lados opuestos a ángulos iguales y eleva al cuadrado la escala para el área: k².'),
      interactive: {
        kind: 'steps',
        goal: L('Solve the nested-triangle proportion 6 / (6 + 4) = 9 / x by tapping the part to act on at each step.', 'Resuelve la proporción de triángulos anidados 6 / (6 + 4) = 9 / x tocando la parte correcta en cada paso.'),
        hint: L('Add 6 + 4 first to find the full large side (10), reduce 6 / 10 to 3 / 5, then clear denominators.', 'Suma primero 6 + 4 para hallar el lado grande completo (10), reduce 6 / 10 a 3 / 5 y despeja denominadores.'),
        params: { example: GAME193 },
      },
      quiz: quiz('19.3', 'similar-congruent-triangles', [
        {
          q: ['Two triangles are similar with scale factor 3 from the smaller to the larger. If a side of the smaller triangle has length 7, what is the length of the corresponding side of the larger triangle?', 'Dos triángulos son semejantes con factor de escala 3 del menor al mayor. Si un lado del menor mide 7, ¿cuánto mide el lado correspondiente del mayor?'],
          choices: ['21', '10', '14', '63'], answer: 0,
          why: ['Corresponding sides scale by factor k = 3: 7 × 3 = 21. Check: 21 / 7 = 3.', 'Los lados correspondientes escalan por k = 3: 7 × 3 = 21. Comprobación: 21 / 7 = 3.'],
        },
        {
          q: ['Which combination of matching parts does NOT guarantee that two triangles are congruent?', '¿Qué combinación de elementos iguales NO garantiza que dos triángulos sean congruentes?'],
          choices: [
            ['SSS (Side–Side–Side)', 'LLL (Lado–Lado–Lado)'],
            ['SAS (Side–Angle–Side)', 'LAL (Lado–Ángulo–Lado)'],
            ['ASA (Angle–Side–Angle)', 'ALA (Ángulo–Lado–Ángulo)'],
            ['SSA (Side–Side–Angle)', 'LLA (Lado–Lado–Ángulo)'],
          ],
          answer: 3,
          why: ['SSA can swing the second side to form 2 distinct triangles unless the angle is 90° (HL). SSS, SAS, and ASA all lock in a unique congruent triangle.', 'LLA (SSA) puede girar el segundo lado y formar 2 triángulos distintos salvo que el ángulo sea de 90° (HC). LLL, LAL y ALA fijan un único triángulo congruente.'],
        },
        {
          q: ['In nested triangles with a segment parallel to the base, the top left piece is 4, the lower left piece is 6, and the parallel segment is 6. What is the length of the large base?', 'En triángulos anidados con un segmento paralelo a la base, el tramo superior izquierdo mide 4, el inferior mide 6 y el segmento paralelo mide 6. ¿Cuánto mide la base grande?'],
          choices: ['9', '15', '12', '16'], answer: 1,
          why: ['The full large left side is 4 + 6 = 10, so 4 / 10 = 6 / x gives 4x = 60 and x = 15. Check: 4 / 10 = 6 / 15 = 0.4.', 'El lado izquierdo completo mide 4 + 6 = 10, así que 4 / 10 = 6 / x da 4x = 60 y x = 15. Comprobación: 4 / 10 = 6 / 15 = 0.4.'],
        },
        {
          q: ['Two similar triangles have corresponding sides of length 4 and 12. If the area of the smaller triangle is 10, what is the area of the larger triangle?', 'Dos triángulos semejantes tienen lados correspondientes de longitud 4 y 12. Si el área del triángulo menor es 10, ¿cuál es el área del triángulo mayor?'],
          choices: ['30', '40', '90', '120'], answer: 2,
          why: ['The length scale factor is k = 12 / 4 = 3, so the area scale factor is k² = 3² = 9. Large area = 10 × 9 = 90.', 'El factor lineal es k = 12 / 4 = 3, así que el factor de área es k² = 3² = 9. Área grande = 10 × 9 = 90.'],
        },
        {
          q: ['Two bowtie similar triangles between parallel bases have corresponding altitudes 5 and 15. If the larger triangle has perimeter 54, what is the perimeter of the smaller triangle?', 'Dos triángulos semejantes en reloj de arena entre bases paralelas tienen alturas correspondientes de 5 y 15. Si el mayor tiene perímetro 54, ¿cuál es el perímetro del menor?'],
          choices: ['6', '18', '27', '36'], answer: 1,
          why: ['The scale factor is k = 15 / 5 = 3. Perimeter is a 1D length, so it scales by k (not k²): 54 ÷ 3 = 18. Check: 18 × 3 = 54.', 'El factor de escala es k = 15 / 5 = 3. El perímetro es una longitud 1D, así que escala por k (no por k²): 54 ÷ 3 = 18. Comprobación: 18 × 3 = 54.'],
        },
      ]),
    },

    /* ---------- 19.4 ---------- */
    {
      id: '19.4', unitId: 'u19', skill: 'pythagorean-special-triangles', minutes: 15,
      examples: EX194, figure: FIG194,
      title: L('Pythagorean Theorem & Special Right Triangles', 'Teorema de Pitágoras y triángulos rectángulos especiales'),
      objective: L(
        'Solve right triangles and coordinate distances using a² + b² = c², Pythagorean triples, and 45°–45°–90° / 30°–60°–90° ratios.',
        'Resolver triángulos rectángulos y distancias en el plano usando a² + b² = c², ternas pitagóricas y razones 45°–45°–90° y 30°–60°–90°.',
      ),
      teach: [
        L(
          'In every right triangle, the squares of the two legs equal the square of the hypotenuse (the longest side, opposite 90°): a² + b² = c². Memorizing four SAT Pythagorean triples — 3–4–5, 5–12–13, 8–15–17, and 7–24–25 — plus scaled multiples like 6–8–10, 9–12–15, and 10–24–26 saves valuable minutes. The coordinate distance formula d = √((x₂ − x₁)² + (y₂ − y₁)²) is simply Pythagoras with horizontal leg Δx and vertical leg Δy.',
          'En todo triángulo rectángulo, la suma de los cuadrados de los catetos iguala el cuadrado de la hipotenusa (el lado mayor, opuesto a 90°): a² + b² = c². Memorizar cuatro ternas pitagóricas del SAT —3–4–5, 5–12–13, 8–15–17 y 7–24–25— junto con múltiplos como 6–8–10, 9–12–15 y 10–24–26 ahorra minutos valiosos. La fórmula de distancia d = √((x₂ − x₁)² + (y₂ − y₁)²) es simplemente Pitágoras con catetos Δx y Δy.',
        ),
        L(
          'The Digital SAT reference sheet provides two special right triangles that appear constantly. Cutting a square along its diagonal forms a 45°–45°–90° isosceles right triangle with side ratio x : x : x√2 (leg : leg : hypotenuse). Cutting an equilateral triangle along its altitude forms a 30°–60°–90° triangle with side ratio x : x√3 : 2x (short leg opposite 30° : long leg opposite 60° : hypotenuse opposite 90°).',
          'La hoja de referencia del Digital SAT incluye dos triángulos rectángulos especiales muy frecuentes. Cortar un cuadrado por su diagonal forma un triángulo rectángulo isósceles 45°–45°–90° con razón x : x : x√2 (cateto : cateto : hipotenusa). Cortar un triángulo equilátero por su altura forma un triángulo 30°–60°–90° con razón x : x√3 : 2x (cateto corto frente a 30° : largo frente a 60° : hipotenusa frente a 90°).',
        ),
        L(
          'Master working backward in special triangles too: from the hypotenuse of a 45°–45°–90° triangle, divide by √2; from the 60° leg of a 30°–60°–90° triangle, divide by √3 to find the short leg first, then double it for the hypotenuse. Before plugging into a² + b² = c², always identify which side is the hypotenuse c — when c is given, you must subtract (a² = c² − b²), not add.',
          'Domina también el camino inverso en triángulos especiales: desde la hipotenusa de un 45°–45°–90°, divide entre √2; desde el cateto de 60° en un 30°–60°–90°, divide entre √3 para hallar primero el cateto corto y luego duplícalo para la hipotenusa. Antes de sustituir en a² + b² = c², identifica siempre cuál es la hipotenusa c: si c es dato, debes restar (a² = c² − b²), no sumar.',
        ),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'scene',
            title: L('Coordinate distance is hidden Pythagoras: a 3–4–5 right triangle', 'La distancia en el plano es Pitágoras oculto: triángulo 3–4–5'),
            frames: [
              {
                scene: RT_345(0),
                caption: L('Draw horizontal leg Δx = 5 − 1 = 4 and vertical leg Δy = 4 − 1 = 3.', 'Traza el cateto horizontal Δx = 5 − 1 = 4 y el vertical Δy = 4 − 1 = 3.'),
              },
              {
                scene: RT_345(1),
                caption: L('Connect (1, 1) to (5, 4) to form the hypotenuse c.', 'Une (1, 1) con (5, 4) para formar la hipotenusa c.'),
              },
              {
                scene: RT_345(2),
                caption: L('4² + 3² = 16 + 9 = 25, so hypotenuse c = √25 = 5!', '4² + 3² = 16 + 9 = 25, así que la hipotenusa es c = √25 = 5.'),
              },
            ],
          },
        },
        {
          after: 1,
          graphic: {
            kind: 'compare',
            title: L('Special right triangle ratio ladders', 'Escaleras de razones de triángulos rectángulos especiales'),
            cols: [
              {
                heading: L('45°–45°–90° (Half square)', '45°–45°–90° (Medio cuadrado)'),
                tone: 'accent',
                steps: [
                  { parts: ['45° : 45° : 90°'], note: L('Angles', 'Ángulos') },
                  { parts: ['x : x : x√2'], note: L('Side ratio', 'Razón de lados') },
                  { parts: ['5 : 5 : 5√2'], badge: { tone: 'info', text: L('Diagonal = leg × √2', 'Diagonal = cateto × √2') } },
                ],
                footer: L('Two equal legs; multiply by √2 for hypotenuse.', 'Dos catetos iguales; multiplica por √2 para la hipotenusa.'),
              },
              {
                heading: L('30°–60°–90° (Half equilateral)', '30°–60°–90° (Medio equilátero)'),
                tone: 'good',
                steps: [
                  { parts: ['30° : 60° : 90°'], note: L('Angles', 'Ángulos') },
                  { parts: ['x : x√3 : 2x'], note: L('Side ratio', 'Razón de lados') },
                  { parts: ['6 : 6√3 : 12'], badge: { tone: 'good', text: L('Hypotenuse = 2 × short', 'Hipotenusa = 2 × corto') } },
                ],
                footer: L('Always find the 30° short leg x first.', 'Halla siempre primero el cateto corto x de 30°.'),
              },
            ],
          },
        },
      ],
      keyPoints: [
        { label: L('Hypotenuse alone as c', 'Hipotenusa sola como c'), text: L('In a² + b² = c², c is always opposite 90°; subtract (c² − b²) when solving for a leg.', 'En a² + b² = c², c siempre se opone a 90°; resta (c² − b²) al buscar un cateto.') },
        { label: L('SAT Pythagorean triples', 'Ternas pitagóricas del SAT'), text: L('Memorize 3–4–5 (6–8–10, 9–12–15), 5–12–13, 8–15–17, and 7–24–25 for instant answers.', 'Memoriza 3–4–5 (6–8–10, 9–12–15), 5–12–13, 8–15–17 y 7–24–25 para respuestas rápidas.') },
        { label: L('45°–45°–90° & 30°–60°–90°', '45°–45°–90° y 30°–60°–90°'), text: L('45°–45°–90° uses x : x : x√2; 30°–60°–90° uses x : x√3 : 2x.', '45°–45°–90° usa x : x : x√2; 30°–60°–90° usa x : x√3 : 2x.') },
        { label: L('Distance = Pythagoras', 'Distancia = Pitágoras'), text: L('Build a right triangle from Δx and Δy so d = √((Δx)² + (Δy)²).', 'Forma un triángulo rectángulo con Δx y Δy para que d = √((Δx)² + (Δy)²).') },
      ],
      watchOut: L(
        'Do not put the hypotenuse into a or b, and do not swap √2 and √3. For a right triangle with leg 5 and hypotenuse 13, adding 5² + 13² = 194 is wrong — solve 5² + b² = 13² to get b² = 169 − 25 = 144 and b = 12.',
        'No pongas la hipotenusa en a o b ni intercambies √2 y √3. En un triángulo rectángulo con cateto 5 e hipotenusa 13, sumar 5² + 13² = 194 es erróneo: resuelve 5² + b² = 13² para obtener b² = 169 − 25 = 144 y b = 12.',
      ),
      callout: L('Spot triples first, put the hypotenuse alone as c, and match 30°–60°–90° to x : x√3 : 2x.', 'Busca ternas primero, deja la hipotenusa sola como c y usa x : x√3 : 2x en 30°–60°–90°.'),
      interactive: {
        kind: 'steps',
        goal: L('Find the altitude h and area A = 4h of an equilateral triangle with side 8 by tapping the part to act on at each step.', 'Halla la altura h y el área A = 4h de un triángulo equilátero de lado 8 tocando la parte correcta en cada paso.'),
        hint: L('Evaluate 4² and 8² first, subtract 16 to isolate h², take √48 = 4√3, then substitute h into A = 4h.', 'Evalúa primero 4² y 8², resta 16 para aislar h², saca √48 = 4√3 y sustituye h en A = 4h.'),
        params: { example: GAME194 },
      },
      quiz: quiz('19.4', 'pythagorean-special-triangles', [
        {
          q: ['A right triangle has legs of length 8 and 15. What is the length of its hypotenuse?', 'Un triángulo rectángulo tiene catetos de longitud 8 y 15. ¿Cuál es la longitud de su hipotenusa?'],
          choices: ['23', '17', '13', '19'], answer: 1,
          why: ['8² + 15² = 64 + 225 = 289, and √289 = 17 (the 8–15–17 Pythagorean triple).', '8² + 15² = 64 + 225 = 289, y √289 = 17 (la terna pitagórica 8–15–17).'],
        },
        {
          q: ['A right triangle has hypotenuse 25 and one leg of length 7. What is the length of the other leg?', 'Un triángulo rectángulo tiene hipotenusa 25 y un cateto de longitud 7. ¿Cuánto mide el otro cateto?'],
          choices: ['18', '26', '32', '24'], answer: 3,
          why: ['7² + b² = 25² gives 49 + b² = 625, so b² = 576 and b = 24 (the 7–24–25 triple).', '7² + b² = 25² da 49 + b² = 625, así que b² = 576 y b = 24 (la terna 7–24–25).'],
        },
        {
          q: ['A square has side length 6. What is the exact length of its diagonal?', 'Un cuadrado tiene lado de longitud 6. ¿Cuál es la longitud exacta de su diagonal?'],
          choices: ['6√2', '6√3', '12', '3√2'], answer: 0,
          why: ['A square’s diagonal creates a 45°–45°–90° triangle with legs 6 and 6, so diagonal = 6√2. Check: 6² + 6² = 72 = (6√2)².', 'La diagonal de un cuadrado forma un triángulo 45°–45°–90° con catetos 6 y 6, así que diagonal = 6√2. Comprobación: 6² + 6² = 72 = (6√2)².'],
        },
        {
          q: ['In a 30°–60°–90° triangle, the side opposite the 30° angle has length 9. What is the length of the hypotenuse?', 'En un triángulo 30°–60°–90°, el lado opuesto al ángulo de 30° mide 9. ¿Cuál es la longitud de la hipotenusa?'],
          choices: ['9√2', '9√3', '18', '27'], answer: 2,
          why: ['In a 30°–60°–90° triangle, the side ratio is x : x√3 : 2x. With short leg x = 9, the hypotenuse is 2 × 9 = 18.', 'En un triángulo 30°–60°–90°, la razón es x : x√3 : 2x. Con cateto corto x = 9, la hipotenusa es 2 × 9 = 18.'],
        },
        {
          q: ['What is the distance between the points (−1, 2) and (11, 7) in the coordinate plane?', '¿Cuál es la distancia entre los puntos (−1, 2) y (11, 7) en el plano de coordenadas?'],
          choices: ['17', '13', '11', '15'], answer: 1,
          why: ['Δx = 11 − (−1) = 12 and Δy = 7 − 2 = 5. By Pythagoras, d² = 12² + 5² = 144 + 25 = 169, so d = 13 (5–12–13 triple).', 'Δx = 11 − (−1) = 12 y Δy = 7 − 2 = 5. Por Pitágoras, d² = 12² + 5² = 144 + 25 = 169, así que d = 13 (terna 5–12–13).'],
        },
      ]),
    },
  ],
}

/* ---------- Practice Generators (P19: all clean integers, canType === true) ---------- */

function anglesParallelPractice(rand: Rand = Math.random): Question {
  const s = 'angles-parallel-lines'
  switch (int(rand, 0, 2)) {
    case 0: {
      let a = 90
      while (a === 90) a = int(rand, 32, 148)
      const ans = 180 - a
      return make(
        s,
        [
          `Parallel lines are cut by a transversal. One interior angle measures ${a}°. Find the measure, in degrees, of its co-interior (same-side interior) angle.`,
          `Dos rectas paralelas son cortadas por una transversal. Un ángulo interior mide ${a}°. Halla la medida, en grados, de su ángulo colateral interno.`,
        ],
        n(ans),
        [
          `Co-interior angles between parallel lines sum to 180°: 180 − ${a} = ${ans}.`,
          `Los ángulos colaterales internos entre paralelas suman 180°: 180 − ${a} = ${ans}.`,
        ],
      )
    }
    case 1: {
      const x = int(rand, 8, 22)
      const diff = int(rand, 2, 4)
      const c = int(rand, 2, 4)
      const a = c + diff
      const ang = int(rand, 45, 135)
      const b = ang - a * x
      const d = ang - c * x
      const e1 = `${a}x${term(b)}`, e2 = `${c}x${term(d)}`
      return make(
        s,
        [
          `Parallel lines are cut by a transversal so that two alternate interior angles measure (${e1})° and (${e2})°. Find the value of x.`,
          `Dos rectas paralelas son cortadas por una transversal de modo que dos ángulos alternos internos miden (${e1})° y (${e2})°. Halla el valor de x.`,
        ],
        `x = ${x}`,
        [
          `Alternate interior angles are equal: ${e1} = ${e2}. Subtract ${c}x and combine constants to get ${diff}x = ${diff * x}, so x = ${x} (both angles measure ${ang}°).`,
          `Los ángulos alternos internos son iguales: ${e1} = ${e2}. Resta ${c}x y agrupa constantes para obtener ${diff}x = ${diff * x}, así que x = ${x} (ambos miden ${ang}°).`,
        ],
      )
    }
    default: {
      const a = int(rand, 2, 4), c = int(rand, 1, 3), sumCoef = a + c
      const x = int(rand, 10, 24)
      const constSum = 180 - sumCoef * x
      const b = int(rand, -10, 20), d = constSum - b
      const ang1 = a * x + b, ang2 = c * x + d
      if (ang1 <= 20 || ang2 <= 20 || ang1 >= 160 || ang2 >= 160) {
        // Guaranteed clean fallback with exact angles 110° and 70°
        return make(
          s,
          [
            `Parallel lines are cut by a transversal so that two co-interior angles measure (3x + 20)° and (2x + 10)°. Find the value of x.`,
            `Dos rectas paralelas son cortadas por una transversal de modo que dos ángulos colaterales internos miden (3x + 20)° y (2x + 10)°. Halla el valor de x.`,
          ],
          'x = 30',
          [
            'Co-interior angles sum to 180°: (3x + 20) + (2x + 10) = 180 gives 5x + 30 = 180, so 5x = 150 and x = 30.',
            'Los colaterales internos suman 180°: (3x + 20) + (2x + 10) = 180 da 5x + 30 = 180, así que 5x = 150 y x = 30.',
          ],
        )
      }
      const e1 = `${a}x${term(b)}`, e2 = `${c === 1 ? '' : c}x${term(d)}`
      return make(
        s,
        [
          `Parallel lines are cut by a transversal so that two co-interior angles measure (${e1})° and (${e2})°. Find the value of x.`,
          `Dos rectas paralelas son cortadas por una transversal de modo que dos ángulos colaterales internos miden (${e1})° y (${e2})°. Halla el valor de x.`,
        ],
        `x = ${x}`,
        [
          `Co-interior angles sum to 180°: (${e1}) + (${e2}) = 180 gives ${sumCoef}x${term(constSum)} = 180, so ${sumCoef}x = ${sumCoef * x} and x = ${x} (angles ${ang1}° and ${ang2}°).`,
          `Los colaterales internos suman 180°: (${e1}) + (${e2}) = 180 da ${sumCoef}x${term(constSum)} = 180, así que ${sumCoef}x = ${sumCoef * x} y x = ${x} (ángulos ${ang1}° y ${ang2}°).`,
        ],
      )
    }
  }
}

function triangleTheoremsPractice(rand: Rand = Math.random): Question {
  const s = 'triangle-theorems'
  switch (int(rand, 0, 2)) {
    case 0: {
      const a = int(rand, 25, 75), b = int(rand, 25, 75), c = 180 - a - b
      return make(
        s,
        [
          `Two interior angles of a triangle measure ${a}° and ${b}°. Find the measure, in degrees, of the third interior angle.`,
          `Dos ángulos interiores de un triángulo miden ${a}° y ${b}°. Halla la medida, en grados, del tercer ángulo interior.`,
        ],
        n(c),
        [
          `Triangle angles sum to 180°: ${a} + ${b} = ${a + b}, and 180 − ${a + b} = ${c}.`,
          `Los ángulos del triángulo suman 180°: ${a} + ${b} = ${a + b}, y 180 − ${a + b} = ${c}.`,
        ],
      )
    }
    case 1: {
      const a = int(rand, 24, 78), b = int(rand, 24, 78), ext = a + b
      return make(
        s,
        [
          `Two remote interior angles of a triangle measure ${a}° and ${b}°. Find the measure, in degrees, of the exterior angle at the third vertex.`,
          `Dos ángulos interiores remotos de un triángulo miden ${a}° y ${b}°. Halla la medida, en grados, del ángulo exterior en el tercer vértice.`,
        ],
        n(ext),
        [
          `By the Exterior Angle Theorem, the exterior angle equals the sum of the two remote interior angles: ${a} + ${b} = ${ext}.`,
          `Por el teorema del ángulo exterior, el ángulo exterior es la suma de los dos interiores remotos: ${a} + ${b} = ${ext}.`,
        ],
      )
    }
    default: {
      if (int(rand, 0, 1) === 0) {
        const half = int(rand, 14, 58), v = 2 * half, base = (180 - v) / 2
        return make(
          s,
          [
            `In an isosceles triangle, the vertex angle between the two equal sides measures ${v}°. Find the measure, in degrees, of each base angle.`,
            `En un triángulo isósceles, el ángulo del vértice entre los dos lados iguales mide ${v}°. Halla la medida, en grados, de cada ángulo de la base.`,
          ],
          n(base),
          [
            `The two equal base angles share 180 − ${v} = ${180 - v}°, so each measures ${180 - v} ÷ 2 = ${base}.`,
            `Los dos ángulos base iguales reparten 180 − ${v} = ${180 - v}°, así que cada uno mide ${180 - v} ÷ 2 = ${base}.`,
          ],
        )
      }
      const base = int(rand, 25, 76), v = 180 - 2 * base
      return make(
        s,
        [
          `In an isosceles triangle, each of the two equal base angles measures ${base}°. Find the measure, in degrees, of the vertex angle.`,
          `En un triángulo isósceles, cada uno de los dos ángulos iguales de la base mide ${base}°. Halla la medida, en grados, del ángulo del vértice.`,
        ],
        n(v),
        [
          `The two base angles add to 2 × ${base} = ${2 * base}°, so the vertex angle is 180 − ${2 * base} = ${v}.`,
          `Los dos ángulos base suman 2 × ${base} = ${2 * base}°, así que el ángulo del vértice es 180 − ${2 * base} = ${v}.`,
        ],
      )
    }
  }
}

function similarTrianglesPractice(rand: Rand = Math.random): Question {
  const s = 'similar-congruent-triangles'
  switch (int(rand, 0, 2)) {
    case 0: {
      const [p, q] = pickOf(rand, [[2, 3], [3, 4], [2, 5], [3, 5], [4, 5]] as const)
      const m1 = int(rand, 2, 5), m2 = int(rand, 2, 6)
      const a = p * m1, b = q * m1, c = p * m2, ans = q * m2
      return make(
        s,
        [
          `Two triangles are similar. A pair of corresponding sides have lengths ${a} and ${b}. If another side of the smaller triangle has length ${c}, find the length of its corresponding side in the larger triangle.`,
          `Dos triángulos son semejantes. Un par de lados correspondientes miden ${a} y ${b}. Si otro lado del triángulo menor mide ${c}, halla la longitud de su lado correspondiente en el triángulo mayor.`,
        ],
        n(ans),
        [
          `The scale ratio is ${a} / ${b} = ${p} / ${q}. Setting ${p} / ${q} = ${c} / x gives ${p}x = ${q * c}, so x = ${ans}.`,
          `La razón de escala es ${a} / ${b} = ${p} / ${q}. Plantear ${p} / ${q} = ${c} / x da ${p}x = ${q * c}, así que x = ${ans}.`,
        ],
      )
    }
    case 1: {
      const [top, bot] = pickOf(rand, [[2, 3], [3, 2], [3, 6], [4, 6], [5, 5], [4, 4]] as const)
      const full = top + bot
      const mult = int(rand, 2, 5)
      const smallBase = top * mult, largeBase = full * mult
      return make(
        s,
        [
          `In nested similar triangles with parallel bases, the top left piece has length ${top}, the lower left piece has length ${bot}, and the small parallel base has length ${smallBase}. Find the length of the large base.`,
          `En triángulos semejantes anidados con bases paralelas, el tramo superior izquierdo mide ${top}, el inferior mide ${bot} y la base paralela pequeña mide ${smallBase}. Halla la longitud de la base grande.`,
        ],
        n(largeBase),
        [
          `The full large left side is ${top} + ${bot} = ${full}. From ${top} / ${full} = ${smallBase} / x, the large base is ${full} × ${mult} = ${largeBase}.`,
          `El lado izquierdo completo mide ${top} + ${bot} = ${full}. De ${top} / ${full} = ${smallBase} / x, la base grande es ${full} × ${mult} = ${largeBase}.`,
        ],
      )
    }
    default: {
      const k = int(rand, 2, 5)
      const s1 = int(rand, 3, 9), s2 = k * s1
      const area1 = int(rand, 4, 18), area2 = area1 * k * k
      return make(
        s,
        [
          `Two similar triangles have corresponding sides of length ${s1} and ${s2}. If the area of the smaller triangle is ${area1}, find the area of the larger triangle.`,
          `Dos triángulos semejantes tienen lados correspondientes de longitud ${s1} y ${s2}. Si el área del triángulo menor es ${area1}, halla el área del triángulo mayor.`,
        ],
        n(area2),
        [
          `Scale factor k = ${s2} / ${s1} = ${k}, so the area scales by k² = ${k * k}. Large area = ${area1} × ${k * k} = ${area2}.`,
          `El factor de escala es k = ${s2} / ${s1} = ${k}, así que el área escala por k² = ${k * k}. Área grande = ${area1} × ${k * k} = ${area2}.`,
        ],
      )
    }
  }
}

const TRIPLES: readonly [number, number, number][] = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
]

function pythagoreanSpecialPractice(rand: Rand = Math.random): Question {
  const s = 'pythagorean-special-triangles'
  switch (int(rand, 0, 2)) {
    case 0: {
      const [ta, tb, tc] = pickOf(rand, TRIPLES)
      const k = int(rand, 1, tc > 17 ? 2 : 3)
      const a = ta * k, b = tb * k, c = tc * k
      return make(
        s,
        [
          `A right triangle has legs of length ${a} and ${b}. Find the length of its hypotenuse.`,
          `Un triángulo rectángulo tiene catetos de longitud ${a} y ${b}. Halla la longitud de su hipotenusa.`,
        ],
        n(c),
        [
          `By the Pythagorean theorem, c² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}, so c = ${c}.`,
          `Por el teorema de Pitágoras, c² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}, así que c = ${c}.`,
        ],
      )
    }
    case 1: {
      const [ta, tb, tc] = pickOf(rand, TRIPLES)
      const k = int(rand, 1, tc > 17 ? 2 : 3)
      const swap = int(rand, 0, 1) === 1
      const given = (swap ? tb : ta) * k, ans = (swap ? ta : tb) * k, c = tc * k
      return make(
        s,
        [
          `A right triangle has hypotenuse ${c} and one leg of length ${given}. Find the length of the other leg.`,
          `Un triángulo rectángulo tiene hipotenusa ${c} y un cateto de longitud ${given}. Halla la longitud del otro cateto.`,
        ],
        n(ans),
        [
          `Solve ${given}² + b² = ${c}²: b² = ${c * c} − ${given * given} = ${ans * ans}, so b = ${ans}.`,
          `Resuelve ${given}² + b² = ${c}²: b² = ${c * c} − ${given * given} = ${ans * ans}, así que b = ${ans}.`,
        ],
      )
    }
    default: {
      const x = int(rand, 3, 24), hyp = 2 * x
      if (int(rand, 0, 1) === 0) {
        return make(
          s,
          [
            `In a 30°–60°–90° right triangle, the side opposite the 30° angle has length ${x}. Find the length of the hypotenuse.`,
            `En un triángulo rectángulo 30°–60°–90°, el lado opuesto al ángulo de 30° mide ${x}. Halla la longitud de la hipotenusa.`,
          ],
          n(hyp),
          [
            `In a 30°–60°–90° triangle, the hypotenuse is twice the short leg: 2 × ${x} = ${hyp}.`,
            `En un triángulo 30°–60°–90°, la hipotenusa es el doble del cateto corto: 2 × ${x} = ${hyp}.`,
          ],
        )
      }
      return make(
        s,
        [
          `In a 30°–60°–90° right triangle, the hypotenuse has length ${hyp}. Find the length of the short leg opposite the 30° angle.`,
          `En un triángulo rectángulo 30°–60°–90°, la hipotenusa mide ${hyp}. Halla la longitud del cateto corto opuesto al ángulo de 30°.`,
        ],
        n(x),
        [
          `In a 30°–60°–90° triangle, the short leg opposite 30° is half the hypotenuse: ${hyp} ÷ 2 = ${x}.`,
          `En un triángulo 30°–60°–90°, el cateto corto opuesto a 30° es la mitad de la hipotenusa: ${hyp} ÷ 2 = ${x}.`,
        ],
      )
    }
  }
}

export const P19: Record<string, (rand?: Rand) => Question> = {
  'angles-parallel-lines': anglesParallelPractice,
  'triangle-theorems': triangleTheoremsPractice,
  'similar-congruent-triangles': similarTrianglesPractice,
  'pythagorean-special-triangles': pythagoreanSpecialPractice,
}

/* ---------- Bilingual Math-History Sidebar Notes (H19) ---------- */
export const H19: Record<string, HistoryNote> = {
  '19.1': note(
    ['Alexandria · c. 300 BCE', 'Alejandría · c. 300 a. C.'],
    ['Euclid’s Parallel Postulate and the Two-Angle Shortcut', 'El postulado de las paralelas de Euclides y el atajo de dos ángulos'],
    ['Euclid of Alexandria', 'Euclides de Alejandría'],
    [
      'In Book I of his Elements, Euclid built flat geometry on five foundational postulates. His famous Fifth Postulate stated that if a transversal crosses two straight lines and the co-interior angles on one side sum to less than two right angles (less than 180°), the lines must eventually meet on that side. When co-interior angles sum to exactly 180°, the lines stay parallel forever—giving us the two-angle transversal shortcut.',
      'En el Libro I de sus Elementos, Euclides construyó la geometría plana sobre cinco postulados básicos. Su famoso Quinto Postulado afirmaba que si una transversal corta dos rectas y los ángulos colaterales internos de un lado suman menos de dos rectos (menos de 180°), las rectas acabarán cortándose por ese lado. Cuando suman exactamente 180°, las rectas son paralelas para siempre, origen del atajo de dos ángulos.',
    ],
    ['Parallel', 'Paralela'],
    ['Greek parallelos — para (“beside”) + allelon (“one another”)', 'Del griego parallelos: para («junto a») + allelon («una de otra»)'],
    [
      'Mathematicians spent over 2000 years trying to prove Euclid’s Fifth Postulate from his first four—until discovering curved non-Euclidean geometries, which Einstein later used to model gravity!',
      'Los matemáticos intentaron durante más de 2000 años demostrar el Quinto Postulado a partir de los cuatro primeros, hasta descubrir las geometrías curvas no euclidianas que Einstein usó luego para la gravedad.',
    ],
  ),
  '19.2': note(
    ['Miletus (Ionia) · c. 624–546 BCE', 'Mileto (Jonia) · c. 624–546 a. C.'],
    ['Thales of Miletus and the First Proof About Isosceles Triangles', 'Tales de Mileto y la primera demostración sobre triángulos isósceles'],
    ['Thales of Miletus', 'Tales de Mileto'],
    [
      'Long before Euclid organized geometry into a textbook, Greek thinker Thales of Miletus transformed geometry from practical land-measuring rules into logical proof. Ancient historians credit Thales with proving that the two base angles opposite the equal sides of any isosceles triangle must themselves be equal—turning a visual symmetry into an ironclad deductive theorem that holds for every triangle ever drawn.',
      'Mucho antes de que Euclides ordenara la geometría en un manual, el pensador griego Tales de Mileto la transformó de reglas prácticas de agrimensura en demostración lógica. Los historiadores antiguos le atribuyen probar que los dos ángulos base opuestos a los lados iguales de cualquier triángulo isósceles son siempre iguales, convirtiendo una simetría visual en un teorema válido para todo triángulo.',
    ],
    ['Isosceles', 'Isósceles'],
    ['Greek isos (“equal”) + skelos (“leg”) — literally “equal-legged”', 'Del griego isos («igual») + skelos («pierna»): literalmente «de piernas iguales»'],
    [
      'Medieval university students nicknamed Euclid’s proof of equal base angles the pons asinorum—“bridge of donkeys”—because it was the first genuine proof separating rote memorizers from geometric reasoners!',
      'En la Edad Media, los estudiantes apodaron la prueba de Euclides de los ángulos base iguales el pons asinorum («puente de los asnos»), porque era el primer filtro real del razonamiento geométrico.',
    ],
  ),
  '19.3': note(
    ['Giza, Egypt · c. 585 BCE', 'Guiza, Egipto · c. 585 a. C.'],
    ['How Similar Shadows Measured the Great Pyramid of Giza', 'Cómo las sombras semejantes midieron la Gran Pirámide de Guiza'],
    ['Thales of Miletus', 'Tales de Mileto'],
    [
      'Visiting Egypt, Thales astonished royal officials by finding the towering height of the Great Pyramid without climbing a single stone. Because sunlight rays arrive parallel, a vertical staff and the pyramid cast AA-similar right triangles on the desert floor. By matching the ratio of height to shadow—or waiting until his staff’s shadow matched its own length—Thales read the pyramid’s height straight off the sand.',
      'Al visitar Egipto, Tales asombró a los funcionarios reales al hallar la altura de la Gran Pirámide sin escalar una sola piedra. Como los rayos solares llegan paralelos, un bastón vertical y la pirámide forman triángulos rectángulos semejantes por AA sobre la arena. Comparando la razón entre altura y sombra —o esperando a que la sombra del bastón igualara su altura—, midió la pirámide desde el suelo.',
    ],
    ['Similar & Congruent', 'Semejante y congruente'],
    ['Latin similis (“like, resembling”) and congruens (“fitting together exactly”)', 'Del latín similis («parecido») y congruens («que encaja con exactitud»)'],
    [
      'Because the Sun sits about 150 million km away, its rays strike a whole city at nearly the exact same angle—making every flagpole, tree, and building shadow on a sunny day AA-similar right triangles!',
      'Como el Sol está a unos 150 millones de km, sus rayos llegan a toda una ciudad casi con el mismo ángulo, convirtiendo cada árbol, mástil y sombra en triángulos rectángulos semejantes por AA.',
    ],
  ),
  '19.4': note(
    ['India · c. 800 BCE & China · c. 100 BCE', 'India · c. 800 a. C. y China · c. 100 a. C.'],
    ['How Ancient India and China Proved the Right-Triangle Theorem Early', 'Cómo la antigua India y China demostraron pronto el teorema rectángulo'],
    ['Baudhayana & the Zhoubi Suanjing', 'Baudhayana y el Zhoubi Suanjing'],
    [
      'Centuries before Pythagoras lived in Greece, Indian scholar Baudhayana wrote the diagonal rule in the Sulba Sutras to lay out precise geometric altars: the diagonal of a rectangle produces by itself the sum of the squares of its two sides. In ancient China, the classical text Zhoubi Suanjing presented the celebrated Gougu diagram, rearranging four congruent 3–4–5 right triangles inside a square to prove a² + b² = c² visually.',
      'Siglos antes de que Pitágoras viviera en Grecia, el sabio indio Baudhayana enunció en los Sulba Sutras la regla de la diagonal para trazar altares precisos: el cuadrado de la diagonal de un rectángulo iguala la suma de los cuadrados de sus lados. En la antigua China, el texto clásico Zhoubi Suanjing mostró el famoso diagrama Gougu, reordenando cuatro triángulos 3–4–5 para probar visualmente a² + b² = c².',
    ],
    ['Hypotenuse', 'Hipotenusa'],
    ['Greek hypoteinousa — hypo (“under”) + teinein (“to stretch”): stretched beneath the 90° angle', 'Del griego hypoteinousa: hypo («debajo») + teinein («tensar»): el lado tensado bajo el ángulo de 90°'],
    [
      'Ancient Egyptian “rope-stretchers” knotted a closed loop of rope into 12 equal spaces and pulled it taut into a 3–4–5 triangle whenever they needed a razor-sharp 90° corner for a temple or field!',
      'Los antiguos «tensadores de cuerdas» egipcios anudaban una cuerda cerrada en 12 tramos iguales y la tensaban en un triángulo 3–4–5 cada vez que necesitaban una esquina exacta de 90° en un templo o campo.',
    ],
  ),
}
