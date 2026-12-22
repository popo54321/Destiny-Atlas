// Hindu astrology's Read together words in Thai (see togetherWords.ts). Years are พ.ศ.
import { SIGN_TH } from '../../core/text/index.ts'
import { thaiYear } from '../../i18n/thai.ts'
import { NAKSHATRA_TH } from 'suriyayatra'
import type { Graha } from './vedic.ts'
import type { VedicTogetherWords } from './togetherWords.ts'

const GRAHA: Record<Graha, string> = { Sun: 'อาทิตย์', Moon: 'จันทร์', Mars: 'อังคาร', Mercury: 'พุธ', Jupiter: 'พฤหัสบดี', Venus: 'ศุกร์', Saturn: 'เสาร์', Rahu: 'ราหู', Ketu: 'เกตุ' }
const MONTH_SHORT = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.']
/** "15 ธ.ค. 2569" */
const date = (ms: number) => {
  const d = new Date(ms)
  return `${d.getUTCDate()} ${MONTH_SHORT[d.getUTCMonth()]} ${thaiYear(d.getUTCFullYear())}`
}
const monthYear = (ms: number) => {
  const d = new Date(ms)
  return `${MONTH_SHORT[d.getUTCMonth()]} ${thaiYear(d.getUTCFullYear())}`
}
const thSign = (s: number) => `ราศี${SIGN_TH[s]}`

export const VEDIC_TOGETHER_TH: VedicTogetherWords = {
  lagna: (known) => (known ? 'ลัคนา' : 'จันทรลัคนา (ใช้ดาวจันทร์เป็นภพแรก)'),
  sign: thSign,
  nak: 'กลุ่มดาวที่ดวงจันทร์อยู่ตอนเกิด',
  nakValue: (n, s) => `นักษัตร${NAKSHATRA_TH[n]} ใน${thSign(s)}`,
  dasha: 'ทศาตอนนี้',
  dashaValue: (maha, antar, end) => `${GRAHA[maha]}–${GRAHA[antar]} ถึง ${date(end)}`,
  sadeSati: 'ช่วงเจ็ดปีครึ่งของดาวเสาร์ (สาเฑสาตี)',
  sadeSatiNow: (end) => `อยู่ในช่วงนี้ ถึง ${date(end)}`,
  sadeSatiNext: (start, end) => `รอบหน้า ${monthYear(start)} ถึง ${monthYear(end)}`,
}
