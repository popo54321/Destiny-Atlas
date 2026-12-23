// The day as a coloured bar with its scale, over the list of hours on Good days (SlotTimeline) and
// Today (TodayTimeline).
import { WAKING } from '../../core/time/index.ts'
import { hm, type TimeSlot } from '../../calendar/gooddays/types.ts'
import { slotEnd } from './slots.ts'

/** `now`, in minutes after local midnight, draws a "now" line on the bar. */
export function SlotBar({ slots, waking, now, hint }: { slots: TimeSlot[]; waking: boolean; now?: number; /** What a slot is, in the hint over its piece of the bar. */ hint: (s: TimeSlot) => string }) {
  const start = waking ? WAKING.from : 0
  const end = waking ? WAKING.to : 1440
  const at = (minute: number) => `${((minute - start) / (end - start)) * 100}%`
  return (
    <>
      <div className="gd-bar" aria-hidden="true">
        {slots.map((s, i) => (
          <span key={i} className={`gd-seg ${s.rating}${s.split ? ' split' : ''}`} style={{ left: at(s.from), width: `${((s.to - s.from) / (end - start)) * 100}%` }} title={`${hm(s.from)}–${slotEnd(s.to)} ${hint(s)}`} />
        ))}
        {now != null && now >= start && now <= end && <span className="gd-now" style={{ left: at(now) }} />}
      </div>
      <div className="gd-bar-scale small muted" aria-hidden="true">
        <span>{hm(start)}</span>
        <span>{hm((start + end) / 2)}</span>
        <span>{slotEnd(end)}</span>
      </div>
    </>
  )
}
