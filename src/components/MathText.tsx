import { MathJax } from 'better-react-mathjax'
import { mathify } from '../mathify'

export default function MathText({ text, block = false }: { text: string; block?: boolean }) {
  const processed = mathify(text)
  if (block) return <MathJax dynamic>{processed}</MathJax>
  return <MathJax inline dynamic>{processed}</MathJax>
}
