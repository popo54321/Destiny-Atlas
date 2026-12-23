// Plain words for the Thai calendar's day cells and day detail (ROADMAP 8e): one
// word for the day in each cell, and the day detail led by what to do. The
// textbook's names (กาลโยค, ดิถี, ทักษา, ฤกษ์) stay as small grey notes or under "Details".
import { thaiYear } from '../../i18n/thai.ts'
import { yearIn, eraYear } from '../../i18n/years.ts'
import type { Lang } from '../../i18n/lang.ts'

export interface ThaiCalendarWords {
  art: string
  /** `night`: Wednesday from 18:00, for someone whose unlucky planet is Rahu. */
  cell: { noCeremony: string; good: string; bad: string; holy: string; night: string }
  /** Which part of the month these กาลโยค weekdays hold for: up to a date, from it, or the whole month (`all`, with the date the Thai year began). */
  kalaWhen: (date: string, side: 'to' | 'from' | 'all') => string
  kalaName: Record<'thongchai' | 'athibodi' | 'ubat' | 'lokawinat', string>
  kalaBoth: string
  nightBad: string
  nightGood: string
  lunarShort: (phase: 'waxing' | 'waning', day: number) => string
  /** One line on the whole day, from the same score the cell colour uses. */
  sum: { noCeremony: string; good: string; bad: string; plain: string }
  goodMoon: string
  noCeremony: string
  avoidOnly: (what: string) => string
  you: { label: string; good: (text: string) => string; plain: (text: string) => string; bad: string }
  watchHelp: string
  /** What to call a person with no name. */
  noName: string
  thaiCalendar: string
  year: string
  month: string
  theThaiCalendarHere: string
  lunarDatesHolyDays: string
  aTraditionalWeddingDay: string
  watchesOfTheDay: string
  each1HourWatch: string
  forThisLunarMonth: string
  moonMansion: string
  planetsChangingSign: string
  /** The elephant rhyme (ROADMAP J66), under Details. */
  rhyme: string
  /** A cell on an Isan วันจม, for people who chose Isan. */
  isanCell: string
  /** And on a northern วันเสีย, for people who chose the north. */
  northCell: string
}

const EN: ThaiCalendarWords = {
  art: 'Thai astrology',
  cell: { noCeremony: 'No ceremonies', good: 'Good day', bad: 'Needs care', holy: 'Holy day', night: 'Care after 18:00' },
  kalaWhen: (date, side) => (side !== 'all' ? `${side === 'to' ? 'Until' : 'From'} ${date} (กาลโยค, the Thai year ${side === 'to' ? 'ending' : 'beginning on วันเถลิงศก'}):` : `This Thai year’s weekdays (กาลโยค, counted from วันเถลิงศก, ${date}):`),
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
  avoidOnly: (w) => `Avoid: ${w}`,
  you: {
    label: 'For you:',
    good: (t) => `a good day for ${t}.`,
    plain: (t) => `a day about ${t}.`,
    bad: 'your unluckiest weekday, so leave anything important for another day.',
  },
  watchHelp: 'What each kind of watch suits is in Good days and Today.',
  noName: 'you',
  thaiCalendar: 'Thai calendar ปฏิทินโหราศาสตร์ไทย',
  year: 'Year',
  month: 'Month',
  get theThaiCalendarHere() {
    return `The Thai calendar here covers ${yearIn(1890, 'en')} to ${yearIn(2235, 'en')}.`
  },
  lunarDatesHolyDays: 'Lunar dates, holy days and day rules follow the traditional Thai calendar (สุริยยาตร์) and the standard textbook of Luang Wisan Darunkorn. วันพระ are the Buddhist observance days on the 8th and 15th of each half-month.',
  aTraditionalWeddingDay: 'A traditional wedding day.',
  watchesOfTheDay: 'Watches of the day (ยามอัฐกาล)',
  each1HourWatch: 'Each 1½-hour watch is ruled by a planet. Thai custom starts important things in a watch ruled by a planet that is good for you or for the task.',
  forThisLunarMonth: 'ดิถีมหาสูญ for this lunar month (a mild warning in some books).',
  moonMansion: "Moon's mansion ฤกษ์ (Thai time)",
  planetsChangingSign: 'Planets changing sign',
  rhyme: 'The old elephant rhyme for this day of the moon',
  isanCell: 'Isan: no events',
  northCell: 'North: no events',
}

const TH: ThaiCalendarWords = {
  art: 'โหราศาสตร์ไทย',
  cell: { noCeremony: 'งดงานมงคล', good: 'วันดี', bad: 'ต้องระวัง', holy: 'วันพระ', night: 'ระวังตอนค่ำ' },
  kalaWhen: (date, side) => (side !== 'all' ? `กาลโยค ${side === 'to' ? 'ถึง' : 'ตั้งแต่'} ${date}${side === 'from' ? ' (วันเถลิงศก)' : ''}:` : `กาลโยคของปีนี้ (นับจากวันเถลิงศก ${date}):`),
  kalaName: { thongchai: 'วันธงชัย', athibodi: 'วันอธิบดี', ubat: 'วันอุบาทว์', lokawinat: 'วันโลกาวินาศ' },
  kalaBoth: 'วันนี้ตำราว่ามีทั้งดีและไม่ดี งดงานมงคลไว้ก่อนดีกว่า',
  nightBad: 'ตั้งแต่ 18:00 น. ถึง 06:00 น. เป็นช่วงที่คุณต้องระวังที่สุดของสัปดาห์ เรื่องสำคัญทำให้เสร็จก่อน 18:00 น.',
  nightGood: 'ตั้งแต่ 18:00 น. ถึง 06:00 น. เป็นช่วงดีของคุณ',
  lunarShort: (p, d) => `${p === 'waxing' ? 'ขึ้น' : 'แรม'} ${d}`,
  sum: {
    noCeremony: 'งานแต่ง ขึ้นบ้านใหม่ และงานมงคลอื่นๆ เลื่อนไปวันอื่นก่อน',
    good: 'วันดี เริ่มเรื่องใหม่ได้',
    bad: 'ไม่ควรเริ่มเรื่องใหม่',
    plain: 'วันธรรมดา',
  },
  goodMoon: 'ข้างขึ้นข้างแรมวันนี้ถือว่าดี',
  noCeremony: 'วันนี้งดงานแต่ง งานบวช ขึ้นบ้านใหม่ และงานมงคลอื่นๆ',
  avoidOnly: (w) => `ควรเลี่ยง${w}`,
  you: {
    label: 'สำหรับคุณ:',
    good: (t) => `วันดีเรื่อง${t}`,
    plain: (t) => `วันนี้เป็นวันเรื่อง${t}`,
    bad: 'วันนี้ไม่ถูกโฉลกกับคุณ (กาลกิณี) เรื่องสำคัญให้เลื่อนไปก่อน',
  },
  watchHelp: 'ดูว่ายามไหนเหมาะกับอะไรได้ที่หน้าหาฤกษ์และหน้าวันนี้',
  noName: 'คุณ',
  thaiCalendar: 'ปฏิทินโหราศาสตร์ไทย',
  year: 'ปี',
  month: 'เดือน',
  get theThaiCalendarHere() {
    return `ปฏิทินนี้ดูได้ตั้งแต่ปี ${eraYear(1890, 'th')} ถึง ${thaiYear(2235)}`
  },
  lunarDatesHolyDays: 'วันทางจันทรคติ วันพระ และเรื่องที่ควรทำหรือควรเลี่ยงของแต่ละวัน คำนวณตามปฏิทินสุริยยาตร์และตำราของหลวงวิศาลดรุณกร วันพระคือวันขึ้นหรือแรม 8 ค่ำ และ 15 ค่ำ (หรือ 14 ค่ำในเดือนขาด)',
  aTraditionalWeddingDay: 'วันดีสำหรับแต่งงานตามธรรมเนียม',
  watchesOfTheDay: 'ยามอัฐกาล',
  each1HourWatch: 'ยามละชั่วโมงครึ่ง แต่ละยามมีดาวประจำ คนนิยมเริ่มเรื่องสำคัญในยามที่ดาวถูกโฉลกกับตัวเองหรือเข้ากับงานนั้น',
  forThisLunarMonth: 'ดิถีมหาสูญของเดือนนี้ (บางตำราให้ระวังไว้บ้าง)',
  moonMansion: 'ฤกษ์ของดวงจันทร์ (เวลาประเทศไทย)',
  planetsChangingSign: 'ดาวย้ายราศี',
  rhyme: 'คำกลอนช้างแก้วของค่ำนี้',
  isanCell: 'อีสานเว้นงาน',
  northCell: 'เหนือเว้นงาน',
}

export const THAI_CAL: Record<Lang, ThaiCalendarWords> = { en: EN, th: TH }
