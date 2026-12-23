import { useEffect, type RefObject } from 'react'

/** While a panel over the page is open it holds the focus and the page behind it does not scroll; closing gives both back. */
export function useModal(open: boolean, panel: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    if (!open) return
    const before = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    panel.current?.focus({ preventScroll: true })
    return () => {
      document.body.style.overflow = overflow
      before?.focus()
    }
  }, [open, panel])
}
