import type { CSSProperties } from 'react'

const paths: Record<string, string> = {
  // Apps
  work: 'M6 14a4 4 0 0 1 4-4h9l5 6h14a4 4 0 0 1 4 4v16a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4ZM6 22h36',
  about: 'M24 24a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM8 41c2-9 8-12 16-12s14 3 16 12',
  skills: 'M12 8v10M12 27v13M24 8v19M24 36v4M36 8v5M36 22v18M7 22h10M19 31h10M31 17h10',
  results: 'M14 8h20v10a10 10 0 0 1-20 0ZM14 11H7c0 7 3 10 8 11M34 11h7c0 7-3 10-8 11M24 28v11M15 40h18',
  terminal: 'M10 13l11 11-11 11M25 36h14',
  contact: 'M6 13a3 3 0 0 1 3-3h30a3 3 0 0 1 3 3v22a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3ZM7 13l17 14 17-14',
  // Projects
  vecs: 'M12 14m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0M36 12m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0M24 26m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0M11 38m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0M38 37m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0M15 17l6 6M34 15l-7 8M21 29l-7 6M27 28l8 6',
  dealer: 'M10 38V26M18 38V18M30 38V12M38 38V22M6 38h36',
  verse: 'M14 17a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3ZM19 14V7M29 14V7M19 41v-7M29 41v-7M14 19H7M14 29H7M41 19h-7M41 29h-7',
  leads: 'M6 24h34M18 24c8 0 8-13 22-13M18 24c8 0 8 13 22 13',
  overnight: 'M38 28A15 15 0 1 1 21 9a12 12 0 0 0 17 19Z',
  iv: 'M7 11c5 34 29 34 34 0M7 41h34',
  city: 'M7 40V22h10v18M17 40V9h13v31M30 40V18h11v22M4 40h40',
  legalease: 'M31 14c0-9-14-9-14-1 0 9 15 8 15 17 0 5-7 6-10 3M17 34c0 9 14 9 14 1 0-9-15-8-15-17 0-5 7-6 10-3',
  unisphere: 'M24 24m-12 0a12 12 0 1 0 24 0a12 12 0 1 0-24 0M6 31c-3 5 9 4 21-2S45 14 42 15',
  attorneys: 'M12 6h18l8 8v28H12ZM18 20h13M18 27h7M22 35l4 3 7-8',
  adaptive: 'M14 9h20a6.500 6.500 0 0 1 0 13H14a6.500 6.500 0 0 1 0-13ZM14 27h20a6.500 6.500 0 0 1 0 13H14a6.500 6.500 0 0 1 0-13ZM34 15.500h.1M14 33.500h.1',
}

export function Icon({ id, colour }: { id: string; colour: string }) {
  return (
    <span className="icon" style={{ '--c': colour } as CSSProperties} aria-hidden="true">
      <svg viewBox="0 0 48 48">
        <path d={paths[id]} />
      </svg>
    </span>
  )
}
