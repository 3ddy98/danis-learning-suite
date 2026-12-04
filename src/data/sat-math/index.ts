// SAT Math expansion (Steps 3–5): Advanced Math II (u13–u15), Problem-Solving & Data Analysis (u16–u18), Geometry & Trigonometry (u19–u21).
import { U13, P13, H13 } from './u13'
import { U14, P14, H14 } from './u14'
import { U15, P15, H15 } from './u15'
import { U16, P16, H16 } from './u16'
import { U17, P17, H17 } from './u17'
import { U18, P18, H18 } from './u18'
import { U19, P19, H19 } from './u19'
import { U20, P20, H20 } from './u20'
import { U21, P21, H21 } from './u21'

export const UNITS_ADV_MATH_2 = [U13, U14, U15]
export const UNITS_PSDA = [U16, U17, U18]
export const UNITS_GEO_TRIG = [U19, U20, U21]

export const PRACTICE_SAT_MATH = {
  ...P13, ...P14, ...P15,
  ...P16, ...P17, ...P18,
  ...P19, ...P20, ...P21,
}

export const HISTORY_SAT_MATH = {
  ...H13, ...H14, ...H15,
  ...H16, ...H17, ...H18,
  ...H19, ...H20, ...H21,
}
