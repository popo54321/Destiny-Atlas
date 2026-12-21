// The panel a tapped day opens on the Calendar's month grid (ROADMAP J19): it slides up from the
// bottom of the screen and holds the day's traditional date in plain words (the chosen calendar
// first, then the others in the choice of what to see), the day's festivals, the Chinese almanac's
// words for the person when Bazi is in the choice, and the same reading the Today tab gives.
// Esc, the Close button, a tap outside or Android's back button (useBackCloses, J17) closes it.
import { useEffect, useMemo, useRef } from 'react'
import type { CultureId } from '../../arts/ids.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { tradMonth, type Said } from '../../calendar/month/dates.ts'
import type { DayFestival } from '../../calendar/month/festivals.ts'
import { MONTH_GRID_WORDS } from '../../calendar/month/words.ts'
import type { PlanDay } from '../../planner/month.ts'
import ChineseDay from '../../calendar/month/ChineseDay.tsx'
import { isoOf } from '../../core/time/index.ts'
import { useBackCloses } from '../../app/back.ts'
import { DayReading } from '../today/TodayPage.tsx'
import { CALENDAR_PAGE_WORDS } from './words.ts'
import { dayMonth, longDate } from './longDate.ts'

function Line({ s, lead }: { s: Said; lead?: string }) {
  return (
    <p className="mg-said">
      {lead && <b>{lead}: </b>}
      {s.text}
      {s.term && <span className="cal-term"> {s.term}</span>}
    </p>
  )
}

export default function DaySheet({ iso, culture, cultures, fests, plan, onClose }: {
  iso: string
  culture: CultureId
  cultures: CultureId[]
  fests: DayFestival[]
  plan?: PlanDay
  onClose: () => void
}) {
  const [lang] = useLang()
  const dw = pick(CALENDAR_PAGE_WORDS, lang)
  const mw = pick(MONTH_GRID_WORDS, lang)
  const box = useRef<HTMLElement>(null)
  useBackCloses(true, onClose)
  const [year, month, day] = iso.split('-').map(Number)
  const order = [culture, ...cultures.filter((c) => c !== culture)].join(',')
  const dates = useMemo(() => (order.split(',') as CultureId[]).map((c) => ({ c, d: tradMonth(c, year, month, lang)[day - 1] })), [order, year, month, day, lang])
  const when = longDate(iso, lang)
  // The page re-draws as the dots come in, so the latest Close is kept aside for the Esc key.
  const close = useRef(onClose)
  useEffect(() => {
    close.current = onClose
  })
  useEffect(() => {
    box.current?.focus()
  }, [iso])
  useEffect(() => {
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close.current()
    }
    document.addEventListener('keydown', esc)
    return () => document.removeEventListener('keydown', esc)
  }, [])
  const main = dates[0]?.d
  return (
    <div className="mg-sheet-wrap">
      <div className="mg-sheet-back" onClick={onClose} aria-hidden="true" />
      <section className="mg-sheet" role="dialog" aria-modal="true" aria-label={dw.yourDayWhen(when)} tabIndex={-1} ref={box}>
        <div className="mg-sheet-head">
          <h3>{when}</h3>
          <button className="btn secondary" onClick={onClose}>
            {dw.close}
          </button>
        </div>
        {main && (
          <section className="mg-sheet-part">
            <h4>{dw.datesTitle}</h4>
            <Line s={main.full} lead={mw.culture[culture]} />
            {main.notes.map((n) => (
              <Line key={n.text} s={n} />
            ))}
            {dates.slice(1).map(({ c, d }) => d && <Line key={c} s={d.full} lead={mw.culture[c]} />)}
          </section>
        )}
        {fests.length > 0 && (
          <section className="mg-sheet-part">
            <h4>{dw.festivalsTitle}</h4>
            <ul className="mg-fests">
              {fests.map((f) => (
                <li key={f.festival.id}>
                  <b>{f.festival.names[lang]}</b>
                  {f.end && isoOf(f.end) !== iso && ` (${dw.festivalUntil(dayMonth(isoOf(f.end), lang))})`}
                </li>
              ))}
            </ul>
            <p className="small">
              <a href="#festivals">{dw.festivalMore}</a>
            </p>
          </section>
        )}
        {plan && <ChineseDay d={plan} />}
        <section className="mg-sheet-part">
          <h4>{dw.yourDay}</h4>
          <DayReading iso={iso} />
        </section>
      </section>
    </div>
  )
}
