import { CURRICULUM } from './curriculum'
import { UNITS_2_6 } from './curriculum2'
import { UNITS_4_6 } from './curriculum3'
import { withPart1 } from './part1/index'

export const UNITS_PART1 = withPart1([...CURRICULUM, ...UNITS_2_6, ...UNITS_4_6])
