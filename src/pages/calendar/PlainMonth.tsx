// The Calendar tab's month (ROADMAP J15, rebuilt as a month grid in J19): a seven-column month for
// the person in the header, weeks from Sunday. Each day shows its date, the date in the chosen
// tradition's own calendar in small type, a dot for a good or hard day and a festival's name.
// Tapping a day opens a panel with the day's reading and the traditional date in plain words.
// Everything follows the app-wide choice of what to see (J16).
import { useMemo, useState } from 'react'
import type { ArtId, CultureId } from '../../arts/ids.ts'
import { ART_BASE } from '../../arts/base.ts'
import { usePerson } from '../../people/usePerson.ts'
import { pick, tr, useLang, type Lang } from '../../i18n/lang.ts'
import { useLens } from '../../shared/lens/lens.ts'
import { officerTone } from '../../calendar/plainDay.ts'
import { bestDays, monthPlan, type PlanDay } from '../../planner/month.ts'
import { BestDays, HowItWorks, type HeadOf } from '../../planner/MonthGrid.tsx'
import { PLANNER_WORDS } from '../../planner/words.ts'
import { shiftMonth as shift, thisMonth, todayIso } from '../../calendar/monthShift.ts'
import { tradMonth, type TradDay } from '../../calendar/month/dates.ts'
import { festivalCultures, monthFestivals, shortName, type DayFestival } from '../../calendar/month/festivals.ts'
import { dotOf, type Dot } from '../../calendar/month/choice.ts'
import { MONTH_GRID_WORDS } from '../../calendar/month/words.ts'
import { AGREE_WORDS } from '../../core/agree/index.ts'
import { daysInMonth, isoOf } from '../../core/time/index.ts'
import { CALENDAR_PAGE_WORDS } from './words.ts'
import DaySheet from './DaySheet.tsx'
import { dayMonth } from './longDate.ts'
import './month.css'

export interface PlainMonthProps {
  /** Each day's result for the dots: undefined while it is still being worked out. */
  head?: HeadOf
  /** Whose dates are shown, and the cultures the "Dates from" choice offers. */
  culture: CultureId
  cultures: CultureId[]
  setCulture: (c: CultureId) => void
  /** The arts behind the dots: one, or several combined. */
  dotArts: ArtId[]
}

export default function PlainMonth({ head, culture, cultures, setCulture, dotArts }: PlainMonthProps) {
  const [lang] = useLang()
  const w = pick(PLANNER_WORDS, lang)
  const dw = pick(CALENDAR_PAGE_WORDS, lang)
  const mw = pick(MONTH_GRID_WORDS, lang)
  const who = usePerson()
  const lens = useLens()
  // Which month is open is page state only: it opens on this month every time.
  const [ym, setYm] = useState(thisMonth)
  const [open, setOpen] = useState<string | null>(null)
  const views = who?.views ?? null
  // The Chinese almanac's day words and clashes, only when Bazi is in the choice (J16).
  const chinese = lens.has('bazi')
  const plan = useMemo(() => (views && chinese ? monthPlan(ym.year, ym.month, views) : []), [views, chinese, ym.year, ym.month])
  const best = useMemo(() => bestDays(plan, (o) => officerTone(o) !== 'bad'), [plan])
  const trad = useMemo(() => tradMonth(culture, ym.year, ym.month, lang), [culture, ym.year, ym.month, lang])
  const fests = useMemo(() => monthFestivals(ym.year, ym.month, festivalCultures(culture, cultures)), [culture, cultures, ym.year, ym.month])
  const now = thisMonth()
  const years = Array.from({ length: 11 }, (_, k) => now.year - 1 + k)
  if (!who) return <p className="card small">{w.noPerson}</p>
  const n = daysInMonth(ym.year, ym.month)
  const isos = Array.from({ length: n }, (_, k) => isoOf({ year: ym.year, month: ym.month, day: k + 1 }))
  const lead = new Date(Date.UTC(ym.year, ym.month - 1, 1)).getUTCDay()
  const today = todayIso()
  const heads = isos.map((iso) => head?.(iso))
  const goodDays = isos.filter((_, k) => dotOf(heads[k]) === 'good').slice(0, 5)
  const allIn = heads.every((h) => h !== undefined)
  const dotSource = dotArts.length > 1 ? dw.dotsAll : dotArts.length ? dw.dotsFrom(tr(ART_BASE[dotArts[0]].names.short, lang)) : ''
  const shown = open && open.startsWith(isos[0].slice(0, 8)) ? open : null
  return (
    <section className="plan-month mg-month">
      <h3>{w.title(w.months[ym.month - 1], ym.year)}</h3>
      <p className="small muted">{dw.monthIntro(who.name, mw.smallDate[culture])}</p>
      <div className="plan-nav">
        <button className="btn secondary" onClick={() => setYm(shift(ym, -1))} aria-label={w.prevMonth}>
          ‹ {w.prevMonth}
        </button>
        <select value={ym.month} onChange={(e) => setYm({ ...ym, month: Number(e.target.value) })} aria-label={w.months[ym.month - 1]}>
          {w.months.map((m, k) => (
            <option key={m} value={k + 1}>{m}</option>
          ))}
        </select>
        <select value={ym.year} onChange={(e) => setYm({ ...ym, year: Number(e.target.value) })} aria-label={String(ym.year)}>
          {(years.includes(ym.year) ? years : [...years, ym.year].sort((a, b) => a - b)).map((y) => (
            <option key={y} value={y}>{lang === 'th' ? y + 543 : y}</option>
          ))}
        </select>
        <button className="btn secondary" onClick={() => setYm(shift(ym, 1))} aria-label={w.nextMonth}>
          {w.nextMonth} ›
        </button>
        {(ym.year !== now.year || ym.month !== now.month) && (
          <button className="btn secondary" onClick={() => setYm(now)}>
            {w.thisMonth}
          </button>
        )}
      </div>
      {cultures.length > 1 && (
        <div className="mg-from" role="group" aria-label={dw.datesFrom}>
          <span className="small muted">{dw.datesFrom}</span>
          {cultures.map((c) => (
            <button key={c} className={`person-chip${c === culture ? ' active' : ''}`} aria-pressed={c === culture} onClick={() => setCulture(c)}>
              {mw.culture[c]}
            </button>
          ))}
        </div>
      )}
      <div className="mg-grid">
        {w.weekdays.map((d, k) => (
          <div key={d} className={`mg-wdh${k === 0 ? ' sun' : ''}`} aria-hidden="true">{d}</div>
        ))}
        {Array.from({ length: lead }, (_, k) => <div key={`x${k}`} className="mg-blank" aria-hidden="true" />)}
        {isos.map((iso, k) => (
          <Cell
            key={iso}
            iso={iso}
            weekday={(lead + k) % 7}
            trad={trad[k]}
            fests={fests.get(iso) ?? []}
            dot={dotOf(heads[k])}
            plan={plan[k]}
            today={iso === today}
            selected={iso === shown}
            lang={lang}
            onOpen={() => setOpen(iso)}
          />
        ))}
      </div>
      <p className="small muted mg-legend">
        {dw.legend} {dotSource}
        {chinese && ` ${dw.legendClash}`}
      </p>
      {chinese ? (
        <BestDays days={best} lang={lang} monthName={w.months[ym.month - 1]} />
      ) : (
        allIn && (
          <section className="plan-best">
            <h4>{w.best}</h4>
            {goodDays.length ? (
              <ul>
                {goodDays.map((iso) => (
                  <li key={iso}>
                    <button className="mg-link" onClick={() => setOpen(iso)}>
                      {w.weekdays[new Date(`${iso}T00:00:00Z`).getUTCDay()]} {dayMonth(iso, lang)}
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="small muted">{dw.noGood}</p>
            )}
          </section>
        )
      )}
      {chinese && <HowItWorks lang={lang} />}
      {shown && (
        <DaySheet
          iso={shown}
          culture={culture}
          cultures={cultures}
          fests={fests.get(shown) ?? []}
          plan={plan.find((d) => d.iso === shown)}
          onClose={() => setOpen(null)}
        />
      )}
    </section>
  )
}

function Cell({ iso, weekday, trad, fests, dot, plan, today, selected, lang, onOpen }: {
  iso: string
  weekday: number
  trad?: TradDay
  fests: DayFestival[]
  dot?: Dot
  plan?: PlanDay
  today: boolean
  selected: boolean
  lang: Lang
  onOpen: () => void
}) {
  const dw = pick(CALENDAR_PAGE_WORDS, lang)
  const verdict = pick(AGREE_WORDS, lang).verdict
  const day = Number(iso.slice(8))
  const starting = fests.filter((f) => f.starts)
  const label = starting.length ? shortName(starting[0].festival, lang) : trad?.label
  const clash = !!plan?.links.some((l) => l.kind === 'clash')
  const said = [
    dayMonth(iso, lang),
    today ? dw.today : '',
    trad?.full.text ?? '',
    ...fests.map((f) => f.festival.names[lang]),
    dot ? verdict[dot === 'bad' ? 'avoid' : dot] : '',
    clash ? dw.clashMark : '',
  ].filter(Boolean)
  const cls = ['mg-day', weekday === 0 ? 'sun' : '', today ? 'today' : '', selected ? 'selected' : '', trad?.mark ? `mark-${trad.mark}` : ''].filter(Boolean).join(' ')
  return (
    <button className={cls} onClick={onOpen} aria-label={said.join(', ')} title={said.slice(1).join(' · ')}>
      {clash && <span className="mg-clash" aria-hidden="true" />}
      {dot && <span className={`mg-dot ${dot}`} aria-hidden="true" />}
      <span className="mg-num">{day}</span>
      {trad && <span className="mg-trad">{trad.short}</span>}
      {label && (
        <span className={`mg-label${starting.length ? ' fest' : ''}`}>
          {label}
          {starting.length > 1 && ` +${starting.length - 1}`}
        </span>
      )}
    </button>
  )
}
