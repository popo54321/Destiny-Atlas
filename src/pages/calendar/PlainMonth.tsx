// The Calendar tab's month (ROADMAP J15, rebuilt as a month grid in J19): a seven-column month for
// the person in the header, weeks from Sunday. Each day shows its date, the date in the chosen
// tradition's own calendar in small type, a dot for a good or hard day and a festival's name.
// Tapping a day opens a panel with the day's reading and the traditional date in plain words.
// Everything follows the app-wide choice of what to see (J16). On a computer (ROADMAP J21) the
// day's panel sits beside the month instead of over it, today's day opens there at the start, and
// the arrow keys move from day to day (Esc closes the day). The arrow keys work on any screen.
import { personLabel } from '../../people/people.ts'
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import type { ArtId, CultureId } from '../../arts/ids.ts'
import { ART_BASE } from '../../arts/base.ts'
import { LuckyDays } from '../../arts/japaneseDays.tsx'
import { usePerson } from '../../people/usePerson.ts'
import { pick, tr, useLang, type Lang } from '../../i18n/lang.ts'
import { useFollowed } from '../../shared/lens/customs.ts'
import { datesInSteps } from '../../sections/festivals/dates.ts'
import { kindOf } from '../../sections/festivals/upcoming.ts'
import { useTold } from '../../sections/festivals/useTold.ts'
import { useInSteps } from '../../shared/useInSteps.ts'
import { toldWith } from '../../systems/regions.ts'
import { useLens } from '../../shared/lens/lens.ts'
import { monthPlanInSteps, type PlanDay } from '../../planner/month.ts'
import { HowItWorks, type HeadOf } from '../../planner/MonthGrid.tsx'
import { themeOf } from '../../planner/theme.ts'
import { PLANNER_WORDS } from '../../planner/words.ts'
import { shiftMonth as shift, thisMonth, todayIso } from '../../core/time/index.ts'
import { gridKey, tradMonth, type TradDay } from '../../calendar/month/dates.ts'
import { festivalCultures, monthFestivals, shortName, type DayFestival } from '../../calendar/month/festivals.ts'
import { dotOf, type Dot } from '../../calendar/month/choice.ts'
import { MONTH_GRID_WORDS } from '../../calendar/month/words.ts'
import { AGREE_WORDS } from '../../core/agree/index.ts'
import { daysInMonth, isoOf } from '../../core/time/index.ts'
import { CALENDAR_PAGE_WORDS } from './words.ts'
import DaySheet from './DaySheet.tsx'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { dayMonth } from './longDate.ts'
import { stepDay } from './dayKeys.ts'
import { currentLayout, useLayout } from '../../app/layout.ts'
import { openPanels } from '../../app/back.ts'
import './month.css'
import { yearIn } from '../../i18n/years.ts'
import { monthYear } from '../../i18n/dates.ts'

/** What a month shows of the days' own words while they are still being worked out. */
const NOT_YET = { plan: [] as PlanDay[], fests: new Map<string, DayFestival[]>() }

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
  const beside = useLayout() === 'computer'
  // On a computer the panel beside the month starts on today.
  const [open, setOpen] = useState<string | null>(() => (currentLayout() === 'computer' ? todayIso() : null))
  const box = useRef<HTMLElement>(null)
  // The day to give the keyboard's focus once the page has drawn it (after an arrow key or Esc).
  const focusDay = useRef<string | null>(null)
  useEffect(() => {
    const iso = focusDay.current
    if (!iso) return
    const cell = box.current?.querySelector<HTMLElement>(`[data-iso="${iso}"]`)
    if (cell) {
      focusDay.current = null
      cell.focus()
    }
  })
  const views = who?.views ?? null
  // The Chinese almanac's day words and clashes, only when Bazi is in the choice (J16).
  const chinese = lens.has('bazi')
  // The peoples followed for their customs bring their festivals, once their file is here (J100).
  const followed = useFollowed()
  const { festivals } = useTold()
  // The dates show at once; the clashes and festivals follow, as the dots do.
  const work = useMemo(
    () =>
      function* () {
        const plan = views && chinese ? yield* monthPlanInSteps(ym.year, ym.month, views) : []
        const told = festivalCultures(culture, [...cultures, ...followed])
        yield* datesInSteps(festivals.filter((f) => kindOf(f) !== 'monthly' && toldWith(f).some((o) => told.includes(o))), [ym.year - 1, ym.year])
        return { plan, fests: monthFestivals(ym.year, ym.month, told, festivals) }
      },
    [views, chinese, culture, cultures, followed, festivals, ym.year, ym.month],
  )
  const read = useInSteps(work, true)
  const { plan, fests } = read ?? NOT_YET
  const trad = useMemo(() => tradMonth(culture, ym.year, ym.month, lang), [culture, ym.year, ym.month, lang])
  const key = gridKey(culture, trad, lang)
  const now = thisMonth()
  const years = Array.from({ length: 11 }, (_, k) => now.year - 1 + k)
  const forWhom = who ? personLabel(who.person, who.index, lang) : dw.everyone
  const n = daysInMonth(ym.year, ym.month)
  const isos = Array.from({ length: n }, (_, k) => isoOf({ year: ym.year, month: ym.month, day: k + 1 }))
  const lead = new Date(Date.UTC(ym.year, ym.month - 1, 1)).getUTCDay()
  const today = todayIso()
  const heads = isos.map((iso) => head?.(iso))
  /** The month's best days: the strongest of the green dots above them, so the two can never disagree (J110). */
  const goodDays = isos
    .flatMap((iso, k) => (dotOf(heads[k]) === 'good' ? [{ iso, plan: plan[k], score: heads[k]!.score }] : []))
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .sort((a, b) => a.iso.localeCompare(b.iso))
  const allIn = heads.every((h) => h !== undefined)
  /** The arts read name the days and mark none (ArtDay.noView), so there are no dots to explain. */
  const silent = allIn && heads.every((h) => h?.verdict === null)
  const dotSource = dotArts.length > 1 ? dw.dotsAll : dotArts.length ? dw.dotsFrom(tr(ART_BASE[dotArts[0]].names.short, lang), !!who) : ''
  /** Each day in words: for its button's name, and for "Ask AI" in place of the grid. */
  const said = isos.map((iso, k) => saidOf({ iso, trad: trad[k], fests: fests.get(iso) ?? [], dot: dotOf(heads[k]), plan: plan[k], today: iso === today, lang }))
  const shown = open && open.startsWith(isos[0].slice(0, 8)) ? open : null
  /** An arrow key on a day: move to the next day, week, or into the month before or after. */
  const onArrow = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
    const from = (e.target as HTMLElement).closest<HTMLElement>('[data-iso]')?.dataset.iso
    const to = from ? stepDay(from, e.key) : null
    if (!to) return
    e.preventDefault()
    const [y, m] = to.split('-').map(Number)
    if (beside) setOpen(to)
    const cell = box.current?.querySelector<HTMLElement>(`[data-iso="${to}"]`)
    if (cell) cell.focus()
    else {
      // Another month: it draws first, then its day takes the focus.
      focusDay.current = to
      setYm({ year: y, month: m })
    }
  }
  /** Closes the day beside the month and puts the focus back on its cell. */
  const closeBeside = () => {
    if (shown) focusDay.current = shown
    setOpen(null)
  }
  const onEsc = (e: KeyboardEvent<HTMLElement>) => {
    // A panel over the page (the "Adjust" panel inside the day, the header's panels) closes first.
    if (e.key !== 'Escape' || !beside || !shown || openPanels() > 0) return
    e.preventDefault()
    closeBeside()
  }
  const title = who ? w.title(w.months[ym.month - 1], ym.year) : monthYear(ym.year, ym.month, lang)
  const month = (
    <>
      <h3>{title}</h3>
      <p className="small muted" data-no-ask>{beside ? dw.monthIntroWide(forWhom, mw.smallDate[culture]) : dw.monthIntro(forWhom, mw.smallDate[culture])}</p>
      {/* With no birth details the dates, festivals and general day dots still show (ROADMAP J22). */}
      {!who && (
        <p className="small">
          {w.noPerson} <a href="#people">{w.enterBirthDetails}</a>
        </p>
      )}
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
            <option key={y} value={y}>{yearIn(y, lang)}</option>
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
        <div className="mg-from" data-no-ask role="group" aria-label={dw.datesFrom}>
          <span className="small muted">{dw.datesFrom}</span>
          {cultures.map((c) => (
            <button key={c} className={`person-chip${c === culture ? ' active' : ''}`} aria-pressed={c === culture} onClick={() => setCulture(c)}>
              {mw.culture[c]}
            </button>
          ))}
        </div>
      )}
      <div className="mg-grid" onKeyDown={onArrow} data-ask-say={isos.map((_, k) => `- ${w.weekdays[(lead + k) % 7]} ${said[k].join(', ')}`).join('\n')}>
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
            said={said[k]}
            lang={lang}
            onOpen={() => setOpen(iso)}
          />
        ))}
      </div>
      {!silent && <p className="small muted mg-legend">
        <span data-no-ask>{dw.legend(!!who)} {dotArts.length > 1 && `${dw.legendSplit} `}</span>{dotSource}
        {chinese && views && <span data-no-ask> {dw.legendClash}</span>}
      </p>}
      {key && (
        <section className="mg-key small">
          <b>{key.title}</b>
          <ul>
            {key.items.map((k) => (
              <li key={k.term}>
                <b>{k.word}:</b> {k.text} <span className="cal-term">{k.term}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
      {culture === 'japanese' && (
        <LuckyDays
          onPick={(iso) => {
            setYm({ year: Number(iso.slice(0, 4)), month: Number(iso.slice(5, 7)) })
            setOpen(iso)
          }}
        />
      )}
      {read && allIn && !silent && (
        <section className="plan-best">
          <h4>{w.best}</h4>
          {goodDays.length ? (
            <ul>
              {goodDays.map(({ iso, plan: p }) => (
                <li key={iso}>
                  <button className="mg-link" data-ask-keep onClick={() => setOpen(iso)}>
                    {w.weekdays[new Date(`${iso}T00:00:00Z`).getUTCDay()]} {dayMonth(iso, lang)}
                  </button>
                  {p && <span className="small"> {themeOf(p, lang)}{clashes(p) && ` · ${dw.clashMark}`}</span>}
                </li>
              ))}
            </ul>
          ) : (
            <p className="small muted">{dw.noGood(!!who)}</p>
          )}
        </section>
      )}
      {chinese && views && <HowItWorks lang={lang} />}
      <AskAi title={title} />
    </>
  )
  if (beside)
    return (
      <section className="plan-month mg-month mg-beside" ref={box} onKeyDown={onEsc}>
        <div className="mg-main" data-ask data-ask-in={`${dw.datesTitle}: ${mw.culture[culture]}`}>{month}</div>
        <div className="mg-side">
          {shown ? (
            <DaySheet
              beside
              iso={shown}
              culture={culture}
              cultures={cultures}
              fests={fests.get(shown) ?? []}
              plan={plan.find((d) => d.iso === shown)}
              onClose={closeBeside}
            />
          ) : (
            <p className="card small mg-pick">{dw.pickADay}</p>
          )}
        </div>
      </section>
    )
  return (
    <section className="plan-month mg-month" ref={box} data-ask data-ask-in={shown ? undefined : `${dw.datesTitle}: ${mw.culture[culture]}`}>
      {month}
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

interface DayFacts {
  iso: string
  trad?: TradDay
  fests: DayFestival[]
  dot?: Dot
  plan?: PlanDay
  today: boolean
  lang: Lang
}

const clashes = (plan?: PlanDay) => !!plan?.links.some((l) => l.kind === 'clash')

/** All the small marks of a day's cell in words, the date first. */
function saidOf({ iso, trad, fests, dot, plan, today, lang }: DayFacts): string[] {
  const dw = pick(CALENDAR_PAGE_WORDS, lang)
  const verdict = pick(AGREE_WORDS, lang).verdict
  return [
    dayMonth(iso, lang),
    today ? dw.today : '',
    trad?.full.text ?? '',
    trad?.labelSaid ?? '',
    ...fests.map((f) => (f.name ?? f.festival.names)[lang]),
    dot ? verdict[dot === 'bad' ? 'avoid' : dot] : '',
    clashes(plan) ? dw.clashMark : '',
  ].filter(Boolean)
}

function Cell({ iso, weekday, trad, fests, dot, plan, today, selected, said, lang, onOpen }: DayFacts & {
  weekday: number
  selected: boolean
  said: string[]
  onOpen: () => void
}) {
  const day = Number(iso.slice(8))
  const starting = fests.filter((f) => f.starts)
  const label = starting.length ? shortName(starting[0], lang) : trad?.label
  const clash = clashes(plan)
  const cls = ['mg-day', weekday === 0 ? 'sun' : '', today ? 'today' : '', selected ? 'selected' : '', trad?.mark ? `mark-${trad.mark}` : ''].filter(Boolean).join(' ')
  return (
    <button className={cls} data-iso={iso} onClick={onOpen} aria-label={said.join(', ')} title={said.slice(1).join(' · ')}>
      {clash && <span className="mg-clash" aria-hidden="true" />}
      {dot && <span className={`mg-dot ${dot}`} aria-hidden="true" />}
      <span className="mg-num">{day}</span>
      {trad && <span className="mg-trad">{trad.short}</span>}
      {trad?.word && <span className="mg-word">{trad.word}</span>}
      {label && (
        <span className={`mg-label${starting.length ? ' fest' : trad?.labelBad ? ' bad' : ''}${!starting.length && trad?.word ? ' wrap' : ''}`}>
          {label}
          {starting.length > 1 && ` +${starting.length - 1}`}
        </span>
      )}
    </button>
  )
}
