import { memo, useEffect, useRef } from 'react'

/** Repeatable randomness, so the view is the same on every visit. */
function seeded(seed: number) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647
}

const rand = seeded(41)
const stars = Array.from({ length: 90 }, () => ({ x: rand() * 1600, y: rand() ** 1.4 * 560, r: 0.7 + rand() * 1.5, d: rand() * 5 }))

/** The nearest hill, as a function, so that trees can stand on it. */
const hill = (x: number) => 905 - 34 * Math.sin(x / 250 + 0.6) - 20 * Math.sin(x / 113) + (x > 1200 ? (1200 - x) * 0.06 : 0)
const ground = Array.from({ length: 81 }, (_, i) => `${i ? 'L' : 'M'}${i * 20} ${hill(i * 20).toFixed(1)}`).join('') + 'V1100H0Z'
const trees = Array.from({ length: 74 }, () => {
  const x = rand() * 1600
  const h = 34 + rand() * 62
  return Math.abs(x - 1290) < 62 ? '' : `M${x} ${hill(x) - h}l${h * 0.2} ${h * 1.08}h${-h * 0.4}Z`
}).join('')

export const Wallpaper = memo(function Wallpaper() {
  const svg = useRef<SVGSVGElement>(null)

  // The mountains shift a little with the pointer, near ones more than far ones.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce), (hover: none)').matches) return
    const move = (e: PointerEvent) => svg.current!.style.setProperty('--shift', (0.5 - e.clientX / window.innerWidth).toFixed(3))
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  return (
    <svg ref={svg} className="wallpaper" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop className="s1" />
          <stop className="s2" offset=".4" />
          <stop className="s3" offset=".62" />
          <stop className="s4" offset=".8" />
        </linearGradient>
        <radialGradient id="glow">
          <stop className="g1" />
          <stop className="g1" offset="1" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="mist" x2="0" y2="1">
          <stop className="s3" stopOpacity="0" />
          <stop className="s3" offset="1" stopOpacity=".5" />
        </linearGradient>
      </defs>
      <rect width="1600" height="1000" fill="url(#sky)" />
      <g className="stars">
        {stars.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} style={{ animationDelay: `-${s.d}s` }} />
        ))}
      </g>
      <g className="sun">
        <circle cx="1130" cy="600" r="400" fill="url(#glow)" />
        <circle className="disc" cx="1130" cy="600" r="60" />
      </g>
      <g className="layer" style={{ '--near': '14px' } as React.CSSProperties}>
        <path className="m1" d="M-60 720 40 660 90 672 190 588 240 620 290 604 430 520 480 566 540 552 620 640 700 574 760 600 860 676 950 640 1010 600 1090 662 1180 690 1260 640 1330 566 1380 600 1430 590 1520 660 1660 590V1000H-60Z" />
        <path fill="url(#mist)" d="M-60 620h1720v150H-60Z" />
      </g>
      <g className="layer" style={{ '--near': '30px' } as React.CSSProperties}>
        <path className="m2" d="M-60 790 60 730 170 680 220 716 330 752 430 690 520 632 580 690 690 762 790 722 880 696 960 744 1060 784 1170 726 1260 682 1330 716 1420 764 1510 724 1660 690V1000H-60Z" />
        <path fill="url(#mist)" d="M-60 730h1720v130H-60Z" />
      </g>
      <g className="layer" style={{ '--near': '50px' } as React.CSSProperties}>
        <path className="m3" d="M-60 862C140 770 330 790 500 836S820 764 1000 836s420-30 660-18v282H-60Z" />
      </g>
      {/* One light is still on. */}
      <g className="layer" style={{ '--near': '76px' } as React.CSSProperties}>
        <path className="m4" d={ground} transform="translate(-60 0) scale(1.075 1)" />
        <path className="m4" d={trees} />
        <g transform={`translate(1252 ${hill(1240) - 40})`}>
          <path className="m4" d="M0 58V22L36-6 72 22v36ZM50 6v-22h11v30Z" />
          <rect className="lit" x="25" y="24" width="20" height="17" rx="1.500" />
        </g>
      </g>
    </svg>
  )
})
