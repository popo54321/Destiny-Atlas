// The English words of the small arts on the Readings page (ROADMAP J44). The Thai is in words.th.ts.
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
    gridTitle: 'The three rows',
    rows: { day: 'Birth day', month: 'Lunar month', year: 'Animal year' },
    gridNote: 'The art’s own names are under each number. มรณะ means “death” as a word, but here it stands for things that come to an end. Books differ on the order of the last two places in the year row; both mean people who help you.',
    born: (weekday, month, animal) => `Set from ${weekday}, ${month}, Year of the ${animal}.`,
    weekdays: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    month: (m, second) => `Thai lunar month ${m}${second ? ' (the second one that year)' : ''}`,
    animals: ['Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake', 'Horse', 'Goat', 'Monkey', 'Rooster', 'Dog', 'Pig'],
    dayBefore: 'You were born before the Thai day begins, so the day before is counted.',
    noTime: 'With no birth time, the calendar day is used. If you were born before 6 in the morning, it should be the day before.',
    ending: 'In this art the animal year changes on the first day of the fifth Thai lunar month, around March or April.',
  },
  maya: {
    title: 'Your Maya day',
    note: 'The day you were born in the 260-day count kept in Guatemala',
    head: (sign) => `Your day: ${sign}`,
    name: (n, name) => `${n} ${name}`,
    names: (k, y) => `${k} in K’iche’, ${y} in Yucatec Maya. Books often call the count Tzolk’in; K’iche’ people call it Cholq’ij.`,
    day: 'What people do or ask for on this day',
    born: 'People born on it',
    next: (date) => `Your day comes round again on ${date}.`,
    todayIsYours: (today, next) => `Today, ${today}, is your day. This pair of number and name comes round every 260 days. The next one is ${next}.`,
    today: (n, name) => `Today is ${n} ${name}.`,
    newRound: (date) => `The next new round, 8 B’atz’, begins on ${date}.`,
    newRoundToday: (next) => `Today is 8 B’atz’, when a new round of 260 days begins. The one after it begins on ${next}.`,
    respectTitle: 'A living tradition',
    respect: [
      'Maya communities in the highlands of Guatemala still count these days. Daykeepers (ajq’ij) train for a long time to read them, and use them for ceremonies, planting, and helping people decide.',
      'The meanings here are retold from a list written by daykeepers in Zunil, Guatemala. Other towns tell some of them differently.',
      'What you see here is a first look. A real reading comes from a daykeeper, who will ask about you as well as your date.',
    ],
    get count() {
      return `The number goes from 1 to 13 and the name through twenty signs, so each pair comes back after 260 days. Dates are matched so that 18 January ${yearIn(2025, 'en')} is 8 B’atz’, the day it was celebrated in Guatemala. The calendar date where you were born is used.`
    },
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
