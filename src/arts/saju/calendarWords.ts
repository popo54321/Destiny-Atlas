// The words of the Korean calendar: its squares, legend and day detail in everyday words (ROADMAP 8e). The Korean
// terms (손 없는 날, 12직, 일진, 충) stay as small grey notes or under "Details".
import { thaiYear } from '../../i18n/thai.ts'
import { yearIn } from '../../i18n/years.ts'
import type { AgeDay } from './ageDays.ts'

interface SajuCalendarWords {
  your: string
  s: (name: string | number) => string
  calendarTitle: string
  yearRange: (MIN: string | number, MAX: string | number) => string
  lunarDatesAndSolar: string
  daysWhoseBranchClashes: (whose: string | null, x: string | number, dayBranch: string | number) => string
  art: string
  move: string
  clash: string
  legendGood: string
  legendBad: string
  legendMove: string
  legendTerm: string
  legendHoliday: string
  legendClash: string
  /** The day by the person's age in one word; the three plain kinds have none. */
  age: Partial<Record<AgeDay, string>>
  legendAgeGood: string
  legendAgeCare: string
  termName: string
  holidayName: string
  moveLine: string
  forWho: (name: string) => string
  noClash: string
  publicHoliday: string
  at: (time: string) => string
}

const EN: SajuCalendarWords = {
  your: 'your',
  s: (name) => `${name}'s`,
  calendarTitle: 'Korean calendar 만세력 · 음력, 일진 and 손 없는 날',
  yearRange: (MIN, MAX) => `This calendar covers ${yearIn(Number(MIN), 'en')} to ${yearIn(Number(MAX), 'en')}.`,
  lunarDatesAndSolar: 'Lunar dates (음력) and solar terms (절기) follow Korean Standard Time, as the Korea Astronomy and Space Science Institute publishes them, so a few dates differ by a day from Chinese calendars. Each day shows its 일진 (日辰, day pillar) and its 12직 (十二直), the twelve day officers used to pick days.',
  daysWhoseBranchClashes: (whose, x, dayBranch) => `Days whose branch clashes (충) with ${whose} day branch ${x} (${dayBranch}) are marked 충; open a day to see how it meets that chart.`,
  art: 'Korean almanac',
  move: 'Moving day',
  clash: 'Clashes you',
  legendGood: 'a good day to get things done',
  legendBad: 'a day for little but clearing out or closing',
  legendMove: 'the day Koreans choose for moving house',
  legendTerm: 'change of season',
  legendHoliday: 'holiday',
  legendClash: 'clashes with your chart',
  age: { 생기: 'Lively', 천의: 'Mending', 복덕: 'Blessing', 화해: 'Friction', 절명: 'Rest' },
  legendAgeGood: 'your lucky days by age',
  legendAgeCare: 'your quieter days by age',
  termName: 'Season marker',
  holidayName: 'Holiday',
  moveLine: 'the day Koreans choose for moving house, opening a shop or starting a big job. Removal firms are busy and cost more.',
  forWho: (n) => `For ${n}:`,
  noClash: 'the day does not clash with your chart.',
  publicHoliday: ' (public holiday in Korea)',
  at: (t) => `at ${t} Korean time`,
}

const TH: SajuCalendarWords = {
  your: 'ของคุณ',
  s: (name) => ` ของ ${name}`,
  calendarTitle: 'ปฏิทินเกาหลี 만세력 · 음력 일진 และ 손 없는 날',
  yearRange: (MIN, MAX) => `ปฏิทินนี้ครอบคลุมปี ${thaiYear(Number(MIN))} ถึง ${thaiYear(Number(MAX))}`,
  lunarDatesAndSolar: 'วันทางจันทรคติ (음력) และสารท (절기) ใช้เวลาเกาหลี ตามประกาศของสถาบันดาราศาสตร์และอวกาศเกาหลี บางวันจึงต่างจากปฏิทินจีนหนึ่งวัน แต่ละวันบอก 일진 (日辰 เสาวัน) และ 12직 (十二直 เจ้าวันสิบสองตัวที่ใช้เลือกวัน)',
  daysWhoseBranchClashes: (whose, x, dayBranch) => `วันที่กิ่งปะทะ (충) กับกิ่งวัน${whose} ${x} (${dayBranch}) มีเครื่องหมาย 충 กดที่วันเพื่อดูว่าวันนั้นเข้ากับดวงนี้ไหม`,
  art: 'ปฏิทินเกาหลี',
  move: 'วันย้ายบ้าน',
  clash: 'ชงกับคุณ',
  legendGood: 'วันดีสำหรับลงมือทำงาน',
  legendBad: 'วันที่ควรทำแค่เก็บกวาดหรือปิดงาน',
  legendMove: 'วันที่คนเกาหลีเลือกย้ายบ้าน',
  legendTerm: 'เปลี่ยนฤดู',
  legendHoliday: 'วันหยุด',
  legendClash: 'ชงกับดวงของคุณ',
  age: { 생기: 'สดใส', 천의: 'ฟื้นตัว', 복덕: 'มีโชค', 화해: 'ใจเย็น', 절명: 'วันพัก' },
  legendAgeGood: 'วันดีตามอายุของคุณ',
  legendAgeCare: 'วันที่ควรเบาๆ ตามอายุของคุณ',
  termName: 'เปลี่ยนฤดู',
  holidayName: 'วันหยุด',
  moveLine: 'วันที่คนเกาหลีเลือกย้ายบ้าน เปิดร้าน หรือเริ่มงานใหญ่ บริษัทขนย้ายคิวแน่นและคิดราคาแพงขึ้น',
  forWho: (n) => (/^[฀-๿]/.test(n) ? `สำหรับ${n}:` : `สำหรับ ${n}:`),
  noClash: 'วันนี้ไม่ชงกับดวงของคุณ',
  publicHoliday: ' (วันหยุดราชการเกาหลี)',
  at: (t) => `เวลา ${t} ตามเวลาเกาหลี`,
}

export const SAJU_CALENDAR_WORDS = { en: EN, th: TH }

/** Thai for the seasonal days the Korean almanac adds that HOLIDAY_TH does not name. */
export const EXTRA_HOLIDAY_TH: Record<string, string> = {
  섣달그믐: 'วันสิ้นปีตามจันทรคติ',
  동지: 'วันเหมายัน (กินโจ๊กถั่วแดง)',
  한식: 'วันฮันชิก (กินอาหารเย็น ไปไหว้หลุมศพ)',
}
