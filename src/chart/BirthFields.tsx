// The boxes of the birth form, one component each, so another screen can use them as they are: the
// date with its messages, the time, the sex and the place. ChartForm.tsx puts them together.
import { useId, type ReactNode } from 'react'
import type { Gender } from './engine/chart.ts'
import { BUILT_IN_PLACES, placeLabel, placeNameIn } from './engine/places.ts'
import PlaceSearch from './PlaceSearch.tsx'
import type { FormState } from './formState.ts'
import { useT, useWords } from '../core/text/index.ts'
import { useLang } from '../i18n/lang.ts'
import DateField from '../core/ui/DateField.tsx'
import { PRIVACY_NOTE } from '../people/privacyNote.ts'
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

export function BirthName({ value: f, onChange }: Props) {
  const w = useWords(W)
  return (
    <label>
      {w.name} <span className="muted small">{w.optional}</span>
      <input value={f.name} onChange={(e) => onChange({ ...f, name: e.target.value })} placeholder={w.nameExample} />
    </label>
  )
}

/** The birth date: no day before 1900 or after today, and the question about old Thai years (J68). */
export function BirthDate({ label, value, onChange, keep, locked, required }: { label?: ReactNode; value: BirthDateValue; onChange: (v: BirthDateValue) => void; keep?: boolean; locked?: boolean; required?: boolean }) {
  const w = useWords(W)
  const { date, thaiYearChecked } = value
  return (
    <DateField
      label={label ?? w.birthDate}
      value={date}
      min={FIRST_BIRTH}
      past
      keep={keep}
      required={required}
      onChange={(d) => onChange({ date: d, thaiYearChecked: thaiYearChecked && d.slice(0, 4) === date.slice(0, 4) })}
      onOldYear={locked || thaiYearChecked ? undefined : (d) => onChange({ date: d, thaiYearChecked: true })}
    />
  )
}

/** With a note for those who keep their เวลาตกฟาก to themselves: leaving it out is fine, what it adds, and that it stays on the phone (Po, J123). */
export function BirthTime({ value: f, onChange }: Props) {
  const w = useWords(W)
  const kept = useWords(PRIVACY_NOTE)
  const note = useId()
  return (
    <div className="time-field">
      <label>
        {w.birthTime} <span className="muted small">{w.asOnTheClock}</span>
        {/* Typing a time unticks “I don’t know”; while it is ticked the box is empty, so no made-up time shows (ROADMAP J76). */}
        <input type="time" aria-describedby={note} value={f.timeUnknown ? '' : f.time} onChange={(e) => (e.target.value || !f.timeUnknown) && onChange({ ...f, time: e.target.value, timeUnknown: false })} />
      </label>
      <label className="check small">
        <input type="checkbox" checked={f.timeUnknown} onChange={(e) => onChange({ ...f, timeUnknown: e.target.checked })} /> {w.timeUnknown}
      </label>
      {!f.timeUnknown && !f.time && <span className="small muted">{w.timeMissing}</span>}
      <div id={note} className="time-kept small">
        <p className="muted">{w.timeCanWait}</p>
        <p>
          <span aria-hidden="true">🔒 </span>
          {kept}
        </p>
      </div>
    </div>
  )
}

/** `unsaid`: neither is ticked until one is chosen. */
export function BirthSex({ value: f, onChange, unsaid }: Props & { unsaid?: boolean }) {
  const w = useWords(W)
  return (
    <fieldset className="gender">
      <legend>{w.gender}</legend>
      {(['male', 'female'] as Gender[]).map((g) => (
        <label key={g} className="check">
          <input type="radio" name="gender" checked={!unsaid && f.gender === g} onChange={() => onChange({ ...f, gender: g }, 'sex')} onClick={() => f.gender === g && onChange(f, 'sex')} />{' '}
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

/** `problem`: why the time zone or map position typed by hand can't be used. */
export function BirthPlace({ value: f, onChange, problem }: Props & { problem?: string }) {
  const t = useT()
  const w = useWords(W)
  const [lang] = useLang()
  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => onChange({ ...f, [k]: v })
  const manual = f.place === null
  const problemId = useId()
  const wrong = problem ? { 'aria-invalid': true, 'aria-describedby': problemId } : {}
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
            <input {...wrong} value={f.manualZone} onChange={(e) => onChange({ ...f, manualZone: e.target.value }, 'place')} placeholder="Asia/Bangkok" />
          </label>
          <label>
            {w.eastWestLabel}
            <Term>{w.longitudeHint}</Term>
            <input {...wrong} value={f.manualLongitude} onChange={(e) => set('manualLongitude', e.target.value)} placeholder="100.5" />
          </label>
          <label>
            {w.northSouthLabel}
            <Term>{w.latitudeHint}</Term>
            <input {...wrong} value={f.manualLatitude ?? ''} onChange={(e) => set('manualLatitude', e.target.value)} placeholder="13.75" />
          </label>
        </div>
      )}
      {manual && problem && (
        <p id={problemId} className="small date-wrong" role="alert">
          {problem}
        </p>
      )}
      <div className="small muted">
        {w.summerTimeDaylightSaving}
      </div>
    </div>
  )
}
