// Long work done in short steps, so a cheap phone can draw and scroll in between (ROADMAP J30).
import { useEffect, useState } from 'react'
import { BUSY, whole } from '../core/steps.ts'

/**
 * Runs `work`, a generator that yields wherever it may be stopped, after the page has drawn, a few
 * milliseconds at a time. Gives its result (`value`) once done, and until then the last thing it
 * yielded (`soFar`), for a page that shows how far it is. A new `work` (a stable value per question:
 * make it with useMemo) starts again; null does nothing. A page written out as text, with no browser
 * to keep quick, has the result at once if `atOnce` is set.
 */
export function useProgress<T, P>(work: (() => Generator<P, T>) | null, atOnce = false): { value?: T; soFar?: P } {
  const [state, setState] = useState<{ work: unknown; value?: T; soFar?: P } | null>(() => (work && atOnce && typeof window === 'undefined' ? { work, value: whole(work()) } : null))
  useEffect(() => {
    if (!work) return
    const run = work()
    let id: ReturnType<typeof setTimeout>
    const step = () => {
      const start = performance.now()
      let soFar: P
      do {
        const r = run.next()
        if (r.done) return setState({ work, value: r.value })
        soFar = r.value
      } while (performance.now() - start < BUSY)
      if (soFar !== undefined) setState({ work, soFar })
      id = setTimeout(step, 0)
    }
    id = setTimeout(step, 0)
    return () => clearTimeout(id)
  }, [work])
  return state && state.work === work ? state : {}
}

/** The same, for a page that waits for the result alone. */
export const useInSteps = <T>(work: (() => Generator<unknown, T>) | null, atOnce = false): T | undefined => useProgress(work, atOnce).value
