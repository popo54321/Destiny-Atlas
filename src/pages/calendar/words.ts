// The English words of the Calendar tab. The Thai is in words.th.ts.
import type { CalendarPageWords } from './words.types.ts'
import { TH } from './words.th.ts'

const EN: CalendarPageWords = {
  calendarOf: 'Calendar of:',
  sunday: 'Sunday',
  monday: 'Monday',
  tuesday: 'Tuesday',
  wednesday: 'Wednesday',
  thursday: 'Thursday',
  friday: 'Friday',
  saturday: 'Saturday',
  showYourDay: (when) => `Show your day: ${when}`,
  yourDayWhen: (when) => `Your day: ${when}`,
  yourDay: 'Your day',
  close: 'Close',
  datesFrom: 'Dates from:',
  monthIntro: (n, s) => `Every day of the month for ${n}. Under each date, in small type, is ${s}. Tap a day to read it.`,
  legend: 'Green dot: a good day for you. Red dot: a hard day. Grey ring: some good, some bad. Green and red: the arts disagree.',
  dotsFrom: (a) => `The dots come from your ${a} reading, worked out as on the Today tab.`,
  dotsAll: 'The dots are all your chosen arts together, worked out as on the Today tab.',
  clashMark: 'Clashes with you in the Chinese almanac',
  legendClash: 'A red corner: the day clashes with your birth year or birth day in the Chinese almanac, so leave big decisions for another day.',
  today: 'today',
  datesTitle: 'In the old calendars',
  festivalsTitle: 'Festivals',
  festivalUntil: (d) => `until ${d}`,
  festivalMore: 'More in Festivals and offerings',
  noGood: 'No day this month has a green dot for you.',
}

export const CALENDAR_PAGE_WORDS = { en: EN, th: TH }
