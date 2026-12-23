import { useState } from 'react'
import { ART_NAMES, dayWord, type ArtDay } from '../../calendar/gooddays/types.ts'
import { tr, type Tr, pick } from '../../i18n/lang.ts'
import { thatDay } from '../../i18n/thatDay.ts'
import TodayTimeline from './TodayTimeline.tsx'
import { DayNotes } from '../gooddays/DayNotes.tsx'
import TermText from '../gooddays/TermText.tsx'
import { artDayLine, splitBest } from './plainToday.ts'
import { artName } from './dayParts.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { TODAY_PAGE_WORDS as W } from './words.ts'
import { Native } from '../../shared/Native.tsx'

/** One art through the day: its verdict, best time, hours and, opened, its reasons. */
export default function TodayArt({ a: day, aim, waking, now, today }: { a: ArtDay; aim: Tr; waking: boolean; now?: number; today: boolean }) {
  const [open, setOpen] = useState(false)
  const a = today ? day : { ...thatDay(day), almanac: day.almanac }
  const best = a.best ? splitBest(a.best) : null
  const hasSlots = !!a.slots?.length
  return (
    <div className="gd-art" data-ask>
      <div className="gd-art-head">
        <b>{artName(a.art)}</b> <Native of={ART_NAMES[a.art].native} name={artName(a.art)} className="today-term" />{' '}
        <span className={`grade ${a.grade.toLowerCase()}`}>{dayWord(a)}</span>
      </div>
      {!a.noView && <div className="small">{tr(artDayLine(a.grade, aim, today))}</div>}
      {best && (
        <div className="small">
          {pick(W).bestTime} {best.times}
          {best.detail && <span className="today-term">{best.detail}</span>}
        </div>
      )}
      {a.anyTime && <div className="small">{a.anyTime}</div>}
      {hasSlots ? (
        <TodayTimeline slots={a.slots} waking={waking} now={now} />
      ) : (
        <p className="small muted gd-noslots">{pick(W).wholeDayOnly}</p>
      )}
      <div className="ask-row">
        <button className="link-btn small" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? pick(W).hideTheReasons : pick(W).whyThisRating}
        </button>
        <AskAi title={artName(a.art)} />
      </div>
      {/* Folded, the reasons are still in what "Ask AI" copies. */}
      <div className="small" hidden={!open} data-ask-keep>
        {a.slotsNote && (
          <p>
            <TermText s={a.slotsNote} />
          </p>
        )}
        <ul>
          {a.reasons.map((r) => (
            <li key={r} className="harmony">
              <span className="ask-lead">{pick(W).good}: </span>
              <TermText s={r} />
            </li>
          ))}
          {a.warnings.map((r) => (
            <li key={r} className="tension">
              <span className="ask-lead">{pick(W).poor}: </span>
              <TermText s={r} />
            </li>
          ))}
        </ul>
        {/* When to set out has its own card on this page, and the cremation note is for Good days alone. */}
        <DayNotes notes={a.notes?.filter((n) => n.kind !== 'setout' && n.kind !== 'cremation')} full />
      </div>
    </div>
  )
}
