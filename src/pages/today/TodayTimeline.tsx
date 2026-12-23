// The day's hours on the Today page, as a coloured bar and a list. It draws
// the same bar as the Good days SlotTimeline, but each hour leads with what it
// is good for in plain words; the art's own name for the hour (戊午 Horse hour,
// Abhijit muhurta and the like) sits in small grey type, and the
// reason for its rating is in the plain words Good days uses.
import { tr, pick } from '../../i18n/lang.ts'
import { hm, wakingSlots, type TimeSlot } from '../../calendar/gooddays/types.ts'
import { SlotBar } from '../gooddays/SlotBar.tsx'
import { SLOT_WORD, slotEnd } from '../gooddays/slots.ts'
import TermText from '../gooddays/TermText.tsx'
import { slotWords } from './plainToday.ts'
import { TODAY_PAGE_WORDS as W } from './words.ts'
import { AGREE_WORDS } from '../../core/agree/index.ts'
import '../../shared/agree/agree.css'

/** `plainLabel` marks slots whose labels are already everyday words. */
export default function TodayTimeline({ slots, note, waking, now, plainLabel = false }: { slots?: TimeSlot[]; note?: string; waking: boolean; now?: number; plainLabel?: boolean }) {
  if (!slots?.length) return note ? <p className="small muted gd-noslots">{note}</p> : null
  const shown = waking ? wakingSlots(slots) : slots
  return (
    <div className="gd-slots">
      {note && <p className="small muted">{note}</p>}
      <SlotBar slots={shown} waking={waking} now={now} hint={(s) => `${tr(SLOT_WORD[s.rating])}: ${slotWords(s, plainLabel).lead}`} />
      <ul className="gd-slot-list small">
        {shown.map((s, i) => {
          const isNow = now != null && now >= s.from && now < s.to
          const w = slotWords(s, plainLabel)
          return (
            <li key={i} className={`${s.rating}${isNow ? ' now' : ''}${s.split ? ' split' : ''}`}>
              <span className="gd-slot-time">
                {hm(s.from)}–{slotEnd(s.to)}
              </span>
              <span className={`gd-slot-rate ${s.rating}`}>{tr(SLOT_WORD[s.rating])}</span>
              <span className="gd-slot-label">
                {isNow && <b className="gd-now-tag">{pick(W).now} </b>}
                {w.lead}
                {s.split && <span className="agree-split-tag"> ({pick(AGREE_WORDS).splitHour})</span>}
              </span>
              {w.term && <span className="today-term">{w.term}</span>}
              {s.note && (
                <span className="gd-slot-why muted">
                  {pick(W).whyThisRatingLead}
                  <TermText s={s.note} />
                </span>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
