// The English words of the Nine Star Ki calendar. The Thai is in calendarWords.th.ts.
import type { NinestarCalendarWords } from './calendarWords.types.ts'
import { TH } from './calendarWords.th.ts'
import { yearIn } from '../../i18n/years.ts'

const EN: NinestarCalendarWords = {
  you: 'you',
  japaneseCalendar: 'Japanese calendar',
  and: 'and',
  year: 'Year',
  month: 'Month',
  get yearRange() {
    return `This calendar covers ${yearIn(1901, 'en')} to ${yearIn(2099, 'en')}.`
  },
  yourDirectionsThisMonth: 'Your directions this month',
  forYou: 'For you:',
  dayBoardForShort: 'Day board (for short trips and errands)',
  lunar: 'lunar',
}

export const NINESTAR_CALENDAR_WORDS = { en: EN, th: TH }
