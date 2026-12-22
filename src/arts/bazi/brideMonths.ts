// 大利月, the months a bride's family chooses by her birth animal (J82). A folk custom from 玉匣記 (女命行嫁大利月,
// opened on zh.wikisource.org: 正七迎雞兔，二八虎合猴，三九蛇共豬，四十龍合狗，牛羊五十一，鼠馬六十二). 協紀辨方書 calls it a
// forgery, so it is told and never counted: no day is barred or marked for it. Only the two good months are given;
// the same table also names months said to harm a parent or the couple, which the app doesn't repeat.
import { Lunar, LunarMonth } from 'lunar-typescript'
import type { Branch } from '../../core/ganzhi/index.ts'
import { isoOf } from '../../core/time/index.ts'

export const BRIDE_MONTHS: { animals: [Branch, Branch]; months: [number, number] }[] = [
  { animals: ['子', '午'], months: [6, 12] },
  { animals: ['丑', '未'], months: [5, 11] },
  { animals: ['寅', '申'], months: [2, 8] },
  { animals: ['卯', '酉'], months: [1, 7] },
  { animals: ['辰', '戌'], months: [4, 10] },
  { animals: ['巳', '亥'], months: [3, 9] },
]

export interface BrideMonth {
  month: number
  /** The first and last day, YYYY-MM-DD. */
  from: string
  to: string
}

/** The next time each of the bride's two months comes round, from a date on (a running month counts), the sooner first. */
export function brideMonths(animal: Branch, from: string): BrideMonth[] {
  const { months } = BRIDE_MONTHS.find((x) => x.animals.includes(animal))!
  const year = Number(from.slice(0, 4))
  const iso = (y: number, m: number, d: number) => {
    const s = Lunar.fromYmd(y, m, d).getSolar()
    return isoOf({ year: s.getYear(), month: s.getMonth(), day: s.getDay() })
  }
  return months
    .map((month) => {
      for (let y = year - 1; ; y++) {
        const to = iso(y, month, LunarMonth.fromYm(y, month)!.getDayCount())
        if (to >= from) return { month, from: iso(y, month, 1), to }
      }
    })
    .sort((a, b) => a.from.localeCompare(b.from))
}
