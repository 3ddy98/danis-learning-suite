import { useState } from 'react'
import { L, type Lang, type Param } from '../../../types'
import { num as param, useReport, type EngineProps } from '../util'
import Maths from '../../ops/Maths'
import { TilesDraw, type TileGroup } from '../../scene/tiles'
import { buildText, combine, combined, gcd, linear, parseTile, tally, termsText, tileText, valueAt, type TileKind, type TTerm } from '../../scene/tileLogic'
import { num } from '../../scene/logic'
import { LabView, Stepper, TrayTile } from './kit'
import { useDrag, useLab } from './lab'

/* Tile Lab, the group modes. build: make one group from the tray, copy it k times, sort the copies into x-tiles and
   units. combine: merge like terms two at a time; opposite tiles cancel as zero pairs. gcf: share every tile into
   equal groups; an uneven share is refused and its leftovers shown. */

const SHAPE: Record<TileKind, LText2> = { x2: ['an x² tile', 'una ficha x²'], x: ['an x-tile', 'una ficha x'], u: ['a unit tile', 'una ficha unidad'] }
type LText2 = [string, string]
const said = (t: LText2, lang: Lang) => t[lang === 'es' ? 1 : 0]
const asGroup = (ts: TTerm[]) => tally(ts)
const X = 2 // the value checks substitute for x

/* ---------- build: k(x + u), plus optional extra tiles ---------- */

export function Build({ cfg, lang, finish, onState }: EngineProps) {
  const es = lang === 'es', p = cfg.params
  // The new config is { k, x, u }; lesson 1.4's old one gives totals { groups, xt, ut }.
  const old = p.k === undefined
  const k = old ? param(p.groups, 3) : param(p.k, 3)
  const gx = old ? param(p.xt, 3) / k : param(p.x, 1), gu = old ? param(p.ut, 6) / k : param(p.u, 2)
  // extra { x?, u? }: tiles that arrive once the copies are made, so sorting collects like terms across terms.
  const e = p.extra && typeof p.extra === 'object' && !Array.isArray(p.extra) ? p.extra as Record<string, Param> : {}
  const ex = param(e.x, 0), eu = param(e.u, 0)
  const extra: TTerm[] = [{ k: 'x' as const, c: ex }, { k: 'u' as const, c: eu }].filter(t => t.c)
  const inner = linear(gx, gu), start = buildText(k, gx, gu, extra)
  const tx = k * gx + ex, tu = k * gu + eu, result = linear(tx, tu)
  const [group, setGroup] = useState({ x: 0, u: 0 })
  const [pop, setPop] = useState<'x' | 'u' | null>(null)
  const [copies, setCopies] = useState(2)
  const lab = useLab<'build' | 'copied' | 'sorted'>('build', lang, n => { if (!n) setPop(null) })
  const stage = lab.state
  useReport({ mode: 'build', target: start, group: linear(group.x, group.u), stage, line: lab.log.at(-1)?.move.math ?? start }, onState)

  const shown = linear(group.x, group.u)
  const add = (kind: 'x' | 'u', sign: 1 | -1) => {
    if (stage !== 'build') return
    const before = group[kind]
    const next = { ...group, [kind]: before + sign }
    const cancels = before !== 0 && Math.sign(before) !== sign
    setGroup(next); setPop(cancels ? kind : null)
    const t = tileText({ k: kind, c: sign })
    lab.note(null, cancels
      ? (es ? `${t} y su opuesta forman un par cero y se anulan. El grupo es ${linear(next.x, next.u)}.` : `${t} and its opposite make a zero pair and cancel. The group is ${linear(next.x, next.u)}.`)
      : (es ? `Añadiste ${t}. El grupo es ${linear(next.x, next.u)}.` : `Added ${t}. The group is ${linear(next.x, next.u)}.`))
  }
  const drag = useDrag((item, zone) => { if (zone === 'group') add(item[0] === 'x' ? 'x' : 'u', item.endsWith('-') ? -1 : 1) })

  const copy = () => {
    if (group.x !== gx || group.u !== gu) return lab.refuse(es
      ? `El paréntesis tiene ${inner}, pero este grupo es ${shown}. Usa la bandeja hasta que el grupo sea ${inner}.`
      : `The bracket holds ${inner}, but this group is ${shown}. Use the tray until the group is ${inner}.`, 'group')
    if (copies !== k) return lab.refuse(es
      ? `${start} son ${k} grupos de ${inner}, no ${copies}. El número delante del paréntesis dice cuántas copias.`
      : `${start} means ${k} groups of ${inner}, not ${copies}. The number in front of the bracket says how many copies.`)
    setPop(null)
    const copied = linear(k * gx, k * gu), more = start.slice(`${k}(${inner})`.length), added = linear(ex, eu)
    lab.commit([{ state: 'copied', move: extra.length
      // With extra tiles the copies are read off at once (3x + 12), the distributive step, and the extra tiles join.
      ? { op: 'distribute', sym: `×${k}`, focus: `${k}(${inner})`, do: L(`Make ${k} copies: ${copied}. Then ${added} arrives`, `Haz ${k} copias: ${copied}. Luego llega ${added}`), math: copied + more }
      : { op: 'distribute', sym: `×${k}`, focus: start, do: L(`Make ${k} copies of the group`, `Haz ${k} copias del grupo`), math: Array(k).fill(`(${inner})`).join(' + ') } }],
    extra.length ? (es ? `${k} grupos de ${inner}, y llegan ${added} más.` : `${k} groups of ${inner}, and ${added} more arrives.`) : es ? `${k} grupos iguales de ${inner}.` : `${k} equal groups of ${inner}.`)
  }
  // Like terms side by side for the log chip: 3x + 2x, 12 − 3.
  const pairText = (kind: 'x' | 'u', a: number, b: number) => termsText([{ k: kind, c: a }, { k: kind, c: b }])
  const sums = [ex && `${pairText('x', k * gx, ex)} = ${linear(tx, 0)}`, eu && `${pairText('u', k * gu, eu)} = ${num(tu)}`].filter(Boolean) as string[]
  const zero = (a: number, b: number) => (a && b && Math.sign(a) !== Math.sign(b) ? Math.min(Math.abs(a), Math.abs(b)) : 0)
  const pairs = { x: zero(k * gx, ex), u: zero(k * gu, eu) }
  const sort = () => lab.commit([{ state: 'sorted', move: extra.length
    ? { op: 'combine', sym: sums[0].split(' = ')[0], do: L(`Collect like terms: ${sums.join(', ')}`, `Junta términos semejantes: ${sums.join(', ')}`), math: result }
    : { op: 'combine', do: L('Sort the copies: x-tiles together, units together', 'Ordena las copias: fichas x juntas, unidades juntas'), math: result } }],
  (es ? `Hay ${num(tx)} en fichas x y ${num(tu)} en unidades.` : `That is ${num(tx)} in x-tiles and ${num(tu)} in units.`)
    + (pairs.x + pairs.u ? (es ? ` ${pairs.x + pairs.u} pares cero se anulan.` : ` ${pairs.x + pairs.u} zero pairs cancel.`) : ''),
  { tone: 'info', text: es ? `${start} = ${result}. Pulsa «Comprobar» para probarlo con x = ${X}.` : `${start} = ${result}. Press Check to test it with x = ${X}.` })

  const checkMath = `${start} = ${result}`
  const v = tx * X + tu
  const check = () => { lab.check(es ? `Con x = ${X}, ambos lados valen ${num(v)}.` : `With x = ${X}, both sides come to ${num(v)}.`); finish() }

  const cnt = (x: number, u: number) => ({ x: Math.max(0, x), nx: Math.max(0, -x), u: Math.max(0, u), nu: Math.max(0, -u) })
  let groups: TileGroup[]
  if (stage === 'build') {
    const g = cnt(group.x, group.u)
    if (pop) { g[pop] += 1; g[`n${pop}`] += 1 }
    groups = [{ ...g, pairs: pop ? 1 : 0, label: shown, drop: 'group', mark: drag.over === 'group' ? 'focus' : undefined, shake: lab.shake === 'group', name: es ? 'El grupo' : 'The group' }]
  } else if (stage === 'copied') {
    groups = Array.from({ length: k }, () => ({ ...cnt(gx, gu), label: inner }))
    if (extra.length) groups.push({ ...cnt(ex, eu), label: linear(ex, eu), mark: 'focus' })
  } else {
    // Each kind's tiles together; opposite tiles stay drawn as struck zero pairs.
    const kind = (kd: 'x' | 'u', a: number, b: number, t: number): TileGroup => ({ ...asGroup([{ k: kd, c: a }, { k: kd, c: b }]), pairs: pairs[kd], label: kd === 'x' ? linear(t, 0) : num(t) })
    groups = [kind('x', k * gx, ex, tx), kind('u', k * gu, eu, tu)].filter(g => (g.x ?? 0) + (g.nx ?? 0) + (g.u ?? 0) + (g.nu ?? 0) > 0)
  }
  const alt = stage === 'build'
    ? (es ? `Un grupo de fichas: ${shown}.` : `One group of tiles: ${shown}.`)
    : stage === 'copied' ? (es ? `${k} grupos, cada uno ${inner}${extra.length ? `, y ${linear(ex, eu)} más` : ''}.` : `${k} groups, each ${inner}${extra.length ? `, and ${linear(ex, eu)} more` : ''}.`)
      : (es ? `Fichas ordenadas: ${result}.` : `Tiles sorted: ${result}.`)

  const trayItems = [['x+', 'x', 1], ['u+', 'u', 1], ['x-', 'x', -1], ['u-', 'u', -1]] as const
  const tools = stage === 'build' ? <div className="ops-tools">
    <p className="ops-how">{es ? `Construye un grupo de ${inner}: toca o arrastra fichas de la bandeja al grupo.` : `Build one group of ${inner}: tap or drag tiles from the tray into the group.`}</p>
    <div className="ops-tool tb-tray" role="group" aria-label={es ? 'Bandeja de fichas' : 'Tile tray'}>
      {trayItems.map(([id, kind, s]) => <button key={id} type="button" className="btn small tb-traybtn tb-drag" onClick={() => add(kind, s)} {...drag.source(id, <TrayTile k={kind} neg={s < 0} />)}
        aria-label={es ? `Añadir ${tileText({ k: kind, c: s })} al grupo` : `Add ${tileText({ k: kind, c: s })} to the group`}><TrayTile k={kind} neg={s < 0} /></button>)}
    </div>
    <div className="ops-tool" role="group" aria-label={es ? 'Copiar el grupo' : 'Copy the group'}>
      <Stepper k={copies} set={setCopies} lang={lang} what={[L('Fewer copies', 'Menos copias'), L('More copies', 'Más copias')]} />
      <button type="button" className="btn small" onClick={copy}>{es ? `Hacer ${copies} copias` : `Make ${copies} copies`}</button>
    </div>
  </div> : stage === 'copied' ? <div className="ops-tools">
    {extra.length > 0 && <p className="ops-how">{es ? `Llegaron ${linear(ex, eu)} más. Ordena todas las fichas: las x juntas, las unidades juntas.` : `${linear(ex, eu)} more arrived. Sort every tile: x-tiles together, units together.`}</p>}
    <button type="button" className="btn small" onClick={sort}>{es ? 'Ordenar: fichas x y unidades' : 'Sort into x-tiles and units'}</button>
  </div> : null

  return <>
    <LabView lab={lab} lang={lang} start={start} checkMath={checkMath} canCheck={stage === 'sorted'} onCheck={check}
      pic={<TilesDraw groups={groups} alt={alt} />} tools={tools} />
    {drag.layer}
  </>
}

/* ---------- combine: like terms, two at a time ---------- */

export function Combine({ cfg, lang, finish, onState }: EngineProps) {
  const es = lang === 'es'
  const [first] = useState(() => (Array.isArray(cfg.params.terms) ? cfg.params.terms : ['3x', '2', '−x', '−5']).map(t => parseTile(String(t))).filter((t): t is TTerm => !!t))
  const start = termsText(first)
  const [sel, setSel] = useState<number | null>(null)
  const lab = useLab<{ terms: TTerm[]; pairs: number; at: number; zero: TileKind | null }>({ terms: first, pairs: 0, at: -1, zero: null }, lang, () => setSel(null))
  const { terms } = lab.state
  const done = combined(terms)
  useReport({ mode: 'combine', start, line: termsText(terms), selected: sel === null ? null : tileText(terms[sel]), done }, onState)
  const chip = (i: number) => (i === 0 ? tileText(terms[i]) : terms[i].c < 0 ? `− ${tileText({ ...terms[i], c: -terms[i].c })}` : `+ ${tileText(terms[i])}`)

  const tap = (i: number) => {
    if (done) return
    if (sel === null) {
      setSel(i)
      return lab.note({ tone: 'info', text: es ? `${tileText(terms[i])} elegido. Toca un término semejante para agruparlos.` : `${tileText(terms[i])} picked. Tap a like term to combine them.` })
    }
    if (sel === i) { setSel(null); return lab.note(null, es ? 'Ninguno elegido.' : 'Nothing picked.') }
    const a = terms[sel], b = terms[i]
    const res = combine(terms, sel, i)
    if (!res) return lab.refuse(es
      ? `${tileText(a)} y ${tileText(b)} no son semejantes: ${said(SHAPE[a.k], lang)} y ${said(SHAPE[b.k], lang)} tienen formas distintas, así que no se juntan.`
      : `${tileText(a)} and ${tileText(b)} are not like terms: ${said(SHAPE[a.k], lang)} and ${said(SHAPE[b.k], lang)} are different shapes, so they don't merge.`, `t${i}`)
    setSel(null)
    const [p, q] = sel < i ? [a, b] : [b, a]
    const sym = `${tileText(p)} ${q.c < 0 ? '−' : '+'} ${tileText({ ...q, c: Math.abs(q.c) })}`
    const pairsText = res.pairs ? (es ? ` ${res.pairs} ${res.pairs === 1 ? 'par cero se anula' : 'pares cero se anulan'}.` : ` ${res.pairs} zero ${res.pairs === 1 ? 'pair cancels' : 'pairs cancel'}.`) : ''
    const fin = combined(res.terms)
    lab.commit([{ state: { terms: res.terms, pairs: res.pairs, at: Math.min(sel, i), zero: res.sum.c ? null : a.k },
      move: { op: 'combine', sym, do: L(`Combine ${tileText(p)} and ${tileText(q)}`, `Agrupa ${tileText(p)} y ${tileText(q)}`), math: termsText(res.terms) } }], pairsText,
    fin ? { tone: 'info', text: es ? `No quedan términos semejantes: ${start} = ${termsText(res.terms)}. Pulsa «Comprobar».` : `No like terms are left: ${start} = ${termsText(res.terms)}. Press Check.` } : null)
  }

  const checkMath = `${start} = ${termsText(terms)}`
  const check = () => { lab.check(es ? `Con x = ${X}, ambos lados valen ${num(valueAt(first, X))}.` : `With x = ${X}, both sides come to ${num(valueAt(first, X))}.`); finish() }

  // One group per term; the term made by the last move shows the zero pairs that cancelled in it.
  const { pairs, at, zero } = lab.state
  const groups: TileGroup[] = terms.map((t, i) => {
    const g = asGroup([t])
    if (i === at && pairs) { g[t.c < 0 ? `n${t.k}` as const : t.k] += pairs; g[t.c < 0 ? t.k : `n${t.k}` as const] += pairs }
    return { ...g, pairs: i === at ? pairs : 0, label: tileText(t), take: done ? undefined : () => tap(i), name: `${es ? 'Término' : 'Term'} ${tileText(t)}`, mark: sel === i ? 'focus' : undefined, shake: lab.shake === `t${i}` }
  })
  if (zero) groups.splice(at, 0, { ...asGroup([{ k: zero, c: pairs }, { k: zero, c: -pairs }]), pairs, label: '0', mark: 'ghost' })
  return <LabView lab={lab} lang={lang} start={start} checkMath={checkMath} canCheck={done} onCheck={check}
    pic={<TilesDraw groups={groups} alt={es ? `Fichas por término: ${termsText(terms)}.` : `Tiles by term: ${termsText(terms)}.`} />}
    tools={!done && <div className="ops-tools">
      <p className="ops-how">{es ? 'Toca dos términos semejantes (aquí o en las fichas) para agruparlos.' : 'Tap two like terms (here or on the tiles) to combine them.'}</p>
      <div className="ops-tool tb-chips" role="group" aria-label={es ? 'Términos' : 'Terms'}>
        {terms.map((_t, i) => <button key={i} type="button" className={`btn small tb-chip${lab.shake === `t${i}` ? ' scn-shake' : ''}`} aria-pressed={sel === i} onClick={() => tap(i)}><Maths text={chip(i)} /></button>)}
      </div>
    </div>} />
}

/* ---------- gcf: share ax + b into equal groups ---------- */

export function Gcf({ cfg, lang, finish, onState }: EngineProps) {
  const es = lang === 'es'
  const a = param(cfg.params.a, 6), b = param(cfg.params.b, 9)
  const start = linear(a, b)
  const [k, setK] = useState(2)
  const [uneven, setUneven] = useState<number | null>(null)
  const lab = useLab<number>(1, lang, () => setUneven(null))
  const g = lab.state, ia = a / g, ib = b / g
  const done = g > 1 && gcd(ia, ib) === 1
  const most = Math.max(2, Math.abs(ia), Math.abs(ib))
  useReport({ mode: 'gcf', start, line: lab.log.at(-1)?.move.math ?? start, groups: g, done }, onState)

  const share = () => {
    if (ia % k || ib % k) {
      setUneven(k)
      const rest = linear(ia % k, ib % k)
      return lab.refuse(es
        ? `${linear(ia, ib)} no se reparte en ${k} grupos iguales: sobra ${rest}. Prueba un número que divida a ${num(Math.abs(ia))} y a ${num(Math.abs(ib))}.`
        : `${linear(ia, ib)} doesn't share into ${k} equal groups: ${rest} is left over. Try a number that divides both ${num(Math.abs(ia))} and ${num(Math.abs(ib))}.`)
    }
    setUneven(null)
    const n = g * k, inner = linear(ia / k, ib / k), fin = gcd(ia / k, ib / k) === 1
    lab.commit([{ state: n, move: { op: 'factor', sym: `÷${k}`, focus: g > 1 ? linear(ia, ib) : start, do: g > 1 ? L(`Share each group into ${k}`, `Reparte cada grupo en ${k}`) : L(`Share the tiles into ${k} equal groups`, `Reparte las fichas en ${k} grupos iguales`), math: `${n}(${inner})` } }],
      '', fin
        ? { tone: 'info', text: es ? `Cada grupo, ${inner}, ya no se reparte más: el MCD es ${n}. Pulsa «Comprobar».` : `Each group, ${inner}, won't share any further: the GCF is ${n}. Press Check.` }
        : { tone: 'info', text: es ? `Grupos iguales, pero cada ${inner} aún se reparte en partes iguales. Repártelo otra vez.` : `Equal groups, but each ${inner} still shares evenly. Share it again.` })
  }
  const checkMath = `${g}(${linear(ia, ib)}) = ${start}`
  const check = () => {
    lab.check(es ? `Multiplica de vuelta: ${g} · ${tileText({ k: 'x', c: ia })} + ${g} · ${num(ib)} = ${start}.` : `Multiply back: ${g} · ${tileText({ k: 'x', c: ia })} + ${g} · ${num(ib)} = ${start}.`)
    finish()
  }

  const cnt = (x: number, u: number) => ({ x: Math.max(0, x), nx: Math.max(0, -x), u: Math.max(0, u), nu: Math.max(0, -u) })
  let groups: TileGroup[]
  if (uneven) {
    const ex = Math.trunc(ia / uneven), eu = Math.trunc(ib / uneven)
    const each = Array.from({ length: g * uneven }, () => ({ ...cnt(ex, eu), label: linear(ex, eu) }))
    groups = [...each, { ...cnt(g * (ia - ex * uneven), g * (ib - eu * uneven)), label: es ? 'sobra' : 'left over', mark: 'bad' }]
  } else groups = Array.from({ length: g }, () => ({ ...cnt(ia, ib), label: linear(ia, ib) }))
  const alt = es ? `${groups.length} grupos de fichas: ${groups.map(x => x.label).join(', ')}.` : `${groups.length} groups of tiles: ${groups.map(x => x.label).join(', ')}.`
  return <LabView lab={lab} lang={lang} start={start} checkMath={checkMath} canCheck={done} onCheck={check}
    pic={<TilesDraw groups={groups} alt={alt} maxGroup={g * (uneven ?? 1) > 3 ? 140 : 260} />}
    tools={!done && <div className="ops-tools">
      <p className="ops-how">{g > 1 ? (es ? 'Reparte cada grupo otra vez en partes iguales.' : 'Share each group again into equal parts.') : (es ? 'Elige en cuántos grupos iguales repartir todas las fichas.' : 'Choose how many equal groups to share all the tiles into.')}</p>
      <div className="ops-tool" role="group" aria-label={es ? 'Repartir en grupos iguales' : 'Share into equal groups'}>
        <Stepper k={k} set={v => { setK(v); setUneven(null) }} max={Math.min(12, most)} lang={lang} what={[L('Fewer groups', 'Menos grupos'), L('More groups', 'Más grupos')]} />
        <button type="button" className="btn small" onClick={share}>{es ? `Repartir en ${k} grupos` : `Share into ${k} groups`}</button>
      </div>
    </div>} />
}
