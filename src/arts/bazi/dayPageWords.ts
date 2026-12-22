// The words on the Chinese day page (DayPage.tsx, J82), in English. The Thai is in dayPageWords.th.ts.
import type { DayPageWords } from './dayPageWords.types.ts'
import type { YearClash } from './yearClash.ts'
import { DAY_PAGE_TH } from './dayPageWords.th.ts'


export const strengthOf = (c: YearClash) => (c === 'animal' ? 'animal' : 'strong')

export const DAY_PAGE_EN: DayPageWords = {
  tone: {
    good: 'A good day for most people.',
    lucky: 'A fair day, on the lucky side.',
    plain: 'An ordinary day. Fine for everyday things.',
    hard: 'A day that needs care. Leave anything big for another day.',
  },
  notFor: (a, y) => `Not for people born in the year of the ${a}: ${y.join(', ')}.`,
  strongest: (y) => `Strongest for those born in ${y.length < 2 ? y.join('') : `${y.slice(0, -1).join(', ')} and ${y[y.length - 1]}`}.`,
  earlyBirth: 'If the birthday is in January or early February, count the year before.',
  goodFor: 'Good for:',
  avoid: 'Avoid:',
  nothingElse: 'and nothing else',
  more: 'See the whole list',
  allGood: 'Good for',
  allAvoid: 'Avoid',
  clashYear: {
    animal: 'The day clashes with the year you were born in. Keep anything big for another day.',
    strong: 'This is one of the strongest clashes with the year you were born in. Choose another day for anything important.',
  },
  clashDay: 'The day clashes with your own birth day. Choose another day for anything important.',
  meets: 'How the day meets your chart',
  hoursHelp: 'Start important things in a good hour. A fair hour will do for everyday things.',
  hour: { good: 'good', fair: 'fair', poor: 'leave' },
  ways: 'Lucky directions today',
  money: (d) => `For money and work, face ${d}.`,
  joy: (d) => `For love and good company, face ${d}.`,
  help: (d) => `To ask someone for help, face ${d}.`,
  carTip: (d) => `Do it in the morning, or before a talk or a trip. At a wedding, some Chinese masters have the car that fetches the bride drive off with its back to the ${d}.`,
  dig: (d) => `Leave building and digging on the ${d} side for another day.`,
  strong: 'What makes the day stronger',
  star: {
    kind: 'A kind day: trouble settles more easily.',
    pardon: 'A day when old mistakes are forgiven. Good for making up, saying sorry and starting clean. It comes only a few times a year.',
    travel: 'A day for travel.',
  },
  next: (n, d, t) => `Next season marker: ${n}, ${d} at ${t}.`,
  change: {
    month: 'A new month starts then for Chinese birth charts and for the almanac.',
    year: 'A new year starts then for Chinese birth charts, with a new animal.',
    middle: 'It is the middle of the month in the almanac, so the rules for the days stay the same.',
  },
  thaiTitle: 'In the Thai calendar,',
  thai: {
    thongchai: (d) => `${d}s are the best day this year for starting things`,
    athibodi: (d) => `${d}s are good this year for asking favours and taking up a post`,
    ubat: (d) => `${d}s are a day to avoid this year for starting things`,
    lokawinat: (d) => `${d}s are the worst day this year for anything new`,
  },
  differ: 'The Thai and Chinese calendars don’t agree about this day. Go by the one your family follows.',
  full: 'The full Chinese calendar page for this day',
}

export const DAY_PAGE_WORDS = { en: DAY_PAGE_EN, th: DAY_PAGE_TH }
