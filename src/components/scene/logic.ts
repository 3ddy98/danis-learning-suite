// Pure picture logic: labels, functions on the plane, and the terms on a balance. Type-only imports, so `node --test` can load it.
import type { Fn, Lang, Scene, Tone, Txt } from '../../types'

/** A picture label in the learner's language. */
export const txt = (t: Txt | undefined, lang: Lang) => (t === undefined ? '' : typeof t === 'string' ? t : t[lang])

/** The colour token for a Tone, e.g. var(--accent2); `d` when the tone is not given. */
export const toneVar = (t: Tone | undefined, d: Tone) => `var(--${t ?? d})`

/** A number as a person writes it: −3, 2.5, 0.33 (two decimals at most, typographic minus). */
export function num(n: number) {
  const r = Math.round(n * 100) / 100
  return r < 0 ? `−${-r}` : String(r === 0 ? 0 : r)
}

/* ---------- functions on the plane ---------- */

export function fnAt(f: Fn, x: number): number {
  switch (f.type) {
    case 'line': return f.m * x + f.b
    case 'quad': return f.a * x * x + f.b * x + f.c
    case 'vertex': return f.a * (x - f.h) ** 2 + f.k
    case 'factored': return f.a * (x - f.p) * (x - f.q)
    case 'exp': return f.a * f.b ** x
    case 'abs': return f.a * Math.abs(x - f.h) + f.k
  }
}

/** a·x² + b·x + c written out, skipping zero terms: x² − 4, −x + 3, 2x. */
function poly(ts: [number, string][]) {
  const nz = ts.filter(([c]) => c !== 0)
  if (!nz.length) return '0'
  return nz.map(([c, v], i) => {
    const mag = v && Math.abs(c) === 1 ? v : num(Math.abs(c)) + v
    return i === 0 ? (c < 0 ? `−${mag}` : mag) : c < 0 ? ` − ${mag}` : ` + ${mag}`
  }).join('')
}
const lead = (a: number) => (a === 1 ? '' : a === -1 ? '−' : num(a))
const shift = (h: number) => (h === 0 ? 'x' : `(${poly([[1, 'x'], [-h, '']])})`)
const tail = (k: number) => (k === 0 ? '' : k < 0 ? ` − ${num(-k)}` : ` + ${num(k)}`)

/** The function's equation as a learner reads it: y = 2x + 1, y = x² − 4, y = 2(x − 1)² + 3, y = 3·2ˣ. */
export function fnText(f: Fn): string {
  switch (f.type) {
    case 'line': return `y = ${poly([[f.m, 'x'], [f.b, '']])}`
    case 'quad': return `y = ${poly([[f.a, 'x²'], [f.b, 'x'], [f.c, '']])}`
    case 'vertex': return `y = ${lead(f.a)}${f.h === 0 ? 'x' : shift(f.h)}²${tail(f.k)}`
    case 'factored': return `y = ${lead(f.a)}${shift(f.p)}${shift(f.q)}`
    case 'exp': return `y = ${f.a === 1 ? '' : `${num(f.a)}·`}${num(f.b)}ˣ`
    case 'abs': return `y = ${lead(f.a)}|${f.h === 0 ? 'x' : poly([[1, 'x'], [-f.h, '']])}|${tail(f.k)}`
  }
}

/** Points along f from x0 to x1, including its corner or vertex so a V or a parabola keeps its tip. */
export function sampleFn(f: Fn, x0: number, x1: number, n = 96): [number, number][] {
  const xs = Array.from({ length: n + 1 }, (_, i) => x0 + ((x1 - x0) * i) / n)
  const tip = f.type === 'abs' || f.type === 'vertex' ? f.h : f.type === 'quad' && f.a ? -f.b / (2 * f.a) : f.type === 'factored' ? (f.p + f.q) / 2 : null
  if (tip !== null && tip > x0 && tip < x1) xs.push(tip)
  return xs.sort((a, b) => a - b).map(x => [x, fnAt(f, x)])
}

/** Where each of a row of widths starts, with `gap` between them, from `x0`. */
export const starts = (ws: number[], gap: number, x0 = 0) => ws.map((_w, i) => x0 + ws.slice(0, i).reduce((s, w) => s + w + gap, 0))

/* ---------- the balance: terms on a pan ---------- */

/** A term on a pan: c times the letter v ('' for a plain number). */
export interface Term { c: number; v: string }
const round = (n: number) => Math.round(n * 1e9) / 1e9

/** '3x' → 3x, 'x/4' → ¼x, '2x/3', '−9', '2l', 'P'; null when it is not a single term. */
export function parseTerm(s: string): Term | null {
  const m = /^([+−-]?)(\d+(?:\.\d+)?)?([A-Za-z]*)(?:\/(\d+))?$/.exec(s.trim())
  if (!m || (!m[2] && !m[3])) return null
  return { c: round((m[1] === '−' || m[1] === '-' ? -1 : 1) * (m[2] ? Number(m[2]) : 1) / (m[4] ? Number(m[4]) : 1)), v: m[3] }
}

/** A term written back: 3x, x, −x, x/4, 2x/3, −9, 15/2. */
export function termText({ c, v }: Term): string {
  const d = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12].find(d => Math.abs(c * d - Math.round(c * d)) < 1e-6)
  const n = d ? Math.round(c * d) : c
  const top = v ? (n === 1 ? v : n === -1 ? `−${v}` : `${num(n)}${v}`) : num(n)
  return d && d > 1 ? `${top}/${d}` : top
}

/** One side of the equation: 3x + 5, 2x − 9, 0 when the pan is empty. */
export function sideText(p: Term[]): string {
  if (!p.length) return '0'
  return p.map((t, i) => (i === 0 ? termText(t) : t.c < 0 ? ` − ${termText({ c: -t.c, v: t.v })}` : ` + ${termText(t)}`)).join('')
}

/** A pan after adding t: merged into its like term (a zero pair disappears), else put at the end. */
export function addTo(p: Term[], t: Term): Term[] {
  const k = p.findIndex(q => q.v === t.v)
  if (k < 0) return t.c ? [...p, t] : p
  return p.map((q, i) => (i === k ? { ...q, c: round(q.c + t.c) } : q)).filter(q => q.c !== 0)
}

/** Sharing a pan into k groups: what one group holds, and what is left over. Numbers and the unknown must share
 *  evenly in whole pieces; other letters (a formula's l, P) split as fractions. */
export function splitPan(p: Term[], k: number, unknown: string): { each: Term[]; rest: Term[] } {
  const each: Term[] = [], rest: Term[] = []
  for (const t of p) {
    const whole = (t.v === '' || t.v === unknown) && Number.isInteger(t.c)
    const e = whole ? Math.trunc(t.c / k) : round(t.c / k)
    if (e) each.push({ ...t, c: e })
    if (whole && t.c - e * k) rest.push({ ...t, c: t.c - e * k })
  }
  return { each, rest }
}

/** Which pan holds the unknown on its own (with the other pan free of it), or null. */
export function isolated(pans: [Term[], Term[]], unknown: string): 0 | 1 | null {
  const alone = (p: Term[]) => p.length === 1 && p[0].v === unknown && p[0].c === 1
  const free = (p: Term[]) => !p.some(t => t.v === unknown)
  return alone(pans[0]) && free(pans[1]) ? 0 : alone(pans[1]) && free(pans[0]) ? 1 : null
}

/* ---------- text alternatives ---------- */

const list = (ts: Txt[] | undefined, lang: Lang) => {
  const a = (ts ?? []).map(t => txt(t, lang))
  return a.length < 2 ? a[0] ?? (lang === 'es' ? 'nada' : 'nothing') : `${a.slice(0, -1).join(', ')} ${lang === 'es' ? 'y' : 'and'} ${a[a.length - 1]}`
}
const same = (a?: Txt[], b?: Txt[]) => JSON.stringify(a ?? []) === JSON.stringify(b ?? [])
const pt = (x: number, y: number) => `(${num(x)}, ${num(y)})`

/** What a balance scene's motion shows, in one sentence ("5 leaves both pans."); empty when nothing moves. Shown under the picture. */
export function change(s: Scene, lang: Lang): string {
  if (s.kind !== 'balance') return ''
  const es = lang === 'es', out: string[] = []
  const moved = (pair: [Txt[], Txt[]] | undefined, kind: 'leave' | 'arrive') => {
    if (!pair || (!pair[0]?.length && !pair[1]?.length)) return
    const many = (t: Txt[]) => t.length > 1
    if (same(pair[0], pair[1])) out.push(kind === 'leave'
      ? (es ? `${list(pair[0], lang)} ${many(pair[0]) ? 'salen' : 'sale'} de ambos platillos.` : `${list(pair[0], lang)} ${many(pair[0]) ? 'leave' : 'leaves'} both pans.`)
      : (es ? `${many(pair[0]) ? 'Llegan' : 'Llega'} ${list(pair[0], lang)} a ambos platillos.` : `${list(pair[0], lang)} ${many(pair[0]) ? 'arrive' : 'arrives'} on both pans.`))
    else pair.forEach((t, side) => {
      if (!t?.length) return
      const pan = es ? (side ? 'el platillo derecho' : 'el platillo izquierdo') : (side ? 'the right pan' : 'the left pan')
      // Spanish contracts de + el and a + el: "sale del platillo", "llega al platillo".
      const esPan = pan.slice(3)
      out.push(kind === 'leave' ? (es ? `${list(t, lang)} ${many(t) ? 'salen' : 'sale'} del ${esPan}.` : `${list(t, lang)} ${many(t) ? 'leave' : 'leaves'} ${pan}.`)
        : (es ? `${many(t) ? 'Llegan' : 'Llega'} ${list(t, lang)} al ${esPan}.` : `${list(t, lang)} ${many(t) ? 'arrive' : 'arrives'} on ${pan}.`))
    })
  }
  moved(s.leave, 'leave')
  moved(s.arrive, 'arrive')
  if (s.groups && s.groups > 1) out.push(es ? `Ambos platillos se reparten en ${s.groups} grupos iguales y se queda uno.` : `Both pans are shared into ${s.groups} equal groups, and one group is kept.`)
  if (s.tilt) out.push(es ? `La balanza se inclina a la ${s.tilt < 0 ? 'izquierda' : 'derecha'}.` : `The beam tips to the ${s.tilt < 0 ? 'left' : 'right'}.`)
  return out.join(' ')
}

/** The default text alternative for a scene: what it shows, generated from its fields. */
export function describe(s: Scene, lang: Lang): string {
  const es = lang === 'es'
  switch (s.kind) {
    case 'balance': return (es ? `Balanza. Platillo izquierdo: ${list(s.left, lang)}. Platillo derecho: ${list(s.right, lang)}.` : `Balance scale. Left pan: ${list(s.left, lang)}. Right pan: ${list(s.right, lang)}.`)
      + ' ' + (change(s, lang) || (es ? 'La balanza está nivelada.' : 'The beam is level.'))
    case 'numberline': return [es ? `Recta numérica de ${num(s.min)} a ${num(s.max)}.` : `Number line from ${num(s.min)} to ${num(s.max)}.`,
      ...(s.points ?? []).map(p => `${es ? 'Punto' : 'Point'} ${num(p.v)}${p.label !== undefined ? ` (${txt(p.label, lang)})` : ''}${p.open ? (es ? ', abierto' : ', open') : ''}.`),
      ...(s.shade ?? []).map(r => es ? `Sombreado de ${r.from === undefined ? 'el extremo izquierdo' : num(r.from)} a ${r.to === undefined ? 'el extremo derecho' : num(r.to)}.` : `Shaded from ${r.from === undefined ? 'the left end' : num(r.from)} to ${r.to === undefined ? 'the right end' : num(r.to)}.`),
      ...(s.hops ?? []).map(h => `${es ? 'Salto de' : 'Hop from'} ${num(h.from)} ${es ? 'a' : 'to'} ${num(h.to)}${h.label !== undefined ? ` (${txt(h.label, lang)})` : ''}.`),
      ...(s.spans ?? []).map(r => `${txt(r.label, lang)}: ${num(r.from)} ${es ? 'a' : 'to'} ${num(r.to)}.`)].join(' ')
    case 'tiles': return (es ? 'Fichas algebraicas. ' : 'Algebra tiles. ') + (s.groups ?? []).map((g, i) => {
      const n = (k: number | undefined, en: string, sp: string) => (k ? `${k} ${es ? sp : en}` : '')
      const parts = [n(g.x2, 'x² tiles', 'fichas x²'), n(g.x, 'x-tiles', 'fichas x'), n(g.u, 'unit tiles', 'fichas unidad'), n(g.nx2, 'negative x² tiles', 'fichas −x²'), n(g.nx, 'negative x-tiles', 'fichas −x'), n(g.nu, 'negative unit tiles', 'fichas −1')].filter(Boolean)
      return `${es ? 'Grupo' : 'Group'} ${i + 1}${g.label !== undefined ? ` (${txt(g.label, lang)})` : ''}: ${parts.join(', ') || (es ? 'vacío' : 'empty')}.`
    }).join(' ') + (s.result !== undefined ? ` ${txt(s.result, lang)}.` : '')
    case 'area': return es ? `Modelo de área. Lados: ${list(s.rows, lang)} por ${list(s.cols, lang)}.` : `Area model. Sides: ${list(s.rows, lang)} by ${list(s.cols, lang)}.`
    case 'plane': return [es ? 'Plano coordenado.' : 'Coordinate plane.',
      ...(s.fns ?? []).map(f => `${es ? 'Gráfica de' : 'Graph of'} ${f.label !== undefined ? txt(f.label, lang) : fnText(f.f)}.`),
      ...(s.points ?? []).map(p => `${es ? 'Punto' : 'Point'} ${pt(p.x, p.y)}${p.label !== undefined ? `, ${txt(p.label, lang)}` : ''}.`),
      s.walk ? (es ? `Desde el origen: ${num(s.walk.x)} en horizontal y luego ${num(s.walk.y)} en vertical.` : `From the origin: ${num(s.walk.x)} across, then ${num(s.walk.y)} up.`) : '',
      s.stairs ? (es ? `Escalones desde ${pt(s.stairs.x, s.stairs.y)}: avance ${num(s.stairs.run)}, subida ${num(s.stairs.rise)}${(s.stairs.count ?? 1) > 1 ? `, ${s.stairs.count} veces` : ''}.` : `Steps from ${pt(s.stairs.x, s.stairs.y)}: run ${num(s.stairs.run)}, rise ${num(s.stairs.rise)}${(s.stairs.count ?? 1) > 1 ? `, ${s.stairs.count} times` : ''}.`) : ''].filter(Boolean).join(' ')
    case 'table': return es ? `Tabla con columnas ${list(s.head, lang)} y ${(s.rows ?? []).length} filas.` : `Table with columns ${list(s.head, lang)} and ${(s.rows ?? []).length} rows.`
    case 'flow': return (es ? 'Pasos: ' : 'Steps: ') + (s.nodes ?? []).map(n => txt(n.label, lang) + (n.value !== undefined ? ` (${txt(n.value, lang)})` : '')).join(' → ') + '.'
      + (s.focus !== undefined && s.nodes?.[s.focus] ? (es ? ` Ahora: ${txt(s.nodes[s.focus].label, lang)}.` : ` Now: ${txt(s.nodes[s.focus].label, lang)}.`) : '')
    case 'bar': return (es ? 'Modelo de barras. ' : 'Bar model. ') + (s.bars ?? []).map(b => (b.label !== undefined ? `${txt(b.label, lang)}: ` : '') + list(b.parts?.map(p => p.label), lang) + '.').join(' ')
      + (s.total ? ` ${es ? 'Total' : 'Total'}: ${txt(s.total.label, lang)}.` : '') + (s.limit ? ` ${es ? 'Límite' : 'Limit'}: ${txt(s.limit.label, lang)}.` : '')
    case 'mapping': return (es ? 'Correspondencia: ' : 'Mapping: ') + (s.arrows ?? []).map(([a, b]) => `${txt(s.inputs?.[a], lang)} → ${txt(s.outputs?.[b], lang)}`).join(', ') + '.'
    default: return ''
  }
}

/** How a pan's term reads inside its side of the equation: '3x' first, then '+ 5' or '− 9' (a move's focus). */
export function termIn(p: Term[], i: number): string {
  const t = p[i]
  return i === 0 ? termText(t) : t.c < 0 ? `− ${termText({ c: -t.c, v: t.v })}` : `+ ${termText(t)}`
}

/** The value of the unknown that balances the pans, or null (other letters, or no single answer). */
export function solve(pans: [Term[], Term[]], unknown: string): number | null {
  if (pans.some(p => p.some(t => t.v !== '' && t.v !== unknown))) return null
  const sum = (p: Term[], v: string) => p.filter(t => t.v === v).reduce((s, t) => s + t.c, 0)
  const a = sum(pans[0], unknown) - sum(pans[1], unknown), b = sum(pans[1], '') - sum(pans[0], '')
  return a === 0 ? null : Math.round(b / a * 1e6) / 1e6 // terms are stored to 1e-9, so x/3 gives 18.000000018
}

/** One side with the unknown replaced by its value, for the check row: 3x + 5 at x = 5 is '3(5) + 5'. */
export function sideAt(p: Term[], unknown: string, value: number): string {
  const v = `(${num(value)})`
  return sideText(p.map(t => (t.v === unknown ? { ...t, v } : t))).replace(/(^|[−+] )1?\(/g, '$1(')
}
