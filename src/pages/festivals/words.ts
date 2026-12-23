// The English words of the Festivals and offerings page. The Thai is in words.th.ts.
import { SHORT_DAYS_EN, MONTHS_EN } from '../../i18n/dates.ts'
import type { FestivalWords } from './words.types.ts'
import { TH } from './words.th.ts'
import { yearIn } from '../../i18n/years.ts'
import { ORIGIN_NAMES } from '../../systems/regions.ts'

const EN: FestivalWords = {
  title: 'Festivals and offerings',
  intro: 'The festivals and holy days of Thailand, its neighbours and the rest of the world, with their dates worked out for any year. Open one to see what it is for, what people offer, what they do, and an easy way to join in if it is new to you.',
  notice: 'Temples and families keep these days in their own ways, and a lunar date can differ by a day from place to place. Check with your temple or shrine if the exact day matters.',
  cowAlt: 'The cow, carrying a red lantern',
  culture: 'Tradition',
  cultures: ORIGIN_NAMES.en,
  kind: 'What sort of day',
  kinds: { festival: 'Festivals', shrine: 'Days of the gods', monthly: 'Every month' },
  monthlyTitle: 'Holy days that come every month',
  monthlyNote: 'The date on each card is the next one.',
  passedTitle: (n) => `Already over this year (${n})`,
  year: 'Year',
  prevYear: 'Previous year',
  nextYear: 'Next year',
  nextUp: (name, days) => (days === 0 ? `Today: ${name}` : days === 1 ? `Tomorrow: ${name}` : `Next up: ${name}, in ${days} days`),
  passed: 'Over for this year',
  yearName: (y) => String(yearIn(y, 'en')),
  weekdays: SHORT_DAYS_EN,
  months: MONTHS_EN,
  noDate: 'No day this year',
  aboutNote: 'We have no exact day for this year: it hasn’t been announced yet, or each place picks its own. So it isn’t in reminders or calendar files.',
  when: 'When it falls',
  thisYear: 'This year',
  laterYears: 'The next few years',
  whatFor: 'What it is for',
  offerings: 'What to offer',
  whatToDo: 'What people do',
  firstTime: 'New to it? Start here',
  allDates: (n, year) => `All ${n} dates in ${year}`,
  addOne: 'Add to my calendar',
  addAll: 'Add them all to my calendar',
  addNote: 'Saves a calendar file with whole-day events and what to bring. It opens in Google Calendar, Apple Calendar and Outlook.',
  addNoteMonthly: 'The days that come every month are not in it. To add those, press Adjust and choose “Every month”, or open one of them.',
  fileName: 'Festivals and holy days',
  fileStarts: (name) => `${name} starts`,
  fileEnds: (name) => `${name}, last day`,
  fileDay: (name, n) => `${name}, day ${n}`,
  avoid: 'Be careful',
  goodDays: 'Find a good day',
  goodDaysIntro: 'Good days looks through the days around the festival for the one that suits you best.',
  findDay: 'Open Good days',
  alsoCalled: 'Also called',
  beliefNote: 'These are customs and beliefs. Families and temples keep them in different ways.',
  adjustTitle: 'Which year, whose festivals and what sort',
  shownAhead: (n) => `${n === 1 ? '1 day' : `${n} festivals and holy days`}, counting from today`,
  shownShort: (n, year) => `${n === 1 ? '1 day' : `${n} festivals and holy days`} in ${year}`,
}

export const FESTIVAL_WORDS = { en: EN, th: TH }
