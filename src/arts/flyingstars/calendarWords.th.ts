// The Thai words of the Flying Stars calendar. The English is in calendarWords.ts.
import type { FlyingstarsCalendarWords } from './calendarWords.types.ts'
import { thaiYear } from '../../i18n/thai.ts'
import { eraYear } from '../../i18n/years.ts'

export const TH: FlyingstarsCalendarWords = {
  flyingStarCalendar: 'ปฏิทินดาวเหิน',
  year: 'ปี',
  month: 'เดือน',
  get yearRange() {
    return `ปฏิทินนี้ดูได้ตั้งแต่ปี ${eraYear(1901, 'th')} ถึง ${thaiYear(2099)}`
  },
  avoid: 'เลี่ยง',
  whereTheBadStars: 'เดือนนี้มุมไหนต้องระวัง',
  suitable: 'เหมาะ',
  avoidVerdict: 'ควรเลี่ยง',
  neitherListedNorBarred: 'วันธรรมดา',
  nothingListed: 'ไม่ได้ระบุ',
  clashesBirthAnimal: 'วันนี้ชงกับปีนักษัตรของคุณ ถึงปฏิทินว่าเป็นวันดี ก็ควรเลือกวันอื่น',
  almanacSuits: 'ปฏิทินบอกว่าเหมาะ:',
  avoidLabel: 'ควรเลี่ยง:',
  dayBoard: 'ผังประจำวัน',
  fengShui: 'ฮวงจุ้ย',
}
