// Plain words for the Hindu calendar's day cells and day detail (ROADMAP 8e): whether
// the day suits new starts, which hours to avoid and how it sits with the person,
// in everyday words. The panchang's own terms (tithi, nakshatra, yoga, karana,
// Rahu Kalam, tara) stay as small notes or under "Details".
import { thaiYear } from '../../i18n/thai.ts'
import { yearIn, eraYear } from '../../i18n/years.ts'
import type { Lang } from '../../i18n/lang.ts'

export interface VedicCalendarWords {
  art: string
  cell: { good: string; avoid: string; moon8: string }
  lunarShort: (waxing: boolean, day: number) => string
  plain: string
  moon: { good: string; bad: string; neutral: string; eighth: string }
  /** The same for a part of the day, when the Moon moves on before it ends. */
  moonPart: { good: string; bad: string; neutral: string; eighth: string }
  /** Heads a part of the day; `from` is missing for the first, `to` for the last. */
  part: (name: string, from?: string, to?: string) => string
  hinduCalendarPanchang: string
  year: string
  month: string
  place: string
  bangkok: string
  yearRange: string
  today: string
  generallyGoodForNew: string
  avoidNewStartsEmpty: string
  ekadashi: string
  fastingDayAndOther: string
  moon8thChandrashtama: string
}

const EN: VedicCalendarWords = {
  art: 'Indian calendar',
  cell: { good: 'Good to start', avoid: 'No new starts', moon8: 'Touchy day' },
  lunarShort: (w, d) => `${w ? 'waxing' : 'waning'} ${d}`,
  plain: 'An ordinary day for new starts.',
  moon: {
    good: 'Your mood and energy are strong today.',
    bad: 'Your mood and energy are low today.',
    neutral: 'Your mood and energy are middling today.',
    eighth: 'The most sensitive day of your month: keep things calm and put off big decisions.',
  },
  moonPart: {
    good: 'Your mood and energy are strong.',
    bad: 'Your mood and energy are low.',
    neutral: 'Your mood and energy are middling.',
    eighth: 'The most sensitive stretch of your month: keep things calm and put off big decisions.',
  },
  part: (name, from, to) => (!from ? `For ${name}${to ? `, until ${to}` : ''}:` : to ? `From ${from} to ${to}:` : `From ${from}:`),
  hinduCalendarPanchang: 'Indian calendar पञ्चाङ्ग · Panchang',
  year: 'Year',
  month: 'Month',
  place: 'Place',
  bangkok: 'Bangkok',
  get yearRange() {
    return `This calendar covers ${yearIn(1800, 'en')} to ${yearIn(2200, 'en')}, away from the polar circles.`
  },
  today: 'today',
  generallyGoodForNew: 'generally good for new starts',
  avoidNewStartsEmpty: 'avoid new starts (empty tithi, new moon, Bhadra or harsh yoga)',
  ekadashi: 'Ekadashi',
  fastingDayAndOther: 'fasting day and other holy days',
  moon8thChandrashtama: 'Moon 8th (Chandrashtama)',
}

const TH: VedicCalendarWords = {
  art: 'ปฏิทินอินเดีย',
  cell: { good: 'เริ่มได้ดี', avoid: 'อย่าเริ่มใหม่', moon8: 'วันที่ควรใจเย็น' },
  lunarShort: (w, d) => `${w ? 'ขึ้น' : 'แรม'} ${d} ค่ำ`,
  plain: 'วันธรรมดาสำหรับการเริ่มเรื่องใหม่',
  moon: {
    good: 'วันนี้คุณน่าจะสดชื่นและอารมณ์ดี',
    bad: 'วันนี้คุณอาจเหนื่อยง่าย',
    neutral: 'วันนี้ดวงของคุณปกติ ไม่ดีไม่ร้าย',
    eighth: 'เป็นช่วงที่คุณอ่อนไหวที่สุดของเดือน ใจเย็นๆ และเลื่อนเรื่องใหญ่ไปก่อน',
  },
  moonPart: {
    good: 'คุณน่าจะสดชื่นและอารมณ์ดี',
    bad: 'คุณอาจเหนื่อยง่าย',
    neutral: 'ดวงของคุณปกติ ไม่ดีไม่ร้าย',
    eighth: 'เป็นช่วงที่คุณอ่อนไหวที่สุดของเดือน ใจเย็นๆ และเลื่อนเรื่องใหญ่ไปก่อน',
  },
  part: (name, from, to) => (!from ? `สำหรับ ${name}${to ? ` ถึง ${to}` : ''}:` : to ? `ตั้งแต่ ${from} ถึง ${to}:` : `ตั้งแต่ ${from} เป็นต้นไป:`),
  hinduCalendarPanchang: 'ปฏิทินอินเดีย पञ्चाङ्ग · ปัญจางค์',
  year: 'ปี',
  month: 'เดือน',
  place: 'สถานที่',
  bangkok: 'กรุงเทพฯ',
  get yearRange() {
    return `ปฏิทินนี้ใช้ได้ตั้งแต่ปี ${eraYear(1800, 'th')} ถึง ${thaiYear(2200)} และใช้ไม่ได้ในเขตขั้วโลก`
  },
  today: 'วันนี้',
  generallyGoodForNew: 'โดยรวมเหมาะกับการเริ่มเรื่องใหม่',
  avoidNewStartsEmpty: 'ไม่ควรเริ่มเรื่องใหม่',
  ekadashi: 'เอกาทศี',
  fastingDayAndOther: 'วันถือศีลอดและวันศักดิ์สิทธิ์อื่นๆ',
  moon8thChandrashtama: 'วันที่ควรใจเย็น (จันทราษฏมะ)',
}

export const VD_CAL: Record<Lang, VedicCalendarWords> = { en: EN, th: TH }
