import { shortDate } from '../../i18n/dates.ts'
import type { ReactNode } from 'react'
import type { Place as TimesPlace } from '../../core/time/index.ts'
import { setHome, useHomeTown } from '../../shared/homeTown/homeTown.ts'
import { placeLabel, placeNameIn } from '../../chart/engine/places.ts'
import { HOME_TOWN_WORDS } from '../../shared/homeTown/words.ts'
import PlaceSearch from '../../chart/PlaceSearch.tsx'
import { BANGKOK } from '../../core/time/index.ts'
import { pick, type Lang } from '../../i18n/lang.ts'
import type { PersonView } from '../../people/usePerson.ts'
import { Note } from '../../systems/PlainTerm.tsx'
import type { SortBy, When } from '../../calendar/gooddays/choices.ts'
import { PurposeOptions } from './PurposeOptions.tsx'
import type { TimesChoice } from './timesPlace.ts'
import type { Search } from './useSearch.ts'
import { GOODDAYS_PAGE_WORDS as W } from './words.ts'
import DateField from '../../core/ui/DateField.tsx'

interface Props {
  search: Search
  set: (part: Partial<Search>) => void
  /** How many days are searched: what was typed, within the limit. */
  span: number
  place: TimesPlace
  placeName: string
  who: PersonView | null
  /** The second person's choice, when the page has more than one saved person. */
  second?: ReactNode
  lang: Lang
}

/** What to search for: the purpose, the dates, which days, the order, whose hours, and the person's chart. */
export default function SearchControls({ search, set, span, place, placeName, who, second, lang }: Props) {
  const { placeChoice, town } = search
  const w = pick(W, lang)
  const home = useHomeTown()
  return (
    <div className="controls">
      <label>
        {w.whatFor}
        <select value={search.purposeId} onChange={(e) => set({ purposeId: e.target.value })}>
          <PurposeOptions />
        </select>
      </label>
      <DateField label={w.from} value={search.from} onChange={(from) => set({ from })} />
      <label>
        {w.daysToSearch} <input
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          size={5}
          value={search.daysText}
          onChange={(e) => set({ daysText: e.target.value.replace(/\D/g, '').slice(0, 4) })}
          onBlur={() => set({ daysText: String(span) })}
        />
      </label>
      <label>
        {w.whichDays}
        <select value={search.when} onChange={(e) => set({ when: e.target.value as When })}>
          <option value="all">{w.anyDay}</option>
          <option value="weekdays">{w.weekdaysOnly}</option>
          <option value="weekends">{w.weekendsOnly}</option>
        </select>
      </label>
      <label>
        {w.sortBy}
        <select value={search.sortBy} onChange={(e) => set({ sortBy: e.target.value as SortBy })}>
          <option value="score">{w.bestScoreFirstThen}</option>
          <option value="date">{w.date}</option>
        </select>
      </label>
      <label>
        {w.timesFor}
        <select value={placeChoice} onChange={(e) => set({ placeChoice: e.target.value as TimesChoice })}>
          <option value="bangkok">{w.bangkok}</option>
          <option value="birth" disabled={!who?.birthPlace}>
            {w.birthPlace}
            {who?.birthPlace ? ` (${placeNameIn(who.birthPlace, lang)})` : ''}
          </option>
          {home && <option value="home">{pick(HOME_TOWN_WORDS, lang).here(placeNameIn(home, lang))}</option>}
          {town && <option value="town">{placeLabel(town, lang)}</option>}
          <option value="other">{w.anotherTown}</option>
        </select>
        {place !== BANGKOK && placeChoice !== 'other' && (
          <span className="small muted">
            {w.hoursAreLocalTime(placeName)}
            <Note>{place.timeZone}</Note>
          </span>
        )}
      </label>
      {placeChoice === 'town' && town && (
        <button
          type="button"
          className="link-btn small"
          onClick={() => {
            setHome(town)
            set({ placeChoice: 'home' })
          }}
        >
          {pick(HOME_TOWN_WORDS, lang).keep}
        </button>
      )}
      {placeChoice === 'other' && (
        <div className="gd-town">
          <PlaceSearch
            label={w.findATown}
            placeholder={w.typeATownName}
            onPick={(p) => set({ town: p, placeChoice: 'town' })}
          />
          <span className="small muted">
            {w.pickTownHint(placeName)}
          </span>
        </div>
      )}
      <label className="check">
        <input type="checkbox" checked={search.daytime} onChange={(e) => set({ daytime: e.target.checked })} /> {w.wakingHoursOnly}
      </label>
      <label className="check">
        <input type="checkbox" checked={search.useChart} disabled={!who} onChange={(e) => set({ useChart: e.target.checked })} /> {w.useMyChart}
        {who ? w.born(who.name, `${shortDate(who.person.form.date, lang)}${who.chart.input.time ? ` ${who.person.form.time}` : ''}`) : ''}
      </label>
      {second}
    </div>
  )
}
