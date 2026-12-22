import type { ReactNode } from 'react'
import type { Gender } from './engine/chart.ts'
import { BUILT_IN_PLACES } from './engine/places.ts'
import PlaceSearch from './PlaceSearch.tsx'
import type { FormState } from './formState.ts'
import { useT, useWords } from '../core/text/index.ts'
import DateField from '../core/ui/DateField.tsx'
import { FORM_WORDS as W } from './formWords.ts'

/** What one or more arts make of this birth: "Thai astrology: you count as born on Friday". */
export interface CountLine {
  arts: string
  text: string
}

interface Props {
  value: FormState
  onChange: (f: FormState) => void
  /** What each art makes of this particular birth, once there is a chart. */
  count?: readonly CountLine[] | null
  /** Show the details read-only (a locked person). */
  locked?: boolean
}

/** The art's own term after the plain words, in small grey type (Po's rule, ROADMAP 8e). */
function Term({ children }: { children: ReactNode }) {
  return <span className="small muted form-term">{children}</span>
}

export default function ChartForm({ value: f, onChange, count, locked = false }: Props) {
  const t = useT()
  const w = useWords(W)
  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => onChange({ ...f, [k]: v })

  const manual = f.place === null
  const lon = f.place?.longitude ?? 0
  const lonText = f.place ? t(`${Math.abs(lon).toFixed(2)}° ${lon < 0 ? 'west' : 'east'}`, `${Math.abs(lon).toFixed(2)}° ${lon < 0 ? 'ตะวันตก' : 'ตะวันออก'}`) : ''

  return (
    <form className={`card chart-form${locked ? ' locked' : ''}`} onSubmit={(e) => e.preventDefault()}>
      <fieldset className="lock-fieldset" disabled={locked}>
      <div className="row">
        <label>
          {w.name} <span className="muted small">{w.optional}</span>
          <input value={f.name} onChange={(e) => set('name', e.target.value)} placeholder={w.nameExample} />
        </label>
        <DateField
          label={w.birthDate}
          value={f.date}
          onChange={(date) => onChange({ ...f, date, ...(f.thaiYearChecked && date.slice(0, 4) !== f.date.slice(0, 4) ? { thaiYearChecked: false } : {}) })}
          onOldYear={locked || f.thaiYearChecked ? undefined : (date) => onChange({ ...f, date, thaiYearChecked: true })}
        />
        <div className="time-field">
          <label>
            {w.birthTime} <span className="muted small">{w.asOnTheClock}</span>
            {/* Typing a time unticks “I don’t know”; while it is ticked the box is empty, so no made-up time shows (ROADMAP J76). */}
            <input type="time" value={f.timeUnknown ? '' : f.time} onChange={(e) => (e.target.value || !f.timeUnknown) && onChange({ ...f, time: e.target.value, timeUnknown: false })} />
          </label>
          <label className="check small">
            <input type="checkbox" checked={f.timeUnknown} onChange={(e) => set('timeUnknown', e.target.checked)} /> {w.timeUnknown}
          </label>
          {f.timeUnknown && <span className="small muted">{w.timeUnknownHelp}</span>}
        </div>
        <fieldset className="gender">
          <legend>{w.gender}</legend>
          {(['male', 'female'] as Gender[]).map((g) => (
            <label key={g} className="check">
              <input type="radio" name="gender" checked={f.gender === g} onChange={() => set('gender', g)} />{' '}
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
      </div>

      <div className="row">
        <div className="place">
          <PlaceSearch
            label={w.birthPlace}
            placeholder={f.place ? `${f.place.name}, ${f.place.country}` : w.townPlaceholder}
            onPick={(p) => onChange({ ...f, place: p })}
          />
          <div className="small muted">
            {w.typeTwoOrMore}
          </div>
          <div className="small muted">
            {f.place ? (
              <>
                {w.using} <b>{f.place.name}</b> · {w.timeZoneLower} {f.place.timeZone} · {lonText} ·{' '}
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
                <input value={f.manualZone} onChange={(e) => set('manualZone', e.target.value)} placeholder="Asia/Bangkok" />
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
      </div>
      <div className="time-auto">
        <p className="small">{w.adjustsItself}</p>
        {count && count.length > 0 && (
          <details className="explain small">
            <summary>{w.seeHow}</summary>
            <ul>
              {count.map((l) => (
                <li key={l.arts}>
                  <b>{l.arts}</b>: {l.text}
                </li>
              ))}
            </ul>
            <p>{w.whyItDiffers}</p>
          </details>
        )}
      </div>
      </fieldset>
    </form>
  )
}
