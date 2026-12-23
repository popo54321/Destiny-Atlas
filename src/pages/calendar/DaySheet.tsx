// The panel a tapped day opens on the Calendar's month grid (ROADMAP J19): it slides up from the
// bottom of the screen and holds the day's traditional date in plain words (the chosen calendar
// first, then the others in the choice of what to see), the day's festivals, the Chinese almanac's
// words for the person when Bazi is in the choice, and the same reading the Today tab gives.
// Its Close button, a tap outside and what closes every panel (useDialog.ts) close it.
// On a computer (ROADMAP J21, `beside`) it is drawn beside the month instead, as a plain part of
// the page: no dimmed page, focus stays on the grid, and the month's own Esc key closes it.
import { useMemo } from 'react'
import { dayMonth, longDate } from '../../i18n/dates.ts'
import type { CultureId } from '../../arts/ids.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { tradMonth, type Said } from '../../calendar/month/dates.ts'
import type { DayFestival } from '../../calendar/month/festivals.ts'
import { MONTH_GRID_WORDS } from '../../calendar/month/words.ts'
import type { PlanDay } from '../../planner/month.ts'
import ChineseDay from '../../calendar/month/ChineseDay.tsx'
import { firstTimeOf } from '../../sections/festivals/firstTime.ts'
import { nameOn } from '../../sections/festivals/upcoming.ts'
import { askFestival } from '../festivals/handoff.ts'
import { isoOf, ymdOf } from '../../core/time/index.ts'
import { useDialog } from '../../shared/sheet/useDialog.ts'
import { DayReading } from '../today/TodayPage.tsx'
import { CALENDAR_PAGE_WORDS } from './words.ts'
import { termLang } from '../../i18n/termLang.ts'

function Line({ s, lead }: { s: Said; lead?: string }) {
  const [lang] = useLang()
  return (
    <p className="mg-said">
      {lead && <b>{lead}: </b>}
      {s.text}
      {s.term && <span className="cal-term" lang={termLang(s.term, lang)}> {s.term}</span>}
    </p>
  )
}

export default function DaySheet({ iso, culture, cultures, fests, plan, onClose, beside = false }: {
  iso: string
  culture: CultureId
  cultures: CultureId[]
  fests: DayFestival[]
  plan?: PlanDay
  onClose: () => void
  /** Drawn beside the month on a computer, not over the page. */
  beside?: boolean
}) {
  const [lang] = useLang()
  const dw = pick(CALENDAR_PAGE_WORDS, lang)
  const mw = pick(MONTH_GRID_WORDS, lang)
  const panel = useDialog<HTMLElement>(!beside, onClose)
  const { year, month, day } = ymdOf(iso)
  const order = [culture, ...cultures.filter((c) => c !== culture)].join(',')
  const dates = useMemo(() => (order.split(',') as CultureId[]).map((c) => ({ c, d: tradMonth(c, year, month, lang)[day - 1] })), [order, year, month, day, lang])
  const when = longDate(iso, lang)
  const main = dates[0]?.d
  const body = (
    <>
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
                <a className="mg-fest" href="#festivals" onClick={() => askFestival({ id: f.festival.id, year: f.date.start.year })}>
                  {nameOn(f.festival, f.date, { year, month, day })[lang]}
                </a>
                {f.end && isoOf(f.end) !== iso && ` (${dw.festivalUntil(dayMonth(isoOf(f.end), lang))})`}
                <span className="mg-fest-tip small">{firstTimeOf(f.festival)[lang]}</span>
              </li>
            ))}
          </ul>
          <p className="small muted" data-no-ask>{dw.festivalMore}</p>
        </section>
      )}
      {plan && <ChineseDay d={plan} />}
      <section className="mg-sheet-part">
        <h4>{dw.yourDay}</h4>
        <DayReading iso={iso} askAll />
      </section>
    </>
  )
  if (beside)
    return (
      <section className="mg-sheet mg-beside-panel" data-ask aria-label={dw.yourDayWhen(when)}>
        {body}
      </section>
    )
  return (
    <div className="mg-sheet-wrap">
      <div className="mg-sheet-back" onClick={onClose} aria-hidden="true" />
      <section className="mg-sheet" data-ask role="dialog" aria-modal="true" aria-label={dw.yourDayWhen(when)} tabIndex={-1} ref={panel}>
        {body}
      </section>
    </div>
  )
}
