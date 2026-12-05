// Official NCVEC Amateur Radio question pools (FCC Elements 2, 3, and 4).
// Public domain question pools released by the NCVEC Question Pool Committee.
// For lightweight catalog views without loading ~1 MB of pool JSON, import from ./meta instead.
import technicianJson from './pools/technician.json' with { type: 'json' }
import generalJson from './pools/general.json' with { type: 'json' }
import extraJson from './pools/extra.json' with { type: 'json' }
import {
  RADIO_META,
  cleanSubelementTitle,
  findRadioMeta,
  findRadioSubMeta,
  loadRadioGuide,
  loadRadioPool,
  radioFigureSrc,
  radioPassPct,
  radioSubKey,
  subelementLabel,
  type RadioChoiceKey,
  type RadioPoolId,
  type RadioPoolMeta,
  type RadioSubelement,
  type RadioTopicGroup,
} from './meta'

export {
  RADIO_META,
  cleanSubelementTitle,
  findRadioMeta,
  findRadioSubMeta,
  loadRadioGuide,
  loadRadioPool,
  radioFigureSrc,
  radioPassPct,
  radioSubKey,
  subelementLabel,
  type RadioChoiceKey,
  type RadioPoolId,
  type RadioPoolMeta,
  type RadioSubelement,
  type RadioTopicGroup,
}

export interface RadioQuestion {
  id: string
  subelement: string
  group: string
  question: string
  answers: Record<RadioChoiceKey, string>
  correct_answer: RadioChoiceKey
  correct_text: string
  reference: string | null
  figure: string | null
}

export interface RawRadioPool {
  license_class: string
  element: number
  pool: string
  effective_date: string
  expiration_date: string
  exam_questions: number
  passing_score: number
  errata: string
  source_url: string
  source_file: string
  pool_size: number
  withdrawn_questions: string[]
  subelements: RadioSubelement[]
  questions: RadioQuestion[]
}

export interface RadioPool extends RawRadioPool, RadioPoolMeta {}

const RAW_BY_ID: Record<RadioPoolId, RawRadioPool> = {
  technician: technicianJson as RawRadioPool,
  general: generalJson as RawRadioPool,
  extra: extraJson as RawRadioPool,
}

export const RADIO_POOLS: RadioPool[] = RADIO_META.map(meta => ({
  ...RAW_BY_ID[meta.id],
  ...meta,
}))

const POOL_BY_ID = new Map<string, RadioPool>()
const SUB_BY_ID = new Map<string, { pool: RadioPool; sub: RadioSubelement }>()
for (const p of RADIO_POOLS) {
  POOL_BY_ID.set(p.id, p)
  POOL_BY_ID.set(p.topicId, p)
  for (const sub of p.subelements) {
    SUB_BY_ID.set(sub.id, { pool: p, sub })
    SUB_BY_ID.set(radioSubKey(sub.id), { pool: p, sub })
  }
}

export const findRadioPool = (id: string): RadioPool | undefined => POOL_BY_ID.get(id)
export const radioPoolForTopic = (topicId: string): RadioPool | undefined => POOL_BY_ID.get(topicId)
export const subelementQuestions = (pool: RadioPool, subId: string) => pool.questions.filter(q => q.subelement === subId)
export const groupQuestions = (pool: RadioPool, groupId: string) => pool.questions.filter(q => q.group === groupId)
export const findRadioSub = (subKeyOrId: string): { pool: RadioPool; sub: RadioSubelement } | undefined => SUB_BY_ID.get(subKeyOrId)
