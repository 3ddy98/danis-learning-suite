import type { Lesson, Unit } from '../../types'
import { U0_2 } from './u0-2'
import { U3_4 } from './u3-4'
import { U5_6 } from './u5-6'

/** What the new format adds to a Part 1 lesson. The curriculum files keep the lesson text, Learn step and quiz (the
 *  other engineer owns those); worked examples, the figure and the game config live here and are laid on by id. */
export type Part1Lesson = Partial<Pick<Lesson, 'examples' | 'figure' | 'interactive'>>

export const PART1: Record<string, Part1Lesson> = { ...U0_2, ...U3_4, ...U5_6 }

export const withPart1 = (units: Unit[]): Unit[] =>
  units.map(u => ({ ...u, lessons: u.lessons.map(l => ({ ...l, ...PART1[l.id] })) }))
