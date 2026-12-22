// The Good days tab, answer first (ROADMAP J20): the arts and the search sit behind Adjust, one
// card gives the best days in the range, and every day's reasons and hours and the calendar file
// sit in the fold below.
// The parts are in this folder: ArtPicker, SearchControls, SearchNotes, DayCard
// (with ArtBlock and AlmanacDetails), CalendarFileCard and SchoolsNote.
import { useEffect, useMemo, useState } from 'react'
import { useLens } from '../../shared/lens/lens.ts'
import { LENS_WORDS } from '../../shared/lens/words.ts'
import { shortDate } from '../../i18n/dates.ts'
import type { ArtId } from '../../arts/types.ts'
import '../../calendar/calendar.css'
import './gooddays.css'
import '../../people/people.css'
import { PURPOSES, purposeById } from '../../calendar/purposes.ts'
import { BANGKOK } from '../../core/time/index.ts'
import type { Place } from '../../chart/engine/places.ts'
import { findDays, rankDays, type DayResult } from '../../calendar/gooddays/finder.ts'
import { ART_ORDER, type DayCtx } from '../../calendar/gooddays/types.ts'
import { useTradition } from '../../shared/tradition.ts'
import { TraditionPicker } from '../../shared/agree/AgreeBlock.tsx'
import { AGREE_WORDS } from '../../core/agree/index.ts'
import { usePageArt } from '../../systems/pageTheme.ts'
import { familyInfo, type FamilyId } from '../../systems/groups.ts'
import { useLang } from '../../i18n/lang.ts'
import { GROUP_THEME } from '../../systems/themes.ts'
import { usePerson } from '../../people/usePerson.ts'
import { timesPlace, type TimesChoice } from './timesPlace.ts'
import { dayEvents, type EventShape } from './calendarFile.ts'
import { downloadIcs, toIcs } from './ics.ts'
import { KEYS, write } from '../../core/store/index.ts'
import { clearGoodDaysAsk, peekGoodDaysAsk } from './handoff.ts'
import { MAX_ALL, MAX_ONE, artInGroup, chosenArts, loadArt, pageChoice, today, type Choice, type SortBy, type When } from './choices.ts'
import ArtPicker from './ArtPicker.tsx'
import ArtMethods from './ArtMethods.tsx'
import SearchControls from './SearchControls.tsx'
import SearchNotes from './SearchNotes.tsx'
import PurposeNote from './PurposeNote.tsx'
import ZiweiNote from './ZiweiNote.tsx'
import CalendarFileCard from './CalendarFileCard.tsx'
import DayCard from './DayCard.tsx'
import SchoolsNote from './SchoolsNote.tsx'
import BestDays from './BestDays.tsx'
import { goodDaysCard } from './shareCard.ts'
import { cardPerson } from '../../shared/picture/cardPerson.ts'
import { SharePicture } from '../../shared/picture/SharePicture.tsx'
import { AdjustRow } from '../../shared/answer/AdjustRow.tsx'
import { Fold } from '../../shared/answer/Fold.tsx'
import { GOODDAYS_PAGE_WORDS as W } from './words.ts'
import { pick as pickWords } from '../../i18n/lang.ts'

export default function GoodDaysView() {
  const who = usePerson()
  const [lang] = useLang()
  const w = pickWords(W, lang)
  const [savedArt, setArtState] = useState<Choice>(loadArt)
  // The app-wide choice of what to see (ROADMAP J16) limits the arts. Several arts are read
  // together only when the person combines them; otherwise the page reads one art at a time.
  const lens = useLens()
  const inLens = ART_ORDER.filter(lens.has)
  const wide = lens.lens === 'all' && lens.combined
  const lensId = lens.lens
  const art = pageChoice(savedArt, lens.lens, lens.combined)
  const chosenGroup = art.startsWith('group:') ? (art.slice(6) as FamilyId) : null
  usePageArt(art === 'all' ? null : chosenGroup ? GROUP_THEME[familyInfo(chosenGroup).groups[0]] : (art as ArtId))
  const setArt = (a: Choice) => {
    setArtState(a)
    write(KEYS.goodDaysArt, a) // storage full or blocked: the choice still holds for this visit
  }
  // A festival's "find a good day" link sets the first search (handoff.ts).
  const [ask] = useState(peekGoodDaysAsk)
  useEffect(clearGoodDaysAsk, [])
  const [purposeId, setPurposeId] = useState(ask && purposeById(ask.purpose) ? ask.purpose : 'contract')
  const [from, setFrom] = useState(ask?.from ?? today())
  // Kept as typed text, so the box can be emptied and retyped (a number state turned an empty box into 0).
  const [daysText, setDaysText] = useState(ask ? String(ask.days) : '30')
  const days = Number(daysText) || 0
  const [sortBy, setSortBy] = useState<SortBy>('score')
  const [useChart, setUseChart] = useState(true)
  const [when, setWhen] = useState<When>('all')
  const [daytime, setDaytime] = useState(false)
  const [showAll, setShowAll] = useState(false)
  const [placeChoice, setPlaceChoice] = useState<TimesChoice>('bangkok')
  const [town, setTown] = useState<Place | null>(null)
  const purpose = purposeById(purposeId) ?? PURPOSES[0]
  const place = timesPlace(placeChoice, town, who?.birthPlace ?? null)
  const placeName = place === BANGKOK ? w.bangkokPlace : place.name
  const arts = chosenArts(art, wide, lens.lens)
  const all = arts.length > 1
  const max = all ? MAX_ALL : MAX_ONE
  const span = Math.min(Math.max(days || 1, 1), max)
  const person = useChart && who ? who.views : null
  const [own] = useTradition()
  const [hideSplit, setHideSplit] = useState(false)

  const results = useMemo(() => {
    const [y, m, d] = from.split('-').map(Number)
    if (!y || !m || !d) return []
    return findDays(chosenArts(art, wide, lensId), {
      purpose,
      from: { year: y, month: m, day: d },
      days: span,
      person,
      place,
      weekdaysOnly: when === 'weekdays',
      weekendsOnly: when === 'weekends',
      daytimeOnly: daytime,
      lang,
      plain: true,
      own,
    })
  }, [art, wide, lensId, purpose, from, span, person, when, daytime, place, lang, own])

  /** A split day: the headline result is Split (the traditions disagree, and the user's tradition has not settled it). */
  const isSplit = (d: DayResult) => d.together?.head.verdict === 'split'
  const kept = hideSplit ? results.filter((d) => !isSplit(d)) : results
  const ranked = rankDays(kept)
  /** The day as the arts read it, for working out the other topics on a card. */
  const ctxOf = (d: DayResult): DayCtx => ({ date: d.date, iso: d.iso, weekday: d.weekday, purpose, person, place, daytimeOnly: daytime, lang, plain: true })
  const byDate = (list: DayResult[]) => [...list].sort((a, b) => a.iso.localeCompare(b.iso))
  const everyDay = sortBy === 'score' ? [...kept].sort((a, b) => b.score - a.score || a.iso.localeCompare(b.iso)) : kept
  const shown = showAll ? everyDay : sortBy === 'score' ? ranked.slice(0, 10) : byDate(ranked.slice(0, 10))
  const noZiwei = !!person && !person.ziwei
  const [picked, setPicked] = useState<Set<string>>(() => new Set())
  const [shape, setShape] = useState<EventShape>('best')
  const pick = (iso: string) =>
    setPicked((old) => {
      const next = new Set(old)
      if (next.has(iso)) next.delete(iso)
      else next.add(iso)
      return next
    })
  const tickedDays = results.filter((d) => picked.has(d.iso))
  const save = (list: DayResult[]) => {
    if (!list.length) return
    // The calendar file stays in English, like Export, and in the ordinary wording (the screen's plain
    // words carry term marks), so every day is worked out again for it.
    const inEnglish = list.map((r) => {
      const [y, m, d] = r.iso.split('-').map(Number)
      return findDays(chosenArts(art, wide, lensId), { purpose, from: { year: y, month: m, day: d }, days: 1, person, place, daytimeOnly: daytime })[0] ?? r
    })
    const events = dayEvents(byDate(inEnglish), { purpose, place, name: person ? who?.name : undefined, waking: daytime, shape, key: art.replace(':', '-') })
    downloadIcs(`good-days-${purpose.id}-${list.length === 1 ? list[0].iso : `${byDate(list)[0].iso}-on`}.ics`, toIcs(events, `Good days: ${purpose.en}`))
  }

  const artChoice = wide ? (
    <ArtPicker art={art} setArt={setArt} chosenGroup={chosenGroup} arts={arts} all={all} lang={lang} />
  ) : (
    inLens.length > 1 && (
      <div className="gd-arts" role="group" aria-label={w.artsLabel}>
        {lens.combined && (
          <button className={`person-chip${art === 'all' ? ' active' : ''}`} aria-pressed={art === 'all'} onClick={() => setArt('all')}>
            {pickWords(LENS_WORDS, lang).allTogether}
          </button>
        )}
        {inLens.map((a) => (
          <button key={a} className={`person-chip${art === a ? ' active' : ''}`} aria-pressed={art === a} onClick={() => setArt(a)}>
            {artInGroup(a, lang)}
          </button>
        ))}
      </div>
    )
  )
  // The line beside Adjust names the art when the page reads one art at a time.
  const artLine = arts.length === 1 && inLens.length > 1 ? ` · ${artInGroup(arts[0], lang)}` : ''

  const shareCard = goodDaysCard(ranked, purpose, lang)

  return (
    <div className="calendar good-days">
      <h2>{w.goodDayFinder}</h2>
      {/* Answer first (ROADMAP J20): the search behind Adjust, one card with the best days, the rest folded. */}
      <AdjustRow className="gd-adjust" title={w.adjustTitle} summary={`${w.searchLine(lang === 'th' ? purpose.th : purpose.en, span, shortDate(from, lang))}${artLine}`}>
        {artChoice}
        <SearchControls
          purposeId={purposeId}
          setPurposeId={setPurposeId}
          from={from}
          setFrom={setFrom}
          daysText={daysText}
          setDaysText={setDaysText}
          span={span}
          when={when}
          setWhen={setWhen}
          sortBy={sortBy}
          setSortBy={setSortBy}
          placeChoice={placeChoice}
          setPlaceChoice={setPlaceChoice}
          town={town}
          setTown={setTown}
          place={place}
          placeName={placeName}
          daytime={daytime}
          setDaytime={setDaytime}
          useChart={useChart}
          setUseChart={setUseChart}
          who={who}
          lang={lang}
        />
        {all && (
          <>
            <label className="small gd-hide-split check">
              <input type="checkbox" checked={hideSplit} onChange={(e) => setHideSplit(e.target.checked)} /> {pickWords(AGREE_WORDS, lang).hideSplit}
            </label>
            <TraditionPicker lang={lang} compact />
          </>
        )}
      </AdjustRow>
      <SearchNotes days={days} max={max} all={all} who={who} useChart={useChart} person={person} noZiwei={noZiwei} arts={arts} lang={lang} />
      <BestDays days={ranked} searched={span} lang={lang} />
      {shareCard && <SharePicture name="holy-moo-good-days" card={() => shareCard} people={useChart && who ? [cardPerson(who.person, who.index, lang)] : []} />}
      <Fold main className="gd-every" title={w.everyDay} note={w.everyDayNote} openTitle={w.hideEveryDay}>
        {!wide && <ArtMethods arts={arts} lang={lang} />}
        <PurposeNote purpose={purpose} lang={lang} arts={arts} />
        {art === 'ziwei' && <ZiweiNote purpose={purpose} lang={lang} />}
        <p>
          {w.goodOrFairDays(ranked.length, results.length)}{' '}
          <button className="link-btn" onClick={() => setShowAll(!showAll)}>
            {showAll
              ? w.showBest10
              : sortBy === 'score'
                ? w.showEveryDayBest
                : w.showEveryDay}
          </button>
        </p>
        <CalendarFileCard shape={shape} setShape={setShape} tickedDays={tickedDays} ranked={ranked} save={save} all={all} lang={lang} />
        {all && <p className="small muted gd-legend">{w.marksKey}</p>}
        <div className="good-list">
          {shown.map((d) => (
            <DayCard key={`${art}-${d.iso}`} d={d} all={all} waking={daytime} picked={picked.has(d.iso)} onPick={() => pick(d.iso)} lang={lang} ctx={ctxOf(d)} own={own} />
          ))}
        </div>
        <SchoolsNote lang={lang} />
      </Fold>
    </div>
  )
}
