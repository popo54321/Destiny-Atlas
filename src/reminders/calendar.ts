// The same notices as a calendar file with alerts, for phones where Holy Moo can't remind anyone
// itself: a web page can only do that through a server, and there is none.
import { toIcs, type IcsEvent } from '../pages/gooddays/ics.ts'
import { isoOf } from '../core/time/index.ts'
import type { Notice } from './plan.ts'

const LENGTH = 15

/** One event a day at the chosen time, with an alert. The id is the date, so a newer file updates the same event. */
export function reminderEvents(notices: Notice[], timeZone: string): IcsEvent[] {
  return notices.map((n) => ({
    uid: `reminder-${isoOf(n.date)}@holy-moo`,
    date: n.date,
    from: n.minute,
    to: n.minute + LENGTH,
    timeZone,
    title: `Holy Moo: ${n.title.split(' · ').slice(1).join(' · ')}`,
    description: n.body,
    alert: 0,
  }))
}

export const reminderFile = (events: IcsEvent[]): string => toIcs(events, 'Holy Moo')
