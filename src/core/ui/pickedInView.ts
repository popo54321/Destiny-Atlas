import { useEffect, useRef } from 'react'
import { scrollWay } from './goTo.ts'

/** Put on the heading of the years a card opens: moves the page to it when a card is picked. */
export function usePickedInView<T extends HTMLElement>(picked: number | null) {
  const ref = useRef<T>(null)
  useEffect(() => {
    if (picked !== null) ref.current?.scrollIntoView?.({ behavior: scrollWay(), block: 'start' })
  }, [picked])
  return ref
}
