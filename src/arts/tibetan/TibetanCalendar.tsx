// The Tibetan calendar on the Calendar tab: each day's Tibetan date and what its pair of elements suits, the
// same for everyone, with the person's own weekdays marked along the top.
import { useMemo } from 'react'
import { MonthControls, MonthGrid } from '../../calendar/MonthCalendar.tsx'
import { useCalendarMonth } from '../../calendar/useCalendarMonth.ts'
import Tech from '../../calendar/Tech.tsx'
import { inTibetanRange, tibetanDate, tibetanDay, yearOn, type TibetanDay } from '../../core/tibetan/calendar.ts'
import { KEYS } from '../../core/store/index.ts'
import { daysInMonth, isoOf, type YMD, weekdayOf } from '../../core/time/index.ts'
import { isUnfilled } from '../../people/people.ts'
import { useActivePerson } from '../../people/usePerson.ts'
import { longDate } from '../../i18n/dates.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import type { CalendarDayHook } from '../types.ts'
import { longTibetan, oddTibetan } from './calendarWords.ts'
import { PAIR_POINTS, animalOf, dayPair, weekdaysOf } from './tibetan.ts'
import { TIBETAN_WORDS } from './words.ts'
import './tibetan.css'

/** Only the birth date and time are needed, so the person is read without a chart. */
function useMe(): { name: string; days: ReturnType<typeof weekdaysOf> } | null {
  const { person } = useActivePerson()
  return useMemo(() => {
    if (isUnfilled(person)) return null
    const [year, month, day] = person.form.date.split('-').map(Number)
    if (!year || !month || !day || !inTibetanRange(year)) return null
    const hour = person.form.timeUnknown || !person.form.time ? null : { hour: Number(person.form.time.split(':')[0]) }
    return { name: person.form.name.trim(), days: weekdaysOf(animalOf(yearOn(tibetanDate({ year, month, day }, hour)))) }
  }, [person])
}

interface Day {
  date: YMD
  iso: string
  tibetan: TibetanDay
  pair: ReturnType<typeof dayPair>
}

export default function TibetanCalendar({ day: hook }: { day?: CalendarDayHook }) {
  const [lang] = useLang()
  const w = pick(TIBETAN_WORDS, lang)
  const c = w.calendar
  const { ym, setMonth, selected, select } = useCalendarMonth(KEYS.tibetanCalendar)
  const me = useMe()
  const ok = inTibetanRange(ym.year)
  const days = useMemo<Day[]>(() => {
    if (!inTibetanRange(ym.year)) return []
    return Array.from({ length: daysInMonth(ym.year, ym.month) }, (_, k) => {
      const date = { ...ym, day: k + 1 }
      return { date, iso: isoOf(date), tibetan: tibetanDay(date), pair: dayPair(date) }
    })
  }, [ym])
  const sel = days.find((d) => d.iso === selected)
  const own = (wd: number) => (!me ? '' : wd === me.days.best ? ' ★' : wd === me.days.good ? ' ☆' : wd === me.days.light ? ' ·' : '')
  const ownText = (wd: number) => (!me ? '' : wd === me.days.best ? w.reading.days.best : wd === me.days.good ? w.reading.days.good : wd === me.days.light ? w.reading.days.light : '')
  const selDay = sel && weekdayOf(sel.date)
  return (
    <div className="calendar tb-cal">
      <h2>{c.title}</h2>
      <MonthControls {...ym} onChange={setMonth} />
      {!ok && <p className="error">{c.range}</p>}
      <p className="small muted">
        {c.help} {me && c.forYou(me.name || c.you)}
      </p>
      <MonthGrid
        days={days}
        iso={(d) => d.iso}
        selected={selected}
        onSelect={select}
        hook={hook}
        weekday={(name, i) => (
          <span title={ownText(i) || undefined}>
            {name}
            {own(i)}
          </span>
        )}
        cell={(d) => {
          const p = d.pair.pair
          const good = PAIR_POINTS[p] > 0
          const word = w.days.pair[p].cell
          return {
            classes: [good && 'tb-good', p === 'quiet' && 'tb-quiet'],
            children: (
              <>
                {word && <span className={`plain-word${good ? ' good' : ''}`}>{word}</span>}
                <span className="cal-term">{d.tibetan.day === 1 ? c.firstOf(d.tibetan.month) : d.tibetan.day}</span>
              </>
            ),
          }
        }}
      />
      {sel && selDay !== undefined && (
        <section className="detail">
          <h3>{longDate(sel.date, lang)}</h3>
          <p>{w.days.pair[sel.pair.pair].mark}</p>
          {ownText(selDay) && (
            <p className="personal">
              <b>{c.suits}:</b> {ownText(selDay)}
            </p>
          )}
          <p>
            <b>{c.date}:</b> {longTibetan(sel.tibetan, lang)} {oddTibetan(sel.tibetan, lang) && <span className="muted">({oddTibetan(sel.tibetan, lang)})</span>}
          </p>
          <Tech art={c.art}>
            <p>{w.days.pairTerm(w.days.dayElement[sel.pair.weekday], w.days.dayElement[sel.pair.moon])}</p>
          </Tech>
        </section>
      )}
      {sel && hook?.panel(sel.iso)}
    </div>
  )
}
