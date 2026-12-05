// Full synchronous topic registry hydrated with all lesson content.
// Used by Node authoring/verification tests; runtime UI pages import lightweight metadata
// and lazy loaders from ./catalog instead to keep the initial browser bundle lean.
import type { Lesson, Unit } from '../types'
import { UNITS_PART1 } from './sat/part1Loader'
import { UNITS_7_12 } from './sat/part2/index'
import { UNITS_ADV_MATH_2, UNITS_GEO_TRIG, UNITS_PSDA } from './sat/sat-math/index'
import {
  CATEGORIES,
  CATALOG_TOPICS,
  SAT_TRACKS,
  catalogUnitNumber,
  type CatalogCategory,
  type CatalogTopic,
  type CategoryInfo,
  type ModuleKind,
  type SatMeta,
  type SatTrack,
  type SatTrackInfo,
  type TopicMeta,
  type TopicTrack,
  type TrackInfo,
} from './catalog'

export {
  CATEGORIES,
  SAT_TRACKS,
  type CatalogCategory,
  type CategoryInfo,
  type ModuleKind,
  type SatMeta,
  type SatTrack,
  type SatTrackInfo,
  type TopicMeta,
  type TopicTrack,
  type TrackInfo,
}

export interface Topic extends CatalogTopic {
  units: Unit[]
}

const SYNC_UNITS: Record<string, Unit[]> = {
  'algebra-1': UNITS_PART1,
  'algebra-1-part-2': UNITS_7_12,
  'sat-advanced-math-2': UNITS_ADV_MATH_2,
  'sat-problem-solving-data': UNITS_PSDA,
  'sat-geometry-trig': UNITS_GEO_TRIG,
}

export const TOPICS: Topic[] = CATALOG_TOPICS.map(tp => ({
  ...tp,
  units: SYNC_UNITS[tp.id] ?? [],
}))

/* ---------- O(1) indexed lookups (built once at module load) ---------- */

const TOPIC_MAP = new Map<string, Topic>()
const UNIT_MAP = new Map<string, { topic: Topic; unit: Unit }>()
const LESSON_MAP = new Map<string, { topic: Topic; unit: Unit; lesson: Lesson }>()
const ALL_LESSONS: { topic: Topic; unit: Unit; lesson: Lesson }[] = []

for (const topic of TOPICS) {
  TOPIC_MAP.set(topic.id, topic)
  for (const unit of topic.units) {
    UNIT_MAP.set(unit.id, { topic, unit })
    for (const lesson of unit.lessons) {
      const entry = { topic, unit, lesson }
      LESSON_MAP.set(lesson.id, entry)
      ALL_LESSONS.push(entry)
    }
  }
}

export const allLessons = () => ALL_LESSONS
export const findTopic = (id: string) => TOPIC_MAP.get(id)
export const findLesson = (id: string) => LESSON_MAP.get(id)
export const findUnit = (id: string) => UNIT_MAP.get(id)
export const topicLessons = (tp: Topic) => tp.units.flatMap(u => u.lessons)
export const unitNumber = (tp: Topic, unit: Unit) => catalogUnitNumber(tp, unit)
