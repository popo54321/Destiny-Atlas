// The day broken into an art's own time slots, as a coloured bar and a list. Labels and notes
// from the plain word sets show their art terms in small grey type (TermText).
import { tr, pick } from '../../i18n/lang.ts'
import { hm, wakingSlots, type TimeSlot } from '../../calendar/gooddays/types.ts'
import { textOf } from '../../calendar/gooddays/term.ts'
import { SlotBar } from './SlotBar.tsx'
import { SLOT_WORD, slotEnd } from './slots.ts'
import TermText from './TermText.tsx'
import { GOODDAYS_PAGE_WORDS as W } from './words.ts'

export default function SlotTimeline({ slots, note, waking }: { slots?: TimeSlot[]; note?: string; waking: boolean }) {
  if (!slots?.length) return note ? (
      <p className="small muted gd-noslots">
        <TermText s={note} />
      </p>
    ) : null
  const shown = waking ? wakingSlots(slots) : slots
  return (
    <div className="gd-slots">
      {note && (
        <p className="small muted">
          <TermText s={note} />
        </p>
      )}
      <SlotBar slots={shown} waking={waking} hint={(s) => `${textOf(s.label)}: ${tr(SLOT_WORD[s.rating])}`} />
      <ul className="gd-slot-list small">
        {shown.map((s, i) => (
          <li key={i} className={s.rating}>
            <span className="gd-slot-time">
              {hm(s.from)}–{slotEnd(s.to)}
            </span>
            <span className={`gd-slot-rate ${s.rating}`}>{tr(SLOT_WORD[s.rating])}</span>
            <span className="gd-slot-label">
              <TermText s={s.label} />
            </span>
            {s.use && <span className="gd-slot-use">{tr(s.use)}</span>}
            {s.note && (
              <span className="gd-slot-why muted">
                {pick(W).whyThisRating}
                <TermText s={s.note} />
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
