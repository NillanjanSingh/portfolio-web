/* One animated drawing per project, white on the project's colour. Classes are animated in index.css. */
import type { CSSProperties, ReactNode } from 'react'

export const colours: Record<string, string> = {
  vecs: '#0b6a72',
  dealer: '#b9432a',
  verse: '#5a4a9c',
  leads: '#2b7248',
  overnight: '#28466e',
  iv: '#a83a63',
  city: '#96580f',
  legalease: '#7a4b34',
  unisphere: '#2a68a0',
  attorneys: '#4f5a6b',
  adaptive: '#75640e',
}

const after = (s: number) => ({ animationDelay: `${s}s` }) as CSSProperties
const range = (n: number) => Array.from({ length: n }, (_, i) => i)

function Vecs() {
  const rows = [
    [170, 330, 480],
    [110, 220, 330, 430, 540],
    [70, 150, 235, 320, 400, 485, 570],
  ]
  const y = [58, 146, 238]
  const drift = (r: number, i: number) => y[r] + ((i * 37 + r * 11) % 23) - 11
  return (
    <>
      {rows.map((xs, r) => (
        <g key={r} opacity={0.55 + r * 0.1}>
          <path className="thin" d={xs.map((x, i) => `${i ? 'L' : 'M'}${x} ${drift(r, i)}`).join('')} />
          {xs.map((x, i) => (
            <circle key={i} className="fill" cx={x} cy={drift(r, i)} r={9 - r} />
          ))}
        </g>
      ))}
      <path
        className="route"
        d={`M170 ${drift(0, 0)}L330 ${drift(0, 1)}L330 ${drift(1, 2)}L430 ${drift(1, 3)}L400 ${drift(2, 4)}L485 ${drift(2, 5)}`}
      />
      <circle className="ping" cx="485" cy={drift(2, 5)} r="15" />
    </>
  )
}

function Dealer() {
  return (
    <>
      {range(6).map((i) => (
        <g key={i}>
          <rect className="fill grow-left" style={after(-i * 0.7)} x={310 - (70 + i * 34)} y={34 + i * 41} width={70 + i * 34} height="27" rx="6" opacity="0.95" />
          <rect className="fill grow-right" style={after(-i * 0.5 - 1)} x="330" y={34 + i * 41} width={245 - i * 34} height="27" rx="6" opacity="0.45" />
        </g>
      ))}
      <path className="thin" strokeDasharray="3 9" d="M320 20v262" />
    </>
  )
}

function Verse() {
  return (
    <>
      {range(4).map((r) =>
        ['F', 'D', 'X', 'M', 'W'].map((s, i) => (
          <g key={`${r}${s}`} className="stage" style={after((r + i) * 0.45)}>
            <rect className="fill" x={62 + (r + i) * 66} y={32 + r * 62} width="56" height="50" rx="9" />
            <text x={90 + (r + i) * 66} y={65 + r * 62}>{s}</text>
          </g>
        )),
      )}
    </>
  )
}

function Leads() {
  const lanes = ['M300 150C400 150 400 62 520 62', 'M300 150H520', 'M300 150C400 150 400 238 520 238']
  return (
    <>
      {[40, 95, 150, 205, 260].map((y, i) => (
        <path key={y} className="dots" style={after(-i * 0.37)} d={`M40 ${y}C160 ${y + (i % 2 ? 24 : -24)} 190 150 268 150`} />
      ))}
      {lanes.map((d, i) => (
        <g key={d}>
          <path className="thin" opacity="0.5" d={d} />
          <path className="dots" style={after(-i * 0.6)} d={d} />
          <rect className="fill" x="528" y={42 + i * 88} width="64" height="40" rx="9" />
        </g>
      ))}
      <rect className="fill" x="256" y="122" width="56" height="56" rx="12" transform="rotate(45 284 150)" />
    </>
  )
}

function Overnight() {
  let close = 214
  const bars = [-30, 14, -26, -34, 12, -30, -22].map((move, i) => {
    const open = close - [0, 16, -8, 20, 14, -10, 18][i]
    const from = close
    close = open + move
    return { x: 74 + i * 82, open, close, from }
  })
  return (
    <>
      {bars.map((b, i) => (
        <g key={b.x}>
          {i > 0 && <path className="gap" style={after(i * 0.3)} d={`M${b.x - 82 + 19} ${b.from}L${b.x - 19} ${b.open}`} />}
          <path className="thin" d={`M${b.x} ${Math.min(b.open, b.close) - 18}V${Math.max(b.open, b.close) + 16}`} />
          <rect className="fill" opacity={b.close < b.open ? 1 : 0.5} x={b.x - 17} y={Math.min(b.open, b.close)} width="34" height={Math.abs(b.open - b.close)} rx="5" />
        </g>
      ))}
    </>
  )
}

function Smile() {
  return (
    <>
      {range(8).map((i) => (
        <path key={i} className="wave thin" style={after(-i * 0.4)} opacity={1 - i * 0.1} d={`M${70 + i * 12} ${40 + i * 9}C${190 + i * 6} ${290 - i * 7} ${410 - i * 6} ${300 - i * 7} ${560 - i * 12} ${76 + i * 9}`} />
      ))}
      {[0.12, 0.3, 0.5, 0.7, 0.88].map((t) => {
        const at = (a: number, b: number, c: number, d: number) => (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * d
        return <circle key={t} className="fill wave" cx={at(70, 190, 410, 560)} cy={at(40, 290, 300, 76)} r="7" />
      })}
    </>
  )
}

function City() {
  const tall = [70, 120, 92, 0, 104, 170, 126, 0, 88, 148, 206, 0, 126, 84, 60]
  return (
    <>
      {tall.map((h, i) =>
        h ? (
          <g key={i}>
            <rect className="fill" opacity={0.42 + (i % 4) * 0.17} x={48 + i * 37} y={264 - h} width="33" height={h} rx="4" />
            {range(Math.floor(h / 24)).map((j) => (
              <rect key={j} className="lamp" style={after(-((i * 7 + j * 5) % 11) * 0.6)} x={58 + i * 37} y={264 - h + 11 + j * 23} width="13" height="9" rx="2" />
            ))}
          </g>
        ) : null,
      )}
      <path className="thin" d="M30 268h580" />
    </>
  )
}

function Legal() {
  return (
    <>
      <g opacity="0.6">
        {[170, 190, 150, 184, 176, 194, 132].map((w, i) => (
          <path key={i} className="thick" d={`M70 ${62 + i * 29}h${w}`} />
        ))}
      </g>
      <path className="dots" d="M286 150h64" />
      <path className="fill" d="M392 74h170a24 24 0 0 1 24 24v88a24 24 0 0 1-24 24H440l-36 32v-32h-12a24 24 0 0 1-24-24V98a24 24 0 0 1 24-24Z" />
      <path className="tint type" d="M404 122h142M404 160h88" />
    </>
  )
}

function Unisphere() {
  return (
    <>
      <circle cx="320" cy="150" r="66" />
      <path className="thin" d="M254 150h132M320 84v132M320 84c-46 40-46 92 0 132M320 84c46 40 46 92 0 132" />
      {[-22, 22].map((turn, i) => (
        <g key={turn} transform={`rotate(${turn} 320 150)`}>
          <ellipse className="thin" opacity="0.4" cx="320" cy="150" rx="236" ry="64" />
          <ellipse className="orbit" style={after(-i * 2)} cx="320" cy="150" rx="236" ry="64" pathLength={100} />
        </g>
      ))}
    </>
  )
}

function Attorneys() {
  return (
    <>
      <rect className="fill" opacity="0.2" x="200" y="22" width="240" height="258" rx="14" />
      {[176, 150, 184, 120, 170, 184, 96, 160].map((w, i) => (
        <path key={i} className={`thick ${[2, 5].includes(i) ? 'flag' : ''}`} opacity={[2, 5].includes(i) ? 1 : 0.55} d={`M228 ${56 + i * 27}h${w}`} />
      ))}
      <path className="scan" d="M176 40h288" />
    </>
  )
}

function Adaptive() {
  return (
    <>
      {range(12).map((i) => (
        <g key={i} transform={`translate(${112 + (i % 4) * 110} ${44 + Math.floor(i / 4) * 78})`}>
          <rect width="86" height="48" rx="24" className="track" />
          <circle cx="24" cy="24" r="16" className={`fill knob ${[0, 3, 5, 6, 10].includes(i) ? 'flips' : i % 2 ? 'on' : ''}`} style={after(-i * 0.9)} />
        </g>
      ))}
    </>
  )
}

const art: Record<string, () => ReactNode> = {
  vecs: Vecs,
  dealer: Dealer,
  verse: Verse,
  leads: Leads,
  overnight: Overnight,
  iv: Smile,
  city: City,
  legalease: Legal,
  unisphere: Unisphere,
  attorneys: Attorneys,
  adaptive: Adaptive,
}

export function Art({ id }: { id: string }) {
  const Drawing = art[id]
  return (
    <div className="art" style={{ '--c': colours[id] } as CSSProperties} aria-hidden="true">
      <svg viewBox="0 0 640 300">
        <Drawing />
      </svg>
    </div>
  )
}
