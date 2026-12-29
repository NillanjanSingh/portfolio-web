import { useEffect, useRef, type ReactNode } from 'react'

export interface Frame {
  x: number
  y: number
  w: number
  h?: number
}

/** Always leave enough of the title bar on screen, and clear of the dock, to grab again. */
export const keep = (x: number, y: number, w: number) => ({
  x: Math.min(window.innerWidth - 90, Math.max(130 - w, x)),
  y: Math.max(38, Math.min(window.innerHeight - 156, y)),
})

interface Props {
  title: string
  kind: string
  frame: Frame
  z: number
  top: boolean
  big: boolean
  /** Moves keyboard focus here whenever it goes up. Popups that open by themselves stay at 0. */
  focus: number
  onFocus: () => void
  onMove: (x: number, y: number) => void
  onBig: () => void
  onClose: () => void
  children: ReactNode
}

export function Window({ title, kind, frame, z, top, big, focus, onFocus, onMove, onBig, onClose, children }: Props) {
  const el = useRef<HTMLElement>(null)
  const alert = kind === 'alert'

  useEffect(() => {
    const box = el.current!
    if (!focus || box.contains(document.activeElement)) return
    const target = box.querySelector<HTMLElement>('[data-focus]') ?? box
    target.focus({ preventScroll: true })
  }, [focus])

  const drag = (e: React.PointerEvent<HTMLElement>) => {
    if (e.button || big || (e.target as Element).closest('button')) return
    const bar = e.currentTarget
    const box = el.current!
    const dx = e.clientX - box.offsetLeft
    const dy = e.clientY - box.offsetTop
    bar.setPointerCapture(e.pointerId)
    let to: { x: number; y: number } | undefined
    const move = (m: PointerEvent) => {
      to = keep(m.clientX - dx, m.clientY - dy, box.offsetWidth)
      box.style.left = `${to.x}px`
      box.style.top = `${to.y}px`
    }
    const done = () => {
      bar.removeEventListener('pointermove', move)
      bar.removeEventListener('pointerup', done)
      bar.removeEventListener('pointercancel', done)
      if (to) onMove(to.x, to.y)
    }
    bar.addEventListener('pointermove', move)
    bar.addEventListener('pointerup', done)
    bar.addEventListener('pointercancel', done)
  }

  return (
    <section
      ref={el}
      role={alert ? 'alertdialog' : 'dialog'}
      aria-label={title}
      tabIndex={-1}
      className={`window ${kind} ${big ? 'big' : ''} ${top ? 'top' : ''}`}
      style={{ left: frame.x, top: frame.y, width: frame.w, height: frame.h, zIndex: z }}
      onPointerDownCapture={onFocus}
      onFocusCapture={onFocus}
    >
      <header onPointerDown={drag} onDoubleClick={alert ? undefined : onBig}>
        <span>{title}</span>
        {!alert && (
          <button type="button" className="size" onClick={onBig} aria-label={big ? `Make ${title} smaller` : `Make ${title} larger`}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d={big ? 'M7 3v4H3M9 13V9h4' : 'M9 3h4v4M7 13H3V9'} />
            </svg>
          </button>
        )}
        <button type="button" className="shut" onClick={onClose} aria-label={`Close ${title}`}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M4 4l8 8M12 4l-8 8" />
          </svg>
        </button>
      </header>
      <div className="body">{children}</div>
    </section>
  )
}
