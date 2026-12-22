// One art's hours on a Good days card, folded (ROADMAP J47): ten cards of thirteen hours each hid
// the days themselves. The best time stays above it. Paper can't be unfolded, so it opens to print.
import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { wakingSlots, type TimeSlot } from '../../calendar/gooddays/types.ts'
import { pick, type Lang } from '../../i18n/lang.ts'
import '../../shared/answer/answer.css'
import SlotTimeline from './SlotTimeline.tsx'
import { GOODDAYS_PAGE_WORDS as W } from './words.ts'

export default function HoursFold({ slots, note, waking, lang }: { slots: TimeSlot[]; note?: string; waking: boolean; lang: Lang }) {
  const [open, setOpen] = useState(false)
  const [printing, setPrinting] = useState(false)
  useEffect(() => {
    const before = () => flushSync(() => setPrinting(true))
    const after = () => setPrinting(false)
    window.addEventListener('beforeprint', before)
    window.addEventListener('afterprint', after)
    return () => {
      window.removeEventListener('beforeprint', before)
      window.removeEventListener('afterprint', after)
    }
  }, [])
  const w = pick(W, lang)
  const shown = waking ? wakingSlots(slots) : slots
  const count = (r: TimeSlot['rating']) => shown.filter((s) => s.rating === r).length
  return (
    <details className="fold gd-hours" data-ask-keep open={open || printing} onToggle={(e) => !printing && setOpen(e.currentTarget.open)}>
      <summary className="fold-summary">
        <span className="fold-title">{w.everyHour}</span>
        <span className="fold-note">{w.hourCount(count('good'), shown.length)}</span>
      </summary>
      {(open || printing) && <SlotTimeline slots={slots} note={note} waking={waking} />}
    </details>
  )
}
