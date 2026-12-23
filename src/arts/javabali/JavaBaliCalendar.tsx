// The Java and Bali calendar on the Calendar tab, one tab for each island. Java marks the days a village count
// favours for opening a business; Bali has the moon of its printed calendar and the person's own count. Their own
// return is marked, and a slower day never is.
import { useMemo, useState } from 'react'
import MonthStep from '../../calendar/MonthStep.tsx'
import { marketOf, valueOf } from '../../core/javabali/cycle.ts'
import { baliMoon } from '../../core/javabali/moon.ts'
import { dayNumber } from '../../core/lunisolar/index.ts'
import { KEYS, useMonthState } from '../../core/store/index.ts'
import { daysInMonth, isoOf, type YMD } from '../../core/time/index.ts'
import { todayIso } from '../../core/time/today.ts'
import NumberInput from '../../shared/NumberInput.tsx'
import { MONTHS_EN, MONTHS_TH, longDate, yearIn } from '../../i18n/dates.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { usePerson } from '../../people/usePerson.ts'
import type { CalendarDayHook } from '../types.ts'
import { daysOf, inRange } from './birth.ts'
import { WEEKDAY_SHORT, dayName, marketName, moonLabel, moonLine, weekLine } from './calendarWords.ts'
import IslandTabs from './IslandTabs.tsx'
import { openingOn, stepOn } from './javabali.ts'
import { useIsland } from './useIsland.ts'
import { JAVABALI_WORDS } from './words.ts'
import '../../calendar/calendar.css'
import './javabali.css'

const num = (d: YMD) => dayNumber(d.year, d.month, d.day)

export default function JavaBaliCalendar({ day: hook }: { day?: CalendarDayHook }) {
  const [lang] = useLang()
  const w = pick(JAVABALI_WORDS, lang)
  const c = w.calendar
  const [ym, setYm] = useMonthState(KEYS.javaBaliCalendar)
  const [selected, setSelected] = useState<number>()
  const [island, setIsland] = useIsland()
  const who = usePerson()
  const birth = who?.chart ? (daysOf(who.chart)?.[island].day ?? null) : null
  const set = (p: Partial<typeof ym>) => {
    setYm(p)
    setSelected(undefined)
  }
  const ok = inRange(ym.year)
  const days = useMemo<YMD[]>(() => (inRange(ym.year) ? Array.from({ length: daysInMonth(ym.year, ym.month) }, (_, k) => ({ year: ym.year, month: ym.month, day: k + 1 })) : []), [ym])
  /** The day of their own coming round: every 35 days in Java, every 210 in Bali. */
  const returns = (d: YMD) => !!birth && num(d) > num(birth) && (num(d) - num(birth)) % (island === 'java' ? 35 : 210) === 0
  const first = new Date(Date.UTC(ym.year, ym.month - 1, 1)).getUTCDay()
  const months = lang === 'th' ? MONTHS_TH : MONTHS_EN
  const now = todayIso()
  const sel = selected ? days[selected - 1] : undefined
  const moon = sel && baliMoon(sel)
  const opening = sel && openingOn(sel)
  const step = sel && birth && island === 'bali' ? w.step[stepOn(birth, sel)] : null
  /** One short word in a square: the person's day first, then what the island marks. */
  const word = (d: YMD) => {
    if (returns(d)) return c.yourDayCell
    if (island === 'java') return openingOn(d) === 'another' ? '' : c.opening.cell
    const m = baliMoon(d)?.moon
    return m ? moonLabel(m, lang) : ''
  }
  return (
    <div className="calendar jb-cal">
      <h2>{c.title}</h2>
      <IslandTabs island={island} onPick={setIsland} />
      <MonthStep year={ym.year} month={ym.month} onChange={set} />
      <div className="controls">
        <label>
          {c.year} <NumberInput value={yearIn(ym.year, lang)} min={yearIn(1800, lang)} max={yearIn(2199, lang)} size={6} onValue={(y) => set({ year: y - yearIn(0, lang) })} />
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
      <p className="small muted">{c.top[island]}</p>
      <div className="grid">
        {WEEKDAY_SHORT[lang].map((d) => (
          <div key={d} className="wd">
            {d}
          </div>
        ))}
        {Array.from({ length: first }, (_, k) => (
          <div key={`x${k}`} />
        ))}
        {days.map((d) => {
          const iso = isoOf(d)
          const said = word(d)
          return (
            <button
              key={iso}
              className={['day', returns(d) && 'jb-own', selected === d.day && 'selected', iso === now && 'today', hook?.mark?.(iso)].filter(Boolean).join(' ')}
              onClick={() => {
                setSelected(d.day)
                hook?.onPick(iso)
              }}
            >
              <span className="date">{d.day}</span>
              <span className="cal-term">{marketName(d, island, lang)}</span>
              {said && <span className="plain-word jb-word">{said}</span>}
            </button>
          )
        })}
      </div>
      {ok && island === 'bali' && days.length > 0 && !baliMoon(days[14]) && <p className="small muted">{c.moonRange}</p>}
      {sel && opening && (
        <section className="detail">
          <h3>{longDate(sel, lang)}</h3>
          <p>
            <b>{w.island[island]}:</b> {dayName(sel, island, lang)}
          </p>
          {returns(sel) && <p>{c.yourDay}</p>}
          {island === 'java' ? (
            <>
              <p>
                <b>{c.opening.label}:</b> {c.opening[opening === 'another' ? 'another' : opening === 'luck' ? 'best' : 'good']}
              </p>
              <p>
                <b>{c.colour}:</b> {w.colour[marketOf(sel)]}
              </p>
            </>
          ) : (
            <>
              {step ? (
                <p>
                  <b>{c.count}:</b> {step.head}{lang === 'th' ? ' ' : '. '}{step.say} {w.reading.count.usual}
                </p>
              ) : (
                !birth && <p>{c.noPerson}</p>
              )}
              {moon && (
                <p>
                  <b>{c.moon}:</b> {moonLine(moon, lang)}
                </p>
              )}
              <p>
                <b>{c.week}:</b> {weekLine(sel, lang)}
              </p>
            </>
          )}
          <p className="small muted">
            {c.number}: {valueOf(sel)}
          </p>
        </section>
      )}
      {sel && hook?.panel(isoOf(sel))}
    </div>
  )
}
