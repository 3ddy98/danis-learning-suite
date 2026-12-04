/**
 * The app's panda mascot, drawn inline so its accents come from tokens.css.
 * Poses: 'wave' (hello), 'read' (holding a book), 'cheer' (both arms up, eyes smiling), 'head' (logo mark, legible at 24px).
 * Decorative by default (aria-hidden); pass `label` when the panda itself carries meaning.
 * `size` sets the width and height in px; CSS may override both (the viewBox keeps it square).
 */
export type MascotPose = 'wave' | 'read' | 'cheer' | 'head'

const INK = 'var(--panda-dark)'
const WHITE = 'var(--panda-fur)'
const PAD = 'var(--panda-pad)'

// Hoisted once into <head> by React 19 (deduplicated by href), so the motion works wherever the mascot is used.
const CSS = `
.mascot { display: block; flex: none }
.mascot-eye { transform-box: fill-box; transform-origin: center; animation: mascot-blink 7s 2s infinite }
.mascot-waving { transform-origin: 136px 116px; animation: mascot-wave 1.4s cubic-bezier(.4,0,.4,1) .5s 2 }
.mascot-cheer .mascot-fig { animation: mascot-hop .6s cubic-bezier(.3,.7,.4,1) 2 }
@keyframes mascot-blink { 0%, 96%, 100% { transform: none } 98% { transform: scaleY(.1) } }
@keyframes mascot-wave { 0%, 100% { transform: none } 25% { transform: rotate(-14deg) } 50% { transform: rotate(4deg) } 75% { transform: rotate(-10deg) } }
@keyframes mascot-hop { 0%, 100% { transform: none } 45% { transform: translateY(-6px) } }
@media (prefers-reduced-motion: reduce) { .mascot, .mascot * { animation: none !important } }
`

type Pt = [number, number]

/** A round-capped limb from shoulder to paw. `palm` shows the paw's pad and toes, facing the viewer. */
function Arm({ from, to, palm }: { from: Pt; to: Pt; palm?: boolean }) {
  const [x, y] = to
  const a = Math.atan2(y - from[1], x - from[0])
  return <>
    <line x1={from[0]} y1={from[1]} x2={x} y2={y} stroke={INK} strokeWidth="26" strokeLinecap="round" />
    {palm && <g fill={PAD}>
      <circle cx={x - 1.5 * Math.cos(a)} cy={y - 1.5 * Math.sin(a)} r="5.5" />
      {[-0.8, 0, 0.8].map(d => <circle key={d} cx={x + 8.5 * Math.cos(a + d)} cy={y + 8.5 * Math.sin(a + d)} r="2.6" />)}
    </g>}
  </>
}

function Body({ sw }: { sw: number }) {
  return <>
    <path d="M66 104C50 124 44 152 50 172C55 187 78 191 100 191C122 191 145 187 150 172C156 152 150 124 134 104Z"
      fill={WHITE} stroke={INK} strokeWidth={sw} strokeLinejoin="round" />
    <circle cx="65" cy="118" r="17" fill={INK} />
    <circle cx="135" cy="118" r="17" fill={INK} />
    {[66, 134].map(x => <g key={x}>
      <ellipse cx={x} cy="178" rx="22" ry="15" fill={INK} />
      <g fill={PAD}>
        <ellipse cx={x} cy="181.5" rx="7.5" ry="5.5" />
        {[-9, 0, 9].map(d => <circle key={d} cx={x + d} cy={d ? 172.5 : 170} r="2.7" />)}
      </g>
    </g>)}
  </>
}

/** Seen from behind: the reader faces the pages, we see the cover. */
function Book({ sw }: { sw: number }) {
  return <g stroke={INK} strokeWidth={sw} strokeLinejoin="round">
    <path d="M62 141L100 134L138 141V168L100 161L62 168Z" fill="var(--accent)" />
    <path d="M100 134V161" fill="none" />
  </g>
}

function Head({ pose, sw }: { pose: MascotPose; sw: number }) {
  const happy = pose === 'cheer'
  const look = pose === 'read' ? 2.2 : 0.6
  return <>
    <circle cx="58" cy="34" r="16" fill={INK} />
    <circle cx="142" cy="34" r="16" fill={INK} />
    <ellipse cx="100" cy="72" rx="56" ry="46" fill={WHITE} stroke={INK} strokeWidth={sw} />
    <ellipse cx="76" cy="74" rx="12.5" ry="17" transform="rotate(30 76 74)" fill={INK} />
    <ellipse cx="124" cy="74" rx="12.5" ry="17" transform="rotate(-30 124 74)" fill={INK} />
    {happy
      ? <path d="M72.5 74Q78 67 83.5 74M116.5 74Q122 67 127.5 74" fill="none" stroke={WHITE} strokeWidth="3" strokeLinecap="round" />
      : [78, 122].map(x => <g key={x} className={pose === 'head' ? undefined : 'mascot-eye'}>
        <circle cx={x} cy="71" r="4.8" fill={WHITE} />
        <circle cx={x + (x < 100 ? 0.6 : -0.6)} cy={71 + look} r="3.2" fill={INK} />
        <circle cx={x + 1.6} cy={69.6 + look} r="1" fill={WHITE} />
      </g>)}
    {pose !== 'head' && <g fill="var(--accent2)" opacity=".2">
      <ellipse cx="64" cy="95" rx="8" ry="5" />
      <ellipse cx="136" cy="95" rx="8" ry="5" />
    </g>}
    <path d="M93.5 89.5Q100 86 106.5 89.5Q105 95.5 100 96.5Q95 95.5 93.5 89.5Z" fill={INK} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
    {happy
      ? <>
        <path d="M92 101Q100 114 108 101Z" fill={INK} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M95.5 107Q100 104 104.5 107Q100 110.5 95.5 107Z" fill="var(--accent2)" opacity=".55" />
      </>
      : <path d="M100 96.5V101M92.5 100.5Q96.5 105 100 101Q103.5 105 107.5 100.5" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />}
  </>
}

export default function Mascot({ pose = 'wave', size = 160, label, className }: {
  pose?: MascotPose
  size?: number
  label?: string
  className?: string
}) {
  const head = pose === 'head'
  const sw = head ? 4.5 : 3
  return <>
    <style href="dls-mascot" precedence="default">{CSS}</style>
    <svg
      className={`mascot mascot-${pose}${className ? ` ${className}` : ''}`}
      width={size} height={size}
      viewBox={head ? '38 6 124 124' : '0 0 200 200'}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <g className="mascot-fig">
        {!head && <Body sw={sw} />}
        {pose === 'read' && <Book sw={sw} />}
        {pose === 'read' && <><Arm from={[64, 116]} to={[74, 150]} /><Arm from={[136, 116]} to={[126, 150]} /></>}
        {pose === 'wave' && <>
          <Arm from={[64, 116]} to={[80, 152]} />
          <g className="mascot-waving"><Arm from={[136, 116]} to={[172, 86]} palm /></g>
        </>}
        {pose === 'cheer' && <><Arm from={[64, 116]} to={[31, 84]} palm /><Arm from={[136, 116]} to={[169, 84]} palm /></>}
        <Head pose={pose} sw={sw} />
      </g>
    </svg>
  </>
}
