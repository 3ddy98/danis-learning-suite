import { L, type LText, type Unit } from '../types'
import { CURRICULUM } from './curriculum'
import { UNITS_2_6 } from './curriculum2'
import { UNITS_4_6 } from './curriculum3'
import { UNITS_7_12 } from './part2/index'
import { withPart1 } from './part1/index'

export interface Topic {
  id: string
  icon: string
  title: LText
  description: LText
  status: 'available' | 'coming-soon'
  units: Unit[]
}

/**
 * Extensible topic registry.
 * To add a new subject: create a data file exporting Unit[], then add one entry here.
 * The dashboard, routing, progress, quizzes, tests, diagnosis and AI tutor all
 * iterate over this registry — no other code changes are needed.
 */
export const TOPICS: Topic[] = [
  {
    id: 'algebra-1', icon: '∑', status: 'available',
    title: L('Algebra I · Part 1: Equations & Lines', 'Álgebra I · Parte 1: ecuaciones y rectas'),
    description: L('Equations, inequalities, graphing, systems, exponents and factoring.', 'Ecuaciones, desigualdades, gráficas, sistemas, exponentes y factorización.'),
    units: withPart1([...CURRICULUM, ...UNITS_2_6, ...UNITS_4_6]),
  },
  {
    id: 'algebra-1-part-2', icon: 'ƒ', status: 'available',
    title: L('Algebra I · Part 2: Functions & Quadratics', 'Álgebra I · Parte 2: funciones y cuadráticas'),
    description: L('Functions, linear models, exponents and radicals, exponential growth, factoring and quadratics.', 'Funciones, modelos lineales, exponentes y radicales, crecimiento exponencial, factorización y cuadráticas.'),
    units: UNITS_7_12,
  },
  {
    id: 'geometry-basics', icon: '△', status: 'coming-soon',
    title: L('Geometry Basics', 'Geometría básica'),
    description: L('Angles, triangles, area, perimeter and the Pythagorean theorem. Planned expansion topic.', 'Ángulos, triángulos, área, perímetro y teorema de Pitágoras. Tema de expansión planificado.'),
    units: [],
  },
  {
    id: 'money-math', icon: '$', status: 'coming-soon',
    title: L('Money Math', 'Matemáticas del dinero'),
    description: L('Budgets, interest, loans, taxes and unit pricing. Planned expansion topic.', 'Presupuestos, intereses, préstamos, impuestos y precios unitarios. Tema de expansión planificado.'),
    units: [],
  },
  {
    id: 'data-literacy', icon: '▦', status: 'coming-soon',
    title: L('Data & Charts Literacy', 'Datos y lectura de gráficos'),
    description: L('Tables, graphs, averages and percentages in news and work. Planned expansion topic.', 'Tablas, gráficos, promedios y porcentajes en noticias y trabajo. Tema de expansión planificado.'),
    units: [],
  },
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
