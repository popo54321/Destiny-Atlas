// What tells a person who can't see it that the page has changed (J118): the focus goes to the new page's
// heading, where a screen reader reads it out and Tab carries on. Drawn beside the page, so it comes only
// once the page has loaded.
import { useEffect, type RefObject } from 'react'
import { focusOn } from '../core/ui/goTo.ts'

/** A page's own heading: the first in `main` that isn't the first-launch question's. */
const HEADING = 'main h2:not(.lens-welcome h2)'

export default function Arrived({ begunRef }: { /** False until the app's first page is there: nobody has gone anywhere yet. */ begunRef: RefObject<boolean> }) {
  useEffect(() => {
    if (!begunRef.current) {
      begunRef.current = true
      return
    }
    const at = document.activeElement
    // The page has given the focus to a part of itself, such as an opened entry, or a panel holds it.
    if (at?.closest('[role=dialog], main :not(main, .sub-tabs, .sub-tabs *)')) return
    const to = document.querySelector<HTMLElement>(HEADING) ?? document.querySelector('main')
    if (to) focusOn(to)
  }, [begunRef])
  return null
}
