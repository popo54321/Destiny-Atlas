// The Java and Bali calendar on the Calendar tab, one tab for each island. Java marks the days a village count
// favours for opening a business; Bali has the moon of its printed calendar and the person's own count. Their own
// return is marked, and a slower day never is.
import { useMemo } from 'react'
import { MonthControls, MonthGrid } from '../../calendar/MonthCalendar.tsx'
import { useCalendarMonth } from '../../calendar/useCalendarMonth.ts'
import { marketOf, valueOf } from '../../core/javabali/cycle.ts'
import { baliMoon } from '../../core/javabali/moon.ts'
import { dayNumber } from '../../core/lunisolar/index.ts'
import { KEYS } from '../../core/store/index.ts'
import { daysInMonth, isoOf, type YMD } from '../../core/time/index.ts'
import { longDate } from '../../i18n/dates.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { usePerson } from '../../people/usePerson.ts'
import type { CalendarDayHook } from '../types.ts'
import { daysOf, inRange } from './birth.ts'
import { dayName, marketName, moonLabel, moonLine, weekLine } from './calendarWords.ts'
import IslandTabs from './IslandTabs.tsx'
import { openingOn, stepOn } from './javabali.ts'
import { useIsland } from './useIsland.ts'
import { JAVABALI_WORDS } from './words.ts'
import './javabali.css'

const num = (d: YMD) => dayNumber(d.year, d.month, d.day)

export default function JavaBaliCalendar({ day: hook }: { day?: CalendarDayHook }) {
  const [lang] = useLang()
  const w = pick(JAVABALI_WORDS, lang)
  const c = w.calendar
  const { ym, setMonth, selected, select } = useCalendarMonth(KEYS.javaBaliCalendar)
  const [island, setIsland] = useIsland()
  const who = usePerson()
  const birth = who?.chart ? (daysOf(who.chart)?.[island].day ?? null) : null
  const ok = inRange(ym.year)
  const days = useMemo<YMD[]>(() => (inRange(ym.year) ? Array.from({ length: daysInMonth(ym.year, ym.month) }, (_, k) => ({ year: ym.year, month: ym.month, day: k + 1 })) : []), [ym])
  /** The day of their own coming round: every 35 days in Java, every 210 in Bali. */
  const returns = (d: YMD) => !!birth && num(d) > num(birth) && (num(d) - num(birth)) % (island === 'java' ? 35 : 210) === 0
  const sel = days.find((d) => isoOf(d) === selected)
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
      <MonthControls {...ym} onChange={setMonth} max={2199} />
      {!ok && <p className="error">{c.range}</p>}
      <p className="small muted">{c.top[island]}</p>
      <MonthGrid
        days={days}
        iso={isoOf}
        selected={selected}
        onSelect={select}
        hook={hook}
        cell={(d) => {
          const said = word(d)
          return {
            classes: [returns(d) && 'jb-own'],
            children: (
              <>
                <span className="cal-term">{marketName(d, island, lang)}</span>
                {said && <span className="plain-word jb-word">{said}</span>}
              </>
            ),
          }
        }}
      />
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
