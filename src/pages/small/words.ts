// The English words of the small arts on the Readings page (ROADMAP J44). The Thai is in words.th.ts.
import { LIFE_WORDS } from '../../sections/small/lifeGraphText.ts'
import type { SmallWords } from './words.types.ts'
import { TH } from './words.th.ts'
import { yearIn } from '../../i18n/years.ts'

const EN: SmallWords = {
  sources: 'Where this comes from',
  seven: {
    title: 'Thai seven numbers',
    note: 'Which parts of your life pull together. No birth time needed.',
    intro: 'This old Thai art (เลข ๗ ตัว) sets three rows of the numbers 1 to 7 from your birth day, month and year. Wherever the same number turns up, those parts of life affect each other.',
    goodTitle: 'What helps you',
    careTitle: 'What to take care over',
    goodNote: 'The parts on each line share a number and help each other.',
    careNote: 'Each of these lines has something to watch, so here is what to do about it.',
    join: (a) => (a.length === 1 ? a[0] : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`),
    slowly: 'Go slowly here.',
    noGood: 'Every number in your rows has something to watch. The list below says what to do.',
    gridTitle: 'All nine rows',
    rows: { day: 'Birth day', month: 'Lunar month', year: 'Animal year' },
    nine: ['1 Day', '2 Month', '3 Year', '4 Total', '5', '6', '7', '8', '9'],
    columnsNote: 'Row 4 adds up the three above it. Rows 5 to 7 are steps on the way to rows 8 and 9, and have no reading of their own.',
    placesTitle: 'What each box stands for',
    sumsTitle: 'What the totals in row 4 say',
    sumsNote: 'A bigger total isn’t a better one.',
    late: { eight: 'Row 8', nine: 'Row 9' },
    share: 'Share the nine rows',
    pictureOver: LIFE_WORDS.en.pictureOver,
    shareGood: 'These help each other: ',
    gridNote: 'The art’s own names stand beside each meaning. มรณะ means “death” as a word, but here it stands for things that come to an end. Books differ on the order of the last two places in the year row; both mean people who help you.',
    born: (weekday, month, animal) => `Set from ${weekday}, ${month}, Year of the ${animal}.`,
    weekdays: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    month: (m, second) => `Thai lunar month ${m}${second ? ' (the second one that year)' : ''}`,
    animals: ['Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake', 'Horse', 'Goat', 'Monkey', 'Rooster', 'Dog', 'Pig'],
    dayBefore: LIFE_WORDS.en.dayBefore,
    noTime: LIFE_WORDS.en.noTime,
    ending: 'In this art the animal year changes on the first day of the fifth Thai lunar month, around March or April.',
  },
  maya: {
    title: 'Maya day count (Cholq’ij)',
    note: 'The day you were born, in the 260-day count that Maya people in Guatemala use today',
    todayTitle: 'Today in the Maya day count',
    todayNote: 'What people do on this day, and the next day for a journey, an apology and more',
    yearTitle: 'The Maya year, the same for everyone',
    yearNote: 'What kind of year it is in the K’iche’ highlands',
  },
  book: {
    title: 'Korea’s New Year fortune book',
    note: 'Your verse for the year, from your birthday',
    intro: 'Around the New Year, many Koreans look up their verse in this old book. Your birthday finds it, so nothing is drawn or thrown and your birth time isn’t needed.',
    pickYear: 'Year to read',
    yearHead: (y) => `Your verse for ${yearIn(y, 'en')}`,
    from: (date) => `The Korean year starts at Seollal, the lunar New Year: ${date}.`,
    doTitle: 'What to do with it',
    tone: { good: 'A good year', mixed: 'A bit of both', care: 'Take a little care' },
    howTitle: 'The old verse, and how it was found',
    verse: 'The verse in old Chinese, and how Koreans read it aloud',
    how: (r) => `Your birthday in the Korean lunar calendar is day ${r.day} of month ${r.month}, and that year you are ${r.age} by the traditional Korean count. Age and year give ${r.upper}, the month gives ${r.middle} and the day gives ${r.lower}, so your verse is number ${r.code} in the book.`,
    ages: 'The traditional count makes you 1 at birth and a year older every New Year.',
    shortMonth: 'You were born on day 30, but the month has only 29 days in this year, so day 29 is used.',
    leapMonth: 'You were born in a leap month, an extra month some lunar years have. It is read as the ordinary month with the same number.',
    aboutTitle: 'About the book',
    about: [
      'It is called Tojeong Bigyeol (토정비결). It carries the name of the scholar Yi Ji-ham (1517–1578), but the book only turns up in the middle of the 1800s, so he probably didn’t write it.',
      'It has 144 verses, one for a whole year. The wording changes a little from one printing to another.',
      'Many books and websites today add a verse for every month. Those were written after 1945, so they are left out here.',
      'The meanings and the advice are in the app’s own words.',
    ],
    belief: 'This is a New Year custom for fun. If the verse is a gloomy one, take it as a reminder to be careful.',
  },
}

export const SMALL_WORDS = { en: EN, th: TH }
