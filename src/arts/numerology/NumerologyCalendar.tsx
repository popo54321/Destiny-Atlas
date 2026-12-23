import { useMemo, useState } from 'react'
import MonthStep from '../../calendar/MonthStep.tsx'
import { KEYS, useMonthState } from '../../core/store/index.ts'
import NumberInput from '../../shared/NumberInput.tsx'
import { useActivePerson } from '../../people/usePerson.ts'
import { isUnfilled } from '../../people/people.ts'
import { ageOn, cycleAt, cycleLabel, dateNumbers, label, personalMonth, personalYear, single, universalMonth, universalYear, type DateNumbers, type YMD } from './numerology.ts'
import { numerologyMonth, type NumDay } from './calendarDays.ts'
import { yearIn, SHORT_DAYS_EN } from '../../i18n/dates.ts'
import { pick, tr, useLang } from '../../i18n/lang.ts'
import { NUMEROLOGY_WORDS, type NumerologyWords } from './words.ts'
import { NU_CAL } from './plainCalendar.ts'
import '../../calendar/calendar.css'
import './numerology.css'
import type { CalendarDayHook } from '../types.ts'
import { isoOf, weekdayOf } from '../../core/time/index.ts'

const WEEK = { en: SHORT_DAYS_EN, th: ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'] }

interface Me {
  name: string
  birth: YMD
  date: DateNumbers
}

/** Numerology needs only the birth date, so it reads the person without a chart. */
function useMe(): Me | null {
  const { person: me } = useActivePerson()
  return useMemo(() => {
    if (isUnfilled(me)) return null
    const [year, month, day] = me.form.date.split('-').map(Number)
    if (!year || !month || !day) return null
    const birth = { year, month, day }
    return { name: me.form.name.trim() || pick(NU_CAL).you, birth, date: dateNumbers(birth) }
  }, [me])
}

export default function NumerologyCalendar({ day: hook }: { day?: CalendarDayHook }) {
  const [ym, setYm] = useMonthState(KEYS.numerologyCalendar)
  const [selected, setSelected] = useState<number>()
  const me = useMe()
  const [lang] = useLang()
  const w = pick(NUMEROLOGY_WORDS, lang)
  const pc = NU_CAL[lang]
  const MONTHS = w.months
  const set = (p: Partial<typeof ym>) => {
    setYm(p)
    setSelected(undefined)
  }
  const ok = ym.year >= 1 && ym.year <= 9999
  const days = useMemo(() => (ok ? numerologyMonth(ym.year, ym.month, me ?? undefined) : []), [ym, ok, me])
  const first = ok ? weekdayOf({ ...ym, day: 1 }) : 0
  const [today] = useState(() => new Date())
  const isToday = (d: YMD) => d.year === today.getFullYear() && d.month === today.getMonth() + 1 && d.day === today.getDate()
  const sel = selected ? days[selected - 1] : undefined
  const py = me ? personalYear(me.birth, ym.year) : undefined
  const pm = me ? personalMonth(me.birth, ym.year, ym.month) : undefined

  return (
    <div className="calendar nu-cal">
      <h2>{pick(NU_CAL).numerologyCalendar}</h2>
      <MonthStep year={ym.year} month={ym.month} onChange={set} />
      <div className="controls">
        <label>
          {pick(NU_CAL).year} <NumberInput value={yearIn(ym.year, lang)} min={yearIn(1800, lang)} max={yearIn(2200, lang)} size={6} onValue={(y) => set({ year: y - yearIn(0, lang) })} />
        </label>
        <label>
          {pick(NU_CAL).month}
          <select value={ym.month} onChange={(e) => set({ month: Number(e.target.value) })}>
            {MONTHS.map((m, k) => (
              <option key={m} value={k + 1}>
                {m}
              </option>
            ))}
          </select>
        </label>
      </div>
      {ok && (
        <p className="small">
          {pick(NU_CAL).isAUniversalYear(ym.year, cycleLabel(universalYear(ym.year)), MONTHS[ym.month - 1], cycleLabel(universalMonth(ym.year, ym.month)))}
          {me && py && pm && (
            <>
              {' '}
              {pick(NU_CAL).forLifePathPersonal(me.name, label(me.date.lifePath))} <b>{cycleLabel(py)}</b>
              {pick(NU_CAL).personalMonth(w.yearThemeLc(py.value))}
              <b>{cycleLabel(pm)}</b>
              {tr({ en: `, ${w.personalMonth[pm.value]}.`, th: ` เหมาะจะ${w.personalMonth[pm.value]}` })}
            </>
          )}
        </p>
      )}
      <p className="small muted">
        {pick(NU_CAL).eachDayShowsIts}{' '}
        {me
          ? pick(NU_CAL).personalDayHelp(me.name)
          : pick(NU_CAL).choosePerson}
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
        {days.map((d) => (
          <button key={d.date.day} className={`day nu-day feel-${d.feel}${selected === d.date.day ? ' selected' : ''}${isToday(d.date) ? ' today' : ''}${hook?.mark?.(isoOf(d.date)) ? ` ${hook.mark(isoOf(d.date))}` : ''}`} onClick={() => { setSelected(d.date.day); hook?.onPick(isoOf(d.date)) }}>
            <span className="date">{d.date.day}</span>
            {d.pd && <span className="nu-pd" title={pc.personal}>{d.pd.value}</span>}
            <span className="plain-word">{pc.short[(d.pd ?? d.ud).value]}</span>
            <span className="nu-ud cal-term" title={pc.everyone}>U {d.ud.value}</span>
            {(d.pd?.master || d.ud.master) && <span className="nu-badge gold">{d.pd?.master ?? d.ud.master}</span>}
          </button>
        ))}
      </div>
      {sel && <DayDetail d={sel} me={me} w={w} />}
      {sel && hook?.panel(isoOf(sel.date))}
    </div>
  )
}

export function DayDetail({ d, me, w }: { d: NumDay; me: Me | null; w: NumerologyWords }) {
  const u = w.daySuits[d.ud.value]
  const MONTHS = w.months
  const ch = me ? me.date.challenges[cycleAt(me.date.challenges, ageOn(me.birth, d.date))].number.value : 0
  return (
    <section className="detail">
      <h3>
        {d.date.day} {MONTHS[d.date.month - 1]} {yearIn(d.date.year)}
      </h3>
      <p>
        <b>{pick(NU_CAL).forEveryone}</b> {pick(NU_CAL).generalMood(u.suits)}{' '}
        <span className="cal-term">{pick(NU_CAL).universalDay(cycleLabel(d.ud))} ({w.theme[d.ud.value]})</span>
      </p>
      {me && d.pd && (
        <>
          <p className="personal">
            <b>{pick(NU_CAL).for(me.name)}</b>
            {pick(NU_CAL).goodForLessGood(w.theme[d.pd.value], w.daySuits[d.pd.value].suits, w.daySuits[d.pd.value].avoid)}{' '}
            <span className="cal-term">{pick(NU_CAL).personalDay(cycleLabel(d.pd))}</span>
            {d.pd.master && pick(NU_CAL).passesMaster(d.pd.master)}
          </p>
          {d.feel === 'mine' && <p className="good-text">
              {pick(NU_CAL).lifePathDay(single(me.date.lifePath.value))}
            </p>}
          {d.feel === 'good' && <p className="good-text">{pick(NU_CAL).sameFamilyDay}</p>}
          {d.feel === 'test' && <p className="bad-text">
              {pick(NU_CAL).challengeDay(ch, w.challenge[ch])}
            </p>}
        </>
      )}
    </section>
  )
}
