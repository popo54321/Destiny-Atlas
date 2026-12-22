// Plain words for the Hindu calendar's day cells and day detail (ROADMAP 8e): whether
// the day suits new starts, which hours to avoid and how it sits with the person,
// in everyday words. The panchang's own terms (tithi, nakshatra, yoga, karana,
// Rahu Kalam, tara) stay as small notes or under "Details".
import type { Lang } from '../../i18n/lang.ts'

export interface VedicCalendarWords {
  art: string
  cell: { good: string; avoid: string; moon8: string }
  lunarShort: (waxing: boolean, day: number) => string
  avoidTime: string
  bestTime: string
  /** Wednesday, when the midday stretch isn't used. */
  noMidday: string
  plain: string
  moon: { good: string; bad: string; neutral: string; eighth: string }
  /** The same for a part of the day, when the Moon moves on before it ends. */
  moonPart: { good: string; bad: string; neutral: string; eighth: string }
  /** Heads a part of the day; `from` is missing for the first, `to` for the last. */
  part: (name: string, from?: string, to?: string) => string
}

const EN: VedicCalendarWords = {
  art: 'Indian calendar',
  cell: { good: 'Good to start', avoid: 'No new starts', moon8: 'Touchy day' },
  lunarShort: (w, d) => `${w ? 'waxing' : 'waning'} ${d}`,
  avoidTime: 'Don’t start anything important',
  bestTime: 'Best time to start things',
  noMidday: 'The lucky midday stretch isn’t used on Wednesdays',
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
}

const TH: VedicCalendarWords = {
  art: 'ปฏิทินอินเดีย',
  cell: { good: 'เริ่มได้ดี', avoid: 'อย่าเริ่มใหม่', moon8: 'วันที่ควรใจเย็น' },
  lunarShort: (w, d) => `${w ? 'ขึ้น' : 'แรม'} ${d} ค่ำ`,
  avoidTime: 'ไม่ควรเริ่มเรื่องสำคัญ',
  bestTime: 'ช่วงเริ่มเรื่องใหม่ได้ดี',
  noMidday: 'วันพุธไม่ใช้ช่วงเที่ยงเป็นฤกษ์ดี',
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
}

export const VD_CAL: Record<Lang, VedicCalendarWords> = { en: EN, th: TH }
