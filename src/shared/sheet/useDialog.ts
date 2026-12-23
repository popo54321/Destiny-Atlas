// What every panel over the page does (the bottom sheet, "What to see", the person panel, a day of
// the Calendar): Escape, the browser's Back and Android's back button close it, the newest first
// (src/app/back.ts); it takes the focus when it opens, keeps Tab inside, and gives the focus back;
// and the page behind it stays still.
import { useEffect, useRef, type RefObject } from 'react'
import { useBackCloses } from '../../app/back.ts'

const CAN_FOCUS = ['a[href]', 'button', 'input', 'select', 'textarea', 'summary', '[tabindex="0"]'].map((x) => `${x}:not([disabled])`).join()

/** What Tab can reach in a panel, in order. */
const stopsIn = (panel: HTMLElement) => [...panel.querySelectorAll<HTMLElement>(CAN_FOCUS)].filter((el) => (el.checkVisibility ? el.checkVisibility() : el.getClientRects().length > 0))

/** Tab goes round inside the panel. A panel opened from this one has had its turn first. */
function keepTab(e: KeyboardEvent) {
  if (e.key !== 'Tab' || e.defaultPrevented) return
  const panel = e.currentTarget as HTMLElement
  const stops = stopsIn(panel)
  const at = document.activeElement
  if (e.shiftKey ? at !== stops[0] && at !== panel : at !== stops.at(-1)) return
  e.preventDefault()
  stops.at(e.shiftKey ? -1 : 0)?.focus()
}

/** How many panels hold the page still: one can open over another, and both can go at once. */
let still = 0

/** For a panel over the page, while `open`. The ref goes on the panel, which needs `role="dialog"`, `aria-modal` and `tabIndex={-1}`. */
export function useDialog<T extends HTMLElement = HTMLDivElement>(open: boolean, close: () => void): RefObject<T | null> {
  const ref = useRef<T>(null)
  useBackCloses(open, close, true)
  useEffect(() => {
    const panel = ref.current
    if (!open || !panel) return
    const before = document.activeElement
    if (!still++) document.body.style.overflow = 'hidden'
    panel.focus({ preventScroll: true })
    panel.addEventListener('keydown', keepTab)
    return () => {
      if (!--still) document.body.style.overflow = ''
      panel.removeEventListener('keydown', keepTab)
      if (before instanceof HTMLElement) before.focus()
    }
  }, [open])
  return ref
}
