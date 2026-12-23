// Festivals and offerings (ROADMAP J8, J39): the festivals and holy days of six
// traditions in a year, with the dates worked out for that year, what each is for,
// what to offer, what people do and an easy way in for someone new to it, links to
// Good days and a calendar file. The data is in src/sections/festivals/.
import { useEffect, useMemo, useState } from 'react'
import { filterLabel } from '../../shared/lens/lensLabel.ts'
import { useCultureFilter } from '../../shared/lens/useCultureFilter.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { useWords } from '../../core/text/t.ts'
import { usePageArt } from '../../systems/pageTheme.ts'
import type { TabProps } from '../../sections/types.ts'
import type { Both } from '../../sections/content.types.ts'
import { FESTIVALS, FESTIVAL_ORIGINS, festivalById } from '../../sections/festivals/data.ts'
import { FESTIVAL_YEARS, datesInSteps, datesOf, type FestivalDate } from '../../sections/festivals/dates.ts'
import { firstTimeOf } from '../../sections/festivals/firstTime.ts'
import { KINDS, type Festival, type GoodDaysLink, type Kind } from '../../sections/festivals/types.ts'
import { kindOf } from '../../sections/festivals/upcoming.ts'
import { downloadIcs, toIcs } from '../../calendar/ics.ts'
import { askGoodDays } from '../gooddays/handoff.ts'
import { addDays, todayYmd } from '../../core/time/index.ts'
import { Lines, OriginPicker, Part, Pills, ShelfCard, ShelfDetail, ShelfIntro, ShelfList, Sources } from '../shelf/Shelf.tsx'
import { LADY_SOURCES } from '../../sections/festivals/songkranLady.ts'
import { LadyOfYear } from '../birth/SongkranLady.tsx'
import { EHO_SOURCE } from '../../sections/festivals/luckyDirection.ts'
import { LuckyDirection } from './LuckyDirection.tsx'
import { AdjustRow } from '../../shared/answer/AdjustRow.tsx'
import { festivalEvents } from './calendarFile.ts'
import { clearFestivalAsk, peekFestivalAsk } from './handoff.ts'
import { dateLabel, festivalsOf, goodDaysFrom, isOver, nextFestivals, daysBetween, yearAhead, type Dated } from './list.ts'
import { FESTIVAL_WORDS } from './words.ts'
import './festivals.css'
import { FESTIVALS_WORLD } from '../../sections/world.ts'
import { useFollowed } from '../../shared/lens/customs.ts'
import { isOwn } from '../../shared/lens/lens.ts'
import { restOf, useWorld } from '../../shared/lens/useWorld.ts'
import { Loading } from '../../shared/Loading.tsx'
import { useInSteps } from '../../shared/useInSteps.ts'
import { useFolds } from '../shelf/useFolds.ts'
import { WorldFold } from '../shelf/WorldFold.tsx'
import { originsIn, type OriginId } from '../../systems/regions.ts'

/** A picture for each of the first six; any other people gets the plain one. */
const CULTURE_ICON: Partial<Record<OriginId, string>> = { thai: '🪷', chinese: '🏮', indian: '🪔', japanese: '⛩️', korean: '🥮', western: '🕯️' }
const iconOf = (id: OriginId): string => CULTURE_ICON[id] ?? '🎉'

/** The first time a festival comes in a year, or null. */
const firstDate = (f: Festival, year: number): FestivalDate | null => datesOf(f, year)[0] ?? null

function GoodDaysLinks({ f, year, go }: { f: Festival; year: number; go: (tab: string) => void }) {
  const [lang] = useLang()
  const w = useWords(FESTIVAL_WORDS)
  const today = todayYmd()
  const open = (l: GoodDaysLink) => {
    // Search the days around the festival in the year shown, or next time it comes if those are past.
    let date = firstDate(f, year)
    if (date && daysBetween(today, addDays(date.start, l.from + l.days - 1)) < 0) date = firstDate(f, today.year + 1) ?? firstDate(f, today.year)
    if (!date) return
    askGoodDays({ purpose: l.purpose, from: goodDaysFrom(date, l.from), days: l.days })
    go('gooddays')
  }
  return (
    <Part title={w.goodDays}>
      <p className="small muted">{w.goodDaysIntro}</p>
      <ul className="festival-goodday-list">
        {f.goodDays!.map((l) => (
          <li key={l.purpose + l.from}>
            <span>{pick(l.why, lang)}</span>{' '}
            <button className="btn small" onClick={() => open(l)}>
              {w.findDay}
            </button>
          </li>
        ))}
      </ul>
    </Part>
  )
}

/** A button that saves the days as a calendar file, or nothing if there are none. */
function AddToCalendar({ list, file }: { list: { f: Festival; dates: readonly FestivalDate[] }[]; file: string }) {
  const [lang] = useLang()
  const w = useWords(FESTIVAL_WORDS)
  const count = list.reduce((n, x) => n + x.dates.length, 0)
  if (!count) return null
  return (
    <div className="festival-add">
      <button className="btn secondary" onClick={() => downloadIcs(`${file}.ics`, toIcs(festivalEvents(list, lang), w.fileName))}>
        {count === 1 ? w.addOne : w.addAll}
      </button>
      <p className="small muted">{w.addNote}</p>
    </div>
  )
}

/** The dates of one festival: one line, a line for each day that has its own name, or a list to unfold. */
function Dates({ f, dates, year }: { f: Festival; dates: readonly FestivalDate[]; year: number }) {
  const [lang] = useLang()
  const w = useWords(FESTIVAL_WORDS)
  const today = todayYmd()
  const line = (d: FestivalDate) => (
    <li key={`${d.start.month}-${d.start.day}`}>
      <strong>{dateLabel(d, w, true)}</strong>
      {d.name && ` ${pick(d.name, lang)}`}
    </li>
  )
  if (kindOf(f) === 'monthly') {
    const coming = dates.filter((d) => !isOver(d, today)).slice(0, 3)
    return (
      <>
        {coming.length > 0 && <ul className="festival-dates">{coming.map(line)}</ul>}
        <details className="festival-all">
          <summary>{w.allDates(dates.length, w.yearName(year))}</summary>
          <ul className="festival-dates">{dates.map(line)}</ul>
        </details>
      </>
    )
  }
  const named = dates[0]?.days
  if (named)
    return (
      <ul className="festival-dates">
        {named.map((n, i) => {
          const d = { start: addDays(dates[0].start, i) }
          return line({ ...d, name: n })
        })}
      </ul>
    )
  return dates.length ? <ul className="festival-dates">{dates.map(line)}</ul> : f.about ? (
    <p>
      <strong>{pick(f.about.says, lang)}</strong>
    </p>
  ) : (
    <p>{w.noDate}</p>
  )
}

function FestivalDetail({ f, year, onBack, go }: { f: Festival; year: number; onBack: () => void; go: (tab: string) => void }) {
  const [lang] = useLang()
  const w = useWords(FESTIVAL_WORDS)
  const t = (x: Both) => pick(x, lang)
  const other = lang === 'th' ? f.names.en : f.names.th
  const local = f.names.local?.map((n) => n.text) ?? []
  const today = todayYmd()
  const dates = datesOf(f, year)
  const later = kindOf(f) === 'monthly' ? [] : [1, 2, 3].map((n) => ({ y: year + n, d: datesOf(f, year + n) })).filter((x) => x.d.length)
  // What the calendar file holds: the days still to come this year, or next year's if they are all over.
  const ahead = dates.filter((d) => !isOver(d, today))
  const toAdd = ahead.length ? ahead : datesOf(f, Math.max(year, today.year) + 1)
  return (
    <ShelfDetail title={`${iconOf(f.origins[0])} ${t(f.names)}`} sub={`${f.origins.map((o) => w.cultures[o]).join(', ')} · ${w.alsoCalled}: ${[other, ...local].join(' · ')}`} onBack={onBack} origins={f.origins}>
      <Part title={w.when}>
        <Dates f={f} dates={dates} year={year} />
        <p>{t(f.when)}</p>
        {!dates.length && f.about && <p className="small muted">{w.aboutNote}</p>}
        {later.length > 0 && (
          <p className="small muted">
            {w.laterYears}: {later.map((x) => `${w.yearName(x.y)}: ${x.d.map((d) => dateLabel(d, w)).join(', ')}`).join(' · ')}
          </p>
        )}
        <AddToCalendar list={[{ f, dates: toAdd }]} file={f.id} />
      </Part>
      {f.id === 'songkran' && <LadyOfYear year={year} go={go} />}
      {f.id === 'setsubun' && <LuckyDirection year={year} />}
      <Part title={w.whatFor}>
        <p>{t(f.whatFor)}</p>
        <p className="small muted">{w.beliefNote}</p>
      </Part>
      <Part title={w.firstTime}>
        <p>{t(firstTimeOf(f))}</p>
      </Part>
      <Part title={w.offerings}>
        <Lines items={f.offerings.map(t)} />
      </Part>
      <Part title={w.whatToDo}>
        <Lines items={f.whatToDo.map(t)} />
      </Part>
      {f.avoid && f.avoid.length > 0 && (
        <Part title={w.avoid} tone="care">
          <Lines items={f.avoid.map(t)} />
        </Part>
      )}
      {f.goodDays && f.goodDays.length > 0 && <GoodDaysLinks f={f} year={year} go={go} />}
      <Sources sources={f.id === 'songkran' ? [...f.sources, ...LADY_SOURCES] : f.id === 'setsubun' ? [...f.sources, EHO_SOURCE] : f.sources} />
    </ShelfDetail>
  )
}

/** The year shown, with Previous and Next buttons, inside the years every calendar covers. */
function YearSwitch({ year, onChange }: { year: number; onChange: (y: number) => void }) {
  const w = useWords(FESTIVAL_WORDS)
  return (
    <div className="festival-year" role="group" aria-label={w.year}>
      <button className="btn" onClick={() => onChange(year - 1)} disabled={year <= FESTIVAL_YEARS.from} aria-label={w.prevYear}>
        ‹ {w.yearName(year - 1)}
      </button>
      <strong className="festival-year-now">{w.yearName(year)}</strong>
      <button className="btn" onClick={() => onChange(year + 1)} disabled={year >= FESTIVAL_YEARS.to} aria-label={w.nextYear}>
        {w.yearName(year + 1)} ›
      </button>
    </div>
  )
}

const NONE: readonly Festival[] = []
/**
 * The dates take a phone a while, so they are worked out in steps: the app's own festivals first, then the
 * world's, which count as not there until then. The years are the one shown and those around today, for what is on or next.
 */
function useDated(found: readonly Festival[], now: number, shown: number): { ready: boolean; world: readonly Festival[] } {
  const years = useMemo(() => [...new Set([now - 1, now, now + 1, shown])], [now, shown])
  const own = useMemo(() => () => datesInSteps(FESTIVALS, years), [years])
  const ready = useInSteps(own, true) ?? false
  const others = useMemo(() => (ready && found.length ? () => datesInSteps(found, years) : null), [ready, found, years])
  return { ready, world: useInSteps(others) ? found : NONE }
}

export default function FestivalsPage({ go }: TabProps) {
  usePageArt(null)
  const [lang] = useLang()
  const w = useWords(FESTIVAL_WORDS)
  const t = (x: Both) => pick(x, lang)
  const today = todayYmd()
  // A festival opened from Today or the Calendar (handoff.ts), in its own year.
  const [ask] = useState(peekFestivalAsk)
  useEffect(clearFestivalAsk, [])
  const [year, setYear] = useState(ask?.year ?? today.year)
  // The year the list is on, kept while a festival from another year is open.
  const [listYear, setListYear] = useState(today.year)
  // Starts on the culture chosen in the header (ROADMAP J16).
  // The rest of the world's come once the page has drawn (J100).
  const { festivals: found } = useWorld(FESTIVALS_WORLD)
  useFollowed()
  const folds = useFolds()
  const origins = originsIn([...FESTIVAL_ORIGINS, ...found.flatMap((f) => f.origins)])
  const [culture, setCulture] = useCultureFilter(origins)
  const [kind, setKind] = useState<Kind | null>(null)
  const [open, setOpen] = useState<string | null>(ask?.id ?? null)
  const show = (id: string | null) => {
    setOpen(id)
    window.scrollTo({ top: 0 })
  }
  const { ready, world } = useDated(found, today.year, year)
  const festival = open ? (festivalById(open) ?? found.find((f) => f.id === open)) : undefined
  if (festival)
    return (
      <div className="shelf-page festivals-page">
        <FestivalDetail f={festival} year={year} onBack={() => {
          setYear(listYear)
          show(null)
        }} go={go} />
      </div>
    )

  // This year reads as the 12 months from today; any other year as its own calendar year.
  const thisYear = year === today.year
  // Without a filter the list is the app's own six calendars and the peoples chosen or followed; the rest of the world is in the fold.
  const all = [...FESTIVALS, ...(culture ? world : world.filter((f) => isOwn(f)))]
  const inYear = (l: readonly Festival[], by: { culture?: typeof culture; kind: Kind | null }) => (!ready ? [] : thisYear ? yearAhead(l, today, by) : festivalsOf(l, year, by))
  const list = inYear(all, { culture, kind })
  const rest = inYear(restOf(FESTIVALS, world, list.map((x) => x.f), (l) => [...l], (f) => f.origins), { kind })
  const next = ready ? nextFestivals(all, today, culture) : []
  // What is still to come first, then the monthly days, then what is over, folded up.
  const yearly = list.filter((x) => kindOf(x.f) !== 'monthly')
  const monthly = list.filter((x) => kindOf(x.f) === 'monthly')
  const past = ready && thisYear ? festivalsOf(all, year, { culture, kind }).filter((x) => kindOf(x.f) !== 'monthly' && !x.about && x.all.every((d) => isOver(d, today))) : []
  const card = ({ f, date, about }: Dated) => (
    <ShelfCard
      key={f.id}
      title={`${iconOf(f.origins[0])} ${t(f.names)}`}
      sub={about ? t(about) : dateLabel(date, w, true)}
      text={t(f.whatFor)}
      tags={[...f.origins.map((o) => w.cultures[o]), ...(kindOf(f) === 'festival' ? [] : [w.kinds[kindOf(f)]]), ...(!about && isOver(date, today) ? [w.passed] : [])]}
      onOpen={() => {
        // A card from the start of next year opens on that year.
        setYear(date.start.year)
        show(f.id)
      }}
    />
  )
  const adding = (kind === 'monthly' ? monthly : yearly).map(({ f, all }) => ({ f, dates: all.filter((d) => !isOver(d, today)) }))
  return (
    <div className="shelf-page festivals-page">
      <ShelfIntro pose="lantern" cowAlt={w.cowAlt} title={w.title} notice={w.notice}>
        <p>{w.intro}</p>
      </ShelfIntro>
      {next.length > 0 && (
        <div className="festival-nexts">
          {next.map((n) => (
            <button
              key={n.f.id}
              className="festival-next"
              onClick={() => {
                setYear((n.date.main ?? n.date.start).year)
                show(n.f.id)
              }}
            >
              {iconOf(n.f.origins[0])} {w.nextUp(t(n.f.names), n.days)}
            </button>
          ))}
        </div>
      )}
      {/* The year, the culture and the kind of day sit behind Adjust (ROADMAP J20). */}
      <AdjustRow
        className="shelf-adjust"
        title={w.adjustTitle}
        summary={[!ready ? w.yearName(year) : thisYear ? w.shownAhead(list.length) : w.shownShort(list.length, w.yearName(year)), filterLabel(culture, w.cultures, lang), kind && w.kinds[kind]].filter(Boolean).join(' · ')}
      >
        <div className="shelf-filters">
          <YearSwitch
            year={year}
            onChange={(y) => {
              setYear(y)
              setListYear(y)
            }}
          />
          <OriginPicker pills label={w.culture} options={origins} names={w.cultures} icon={iconOf} value={culture} onChange={setCulture} />
          <Pills label={w.kind} options={KINDS.map((id) => ({ id, label: w.kinds[id] }))} value={kind} onChange={setKind} />
        </div>
      </AdjustRow>
      {!ready ? <Loading /> : (
        <>
      <AddToCalendar list={adding} file={`festivals-${year}${culture ? `-${culture}` : ''}`} />
      {!kind && adding.length > 0 && monthly.length > 0 && <p className="small muted">{w.addNoteMonthly}</p>}
      <ShelfList
        pose="lantern"
        total={list.length || FESTIVALS.length}
        shown={list.length}
        onReset={() => {
          setCulture(null)
          setKind(null)
        }}
      >
        {yearly.map(card)}
      </ShelfList>
      {monthly.length > 0 && (
        <section>
          <h3>{w.monthlyTitle}</h3>
          <p className="small muted">{w.monthlyNote}</p>
          <div className="shelf-cards">{monthly.map(card)}</div>
        </section>
      )}
      {past.length > 0 && (
        <details className="festival-past">
          <summary>{w.passedTitle(past.length)}</summary>
          <div className="shelf-cards">{past.map(card)}</div>
        </details>
      )}
      <WorldFold entries={rest} peopleOf={(x) => x.f.origins} folds={folds}>
        {(l) => <div className="shelf-cards">{l.map(card)}</div>}
      </WorldFold>
        </>
      )}
    </div>
  )
}
