// Registry of comprehensive bilingual (EN + ES) FCC Amateur Radio Study Guides for all 30 subelements.
import type { RadioPoolId } from '../index'
import type { RadioStudyGuide } from './types'
import { GUIDES_TECH_1 } from './tech-1'
import { GUIDES_TECH_2 } from './tech-2'
import { GUIDES_GEN_1 } from './gen-1'
import { GUIDES_GEN_2 } from './gen-2'
import { GUIDES_EXTRA_1 } from './extra-1'
import { GUIDES_EXTRA_2 } from './extra-2'

export type { RadioGuideFigure, RadioGuideSection, RadioGuideTable, RadioStudyGuide } from './types'

export const RADIO_GUIDES: RadioStudyGuide[] = [
  ...GUIDES_TECH_1,
  ...GUIDES_TECH_2,
  ...GUIDES_GEN_1,
  ...GUIDES_GEN_2,
  ...GUIDES_EXTRA_1,
  ...GUIDES_EXTRA_2,
]

export const findRadioGuide = (subelementId: string): RadioStudyGuide | undefined =>
  RADIO_GUIDES.find(g => g.subelementId === subelementId)

export const radioGuidesForPool = (poolId: RadioPoolId): RadioStudyGuide[] =>
  RADIO_GUIDES.filter(g => g.poolId === poolId)
