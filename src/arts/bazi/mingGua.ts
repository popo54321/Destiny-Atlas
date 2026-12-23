// The Ming Gua (命卦, life trigram) from the birth year, and the year of a year pillar.
import { yearPillar, type Branch, type Stem } from '../../core/ganzhi/index.ts'
import { PALACE_EN, groupOf, kuaNumber, mansions, type Star } from '../../core/luoshu/index.ts'
import { cap } from '../../core/text/index.ts'

// ---------- Ming Gua (命卦, life trigram) ----------

export interface MingGua {
  number: number
  trigram: string
  group: 'East' | 'West'
  /** The trigram's own direction (伏位). */
  direction: string
  /** Best direction for wealth and health (生氣). */
  bestDirection: string
}

const TRIGRAM: Record<Star, string> = { 1: '坎 Kan', 2: '坤 Kun', 3: '震 Zhen', 4: '巽 Xun', 5: '', 6: '乾 Qian', 7: '兌 Dui', 8: '艮 Gen', 9: '離 Li' }

/** `baziYear` is the Gregorian year whose Start of Spring began the birth year. */
export function mingGua(baziYear: number, gender: 'male' | 'female'): MingGua {
  const { kua } = kuaNumber(baziYear, gender)
  const { fuWei, shengQi } = mansions(kua)
  return { number: kua, trigram: TRIGRAM[kua], group: groupOf(kua), direction: cap(PALACE_EN[fuWei]), bestDirection: cap(PALACE_EN[shengQi]) }
}

/** Gregorian year of a year pillar, the nearest one at or before `approxYear`. */
export function yearOfPillar(stem: Stem, branch: Branch, approxYear: number): number {
  for (let y = approxYear; y > approxYear - 60; y--) {
    const p = yearPillar(y)
    if (p.stem === stem && p.branch === branch) return y
  }
  return approxYear
}
