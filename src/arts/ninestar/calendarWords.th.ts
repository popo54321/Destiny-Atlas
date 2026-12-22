// The Thai words of the Nine Star Ki calendar. The English is in calendarWords.ts.
import type { NinestarCalendarWords } from './calendarWords.types.ts'
import { thaiYear } from '../../i18n/thai.ts'
import { eraYear } from '../../i18n/years.ts'

export const TH: NinestarCalendarWords = {
  you: 'คุณ',
  japaneseCalendar: 'ปฏิทินญี่ปุ่น',
  and: 'และ',
  year: 'ปี',
  month: 'เดือน',
  get yearRange() {
    return `ปฏิทินนี้ดูได้ตั้งแต่ปี ${eraYear(1901, 'th')} ถึง ${thaiYear(2099)}`
  },
  yourDirectionsThisMonth: 'ทิศของคุณเดือนนี้',
  forYou: 'สำหรับคุณ:',
  dayBoardForShort: 'ผังประจำวัน (สำหรับทำธุระและเดินทางใกล้ๆ)',
  lunar: 'จันทรคติ',
}
