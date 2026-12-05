// Lightweight FCC Amateur Radio catalog metadata + dynamic chunk loaders (zero eager pool/guide imports).
import { L, type LText } from '../../types'
import type { RadioStudyGuide } from './guides/types'
import type { RadioPool, RawRadioPool } from './index'

export type RadioPoolId = 'technician' | 'general' | 'extra'
export type RadioChoiceKey = 'A' | 'B' | 'C' | 'D'

export interface RadioTopicGroup {
  group: string
  title: string
  count?: number
  figures?: string[]
}

export interface RadioSubelement {
  id: string
  title: string
  exam_questions: number
  groups: number
  syllabus_pool_questions: number
  pool_questions: number
  guideMinutes?: number
  topics: RadioTopicGroup[]
}

export interface RadioPoolMeta {
  id: RadioPoolId
  topicId: string
  step: number
  license_class: string
  element: number
  pool: string
  errata: string
  effective_date: string
  expiration_date: string
  exam_questions: number
  passing_score: number
  pool_size: number
  title: LText
  shortTitle: LText
  badge: LText
  privileges: LText
  subelements: RadioSubelement[]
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

export const radioSubKey = (subId: string) => `radio:${subId}`
export const radioFigureSrc = (figure: string) => `/radio-figures/${figure}.png`
export const radioPassPct = (pool: Pick<RadioPoolMeta, 'passing_score' | 'exam_questions'>) =>
  Math.round((pool.passing_score / pool.exam_questions) * 100)

export const RADIO_META: RadioPoolMeta[] = [
  {
    "id": "technician",
    "topicId": "radio-technician",
    "step": 1,
    "license_class": "Technician",
    "element": 2,
    "pool": "2026-2030",
    "errata": "February 19, 2026",
    "effective_date": "2026-07-01",
    "expiration_date": "2030-06-30",
    "exam_questions": 35,
    "passing_score": 26,
    "pool_size": 409,
    "title": {
      "en": "Technician Class (Element 2)",
      "es": "Clase Technician (Elemento 2)"
    },
    "shortTitle": {
      "en": "Technician",
      "es": "Technician"
    },
    "badge": {
      "en": "Entry License · 2026–2030",
      "es": "Licencia inicial · 2026–2030"
    },
    "privileges": {
      "en": "Full VHF/UHF privileges (50 MHz and above) plus limited HF CW/data privileges — the entry FCC amateur radio license.",
      "es": "Privilegios completos en VHF/UHF (50 MHz y superior) más privilegios limitados en HF: la licencia inicial de radioaficionado de la FCC."
    },
    "subelements": [
      {
        "id": "T1",
        "title": "COMMISSION’S RULES",
        "exam_questions": 6,
        "groups": 6,
        "syllabus_pool_questions": 68,
        "pool_questions": 68,
        "topics": [
          {
            "group": "T1A",
            "title": "Purpose and permissible use of the Amateur Radio Service; Operator/primary station license grant; Meanings of basic terms used in FCC rules; Interference; RACES rules; Phonetics; Frequency Coordinator; Beacon",
            "count": 11,
            "figures": []
          },
          {
            "group": "T1B",
            "title": "Frequency allocations; Emission modes; Spectrum sharing; Transmissions near band edges; Contacting the International Space Station; Power output",
            "count": 12,
            "figures": []
          },
          {
            "group": "T1C",
            "title": "Licensing: classes, sequential and vanity call sign systems, places where the Amateur Radio Service is regulated by the FCC, name and address on FCC license database, term, renewal, grace period, maintaining mailing address; International communications",
            "count": 11,
            "figures": []
          },
          {
            "group": "T1D",
            "title": "Authorized and prohibited transmissions; Sale of equipment",
            "count": 12,
            "figures": []
          },
          {
            "group": "T1E",
            "title": "Control operator: eligibility, designating, privileges, duties, location, required; Control point; Control types: automatic, remote",
            "count": 11,
            "figures": []
          },
          {
            "group": "T1F",
            "title": "Station identification; Repeaters; Third-party communications; Club stations; FCC inspection",
            "count": 11,
            "figures": []
          }
        ],
        "guideMinutes": 12
      },
      {
        "id": "T2",
        "title": "OPERATING PROCEDURES",
        "exam_questions": 3,
        "groups": 3,
        "syllabus_pool_questions": 37,
        "pool_questions": 37,
        "topics": [
          {
            "group": "T2A",
            "title": "Station operation: choosing an operating frequency, calling another station, test transmissions; Band plans: calling frequencies, repeater offsets",
            "count": 11,
            "figures": []
          },
          {
            "group": "T2B",
            "title": "VHF/UHF operating practices: FM repeater, simplex, reverse splits; Access tones: CTCSS, DTMF; DMR operation; Resolving operating problems; Q signals",
            "count": 14,
            "figures": []
          },
          {
            "group": "T2C",
            "title": "Public service: emergency operations, applicability of FCC rules, RACES and ARES, net and traffic procedures, operating restrictions during emergencies, use of phonetics in message handling",
            "count": 12,
            "figures": []
          }
        ],
        "guideMinutes": 8
      },
      {
        "id": "T3",
        "title": "RADIO WAVE PROPAGATION",
        "exam_questions": 3,
        "groups": 3,
        "syllabus_pool_questions": 35,
        "pool_questions": 35,
        "topics": [
          {
            "group": "T3A",
            "title": "Radio wave characteristics: how a radio signal travels, fading, multipath, polarization, wavelength vs absorption; Antenna orientation",
            "count": 12,
            "figures": []
          },
          {
            "group": "T3B",
            "title": "Electromagnetic wave properties: wavelength vs frequency, nature and velocity of electromagnetic waves, relationship of wavelength and frequency; Electromagnetic Spectrum Definitions: UHF, VHF, HF",
            "count": 12,
            "figures": []
          },
          {
            "group": "T3C",
            "title": "Propagation modes: sporadic E, meteor scatter, auroral propagation, tropospheric ducting; F region skip; Line of sight and radio horizon",
            "count": 11,
            "figures": []
          }
        ],
        "guideMinutes": 8
      },
      {
        "id": "T4",
        "title": "AMATEUR RADIO PRACTICES",
        "exam_questions": 2,
        "groups": 2,
        "syllabus_pool_questions": 23,
        "pool_questions": 23,
        "topics": [
          {
            "group": "T4A",
            "title": "Station setup: connecting a microphone, RF power meter, a power source, a computer, digital equipment, an SWR meter; RF grounding; Mobile radio installation",
            "count": 12,
            "figures": []
          },
          {
            "group": "T4B",
            "title": "Operating controls: frequency tuning, use of filters, squelch function, AGC, memory channels, noise blanker, microphone gain, receiver incremental tuning (RIT), bandwidth selection, scanning function; Digital transceiver configuration; DMR code plugs and talk groups",
            "count": 11,
            "figures": []
          }
        ],
        "guideMinutes": 7
      },
      {
        "id": "T5",
        "title": "ELECTRICAL PRINCIPLES",
        "exam_questions": 4,
        "groups": 4,
        "syllabus_pool_questions": 50,
        "pool_questions": 50,
        "topics": [
          {
            "group": "T5A",
            "title": "Current and voltage: terminology and units, conductors and insulators, alternating and direct current",
            "count": 11,
            "figures": []
          },
          {
            "group": "T5B",
            "title": "Math for electronics: conversion of electrical units, decibels",
            "count": 13,
            "figures": []
          },
          {
            "group": "T5C",
            "title": "Capacitance and inductance terminology and units; Radio frequency definition and units; Impedance definition and units; Calculating power",
            "count": 12,
            "figures": []
          },
          {
            "group": "T5D",
            "title": "Ohm’s Law; Series and parallel circuits",
            "count": 14,
            "figures": []
          }
        ],
        "guideMinutes": 10
      },
      {
        "id": "T6",
        "title": "ELECTRONIC AND ELECTRICAL COMPONENTS",
        "exam_questions": 4,
        "groups": 4,
        "syllabus_pool_questions": 46,
        "pool_questions": 46,
        "topics": [
          {
            "group": "T6A",
            "title": "Fixed and variable resistors; Capacitors; Inductors; Fuses; Switches; Batteries",
            "count": 11,
            "figures": [
              "T-2"
            ]
          },
          {
            "group": "T6B",
            "title": "Semiconductors: basic principles and applications of solid-state devices, diodes and transistors; Gain",
            "count": 12,
            "figures": []
          },
          {
            "group": "T6C",
            "title": "Circuit diagrams: use of term schematic, basic structure; Schematic symbols of basic components",
            "count": 12,
            "figures": [
              "T-1",
              "T-2",
              "T-3"
            ]
          },
          {
            "group": "T6D",
            "title": "Component functions: rectifiers, relays, voltage regulators, meters, indicators, integrated circuits, transformers; Resonant circuit; Shielding",
            "count": 11,
            "figures": [
              "T-1"
            ]
          }
        ],
        "guideMinutes": 11
      },
      {
        "id": "T7",
        "title": "PRACTICAL CIRCUITS",
        "exam_questions": 4,
        "groups": 4,
        "syllabus_pool_questions": 44,
        "pool_questions": 44,
        "topics": [
          {
            "group": "T7A",
            "title": "Station equipment: receivers, transceivers, transmitter amplifiers, RF preamplifiers, transverters; Basic radio circuit concepts and terminology: sensitivity, selectivity, mixers, oscillators, Push-To-Talk (PTT), VFO, modulation",
            "count": 11,
            "figures": []
          },
          {
            "group": "T7B",
            "title": "Symptoms, causes, and cures of common transmitter and receiver problems: overload and overdrive, distortion, interference and consumer electronics, RF feedback",
            "count": 11,
            "figures": []
          },
          {
            "group": "T7C",
            "title": "Antenna and transmission line measurements and troubleshooting: measuring SWR, effects of high SWR, causes of feed line failures; Basic coaxial cable characteristics; Use of dummy loads when testing",
            "count": 11,
            "figures": []
          },
          {
            "group": "T7D",
            "title": "Using basic test instruments: voltmeter, ammeter, and ohmmeter; Soldering",
            "count": 11,
            "figures": []
          }
        ],
        "guideMinutes": 10
      },
      {
        "id": "T8",
        "title": "SIGNALS AND EMISSIONS",
        "exam_questions": 4,
        "groups": 4,
        "syllabus_pool_questions": 47,
        "pool_questions": 47,
        "topics": [
          {
            "group": "T8A",
            "title": "Basic characteristics of FM and SSB; Bandwidth of various modulation modes: CW, SSB, FM, fast-scan TV; Choice of emission type: selection of USB vs LSB, use of SSB for weak signal work, use of FM for VHF packet and repeaters",
            "count": 12,
            "figures": []
          },
          {
            "group": "T8B",
            "title": "Amateur satellite operation: Doppler shift, basic orbits, operating protocols, modulation mode selection, transmitter power considerations, telemetry, satellite tracking programs, beacons, uplink and downlink mode definitions, spin fading, definition of “LEO”, setting uplink power",
            "count": 12,
            "figures": []
          },
          {
            "group": "T8C",
            "title": "Operating activities: radio direction finding, contests, linking over the internet, exchanging grid locators",
            "count": 11,
            "figures": []
          },
          {
            "group": "T8D",
            "title": "Non-voice and digital communications: image signals and definition of NTSC, CW, packet radio, PSK, APRS, error detection and correction, amateur radio networking, DMR, WSJT modes, Broadband-Hamnet",
            "count": 12,
            "figures": []
          }
        ],
        "guideMinutes": 10
      },
      {
        "id": "T9",
        "title": "ANTENNAS AND FEED LINES",
        "exam_questions": 2,
        "groups": 2,
        "syllabus_pool_questions": 23,
        "pool_questions": 23,
        "topics": [
          {
            "group": "T9A",
            "title": "Antennas: vertical and horizontal polarization, concept of antenna gain, definition and types of beam antennas, antenna loading, common portable and mobile antennas, relationships between resonant length and frequency, dipole pattern",
            "count": 11,
            "figures": []
          },
          {
            "group": "T9B",
            "title": "Feed lines: types, attenuation vs frequency, selecting; SWR concepts; Antenna tuners (couplers); RF Connectors: selecting, weather protection",
            "count": 12,
            "figures": []
          }
        ],
        "guideMinutes": 7
      },
      {
        "id": "T0",
        "title": "SAFETY",
        "exam_questions": 3,
        "groups": 3,
        "syllabus_pool_questions": 36,
        "pool_questions": 36,
        "topics": [
          {
            "group": "T0A",
            "title": "Power circuits and hazards: hazardous voltages, fuses and circuit breakers, grounding, electrical code compliance; Lightning protection; Battery safety",
            "count": 12,
            "figures": []
          },
          {
            "group": "T0B",
            "title": "Antenna safety: tower safety and grounding, installing antennas, antenna supports",
            "count": 11,
            "figures": []
          },
          {
            "group": "T0C",
            "title": "RF hazards: radiation exposure, proximity to antennas, recognized safe power levels, radiation types, duty cycle",
            "count": 13,
            "figures": []
          }
        ],
        "guideMinutes": 9
      }
    ]
  },
  {
    "id": "general",
    "topicId": "radio-general",
    "step": 2,
    "license_class": "General",
    "element": 3,
    "pool": "2023-2027",
    "errata": "February 4, 2026 (6th)",
    "effective_date": "2023-07-01",
    "expiration_date": "2027-06-30",
    "exam_questions": 35,
    "passing_score": 26,
    "pool_size": 423,
    "title": {
      "en": "General Class (Element 3)",
      "es": "Clase General (Elemento 3)"
    },
    "shortTitle": {
      "en": "General",
      "es": "General"
    },
    "badge": {
      "en": "HF Worldwide · 2023–2027",
      "es": "HF mundial · 2023–2027"
    },
    "privileges": {
      "en": "Unlocks worldwide HF voice, CW, and digital bands across 160m through 10m — the core upgrade for global DX communication.",
      "es": "Desbloquea bandas HF mundiales de voz, CW y modos digitales de 160 m a 10 m: el salto clave para comunicaciones DX globales."
    },
    "subelements": [
      {
        "id": "G1",
        "title": "COMMISSION’S RULES",
        "exam_questions": 5,
        "groups": 5,
        "syllabus_pool_questions": 54,
        "pool_questions": 52,
        "topics": [
          {
            "group": "G1A",
            "title": "General class control operator frequency privileges; primary and secondary allocations",
            "count": 10,
            "figures": []
          },
          {
            "group": "G1B",
            "title": "Antenna structure limitations; good engineering and good amateur practice; beacon operation; prohibited transmissions; retransmitting radio signals",
            "count": 11,
            "figures": []
          },
          {
            "group": "G1C",
            "title": "Transmitter power regulations; data emission standards; 60-meter operation requirements",
            "count": 8,
            "figures": []
          },
          {
            "group": "G1D",
            "title": "Volunteer Examiners and Volunteer Examiner Coordinators; temporary identification; element credit; remote operation",
            "count": 12,
            "figures": []
          },
          {
            "group": "G1E",
            "title": "Control categories; repeater regulations; third-party rules; ITU regions; automatically controlled digital station",
            "count": 11,
            "figures": []
          }
        ],
        "guideMinutes": 10
      },
      {
        "id": "G2",
        "title": "OPERATING PROCEDURES",
        "exam_questions": 5,
        "groups": 5,
        "syllabus_pool_questions": 60,
        "pool_questions": 60,
        "topics": [
          {
            "group": "G2A",
            "title": "Phone operating procedures: USB/LSB conventions, breaking into a contact, transmitter setup for voice operation; answering DX stations",
            "count": 12,
            "figures": []
          },
          {
            "group": "G2B",
            "title": "Operating effectively; band plans; drills and emergencies; RACES operation",
            "count": 11,
            "figures": []
          },
          {
            "group": "G2C",
            "title": "CW operating procedures and procedural signals; Q signals; full break-in",
            "count": 11,
            "figures": []
          },
          {
            "group": "G2D",
            "title": "Volunteer Monitor Program; HF operations",
            "count": 11,
            "figures": []
          },
          {
            "group": "G2E",
            "title": "Digital mode operating procedures",
            "count": 15,
            "figures": []
          }
        ],
        "guideMinutes": 10
      },
      {
        "id": "G3",
        "title": "RADIO WAVE PROPAGATION",
        "exam_questions": 3,
        "groups": 3,
        "syllabus_pool_questions": 37,
        "pool_questions": 37,
        "topics": [
          {
            "group": "G3A",
            "title": "Sunspots and solar radiation; geomagnetic field and stability indices",
            "count": 14,
            "figures": []
          },
          {
            "group": "G3B",
            "title": "Maximum Usable Frequency; Lowest Usable Frequency; short path and long path propagation; determining propagation conditions; ionospheric refraction",
            "count": 12,
            "figures": []
          },
          {
            "group": "G3C",
            "title": "Ionospheric regions; critical angle and frequency; HF scatter; near vertical incidence skywave (NVIS)",
            "count": 11,
            "figures": []
          }
        ],
        "guideMinutes": 8
      },
      {
        "id": "G4",
        "title": "AMATEUR RADIO PRACTICES",
        "exam_questions": 5,
        "groups": 5,
        "syllabus_pool_questions": 60,
        "pool_questions": 60,
        "topics": [
          {
            "group": "G4A",
            "title": "Station configuration and operation",
            "count": 13,
            "figures": []
          },
          {
            "group": "G4B",
            "title": "Tests and test equipment",
            "count": 13,
            "figures": []
          },
          {
            "group": "G4C",
            "title": "Interference to consumer electronics; grounding and bonding",
            "count": 12,
            "figures": []
          },
          {
            "group": "G4D",
            "title": "Speech processors; S meters; sideband operation near band edges",
            "count": 11,
            "figures": []
          },
          {
            "group": "G4E",
            "title": "Mobile and portable HF stations; alternative energy source operation",
            "count": 11,
            "figures": []
          }
        ],
        "guideMinutes": 10
      },
      {
        "id": "G5",
        "title": "ELECTRICAL PRINCIPLES",
        "exam_questions": 3,
        "groups": 3,
        "syllabus_pool_questions": 40,
        "pool_questions": 40,
        "topics": [
          {
            "group": "G5A",
            "title": "Reactance; inductance; capacitance; impedance; impedance transformation; resonance",
            "count": 12,
            "figures": []
          },
          {
            "group": "G5B",
            "title": "The decibel; current and voltage dividers; electrical power calculations; sine wave root-mean-square (RMS) values; PEP calculations",
            "count": 14,
            "figures": []
          },
          {
            "group": "G5C",
            "title": "Resistors, capacitors, and inductors in series and parallel; transformers",
            "count": 14,
            "figures": []
          }
        ],
        "guideMinutes": 11
      },
      {
        "id": "G6",
        "title": "CIRCUIT COMPONENTS",
        "exam_questions": 2,
        "groups": 2,
        "syllabus_pool_questions": 23,
        "pool_questions": 23,
        "topics": [
          {
            "group": "G6A",
            "title": "Resistors; capacitors; inductors; rectifiers; solid-state diodes and transistors; vacuum tubes; batteries",
            "count": 12,
            "figures": []
          },
          {
            "group": "G6B",
            "title": "Analog and digital integrated circuits (ICs); microwave ICs (MMICs); display devices; RF connectors; ferrite cores",
            "count": 11,
            "figures": []
          }
        ],
        "guideMinutes": 6
      },
      {
        "id": "G7",
        "title": "PRACTICAL CIRCUITS",
        "exam_questions": 3,
        "groups": 3,
        "syllabus_pool_questions": 38,
        "pool_questions": 38,
        "topics": [
          {
            "group": "G7A",
            "title": "Power supplies; schematic symbols",
            "count": 13,
            "figures": [
              "G7-1"
            ]
          },
          {
            "group": "G7B",
            "title": "Digital circuits; amplifiers and oscillators",
            "count": 11,
            "figures": []
          },
          {
            "group": "G7C",
            "title": "Transceiver design; filters; oscillators; digital signal processing (DSP)",
            "count": 14,
            "figures": []
          }
        ],
        "guideMinutes": 8
      },
      {
        "id": "G8",
        "title": "SIGNALS AND EMISSIONS",
        "exam_questions": 3,
        "groups": 3,
        "syllabus_pool_questions": 42,
        "pool_questions": 42,
        "topics": [
          {
            "group": "G8A",
            "title": "Carriers and modulation: AM, FM, and single sideband; modulation envelope; digital modulation; overmodulation; link budgets and link margins",
            "count": 14,
            "figures": []
          },
          {
            "group": "G8B",
            "title": "Frequency changing; bandwidths of various modes; deviation; intermodulation",
            "count": 13,
            "figures": []
          },
          {
            "group": "G8C",
            "title": "Digital emission modes",
            "count": 15,
            "figures": []
          }
        ],
        "guideMinutes": 9
      },
      {
        "id": "G9",
        "title": "ANTENNAS AND FEED LINES",
        "exam_questions": 4,
        "groups": 4,
        "syllabus_pool_questions": 46,
        "pool_questions": 46,
        "topics": [
          {
            "group": "G9A",
            "title": "Feed lines: characteristic impedance and attenuation; standing wave ratio (SWR) calculation, measurement, and effects; antenna feed point matching",
            "count": 11,
            "figures": []
          },
          {
            "group": "G9B",
            "title": "Basic dipole and monopole antennas",
            "count": 12,
            "figures": []
          },
          {
            "group": "G9C",
            "title": "Directional antennas",
            "count": 11,
            "figures": []
          },
          {
            "group": "G9D",
            "title": "Specialized antenna types and applications",
            "count": 12,
            "figures": []
          }
        ],
        "guideMinutes": 10
      },
      {
        "id": "G0",
        "title": "ELECTRICAL AND RF SAFETY",
        "exam_questions": 2,
        "groups": 2,
        "syllabus_pool_questions": 25,
        "pool_questions": 25,
        "topics": [
          {
            "group": "G0A",
            "title": "RF safety principles, rules, and guidelines; routine station evaluation",
            "count": 12,
            "figures": []
          },
          {
            "group": "G0B",
            "title": "Station safety: electrical shock, grounding, fusing, interlocks, and wiring; antenna and tower safety",
            "count": 13,
            "figures": []
          }
        ],
        "guideMinutes": 7
      }
    ]
  },
  {
    "id": "extra",
    "topicId": "radio-extra",
    "step": 3,
    "license_class": "Amateur Extra",
    "element": 4,
    "pool": "2024-2028",
    "errata": "February 4, 2026 (4th)",
    "effective_date": "2024-07-01",
    "expiration_date": "2028-06-30",
    "exam_questions": 50,
    "passing_score": 37,
    "pool_size": 599,
    "title": {
      "en": "Amateur Extra Class (Element 4)",
      "es": "Clase Amateur Extra (Elemento 4)"
    },
    "shortTitle": {
      "en": "Amateur Extra",
      "es": "Amateur Extra"
    },
    "badge": {
      "en": "Top License · 2024–2028",
      "es": "Licencia máxima · 2024–2028"
    },
    "privileges": {
      "en": "Grants every US amateur radio frequency and mode privilege, plus Volunteer Examiner qualification for all exam elements.",
      "es": "Otorga todos los privilegios de frecuencias y modos de radioaficionado en EE. UU., además de calificar como examinador voluntario."
    },
    "subelements": [
      {
        "id": "E1",
        "title": "COMMISSION RULES",
        "exam_questions": 6,
        "groups": 6,
        "syllabus_pool_questions": 68,
        "pool_questions": 68,
        "topics": [
          {
            "group": "E1A",
            "title": "Frequency privileges; signal frequency range; automatic message forwarding; stations aboard ships or aircraft; power restriction on 630- and 2200-meter bands",
            "count": 11,
            "figures": []
          },
          {
            "group": "E1B",
            "title": "Station restrictions and special operations: restrictions on station location; general operating restrictions; spurious emissions; antenna structure restrictions; RACES operations",
            "count": 11,
            "figures": []
          },
          {
            "group": "E1C",
            "title": "Automatic and remote control; band-specific regulations; operating in and communicating with foreign countries; spurious emission standards; HF modulation index limit; band-specific rules",
            "count": 12,
            "figures": []
          },
          {
            "group": "E1D",
            "title": "Amateur Space and Earth stations; telemetry and telecommand rules; identification of balloon transmissions; one-way communications",
            "count": 12,
            "figures": []
          },
          {
            "group": "E1E",
            "title": "Volunteer examiner program: definitions; qualifications; preparation and administration of exams; reimbursement; accreditation; question pools; documentation requirements",
            "count": 11,
            "figures": []
          },
          {
            "group": "E1F",
            "title": "Miscellaneous rules: external RF power amplifiers; prohibited communications; spread spectrum; auxiliary stations; Canadian amateurs operating in the US; special temporary authority",
            "count": 11,
            "figures": []
          }
        ],
        "guideMinutes": 14
      },
      {
        "id": "E2",
        "title": "OPERATING PROCEDURES",
        "exam_questions": 5,
        "groups": 5,
        "syllabus_pool_questions": 61,
        "pool_questions": 60,
        "topics": [
          {
            "group": "E2A",
            "title": "Amateur radio in space: amateur satellites; orbital mechanics; frequencies and modes; satellite hardware; satellite operations",
            "count": 12,
            "figures": []
          },
          {
            "group": "E2B",
            "title": "Television practices: fast-scan television standards and techniques; slow scan television standards and techniques",
            "count": 12,
            "figures": []
          },
          {
            "group": "E2C",
            "title": "Contest and DX operating; remote operation techniques; log data format; contact confirmation; RF network systems",
            "count": 12,
            "figures": []
          },
          {
            "group": "E2D",
            "title": "Operating methods: digital modes and procedures for VHF and UHF; APRS; EME procedures; meteor scatter procedures",
            "count": 11,
            "figures": []
          },
          {
            "group": "E2E",
            "title": "Operating methods: digital modes and procedures for HF",
            "count": 13,
            "figures": []
          }
        ],
        "guideMinutes": 12
      },
      {
        "id": "E3",
        "title": "RADIO WAVE PROPAGATION",
        "exam_questions": 3,
        "groups": 3,
        "syllabus_pool_questions": 39,
        "pool_questions": 39,
        "topics": [
          {
            "group": "E3A",
            "title": "Electromagnetic Waves and Specialized Propagation: Earth-Moon-Earth (EME) communications; meteor scatter; microwave tropospheric and scatter propagation; auroral propagation; daily variation of ionospheric propagation; circular polarization",
            "count": 14,
            "figures": []
          },
          {
            "group": "E3B",
            "title": "Transequatorial propagation; long-path propagation; ordinary and extraordinary waves; chordal hop; sporadic-E mechanisms; ground-wave propagation",
            "count": 13,
            "figures": []
          },
          {
            "group": "E3C",
            "title": "Propagation prediction and reporting: radio horizon; effects of space-weather phenomena",
            "count": 12,
            "figures": []
          }
        ],
        "guideMinutes": 9
      },
      {
        "id": "E4",
        "title": "AMATEUR PRACTICES",
        "exam_questions": 5,
        "groups": 5,
        "syllabus_pool_questions": 64,
        "pool_questions": 63,
        "topics": [
          {
            "group": "E4A",
            "title": "Test equipment: analog and digital instruments; spectrum analyzers; antenna analyzers; oscilloscopes; RF measurements",
            "count": 11,
            "figures": []
          },
          {
            "group": "E4B",
            "title": "Measurement technique and limitations: instrument accuracy and performance limitations; probes; techniques to minimize errors; measurement of Q; instrument calibration; S parameters; vector network analyzers; RF signals",
            "count": 11,
            "figures": []
          },
          {
            "group": "E4C",
            "title": "Receiver performance: phase noise, noise floor, image rejection, minimum detectable signal (MDS), increasing signal-to-noise ratio and dynamic range, noise figure, reciprocal mixing; selectivity; SDR non-linearity; use of attenuators at low frequencies",
            "count": 14,
            "figures": []
          },
          {
            "group": "E4D",
            "title": "Receiver performance characteristics: dynamic range; intermodulation and cross-modulation interference; third-order intercept; desensitization; preselector; sensitivity; link margin",
            "count": 13,
            "figures": []
          },
          {
            "group": "E4E",
            "title": "Noise and interference: external RF interference; electrical and computer noise; line noise; DSP filtering and noise reduction; common-mode current; surge protectors; single point ground panel",
            "count": 14,
            "figures": []
          }
        ],
        "guideMinutes": 13
      },
      {
        "id": "E5",
        "title": "ELECTRICAL PRINCIPLES",
        "exam_questions": 4,
        "groups": 4,
        "syllabus_pool_questions": 49,
        "pool_questions": 49,
        "topics": [
          {
            "group": "E5A",
            "title": "Resonance and Q: characteristics of resonant circuits; series and parallel resonance; definitions and effects of Q; half-power bandwidth",
            "count": 13,
            "figures": []
          },
          {
            "group": "E5B",
            "title": "Time constants and phase relationships: RL and RC time constants; phase angle in reactive circuits and components; admittance and susceptance",
            "count": 12,
            "figures": []
          },
          {
            "group": "E5C",
            "title": "Coordinate systems and phasors in electronics: rectangular coordinates; polar coordinates; phasors; logarithmic axes",
            "count": 12,
            "figures": [
              "E5-1"
            ]
          },
          {
            "group": "E5D",
            "title": "RF effects in components and circuits: skin effect; real and reactive power; electrical length of conductors",
            "count": 12,
            "figures": []
          }
        ],
        "guideMinutes": 12
      },
      {
        "id": "E6",
        "title": "CIRCUIT COMPONENTS",
        "exam_questions": 6,
        "groups": 6,
        "syllabus_pool_questions": 68,
        "pool_questions": 68,
        "topics": [
          {
            "group": "E6A",
            "title": "Semiconductor materials and devices: semiconductor materials; bipolar junction transistors; operation and types of field-effect transistors",
            "count": 12,
            "figures": [
              "E6-1"
            ]
          },
          {
            "group": "E6B",
            "title": "Diodes",
            "count": 11,
            "figures": [
              "E6-2"
            ]
          },
          {
            "group": "E6C",
            "title": "Digital ICs: families of digital ICs; gates; programmable logic devices",
            "count": 11,
            "figures": [
              "E6-3"
            ]
          },
          {
            "group": "E6D",
            "title": "Inductors and piezoelectricity: permeability, core material and configuration; transformers; piezoelectric devices",
            "count": 11,
            "figures": []
          },
          {
            "group": "E6E",
            "title": "Semiconductor materials and packages for RF use",
            "count": 12,
            "figures": []
          },
          {
            "group": "E6F",
            "title": "Electro-optical technology: photoconductivity; photovoltaic devices; optical sensors and encoders; optically isolated switching",
            "count": 11,
            "figures": []
          }
        ],
        "guideMinutes": 12
      },
      {
        "id": "E7",
        "title": "PRACTICAL CIRCUITS",
        "exam_questions": 8,
        "groups": 8,
        "syllabus_pool_questions": 99,
        "pool_questions": 99,
        "topics": [
          {
            "group": "E7A",
            "title": "Digital circuits: digital circuit principles and logic circuits; classes of logic elements; positive and negative logic; frequency dividers; truth tables",
            "count": 11,
            "figures": []
          },
          {
            "group": "E7B",
            "title": "Amplifiers: class of operation; vacuum tube and solid-state circuits; distortion and intermodulation; spurious and parasitic suppression; switching-type amplifiers",
            "count": 12,
            "figures": [
              "E7-1"
            ]
          },
          {
            "group": "E7C",
            "title": "Filters and matching networks: types of networks; types of filters; filter applications; filter characteristics; impedance matching",
            "count": 11,
            "figures": []
          },
          {
            "group": "E7D",
            "title": "Power supplies and voltage regulators; solar array charge controllers",
            "count": 15,
            "figures": [
              "E7-2"
            ]
          },
          {
            "group": "E7E",
            "title": "Modulation and demodulation: reactance, phase, and balanced modulators; detectors; mixers",
            "count": 11,
            "figures": []
          },
          {
            "group": "E7F",
            "title": "Software defined radio fundamentals: digital signal processing (DSP) filtering, modulation, and demodulation; analog-digital conversion; digital filters",
            "count": 14,
            "figures": []
          },
          {
            "group": "E7G",
            "title": "Operational amplifiers: characteristics and applications",
            "count": 12,
            "figures": [
              "E7-3"
            ]
          },
          {
            "group": "E7H",
            "title": "Oscillators and signal sources: types of oscillators; synthesizers and phase-locked loops; direct digital synthesizers; stabilizing thermal drift; microphonics; high-accuracy oscillators",
            "count": 13,
            "figures": []
          }
        ],
        "guideMinutes": 15
      },
      {
        "id": "E8",
        "title": "SIGNALS AND EMISSIONS",
        "exam_questions": 4,
        "groups": 4,
        "syllabus_pool_questions": 48,
        "pool_questions": 48,
        "topics": [
          {
            "group": "E8A",
            "title": "Fourier analysis; RMS measurements; average RF power and peak envelope power (PEP); analog/digital conversion",
            "count": 11,
            "figures": []
          },
          {
            "group": "E8B",
            "title": "Modulation and demodulation: modulation methods; modulation index and deviation ratio; frequency- and time-division multiplexing; orthogonal frequency-division multiplexing (OFDM)",
            "count": 11,
            "figures": []
          },
          {
            "group": "E8C",
            "title": "Digital signals: digital communication modes; information rate vs. bandwidth; error correction; constellation diagrams",
            "count": 15,
            "figures": []
          },
          {
            "group": "E8D",
            "title": "Keying defects and overmodulation of digital signals; digital codes; spread spectrum",
            "count": 11,
            "figures": []
          }
        ],
        "guideMinutes": 10
      },
      {
        "id": "E9",
        "title": "ANTENNAS AND TRANSMISSION LINES",
        "exam_questions": 8,
        "groups": 8,
        "syllabus_pool_questions": 94,
        "pool_questions": 93,
        "topics": [
          {
            "group": "E9A",
            "title": "Basic antenna parameters: radiation resistance, gain, beamwidth, efficiency; effective radiated power (ERP) and effective isotropic radiated power (EIRP)",
            "count": 12,
            "figures": []
          },
          {
            "group": "E9B",
            "title": "Antenna patterns and designs: azimuth and elevation patterns; gain as a function of pattern; antenna modeling",
            "count": 11,
            "figures": [
              "E9-1",
              "E9-2"
            ]
          },
          {
            "group": "E9C",
            "title": "Practical wire antennas; folded dipoles; phased arrays; effects of ground near antennas",
            "count": 14,
            "figures": []
          },
          {
            "group": "E9D",
            "title": "Yagi antennas; parabolic reflectors; feed point impedance and loading of electrically short antennas; antenna Q; RF grounding",
            "count": 12,
            "figures": []
          },
          {
            "group": "E9E",
            "title": "Impedance matching: matching antennas to feed lines; phasing lines; power dividers",
            "count": 10,
            "figures": []
          },
          {
            "group": "E9F",
            "title": "Transmission lines: characteristics of open and shorted feed lines; coax versus open wire; velocity factor; electrical length; coaxial cable dielectrics; microstrip",
            "count": 12,
            "figures": []
          },
          {
            "group": "E9G",
            "title": "The Smith chart",
            "count": 11,
            "figures": [
              "E9-3"
            ]
          },
          {
            "group": "E9H",
            "title": "Receiving antennas: radio direction finding (RDF) techniques; Beverage antennas; single- and multiple-turn loops",
            "count": 11,
            "figures": []
          }
        ],
        "guideMinutes": 15
      },
      {
        "id": "E0",
        "title": "SAFETY -",
        "exam_questions": 1,
        "groups": 1,
        "syllabus_pool_questions": 12,
        "pool_questions": 12,
        "topics": [
          {
            "group": "E0A",
            "title": "Safety: RF radiation hazards; hazardous materials; grounding",
            "count": 12,
            "figures": []
          }
        ],
        "guideMinutes": 6
      }
    ]
  }
]

const META_BY_ID = new Map<string, RadioPoolMeta>()
const SUB_BY_ID = new Map<string, { pool: RadioPoolMeta; sub: RadioSubelement }>()
for (const p of RADIO_META) {
  META_BY_ID.set(p.id, p)
  META_BY_ID.set(p.topicId, p)
  for (const sub of p.subelements) {
    SUB_BY_ID.set(sub.id, { pool: p, sub })
    SUB_BY_ID.set(radioSubKey(sub.id), { pool: p, sub })
  }
}

export const findRadioMeta = (id: string): RadioPoolMeta | undefined => META_BY_ID.get(id)
export const findRadioSubMeta = (subKeyOrId: string): { pool: RadioPoolMeta; sub: RadioSubelement } | undefined =>
  SUB_BY_ID.get(subKeyOrId)

const poolCache = new Map<RadioPoolId, Promise<RadioPool>>()
/** Lazily loads only the single requested NCVEC question pool JSON chunk. */
export function loadRadioPool(id: string): Promise<RadioPool | undefined> {
  const meta = findRadioMeta(id)
  if (!meta) return Promise.resolve(undefined)
  const cached = poolCache.get(meta.id)
  if (cached) return cached
  const loader = meta.id === 'technician'
    ? () => import('./pools/technician.json', { with: { type: 'json' } })
    : meta.id === 'general'
      ? () => import('./pools/general.json', { with: { type: 'json' } })
      : () => import('./pools/extra.json', { with: { type: 'json' } })
  const p = loader().then(mod => ({ ...(mod.default as RawRadioPool), ...meta }))
  poolCache.set(meta.id, p)
  return p
}

const guideChunkCache = new Map<string, Promise<RadioStudyGuide[]>>()
/** Lazily loads only the single study-guide chunk containing subId (6 small chunks). */
export function loadRadioGuide(subId: string): Promise<RadioStudyGuide | undefined> {
  const key = subId.startsWith('radio:') ? subId.slice(6) : subId
  const prefix = key[0]
  const num = Number(key.slice(1))
  const firstHalf = num >= 1 && num <= 5
  const chunkKey = prefix === 'T' ? (firstHalf ? 't1' : 't2')
    : prefix === 'G' ? (firstHalf ? 'g1' : 'g2')
      : prefix === 'E' ? (firstHalf ? 'e1' : 'e2') : ''
  if (!chunkKey) return Promise.resolve(undefined)
  let p = guideChunkCache.get(chunkKey)
  if (!p) {
    p = (chunkKey === 't1' ? import('./guides/tech-1').then(m => m.GUIDES_TECH_1)
      : chunkKey === 't2' ? import('./guides/tech-2').then(m => m.GUIDES_TECH_2)
      : chunkKey === 'g1' ? import('./guides/gen-1').then(m => m.GUIDES_GEN_1)
      : chunkKey === 'g2' ? import('./guides/gen-2').then(m => m.GUIDES_GEN_2)
      : chunkKey === 'e1' ? import('./guides/extra-1').then(m => m.GUIDES_EXTRA_1)
      : import('./guides/extra-2').then(m => m.GUIDES_EXTRA_2))
    guideChunkCache.set(chunkKey, p)
  }
  return p.then(list => list.find(g => g.subelementId === key))
}
