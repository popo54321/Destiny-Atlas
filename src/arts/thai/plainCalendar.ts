// Plain words for the Thai calendar's day cells and day detail (ROADMAP 8e): one
// word for the day in each cell, and the day detail led by what to do. The
// textbook's names (กาลโยค, ดิถี, ทักษา, ฤกษ์) stay as small grey notes or under "Details".
import type { Lang } from '../../i18n/lang.ts'

export interface ThaiCalendarWords {
  art: string
  /** `night`: Wednesday from 18:00, for someone whose unlucky planet is Rahu. */
  cell: { noCeremony: string; good: string; bad: string; holy: string; night: string }
  /** Which part of the month these กาลโยค weekdays hold for; null for the whole of it. */
  kalaWhen: (date: string | null, side?: 'to' | 'from') => string
  kalaName: Record<'thongchai' | 'athibodi' | 'ubat' | 'lokawinat', string>
  kalaBoth: string
  nightBad: string
  nightGood: string
  lunarShort: (phase: 'waxing' | 'waning', day: number) => string
  /** One line on the whole day, from the same score the cell colour uses. */
  sum: { noCeremony: string; good: string; bad: string; plain: string }
  goodMoon: string
  noCeremony: string
  badMoon: string
  avoidOnly: (what: string) => string
  you: { label: string; good: (text: string) => string; plain: (text: string) => string; bad: string }
  watchHelp: string
}

const EN: ThaiCalendarWords = {
  art: 'Thai astrology',
  cell: { noCeremony: 'No ceremonies', good: 'Good day', bad: 'Bad day', holy: 'Holy day', night: 'Care after 18:00' },
  kalaWhen: (date, side) => (date ? `${side === 'to' ? 'Until' : 'From'} ${date} (กาลโยค, the Thai year ${side === 'to' ? 'ending' : 'beginning on วันเถลิงศก'}):` : 'This Thai year’s weekdays (กาลโยค, counted from วันเถลิงศก, 16 April):'),
  kalaName: { thongchai: 'best day to start things (ธงชัย)', athibodi: 'good for bosses and new posts (อธิบดี)', ubat: 'unlucky day (อุบาทว์)', lokawinat: 'worst day (โลกาวินาศ)' },
  kalaBoth: 'The books call this weekday both lucky and unlucky this year. Take the bad side first and leave happy ceremonies for another day.',
  nightBad: 'From 18:00 to 06:00 is your unlucky time of the week, so finish anything important before then.',
  nightGood: 'From 18:00 to 06:00 is a good time of the week for you.',
  lunarShort: (p, d) => `${p} ${d}`,
  sum: {
    noCeremony: 'Leave weddings, house-warmings and other ceremonies for another day.',
    good: 'A good day to start things.',
    bad: 'A poor day for new beginnings.',
    plain: 'An ordinary day.',
  },
  goodMoon: 'Lucky by the Moon’s day of the month.',
  noCeremony: 'Avoid weddings, ordinations, house-warmings and other ceremonies today.',
  badMoon: 'The textbook counts the Moon’s day as unlucky:',
  avoidOnly: (w) => `Avoid: ${w}`,
  you: {
    label: 'For you:',
    good: (t) => `a good day for ${t}.`,
    plain: (t) => `a day about ${t}.`,
    bad: 'your unluckiest weekday, so leave anything important for another day.',
  },
  watchHelp: 'What each kind of watch suits is in Good days and Today.',
}

const TH: ThaiCalendarWords = {
  art: 'โหราศาสตร์ไทย',
  cell: { noCeremony: 'งดงานมงคล', good: 'วันดี', bad: 'วันไม่ดี', holy: 'วันพระ', night: 'ระวังตอนค่ำ' },
  kalaWhen: (date, side) => (date ? `กาลโยค ${side === 'to' ? 'ถึง' : 'ตั้งแต่'} ${date}${side === 'from' ? ' (วันเถลิงศก)' : ''}:` : 'กาลโยคของปีนี้ (นับจากวันเถลิงศก 16 เมษายน):'),
  kalaName: { thongchai: 'วันธงชัย', athibodi: 'วันอธิบดี', ubat: 'วันอุบาทว์', lokawinat: 'วันโลกาวินาศ' },
  kalaBoth: 'วันนี้ตำราให้ทั้งดีและร้าย ถือข้างร้ายไว้ก่อน งดงานมงคล',
  nightBad: 'ตั้งแต่ 18:00 น. ถึง 06:00 น. เป็นช่วงที่คุณต้องระวังที่สุดของสัปดาห์ เรื่องสำคัญทำให้เสร็จก่อนนั้น',
  nightGood: 'ตั้งแต่ 18:00 น. ถึง 06:00 น. เป็นช่วงดีของคุณ',
  lunarShort: (p, d) => `${p === 'waxing' ? 'ขึ้น' : 'แรม'} ${d}`,
  sum: {
    noCeremony: 'งานแต่ง ขึ้นบ้านใหม่ และงานมงคลอื่นๆ เลื่อนไปวันอื่นก่อน',
    good: 'วันดี เริ่มเรื่องใหม่ได้',
    bad: 'ไม่ควรเริ่มเรื่องใหม่',
    plain: 'วันธรรมดา',
  },
  goodMoon: 'ข้างขึ้นข้างแรมวันนี้ให้โชค',
  noCeremony: 'วันนี้งดงานแต่ง งานบวช ขึ้นบ้านใหม่ และงานมงคลอื่นๆ',
  badMoon: 'ตำราถือว่าข้างขึ้นข้างแรมวันนี้ไม่ดี:',
  avoidOnly: (w) => `ห้าม${w}`,
  you: {
    label: 'สำหรับคุณ:',
    good: (t) => `วันดีเรื่อง${t}`,
    plain: (t) => `วันนี้เป็นเรื่องของ${t}`,
    bad: 'วันกาลกิณีของคุณ วันที่ต้องระวังที่สุดของสัปดาห์ เรื่องสำคัญให้เลื่อนไปก่อน',
  },
  watchHelp: 'ดูว่ายามไหนเหมาะกับอะไรได้ที่หน้าหาฤกษ์และหน้าวันนี้',
}

export const THAI_CAL: Record<Lang, ThaiCalendarWords> = { en: EN, th: TH }
