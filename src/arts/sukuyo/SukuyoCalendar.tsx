// Sukuyō's calendar on the Calendar tab: the person's own word for each day, and the day's station.
import { useMemo, useState } from 'react'
import MonthStep from '../../calendar/MonthStep.tsx'
import Tech from '../../calendar/Tech.tsx'
import { KEYS, useMonthState } from '../../core/store/index.ts'
import { daysInMonth, isoOf } from '../../core/time/index.ts'
import { todayIso } from '../../core/time/today.ts'
import NumberInput from '../../shared/NumberInput.tsx'
import { isUnfilled } from '../../people/people.ts'
import { useActivePerson } from '../../people/usePerson.ts'
import { MONTHS_EN, MONTHS_TH, longDate, yearIn } from '../../i18n/dates.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { thatDay } from '../../i18n/thatDay.ts'
import type { CalendarDayHook } from '../types.ts'
import { placePoints, stationUses } from './goodDays.ts'
import { spellNote, stationLabel, stationName } from './reading.ts'
import { STATIONS, birthStation, placeOf, spellOn, stationOn, type Place } from './sukuyo.ts'
import { SUKUYO_WORDS } from './words.ts'
import '../../calendar/calendar.css'
import './sukuyo.css'

const WEEK = { en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], th: ['อา.', 'จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.'] }

/** Only the birth date is needed, so the person is read without a chart. */
function useMe(you: string): { name: string; station: number } | null {
  const { person } = useActivePerson()
  return useMemo(() => {
    if (isUnfilled(person)) return null
    const [year, month, day] = person.form.date.split('-').map(Number)
    return year && month && day ? { name: person.form.name.trim() || you, station: birthStation({ year, month, day }).i } : null
  }, [person, you])
}

const feel = (p: Place) => {
  const n = placePoints(p, 'any', 'any')
  return n > 0 ? 'good' : n <= -1 && p !== '危' ? 'care' : ''
}

export default function SukuyoCalendar({ day: hook }: { day?: CalendarDayHook }) {
  const [lang] = useLang()
  const w = pick(SUKUYO_WORDS, lang)
  const c = w.calendar
  const [ym, setYm] = useMonthState(KEYS.sukuyoCalendar)
  const [selected, setSelected] = useState<number>()
  const me = useMe(c.you)
  const set = (p: Partial<typeof ym>) => {
    setYm(p)
    setSelected(undefined)
  }
  const ok = ym.year >= 1901 && ym.year <= 2099
  const days = useMemo(() => {
    if (!ok) return []
    return Array.from({ length: daysInMonth(ym.year, ym.month) }, (_, k) => {
      const date = { ...ym, day: k + 1 }
      return { date, iso: isoOf(date), station: stationOn(date).i, spell: !!spellOn(date) }
    })
  }, [ym, ok])
  const first = new Date(Date.UTC(ym.year, ym.month - 1, 1)).getUTCDay()
  const months = lang === 'th' ? MONTHS_TH : MONTHS_EN
  const now = todayIso()
  const sel = selected ? days[selected - 1] : undefined
  return (
    <div className="calendar sk-cal">
      <h2>
        {c.title} <span className="cn small muted">宿曜</span>
      </h2>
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
        {c.help} {me ? c.helpFor(me.name) : c.noPerson}
      </p>
      <div className="grid">
        {WEEK[lang].map((d) => (
          <div key={d} className="wd">
            {d}
          </div>
        ))}
        {Array.from({ length: first }, (_, k) => (
          <div key={`x${k}`} />
        ))}
        {days.map((d) => {
          const place = me && placeOf(me.station, d.station)
          const tone = place ? feel(place) : ''
          const cls = ['day', tone && `sk-${tone}`, d.spell && 'sk-spell', selected === d.date.day && 'selected', d.iso === now && 'today', hook?.mark?.(d.iso)]
          return (
            <button
              key={d.iso}
              className={cls.filter(Boolean).join(' ')}
              onClick={() => {
                setSelected(d.date.day)
                hook?.onPick(d.iso)
              }}
            >
              <span className="date">{d.date.day}</span>
              {place && <span className="plain-word">{w.day[place].word}</span>}
              <span className="cal-term">
                {stationName(d.station, lang)} {STATIONS[d.station]}
              </span>
            </button>
          )
        })}
      </div>
      {sel && <DayDetail d={sel} me={me} />}
      {sel && hook?.panel(sel.iso)}
    </div>
  )
}

function DayDetail({ d, me }: { d: { date: { year: number; month: number; day: number }; iso: string; station: number }; me: { name: string; station: number } | null }) {
  const [lang] = useLang()
  const w = pick(SUKUYO_WORDS, lang)
  const c = w.calendar
  const uses = stationUses(d.station)
  const words = (xs: string[]) => w.list(xs.map((x) => w.purpose[x]))
  const place = me && placeOf(me.station, d.station)
  const spell = spellNote(d.date, lang)
  return (
    <section className="detail">
      <h3>{longDate(d.date, lang)}</h3>
      {place && (
        <p className="personal">
          <b>{c.forYou}</b> {/* The words speak of today; here they speak of the day that was tapped. */}
          {thatDay(w.day[place].text)}
        </p>
      )}
      <p>
        <b>{c.station}:</b> {stationLabel(d.station, lang)}
      </p>
      {uses.good.length > 0 && (
        <p>
          <b>{c.goodFor}:</b> {words(uses.good)}
        </p>
      )}
      {uses.bad.length > 0 && (
        <p>
          <b>{c.notFor}:</b> {words(uses.bad)}
        </p>
      )}
      {spell && (
        <p>
          <b>{c.spell}:</b> {spell.text} <span className="muted">{spell.more}</span>
        </p>
      )}
      {STATIONS[d.station] === '鬼' && <p className="small muted">{c.twenty8}</p>}
      {place && (
        <Tech art={c.art}>
          <p>
            三九の秘法: {STATIONS[me.station]} → {STATIONS[d.station]} {place}
          </p>
        </Tech>
      )}
    </section>
  )
}
