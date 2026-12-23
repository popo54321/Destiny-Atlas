// The words of the Zi Wei calendar. The day squares and the day's detail say in everyday words how the day goes
// and which part of life it touches (ROADMAP 8e); the palace names and the four transformations (化祿 and so on)
// stay as small notes or under "Details".
import { thaiYear } from '../../i18n/thai.ts'
import { eraYear, yearIn } from '../../i18n/years.ts'
import type { FlowDay } from './flow.ts'

interface ZiweiCalendarWords {
  art: string
  thisPerson: string
  calendarTitle: string
  yearRange: string
  needsBirthTime: string
  goodDay: string
  takeCare: string
  squareHelp: string
  feel: Record<FlowDay['feel'], string>
  focus: (theme: string) => string
  why: string
  newMonth: string
}

const EN: ZiweiCalendarWords = {
  art: 'Zi Wei',
  thisPerson: 'this person',
  calendarTitle: 'Zi Wei calendar 紫微 · 流月 and 流日',
  get yearRange() {
    return `This calendar covers ${yearIn(1901, 'en')} to ${yearIn(2099, 'en')}.`
  },
  needsBirthTime: 'This calendar reads a personal Zi Wei chart, which needs a birth date and time. Add a birth time for the person on the first tab.',
  goodDay: 'good day',
  takeCare: 'take care',
  squareHelp: 'The word in each square is the part of your life the day touches (its palace in your chart). 初一 marks the first day of a lunar month, when the month palace moves on.',
  feel: { good: 'Good day', caution: 'Needs care', neutral: 'Ordinary day' },
  focus: (t) => `Today’s focus: ${t}.`,
  why: 'Why, in Zi Wei terms:',
  newMonth: 'new lunar month',
}

const TH: ZiweiCalendarWords = {
  art: 'จื่อเวย',
  thisPerson: 'คนนี้',
  calendarTitle: 'ปฏิทินจื่อเวย 紫微 · 流月 และ 流日',
  get yearRange() {
    return `ปฏิทินนี้ดูได้ตั้งแต่ปี ${eraYear(1901, 'th')} ถึง ${thaiYear(2099)}`
  },
  needsBirthTime: 'ปฏิทินนี้ดูจากดวงจื่อเวยของแต่ละคน จึงต้องมีทั้งวันและเวลาเกิด ใส่เวลาเกิดในหน้าข้อมูลวันเกิดก่อน',
  goodDay: 'วันดี',
  takeCare: 'ต้องระวัง',
  squareHelp: 'คำในแต่ละช่องคือเรื่องสำคัญของวันนั้น (ตำหนักที่วันนั้นตกในดวงของคุณ) 初一 คือวันแรกของเดือนจันทรคติ ซึ่งเป็นวันที่เปลี่ยนตำหนักของเดือน',
  feel: { good: 'วันดี', caution: 'ต้องระวัง', neutral: 'วันธรรมดา' },
  focus: (t) => `เรื่องเด่นวันนี้: ${t}`,
  why: 'เหตุผลตามหลักจื่อเวย:',
  newMonth: 'เดือนจันทรคติใหม่',
}

export const ZIWEI_CALENDAR_WORDS = { en: EN, th: TH }
