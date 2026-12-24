// The day's hours on Home's "Your day" card, as a small graph: tall for good, middling for ordinary,
// low for poor, so the height says it as well as the colour. The hours are the ones Today lists, and
// the row of best hours under it says them in words, so a screen reader passes over the drawing.
import { SLOT_WORD, slotEnd } from '../gooddays/slots.ts'
import { hm, type SlotRating, type TimeSlot } from '../../calendar/gooddays/types.ts'
import { WAKING } from '../../core/time/index.ts'
import { useWords } from '../../core/text/t.ts'
import { tr } from '../../i18n/lang.ts'
import { YOUR_DAY_WORDS } from './yourDayWords.ts'

const RATINGS: readonly SlotRating[] = ['good', 'fair', 'poor']

/** Neighbours that are rated the same, as one piece. */
function pieces(slots: readonly TimeSlot[]): { from: number; to: number; rating: SlotRating }[] {
  const out: { from: number; to: number; rating: SlotRating }[] = []
  for (const { from, to, rating } of slots) {
    const last = out[out.length - 1]
    if (last && last.rating === rating && last.to === from) last.to = to
    else out.push({ from, to, rating })
  }
  return out
}

/** `now`: minutes after midnight, or -1 when the day isn't today. */
export default function HoursGraph({ slots, waking, now }: { slots: readonly TimeSlot[]; waking: boolean; now: number }) {
  const w = useWords(YOUR_DAY_WORDS)
  const start = waking ? WAKING.from : 0
  const end = waking ? WAKING.to : 1440
  const at = (minute: number) => `${((Math.min(Math.max(minute, start), end) - start) / (end - start)) * 100}%`
  const width = (from: number, to: number) => `${((Math.min(to, end) - Math.max(from, start)) / (end - start)) * 100}%`
  const on = now >= start && now <= end
  return (
    <div className="hours-graph" aria-hidden="true">
      <p className="hours-title">{w.hoursGraph}</p>
      <div className="hours-plot">
        {pieces(slots)
          .filter((s) => s.to > start && s.from < end)
          .map((s) => (
            <span key={s.from} className={`hours-bar ${s.rating}`} style={{ left: at(s.from), width: width(s.from, s.to) }} />
          ))}
        {on && <span className="hours-now" style={{ left: at(now) }} />}
      </div>
      <div className="hours-scale">
        {[0, 1, 2, 3, 4].map((i) => {
          const m = start + ((end - start) * i) / 4
          return <span key={i}>{m >= 1440 ? slotEnd(m) : hm(m)}</span>
        })}
      </div>
      <div className="hours-key">
        {RATINGS.map((r) => (
          <span key={r}>
            <i className={`hours-dot ${r}`} /> {tr(SLOT_WORD[r])}
          </span>
        ))}
        {on && (
          <span>
            <i className="hours-dot line" /> {w.hoursNow}
          </span>
        )}
      </div>
    </div>
  )
}
