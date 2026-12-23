// Moving to a part of the page: the scroll, still for someone who asked for less motion, and the focus,
// so Tab carries on from there and a screen reader says where it is.

/** How the page scrolls to a place. */
export const scrollWay = (): ScrollBehavior => (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth')

/** Gives the focus to something Tab doesn't stop at, such as a heading. The page stays where it is. */
export function focusOn(el: HTMLElement): void {
  if (el.tabIndex < 0) el.tabIndex = -1
  el.focus({ preventScroll: true })
}

/** Scrolls to a part of the page, by its id, and gives the focus to its heading. */
export function goTo(id: string): void {
  const part = document.getElementById(id)
  if (!part) return
  // A folded part has its heading in the line that opens it.
  focusOn((part.matches('h2, h3') ? null : part.querySelector<HTMLElement>('h2, h3, summary')) ?? part)
  part.scrollIntoView?.({ behavior: scrollWay(), block: 'start' })
}
