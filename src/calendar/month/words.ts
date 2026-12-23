// English words for the Calendar's month grid and its traditional dates (ROADMAP J19).
// The Thai is in words.th.ts.
import type { MonthGridWords } from './words.types.ts'
import { TH } from './words.th.ts'
import { LUNAR_MONTHS } from '../../arts/vedic/panchang.ts'
import { ORIGIN_NAMES } from '../../systems/regions.ts'

const ord = (n: number) => {
  const s = n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] ?? 'th'
  return `${n}${s}`
}

const EN: MonthGridWords = {
  culture: ORIGIN_NAMES.en,
  smallDate: {
    thai: 'the Thai lunar date: waxing while the Moon grows, waning while it shrinks',
    chinese: 'the Chinese lunar date (month.day, so 11.5 is day 5 of the 11th month)',
    japanese: 'the lucky-day name Japanese wall calendars print, with a word on what it means',
    korean: 'the Korean lunar date (month.day, so 11.5 is day 5 of the 11th month)',
    indian: 'the Indian lunar day: waxing while the Moon grows, waning while it shrinks',
    western: 'the Moon’s shape that night',
    burmese: 'the Burmese lunar date: waxing while the Moon grows, waning while it shrinks',
    tibetan: 'the date of the Tibetan month; a number can stand twice or be left out',
    javabali: 'the market day, from the five-day week of Java and Bali',
  },

  thaiShort: (w, d) => `${w ? 'waxing' : 'waning'} ${d}`,
  thaiMonthStart: (m, second) => (second ? 'second 8th' : `month ${m}`),
  thaiFull: (w, d, m, second) => `Day ${d} of the ${w ? 'waxing' : 'waning'} moon, ${second ? 'second 8th' : ord(m)} Thai lunar month`,
  holyDay: 'Holy day',
  holyNote: 'A Buddhist holy day. Many people go to the temple, give food to monks and keep the Buddhist rules (precepts) for the day.',

  leapShort: 'leap',
  cnFull: (m, d, leap) => `Day ${d} of the ${ord(m)} month${leap ? ' (an extra, leap month)' : ''}, Chinese lunar calendar`,
  cnFirst: 'The 1st of the lunar month, at the new moon. Many Chinese families make offerings at home or at a shrine on the 1st and the 15th.',
  cnFifteenth: 'The 15th of the lunar month, at the full moon. Many Chinese families make offerings at home or at a shrine on the 1st and the 15th.',
  season: (n) => `A turn of the season: ${n}. The Chinese year has 24 of these, about two weeks apart.`,
  koSeason: (n) => `A turn of the season: ${n}. The Korean year has 24 of these, about two weeks apart.`,

  koFull: (m, d, leap) => `Day ${d} of the ${ord(m)} month${leap ? ' (an extra, leap month)' : ''}, Korean lunar calendar`,
  koHoliday: (n, pub) => `${n}${pub ? ', a public holiday in Korea' : ''}`,
  koMove: 'A day Koreans choose for moving house or opening a shop.',

  rokuyo: (w, t) => `${w}: ${t}.`,
  jaOld: (m, d, leap) => `Old Japanese calendar: day ${d} of the ${ord(m)} month${leap ? ' (an extra, leap month)' : ''}`,
  jaOfficer: (t) => `In the old almanac: ${t}`,
  jaKey: 'What the small words mean',

  inShort: (w, d) => `${w ? 'waxing' : 'waning'} ${d}`,
  inFull: (w, d, m, extra) => `Day ${d} of the ${w ? 'waxing' : 'waning'} moon, in the Indian month of ${m}${extra ? ' (an extra month)' : ''}`,
  inMonths: LUNAR_MONTHS,
  inSpecial: {
    Ekadashi: { label: 'Ekadashi', note: 'Ekadashi, the 11th day of the waxing or waning moon. Many Hindus fast or eat no grains.' },
    Purnima: { label: 'Full moon', note: 'Full moon (Purnima): a day for prayer, and many festivals fall on it.' },
    Amavasya: { label: 'New moon', note: 'New moon (Amavasya): a day to remember the ancestors. People usually put off new starts.' },
  },
  inWhere: 'Counted at sunrise in Bangkok.',

  moonPhase: ['New moon', 'Waxing crescent', 'First quarter', 'Waxing gibbous', 'Full moon', 'Waning gibbous', 'Last quarter', 'Waning crescent'],
  moonFull: (p, lit) => `${p}, ${lit}% lit`,

  buMoon: { full: 'Full moon', new: 'New moon' },
  buNew: 'Burmese New Year’s Day.',
  buExpected: 'Expected: the Burmese calendar for that year isn’t out yet.',

  tiMonth: (m) => `Month ${m}`,

  chineseTitle: 'The Chinese almanac for you',
}

export const MONTH_GRID_WORDS = { en: EN, th: TH }
