// What Good days searches for, all but the arts and the second person.
import { useState } from 'react'
import { purposeById } from '../../calendar/purposes.ts'
import type { SortBy, When } from '../../calendar/gooddays/choices.ts'
import type { Place } from '../../chart/engine/places.ts'
import { todayIso } from '../../core/time/index.ts'
import { homePlace } from '../../shared/homeTown/homeTown.ts'
import type { GoodDaysAsk } from './handoff.ts'
import type { TimesChoice } from './timesPlace.ts'

export interface Search {
  purposeId: string
  /** The first day, "2027-01-20", or '' while the box holds no whole date. */
  from: string
  /** Kept as typed text, so the box can be emptied and retyped (a number turned an empty box into 0). */
  daysText: string
  when: When
  sortBy: SortBy
  /** Whose hours, and the town found with the place search. */
  placeChoice: TimesChoice
  town: Place | null
  /** Waking hours only. */
  daytime: boolean
  useChart: boolean
}

/** The search and a way to change parts of it. `ask` is what another page opens it with (handoff.ts). */
export function useSearch(ask: GoodDaysAsk | null) {
  const [search, setSearch] = useState<Search>(() => ({
    purposeId: ask && purposeById(ask.purpose) ? ask.purpose : 'contract',
    from: ask?.from ?? todayIso(),
    daysText: String(ask?.days ?? 30),
    when: 'all',
    sortBy: 'score',
    placeChoice: homePlace() ? 'home' : 'bangkok',
    town: null,
    daytime: false,
    useChart: true,
  }))
  const set = (part: Partial<Search>) => setSearch((old) => ({ ...old, ...part }))
  return [search, set] as const
}
