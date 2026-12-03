import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MathJaxContext } from 'better-react-mathjax'
// Bundled locally from the `mathjax` npm package (no CDN at runtime) — tex-svg output.
import mathjaxUrl from 'mathjax/es5/tex-svg.js?url'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MathJaxContext version={3} src={mathjaxUrl} config={{ tex: { inlineMath: [['\\(', '\\)'], ['$', '$']], displayMath: [['$$', '$$'], ['\\[', '\\]']] }, svg: { fontCache: 'global' } }}>
      <App />
    </MathJaxContext>
  </StrictMode>,
)
