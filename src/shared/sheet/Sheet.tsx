// A panel that rises from the bottom of the screen (ROADMAP J18), for a page's choices: Today's
// "Adjust" and Year ahead's "Adjust" use it, and other pages can too. It closes with its Done
// button, a tap on the dimmed page behind it, the Escape key, or a drag down on its handle (touch,
// mouse or pen). While it is open the page behind it does not scroll.
//
// The Android back button closes an open sheet before it steps back a screen: the sheet registers
// with the app shell's `useBackCloses` (src/app/back.ts, J17). `closeTopSheet()` (sheetStack.ts)
// also closes the sheet on top and says whether there was one.
import { useEffect, useRef, useState, type PointerEvent as Press, type ReactNode } from 'react'
import { useBackCloses } from '../../app/back.ts'
import { isTopSheet, pushSheet } from './sheetStack.ts'
import './sheet.css'

/** A drag down of at least this many pixels on the handle closes the sheet. */
const DRAG_CLOSE = 80

export interface SheetProps {
  open: boolean
  onClose: () => void
  /** The heading at the top of the panel, also its name for screen readers. */
  title: string
  /** The label of the button at the bottom that closes the panel ("Done"). */
  done: string
  children: ReactNode
  /** A class for the panel, for a page's own styling. */
  className?: string
}

export function Sheet({ open, onClose, title, done, children, className }: SheetProps) {
  const panel = useRef<HTMLDivElement>(null)
  const latest = useRef(onClose)
  useEffect(() => {
    latest.current = onClose
  })
  useBackCloses(open, onClose)
  const [drag, setDrag] = useState(0)
  const start = useRef<number | null>(null)

  useEffect(() => {
    if (!open) return
    const close = () => latest.current()
    const unstack = pushSheet(close)
    const before = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    panel.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isTopSheet(close)) close()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      unstack()
      document.body.style.overflow = overflow
      before?.focus()
    }
  }, [open])

  if (!open) return null

  const onDown = (e: Press<HTMLDivElement>) => {
    start.current = e.clientY
    e.currentTarget.setPointerCapture?.(e.pointerId)
  }
  const onMove = (e: Press<HTMLDivElement>) => {
    if (start.current != null) setDrag(Math.max(0, e.clientY - start.current))
  }
  const onUp = () => {
    const far = drag >= DRAG_CLOSE
    start.current = null
    setDrag(0)
    if (far) onClose()
  }

  return (
    <>
      <div className="sheet-backdrop" onClick={onClose} />
      <div
        ref={panel}
        className={`sheet${className ? ` ${className}` : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        style={drag ? { transform: `translateY(${drag}px)`, transition: 'none' } : undefined}
      >
        <div className="sheet-handle" aria-hidden="true" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
          <span />
        </div>
        <h3 className="sheet-title">{title}</h3>
        <div className="sheet-body">{children}</div>
        <button type="button" className="btn sheet-done" onClick={onClose}>
          {done}
        </button>
      </div>
    </>
  )
}
