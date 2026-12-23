// The Good days tab, answer first (ROADMAP J20): the arts and the search sit behind Adjust, one
// card gives the best days in the range, and every day's reasons and hours and the calendar file
// sit in the fold below.
// The parts are in this folder: ArtPicker, SearchControls, SearchNotes, DayCard
// (with ArtBlock and AlmanacDetails), CalendarFileCard and SchoolsNote.
import { useCallback, useEffect, useMemo, useState } from 'react'
import { isWide, useLens } from '../../shared/lens/lens.ts'
import NoSlot from '../../shared/lens/NoSlot.tsx'
import { noneHas } from '../../arts/registry.ts'
import { LENS_WORDS } from '../../shared/lens/words.ts'
import { shortDate } from '../../i18n/dates.ts'
import type { ArtId } from '../../arts/types.ts'
import '../../calendar/calendar.css'
import './gooddays.css'
import '../../people/people.css'
import { PURPOSES, purposeById } from '../../calendar/purposes.ts'
import { BANGKOK, addDays } from '../../core/time/index.ts'
import type { Place } from '../../chart/engine/places.ts'
import type { GdPerson } from '../../calendar/gooddays/person.ts'
import { findDays, rankDays, type DayResult } from '../../calendar/gooddays/finder.ts'
import { ART_ORDER, noViewLine, type DayCtx } from '../../calendar/gooddays/types.ts'
import { useThaiRegion } from '../../shared/thaiRegion/thaiRegion.ts'
import { RegionFold } from '../../shared/thaiRegion/RegionChoice.tsx'
import { REGION_PURPOSES } from '../../arts/thaiRules.ts'
import { useTradition } from '../../shared/tradition.ts'
import { TraditionPicker } from '../../shared/agree/AgreeBlock.tsx'
import { AGREE_WORDS } from '../../core/agree/index.ts'
import { usePageArt } from '../../systems/pageTheme.ts'
import { familyInfo } from '../../systems/groups.ts'
import { useLang } from '../../i18n/lang.ts'
import { GROUP_THEME } from '../../systems/themes.ts'
import { personFor, usePersonChart } from '../../people/usePerson.ts'
import { personLabel } from '../../people/people.ts'
import PersonSelect from '../../people/PersonSelect.tsx'
import { byPair, pairDays, rankPairs, type PairDay } from '../../calendar/gooddays/pair.ts'
import { PairBest, PairDayCard } from './PairDays.tsx'
import { memoBy } from '../../shared/agree/memo.ts'
import { PAIR_WORDS } from './pairWords.ts'
import { usePairDays } from './usePairDays.ts'
import { FOR_TWO, WEDDING, bestForBoth, hoursForBoth } from './pairView.ts'
import WeddingCustoms from './WeddingCustoms.tsx'
import { homePlace, placeNameIn, useHomeTown } from '../../shared/homeTown/homeTown.ts'
import { timesPlace, type TimesChoice } from './timesPlace.ts'
import { dayEvents, fileName, pairEvents, type EventShape } from './calendarFile.ts'
import { downloadIcs, toIcs } from '../../calendar/ics.ts'
import { KEYS, write } from '../../core/store/index.ts'
import { clearGoodDaysAsk, peekGoodDaysAsk } from './handoff.ts'
import { MAX_ALL, MAX_ONE, artInGroup, chosenArts, groupOfChoice, loadArt, pageChoice, today, type Choice, type SortBy, type When } from '../../calendar/gooddays/choices.ts'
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
  const [lang] = useLang()
  const { arts } = useLens()
  if (!noneHas(arts, 'goodDays')) return <GoodDays />
  return (
    <div className="calendar good-days">
      <h2>{pickWords(W, lang).goodDayFinder}</h2>
      <NoSlot arts={arts} slot="goodDays" lang={lang} />
    </div>
  )
}

function GoodDays() {
  const chart = usePersonChart()
  const who = chart.view
  const [lang] = useLang()
  const w = pickWords(W, lang)
  // A festival's "find a good day" link sets the first search (handoff.ts).
  const [ask] = useState(peekGoodDaysAsk)
  const [savedArt, setArtState] = useState<Choice>(() => ask?.art ?? loadArt())
  // The app-wide choice of what to see (ROADMAP J16) limits the arts. Several arts are read
  // together only when the person combines them; otherwise the page reads one art at a time.
  const lens = useLens()
  const inLens = ART_ORDER.filter(lens.has)
  const wide = isWide(lens.lens) && lens.combined
  const lensId = lens.lens
  const art = pageChoice(savedArt, lens.lens, lens.combined)
  const chosenGroup = groupOfChoice(art)
  usePageArt(art === 'all' || (art.includes(':') && !chosenGroup) ? null : chosenGroup ? GROUP_THEME[familyInfo(chosenGroup).groups[0]] : (art as ArtId))
  /** The choice's name in a calendar file's event ids. It never changes, so a file saved again replaces its events. */
  const fileKey = chosenGroup ? `group-${chosenGroup}` : art.replace(':', '-')
  const setArt = (a: Choice) => {
    setArtState(a)
    write(KEYS.goodDaysArt, a) // storage full or blocked: the choice still holds for this visit
  }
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
  const [placeChoice, setPlaceChoice] = useState<TimesChoice>(() => (homePlace() ? 'home' : 'bangkok'))
  const home = useHomeTown()
  const [town, setTown] = useState<Place | null>(null)
  const purpose = purposeById(purposeId) ?? PURPOSES[0]
  const place = timesPlace(placeChoice, town, who?.birthPlace ?? null, home)
  const placeName = place === BANGKOK ? w.bangkokPlace : placeNameIn(place, lang)
  const arts = chosenArts(art, wide, lens.lens)
  const all = arts.length > 1
  const max = all ? MAX_ALL : MAX_ONE
  const span = Math.min(Math.max(days || 1, 1), max)
  const person = useChart && who ? who.views : null
  const [own] = useTradition()
  // A second person (ROADMAP J38): every day is then read for both. Kept for this visit only, so a
  // later search for one person never quietly reads two.
  const people = chart.people
  const [secondId, setSecondId] = useState(ask?.with ?? '')
  const second = secondId && secondId !== chart.person.id ? people.people.find((x) => x.id === secondId) : undefined
  const whoB = useMemo(() => (second ? personFor(people, second, lang).view : null), [people, second, lang])
  const personB = person && whoB ? whoB.views : null
  const two = useMemo(() => (person && personB ? { a: person, b: personB } : null), [person, personB])
  const names = { a: personLabel(chart.person, people.people.indexOf(chart.person), lang), b: second ? personLabel(second, people.people.indexOf(second), lang) : '' }
  const p2 = pickWords(PAIR_WORDS, lang)
  // The region changes the Thai day rules (ROADMAP J66), so the search is read again when it does.
  const [region] = useThaiRegion()
  const [hideSplit, setHideSplit] = useState(false)

  /** The search read for a person: all its days, or `n` of them starting `skip` days in. */
  const read = useCallback((forWhom: GdPerson | null, skip = 0, n = span) => {
    const [y, m, d] = from.split('-').map(Number)
    if (!y || !m || !d) return []
    void region // thaiDay reads the setting itself
    return findDays(chosenArts(art, wide, lensId), {
      purpose,
      from: addDays({ year: y, month: m, day: d }, skip),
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
  }, [art, wide, lensId, purpose, from, span, when, daytime, place, lang, own, region])
  const results = useMemo(() => (two ? [] : read(person)), [read, person, two])
  // Two people are twice the work, so their days are read in slices and the page stays free.
  const forPair = usePairDays(two, read, span)
  const pairs = forPair.days

  /** A split day: the headline result is Split (the traditions disagree, and the user's tradition has not settled it). */
  const isSplit = (d: DayResult) => d.together?.head.verdict === 'split'
  const kept = hideSplit ? results.filter((d) => !isSplit(d)) : results
  const ranked = rankDays(kept)
  /** The day as the arts read it, for working out the other topics on a card. */
  const ctxOf = (d: DayResult): DayCtx => ({ date: d.date, iso: d.iso, weekday: d.weekday, purpose, person, place, daytimeOnly: daytime, lang, plain: true })
  const byDate = (list: DayResult[]) => [...list].sort((a, b) => a.iso.localeCompare(b.iso))
  const everyDay = sortBy === 'score' ? [...kept].sort((a, b) => b.score - a.score || a.iso.localeCompare(b.iso)) : kept
  const shown = showAll ? everyDay : sortBy === 'score' ? ranked.slice(0, 10) : byDate(ranked.slice(0, 10))
  const keptPairs = hideSplit ? pairs.filter((d) => !isSplit(d.a) && !isSplit(d.b)) : pairs
  const rankedPairs = rankPairs(keptPairs)
  const shownPairs = (showAll ? keptPairs : rankedPairs.slice(0, 10)).slice().sort(sortBy === 'score' ? byPair : (a, b) => a.iso.localeCompare(b.iso))
  const hours = (d: PairDay) => (two ? memoBy(d, `hours|${purpose.id}|${own}`, () => hoursForBoth(d, two, purpose, own)) : null)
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
  const tickedPairs = pairs.filter((d) => picked.has(d.iso))
  const savePairs = (list: PairDay[]) => {
    if (!list.length || !two) return
    // The file is in the app's language. Thai uses the screen's own plain words, English the ordinary wording.
    const forFile = list.map((x) => {
      if (lang === 'th') return { d: x, best: shape === 'best' ? bestForBoth(hours(x)) : undefined }
      const opts = { purpose, from: x.a.date, days: 1, place, daytimeOnly: daytime, own }
      const d = pairDays(findDays(arts, { ...opts, person: two.a }), findDays(arts, { ...opts, person: two.b }))[0] ?? x
      return { d, best: shape === 'best' ? bestForBoth(hoursForBoth(d, two, purpose, own)) : undefined }
    })
    const events = pairEvents(forFile, names, { purpose, place, lang, key: `${fileKey}-pair` })
    downloadIcs(`good-days-${purpose.id}-for-two.ics`, toIcs(events, fileName(purpose, lang)))
  }
  const tickedDays = results.filter((d) => picked.has(d.iso))
  const save = (list: DayResult[]) => {
    if (!list.length) return
    // The file is in the app's language. Thai uses the screen's own plain words, with each art's term in
    // brackets. English keeps the ordinary wording, so every day is worked out again for it.
    const forFile = lang === 'th' ? list : list.map((r) => {
      const [y, m, d] = r.iso.split('-').map(Number)
      return findDays(chosenArts(art, wide, lensId), { purpose, from: { year: y, month: m, day: d }, days: 1, person, place, daytimeOnly: daytime })[0] ?? r
    })
    const events = dayEvents(byDate(forFile), { purpose, place, lang, name: person && who ? personLabel(who.person, who.index, lang) : undefined, waking: daytime, shape, key: fileKey })
    downloadIcs(`good-days-${purpose.id}-${list.length === 1 ? list[0].iso : `${byDate(list)[0].iso}-on`}.ics`, toIcs(events, fileName(purpose, lang)))
  }

  const artChoice = wide ? (
    <ArtPicker art={art} setArt={setArt} chosenGroup={chosenGroup} arts={arts} all={all} inLens={inLens} lang={lang} />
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
  const search = `${w.searchLine(lang === 'th' ? purpose.th : purpose.en, span, shortDate(from, lang))}${two ? ` · ${p2.searchFor(names.a, names.b)}` : ''}${artLine}`
  const askPeople = !useChart || !who ? [] : two && second ? [who.person, second] : [who.person]

  /** For the wedding customs: the women the days are read for, and the good days found. */
  const brides = [person && { name: names.a, p: person }, personB && { name: names.b, p: personB }].flatMap((x) => (x && x.p.chart.input.gender === 'female' ? [{ name: x.name, animal: x.p.yearBranch }] : []))
  const goodIsos = (two ? keptPairs : kept).filter((d) => d.grade === 'Good' || d.grade === 'Excellent').map((d) => d.iso)

  const shareCard = goodDaysCard(ranked, purpose, lang)

  return (
    <div className="calendar good-days" data-ask-in={`${w.goodDayFinder} · ${search} · ${placeName}`}>
      <h2>{w.goodDayFinder}</h2>
      {/* Answer first (ROADMAP J20): the search behind Adjust, one card with the best days, the rest folded. */}
      <AdjustRow className="gd-adjust" title={w.adjustTitle} summary={search}>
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
          second={secondChoice}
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
      {forTwo && secondChoice}
      {forTwo && who && people.people.length < 2 && (
        <p className="small">
          {p2.addOther} <a href="#people">{p2.addOtherButton}</a>
        </p>
      )}
      {second && !whoB && (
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
      {WEDDING.has(purpose.id) && <WeddingCustoms arts={arts} north={region === 'chiangmai'} brides={brides} from={from} days={goodIsos} lang={lang} />}
      <Fold main className="gd-every" title={w.everyDay} note={w.everyDayNote} openTitle={w.hideEveryDay}>
        {!wide && <ArtMethods arts={arts} lang={lang} />}
        <PurposeNote purpose={purpose} lang={lang} arts={arts} />
        {art === 'ziwei' && <ZiweiNote purpose={purpose} lang={lang} />}
        <p>
          {two ? !forPair.ready ? p2.working(span) : p2.found(keptPairs.filter((d) => d.fit === 'both').length, pairs.length) : w.goodOrFairDays(ranked.length, results.length)}{' '}
          <button className="link-btn" onClick={() => setShowAll(!showAll)}>
            {showAll
              ? w.showBest10
              : sortBy === 'score'
                ? w.showEveryDayBest
                : w.showEveryDay}
          </button>
        </p>
        {two ? (
          <CalendarFileCard shape={shape} setShape={setShape} tickedDays={tickedPairs} ranked={rankedPairs} save={savePairs} all={all} lang={lang} />
        ) : (
          <CalendarFileCard shape={shape} setShape={setShape} tickedDays={tickedDays} ranked={ranked} save={save} all={all} lang={lang} />
        )}
        {all && !two && <p className="small muted gd-legend">{w.marksKey}</p>}
        <div className="good-list">
          {two
            ? shownPairs.map((d) => (
                <PairDayCard key={`${art}-${d.iso}-${second?.id}`} d={d} names={names} hours={hours(d)} waking={daytime} picked={picked.has(d.iso)} onPick={() => pick(d.iso)} lang={lang} people={askPeople} />
              ))
            : shown.map((d) => (
            <DayCard key={`${art}-${d.iso}`} d={d} all={all} waking={daytime} picked={picked.has(d.iso)} onPick={() => pick(d.iso)} lang={lang} ctx={ctxOf(d)} own={own} people={askPeople} />
          ))}
        </div>
        <SchoolsNote lang={lang} />
      </Fold>
    </div>
  )
}
