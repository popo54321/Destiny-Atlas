// Numerology's Read together words in Thai (see togetherWords.ts).
import type { NumerologyTogetherWords } from './togetherWords.ts'
import { PLAIN_TABLES_TH } from './plainTexts.th.ts'

/** Cheiro's planets for the single numbers, with the Indian shadow planets he paired with 4 and 7. */
const CHEIRO_PLANET: Record<number, string> = {
  1: 'ดาวอาทิตย์', 2: 'ดาวจันทร์', 3: 'ดาวพฤหัสบดี', 4: 'ดาวยูเรนัส (ราหู)', 5: 'ดาวพุธ', 6: 'ดาวศุกร์', 7: 'ดาวเนปจูน (เกตุ)', 8: 'ดาวเสาร์', 9: 'ดาวอังคาร',
}

const number = (label: string) => {
  const [a, b] = label.split('/')
  if (!b) return a
  return ['11', '22', '33'].includes(a) ? `${a} (เลขคู่พิเศษ นับเป็น ${b} ด้วย)` : `${b} (บวกมาจาก ${a})`
}

export const NUMEROLOGY_TOGETHER_TH: NumerologyTogetherWords = {
  lifePath: 'เลขหลักของคุณ ดูจากวันเกิด (เลขเส้นทางชีวิต)',
  expression: 'เรื่องที่ถนัด ดูจากชื่อ (เลขแสดงออก)',
  birthday: 'พรสวรรค์ ดูจากวันที่เกิด (เลขวันเกิด)',
  year: (y) => `ปี ${y} ของคุณเป็นอย่างไร (เลขปีส่วนตัว)`,
  cheiro: 'ดาวของคุณตามตำราเลขแบบเก่า (ไคโร)',
  number,
  themed: (label, s) => `${number(label)} คือ${PLAIN_TABLES_TH.shortTheme[s]}`,
  yearValue: (label, s) => `${number(label)} ${PLAIN_TABLES_TH.year[s].gist}`,
  cheiroValue: (n) => `${CHEIRO_PLANET[n]} เลข ${n} ${PLAIN_TABLES_TH.old[n]}`,
}
