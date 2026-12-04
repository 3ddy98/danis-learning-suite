import { useEffect, useState } from 'react'

export function useHashRoute() {
  const [hash, setHash] = useState(location.hash || '#/')
  useEffect(() => { const f = () => setHash(location.hash || '#/'); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  return hash.replace(/^#\/?/, '')
}
export const nav = (p: string) => { location.hash = '#/' + p }

export type AskTutorPayload = string | { text?: string; quote?: string; send?: boolean }

// Any page can hand a question (or highlighted excerpt) to the tutor without prop drilling.
export const ASK_TUTOR = 'dls-ask-tutor'
export const askTutor = (detail: AskTutorPayload) => {
  dispatchEvent(new CustomEvent<AskTutorPayload>(ASK_TUTOR, { detail }))
}
