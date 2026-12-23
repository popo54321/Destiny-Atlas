import { useState } from 'react'
import { ART_NAMES, dayWord, hm, wakingSlots, type ArtDay, type TimeSlot } from '../../calendar/gooddays/types.ts'
import { type Lang, pick } from '../../i18n/lang.ts'
import { todayIso } from '../../core/time/index.ts'
import { thatDay } from '../../i18n/thatDay.ts'
import AlmanacDetails from './AlmanacDetails.tsx'
import ClashLine from '../../calendar/ClashLine.tsx'
import { artInGroup, gradeWord } from '../../calendar/gooddays/choices.ts'
import { DayNotes } from './DayNotes.tsx'
import HoursFold from './HoursFold.tsx'
import SlotTimeline from './SlotTimeline.tsx'
import TermText from './TermText.tsx'
import { GOODDAYS_PAGE_WORDS as W } from './words.ts'
import { Native } from '../../shared/Native.tsx'

/** The good hours, joined where one runs into the next. */
function goodTimes(slots: TimeSlot[], waking: boolean): { from: number; to: number }[] {
  const out: { from: number; to: number }[] = []
  for (const s of (waking ? wakingSlots(slots) : slots).filter((x) => x.rating === 'good')) {
    const last = out[out.length - 1]
    if (last && last.to === s.from) last.to = s.to
    else out.push({ from: s.from, to: s.to })
  }
  return out
}

/** One art's verdict on a day: best time, its reasons, the hours (folded) and, for the almanac, its full details. */
export default function ArtBlock({ a: day, iso, showName, waking, lang, notes = true }: { /** Off where the page says the day's notes once for two people. */ notes?: boolean; a: ArtDay; iso: string; showName: boolean; waking: boolean; lang: Lang }) {
  const [open, setOpen] = useState(false)
  const a = iso === todayIso() ? day : { ...thatDay(day), almanac: day.almanac }
  const al = a.almanac
  const good = goodTimes(a.slots ?? [], waking)
  return (
    <div className="gd-art">
      {showName && (
        <div className="gd-art-head">
          <b>{artInGroup(a.art, lang)}</b> <Native of={ART_NAMES[a.art].native} name={artInGroup(a.art, lang)} className="small muted" />{' '}
          <span className={`grade ${a.grade.toLowerCase()}`}>{dayWord(a, lang)}</span>
        </div>
      )}
      {a.best && (
        <div className="small">
          {pick(W, lang).bestTime}
          <TermText s={a.best} />
        </div>
      )}
      {!a.slots?.length && <SlotTimeline note={a.slotsNote} waking={waking} />}
      {!a.best && good.length > 0 && (
        <div className="small">
          {pick(W, lang).goodTimes}
          {good.map((g) => `${hm(g.from)}–${g.to >= 1440 ? '24:00' : hm(g.to)}`).join(lang === 'th' ? ' ' : ', ')}
        </div>
      )}
      {!good.length && a.anyTime && <div className="small">{a.anyTime}</div>}
      <ul className="small">
        {a.reasons.map((r) => (
          <li key={r} className="harmony">
            <span className="ask-lead">{gradeWord('Good', lang)}: </span>
            <TermText s={r} />
          </li>
        ))}
        {a.warnings.map((r) => (
          <li key={r} className="tension">
            <span className="ask-lead">{gradeWord('Avoid', lang)}: </span>
            <TermText s={r} />
          </li>
        ))}
      </ul>
      {notes && <DayNotes notes={a.notes} full />}
      {!!a.slots?.length && <HoursFold slots={a.slots} note={a.slotsNote} waking={waking} lang={lang} />}
      {al && (
        <>
          <ClashLine iso={iso} lang={lang} />
          <button className="link-btn small" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open
              ? pick(W, lang).hideTheAlmanacDetails
              : pick(W, lang).detailsTheFullChinese}
          </button>
          {open && <AlmanacDetails al={al} iso={iso} lang={lang} />}
        </>
      )}
    </div>
  )
}
