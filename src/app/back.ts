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

// What is open over a page, newest last: the panels (useDialog.ts), and the screens opened from a list.
const opened: { close: () => void; dialog: boolean }[] = []

/** How many panels and screens are open. */
export const openPanels = (): number => opened.length

/** Closes the newest open panel; false if none was open. */
export function closeNewestPanel(): boolean {
  const newest = opened.at(-1)
  newest?.close()
  return !!newest
}

/** Escape closes the newest panel. A screen opened from a list (a charm, a dream) stays: Escape is for panels. */
function onEscape(e: KeyboardEvent): void {
  if (e.key === 'Escape' && opened.at(-1)?.dialog) closeNewestPanel()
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
    const more = opened.length - panelsIn(history.state)
    if (moving || !more) return
    if (more < 0) {
      moving = true
      history.go(more)
    }
    // Back from a panel the page stays where it is: the browser would put it where it was when the panel opened.
    if (more > 0) history.scrollRestoration = 'manual'
    for (let i = 0; i < more; i++) history.pushState({ ...history.state, panels: panelsIn(history.state) + 1 }, '')
  })
}

/** After the browser's Back or Forward: closes the panels this entry no longer has. */
export function panelsMoved(): void {
  moving = false
  history.scrollRestoration = 'auto'
  for (const { close } of opened.slice(panelsIn(history.state)).reverse()) close()
  matchPanels()
}

/**
 * While `open`, the browser's Back and Android's back button close this panel (with `close`) before
 * they leave the page. For screens opened one over the other, `open` is how many there are, and
 * `close` closes the newest. `dialog`: a panel over the page, which Escape closes too (useDialog.ts).
 */
export function useBackCloses(open: boolean | number, close: () => void, dialog = false): void {
  const latest = useRef(close)
  useEffect(() => {
    latest.current = close
  })
  const count = Number(open)
  useEffect(() => {
    if (!count) return
    const mine = Array.from({ length: count }, () => ({ close: () => latest.current(), dialog }))
    opened.push(...mine)
    window.addEventListener('keydown', onEscape) // the same function, so it is only ever there once
    matchPanels()
    return () => {
      for (const x of mine) opened.splice(opened.indexOf(x), 1)
      matchPanels()
    }
  }, [count, dialog])
}
