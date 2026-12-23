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
  datesFrom: 'Small dates from:',
  everyone: 'everyone',
  monthIntro: (n, s) => `Every day of the month for ${n}. Under each date, in small type, is ${s}. Tap a day to read it.`,
  legend: (own) => `Green dot: a good day${own ? ' for you' : ''}. Red dot: a day that needs care. Grey ring: some good, some bad.`,
  legendSplit: 'Half green, half red: the arts disagree.',
  dotsFrom: (a, own) => `The dots come from ${own ? 'your' : 'the general'} ${a} reading, worked out as on the Today page.`,
  dotsAll: 'Each dot adds up all the arts you chose, as on the Today page.',
  clashMark: 'Clashes with you in the Chinese almanac',
  legendClash: 'A red corner: the day clashes with your birth year or birth day in the Chinese almanac, so leave big decisions for another day.',
  today: 'today',
  datesTitle: 'In the old calendars',
  festivalsTitle: 'Festivals and holy days',
  festivalUntil: (d) => `until ${d}`,
  festivalMore: 'Tap a name for what to offer and what people do.',
  noGood: (own) => `No day this month has a green dot${own ? ' for you' : ''}.`,
  monthIntroWide: (n, s) => `Every day of the month for ${n}. Under each date, in small type, is ${s}. Click a day to read it beside the month. On the keyboard, the arrow keys move from day to day and Esc closes the day.`,
  pickADay: 'Click a day in the month, or move to one with the arrow keys, and its reading shows here.',
}

export const CALENDAR_PAGE_WORDS = { en: EN, th: TH }
