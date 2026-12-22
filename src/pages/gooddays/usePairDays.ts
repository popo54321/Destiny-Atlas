// The days read for two people, a few at a time (ROADMAP J38). All nine arts over 120 days for two
// can take many seconds on a slow phone, so the work runs in short slices with a pause after each,
// as the Calendar's month does (useDayHeads in CalendarPage.tsx), and taps and scrolling go through.
import { useEffect, useMemo, useState } from 'react'
import type { DayResult } from '../../calendar/gooddays/finder.ts'
import { pairDays, type PairDay } from '../../calendar/gooddays/pair.ts'
import type { GdPerson } from '../../calendar/gooddays/person.ts'
import type { PairPeople } from './pairView.ts'

/** How long one slice may go on before the page gets a turn: one day at least, then until this many ms have gone. */
const SLICE_MS = 12

type Read = (who: GdPerson, skip: number, n: number) => DayResult[]

/**
 * Runs `step(i)` for i below `n` in slices, telling `onSlice` how far it is after each one.
 * Gives back a stop function; a stopped run never calls back again.
 */
export function inSlices(n: number, step: (i: number) => void, onSlice: (done: number) => void, clock: () => number = () => performance.now()): () => void {
  let i = 0
  let timer: ReturnType<typeof setTimeout>
  const run = () => {
    const t0 = clock()
    while (i < n) {
      step(i++)
      if (clock() - t0 >= SLICE_MS) break
    }
    if (i < n) timer = setTimeout(run, 0)
    onSlice(i)
  }
  timer = setTimeout(run, 0)
  return () => clearTimeout(timer)
}

/** Every day of the search for both people; `days` is empty until all of them are in. `done` runs from 0 to 1. */
export function usePairDays(two: PairPeople | null, read: Read, span: number): { days: PairDay[]; ready: boolean; done: number } {
  const job = useMemo(() => (two ? { two, read, span } : null), [two, read, span])
  const [got, setGot] = useState<{ job: typeof job; days: PairDay[] | null; done: number }>({ job: null, days: null, done: 0 })
  useEffect(() => {
    if (!job) return
    const a: DayResult[] = []
    const b: DayResult[] = []
    const n = job.span * 2
    // One person's day at a time, turn about, so no single step is longer than it has to be.
    return inSlices(
      n,
      (i) => (i % 2 ? b : a).push(...job.read(i % 2 ? job.two.b : job.two.a, i >> 1, 1)),
      (done) => setGot({ job, days: done === n ? pairDays(a, b) : null, done: done / n }),
    )
  }, [job])
  const mine = got.job === job && job ? got : null
  return { days: mine?.days ?? NONE, ready: !!mine?.days, done: mine?.done ?? 0 }
}
const NONE: PairDay[] = []
