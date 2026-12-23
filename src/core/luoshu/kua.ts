// Ming Gua (命卦), the trigram of a birth year, and the Eight Mansions (八宅) it gives: the four good and
// four bad directions. Shared by feng shui and Bazi. No React.
import { STARS, wrap, type Palace, type Star } from './board.ts'

export type MansionStar = 'shengQi' | 'tianYi' | 'yanNian' | 'fuWei' | 'huoHai' | 'liuSha' | 'wuGui' | 'jueMing'
export const GOOD_MANSIONS: MansionStar[] = ['shengQi', 'tianYi', 'yanNian', 'fuWei']
export const BAD_MANSIONS: MansionStar[] = ['huoHai', 'liuSha', 'wuGui', 'jueMing']

const TRIGRAM_ORDER: Palace[] = ['NW', 'N', 'NE', 'E', 'SE', 'S', 'SW', 'W'] // 乾 坎 艮 震 巽 離 坤 兌
const ABBR: Record<string, MansionStar> = { 生: 'shengQi', 天: 'tianYi', 延: 'yanNian', 禍: 'huoHai', 六: 'liuSha', 五: 'wuGui', 絕: 'jueMing' }
/**
 * 大遊年歌: for each house trigram, the stars of the next seven trigrams in the order
 * 乾 坎 艮 震 巽 離 坤 兌.
 */
const YOU_NIAN: Record<Palace, string> = {
  NW: '六天五禍絕延生',
  N: '五天生延絕禍六',
  NE: '六絕禍生延天五',
  E: '延生禍絕五天六',
  SE: '天五六禍生絕延',
  S: '六五絕延禍生天',
  SW: '天延絕生禍五六',
  W: '生禍延絕六五天',
  C: '',
}

/** The eight directions for a Gua (or a house sitting in that trigram). */
export function mansions(gua: Star): Record<MansionStar, Palace> {
  const home = STARS[gua].home
  const out = { fuWei: home } as Record<MansionStar, Palace>
  const start = TRIGRAM_ORDER.indexOf(home)
  ;[...YOU_NIAN[home]].forEach((ch, k) => (out[ABBR[ch]] = TRIGRAM_ORDER[(start + 1 + k) % 8]))
  return out
}

export const groupOf = (gua: Star): 'East' | 'West' => ([1, 3, 4, 9].includes(gua) ? 'East' : 'West')

/**
 * Ming Gua from the solar year (which starts at 立春, about 4 February).
 * Men: 11 minus the year's digit sum (mod 9); women: 4 plus it. A 5 becomes 2 for men and 8 for women.
 */
export function kuaNumber(solarYear: number, gender: 'male' | 'female'): { kua: Star; raw: Star } {
  const r = ((solarYear % 9) + 9) % 9
  const raw = wrap(gender === 'male' ? 11 - r : r + 4)
  const kua: Star = raw === 5 ? (gender === 'male' ? 2 : 8) : raw
  return { kua, raw }
}
