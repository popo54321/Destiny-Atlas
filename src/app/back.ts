// Stepping back through screens (ROADMAP J17). Every move to another tab adds an entry to
// the browser's history, numbered in its state ({ moo: n }), so the browser's Back button
// and Android's back button go back one screen at a time. Android's button (App.tsx) first
// closes an open panel, then steps back, then goes to the home page, and only closes the
// app from the home page with nothing left to go back to.
import { useEffect, useRef } from 'react'

/** How far into this visit's history a screen is: 0 for the first one. */
export function depthOf(state: unknown): number | null {
  const n = (state as { moo?: unknown } | null)?.moo
  return typeof n === 'number' && Number.isInteger(n) && n >= 0 ? n : null
}

/** The history state for a screen at this depth. */
export const depthState = (n: number) => ({ moo: n })

export type BackStep = 'close' | 'back' | 'home' | 'exit'

/** What Android's back button does: close a panel, go back a screen, go to the home page, or close the app. */
export function backStep(s: { panels: number; depth: number; tab: string; home: string }): BackStep {
  if (s.panels > 0) return 'close'
  if (s.depth > 0) return 'back'
  if (s.tab !== s.home) return 'home'
  return 'exit'
}

// Open panels (the "What to see" panel, the person panel), newest last, each with its way to close.
const closers: (() => void)[] = []

/** How many panels are open. */
export const openPanels = (): number => closers.length

/** Closes the newest open panel; false if none was open. */
export function closeNewestPanel(): boolean {
  const close = closers.at(-1)
  if (!close) return false
  close()
  return true
}

/** While `open`, Android's back button closes this panel (with `close`) before it steps back a screen. */
export function useBackCloses(open: boolean, close: () => void): void {
  const latest = useRef(close)
  useEffect(() => {
    latest.current = close
  })
  useEffect(() => {
    if (!open) return
    const entry = () => latest.current()
    closers.push(entry)
    return () => {
      const i = closers.lastIndexOf(entry)
      if (i >= 0) closers.splice(i, 1)
    }
  }, [open])
}
