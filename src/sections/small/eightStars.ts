// The Eight Stars, Sekiz Yulduz (ROADMAP J109, docs/world-2026/arts/eightstars/rules.md): an imagined star of the
// old Turkic astrologers that stands in one direction each day. Keep it behind you when you set out. It goes
// round the eight directions in eight days, then below the earth, then overhead, three times a month.
// Nothing here may say "don't travel": there is always another way to set off. No armies and no battles.
import { A } from '../../astro/ephemeris.ts'
import type { YMD } from '../../core/time/date.ts'
import type { Both, Source } from '../content.types.ts'

export type StarPlace = 'E' | 'SE' | 'S' | 'SW' | 'W' | 'NW' | 'N' | 'NE' | 'under' | 'over'
/** Where it stands on days 1 to 10 of the lunar month, then again from day 11 and day 21. */
export const STAR_PLACES: readonly StarPlace[] = ['E', 'SE', 'S', 'SW', 'W', 'NW', 'N', 'NE', 'under', 'over']

const b = (en: string, th: string): Both => ({ en, th })
export const DIRECTIONS: Record<Exclude<StarPlace, 'under' | 'over'>, Both> = {
  E: b('east', 'ตะวันออก'),
  SE: b('south-east', 'ตะวันออกเฉียงใต้'),
  S: b('south', 'ใต้'),
  SW: b('south-west', 'ตะวันตกเฉียงใต้'),
  W: b('west', 'ตะวันตก'),
  NW: b('north-west', 'ตะวันตกเฉียงเหนือ'),
  N: b('north', 'เหนือ'),
  NE: b('north-east', 'ตะวันออกเฉียงเหนือ'),
}
/** The direction to set off in, with the star at your back. */
export const opposite = (at: keyof typeof DIRECTIONS): keyof typeof DIRECTIONS => STAR_PLACES[(STAR_PLACES.indexOf(at) + 4) % 8] as keyof typeof DIRECTIONS

const num = (d: YMD) => Date.UTC(d.year, d.month - 1, d.day) / 86_400_000
const noon = (d: YMD) => new Date(d.year, d.month - 1, d.day, 12)
/**
 * The day of the old Turkic month. Day 1 is the day the new moon falls on, if it falls before midday by the
 * device's clock, and otherwise the next day: the rule of the Arabic text G. L. Lewis translates.
 */
export function turkicMoonDay(date: YMD): number {
  let moon = A.SearchMoonPhase(0, new Date(noon(date).getTime() - 32 * 86_400_000), 40)!.date
  for (;;) {
    const next = A.SearchMoonPhase(0, new Date(moon.getTime() + 20 * 86_400_000), 20)!.date
    if (next > noon(date)) break
    moon = next
  }
  const first: YMD = { year: moon.getFullYear(), month: moon.getMonth() + 1, day: moon.getDate() }
  return num(date) - num(first) + (moon <= noon(first) ? 1 : 0)
}
export const starPlace = (moonDay: number): StarPlace => STAR_PLACES[(moonDay - 1) % 10]

export const STAR_SOURCES: readonly Source[] = [
  { title: 'The Eight Stars That Never Were, with an Arabic and a Turkish text in English, in Erdem', by: 'G. L. Lewis', url: 'https://erdem.gov.tr/tam-metin-pdf/898/eng' },
  { title: 'Doctoral thesis on Ottoman astronomy at sea, pages 198 to 202, with the tables of Tusi and of the admiral Seydi Ali Reis', by: 'Gaye Danışan Polat, Istanbul University', year: 2016, url: 'https://nek.istanbul.edu.tr/ekos/TEZ/54335.pdf' },
  { title: 'Talih Kuşu neden hep 9, 19 ve 29’unda konuyor?', by: 'Kürşad Oğuz, Habertürk', year: 2020, url: 'https://www.haberturk.com/yazarlar/kursad-oguz/2557580-talih-kusu-neden-hep-9-19-ve-29unda-konuyor' },
]
