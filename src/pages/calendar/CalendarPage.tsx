import { useEffect, useMemo, useRef, useState } from 'react'
import { useLens } from '../../shared/lens/lens.ts'
import { ART_BASE, ORDER, noneHas } from '../../arts/registry.ts'
import NoSlot from '../../shared/lens/NoSlot.tsx'
import { ART_CALENDARS } from '../../arts/calendars.ts'
import type { ArtId, CalendarDayHook } from '../../arts/types.ts'
import type { CultureId } from '../../arts/ids.ts'
import type { YMD } from '../../core/time/index.ts'
import { DayReading } from '../today/TodayPage.tsx'
import { FAMILIES, familyArts, familyOf, groupOfArt } from '../../systems/groups.ts'
import { tr, useLang, type Lang } from '../../i18n/lang.ts'
import { groupThemeStyle, themeStyle } from '../../systems/themes.ts'
import { usePageArt } from '../../systems/pageTheme.ts'
import { KEYS, read, write } from '../../core/store/index.ts'
import '../../systems/themes.css'
import '../../people/people.css'
import '../today/today.css'
import '../../shared/agree/agree.css'
import { usePerson } from '../../people/usePerson.ts'
import { BUSY } from '../../core/steps.ts'
import { useTradition } from '../../shared/tradition.ts'
import { memoBy } from '../../shared/agree/memo.ts'
import { load as loadToday, weekdayOf, ymdOfIso } from '../today/dayParts.ts'
import { ART_ORDER, type ArtDay } from '../../calendar/gooddays/types.ts'
import { dateCultures, dotArts, startCulture } from '../../calendar/month/choice.ts'
import { dayAgree, readInSteps, run } from '../../calendar/gooddays/agree.ts'
import { useHomeTown } from '../../shared/homeTown/homeTown.ts'
import { placeOfSaved } from '../today/dayAnswer.ts'
import { PURPOSES } from '../../calendar/purposes.ts'
import { AGREE_WORDS, hasPurpose, type RowResult } from '../../core/agree/index.ts'
import PlainMonth from './PlainMonth.tsx'
import { PLANNER_WORDS } from '../../planner/words.ts'
import { CALENDAR_PAGE_WORDS as W } from './words.ts'
import { pick as pickWords } from '../../i18n/lang.ts'
import { longDate } from './longDate.ts'
import { Native } from '../../shared/Native.tsx'

/** The calendars in the registry's order, each with the Calendar tab's own name for it. */
const ARTS = ORDER.calendar.map((id) => ({ id, ...ART_BASE[id].names.calendar }))
const isArt = (v: string | null): v is ArtId => ARTS.some((a) => a.id === v)

type View = 'plain' | 'arts'
const loadView = (): View => (read(KEYS.calendarView) === 'arts' ? 'arts' : 'plain')

export default function CalendarPage() {
  const [view, setViewState] = useState<View>(loadView)
  const setView = (v: View) => {
    setViewState(v)
    write(KEYS.calendarView, v)
  }
  const lens = useLens()
  const [savedArt, setArt] = useState<ArtId>(() => {
    const v = read(KEYS.calendarArt)
    return isArt(v) ? v : 'bazi'
  })
  const pick = (a: ArtId) => {
    setArt(a)
    write(KEYS.calendarArt, a)
  }
  // The calendar shown is one in the app-wide choice of what to see (ROADMAP J16).
  const art = lens.has(savedArt) ? savedArt : (lens.arts.find((a) => ARTS.some((x) => x.id === a)) ?? savedArt)
  usePageArt(view === 'arts' ? art : null)
  const Calendar = ART_CALENDARS[art]
  const [lang] = useLang()
  const family = familyOf(groupOfArt(art))
  // Calendars of the chosen family, culture by culture.
  const inGroup = familyArts(family).filter(lens.has).flatMap((id) => ARTS.filter((a) => a.id === id))
  const families = FAMILIES.filter((f) => familyArts(f).some((a) => lens.has(a) && ARTS.some((x) => x.id === a)))
  // A tapped day opens its Today-style reading under the calendar's own day
  // detail. Closing it leaves a button to open it again; tapping a day opens it.
  // Page state only: nothing new is saved.
  const [closed, setClosed] = useState(false)
  // Whose dates the month grid shows (ROADMAP J19): one of the cultures in the choice of what
  // to see. Page state only, like the month shown.
  const [own] = useTradition()
  const [picked, setCulture] = useState<CultureId | null>(null)
  const cultures = useMemo(() => dateCultures(lens.lens), [lens.lens]) // the same list until it changes: the month is worked out from it
  const culture = picked && cultures.includes(picked) ? picked : startCulture(lens.lens, own, lang)
  const hidden = loadToday().hidden
  // The month grid's dots: one art, or every chosen art combined. The art calendars' split
  // corners: every chosen art, as before.
  const headArts = view === 'plain' ? dotArts(lens.lens, lens.combined, culture, hidden) : lens.arts.filter((a) => !hidden.includes(a))
  const heads = useDayHeads(lang, headArts, lens.combined)
  const day: CalendarDayHook = {
    onPick: () => setClosed(false),
    panel: (iso) => <DayPanel iso={iso} open={!closed} setOpen={(o) => setClosed(!o)} lang={lang} />,
    mark: heads.mark,
  }
  const pw = pickWords(PLANNER_WORDS, lang)
  const switcher = (
    <div className="plan-view-switch" role="group">
      <button className={`person-chip${view === 'plain' ? ' active' : ''}`} aria-pressed={view === 'plain'} onClick={() => setView('plain')}>
        {pw.viewPlain}
      </button>
      <button className={`person-chip${view === 'arts' ? ' active' : ''}`} aria-pressed={view === 'arts'} onClick={() => setView('arts')}>
        {pw.viewArts}
      </button>
    </div>
  )
  if (view === 'plain')
    return (
      <>
        {switcher}
        <PlainMonth head={heads.head} culture={culture} cultures={cultures} setCulture={setCulture} dotArts={headArts} />
      </>
    )
  if (!Calendar || noneHas(lens.arts, 'calendar'))
    return (
      <>
        {switcher}
        <NoSlot arts={lens.arts} slot="calendar" lang={lang} />
      </>
    )
  return (
    <>
      {switcher}
      {families.length > 1 && (
        <div className="cal-groups">
          <span className="small muted">{pickWords(W, lang).calendarOf}</span>
          {families.map((f) => (
            <button key={f.id} className={`person-chip${family.id === f.id ? ' active' : ''}`} style={groupThemeStyle(f.groups[0])} onClick={() => family.id !== f.id && pick(familyArts(f).filter((a) => lens.has(a) && ARTS.some((x) => x.id === a))[0])}>
              {tr(f.name, lang)} <Native of={f.native} name={tr(f.name, lang)} />
            </button>
          ))}
        </div>
      )}
      {inGroup.length > 1 && (
        <div className="cal-arts">
          {inGroup.map((a) => (
            <button key={a.id} className={`person-chip${art === a.id ? ' active' : ''}`} style={themeStyle(a.id)} onClick={() => pick(a.id)}>
              {tr(a.name, lang)} <Native of={a.native} name={tr(a.name, lang)} />
            </button>
          ))}
        </div>
      )}
      <div className="art-theme cal-theme" style={themeStyle(art)} data-art={art}>
        <Calendar day={day} />
      </div>
      {lens.combined && <p className="small muted cal-split-key">{pickWords(AGREE_WORDS, lang).calendarKey}</p>}
    </>
  )
}

/**
 * Every tradition's combined result for each day the page shows: the two-colour corner on the art
 * calendars (days the traditions disagree on) and the dots on the month grid (ROADMAP J19). Each day
 * is read as the "Your day" panel reads it (the Today page's purpose, place and hours), for the person
 * in the header, with the arts given, a few milliseconds at a time after the calendar is drawn, so the month
 * shows at once and the results follow. A split the user's own tradition settles gets no corner.
 */
function useDayHeads(lang: 'en' | 'th', arts: ArtId[], combine: boolean) {
  const who = usePerson()
  const [own] = useTradition()
  const [, bump] = useState(0)
  const person = who?.views ?? null
  const saved = loadToday()
  useHomeTown() // placeOfSaved reads the town itself
  const place = placeOfSaved(saved, who)
  const purpose = PURPOSES.find((p) => p.id === saved.purpose) ?? PURPOSES[0]
  const context = `${purpose.id}|${place.name}|${place.latitude}|${saved.waking}|${arts.join(',')}|${own}|${combine}|${lang}`
  const cache = memoBy(person, 'dayHeads', () => new Map<string, RowResult | null>())
  /** One day, an art's reading at a time. Only the arts asked for are read, so one art's dots come quickly. */
  function* read(date: YMD, iso: string): Generator<void, RowResult | null> {
    const ctx = { date, iso, weekday: weekdayOf(date), purpose, person, place, daytimeOnly: saved.waking, lang }
    const ids = ART_ORDER.filter((a) => arts.includes(a))
    // Several arts give one answer only when the person combines them (ROADMAP J16).
    yield* readInSteps(ctx, ids, (combine || ids.length === 1) && !hasPurpose(purpose))
    const found = ids.map((a) => run(a, ctx)).filter((d): d is ArtDay => !!d)
    return found.length === 1 || (found.length > 1 && combine) ? dayAgree(ctx, found, { own }).head : null
  }
  // The days still to read. A calendar turns its month without this page drawing again, so the first
  // day it misses starts the work itself; an effect here would never hear of the new month.
  const jobs = useRef(new Map<string, { of: string; into: typeof cache; work: Generator<void, RowResult | null> }>()).current
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const now = useRef({ context, cache })
  useEffect(() => {
    now.current = { context, cache }
  }, [context, cache])
  useEffect(() => () => clearTimeout(timer.current), [])
  const step = () => {
    const start = performance.now()
    for (const [k, job] of jobs) {
      // One asked before the person, the place or the arts changed is dropped.
      while (job.of === now.current.context && job.into === now.current.cache) {
        const r = job.work.next()
        if (r.done) {
          job.into.set(k, r.value)
          break
        }
        if (performance.now() - start >= BUSY) {
          timer.current = setTimeout(step, 0)
          return
        }
      }
      jobs.delete(k)
    }
    timer.current = undefined
    bump((x) => x + 1)
  }
  /** The day's combined result: undefined while it is still being worked out, null when no art has a view. */
  const head = (iso: string): RowResult | null | undefined => {
    const k = `${iso}|${context}`
    if (!cache.has(k) && jobs.get(k)?.into !== cache) {
      jobs.set(k, { of: context, into: cache, work: read(ymdOfIso(iso), iso) })
      timer.current ??= setTimeout(step, 50)
    }
    return cache.get(k)
  }
  const mark = (iso: string) => {
    const h = head(iso)
    return h && h.raw === 'split' && !h.settledBy ? 'agree-split' : undefined
  }
  return { head, mark }
}

/** The tapped day's reading, the same one the Today page gives for today, with a way to close it. */
function DayPanel({ iso, open, setOpen, lang }: { iso: string; open: boolean; setOpen: (open: boolean) => void; lang: Lang }) {
  const when = longDate(iso, lang)
  if (!open)
    return (
      <p className="cal-day-reopen">
        <button className="btn secondary" onClick={() => setOpen(true)}>
          {pickWords(W, lang).showYourDay(when)}
        </button>
      </p>
    )
  return (
    <section className="cal-day-reading card" aria-label={pickWords(W, lang).yourDayWhen(when)}>
      <div className="cal-day-head">
        <h3>
          {pickWords(W, lang).yourDay} <span className="cal-day-date">{when}</span>
        </h3>
        <button className="btn secondary" onClick={() => setOpen(false)}>
          {pickWords(W, lang).close}
        </button>
      </div>
      <p className="small muted">
        {tr(
          {
            en: 'The same reading the Today page gives, worked out for this day: how good the day is, the good and poor hours in every art, and the lucky colours and numbers.',
            th: 'อ่านแบบเดียวกับหน้าวันนี้ แต่คิดให้วันที่เลือก ว่าวันนั้นดีแค่ไหน ช่วงเวลาไหนดีหรือไม่ดีในแต่ละศาสตร์ และสีกับเลขมงคลของวันนั้น',
          },
          lang,
        )}
      </p>
      <DayReading iso={iso} />
    </section>
  )
}
