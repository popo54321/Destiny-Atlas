// The person's reading for one day, shown on the Today tab and, for a tapped
// day, on the Calendar tab. Answer first (ROADMAP J18): the choices sit behind
// "Adjust" (DayControls), then one card answers (DayVerdict, or EachArtAnswer
// when several arts answer on their own), "Why?" opens the rest (the topics,
// RightNowList, TodayArt for each art), and the lucky colours (DayLuck) fold up.
import { useState, type ReactNode } from 'react'
import type { ArtId } from '../../arts/types.ts'
import '../../calendar/calendar.css'
import '../gooddays/gooddays.css'
import './today.css'
import { nearestAgreedDay, run } from '../../calendar/gooddays/agree.ts'
import { hm, noViewLine, wakingSlots, type ArtDay } from '../../calendar/gooddays/types.ts'
import { AGREE_WORDS } from '../../core/agree/index.ts'
import { useTradition } from '../../shared/tradition.ts'
import { memoBy } from '../../shared/agree/memo.ts'
import { AgreeRows, TraditionPicker } from '../../shared/agree/AgreeBlock.tsx'
import { thatDay } from '../../i18n/thatDay.ts'
import { dayRows, daySentence } from '../../shared/agree/rows.ts'
import { personLabel } from '../../people/people.ts'
import { dayLuck } from '../../lucky/forPerson.ts'
import { cardPerson } from '../../shared/picture/cardPerson.ts'
import { SharePicture } from '../../shared/picture/SharePicture.tsx'
import { dayCard } from './shareCard.ts'
import { usePerson } from '../../people/usePerson.ts'
import { useLens } from '../../shared/lens/lens.ts'
import NoSlot from '../../shared/lens/NoSlot.tsx'
import { noneHas } from '../../arts/registry.ts'
import { EachOnItsOwn } from '../../shared/lens/LensSwitch.tsx'
import { FAMILIES, familyOf, groupOfArt } from '../../systems/groups.ts'
import { combinedSlots, nextGood, slotAt } from './today.ts'
import { readsHours } from './dayCard.ts'
import { addDays, isoOf, todayAt } from '../../core/time/index.ts'
import { todayEvents } from '../gooddays/calendarFile.ts'
import { tr, useLang, type Tr } from '../../i18n/lang.ts'
import { longDate } from '../../i18n/dates.ts'
import { thaiList } from '../../i18n/thai.ts'
import { KEYS, writeJson } from '../../core/store/index.ts'
import { useHomeTown } from '../../shared/homeTown/homeTown.ts'
import { answerOfOne, dayAnswer, placeOfSaved, purposeOfSaved } from './dayAnswer.ts'
import { artName, load, placeName, weekdayOf, type Saved } from './dayParts.ts'
import { useClock } from './useClock.ts'
import DayControls from './DayControls.tsx'
import DayVerdict from './DayVerdict.tsx'
import DayOwn from './DayOwn.tsx'
import { dailyArt, dailyOf } from './daily.ts'
import DayLuck from './DayLuck.tsx'
import SetOut from './SetOut.tsx'
import MoonRhyme from './MoonRhyme.tsx'
import RightNowList from './RightNowList.tsx'
import TodayArt from './TodayArt.tsx'
import TodayTimeline from './TodayTimeline.tsx'
import EachArtAnswer from './EachArtAnswer.tsx'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { TODAY_PAGE_WORDS as W } from './words.ts'
import { pick as pickWords } from '../../i18n/lang.ts'
import { Native } from '../../shared/Native.tsx'

/**
 * The person's reading for one day: every art's verdict, the hours, lucky
 * colours and numbers. With no `iso` it reads today and follows the clock (the
 * Today tab). With an `iso` (the Calendar tab's tapped day) it reads that day;
 * if that day is today at the chosen place it still shows "right now", and on
 * any other day the parts about the present moment are left out. With `wide`
 * (the Today tab on a computer, ROADMAP J21) the answer card and the lucky
 * colours sit in a column beside "Why?", which starts open. `after` is shown right
 * under the answer (the Today tab's festivals, J39). With `askAll`, the "Ask AI" at the end takes the
 * whole panel around the reading (the Calendar's day panel), not the reading alone.
 */
export function DayReading({ iso: day, head, after, wide = false, askAll = false }: { iso?: string; head?: ReactNode; after?: ReactNode; wide?: boolean; askAll?: boolean }) {
  const who = usePerson()
  const [lang] = useLang()
  const [saved, setSaved] = useState(load)
  const set = (patch: Partial<Saved>) => {
    const next = { ...saved, ...patch }
    setSaved(next)
    writeJson(KEYS.today, next) // storage blocked: the choice still holds for this visit
  }
  useHomeTown() // placeOfSaved reads the town itself
  const place = placeOfSaved(saved, who)
  const purpose = purposeOfSaved(saved)
  const aim: Tr = { en: purpose.en, th: purpose.th }
  const clock = useClock()
  const now = todayAt(place.timeZone, clock)
  const iso = day ?? now.iso
  /** The day read is today, the reader's own date (core/time/today.ts). */
  const live = iso === now.iso
  const [year, month, dd] = iso.split('-').map(Number)
  const date = live ? now.date : { year, month, day: dd }
  const weekday = live ? now.weekday : weekdayOf(date)
  /** The minute of the day for the "now" marks: none on any day but today, and none while the place of the hours is on another date. */
  const minute = live ? (now.minute ?? undefined) : undefined
  const nowMinute = minute ?? -1
  const pick = (today: Tr, other: Tr) => tr(live ? today : other)
  /** The arts' words speak of today; on another day they speak of that day. */
  const about = <T,>(x: T): T => (live ? x : thatDay(x))
  const { waking } = saved
  const person = who?.views ?? null

  // Only the arts in the app-wide choice of what to see (ROADMAP J16), then the page's own filter.
  // The home page's line comes from the same place (dayAnswer.ts), so the two always agree.
  const [own] = useTradition()
  const lens = useLens()
  const whole = dayAnswer({ iso, saved, who, lens, own, lang })
  const { ctx, allArts, arts, oneAnswer, ag, grade } = whole
  const toggle = (a: ArtId) => set({ hidden: saved.hidden.includes(a) ? saved.hidden.filter((x) => x !== a) : [...saved.hidden, a] })
  const ids = arts.map((a) => a.art)
  /** One art is read, so nothing on the page speaks of several arts agreeing. */
  const solo = arts.length === 1
  // The nearest day every tradition agrees on, worked out only when a split is shown, once per row.
  const nearest = (row: string) =>
    memoBy(arts, `nearest|${own}|${row}`, () => {
      const found = nearestAgreedDay(row as 'purpose', ctx, ids, { own })
      return found ? pickWords(AGREE_WORDS, lang).nearestDay(longDate(found, lang)) : null
    })
  const hourOpts = { person, purpose, own }
  const together = combinedSlots(arts, lang, hourOpts)
  const here = live ? slotAt(together, nowMinute) : undefined
  const next = live ? nextGood(together, nowMinute) : undefined
  const goodStretches = (waking ? wakingSlots(together) : together).filter((s) => s.rating === 'good')
  const byGroup = FAMILIES.map((g) => ({ g, arts: arts.filter((a) => familyOf(groupOfArt(a.art)).id === g.id) })).filter((x) => x.arts.length)
  const noSlots = arts.filter((a) => !a.slots?.length)
  // The calendar file follows the app's language, as Good days' does: Thai uses the screen's own plain words,
  // English the ordinary wording, so it is built from a run of its own.
  const fileArts = lang === 'th' ? arts : memoBy(arts, 'file', () => ids.map((a) => run(a, { ...ctx, plain: false }, purpose)).filter((a): a is ArtDay => !!a))
  // A day already gone has no good times left to add; a day ahead keeps all of them.
  const fileFrom = minute ?? (iso > now.placeIso ? -1 : 1440)
  const events = todayEvents(date, combinedSlots(fileArts, lang, hourOpts), fileFrom, fileArts, { purpose, place, lang, name: who && person ? who.name : undefined, waking })

  // The person's own day (ROADMAP J75), as on Home. With several arts apart, one of those with a daily reading of its own gives it.
  const when = live ? 'today' : iso === isoOf(addDays(now.date, 1)) ? 'tomorrow' : 'other'
  const personal = dailyArt(arts.map((a) => a.art))
  const ownDay = (named: boolean) => {
    const daily = oneAnswer ? dailyOf(whole) : personal && person ? dailyOf(answerOfOne(whole, personal, own)) : null
    return daily && <DayOwn daily={daily} iso={iso} when={when} lang={lang} named={named} best={oneAnswer ? solo : true} />
  }
  // Answer first (ROADMAP J18): one card with the verdict, the good hours and what to do.
  const answer = (
    <>
      {arts.length > 1 && !lens.combined && <EachOnItsOwn lang={lang} />}
      {grade && ag && (
        <DayVerdict
          grade={grade}
          head={about(ag.head)}
          sentence={daySentence(ag, lang)}
          nearest={nearest}
          lang={lang}
          aim={aim}
          live={live}
          pick={pick}
          here={here}
          next={next}
          nowMinute={nowMinute}
          goodStretches={goodStretches}
          hasHours={readsHours(arts)}
          events={events}
          iso={iso}
          purpose={purpose}
          ctx={ctx}
          arts={ids}
          own={own}
          word={solo ? arts[0].word : undefined}
          silent={about(noViewLine(arts))}
        >
          {ownDay(!solo)}
        </DayVerdict>
      )}
      {!oneAnswer && arts.length > 1 && <EachArtAnswer arts={arts} aim={aim} live={live} lang={lang} />}
      {!oneAnswer && arts.length > 1 && personal && person && (
        <div className="card" data-ask>
          <h3 className="own-title">{artName(personal)}</h3>
          {ownDay(false)}
        </div>
      )}
    </>
  )
  // The old Thai table of times to leave home (ROADMAP J66), when Thai is read. It moves no grade and no hour above.
  const thai = arts.find((a) => a.art === 'thai')
  const setOut = thai && <SetOut date={date} clock={live ? clock : undefined} timeZone={place.timeZone} slots={thai.slots} waking={waking} />
  const rhyme = thai && <MoonRhyme date={date} thai={thai} today={live} />
  // Whether it speaks of someone is the reader's to choose in the panel.
  const share = arts.length > 0 && (
    <SharePicture
      name={`holy-moo-${iso}`}
      card={() => dayCard({ iso, live, grade, arts, aim, luck: dayLuck(date, weekday, person, lens.arts), lang })}
      people={who ? [cardPerson(who.person, who.index, lang)] : []}
    />
  )
  // "Why?": the topics, the hours of all the arts together and each art through the day.
  const why = (
    <>
      {arts.length > 0 && (
        <details className="today-why" open={wide || undefined}>
          <summary className="btn today-why-btn" data-no-ask>
            <span className="today-why-closed">
              {pickWords(W).why} <span className="today-why-more">{pickWords(W).whyMore}</span>
            </span>
            <span className="today-why-open">{pickWords(W).hideWhy}</span>
          </summary>
          {lens.combined && ag && <AgreeRows rows={about(dayRows(ag, lang))} lang={lang} nearest={nearest} note={<TraditionPicker lang={lang} compact />} />}
          {grade && !solo && (
            <>
              <h4>{pickWords(W).allArtsTogetherThrough}</h4>
              <TodayTimeline plainLabel slots={together} waking={saved.waking} now={minute} note={pickWords(W).stretchHelp} />
            </>
          )}

          {minute !== undefined && !solo && <RightNowList arts={arts} nowMinute={minute} />}
          {noSlots.length > 0 && !solo && (
            <p className="small muted">
              {pickWords(W).theWholeDayOnly(noSlots.map((a) => artName(a.art)).join(', '), noSlots.length > 1 ? 'judge' : 'judges', noSlots.length > 1 ? 'they are' : 'it is', thaiList(noSlots.map((a) => artName(a.art))))}
            </p>
          )}

          <h3>{solo ? pickWords(W).theDayHourByHour : pickWords(W).eachArtThroughDay}</h3>
          <p className="small muted" data-no-ask>{pickWords(W).barsHelp(purpose.en, purpose.th)}</p>
          {byGroup.map(({ g, arts: list }) => (
            <div key={g.id} className="gd-culture">
              <h4 className="gd-culture-name">
                {tr(g.name)} <Native of={g.native} name={tr(g.name)} className="today-term" />
              </h4>
              {list.map((a) => (
                <TodayArt key={a.art} a={a} aim={aim} waking={saved.waking} now={minute} today={live} />
              ))}
            </div>
          ))}
          <p className="small muted">{pickWords(W).hoursCaveat}</p>
          <details className="today-details small">
            <summary>{pickWords(W).detailsHowEachArt}</summary>
            <p className="today-term">{pickWords(W).theTwelveDoubleHours}</p>
          </details>
        </details>
      )}
    </>
  )
  const luck = <DayLuck pick={pick} person={person} whoName={who ? personLabel(who.person, who.index, lang) : undefined} date={date} weekday={weekday} arts={lens.arts} today={live} />

  return (
    <div className="calendar good-days today-page" data-ask={askAll ? undefined : ''} data-ask-in={[longDate(iso), pickWords(W).readFor(tr(aim)), pickWords(W).timesAreFor(place.name, placeName(place))].join(' · ')}>
      {head}
      <p className="today-when">
        <b>{longDate(iso)}</b>{' '}
        · {tr(minute !== undefined ? { en: W.en.in(hm(minute), place.name, placeName(place)), th: W.th.in(hm(minute), place.name, placeName(place)) } : { en: W.en.timesAreFor(place.name, placeName(place)), th: W.th.timesAreFor(place.name, placeName(place)) })}
        {who ? (
          <span className="muted"> · {pickWords(W).for(personLabel(who.person, who.index, lang))}</span>
        ) : (
          <span className="muted">
            {' '}
            · {pickWords(W).aGeneralReading} <a href="#people">{pickWords(W).addBirthDetails}</a>
          </span>
        )}
      </p>

      <DayControls purpose={purpose} saved={saved} set={set} who={who} allArts={allArts} toggle={toggle} />
      {noneHas(lens.arts, 'goodDays') ? <NoSlot arts={lens.arts} slot="goodDays" lang={lang} /> : arts.length === 0 && <p className="card small">{pickWords(W).noArtIsChosen}</p>}

      {wide ? (
        // On a computer (ROADMAP J21): the answer beside the hours and the detail.
        <div className="today-cols">
          <div className="today-answer-col">
            {answer}
            {setOut}
            {after}
            {share}
            {rhyme}
            {luck}
          </div>
          <div className="today-detail-col">{why}</div>
        </div>
      ) : (
        <>
          {answer}
          {setOut}
          {after}
          {share}
          {why}
          {rhyme}
          {luck}
        </>
      )}
      {arts.length > 0 && <AskAi whole={askAll ? 'all' : 'page'} title={live ? `${pickWords(W).today}: ${longDate(iso)}` : longDate(iso)} />}
    </div>
  )
}
