// Long work done in short steps, so a cheap phone can draw and scroll in between (ROADMAP J30).
import { useEffect, useState } from 'react'
import { BUSY, whole } from '../core/steps.ts'

/**
 * Runs `work`, a generator that yields wherever it may be stopped, after the page has drawn, a few
 * milliseconds at a time. Gives its result once done, else undefined. A new `work` (a stable value
 * per question: make it with useMemo) starts again; null does nothing. A page written out as text, with
 * no browser to keep quick, has the result at once if `atOnce` is set.
 */
export function useInSteps<T>(work: (() => Generator<unknown, T>) | null, atOnce = false): T | undefined {
  const [done, setDone] = useState<{ work: unknown; value: T } | null>(() => (work && atOnce && typeof window === 'undefined' ? { work, value: whole(work()) } : null))
  useEffect(() => {
    if (!work) return
    const run = work()
    let id: ReturnType<typeof setTimeout>
    const step = () => {
      const start = performance.now()
      do {
        const r = run.next()
        if (r.done) return setDone({ work, value: r.value })
      } while (performance.now() - start < BUSY)
      id = setTimeout(step, 0)
    }
    id = setTimeout(step, 0)
    return () => clearTimeout(id)
  }, [work])
  return done && done.work === work ? done.value : undefined
}
