// Every festival, by tradition: Thai, Chinese, Indian, Japanese, Korean, Western.
import { CHINESE_FESTIVALS } from './chinese.ts'
import { CHINESE_GOD_DAYS } from './chineseGods.ts'
import { HINDU_DAYS } from './hinduDays.ts'
import { INDIAN_FESTIVALS } from './indian.ts'
import { JAPANESE_FESTIVALS } from './japanese.ts'
import { KOREAN_FESTIVALS } from './korean.ts'
import { THAI_FESTIVALS } from './thai.ts'
import { THAI_DAYS } from './thaiDays.ts'
import { WESTERN_FESTIVALS } from './western.ts'
import type { Festival } from './types.ts'

export const FESTIVALS: readonly Festival[] = [
  ...THAI_FESTIVALS,
  ...THAI_DAYS,
  ...CHINESE_FESTIVALS,
  ...CHINESE_GOD_DAYS,
  ...INDIAN_FESTIVALS,
  ...HINDU_DAYS,
  ...JAPANESE_FESTIVALS,
  ...KOREAN_FESTIVALS,
  ...WESTERN_FESTIVALS,
]

/**
 * Festivals taken out in J67, and the one that stands in their place now, if any. Never reuse
 * these ids: an old link or note can still hold one.
 */
export const MOVED_FESTIVALS: Readonly<Record<string, string | null>> = {
  halloween: 'samhain',
  candlemas: 'imbolc',
  'may-day': 'beltane',
  midsummer: 'summer-solstice',
  christmas: 'winter-solstice',
  'all-souls': 'parentalia',
  valentine: null,
  easter: null,
  'st-nicholas': null,
}

/** The festival an id stands for today; undefined opens the whole list. */
export const festivalById = (id: string): Festival | undefined => FESTIVALS.find((f) => f.id === (MOVED_FESTIVALS[id] ?? id))
