// The boxes of the birth form, one component each, so another screen can use them as they are: the
// date with its messages, the time, the sex and the place. ChartForm.tsx puts them together.
import type { ReactNode } from 'react'
import type { Gender } from './engine/chart.ts'
import { BUILT_IN_PLACES, placeLabel, placeNameIn } from './engine/places.ts'
import PlaceSearch from './PlaceSearch.tsx'
import type { FormState } from './formState.ts'
import { useT, useWords } from '../core/text/index.ts'
import { useLang } from '../i18n/lang.ts'
import DateField from '../core/ui/DateField.tsx'
import { FORM_WORDS as W } from './formWords.ts'

/** What the reading takes for granted until the person says it (`Person.dateOnly`). */
export type Given = 'sex' | 'place'

interface Props {
  value: FormState
  /** `given`: the person has just said this, even when it is what the form already held. */
  onChange: (f: FormState, given?: Given) => void
}

/** The art's own term after the plain words, in small grey type (Po's rule, ROADMAP 8e). */
function Term({ children }: { children: ReactNode }) {
  return <span className="small muted form-term">{children}</span>
}

/** The first birth year the app takes: from here on every art has its calendar. */
const FIRST_BIRTH = '1900-01-01'

type BirthDateValue = Pick<FormState, 'date' | 'thaiYearChecked'>

/** The birth date: no day before 1900 or after today, and the question about old Thai years (J68). */
export function BirthDate({ label, value, onChange, keep, locked }: { label?: string; value: BirthDateValue; onChange: (v: BirthDateValue) => void; keep?: boolean; locked?: boolean }) {
  const w = useWords(W)
  const { date, thaiYearChecked } = value
  return (
    <DateField
      label={label ?? w.birthDate}
      value={date}
      min={FIRST_BIRTH}
      past
      keep={keep}
      onChange={(d) => onChange({ date: d, thaiYearChecked: thaiYearChecked && d.slice(0, 4) === date.slice(0, 4) })}
      onOldYear={locked || thaiYearChecked ? undefined : (d) => onChange({ date: d, thaiYearChecked: true })}
    />
  )
}

export function BirthTime({ value: f, onChange }: Props) {
  const w = useWords(W)
  return (
    <div className="time-field">
      <label>
        {w.birthTime} <span className="muted small">{w.asOnTheClock}</span>
        {/* Typing a time unticks “I don’t know”; while it is ticked the box is empty, so no made-up time shows (ROADMAP J76). */}
        <input type="time" value={f.timeUnknown ? '' : f.time} onChange={(e) => (e.target.value || !f.timeUnknown) && onChange({ ...f, time: e.target.value, timeUnknown: false })} />
      </label>
      <label className="check small">
        <input type="checkbox" checked={f.timeUnknown} onChange={(e) => onChange({ ...f, timeUnknown: e.target.checked })} /> {w.timeUnknown}
      </label>
      {(f.timeUnknown || !f.time) && <span className="small muted">{f.timeUnknown ? w.timeUnknownHelp : w.timeMissing}</span>}
    </div>
  )
}

export function BirthSex({ value: f, onChange }: Props) {
  const w = useWords(W)
  return (
    <fieldset className="gender">
      <legend>{w.gender}</legend>
      {(['male', 'female'] as Gender[]).map((g) => (
        <label key={g} className="check">
          <input type="radio" name="gender" checked={f.gender === g} onChange={() => onChange({ ...f, gender: g }, 'sex')} onClick={() => f.gender === g && onChange(f, 'sex')} />{' '}
          {g === 'male' ? w.male : w.female}
        </label>
      ))}
      <details className="explain small">
        <summary>{w.whyDoWeAsk}</summary>
        <p>
          {w.aFewArtsCount}
          <Term>{w.tenYearLuckZi}</Term>
        </p>
      </details>
    </fieldset>
  )
}

export function BirthPlace({ value: f, onChange }: Props) {
  const t = useT()
  const w = useWords(W)
  const [lang] = useLang()
  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => onChange({ ...f, [k]: v })
  const manual = f.place === null
  const lon = f.place?.longitude ?? 0
  const lonText = f.place ? t(`${Math.abs(lon).toFixed(2)}° ${lon < 0 ? 'west' : 'east'}`, `${Math.abs(lon).toFixed(2)}° ${lon < 0 ? 'ตะวันตก' : 'ตะวันออก'}`) : ''
  return (
    <div className="place">
      <PlaceSearch
        label={w.birthPlace}
        placeholder={f.place ? placeLabel(f.place, lang) : w.townPlaceholder}
        using={f.place}
        onPick={(p) => onChange({ ...f, place: p }, 'place')}
      />
      <div className="small muted">
        {w.typeTwoOrMore}
      </div>
      <div className="small muted">
        {f.place ? (
          <>
            {w.using} <b>{placeNameIn(f.place, lang)}</b> · {w.timeZoneLower} {f.place.timeZone} · {lonText} ·{' '}
            <button type="button" className="link" onClick={() => set('place', null)}>
              {w.enterTheTimeZone}
            </button>
          </>
        ) : (
          <button type="button" className="link" onClick={() => set('place', BUILT_IN_PLACES[0])}>
            {w.backToCitySearch}
          </button>
        )}
      </div>
      {manual && (
        <div className="row">
          <label>
            {w.timeZone}
            <Term>{w.writtenRegionCityE}</Term>
            <input value={f.manualZone} onChange={(e) => onChange({ ...f, manualZone: e.target.value }, 'place')} placeholder="Asia/Bangkok" />
          </label>
          <label>
            {w.eastWestLabel}
            <Term>{w.longitudeHint}</Term>
            <input value={f.manualLongitude} onChange={(e) => set('manualLongitude', e.target.value)} placeholder="100.5" />
          </label>
          <label>
            {w.northSouthLabel}
            <Term>{w.latitudeHint}</Term>
            <input value={f.manualLatitude ?? ''} onChange={(e) => set('manualLatitude', e.target.value)} placeholder="13.75" />
          </label>
        </div>
      )}
      <div className="small muted">
        {w.summerTimeDaylightSaving}
      </div>
    </div>
  )
}
