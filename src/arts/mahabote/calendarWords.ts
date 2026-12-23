// The Burmese date in words, for Mahabote's calendar, the month grid and Export (ROADMAP J59). Kept apart
// from words.ts so the month grid, which everyone loads, doesn't bring the art's own words with it.
import type { BurmeseDate } from '../../core/burmese/calendar.ts'
import type { Lang } from '../../i18n/lang.ts'

const MONTHS: Record<Lang, readonly string[]> = {
  en: ['Tagu', 'Kason', 'Nayon', 'Waso', 'Wagaung', 'Tawthalin', 'Thadingyut', 'Tazaungmon', 'Nadaw', 'Pyatho', 'Tabodwe', 'Tabaung'],
  th: ['ดะกู้', 'กะโซน', 'นะโยน', 'วาโซ', 'วากอง', 'ตอตะลี่น', 'ตะดิงจุต', 'ดะซองโม่น', 'นะดอ', 'ปยาโต', 'ดะโบ่ดแว', 'ดะบ้อง'],
}

/** "Nadaw"; the extra month of a leap year is "First Waso". */
export const monthName = (b: Pick<BurmeseDate, 'month' | 'firstWaso'>, lang: Lang): string => {
  const name = MONTHS[lang][b.month - 1]
  return b.firstWaso ? (lang === 'th' ? `${name}แรก` : `First ${name}`) : name
}

/** The full moon and the last day of the month, which is the new moon. */
export const moonOf = (b: BurmeseDate): 'full' | 'new' | null => (b.day === 15 ? 'full' : b.day === b.length ? 'new' : null)

/** "waxing 5" / "ขึ้น 5", for a day's cell. */
export const shortBurmese = (b: BurmeseDate, lang: Lang): string => (lang === 'th' ? `${b.waxing ? 'ขึ้น' : 'แรม'} ${b.half}` : `${b.waxing ? 'waxing' : 'waning'} ${b.half}`)

/** "Day 5 of the waxing moon in Nadaw, Burmese year 1388". */
export function longBurmese(b: BurmeseDate, lang: Lang): string {
  const month = monthName(b, lang)
  const moon = moonOf(b)
  if (lang === 'th') {
    const day = moon === 'full' ? 'วันเพ็ญ' : moon === 'new' ? 'วันเดือนดับ' : `${b.waxing ? 'ขึ้น' : 'แรม'} ${b.half} ค่ำ `
    return `${day}เดือน${month} ปีพม่า ${b.year}`
  }
  const day = moon === 'full' ? `The full moon of ${month}` : moon === 'new' ? `The new moon at the end of ${month}` : `Day ${b.half} of the ${b.waxing ? 'waxing' : 'waning'} moon in ${month}`
  return `${day}, Burmese year ${b.year}`
}
