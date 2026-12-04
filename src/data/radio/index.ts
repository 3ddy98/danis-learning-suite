// Official NCVEC Amateur Radio question pools (FCC Elements 2, 3, and 4).
// Public domain question pools released by the NCVEC Question Pool Committee.
import technicianJson from './pools/technician.json' with { type: 'json' }
import generalJson from './pools/general.json' with { type: 'json' }
import extraJson from './pools/extra.json' with { type: 'json' }
import { L, type LText } from '../../types'

export type RadioPoolId = 'technician' | 'general' | 'extra'
export type RadioChoiceKey = 'A' | 'B' | 'C' | 'D'

export interface RadioTopicGroup {
  group: string
  title: string
}

export interface RadioSubelement {
  id: string
  title: string
  exam_questions: number
  groups: number
  syllabus_pool_questions: number
  pool_questions: number
  topics: RadioTopicGroup[]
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

export interface RadioPool extends RawRadioPool {
  id: RadioPoolId
  topicId: string
  step: number
  title: LText
  shortTitle: LText
  badge: LText
  privileges: LText
}

const SUB_ES: Record<string, string> = {
  "COMMISSION'S RULES": 'Reglas de la FCC',
  'COMMISSION RULES': 'Reglas de la FCC',
  'OPERATING PROCEDURES': 'Procedimientos de operación',
  'RADIO WAVE PROPAGATION': 'Propagación de ondas de radio',
  'AMATEUR RADIO PRACTICES': 'Prácticas de radioafición',
  'AMATEUR PRACTICES': 'Prácticas de radioafición',
  'ELECTRICAL PRINCIPLES': 'Principios eléctricos',
  'ELECTRONIC AND ELECTRICAL COMPONENTS': 'Componentes electrónicos y eléctricos',
  'CIRCUIT COMPONENTS': 'Componentes de circuitos',
  'PRACTICAL CIRCUITS': 'Circuitos prácticos',
  'SIGNALS AND EMISSIONS': 'Señales y emisiones',
  'ANTENNAS AND FEED LINES': 'Antenas y líneas de transmisión',
  'ANTENNAS AND TRANSMISSION LINES': 'Antenas y líneas de transmisión',
  'SAFETY': 'Seguridad eléctrica y de RF',
  'ELECTRICAL AND RF SAFETY': 'Seguridad eléctrica y de RF',
}

const SMALL = new Set(['and', 'of', 'the', 'in', 'to', 'for', 'or'])
const ACRONYMS = new Set(['RF', 'FCC', 'HF', 'VHF', 'UHF', 'AC', 'DC', 'CW', 'FM', 'AM', 'SSB'])

/** Normalizes NCVEC ALL-CAPS subelement titles (e.g. "SAFETY -" or "ELECTRICAL AND RF SAFETY"). */
export function cleanSubelementTitle(raw: string): string {
  const norm = raw.replace(/[’']/g, "'").replace(/\s*-\s*$/, '').trim()
  return norm.split(/\s+/).map((w, i) => {
    const up = w.toUpperCase()
    if (ACRONYMS.has(up)) return up
    const low = w.toLowerCase()
    if (i > 0 && SMALL.has(low)) return low
    return low.charAt(0).toUpperCase() + low.slice(1)
  }).join(' ')
}

export function subelementLabel(sub: RadioSubelement): LText {
  const key = sub.title.replace(/[’']/g, "'").replace(/\s*-\s*$/, '').trim().toUpperCase()
  const en = cleanSubelementTitle(sub.title)
  return L(en, SUB_ES[key] ?? en)
}

export const RADIO_POOLS: RadioPool[] = [
  {
    ...(technicianJson as RawRadioPool),
    id: 'technician',
    topicId: 'radio-technician',
    step: 1,
    title: L('Technician Class (Element 2)', 'Clase Technician (Elemento 2)'),
    shortTitle: L('Technician', 'Technician'),
    badge: L('Entry License · 2026–2030', 'Licencia inicial · 2026–2030'),
    privileges: L(
      'Full VHF/UHF privileges (50 MHz and above) plus limited HF CW/data privileges — the entry FCC amateur radio license.',
      'Privilegios completos en VHF/UHF (50 MHz y superior) más privilegios limitados en HF: la licencia inicial de radioaficionado de la FCC.',
    ),
  },
  {
    ...(generalJson as RawRadioPool),
    id: 'general',
    topicId: 'radio-general',
    step: 2,
    title: L('General Class (Element 3)', 'Clase General (Elemento 3)'),
    shortTitle: L('General', 'General'),
    badge: L('HF Worldwide · 2023–2027', 'HF mundial · 2023–2027'),
    privileges: L(
      'Unlocks worldwide HF voice, CW, and digital bands across 160m through 10m — the core upgrade for global DX communication.',
      'Desbloquea bandas HF mundiales de voz, CW y modos digitales de 160 m a 10 m: el salto clave para comunicaciones DX globales.',
    ),
  },
  {
    ...(extraJson as RawRadioPool),
    id: 'extra',
    topicId: 'radio-extra',
    step: 3,
    title: L('Amateur Extra Class (Element 4)', 'Clase Amateur Extra (Elemento 4)'),
    shortTitle: L('Amateur Extra', 'Amateur Extra'),
    badge: L('Top License · 2024–2028', 'Licencia máxima · 2024–2028'),
    privileges: L(
      'Grants every US amateur radio frequency and mode privilege, plus Volunteer Examiner qualification for all exam elements.',
      'Otorga todos los privilegios de frecuencias y modos de radioaficionado en EE. UU., además de calificar como examinador voluntario.',
    ),
  },
]

export const findRadioPool = (id: string): RadioPool | undefined =>
  RADIO_POOLS.find(p => p.id === id || p.topicId === id)

export const radioPoolForTopic = (topicId: string): RadioPool | undefined =>
  RADIO_POOLS.find(p => p.topicId === topicId)

/** Stable SQLite progress / review_flags key for a subelement (e.g. "radio:T1"). */
export const radioSubKey = (subId: string) => `radio:${subId}`

/** Public URL for an extracted official NCVEC schematic/chart diagram. */
export const radioFigureSrc = (figure: string) => `/radio-figures/${figure}.png`

export const subelementQuestions = (pool: RadioPool, subId: string) =>
  pool.questions.filter(q => q.subelement === subId)

export const groupQuestions = (pool: RadioPool, groupId: string) =>
  pool.questions.filter(q => q.group === groupId)

export function findRadioSub(subKeyOrId: string): { pool: RadioPool; sub: RadioSubelement } | undefined {
  const id = subKeyOrId.startsWith('radio:') ? subKeyOrId.slice(6) : subKeyOrId
  for (const pool of RADIO_POOLS) {
    const sub = pool.subelements.find(s => s.id === id)
    if (sub) return { pool, sub }
  }
  return undefined
}
