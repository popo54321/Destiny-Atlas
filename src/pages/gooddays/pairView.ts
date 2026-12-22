// What the Good days page needs to read days for two people (ROADMAP J38): which purposes are for
// two, the hours that are good for both, and the pair as calendar events.
import { longest, sharedHours, type PairDay, type Stretch } from '../../calendar/gooddays/pair.ts'
import type { DayResult } from '../../calendar/gooddays/finder.ts'
import type { GdPerson } from '../../calendar/gooddays/person.ts'
import type { TimeSlot } from '../../calendar/gooddays/types.ts'
import type { Purpose } from '../../calendar/purposes.ts'
import type { TraditionId } from '../../core/agree/index.ts'
import { hm } from '../../calendar/gooddays/types.ts'
import type { Lang } from '../../i18n/lang.ts'
import { combinedSlots } from '../today/today.ts'

/** The wedding and the steps around it, where families often keep extra customs. */
export const WEDDING = new Set(['engagement', 'wedding', 'marriagereg', 'banquet', 'bridalbed', 'soninlaw'])
/** Purposes that are nearly always for two: the page offers the second person next to the answer, not only in Adjust. */
export const FOR_TWO = new Set([...WEDDING, 'move', 'housewarming'])

export interface PairPeople {
  a: GdPerson
  b: GdPerson
}

const slotsOf = (d: DayResult, person: GdPerson, purpose: Purpose, own: TraditionId | null): TimeSlot[] =>
  d.arts.length === 1 ? (d.arts[0].slots ?? []) : combinedSlots(d.arts, 'en', { own, person, purpose })

/** The daytime hours good for both people; null when no art read has hours of its own. */
export function hoursForBoth(d: PairDay, p: PairPeople, purpose: Purpose, own: TraditionId | null): Stretch[] | null {
  const a = slotsOf(d.a, p.a, purpose, own)
  const b = slotsOf(d.b, p.b, purpose, own)
  return a.length && b.length ? sharedHours(a, b) : null
}

/** "09:00–11:00 and 13:00–15:00": the longest three, in time order. */
export function hoursText(hours: Stretch[], lang: Lang): string {
  const top = [...hours].sort((x, y) => y.to - y.from - (x.to - x.from) || x.from - y.from).slice(0, 3)
  const xs = top.sort((x, y) => x.from - y.from).map((h) => `${hm(h.from)}–${hm(h.to)}${lang === 'th' ? ' น.' : ''}`)
  if (xs.length < 2) return xs.join('')
  return `${xs.slice(0, -1).join(lang === 'th' ? ' ' : ', ')} ${lang === 'th' ? 'และ' : 'and'} ${xs[xs.length - 1]}`
}

export const bestForBoth = (hours: Stretch[] | null): Stretch | undefined => (hours ? longest(hours) : undefined)
