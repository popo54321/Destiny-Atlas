// How Indian astrology differs from ดวงไทย (ROADMAP J95; docs/world-2026/core/vedic.md 5.10), in both languages.
// Every line is what this app does; change one here when either art changes.
import type { Lang } from '../../i18n/lang.ts'

export interface ThaiDiffersWords {
  title: string
  short: string
  /** After the short text: which to follow. */
  both: string
  more: string
  ok: string
  thai: string
  indian: string
  rows: { what: string; thai: string; indian: string }[]
}

const EN: ThaiDiffersWords = {
  title: 'How is this different from Thai astrology?',
  short: 'Indian and Thai astrology share the same roots. Thai astrology looks first at the weekday you were born. Indian astrology looks first at where the Moon was, and sets out which years of your life are about what.',
  both: 'If the two disagree, neither one is wrong. They answer from different starting points.',
  more: 'Compare them side by side',
  ok: 'Got it',
  thai: 'Thai',
  indian: 'Indian',
  rows: [
    { what: 'Looks first at', thai: 'The weekday you were born (ทักษา), then the birth chart', indian: 'The star group the Moon was in when you were born (nakshatra)' },
    { what: 'Stretches of life', thai: 'In the order of the weekday planets, starting from your birth weekday', indian: 'In the order of nine planets, starting from the Moon’s star group (dasha)' },
    { what: 'Where the planets were', thai: 'Worked out by the old Thai almanac (สุริยยาตร)', indian: 'Worked out by modern astronomy, measured against the stars (Lahiri)' },
    { what: 'A new day begins', thai: 'At 06:00', indian: 'At sunrise' },
    { what: 'Lucky colours', thai: 'From your birth weekday', indian: 'From the planets that look after parts of your chart' },
    { what: 'Most useful for', thai: 'Colours, and what today is good for', indian: 'When things happen in your life, the hours of a day, and matching couples' },
  ],
}

const TH: ThaiDiffersWords = {
  title: 'ต่างจากดวงไทยยังไง',
  short: 'ดวงอินเดียกับดวงไทยมาจากรากเดียวกัน ดวงไทยดูจากวันเกิดเป็นหลัก ส่วนดวงอินเดียดูจากดวงจันทร์ตอนที่คุณเกิด แล้วบอกว่าช่วงไหนของชีวิตเป็นเรื่องอะไร',
  both: 'ถ้าสองดวงบอกไม่ตรงกัน ไม่ได้แปลว่าดวงไหนผิด แค่เริ่มดูจากคนละจุด',
  more: 'ดูเทียบกันทีละเรื่อง',
  ok: 'เข้าใจแล้ว',
  thai: 'ดวงไทย',
  indian: 'ดวงอินเดีย',
  rows: [
    { what: 'ดูจากอะไรก่อน', thai: 'วันเกิดในสัปดาห์ (ทักษา) แล้วดูผังดวงประกอบ', indian: 'กลุ่มดาวที่ดวงจันทร์อยู่ตอนเกิด (นักษัตร)' },
    { what: 'ช่วงต่างๆ ของชีวิต', thai: 'เรียงตามดาวประจำวัน เริ่มจากวันเกิด', indian: 'เรียงตามดาว 9 ดวง เริ่มจากกลุ่มดาวของดวงจันทร์ (ทศา)' },
    { what: 'ตำแหน่งดาว', thai: 'คำนวณแบบปฏิทินไทยโบราณ (สุริยยาตร)', indian: 'คำนวณแบบดาราศาสตร์สมัยใหม่ เทียบกับดาวฤกษ์ (ลาหิรี)' },
    { what: 'เริ่มวันใหม่', thai: 'เวลา 06:00 น.', indian: 'ตอนพระอาทิตย์ขึ้น' },
    { what: 'สีมงคล', thai: 'ดูจากวันเกิด', indian: 'ดูจากดาวที่ดูแลเรื่องต่างๆ ในดวง' },
    { what: 'เหมาะจะใช้ดู', thai: 'สีมงคล และวันนี้เหมาะกับอะไร', indian: 'เรื่องไหนจะเกิดช่วงไหนของชีวิต เวลาดีของวัน และดวงคู่' },
  ],
}

export const THAI_DIFFERS: Record<Lang, ThaiDiffersWords> = { en: EN, th: TH }
