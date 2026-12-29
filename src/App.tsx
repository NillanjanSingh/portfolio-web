import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { About, Contact, Results, Skills, Work, projects } from './components/Apps'
import { Hello } from './components/Hello'
import { Icon } from './components/Icon'
import { Terminal } from './components/Terminal'
import { Wallpaper } from './components/Wallpaper'
import { Window, keep, type Frame } from './components/Window'
import { popups } from './data/popups'
import { site } from './data/site'

/** Size, then where to sit in the free space: 0 is left or top, 1 is right or bottom. */
const apps: Record<string, { title: string; colour?: string; w: number; h?: number; x: number; y: number }> = {
  hello: { title: 'introduction, final, final 2', w: 920, h: 580, x: 0.22, y: 0.4 },
  work: { title: 'Work', colour: '#b9432a', w: 1080, h: 690, x: 0.5, y: 0.3 },
  about: { title: 'About', colour: '#0b6a72', w: 600, h: 620, x: 0.16, y: 0.3 },
  skills: { title: 'Skills', colour: '#5a4a9c', w: 760, h: 490, x: 0.62, y: 0.5 },
  results: { title: 'Results', colour: '#96580f', w: 680, h: 640, x: 0.8, y: 0.25 },
  terminal: { title: 'Terminal', colour: '#1c2431', w: 700, h: 440, x: 0.72, y: 0.85 },
  contact: { title: 'Contact', colour: '#2b7248', w: 620, h: 500, x: 0.42, y: 0.6 },
}
const dock = ['work', 'about', 'skills', 'results', 'terminal', 'contact']

interface Open {
  id: string
  frame: Frame
  z: number
  big: boolean
  /** Goes up each time the window should take keyboard focus. 0 means it never asked. */
  focus: number
  /** Dragged by hand, so it keeps its place when the screen changes size. */
  moved?: boolean
}

const BAR = 38
const DOCK = 120

/** Too little room for popups beside the introduction, so they go in the bottom corner. */
const tight = () => window.innerWidth < 1350 || window.innerHeight < 780

function place(id: string): Frame {
  const spec = apps[id] ?? { w: 340, h: 172, ...popups[id], ...(tight() && { x: 0.98, y: 1 }) }
  const roomW = window.innerWidth - 24
  const roomH = window.innerHeight - BAR - DOCK
  const w = Math.min(spec.w, roomW)
  const h = Math.min(spec.h ?? 172, roomH)
  return {
    x: Math.round(12 + (roomW - w) * spec.x),
    y: Math.round(BAR + 6 + (roomH - h) * spec.y),
    w,
    h: apps[id] ? h : undefined,
  }
}

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const phone = () => window.matchMedia('(max-width: 760px), (max-height: 500px)').matches

const forget = () => history.replaceState(null, '', location.pathname + location.search)

export default function App() {
  const depth = useRef(1)
  const make = (id: string, focus: boolean): Open => ({ id, frame: place(id), z: ++depth.current, big: false, focus: focus ? 1 : 0 })
  const [windows, setWindows] = useState<Open[]>(() => [make('hello', false)])
  const [project, setProject] = useState(projects[0].id)
  const [sky, setSky] = useState(() => document.documentElement.dataset.theme || 'light')
  const [battery, setBattery] = useState(3)
  const [charging, setCharging] = useState(false)
  const [off, setOff] = useState(false)
  const [clock, setClock] = useState('')
  /** Once the visitor starts exploring, nothing interrupts them unasked. */
  const busy = useRef(false)
  const met = useRef(false)

  const show = useCallback((id: string, focus = true) => {
    setWindows((all) =>
      all.some((w) => w.id === id) ? all.map((w) => (w.id === id ? { ...w, z: ++depth.current, focus: w.focus + (focus ? 1 : 0) } : w)) : [...all, make(id, focus)],
    )
  }, [])

  const close = useCallback((id: string) => {
    if (id === 'hello') met.current = true
    // Otherwise a reload would bring back what was just closed.
    const hash = location.hash.slice(1)
    if (hash === id || (id === 'work' && projects.some((p) => p.id === hash))) forget()
    setWindows((all) => all.filter((w) => w.id !== id))
  }, [])

  const change = (id: string, next: Partial<Open>) => setWindows((all) => all.map((w) => (w.id === id ? { ...w, ...next } : w)))

  const pick = useCallback((id: string) => {
    setProject(id)
    history.replaceState(null, '', `#${id}`)
  }, [])

  const open = useCallback(
    (id: string, which?: string) => {
      busy.current = true
      if (which) pick(which)
      // On a phone a window fills the screen, so leftover popups would only be in the way.
      if (phone()) setWindows((all) => all.filter((w) => apps[w.id]))
      show(id)
    },
    [pick, show],
  )

  // Links such as /#vecs open straight at that project.
  useEffect(() => {
    const read = () => {
      const id = location.hash.slice(1)
      if (projects.some((p) => p.id === id)) open('work', id)
      else if (dock.includes(id)) open(id)
    }
    read()
    window.addEventListener('hashchange', read)
    return () => window.removeEventListener('hashchange', read)
  }, [open])

  const highest = (all: Open[]) => all.reduce<Open | undefined>((a, b) => (!a || b.z > a.z ? b : a), undefined)
  const top = highest(windows)
  /** The app in use, which the dock marks. A popup on top of it does not change that. */
  const active = highest(windows.filter((w) => apps[w.id]))?.id

  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === 'Escape' && !e.repeat && !e.isComposing && top && close(top.id)
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [top, close])

  useEffect(() => {
    // A smaller screen must not strand a window outside it.
    const fit = () =>
      setWindows((all) =>
        all.map((w) => {
          const frame = place(w.id)
          return { ...w, frame: w.moved ? { ...frame, ...keep(w.frame.x, w.frame.y, frame.w) } : frame }
        }),
      )
    window.addEventListener('resize', fit)
    const tick = () => setClock(new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }))
    tick()
    const timer = window.setInterval(tick, 5000)
    return () => {
      window.removeEventListener('resize', fit)
      window.clearInterval(timer)
    }
  }, [])

  // Coffee charges fast and wears off.
  useEffect(() => {
    if (!charging && battery <= 3) return
    const timer = window.setTimeout(
      () => {
        if (charging && battery >= 100) setCharging(false)
        else setBattery((b) => (charging ? Math.min(100, b + 4) : Math.max(3, b - 1)))
      },
      charging ? 40 : 260,
    )
    return () => window.clearTimeout(timer)
  }, [battery, charging])

  const restart = () => {
    if (off) return
    busy.current = true
    met.current = true
    setOff(true)
    window.setTimeout(() => {
      forget()
      setWindows([make('hello', false), make('restarted', true)])
      setOff(false)
    }, 2200)
  }

  const act = (popup: string, does?: string) => {
    close(popup)
    if (does === 'coffee') setCharging(true)
    else if (does === 'restart') restart()
    else if (does) show(does)
  }

  const flip = () => {
    const next = sky === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('sky', next)
    } catch {
      /* private mode: just not remembered */
    }
    setSky(next)
  }

  const interrupt = (id: string) => !busy.current && show(id, false)

  const content = (id: string): ReactNode => {
    switch (id) {
      case 'hello':
        return (
          <Hello
            quick={met.current || calm()}
            onRegret={() => interrupt('sleep')}
            onDone={() => {
              met.current = true
              if (tight()) return
              interrupt('awake')
              window.setTimeout(() => interrupt('tabs'), 1300)
            }}
            onOpen={open}
          />
        )
      case 'work':
        return <Work id={project} onPick={pick} />
      case 'about':
        return <About />
      case 'skills':
        return <Skills />
      case 'results':
        return <Results />
      case 'contact':
        return <Contact />
      case 'terminal':
        return <Terminal onOpen={open} onCoffee={() => setCharging(true)} onRestart={restart} onClose={() => close('terminal')} />
      default: {
        const p = popups[id]
        return (
          <>
            <h2>{p.title}</h2>
            <p>{p.text}</p>
            <div className="buttons">
              {p.buttons.map(([label, does], i) => (
                <button key={label} type="button" className={`button ${i ? 'quiet' : ''}`} onClick={() => act(id, does)}>
                  {label}
                </button>
              ))}
            </div>
          </>
        )
      }
    }
  }

  return (
    <>
      <Wallpaper />

      <header className="bar">
        <button type="button" className="name" onClick={() => open('hello')}>
          {site.name}
        </button>
        <button type="button" className="battery" onClick={() => show(battery < 20 ? 'battery' : 'charged')} aria-label={`Developer battery, ${battery} percent`}>
          <span>Developer</span>
          <i>
            <b className={battery < 20 ? 'low' : ''} style={{ width: `${battery}%` }} />
          </i>
          {battery}%
        </button>
        <button type="button" className="sky" onClick={flip} aria-label={sky === 'dark' ? 'Switch to dawn' : 'Switch to night'}>
          <svg viewBox="0 0 20 20" aria-hidden="true">
            {sky === 'dark' ? (
              <path d="M10 6.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7ZM10 1.500v2M10 16.500v2M1.500 10h2M16.500 10h2M4 4l1.400 1.400M14.600 14.600 16 16M16 4l-1.400 1.400M5.400 14.600 4 16" />
            ) : (
              <path d="M16.500 12A7 7 0 1 1 8 3.500 5.600 5.600 0 0 0 16.500 12Z" />
            )}
          </svg>
        </button>
        <time>{clock}</time>
      </header>

      <main>
        {!windows.length && (
          <div className="empty">
            <p>Everything is closed. So this is what peace looks like.</p>
            <button type="button" className="button" onClick={() => open('hello')}>
              Ruin it
            </button>
          </div>
        )}
        {windows.map((w) => (
          <Window
            key={w.id}
            title={apps[w.id]?.title ?? 'System'}
            kind={apps[w.id] ? w.id : 'alert'}
            frame={w.frame}
            z={w.z}
            top={w === top}
            big={w.big}
            focus={w.focus}
            onFocus={() => w !== top && change(w.id, { z: ++depth.current })}
            onMove={(x, y) => change(w.id, { frame: { ...w.frame, x, y }, moved: true })}
            onBig={() => change(w.id, { big: !w.big })}
            onClose={() => close(w.id)}
          >
            {content(w.id)}
          </Window>
        ))}
      </main>

      <nav className="dock" aria-label="Apps">
        {dock.map((id) => (
          <button key={id} type="button" className={id === active ? 'active' : ''} aria-current={id === active} onClick={() => open(id)}>
            <Icon id={id} colour={apps[id].colour!} />
            {apps[id].title}
          </button>
        ))}
      </nav>

      {off && (
        <div className="off" role="status">
          Restarting developer
        </div>
      )}
    </>
  )
}
