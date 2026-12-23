// The parts every art's month calendar is put together from: the buttons and boxes that change
// the month, and the grid of days; useCalendarMonth.ts keeps the month and the tapped day. An art keeps its own
// title, help, squares and day detail.
import type { ReactNode } from 'react'
import type { CalendarDayHook } from '../arts/types.ts'
import { todayIso, weekdayOf, type YearMonth } from '../core/time/index.ts'
import { MONTHS_EN, MONTHS_TH, SHORT_DAYS_EN, SHORT_DAYS_TH, yearIn } from '../i18n/dates.ts'
import { useLang } from '../i18n/lang.ts'
import NumberInput from '../shared/NumberInput.tsx'
import MonthStep from './MonthStep.tsx'
import './calendar.css'

const WORDS = {
  en: { year: 'Year', month: 'Month', today: 'Today', months: MONTHS_EN, days: SHORT_DAYS_EN },
  th: { year: 'ปี', month: 'เดือน', today: 'วันนี้', months: MONTHS_TH, days: SHORT_DAYS_TH },
}

/** Previous and next month, the Year box and the Month list. `children` are an art's own boxes beside them. */
export function MonthControls({ year, month, onChange, min = 1800, max = 2200, children }: YearMonth & { onChange: (p: Partial<YearMonth>) => void; min?: number; max?: number; children?: ReactNode }) {
  const [lang] = useLang()
  const w = WORDS[lang]
  return (
    <>
      <MonthStep year={year} month={month} onChange={onChange} />
      <div className="controls">
        <label>
          {w.year} <NumberInput value={yearIn(year, lang)} min={yearIn(min, lang)} max={yearIn(max, lang)} size={6} onValue={(y) => onChange({ year: y - yearIn(0, lang) })} />
        </label>
        <label>
          {w.month}
          <select value={month} onChange={(e) => onChange({ month: Number(e.target.value) })}>
            {w.months.map((m, k) => (
              <option key={m} value={k + 1}>
                {m}
              </option>
            ))}
          </select>
        </label>
        {children}
      </div>
    </>
  )
}

interface MonthGridProps<D> {
  /** The month's days in order, or none when the art can't show the month. */
  days: readonly D[]
  iso: (d: D) => string
  /** What a day's square holds under its number, and the art's classes and tooltip for it. */
  cell: (d: D) => { classes?: (string | false | null | undefined)[]; title?: string; children: ReactNode }
  selected: string | undefined
  onSelect: (iso: string) => void
  /** The page's side: told of a tap, and asked for each day's mark every time the grid is drawn. */
  hook?: CalendarDayHook
  /** What stands over a column, for an art that adds to the weekday's short name. */
  weekday?: (name: string, i: number) => ReactNode
}

/** The weekdays, the empty squares before the 1st and a button for each day, with today marked. */
export function MonthGrid<D>({ days, iso, cell, selected, onSelect, hook, weekday }: MonthGridProps<D>) {
  const [lang] = useLang()
  const w = WORDS[lang]
  const isos = days.map(iso)
  const today = todayIso()
  const [year, month] = (isos[0] ?? '').split('-').map(Number)
  return (
    <>
      <div className="grid">
        {w.days.map((d, i) => (
          <div key={d} className="wd">
            {weekday ? weekday(d, i) : d}
          </div>
        ))}
        {Array.from({ length: days.length ? weekdayOf({ year, month, day: 1 }) : 0 }, (_, k) => (
          <div key={`x${k}`} />
        ))}
        {days.map((d, k) => {
          const id = isos[k]
          const { classes = [], title, children } = cell(d)
          return (
            <button
              key={id}
              className={['day', ...classes, id === today && 'today', id === selected && 'selected', hook?.mark?.(id)].filter(Boolean).join(' ')}
              title={title}
              aria-current={id === today ? 'date' : undefined}
              onClick={() => {
                onSelect(id)
                hook?.onPick(id)
              }}
            >
              <span className="date">{Number(id.slice(-2))}</span>
              {children}
            </button>
          )
        })}
      </div>
      {isos.includes(today) && (
        <p className="small muted cal-today">
          <i /> {w.today}
        </p>
      )}
    </>
  )
}
