// The words of the Japanese calendar. What the six-day cycle and the special days say is in plainCalendar.ts.
import { thaiYear } from '../../i18n/thai.ts'
import { eraYear, yearIn } from '../../i18n/years.ts'

interface NineStarCalendarWords {
  you: string
  japaneseCalendar: string
  and: string
  yearRange: string
  yourDirectionsThisMonth: string
  forYou: string
  dayBoardForShort: string
  lunar: string
  art: string
  forDay: { good: string; bad: string; neutral: string }
  dayStar: string
  sixDay: string
  building: string
  leap: string
  more: (n: number) => string
}

const EN: NineStarCalendarWords = {
  you: 'you',
  japaneseCalendar: 'Japanese calendar',
  and: 'and',
  get yearRange() {
    return `This calendar covers ${yearIn(1901, 'en')} to ${yearIn(2099, 'en')}.`
  },
  yourDirectionsThisMonth: 'Your directions this month',
  forYou: 'For you:',
  dayBoardForShort: 'Day board (for short trips and errands)',
  lunar: 'lunar',
  art: 'Japanese calendar',
  forDay: {
    good: 'the day’s star supports yours, so things go smoothly for you.',
    bad: 'the day’s star presses on yours: expect some friction and go gently.',
    neutral: 'the day’s star neither helps nor hinders you much.',
  },
  dayStar: 'Day star',
  sixDay: 'Six-day luck cycle',
  building: 'In the old almanac',
  leap: 'leap ',
  more: (n) => `+${n} more`,
}

const TH: NineStarCalendarWords = {
  you: 'คุณ',
  japaneseCalendar: 'ปฏิทินญี่ปุ่น',
  and: 'และ',
  get yearRange() {
    return `ปฏิทินนี้ดูได้ตั้งแต่ปี ${eraYear(1901, 'th')} ถึง ${thaiYear(2099)}`
  },
  yourDirectionsThisMonth: 'ทิศของคุณเดือนนี้',
  forYou: 'สำหรับคุณ:',
  dayBoardForShort: 'ผังประจำวัน (สำหรับทำธุระและเดินทางใกล้ๆ)',
  lunar: 'จันทรคติ',
  art: 'ปฏิทินญี่ปุ่น',
  forDay: {
    good: 'ดาวประจำวันหนุนดาวของคุณ วันนี้ทำอะไรก็ราบรื่น',
    bad: 'ดาวประจำวันกดดาวของคุณ อาจมีเรื่องขัดใจ ทำอะไรให้ใจเย็น',
    neutral: 'ดาวประจำวันไม่ค่อยช่วยและไม่ค่อยขวางคุณ',
  },
  dayStar: 'ดาวประจำวัน',
  sixDay: 'รอบโชคหกวัน',
  building: 'ปฏิทินโบราณว่า',
  leap: 'เดือนซ้ำ ',
  more: (n) => `อีก ${n}`,
}

export const NINESTAR_CALENDAR_WORDS = { en: EN, th: TH }
