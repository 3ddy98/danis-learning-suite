import { L, type LText, type Unit } from '../types'
import { CURRICULUM } from './curriculum'
import { UNITS_2_6 } from './curriculum2'
import { UNITS_4_6 } from './curriculum3'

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
    title: L('Algebra I', 'Álgebra I'),
    description: L('Equations, inequalities, graphing, systems, exponents and factoring.', 'Ecuaciones, desigualdades, gráficas, sistemas, exponentes y factorización.'),
    units: [...CURRICULUM, ...UNITS_2_6, ...UNITS_4_6],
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
export const findLesson = (id: string) => allLessons().find(x => x.lesson.id === id)
export const findUnit = (id: string) => TOPICS.flatMap(t => t.units.map(u => ({ topic: t, unit: u }))).find(x => x.unit.id === id)
