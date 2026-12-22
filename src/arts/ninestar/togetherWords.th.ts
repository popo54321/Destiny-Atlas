// Nine Star Ki's Read together words in Thai (see togetherWords.ts).
import { thaiList as list, thaiYear } from '../../i18n/thai.ts'
import { PALACE_JA, STARS, type Palace } from './ninestar.ts'
import type { NineStarTogetherWords } from './togetherWords.ts'
import { TH as NS } from './words.th.ts'

/** "ทิศเหนือ", or the middle. */
const dir = (p: Palace) => (p === 'C' ? 'ตรงกลาง' : `ทิศ${NS.palace[p]}`)

export const NINESTAR_TOGETHER_TH: NineStarTogetherWords = {
  main: 'ดาวประจำปีเกิด (本命星)',
  month: 'ดาวประจำเดือนเกิด (月命星)',
  star: (s) => `${NS.starEn[s]} (${STARS[s].ja})`,
  tilt: 'นิสัยข้างในที่คนไม่ค่อยเห็น (傾斜)',
  tiltValue: (p) => (p ? `${dir(p)} (${PALACE_JA[p]})` : 'ไม่มี เพราะดาวทั้งสองเป็นดาวเหลือง 5 (五黄)'),
  dirs: (y) => `ทิศดีสำหรับย้ายบ้านและเดินทางในปี ${thaiYear(y)}`,
  dirsValue: (ps) => (ps.length ? list(ps.map(dir)) : 'ปีนี้ไม่มี ถ้าจะย้ายบ้านให้ย้ายใกล้ๆ ไว้ก่อน'),
}
