import { useEffect, useState } from 'react'

export function useHashRoute() {
  const [hash, setHash] = useState(location.hash || '#/')
  useEffect(() => { const f = () => setHash(location.hash || '#/'); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  return hash.replace(/^#\/?/, '')
}
export const nav = (p: string) => { location.hash = '#/' + p }

// Any page can hand a question to the tutor without prop drilling: the tutor panel listens, opens and sends it.
export const ASK_TUTOR = 'dls-ask-tutor'
export const askTutor = (text: string) => { dispatchEvent(new CustomEvent<string>(ASK_TUTOR, { detail: text })) }
