// The Thai words of the Zi Wei calendar. The English is in calendarWords.ts.
import type { ZiweiCalendarWords } from './calendarWords.types.ts'
import { thaiYear } from '../../i18n/thai.ts'
import { eraYear } from '../../i18n/years.ts'

export const TH: ZiweiCalendarWords = {
  thisPerson: 'คนนี้',
  calendarTitle: 'ปฏิทินจื่อเวย 紫微 · 流月 และ 流日',
  year: 'ปี',
  month: 'เดือน',
  get yearRange() {
    return `ปฏิทินนี้ดูได้ตั้งแต่ปี ${eraYear(1901, 'th')} ถึง ${thaiYear(2099)}`
  },
  needsBirthTime: 'ปฏิทินนี้ดูจากดวงจื่อเวยของแต่ละคน จึงต้องมีทั้งวันและเวลาเกิด ใส่เวลาเกิดในหน้าข้อมูลวันเกิดก่อน',
  goodDay: 'วันดี',
  takeCare: 'ต้องระวัง',
  squareHelp: 'คำในแต่ละช่องคือเรื่องสำคัญของวันนั้น (ตำหนักที่วันนั้นตกในดวงของคุณ) 初一 คือวันแรกของเดือนจันทรคติ ซึ่งเป็นวันที่เปลี่ยนตำหนักของเดือน',
}
