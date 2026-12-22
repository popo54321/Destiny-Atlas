// What an art tells about a day and never counts (ArtDay.notes, ROADMAP J66): plain grey lines, with no
// green or red and no "Good:" in front. `full` adds the explanation, on an opened day.
import type { DayNote } from '../../calendar/gooddays/types.ts'

export function DayNotes({ notes, full = false }: { notes?: readonly DayNote[]; full?: boolean }) {
  if (!notes?.length) return null
  return (
    <>
      {notes.map((n) => (
        <span key={n.kind} className="small gd-day-note">
          {n.text}
          {n.own && <span className="gd-day-note">{n.own}</span>}
          {full && n.more && <span className="muted"> {n.more}</span>}
        </span>
      ))}
    </>
  )
}
