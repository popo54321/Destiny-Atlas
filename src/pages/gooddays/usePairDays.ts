// The days read for two people, a few at a time (ROADMAP J38). All nine arts over 120 days for two
// can take many seconds on a slow phone, so the work runs in short steps and taps and scrolling go
// through.
import { useMemo } from 'react'
import type { DayResult } from '../../calendar/gooddays/finder.ts'
import { pairDays, type PairDay } from '../../calendar/gooddays/pair.ts'
import type { GdPerson } from '../../calendar/gooddays/person.ts'
import { useProgress } from '../../shared/useInSteps.ts'
import type { PairPeople } from './pairView.ts'

type Read = (who: GdPerson, skip: number, n: number) => DayResult[]

/** Every day of the search for both people; `days` is empty until all of them are in. `done` runs from 0 to 1. */
export function usePairDays(two: PairPeople | null, read: Read, span: number): { days: PairDay[]; ready: boolean; done: number } {
  const work = useMemo(
    () =>
      two &&
      function* () {
        const a: DayResult[] = []
        const b: DayResult[] = []
        // One person's day at a time, turn about, so no single step is longer than it has to be.
        for (let i = 0; i < span; i++) {
          a.push(...read(two.a, i, 1))
          yield (i + 0.5) / span
          b.push(...read(two.b, i, 1))
          yield (i + 1) / span
        }
        return pairDays(a, b)
      },
    [two, read, span],
  )
  const { value: days, soFar = 0 } = useProgress(work)
  return { days: days ?? NONE, ready: !!days, done: days ? 1 : soFar }
}
const NONE: PairDay[] = []
