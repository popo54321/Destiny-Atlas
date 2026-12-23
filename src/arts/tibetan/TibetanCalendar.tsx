// The Tibetan calendar on the Calendar tab: each day's Tibetan date and what its pair of elements suits, the
// same for everyone, with the person's own weekdays marked along the top.
import { useMemo, useState } from 'react'
import MonthStep from '../../calendar/MonthStep.tsx'
import Tech from '../../calendar/Tech.tsx'
import { inTibetanRange, tibetanDate, tibetanDay, yearOn, type TibetanDay } from '../../core/tibetan/calendar.ts'
import { KEYS, useMonthState } from '../../core/store/index.ts'
import { daysInMonth, isoOf, type YMD } from '../../core/time/index.ts'
import { todayIso } from '../../core/time/today.ts'
import NumberInput from '../../shared/NumberInput.tsx'
import { isUnfilled } from '../../people/people.ts'
import { useActivePerson } from '../../people/usePerson.ts'
import { MONTHS_EN, MONTHS_TH, longDate, yearIn } from '../../i18n/dates.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import type { CalendarDayHook } from '../types.ts'
import { longTibetan, oddTibetan } from './calendarWords.ts'
import { PAIR_POINTS, animalOf, dayPair, weekdaysOf } from './tibetan.ts'
import { TIBETAN_WORDS } from './words.ts'
import '../../calendar/calendar.css'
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
  const [ym, setYm] = useMonthState(KEYS.tibetanCalendar)
  const [selected, setSelected] = useState<number>()
  const me = useMe()
  const set = (p: Partial<typeof ym>) => {
    setYm(p)
    setSelected(undefined)
  }
  const ok = inTibetanRange(ym.year)
  const days = useMemo<Day[]>(() => {
    if (!inTibetanRange(ym.year)) return []
    return Array.from({ length: daysInMonth(ym.year, ym.month) }, (_, k) => {
      const date = { ...ym, day: k + 1 }
      return { date, iso: isoOf(date), tibetan: tibetanDay(date), pair: dayPair(date) }
    })
  }, [ym])
  const first = new Date(Date.UTC(ym.year, ym.month - 1, 1)).getUTCDay()
  const months = lang === 'th' ? MONTHS_TH : MONTHS_EN
  const now = todayIso()
  const sel = selected ? days[selected - 1] : undefined
  const own = (wd: number) => (!me ? '' : wd === me.days.best ? ' ★' : wd === me.days.good ? ' ☆' : wd === me.days.light ? ' ·' : '')
  const ownText = (wd: number) => (!me ? '' : wd === me.days.best ? w.reading.days.best : wd === me.days.good ? w.reading.days.good : wd === me.days.light ? w.reading.days.light : '')
  const selDay = sel && new Date(`${sel.iso}T00:00:00Z`).getUTCDay()
  return (
    <div className="calendar tb-cal">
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
      <p className="small muted">
        {c.help} {me && c.forYou(me.name || c.you)}
      </p>
      <div className="grid">
        {w.weekdayShort.map((d, i) => (
          <div key={d} className="wd" title={ownText(i) || undefined}>
            {d}
            {own(i)}
          </div>
        ))}
        {Array.from({ length: first }, (_, k) => (
          <div key={`x${k}`} />
        ))}
        {days.map((d) => {
          const p = d.pair.pair
          const word = w.days.pair[p].cell
          const tone = PAIR_POINTS[p] > 0 ? 'tb-good' : p === 'quiet' ? 'tb-quiet' : ''
          return (
            <button
              key={d.iso}
              className={['day', tone, selected === d.date.day && 'selected', d.iso === now && 'today', hook?.mark?.(d.iso)].filter(Boolean).join(' ')}
              onClick={() => {
                setSelected(d.date.day)
                hook?.onPick(d.iso)
              }}
            >
              <span className="date">{d.date.day}</span>
              {word && <span className={`plain-word${PAIR_POINTS[p] > 0 ? ' good' : ''}`}>{word}</span>}
              <span className="cal-term">{d.tibetan.day === 1 ? c.firstOf(d.tibetan.month) : d.tibetan.day}</span>
            </button>
          )
        })}
      </div>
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
