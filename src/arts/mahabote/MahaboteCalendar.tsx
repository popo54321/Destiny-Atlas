// The Burmese calendar on the Calendar tab: the good and slow days, the same for everyone, and each day's
// Burmese date. The marks belong to the calendar, so the page never calls them Mahabote.
import { useMemo, useState } from 'react'
import MonthStep from '../../calendar/MonthStep.tsx'
import Tech from '../../calendar/Tech.tsx'
import { CONFIRMED_TO, burmeseDate, type BurmeseDate } from '../../core/burmese/calendar.ts'
import { KEYS, useMonthState } from '../../core/store/index.ts'
import { daysInMonth, isoOf, type YMD } from '../../core/time/index.ts'
import { todayIso } from '../../core/time/today.ts'
import NumberInput from '../../shared/NumberInput.tsx'
import { MONTHS_EN, MONTHS_TH, longDate, yearIn } from '../../i18n/dates.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import type { CalendarDayHook } from '../types.ts'
import { longBurmese, monthName, moonOf, shortBurmese } from './calendarWords.ts'
import { dayMark, inRange, type DayMark } from './mahabote.ts'
import { MAHABOTE_WORDS } from './words.ts'
import '../../calendar/calendar.css'
import './mahabote.css'

interface Day {
  date: YMD
  iso: string
  mark: DayMark | null
  burmese: BurmeseDate
}
const tone = (m: DayMark | null) => (m === 'good' || m === 'untilNoon' ? 'mb-good' : m ? 'mb-slow' : '')

export default function MahaboteCalendar({ day: hook }: { day?: CalendarDayHook }) {
  const [lang] = useLang()
  const w = pick(MAHABOTE_WORDS, lang)
  const c = w.calendar
  const [ym, setYm] = useMonthState(KEYS.burmeseCalendar)
  const [selected, setSelected] = useState<number>()
  const set = (p: Partial<typeof ym>) => {
    setYm(p)
    setSelected(undefined)
  }
  const ok = inRange(ym.year)
  const days = useMemo<Day[]>(() => {
    if (!inRange(ym.year)) return []
    return Array.from({ length: daysInMonth(ym.year, ym.month) }, (_, k) => {
      const date = { ...ym, day: k + 1 }
      return { date, iso: isoOf(date), mark: dayMark(date), burmese: burmeseDate(date) }
    })
  }, [ym])
  const first = new Date(Date.UTC(ym.year, ym.month - 1, 1)).getUTCDay()
  const months = lang === 'th' ? MONTHS_TH : MONTHS_EN
  const now = todayIso()
  const sel = selected ? days[selected - 1] : undefined
  /** The month's name on its first day; the full and new moon by name; else the day of the moon. */
  const small = (b: BurmeseDate) => {
    const moon = moonOf(b)
    return moon ? (moon === 'full' ? c.full : c.newMoon) : b.day === 1 ? monthName(b, lang) : shortBurmese(b, lang)
  }
  return (
    <div className="calendar mb-cal">
      <h2>{c.title}</h2>
      <MonthStep year={ym.year} month={ym.month} onChange={set} />
      <div className="controls">
        <label>
          {c.year} <NumberInput value={yearIn(ym.year, lang)} min={yearIn(1800, lang)} max={yearIn(2200, lang)} size={6} onValue={(y) => set({ year: y - yearIn(0, lang) })} />
        </label>
        <label>
          {c.month}
          <select value={ym.month} onChange={(e) => set({ month: Number(e.target.value) })}>
            {months.map((m, k) => (
              <option key={m} value={k + 1}>
                {m}
              </option>
            ))}
          </select>
        </label>
      </div>
      {!ok && <p className="error">{c.range}</p>}
      <p className="small muted">{c.help}</p>
      <div className="grid">
        {w.weekdayShort.map((d) => (
          <div key={d} className="wd">
            {d}
          </div>
        ))}
        {Array.from({ length: first }, (_, k) => (
          <div key={`x${k}`} />
        ))}
        {days.map((d) => (
          <button
            key={d.iso}
            className={['day', tone(d.mark), selected === d.date.day && 'selected', d.iso === now && 'today', hook?.mark?.(d.iso)].filter(Boolean).join(' ')}
            onClick={() => {
              setSelected(d.date.day)
              hook?.onPick(d.iso)
            }}
          >
            <span className="date">{d.date.day}</span>
            {d.mark && <span className={`plain-word ${d.mark === 'good' || d.mark === 'untilNoon' ? 'good' : 'bad'}`}>{w.days.cell[d.mark]}</span>}
            <span className="cal-term">{small(d.burmese)}</span>
          </button>
        ))}
      </div>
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
              <p>{[sel.mark === 'good' || sel.mark === 'untilNoon' ? 'yatyaza ရက်ရာဇာ' : '', sel.mark !== 'good' ? 'pyathada ပြဿဒါး' : ''].filter(Boolean).join(' · ')}</p>
            </Tech>
          )}
        </section>
      )}
      {sel && hook?.panel(sel.iso)}
    </div>
  )
}
