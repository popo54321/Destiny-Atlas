// The English words of the Zi Wei calendar. The Thai is in calendarWords.th.ts.
import type { ZiweiCalendarWords } from './calendarWords.types.ts'
import { TH } from './calendarWords.th.ts'
import { yearIn } from '../../i18n/years.ts'

const EN: ZiweiCalendarWords = {
  thisPerson: 'this person',
  calendarTitle: 'Zi Wei calendar 紫微 · 流月 and 流日',
  year: 'Year',
  month: 'Month',
  get yearRange() {
    return `This calendar covers ${yearIn(1901, 'en')} to ${yearIn(2099, 'en')}.`
  },
  needsBirthTime: 'This calendar reads a personal Zi Wei chart, which needs a birth date and time. Add a birth time for the person on the first tab.',
  goodDay: 'good day',
  takeCare: 'take care',
  squareHelp: 'The word in each square is the part of your life the day touches (its palace in your chart). 初一 marks the first day of a lunar month, when the month palace moves on.',
}

export const ZIWEI_CALENDAR_WORDS = { en: EN, th: TH }
