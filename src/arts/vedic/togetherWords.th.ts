// Hindu astrology's Read together words in Thai (see togetherWords.ts). Years are พ.ศ.
import { SIGN_TH } from '../../core/text/index.ts'
import { thaiYear } from '../../i18n/thai.ts'
import { NAKSHATRA_TH } from 'suriyayatra'
import type { Graha } from './vedic.ts'
import type { VedicTogetherWords } from './togetherWords.ts'
import { NAK_PLAIN_TH, PLANET_PLAIN_TH } from './plainTexts.th.ts'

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
  lagna: (known) => (known ? 'คนอื่นมองคุณแบบไหน (ลัคนา)' : 'ราศีของดาวจันทร์ ใช้แทนลัคนาเพราะไม่มีเวลาเกิด (จันทรลัคนา)'),
  sign: thSign,
  nak: 'กลุ่มดาวที่ดวงจันทร์อยู่ตอนคุณเกิด (นักษัตร)',
  nakValue: (n) => `${NAKSHATRA_TH[n]} ${NAK_PLAIN_TH[n].split(' คุณ')[0]}`,
  dasha: 'ช่วงชีวิตตอนนี้ (ทศา)',
  dashaValue: (maha, antar, end) => maha === antar ? `เด่นเรื่อง${PLANET_PLAIN_TH[maha].short} (${GRAHA[maha]}) ช่วงเริ่มต้นยาวถึง ${date(end)}` : `เด่นเรื่อง${PLANET_PLAIN_TH[maha].short} (${GRAHA[maha]}) และจนถึง ${date(end)} มีเรื่อง${PLANET_PLAIN_TH[antar].short}ด้วย (${GRAHA[antar]})`,
  sadeSati: 'ช่วงเจ็ดปีครึ่งที่ต้องอดทนกว่าปกติ (สาเฑสาตี)',
  sadeSatiNow: (end) => `ตอนนี้อยู่ในช่วงนี้ ถึง ${date(end)}`,
  sadeSatiNext: (start, end) => `ตอนนี้ไม่ใช่ รอบหน้า ${monthYear(start)} ถึง ${monthYear(end)}`,
}
