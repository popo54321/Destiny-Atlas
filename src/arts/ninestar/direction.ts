// Nine Star Ki's lucky directions of the day for one person (吉方位), the best ones first: the same
// ones the Good days page names for a trip.
import type { GdPerson } from '../../calendar/gooddays/person.ts'
import type { YMD } from '../../core/time/index.ts'
import { PALACE_DIRECTION, type DayDirection } from '../../lucky/direction.ts'
import { dayDirections, dayInfo } from './ninestar.ts'

export function nineStarDirection(date: YMD, p: GdPerson | null): DayDirection | null {
  if (!p?.nineStar) return null
  const all = dayDirections(p.nineStar, dayInfo(date))
  const to = [...all.filter((d) => d.status === 'best'), ...all.filter((d) => d.status === 'good')]
    .filter((d) => d.palace !== 'C')
    .map((d) => PALACE_DIRECTION[d.palace as keyof typeof PALACE_DIRECTION])
  return to.length ? { to: to.slice(0, 2), use: { en: 'for going out', th: 'สำหรับออกไปไหนมาไหน' }, term: '吉方位' } : null
}
