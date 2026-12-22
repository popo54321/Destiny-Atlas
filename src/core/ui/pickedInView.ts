import { useEffect, useRef } from 'react'

/** Put on the heading of the years a card opens: moves the page to it when a card is picked. */
export function usePickedInView<T extends HTMLElement>(picked: number | null) {
  const ref = useRef<T>(null)
  useEffect(() => {
    if (picked === null) return
    const smooth = !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ref.current?.scrollIntoView?.({ behavior: smooth ? 'smooth' : 'auto', block: 'start' })
  }, [picked])
  return ref
}
