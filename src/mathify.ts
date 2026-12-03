// Plain-text maths to TeX for MathJax. Pure functions, no React, so Node tests can import them.

// Convert a plain-text math fragment to TeX for MathJax (tex-svg, bundled locally via the `mathjax` npm package).
export function toTex(s: string): string {
  return s
    .replace(/−/g, '-').replace(/×/g, '\\times ').replace(/÷/g, '\\div ').replace(/·/g, '\\cdot ')
    .replace(/≤/g, '\\le ').replace(/≥/g, '\\ge ').replace(/≠/g, '\\ne ')
    .replace(/²/g, '^2').replace(/³/g, '^3').replace(/ᵗ/g, '^t').replace(/√/g, '\\sqrt ')
    .replace(/([xy])\s*\/\s*(\d+)/g, '\\frac{$1}{$2}')
    .replace(/(\d+)\s*\/\s*(\d+)(?![\d}])/g, '\\frac{$1}{$2}')
}

// Short English and Spanish words and units: prose, never a variable. (Single letters such as a, y stay variables.)
const WORDS = 'lb|kg|km|cm|ft|oz|an|the|and|or|is|of|to|in|on|per|each|when|with|from|by|at|as|if|then|than|are|was|has|have|not|but|all|any|can|get|let|set|put|add|sum|how|why|now|new|one|two|so|it|be|do|no|up|us|we|me|my|he|el|la|lo|le|de|al|en|es|un|si|se|su|mi|tu|ya|ni'
const LETTERS = String.raw`(?!(?:${WORDS})(?![A-Za-zÀ-ÿ]))[a-zA-Z]`
// A term is a number, a number+variable, or a 1-2 letter variable NOT embedded in a longer word (nor subscripted, like y₁).
const TERM = String.raw`GCF|\(?[-−]?\d*\.?\d*${LETTERS}{1,2}(?![A-Za-zÀ-ÿ₀-₉])(?:\^?\d|²|³)?\)?|\(?[-−]?${LETTERS}(?![A-Za-zÀ-ÿ₀-₉])(?:\^?\d|²|³)?\)?|[-−]?\d+(?:\.\d+)?(?:²|³|\^\d+)?`
// Terms join only through real operators. A + or − with a space before but not after is a sign ("y −4" is "and −4"), so it does not join.
// (String.raw keeps `\-` literal: unescaped, `+-−` was a range spanning every ASCII letter, so words joined in.)
const OP = String.raw`\s*(?:[×÷·=<>/≠]|<=|>=|≤|≥)\s*|\s+[+\-−]\s+|[+\-−]\s*`
const MATH_RE = new RegExp(String.raw`(?<![A-Za-zÀ-ÿ])(?:${TERM})(?:(?:${OP})(?:${TERM}))*`, 'gi')

export function mathify(text: string): string {
  // Protect currency amounts ($50, $1,000) from TeX delimiter parsing.
  const protectedText = text.replace(/\$(?=\d)/g, '＄')
  const out = protectedText.replace(MATH_RE, (m) => {
    const core = m.trim()
    if (core.length < 2 && !/[²³^]/.test(core)) return m
    if (!/[xy\d]/.test(core)) return m
    // A lone number, even a signed one, reads fine as text.
    if (/^[-−]?\d+(\.\d+)?$/.test(core)) return m
    // Never swallow English words into TeX (TeX ignores spaces, squishing words together).
    if (/[A-Za-z]{3,}/.test(core.replace(/GCF/g, ''))) return m
    // Must look like math: contains a digit-letter combo, an operator, an exponent, or a variable with an operator nearby.
    if (!/(\d[a-zA-Z]|[a-zA-Z]\d|[+\-−×÷·=<>≤≥≠]|\^|²|³)/.test(core)) return m
    const lead = m.slice(0, m.indexOf(core)); const trail = m.slice(m.indexOf(core) + core.length)
    return `${lead}\\(${toTex(core)}\\)${trail}`
  })
  // Emit escaped dollars: a bare $ is a MathJax inline-math delimiter and would pair up across amounts, mangling prices.
  return out.replace(/＄/g, '\\$')
}
