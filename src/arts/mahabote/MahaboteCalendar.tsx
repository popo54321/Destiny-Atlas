// The Burmese calendar on the Calendar tab: the good and slow days, the same for everyone, and each day's
// Burmese date. The marks belong to the calendar, so the page never calls them Mahabote.
import { useMemo } from 'react'
import { MonthControls, MonthGrid } from '../../calendar/MonthCalendar.tsx'
import { useCalendarMonth } from '../../calendar/useCalendarMonth.ts'
import Tech from '../../calendar/Tech.tsx'
import { CONFIRMED_TO, burmeseDate, type BurmeseDate } from '../../core/burmese/calendar.ts'
import { KEYS } from '../../core/store/index.ts'
import { daysInMonth, isoOf, type YMD } from '../../core/time/index.ts'
import { longDate } from '../../i18n/dates.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import type { CalendarDayHook } from '../types.ts'
import { longBurmese, monthName, moonOf, shortBurmese } from './calendarWords.ts'
import { dayMark, inRange, type DayMark } from './mahabote.ts'
import { MAHABOTE_WORDS } from './words.ts'
import './mahabote.css'

interface Day {
  date: YMD
  iso: string
  mark: DayMark | null
  burmese: BurmeseDate
}
const isGood = (m: DayMark | null) => m === 'good' || m === 'untilNoon'

export default function MahaboteCalendar({ day: hook }: { day?: CalendarDayHook }) {
  const [lang] = useLang()
  const w = pick(MAHABOTE_WORDS, lang)
  const c = w.calendar
  const { ym, setMonth, selected, select } = useCalendarMonth(KEYS.burmeseCalendar)
  const ok = inRange(ym.year)
  const days = useMemo<Day[]>(() => {
    if (!inRange(ym.year)) return []
    return Array.from({ length: daysInMonth(ym.year, ym.month) }, (_, k) => {
      const date = { ...ym, day: k + 1 }
      return { date, iso: isoOf(date), mark: dayMark(date), burmese: burmeseDate(date) }
    })
  }, [ym])
  const sel = days.find((d) => d.iso === selected)
  /** The month's name on its first day; the full and new moon by name; else the day of the moon. */
  const small = (b: BurmeseDate) => {
    const moon = moonOf(b)
    return moon ? (moon === 'full' ? c.full : c.newMoon) : b.day === 1 ? monthName(b, lang) : shortBurmese(b, lang)
  }
  return (
    <div className="calendar mb-cal">
      <h2>{c.title}</h2>
      <MonthControls {...ym} onChange={setMonth} />
      {!ok && <p className="error">{c.range}</p>}
      <p className="small muted">{c.help}</p>
      <MonthGrid
        days={days}
        iso={(d) => d.iso}
        selected={selected}
        onSelect={select}
        hook={hook}
        cell={(d) => ({
          classes: [d.mark && (isGood(d.mark) ? 'mb-good' : 'mb-slow')],
          children: (
            <>
              {d.mark && <span className={`plain-word ${isGood(d.mark) ? 'good' : 'bad'}`}>{w.days.cell[d.mark]}</span>}
              <span className="cal-term">{small(d.burmese)}</span>
            </>
          ),
        })}
      />
      {sel && (
        <section className="detail">
          <h3>{longDate(sel.date, lang)}</h3>
          <p>{w.days.mark[sel.mark ?? 'none']}</p>
          <p>
            <b>{c.date}:</b> {longBurmese(sel.burmese, lang)}
          </p>
          {sel.date.year > CONFIRMED_TO && <p className="small muted">{w.days.expected}</p>}
          {sel.mark && (
            <Tech art={c.art}>
              <p>{[isGood(sel.mark) ? 'yatyaza ရက်ရာဇာ' : '', sel.mark !== 'good' ? 'pyathada ပြဿဒါး' : ''].filter(Boolean).join(' · ')}</p>
            </Tech>
          )}
        </section>
      )}
      {sel && hook?.panel(sel.iso)}
    </div>
  )
}
