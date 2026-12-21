// Which layout the app draws (ROADMAP J21): the phone layout on phones, the same layout with
// roomier cards on tablets (about 700 to 1024 px wide), and a layout of its own on a computer
// (1024 px and wider): a sidebar on the left in place of the bottom bar and the slim header,
// and pages that use the width.
//
// A phone that asks for the desktop site is laid out about 980 px wide; src/install/phoneFix.ts
// then adds the class phone-fix to <html>, and such a phone always gets the phone layout.
import { useSyncExternalStore } from 'react'
import { ZOOM_CLASS } from '../install/phoneFix.ts'

export type Layout = 'phone' | 'tablet' | 'computer'

/** From this width (CSS pixels) a screen is a tablet: still the phone layout, with roomier cards. */
export const TABLET_MIN = 700
/** From this width a screen gets the computer layout. */
export const COMPUTER_MIN = 1024

/** The layout for a window this wide; a phone asking for the desktop site (`phoneFix`) always gets the phone layout. */
export function layoutFor(width: number, phoneFix = false): Layout {
  if (phoneFix || !(width >= TABLET_MIN)) return 'phone'
  return width >= COMPUTER_MIN ? 'computer' : 'tablet'
}

const queries = [`(min-width: ${COMPUTER_MIN}px)`, `(min-width: ${TABLET_MIN}px)`]

/** The layout now. It asks the same media queries as the style sheets, so the two always agree. */
export function currentLayout(): Layout {
  if (typeof window === 'undefined' || typeof document === 'undefined') return 'phone'
  const fix = document.documentElement.classList.contains(ZOOM_CLASS)
  const mm = typeof window.matchMedia === 'function' ? window.matchMedia.bind(window) : null
  const width = mm ? (mm(queries[0]).matches ? COMPUTER_MIN : mm(queries[1]).matches ? TABLET_MIN : 0) : window.innerWidth
  return layoutFor(width, fix)
}

function subscribe(change: () => void): () => void {
  if (typeof window === 'undefined') return () => {}
  const lists = typeof window.matchMedia === 'function' ? queries.map((q) => window.matchMedia(q)) : []
  for (const l of lists) l.addEventListener?.('change', change)
  window.addEventListener('resize', change)
  // phoneFix.ts adds or takes off its class when the phone turns.
  const watch = typeof MutationObserver === 'function' ? new MutationObserver(change) : null
  watch?.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  return () => {
    for (const l of lists) l.removeEventListener?.('change', change)
    window.removeEventListener('resize', change)
    watch?.disconnect()
  }
}

/** The layout, kept up to date as the window is resized or the phone turns. Drawn to a string, it is the phone layout. */
export function useLayout(): Layout {
  return useSyncExternalStore(subscribe, currentLayout, () => 'phone')
}
