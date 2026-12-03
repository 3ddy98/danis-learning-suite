import { Fragment, type ReactNode } from 'react'
import { tone, toks } from './logic'

/* Maths drawn as HTML, not MathJax: it renders at once (no async swap under the animations), and each token can be
   boxed, struck or tapped. Letters are italic, a/b stacks into a fraction, ² and ⁻¹ stay as written. */

const PIECE = /([0-9A-Za-z.]+)\/([0-9A-Za-z.]+)|[A-Za-z]+/g
// Abbreviations such as GCF stay upright; every other letter is a variable.
const letters = (s: string, key: number) => (/^[A-Z]{2,}$/.test(s) ? s : <i key={key}>{s}</i>)
const plain = (s: string, key: number) => s.split(/([A-Za-z]+)/).map((p, i) => (i % 2 ? letters(p, key + i) : p))

/** One term: 3x, x/3, (1/2)x, 2², 3(5). */
export function Term({ text }: { text: string }) {
  const out: ReactNode[] = []
  let last = 0
  for (const m of text.matchAll(PIECE)) {
    if (m.index > last) out.push(text.slice(last, m.index))
    out.push(m[1] !== undefined
      ? <span className="ops-frac" key={m.index}><span>{plain(m[1], 0)}</span><span className="sr-only">/</span><span>{plain(m[2], 9)}</span></span>
      : letters(m[0], m.index))
    last = m.index + m[0].length
  }
  out.push(text.slice(last))
  return <>{out}</>
}

/** A short maths string inline, coloured like the ladder: chips, labels, game lines. */
export default function Maths({ text }: { text: string }) {
  const ts = toks(text)
  const coloured = /[A-Za-z]/.test(text)
  return <span className="ops-maths">{ts.map((t, i) => <Fragment key={t.at}>
    {i > 0 && ' '}
    <span className={`ops-t ${tone(t, coloured)}`}>{t.kind === 'term' ? <Term text={t.text} /> : t.text}</span>
  </Fragment>)}</span>
}
