// The Good days tab, answer first (ROADMAP J20): the arts and the search sit behind Adjust, one
// card gives the best days in the range, and every day's reasons and hours and the calendar file
// sit in the fold below.
// The parts are in this folder: ArtPicker, SearchControls, SearchNotes, DayCard
// (with ArtBlock and AlmanacDetails), CalendarFileCard and SchoolsNote; useSearch.ts keeps the search.
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Chips } from '../../shared/answer/Chips.tsx'
import { isWide, useLens } from '../../shared/lens/lens.ts'
import NoSlot from '../../shared/lens/NoSlot.tsx'
import { noneHas } from '../../arts/registry.ts'
import { LENS_WORDS } from '../../shared/lens/words.ts'
import { shortDate } from '../../i18n/dates.ts'
import '../../calendar/calendar.css'
import './gooddays.css'
import '../../people/people.css'
import { PURPOSES, purposeById } from '../../calendar/purposes.ts'
import { addDays, BANGKOK, ymdOf } from '../../core/time/index.ts'
import type { GdPerson } from '../../calendar/gooddays/person.ts'
import { findDays, rankDays, type DayResult } from '../../calendar/gooddays/finder.ts'
import { ART_ORDER, noViewLine, type DayCtx } from '../../calendar/gooddays/types.ts'
import { useThaiRegion } from '../../shared/thaiRegion/thaiRegion.ts'
import { RegionFold } from '../../shared/thaiRegion/RegionChoice.tsx'
import { REGION_PURPOSES } from '../../arts/thaiRules.ts'
import { useTradition } from '../../shared/tradition.ts'
import { TraditionPicker } from '../../shared/agree/AgreeBlock.tsx'
import { AGREE_WORDS } from '../../core/agree/index.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { personFor, usePersonChart } from '../../people/usePerson.ts'
import PersonSelect from '../../people/PersonSelect.tsx'
import { byPair, rankPairs, type PairDay } from '../../calendar/gooddays/pair.ts'
import { PairBest, PairDayCard } from './PairDays.tsx'
import { memoBy } from '../../shared/agree/memo.ts'
import { PAIR_WORDS } from './pairWords.ts'
import { usePairDays } from './usePairDays.ts'
import { FOR_TWO, WEDDING, hoursForBoth } from './pairView.ts'
import WeddingCustoms from './WeddingCustoms.tsx'
import { placeNameIn, useHomeTown } from '../../shared/homeTown/homeTown.ts'
import { timesPlace } from './timesPlace.ts'
import { saveDays, savePairDays, type EventShape } from './calendarFile.ts'
import { KEYS, write } from '../../core/store/index.ts'
import { clearGoodDaysAsk, peekGoodDaysAsk } from './handoff.ts'
import { MAX_ALL, MAX_ONE, artInGroup, chosenArts, groupOfChoice, loadArt, pageChoice, type Choice } from '../../calendar/gooddays/choices.ts'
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
import { useSearch } from './useSearch.ts'
import { GOODDAYS_PAGE_WORDS as W } from './words.ts'

export default function GoodDaysView() {
  const [lang] = useLang()
  const { arts } = useLens()
  if (!noneHas(arts, 'goodDays')) return <GoodDays />
  return (
    <div className="calendar good-days">
      <h2>{pick(W, lang).goodDayFinder}</h2>
      <NoSlot arts={arts} slot="goodDays" lang={lang} />
    </div>
  )
}

function GoodDays() {
  const chart = usePersonChart()
  const who = chart.view
  const [lang] = useLang()
  const w = pick(W, lang)
  const p2 = pick(PAIR_WORDS, lang)
  // A festival's "find a good day" link sets the first search (handoff.ts).
  const [ask] = useState(peekGoodDaysAsk)
  const [savedArt, setArtState] = useState<Choice>(() => ask?.art ?? loadArt())
  // The app-wide choice of what to see (ROADMAP J16) limits the arts. Several arts are read
  // together only when the person combines them; otherwise the page reads one art at a time.
  const lens = useLens()
  const inLens = ART_ORDER.filter(lens.has)
  const lensId = lens.lens
  const wide = isWide(lensId) && lens.combined
  const art = pageChoice(savedArt, lensId, lens.combined)
  const chosenGroup = groupOfChoice(art)
  const setArt = (a: Choice) => {
    setArtState(a)
    write(KEYS.goodDaysArt, a) // storage full or blocked: the choice still holds for this visit
  }
  const arts = chosenArts(art, wide, lensId)
  const all = arts.length > 1
  useEffect(clearGoodDaysAsk, [])

  const [search, setSearch] = useSearch(ask)
  const { when, sortBy, daytime, useChart } = search
  const days = Number(search.daysText) || 0
  const home = useHomeTown()
  const purpose = purposeById(search.purposeId) ?? PURPOSES[0]
  const place = timesPlace(search.placeChoice, search.town, who?.birthPlace ?? null, home)
  const placeName = place === BANGKOK ? w.bangkokPlace : placeNameIn(place, lang)
  const max = all ? MAX_ALL : MAX_ONE
  const span = Math.min(Math.max(days || 1, 1), max)
  const person = useChart && who ? who.views : null
  const [own] = useTradition()

  // A second person (ROADMAP J38): every day is then read for both. Kept for this visit only, so a
  // later search for one person never quietly reads two.
  const people = chart.people
  const [secondId, setSecondId] = useState(ask?.with ?? '')
  const second = secondId && secondId !== chart.person.id ? people.people.find((x) => x.id === secondId) : undefined
  const other = useMemo(() => (second ? personFor(people, second, lang) : null), [people, second, lang])
  const personB = person ? (other?.view?.views ?? null) : null
  const two = useMemo(() => (person && personB ? { a: person, b: personB } : null), [person, personB])
  const names = { a: chart.name, b: other?.name ?? '' }

  // The region changes the Thai day rules (ROADMAP J66), so the search is read again when it does.
  const [region] = useThaiRegion()

  /** The search read for a person: all its days, or `n` of them starting `skip` days in. */
  const read = useCallback((forWhom: GdPerson | null, skip = 0, n = span) => {
    const start = ymdOf(search.from)
    if (!start.year || !start.month || !start.day) return []
    void region // thaiDay reads the setting itself
    return findDays(chosenArts(art, wide, lensId), {
      purpose,
      from: addDays(start, skip),
      days: n,
      person: forWhom,
      place,
      weekdaysOnly: when === 'weekdays',
      weekendsOnly: when === 'weekends',
      daytimeOnly: daytime,
      lang,
      plain: true,
      own,
    })
  }, [art, wide, lensId, purpose, search.from, span, when, daytime, place, lang, own, region])
  const results = useMemo(() => (two ? [] : read(person)), [read, person, two])
  // Two people are twice the work, so their days are read in slices and the page stays free.
  const forPair = usePairDays(two, read, span)
  const pairs = forPair.days

  const [showAll, setShowAll] = useState(false)
  const [hideSplit, setHideSplit] = useState(false)
  /** A split day: the headline result is Split (the traditions disagree, and the user's tradition has not settled it). */
  const isSplit = (d: DayResult) => d.together?.head.verdict === 'split'
  const kept = hideSplit ? results.filter((d) => !isSplit(d)) : results
  const ranked = rankDays(kept)
  /** The day as the arts read it, for working out the other topics on a card. */
  const ctxOf = (d: DayResult): DayCtx => ({ date: d.date, iso: d.iso, weekday: d.weekday, purpose, person, place, daytimeOnly: daytime, lang, plain: true })
  const byDate = (a: { iso: string }, b: { iso: string }) => a.iso.localeCompare(b.iso)
  const everyDay = sortBy === 'score' ? [...kept].sort((a, b) => b.score - a.score || byDate(a, b)) : kept
  const shown = showAll ? everyDay : sortBy === 'score' ? ranked.slice(0, 10) : ranked.slice(0, 10).sort(byDate)
  const keptPairs = hideSplit ? pairs.filter((d) => !isSplit(d.a) && !isSplit(d.b)) : pairs
  const rankedPairs = rankPairs(keptPairs)
  const shownPairs = (showAll ? keptPairs : rankedPairs.slice(0, 10)).slice().sort(sortBy === 'score' ? byPair : byDate)
  const hours = (d: PairDay) => (two ? memoBy(d, `hours|${purpose.id}|${own}`, () => hoursForBoth(d, two, purpose, own)) : null)

  /** The days ticked for the calendar file, and what each event covers. */
  const [picked, setPicked] = useState<Set<string>>(() => new Set())
  const [shape, setShape] = useState<EventShape>('best')
  const tick = (iso: string) =>
    setPicked((old) => {
      const next = new Set(old)
      if (next.has(iso)) next.delete(iso)
      else next.add(iso)
      return next
    })
  const tickedPairs = pairs.filter((d) => picked.has(d.iso))
  const tickedDays = results.filter((d) => picked.has(d.iso))
  const searched = { purpose, arts, place, daytime, lang, shape, own, key: chosenGroup ? `group-${chosenGroup}` : art.replace(':', '-') }

  const artChoice = wide ? (
    <ArtPicker art={art} setArt={setArt} chosenGroup={chosenGroup} arts={arts} all={all} inLens={inLens} lang={lang} />
  ) : (
    inLens.length > 1 && (
      <div className="gd-arts" role="group" aria-label={w.artsLabel}>
        <Chips<Choice> options={[...(lens.combined ? [{ id: 'all' as const, label: pick(LENS_WORDS, lang).allTogether }] : []), ...inLens.map((id) => ({ id, label: artInGroup(id, lang) }))]} value={art} onChange={setArt} />
      </div>
    )
  )
  /** The choice of a second person: in Adjust for every purpose, and next to the answer for a wedding or a move. */
  const secondChoice =
    who && useChart && people.people.length > 1 ? (
      <label className="gd-with">
        {p2.alsoFor}
        <PersonSelect value={second?.id ?? ''} onChange={setSecondId} lang={lang} exclude={chart.person.id} none={p2.justOne(names.a)} showDate />
      </label>
    ) : null
  const forTwo = FOR_TWO.has(purpose.id)
  // The line beside Adjust names the art when the page reads one art at a time.
  const artLine = arts.length === 1 && inLens.length > 1 ? ` · ${artInGroup(arts[0], lang)}` : ''

  /** What was searched for, beside Adjust and in what "Ask AI" copies. */
  const searchLine = `${w.searchLine(lang === 'th' ? purpose.th : purpose.en, span, shortDate(search.from, lang))}${two ? ` · ${p2.searchFor(names.a, names.b)}` : ''}${artLine}`
  const askPeople = !useChart || !who ? [] : two && second ? [who.person, second] : [who.person]

  /** For the wedding customs: the women the days are read for, and the good days found. */
  const brides = [person && { name: names.a, p: person }, personB && { name: names.b, p: personB }].flatMap((x) => (x && x.p.chart.input.gender === 'female' ? [{ name: x.name, animal: x.p.yearBranch }] : []))
  const goodIsos = (two ? keptPairs : kept).filter((d) => d.grade === 'Good' || d.grade === 'Excellent').map((d) => d.iso)

  const shareCard = goodDaysCard(ranked, purpose, lang)

  return (
    <div className="calendar good-days" data-ask-in={`${w.goodDayFinder} · ${searchLine} · ${placeName}`}>
      <h2>{w.goodDayFinder}</h2>
      {/* Answer first (ROADMAP J20): the search behind Adjust, one card with the best days, the rest folded. */}
      <AdjustRow className="gd-adjust" title={w.adjustTitle} summary={searchLine}>
        {artChoice}
        <SearchControls search={search} set={setSearch} span={span} place={place} placeName={placeName} who={who} second={secondChoice} lang={lang} />
        {all && (
          <>
            <label className="small gd-hide-split check">
              <input type="checkbox" checked={hideSplit} onChange={(e) => setHideSplit(e.target.checked)} /> {pick(AGREE_WORDS, lang).hideSplit}
            </label>
            <TraditionPicker lang={lang} compact />
          </>
        )}
      </AdjustRow>
      <SearchNotes days={days} max={max} all={all} who={who} useChart={useChart} person={person} noZiwei={!!person && !person.ziwei} arts={arts} lang={lang} />
      {forTwo && secondChoice}
      {forTwo && who && people.people.length < 2 && (
        <p className="small">
          {p2.addOther} <a href="#people">{p2.addOtherButton}</a>
        </p>
      )}
      {other && !other.view && (
        <p className="small">
          {p2.missing(names.b)} <a href="#people">{w.addBirthDetails}</a>
        </p>
      )}
      {two ? (
        <>
          {forPair.ready ? (
            <PairBest days={keptPairs} names={names} hours={hours} searched={span} lang={lang} people={askPeople} />
          ) : (
            <section className="card gd-best">
              <p role="status">{p2.working(span)}</p>
              <progress className="gd-pair-progress" value={forPair.done} max={1} aria-label={p2.working(span)} />
            </section>
          )}
          <p className="small muted">{p2.howItWorks}</p>
        </>
      ) : (
        <>
          <BestDays days={ranked} silent={results[0] && noViewLine(results[0].arts, false)} searched={span} lang={lang} people={askPeople} />
          {shareCard && <SharePicture name="holy-moo-good-days" card={() => shareCard} people={useChart && who ? [cardPerson(who.person, who.index, lang)] : []} />}
        </>
      )}
      {arts.includes('thai') && REGION_PURPOSES.includes(purpose.id) && <RegionFold lang={lang} />}
      {WEDDING.has(purpose.id) && <WeddingCustoms arts={arts} north={region === 'chiangmai'} brides={brides} from={search.from} days={goodIsos} lang={lang} />}
      <Fold main className="gd-every" title={w.everyDay} note={w.everyDayNote} openTitle={w.hideEveryDay}>
        {!wide && <ArtMethods arts={arts} lang={lang} />}
        <PurposeNote purpose={purpose} lang={lang} arts={arts} />
        {art === 'ziwei' && <ZiweiNote purpose={purpose} lang={lang} />}
        <p>
          {!two ? w.goodOrFairDays(ranked.length, results.length) : forPair.ready ? p2.found(keptPairs.filter((d) => d.fit === 'both').length, pairs.length) : p2.working(span)}{' '}
          <button className="link-btn" onClick={() => setShowAll(!showAll)}>
            {showAll ? w.showBest10 : sortBy === 'score' ? w.showEveryDayBest : w.showEveryDay}
          </button>
        </p>
        {two ? (
          <CalendarFileCard shape={shape} setShape={setShape} tickedDays={tickedPairs} ranked={rankedPairs} save={(list) => savePairDays(list, two, names, hours, searched)} all={all} lang={lang} />
        ) : (
          <CalendarFileCard shape={shape} setShape={setShape} tickedDays={tickedDays} ranked={ranked} save={(list) => saveDays(list, person, person ? names.a : undefined, searched)} all={all} lang={lang} />
        )}
        {all && !two && <p className="small muted gd-legend">{w.marksKey}</p>}
        <div className="good-list">
          {two
            ? shownPairs.map((d) => (
                <PairDayCard key={`${art}-${d.iso}-${second?.id}`} d={d} names={names} hours={hours(d)} waking={daytime} picked={picked.has(d.iso)} onPick={() => tick(d.iso)} lang={lang} people={askPeople} />
              ))
            : shown.map((d) => (
                <DayCard key={`${art}-${d.iso}`} d={d} all={all} waking={daytime} picked={picked.has(d.iso)} onPick={() => tick(d.iso)} lang={lang} ctx={ctxOf(d)} own={own} people={askPeople} />
              ))}
        </div>
        <SchoolsNote lang={lang} />
      </Fold>
    </div>
  )
}
