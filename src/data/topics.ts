import { L, type LText, type Unit } from '../types'
import { CURRICULUM } from './curriculum'
import { UNITS_2_6 } from './curriculum2'
import { UNITS_4_6 } from './curriculum3'
import { UNITS_7_12 } from './part2/index'
import { UNITS_ADV_MATH_2, UNITS_GEO_TRIG, UNITS_PSDA } from './sat-math/index'
import { withPart1 } from './part1/index'
import { RADIO_POOLS, subelementLabel, type RadioPoolId } from './radio/index'

export type CatalogCategory = 'sat' | 'radio'
export type SatTrack = 'math' | 'rw' | 'strategy'
export type TopicTrack = SatTrack | 'radio'

export interface CategoryInfo {
  id: CatalogCategory
  icon: string
  badge: LText
  title: LText
  subtitle: LText
  summary: LText
}

export interface SatTrackInfo {
  id: SatTrack
  points: LText
  title: LText
  subtitle: LText
  summary: LText
}

export interface SatMeta {
  track: TopicTrack
  step: number
  domain: LText
  weight: LText
  skills: LText[]
}

export interface Topic {
  id: string
  category: CatalogCategory
  icon: string
  title: LText
  description: LText
  status: 'available' | 'coming-soon'
  sat: SatMeta
  units: Unit[]
  /** Present for FCC Amateur Radio license-exam topics backed by official NCVEC question pools. */
  radioPool?: RadioPoolId
}

/** Top-level catalog categories (SAT 1600 prep + FCC Amateur Radio licensing). */
export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'sat',
    icon: '∑',
    badge: L('Target 1600 · 10 steps', 'Meta 1600 · 10 pasos'),
    title: L('Digital SAT Prep', 'Preparación SAT Digital'),
    subtitle: L('College Board blueprint · Math (87 lessons ready), Reading & Writing, 1600 Strategy', 'Marco College Board · Matemáticas (87 lecciones listas), Lectura y Redacción, Estrategia 1600'),
    summary: L(
      'Step-by-step interactive math lessons, worked examples, labs, and quizzes mapped directly to the Digital SAT domains.',
      'Lecciones interactivas paso a paso, ejemplos guiados, laboratorios y cuestionarios alineados con el SAT Digital.',
    ),
  },
  {
    id: 'radio',
    icon: '((•))',
    badge: L('FCC Elements 2–4 · 1,431 Qs', 'Elementos FCC 2–4 · 1431 preg.'),
    title: L('Amateur Radio Licensing', 'Licencias de Radioaficionado'),
    subtitle: L('Official NCVEC question pools · Technician, General & Amateur Extra · Diagrams included', 'Bancos oficiales NCVEC · Technician, General y Amateur Extra · Diagramas incluidos'),
    summary: L(
      'Pass your FCC ham radio exams with authentic 1-per-group practice tests, subelement drills, official NCVEC schematics, and searchable study pools.',
      'Aprueba tus exámenes FCC de radioaficionado con simulacros reales (1 por grupo), práctica por subelemento, diagramas NCVEC y banco de estudio.',
    ),
  },
]

/** Official Digital SAT 1600 blueprint tracks (College Board Assessment Framework). */
export const SAT_TRACKS: SatTrackInfo[] = [
  {
    id: 'math',
    points: L('200–800 pts', '200–800 pts'),
    title: L('SAT Math', 'SAT Matemáticas'),
    subtitle: L('44 questions · 70 min · 2 adaptive modules · Desmos allowed', '44 preguntas · 70 min · 2 módulos adaptativos · Desmos permitido'),
    summary: L(
      'Algebra (35%), Advanced Math (35%), Problem-Solving & Data Analysis (15%), and Geometry & Trigonometry (15%).',
      'Álgebra (35%), Matemáticas avanzadas (35%), Resolución de problemas y datos (15%) y Geometría y trigonometría (15%).',
    ),
  },
  {
    id: 'rw',
    points: L('200–800 pts', '200–800 pts'),
    title: L('SAT Reading & Writing', 'SAT Lectura y Redacción'),
    subtitle: L('54 questions · 64 min · 2 adaptive modules · short passages', '54 preguntas · 64 min · 2 módulos adaptativos · textos breves'),
    summary: L(
      'Craft & Structure (28%), Information & Ideas (26%), Standard English Conventions (26%), and Expression of Ideas (20%).',
      'Estructura y estilo (28%), Información e ideas (26%), Convenciones del inglés (26%) y Expresión de ideas (20%).',
    ),
  },
  {
    id: 'strategy',
    points: L('1400 → 1600', '1400 → 1600'),
    title: L('1600 Strategy', 'Estrategia 1600'),
    subtitle: L('Desmos mastery · Harder Module 2 · Timed diagnostics', 'Dominio de Desmos · Módulo 2 difícil · Diagnósticos cronometrados'),
    summary: L(
      'Unlock the harder Module 2 in both sections, pair Desmos speed with zero-trap accuracy, and review full adaptive simulations.',
      'Desbloquea el Módulo 2 difícil en ambas secciones, combina velocidad en Desmos con precisión sin trampas y repasa simulacros adaptativos.',
    ),
  },
]

/**
 * Extensible topic registry structured as the Roadmap to a Perfect 1600 Digital SAT Score.
 * To add lessons to a roadmap topic: export Unit[], attach them here, and flip status to 'available'.
 * The dashboard, catalog, routing, progress, quizzes, tests, diagnosis and AI tutor all
 * read directly from this registry.
 */
export const TOPICS: Topic[] = [
  /* ==================== Category 1: Digital SAT Prep (1600 Roadmap) ==================== */
  /* -------------------- Track 1: SAT Math (200–800 pts) -------------------- */
  {
    id: 'algebra-1', category: 'sat', icon: '∑', status: 'available',
    title: L('Algebra I · Part 1: Equations & Lines', 'Álgebra I · Parte 1: ecuaciones y rectas'),
    description: L(
      'Master linear equations, inequalities, graphing, and linear systems — the highest-yield foundation of SAT Math.',
      'Domina ecuaciones lineales, desigualdades, gráficas y sistemas lineales: la base más rentable de SAT Matemáticas.',
    ),
    sat: {
      track: 'math',
      step: 1,
      domain: L('Algebra', 'Álgebra'),
      weight: L('~35% of Math · 13–15 Qs', '~35% de Mat. · 13–15 preg.'),
      skills: [
        L('Linear equations in 1 variable (including special cases)', 'Ecuaciones lineales de 1 variable (y casos especiales)'),
        L('Linear equations in 2 variables & slope-intercept form', 'Ecuaciones lineales en 2 variables y forma pendiente-intersección'),
        L('Linear functions & interpreting slope/intercept in context', 'Funciones lineales e interpretación en contexto'),
        L('Systems of 2 linear equations (substitution & elimination)', 'Sistemas de 2 ecuaciones lineales (sustitución y eliminación)'),
        L('Linear inequalities in 1 and 2 variables', 'Desigualdades lineales en 1 y 2 variables'),
      ],
    },
    units: withPart1([...CURRICULUM, ...UNITS_2_6, ...UNITS_4_6]),
  },
  {
    id: 'algebra-1-part-2', category: 'sat', icon: 'ƒ', status: 'available',
    title: L('Algebra I · Part 2: Functions & Quadratics', 'Álgebra I · Parte 2: funciones y cuadráticas'),
    description: L(
      'Build nonlinear fluency with functions, absolute value, exponents, radicals, exponentials, factoring, and quadratics.',
      'Desarrolla soltura no lineal con funciones, valor absoluto, exponentes, radicales, exponenciales, factorización y cuadráticas.',
    ),
    sat: {
      track: 'math',
      step: 2,
      domain: L('Advanced Math · Core', 'Matemáticas avanzadas · Base'),
      weight: L('Part 1 of ~35% Math · 13–15 Qs', 'Parte 1 del ~35% de Mat. · 13–15 preg.'),
      skills: [
        L('Function notation, domain, range & arithmetic sequences', 'Notación funcional, dominio, rango y sucesiones aritméticas'),
        L('Absolute value functions & linear vs. exponential models', 'Funciones de valor absoluto y modelos lineales vs. exponenciales'),
        L('Zero/negative exponents & simplifying radicals', 'Exponentes cero/negativos y simplificación de radicales'),
        L('Exponential growth & decay modeling', 'Modelado de crecimiento y decaimiento exponencial'),
        L('Factoring quadratics & special polynomial products', 'Factorización de cuadráticas y productos notables'),
        L('Parabolas, vertex form, completing the square & discriminant', 'Parábolas, forma vértice, completar el cuadrado y discriminante'),
      ],
    },
    units: UNITS_7_12,
  },
  {
    id: 'sat-advanced-math-2', category: 'sat', icon: 'xⁿ', status: 'available',
    title: L('Advanced Math: Polynomials, Rationals & Nonlinear Systems', 'Matemáticas avanzadas: polinomios, racionales y sistemas no lineales'),
    description: L(
      'Conquer the hardest Module 2 algebra questions: higher-degree polynomials, rational/radical equations, and nonlinear systems.',
      'Domina las preguntas más exigentes del Módulo 2: polinomios de grado superior, ecuaciones racionales/radicales y sistemas no lineales.',
    ),
    sat: {
      track: 'math',
      step: 3,
      domain: L('Advanced Math · Higher Algebra', 'Matemáticas avanzadas · Nivel superior'),
      weight: L('Completes ~35% Math (700→800)', 'Completa el ~35% de Mat. (700→800)'),
      skills: [
        L('Equivalent algebraic expressions & isolating variables in formulas', 'Expresiones algebraicas equivalentes y despeje de fórmulas'),
        L('Higher-order polynomials, zeros, multiplicity & Remainder Theorem', 'Polinomios de grado superior, ceros, multiplicidad y teorema del resto'),
        L('Rational expressions & rational equations', 'Expresiones racionales y ecuaciones racionales'),
        L('Radical equations & spotting extraneous solutions', 'Ecuaciones con radicales y soluciones extrañas'),
        L('Nonlinear systems (line + parabola & line + circle)', 'Sistemas no lineales (recta + parábola y recta + círculo)'),
        L('Function transformations & nonlinear parameter constants', 'Transformaciones de funciones y constantes en modelos no lineales'),
      ],
    },
    units: UNITS_ADV_MATH_2,
  },
  {
    id: 'sat-problem-solving-data', category: 'sat', icon: 'σ', status: 'available',
    title: L('Problem-Solving & Data Analysis', 'Resolución de problemas y análisis de datos'),
    description: L(
      'Reason quantitatively with ratios, percentages, scatterplots, distributions, conditional probability, and statistical inference.',
      'Razona cuantitativamente con razones, porcentajes, diagramas de dispersión, distribuciones, probabilidad condicional e inferencia estadística.',
    ),
    sat: {
      track: 'math',
      step: 4,
      domain: L('Problem-Solving & Data Analysis', 'Resolución de problemas y datos'),
      weight: L('~15% of Math · 5–7 Qs', '~15% de Mat. · 5–7 preg.'),
      skills: [
        L('Ratios, rates, proportions & multi-step unit conversions', 'Razones, tasas, proporciones y conversiones de unidades'),
        L('Percentages: percent change, markups, discounts & interest', 'Porcentajes: cambio porcentual, descuentos, impuestos e intereses'),
        L('One-variable distributions: mean, median, range, SD & outliers', 'Distribuciones: media, mediana, rango, desviación estándar y valores atípicos'),
        L('Two-variable scatterplots, linear/nonlinear fits & residuals', 'Diagramas de dispersión, ajustes lineales/no lineales y residuos'),
        L('Probability & conditional probability in two-way tables', 'Probabilidad y probabilidad condicional en tablas de doble entrada'),
        L('Sample inference, margin of error & observational studies vs. experiments', 'Inferencia muestral, margen de error y estudios vs. experimentos'),
      ],
    },
    units: UNITS_PSDA,
  },
  {
    id: 'sat-geometry-trig', category: 'sat', icon: '△', status: 'available',
    title: L('Geometry & Trigonometry', 'Geometría y trigonometría'),
    description: L(
      'Master angles, similar and special right triangles, right-triangle trig, coordinate circles, and 2D/3D measurement.',
      'Domina ángulos, triángulos semejantes y especiales, trigonometría en triángulos rectángulos, círculos en el plano y áreas/volúmenes.',
    ),
    sat: {
      track: 'math',
      step: 5,
      domain: L('Geometry & Trigonometry', 'Geometría y trigonometría'),
      weight: L('~15% of Math · 5–7 Qs', '~15% de Mat. · 5–7 preg.'),
      skills: [
        L('Lines, parallel transversals, angles & triangle theorems', 'Rectas paralelas, transversales, ángulos y teoremas de triángulos'),
        L('Similar & congruent triangles and proportional side ratios', 'Triángulos semejantes y congruentes y razones proporcionales'),
        L('Pythagorean theorem & 30°–60°–90° / 45°–45°–90° right triangles', 'Teorema de Pitágoras y triángulos especiales 30°–60°–90° y 45°–45°–90°'),
        L('Right-triangle trig (SOH-CAH-TOA, complementary angles & radians)', 'Trigonometría (SOH-CAH-TOA, ángulos complementarios y radianes)'),
        L('Coordinate circle equations, completing the square, arcs & sectors', 'Ecuación del círculo en el plano, completar el cuadrado, arcos y sectores'),
        L('Area of polygons & volume of cylinders, cones, spheres & pyramids', 'Área de polígonos y volumen de cilindros, conos, esferas y pirámides'),
      ],
    },
    units: UNITS_GEO_TRIG,
  },

  /* -------------------- Track 2: SAT Reading & Writing (200–800 pts) -------------------- */
  {
    id: 'sat-craft-structure', category: 'sat', icon: 'Aa', status: 'coming-soon',
    title: L('Craft & Structure', 'Estructura y estilo del texto'),
    description: L(
      'Decode high-utility vocabulary in context, dissect rhetorical purpose and passage structure, and compare paired texts.',
      'Descifra vocabulario académico en contexto, analiza el propósito retórico y la estructura, y compara textos emparejados.',
    ),
    sat: {
      track: 'rw',
      step: 6,
      domain: L('Craft & Structure', 'Estructura y estilo'),
      weight: L('~28% of R&W · 13–15 Qs', '~28% de Lect. y Red. · 13–15 preg.'),
      skills: [
        L('Words in Context: precision academic vocabulary from logical clues', 'Palabras en contexto: vocabulario académico según pistas lógicas'),
        L('Text Structure: mapping claims, shifts & evidence across short passages', 'Estructura del texto: tesis, giros y argumentos en pasajes breves'),
        L('Overall Purpose & function of an underlined sentence', 'Propósito general y función de una oración subrayada'),
        L('Cross-Text Connections: comparing claims & rebuttals across two texts', 'Conexiones entre textos: comparar posturas y objeciones en dos pasajes'),
      ],
    },
    units: [],
  },
  {
    id: 'sat-information-ideas', category: 'sat', icon: '¶', status: 'coming-soon',
    title: L('Information & Ideas', 'Información e ideas'),
    description: L(
      'Pinpoint central ideas, evaluate textual and quantitative evidence from graphs/tables, and draw airtight inferences.',
      'Identifica ideas centrales, evalúa evidencia textual y cuantitativa en gráficos/tablas y saca inferencias rigurosas.',
    ),
    sat: {
      track: 'rw',
      step: 7,
      domain: L('Information & Ideas', 'Información e ideas'),
      weight: L('~26% of R&W · 12–14 Qs', '~26% de Lect. y Red. · 12–14 preg.'),
      skills: [
        L('Central Ideas & Details in literature, science, history & humanities', 'Ideas centrales y detalles en literatura, ciencia, historia y humanidades'),
        L('Command of Evidence (Textual): quotes & findings that support or weaken claims', 'Dominio de evidencia textual: citas y hallazgos que apoyan o refutan una tesis'),
        L('Command of Evidence (Quantitative): reading tables, bar & line charts', 'Dominio de evidencia cuantitativa: tablas y gráficos de barras o líneas'),
        L('Inferences: completing logical conclusions strictly supported by the text', 'Inferencias: completar conclusiones lógicas respaldadas por el texto'),
      ],
    },
    units: [],
  },
  {
    id: 'sat-english-conventions', category: 'sat', icon: ';', status: 'coming-soon',
    title: L('Standard English Conventions', 'Convenciones del inglés estándar'),
    description: L(
      'Lock in fast, guaranteed points on clause boundaries, punctuation rules, subject–verb agreement, tenses, and modifiers.',
      'Asegura puntos rápidos y fiables en límites de cláusulas, puntuación, concordancia sujeto-verbo, tiempos verbales y modificadores.',
    ),
    sat: {
      track: 'rw',
      step: 8,
      domain: L('Standard English Conventions', 'Convenciones del inglés estándar'),
      weight: L('~26% of R&W · 11–15 Qs', '~26% de Lect. y Red. · 11–15 preg.'),
      skills: [
        L('Boundaries: fixing run-ons, comma splices & sentence fragments', 'Límites de oración: corregir frases seguidas, empalmes de coma y fragmentos'),
        L('Punctuation: semicolons, colons, dashes & nonessential clauses', 'Puntuación: punto y coma, dos puntos, rayas y cláusulas incidentales'),
        L('Subject–verb agreement across prepositional phrases & clauses', 'Concordancia sujeto-verbo a través de frases preposicionales y cláusulas'),
        L('Verb tense consistency, pronoun clarity & possessives', 'Consistencia de tiempos verbales, claridad de pronombres y posesivos'),
        L('Dangling & misplaced modifiers and parallel structure', 'Modificadores mal ubicados y estructura paralela'),
      ],
    },
    units: [],
  },
  {
    id: 'sat-expression-ideas', category: 'sat', icon: '→', status: 'coming-soon',
    title: L('Expression of Ideas', 'Expresión de ideas'),
    description: L(
      'Choose exact logical transitions and synthesize bulleted research notes to fulfill specific rhetorical goals cleanly.',
      'Elige transiciones lógicas exactas y sintetiza notas de investigación para cumplir objetivos retóricos específicos con precisión.',
    ),
    sat: {
      track: 'rw',
      step: 9,
      domain: L('Expression of Ideas', 'Expresión de ideas'),
      weight: L('~20% of R&W · 8–12 Qs', '~20% de Lect. y Red. · 8–12 preg.'),
      skills: [
        L('Transitions: contrast, cause-and-effect, continuation & sequence', 'Transiciones: contraste, causa-efecto, continuación y secuencia'),
        L('Rhetorical Synthesis: turning bulleted notes into goal-matched sentences', 'Síntesis retórica: transformar notas en oraciones que cumplen la meta'),
        L('Comparing & contrasting research findings with concise clarity', 'Comparar y contrastar hallazgos con claridad y concisión'),
        L('Audience & emphasis control: highlighting differences vs. generalizations', 'Control de énfasis: resaltar diferencias frente a generalizaciones'),
      ],
    },
    units: [],
  },

  /* -------------------- Track 3: 1600 Perfect-Score Capstone -------------------- */
  {
    id: 'sat-1600-mastery', category: 'sat', icon: '★', status: 'coming-soon',
    title: L('1600 Strategy, Desmos & Adaptive Practice', 'Estrategia 1600, Desmos y práctica adaptativa'),
    description: L(
      'Close the final gap from 1400 to 1600: built-in Desmos workflows, Harder Module 2 pacing, trap elimination, and full simulations.',
      'Cierra la brecha final de 1400 a 1600: flujos rápidos en Desmos, ritmo en Módulo 2 difícil, eliminación de trampas y simulacros completos.',
    ),
    sat: {
      track: 'strategy',
      step: 10,
      domain: L('1600 Capstone & Adaptive Strategy', 'Estrategia adaptativa y 1600'),
      weight: L('Full Exam · 98 Qs · 2h 14m', 'Examen completo · 98 preg. · 2h 14m'),
      skills: [
        L('Desmos power workflows: sliders, regressions, systems & circle intersections', 'Flujos en Desmos: deslizadores, regresiones, sistemas e intersecciones'),
        L('Module 1 accuracy to reliably unlock Harder Module 2 in both sections', 'Precisión en Módulo 1 para desbloquear el Módulo 2 difícil en ambas secciones'),
        L('750→800 trap checklist: target expressions, extraneous roots & extreme wording', 'Lista anti-trampas 750→800: expresiones objetivo, raíces extrañas y extremos'),
        L('Timed pacing across 32-min R&W and 35-min Math modules with flag-and-return', 'Gestión del tiempo en módulos de 32 min (L&R) y 35 min (Mat.)'),
        L('Full-length Bluebook-style diagnostic practice & error-log mastery loop', 'Simulacros completos tipo Bluebook y ciclo de corrección de errores'),
      ],
    },
    units: [],
  },

  /* ==================== Category 2: FCC Amateur Radio Licensing ==================== */
  ...RADIO_POOLS.map((pool): Topic => ({
    id: pool.topicId,
    category: 'radio',
    icon: pool.id === 'technician' ? 'T2' : pool.id === 'general' ? 'G3' : 'E4',
    status: 'available',
    title: pool.title,
    description: pool.privileges,
    radioPool: pool.id,
    sat: {
      track: 'radio',
      step: pool.step,
      domain: L(`FCC Element ${pool.element} · ${pool.pool}`, `Elemento FCC ${pool.element} · ${pool.pool}`),
      weight: L(
        `${pool.exam_questions} Qs · ${pool.passing_score} to pass · ${pool.pool_size} pool`,
        `${pool.exam_questions} preg. · ${pool.passing_score} para aprobar · banco ${pool.pool_size}`,
      ),
      skills: pool.subelements.map(sub => {
        const lbl = subelementLabel(sub)
        return L(`${sub.id} ${lbl.en} (${sub.exam_questions} Qs)`, `${sub.id} ${lbl.es} (${sub.exam_questions} preg.)`)
      }),
    },
    units: [],
  })),
]

export const allLessons = () => TOPICS.flatMap(t => t.units.flatMap(u => u.lessons.map(l => ({ topic: t, unit: u, lesson: l }))))
export const findTopic = (id: string) => TOPICS.find(t => t.id === id)
export const findLesson = (id: string) => allLessons().find(x => x.lesson.id === id)
export const findUnit = (id: string) => TOPICS.flatMap(t => t.units.map(u => ({ topic: t, unit: u }))).find(x => x.unit.id === id)
export const topicLessons = (tp: Topic) => tp.units.flatMap(u => u.lessons)
/** Uses the explicit number for u1..u12 so Part 2 keeps Unit 7–12 matching lessons 7.1–12.5; falls back to 1-based index for future topics. */
export const unitNumber = (tp: Topic, unit: Unit) => {
  const m = unit.id.match(/^u(\d+)$/)
  return m ? Number(m[1]) : tp.units.indexOf(unit) + 1
}
