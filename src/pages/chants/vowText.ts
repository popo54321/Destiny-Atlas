// A vow's day in a line, for the vows page and Today. Calm at every stage: a day that has passed
// says you can still go.
import { daysLeft, type Vow } from '../../people/vows.ts'
import type { VowWords } from './words.types.ts'

export function dueLine(v: Vow, today: string, w: VowWords): string {
  const left = daysLeft(v, today)
  if (left === null) return w.noDue
  if (left === 0) return w.dueToday
  return left > 0 ? w.dueIn(w.date(v.due), left) : w.duePassed(w.date(v.due))
}
