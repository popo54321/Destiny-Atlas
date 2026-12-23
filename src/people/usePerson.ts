// The person a page reads for: the one chosen in the header, with their birth chart, their birth
// place and every art's view of that chart. Pages that need a second person (Compatibility,
// Export) build it with `personFor`, the same steps without React.
import { useMemo } from 'react'
import type { ChartResult } from '../chart/engine/chart.ts'
import { useLang, type Lang } from '../i18n/lang.ts'
import { gdPerson, type GdPerson } from '../calendar/gooddays/person.ts'
import type { Place } from '../core/time/index.ts'
import { activePerson, isUnfilled, personLabel, usePeople, type PeopleState, type Person } from './people.ts'
import { birthPlace, chartFor } from './personChart.ts'

/** A person whose birth details give a chart. */
export interface PersonView {
  person: Person
  /** Where the person sits in the saved list, for "Person 2" labels. */
  index: number
  /** `personLabel(person, index, lang)`: the name, or "Person 2" in the language asked for. */
  name: string
  /** The person marked as "me". */
  isMe: boolean
  chart: ChartResult
  birthPlace: Place | null
  /** Every art's view of the chart (the Good days person), worked out on first use and kept per chart. */
  readonly views: GdPerson
}

/** A person and their chart, or the reason the birth details give no chart. */
export interface PersonResult {
  /** Everyone saved, as read for this result. */
  people: PeopleState
  person: Person
  index: number
  name: string
  isMe: boolean
  /** Nobody has filled the birth details in yet, so there is no chart: pages ask for them (ROADMAP J22). */
  unfilled?: boolean
  chart?: ChartResult
  error?: string
  /** Set when there is a chart. */
  view: PersonView | null
}

const viewCache = new WeakMap<ChartResult, Map<string, GdPerson>>()

/** Every art's view of a chart, worked out once per chart and name. */
export function viewsOf(chart: ChartResult, name: string): GdPerson {
  let byName = viewCache.get(chart)
  if (!byName) viewCache.set(chart, (byName = new Map()))
  let v = byName.get(name)
  if (!v) byName.set(name, (v = gdPerson(chart, name)))
  return v
}

/** Builds the result from a chart already worked out for `p`. */
export function personResult(s: PeopleState, p: Person, result: { chart?: ChartResult; error?: string }, lang: Lang): PersonResult {
  const index = s.people.indexOf(p)
  const name = personLabel(p, index, lang)
  const isMe = p.id === s.meId
  const { chart, error } = result
  if (!chart) return { people: s, person: p, index, name, isMe, error, view: null }
  const place = birthPlace(chart)
  const view: PersonView = {
    person: p,
    index,
    name,
    isMe,
    chart,
    birthPlace: place && { ...place, ...(p.form.place?.th ? { th: p.form.place.th } : {}) },
    get views() {
      return viewsOf(chart, name)
    },
  }
  return { people: s, person: p, index, name, isMe, chart, view }
}

/** No chart is read from birth details nobody has filled in. */
const resultFor = (s: PeopleState, p: Person, result: { chart?: ChartResult; error?: string } | null, lang: Lang): PersonResult =>
  result ? personResult(s, p, result, lang) : { ...personResult(s, p, {}, lang), unfilled: true }

/** Any saved person with their chart: the second person on Compatibility and Export. `lang` names them when they gave no name. */
export function personFor(s: PeopleState, p: Person, lang: Lang): PersonResult {
  return resultFor(s, p, isUnfilled(p) ? null : chartFor(p.form), lang)
}

/** The person chosen in the header, without working out a chart: for pages that only need the birth details. */
export function useActivePerson(): { people: PeopleState; person: Person } {
  const people = usePeople()
  return { people, person: activePerson(people) }
}

/** The person chosen in the header, with their chart or the reason there is none. */
export function usePersonChart(): PersonResult {
  const { people: s, person: p } = useActivePerson()
  const [lang] = useLang()
  const result = useMemo(() => (isUnfilled(p) ? null : chartFor(p.form)), [p])
  return useMemo(() => resultFor(s, p, result, lang), [s, p, result, lang])
}

/** The person chosen in the header, or null when their birth details give no chart or are not filled in. */
export function usePerson(): PersonView | null {
  return usePersonChart().view
}
