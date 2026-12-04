import type { LText } from '../../../types'
import type { RadioPoolId } from '../index'

export interface RadioGuideTable {
  title?: LText
  headers: LText[]
  rows: LText[][]
}

export interface RadioGuideFigure {
  /** Official NCVEC figure ID (e.g. 'T-1', 'G7-1', 'E9-3') served at /radio-figures/<id>.png */
  id: string
  caption: LText
  /** Labeled component/point walkthrough explaining every numbered/marked item in the figure. */
  callouts?: LText[]
}

export interface RadioGuideSection {
  /** Exact official NCVEC syllabus group IDs covered by this section (e.g. ['T1A']). */
  groups: string[]
  title: LText
  /** 2–3 dense, clear teaching paragraphs explaining the rules, intuition, math, and exact exam facts. */
  body: LText[]
  /** Optional quick-reference table (band edges, formulas, prefixes, modes, safety limits). */
  table?: RadioGuideTable
  /** Optional official NCVEC schematic/chart with labeled walkthrough. */
  figure?: RadioGuideFigure
  /** Optional FCC rule citations covered in this section (e.g. ['97.1', '97.119']). */
  refs?: string[]
}

export interface RadioStudyGuide {
  /** Exact subelement ID: 'T1'..'T0', 'G1'..'G0', 'E1'..'E0'. */
  subelementId: string
  poolId: RadioPoolId
  minutes: number
  overview: LText
  sections: RadioGuideSection[]
  keyPoints: { label: LText; text: LText }[]
  watchOut: LText
  callout: LText
}
