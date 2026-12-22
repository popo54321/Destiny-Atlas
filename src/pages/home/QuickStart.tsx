// The short way in on Home (ROADMAP J76), for someone with no birth date saved: the date and one
// button, or a weekday button for the day's Thai colours alone. Time, place and sex wait for the
// pages that need them.
import { Suspense, lazy, useState, type ReactNode } from 'react'
import DateField from '../../core/ui/DateField.tsx'
import { nowIn } from '../../core/time/index.ts'
import { KEYS, readJson, remove, writeJson } from '../../core/store/index.ts'
import { useWords } from '../../core/text/t.ts'
import { startWithDate } from '../../people/people.ts'
import type { BirthDay } from '../../sections/birth/birthday.ts'
import { useLens } from '../../shared/lens/lens.ts'
import { QUICK_WORDS } from './quickWords.ts'
import './quick.css'

// The colours read an art, so their code loads only once a weekday is picked.
const WeekdayColours = lazy(() => import('./WeekdayColours.tsx'))

/** In the order of the week, with Wednesday night after Wednesday. */
const BIRTH_DAYS: readonly BirthDay[] = [1, 2, 3, 4, 8, 5, 6, 7]

const savedDay = (): BirthDay | null => {
  const d = readJson<unknown>(KEYS.birthWeekday, null)
  return BIRTH_DAYS.find((x) => x === d) ?? null
}

/** `children`: today's reading for everyone. It folds away once a weekday is picked, so its colours don't stand beside theirs. */
export default function QuickStart({ onDone, children }: { onDone: () => void; children: ReactNode }) {
  const w = useWords(QUICK_WORDS)
  const lens = useLens()
  const [date, setDate] = useState('')
  // The old Thai year question (J68) has been answered for this date.
  const [yearChecked, setYearChecked] = useState(false)
  const [day, setDay] = useState(savedDay)
  // Nobody is born after today, wherever on the map today is latest.
  const [latest] = useState(() => nowIn('Pacific/Kiritimati').iso)
  const pickDay = (d: BirthDay | null) => {
    setDay(d)
    if (d) writeJson(KEYS.birthWeekday, d)
    else remove(KEYS.birthWeekday)
  }
  const thai = lens.has('thai')
  return (
    <>
      <div className="quick" data-no-ask>
        <form
          className="quick-date"
          onSubmit={(e) => {
            e.preventDefault()
            if (!date) return
            startWithDate(date, yearChecked)
            onDone()
          }}
        >
          <h3>{w.title}</h3>
          <DateField
            label={w.birthDate}
            value={date}
            onChange={(d) => {
              if (d.slice(0, 4) !== date.slice(0, 4)) setYearChecked(false)
              setDate(d)
            }}
            max={latest}
            onOldYear={
              yearChecked
                ? undefined
                : (d) => {
                    setDate(d)
                    setYearChecked(true)
                  }
            }
          />
          <button type="submit" className="btn" disabled={!date}>
            {w.see}
          </button>
          <p className="small muted">{w.later}</p>
        </form>
        {/* The weekday rule is Thai, so it shows only while Thai is among what the person chose to see. */}
        {thai && (
          <div className="quick-week">
            <p id="quick-week">{w.orWeekday}</p>
            <div className="quick-days" role="group" aria-labelledby="quick-week">
              {BIRTH_DAYS.map((d) => (
                <button key={d} type="button" className={`person-chip${d === day ? ' active' : ''}`} aria-pressed={d === day} onClick={() => pickDay(d === day ? null : d)}>
                  {w.day[d]}
                </button>
              ))}
            </div>
            <p className="small muted">{w.dayStarts}</p>
            {day && (
              <Suspense fallback={<p className="small">…</p>}>
                <WeekdayColours day={day} onClear={() => pickDay(null)} />
              </Suspense>
            )}
          </div>
        )}
      </div>
      {thai && day ? (
        <details className="quick-general">
          <summary>{w.general}</summary>
          {children}
        </details>
      ) : (
        children
      )}
    </>
  )
}
