import type { ReactNode } from 'react'
import Icon from '../Icon'

export type Fb = { tone: 'good' | 'bad' | 'info'; text: ReactNode } | null

/** The engine's feedback line. The live region always exists so screen readers announce every change. */
export default function Feedback({ fb }: { fb: Fb }) {
  return <div className="ia-live" aria-live="polite">
    {fb && <p className={`ia-feedback ${fb.tone}`}>
      <Icon name={fb.tone === 'good' ? 'check' : fb.tone === 'bad' ? 'alert' : 'bulb'} />
      <span>{fb.text}</span>
    </p>}
  </div>
}
