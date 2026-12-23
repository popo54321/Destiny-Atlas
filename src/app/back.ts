// Stepping back through screens (ROADMAP J17). Every move to another tab adds an entry to
// the browser's history, numbered in its state ({ moo: n }), so the browser's Back button
// and Android's back button go back one screen at a time. Android's button (App.tsx) first
// closes an open panel, then steps back, then goes to the home page, and only closes the
// app from the home page with nothing left to go back to.
//
// The browser's Back does the same for panels (J117): each panel or opened item has an entry of
// its own in the history ({ moo: n, panels: 1 }), so Back closes it and the page stays. Closed in
// another way, its entry is stepped over again.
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

/** How many panels a history entry stands for. */
export const panelsIn = (state: unknown): number => Number((state as { panels?: unknown } | null)?.panels) || 0

/** On the way to another entry, and not there yet. */
let moving = false
let due: ReturnType<typeof setTimeout> | undefined
/** Gives the history one entry for each open panel. It waits a moment, so a panel that gives way to another needs no step. */
export function matchPanels(): void {
  clearTimeout(due)
  due = setTimeout(() => {
    const more = closers.length - panelsIn(history.state)
    if (moving || !more) return
    if (more < 0) {
      moving = true
      history.go(more)
    }
    for (let i = 0; i < more; i++) history.pushState({ ...history.state, panels: panelsIn(history.state) + 1 }, '')
  })
}

/** After the browser's Back or Forward: closes the panels this entry no longer has. */
export function panelsMoved(): void {
  moving = false
  for (const close of closers.slice(panelsIn(history.state)).reverse()) close()
  matchPanels()
}

/**
 * While `open`, the browser's Back and Android's back button close this panel (with `close`) before
 * they leave the page. For screens opened one over the other, `open` is how many there are, and
 * `close` closes the newest.
 */
export function useBackCloses(open: boolean | number, close: () => void): void {
  const latest = useRef(close)
  useEffect(() => {
    latest.current = close
  })
  const count = Number(open)
  useEffect(() => {
    if (!count) return
    const mine = Array.from({ length: count }, () => () => latest.current())
    closers.push(...mine)
    matchPanels()
    return () => {
      for (const c of mine) closers.splice(closers.lastIndexOf(c), 1)
      matchPanels()
    }
  }, [count])
}
