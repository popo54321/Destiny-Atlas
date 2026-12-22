// Days of the Maya count to look up (ROADMAP J63): the next days people use for something, and the days
// everyone keeps. It lists dates and nothing more. Each day is sourced (docs/world-2026/arts/maya/
// rules.md parts 8 and 9, with sources.md); joining a subject to a date is the app's own step, and the
// page says so. No day is graded, called bad, or set against anybody's birth day.
import type { YMD } from '../../core/time/date.ts'
import type { Both } from '../content.types.ts'
import { daysOn, firstDay, mayaDay, mayaYear, type MayaDay } from './tzolkin.ts'

const [AQABAL, KAME, QANIL, TOJ, BATZ, E, AJ, TZIKIN, AJMAQ, NOJ, KAWOQ, AJPU] = [2, 5, 7, 8, 10, 11, 12, 14, 15, 16, 18, 19]

export interface Purpose {
  id: string
  label: Both
  /** The day names people use for it, whatever the number. */
  signs: readonly number[]
}
/** Nothing here for a haircut, treatment, moving house or a car: no rule was found. Legal matters are left out on purpose. */
export const PURPOSES: readonly Purpose[] = [
  { id: 'journey', label: { en: 'A journey', th: 'เดินทาง' }, signs: [E, AJMAQ] },
  { id: 'business', label: { en: 'Business and money', th: 'ค้าขายและเรื่องเงิน' }, signs: [TZIKIN, QANIL, AJMAQ] },
  { id: 'project', label: { en: 'Starting a project', th: 'เริ่มโปรเจกต์' }, signs: [E, QANIL] },
  { id: 'study', label: { en: 'Study, ideas and advice', th: 'เรียน คิดไอเดีย และขอคำแนะนำ' }, signs: [NOJ] },
  { id: 'home', label: { en: 'Time with the family', th: 'อยู่กับครอบครัว' }, signs: [AJ, KAWOQ] },
  { id: 'sorry', label: { en: 'Saying sorry, or ending a family quarrel', th: 'ขอโทษ หรือคืนดีกันในครอบครัว' }, signs: [AJMAQ, AQABAL] },
  { id: 'debt', label: { en: 'Paying a debt', th: 'คืนเงิน' }, signs: [TOJ] },
  { id: 'present', label: { en: 'Giving a present', th: 'ให้ของขวัญ' }, signs: [TOJ] },
  { id: 'house', label: { en: 'Building or planning a house', th: 'สร้างบ้านหรือวางแผนสร้างบ้าน' }, signs: [AJ, AJPU] },
  { id: 'sowing', label: { en: 'Sowing and planting', th: 'หว่านและเพาะปลูก' }, signs: [QANIL] },
  { id: 'art', label: { en: 'Art and making things', th: 'งานศิลปะและงานฝีมือ' }, signs: [BATZ] },
  { id: 'remember', label: { en: 'Remembering ancestors', th: 'ระลึกถึงบรรพบุรุษ' }, signs: [AJMAQ, AJPU, KAME] },
]

export interface Found {
  date: YMD
  day: MayaDay
}
const next = (from: YMD, n: number, ok: (m: MayaDay) => boolean): Found[] => {
  const out: Found[] = []
  for (let at = from; out.length < n; at = daysOn(at, 1)) {
    at = firstDay(at, ok)
    out.push({ date: at, day: mayaDay(at) })
  }
  return out
}

/** The next days for a purpose, today included, in the order they come. */
export const daysFor = (p: Purpose, from: YMD, n = 3): Found[] => next(from, n, (m) => p.signs.includes(m.sign))

/**
 * Days for a formal proposal in Momostenango in the 1970s, each with the wedding 40 days on, when the same
 * name comes back with the next number (Tedlock). "Low" is her 1 to 3 for B'atz'; Aq'ab'al is 2 to 9; for
 * Aj she gives no number. She names Kame too, for a reason the app can't print, so it is left out.
 */
export const proposalDays = (from: YMD, n = 3): { propose: Found; marry: Found }[] =>
  next(from, n, (m) => (m.sign === BATZ && m.number <= 3) || m.sign === AJ || (m.sign === AQABAL && m.number >= 2 && m.number <= 9)).map((propose) => {
    const date = daysOn(propose.date, 40)
    return { propose, marry: { date, day: mayaDay(date) } }
  })

/** The next E day, for a first proposal in Zunil. That is another town's custom, with no wedding rule. */
export const zunilProposal = (from: YMD): Found => next(from, 1, (m) => m.sign === E)[0]

export type SpecialId = 'round' | 'women' | 'children' | 'quiet' | 'year'
/** Which day people keep in public a date is, if any. Each of the five quiet days counts. */
export function specialDay(d: YMD): SpecialId | null {
  const { number, sign } = mayaDay(d)
  const { day } = mayaYear(d)
  if (day === 0) return 'year'
  if (day >= 360) return 'quiet'
  if (sign === BATZ && number === 8) return 'round'
  if (sign === BATZ && number === 9) return 'women'
  return sign === AJMAQ && number === 1 ? 'children' : null
}
/** The next of each, today included, soonest first. The quiet days are named by the first of them still to come. */
export function specialsAhead(from: YMD): { id: SpecialId; date: YMD }[] {
  const at = (n: number, s: number) => firstDay(from, (m) => m.number === n && m.sign === s)
  const y = mayaYear(from)
  const list: { id: SpecialId; date: YMD }[] = [
    { id: 'round', date: at(8, BATZ) },
    { id: 'women', date: at(9, BATZ) },
    { id: 'children', date: at(1, AJMAQ) },
    { id: 'quiet', date: y.day >= 360 ? from : daysOn(y.start, 360) },
    { id: 'year', date: y.day === 0 ? from : daysOn(y.start, 365) },
  ]
  const key = (d: YMD) => d.year * 10000 + d.month * 100 + d.day
  return list.sort((a, b) => key(a.date) - key(b.date))
}
