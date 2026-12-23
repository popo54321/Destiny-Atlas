// Plain words for the Korean calendar's day cells, legend and day detail (ROADMAP 8e).
// The Korean terms (손 없는 날, 12직, 일진, 충) stay as small grey notes or under "Details".
import type { Lang } from '../../i18n/lang.ts'
import type { AgeDay } from './ageDays.ts'

export interface SajuCalendarWords {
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

export const SAJU_CAL: Record<Lang, SajuCalendarWords> = { en: EN, th: TH }

/** Thai for the seasonal days the Korean almanac adds that HOLIDAY_TH does not name. */
export const EXTRA_HOLIDAY_TH: Record<string, string> = {
  섣달그믐: 'วันสิ้นปีตามจันทรคติ',
  동지: 'วันเหมายัน (กินโจ๊กถั่วแดง)',
  한식: 'วันฮันชิก (กินอาหารเย็น ไปไหว้หลุมศพ)',
}
