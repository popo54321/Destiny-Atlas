// Feng shui's direction for one person: their own four good directions (Ming Gua), best first,
// leaving out any that carries a bad star this year or month. The bad stars are the ones the Good
// days page names for a trip (goodDays.ts).
import type { GdPerson } from '../../calendar/gooddays/person.ts'
import type { YMD } from '../../core/time/index.ts'
import { solarYearMonth } from '../../core/luoshu/index.ts'
import { PALACE_DIRECTION, type DayDirection } from '../../lucky/direction.ts'
import { GOOD_MANSIONS, monthOverlay, yearOverlay, type Palace } from './flyingstars.ts'

export function fengShuiDirection(date: YMD, p: GdPerson | null): DayDirection | null {
  if (!p?.kua) return null
  const s = solarYearMonth(Date.UTC(date.year, date.month - 1, date.day, 3))
  const y = yearOverlay(s.year).afflictions
  const m = monthOverlay(s.year, s.month).afflictions
  const bad = new Set<Palace>([y.five, y.two, y.sanSha.palace, y.breaker.palace, m.five, m.two, m.breaker.palace])
  const to = GOOD_MANSIONS.map((k) => p.kua!.dirs[k]).filter((d) => d !== 'C' && !bad.has(d))
  return to.length
    ? { to: to.slice(0, 2).map((d) => PALACE_DIRECTION[d as keyof typeof PALACE_DIRECTION]), use: { en: 'for sitting facing or heading out', th: 'สำหรับนั่งหันหน้าหรือออกเดินทาง' }, term: 'Ming Gua' }
    : null
}
