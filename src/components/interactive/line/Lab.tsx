import type { ReactNode } from 'react'
import type { Lang } from '../../../types'
import Feedback, { type Fb } from '../Feedback'
import Ladder, { type Move } from '../../ops/Ladder'
import Announce from '../../ops/Announce'

/** The engine pattern (Balance Lab is the reference): the move log beside the picture, the tools and feedback under
 *  the picture, anything wide (move choices) below, and the live announcer. Used by Number Line and Function Machine. */
export default function Lab({ lang, start, steps, check, onRewind, pic, tools, fb, said, after }: {
  lang: Lang; start: string; steps: Move[]; check?: { math: string } | null; onRewind?: (k: number) => void
  pic: ReactNode; tools?: ReactNode; fb: Fb; said: string; after?: ReactNode
}) {
  const title = lang === 'es' ? 'Tus pasos' : 'Your moves'
  return <div className="ops-lab lm-lab">
    <div className="ops-stage">
      <div className="ops-stage-work">
        <p className="ops-logtitle">{title}</p>
        <Ladder start={start} steps={steps} lang={lang} check={check} onRewind={onRewind} label={title} />
      </div>
      <div className="ops-stage-pic">
        {pic}
        {tools && <div className="ops-tools">{tools}</div>}
        <Feedback fb={fb} />
      </div>
    </div>
    {after}
    <Announce text={said} />
  </div>
}
