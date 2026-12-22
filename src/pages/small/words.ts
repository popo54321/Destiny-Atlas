// The English words of the small arts on the Readings page (ROADMAP J44). The Thai is in words.th.ts.
import type { SmallWords } from './words.types.ts'
import { TH } from './words.th.ts'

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
    rows: { day: 'Birth day', month: 'Lunar month', year: 'Animal year', sums: 'Added up' },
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
    head: (n, name) => `${n} ${name}`,
    means: (sign) => `The name brings to mind ${sign}.`,
    names: (k, y) => `${k} in K’iche’, ${y} in Yucatec Maya. Books often call the count Tzolk’in; K’iche’ people call it Cholq’ij.`,
    day: 'What the day is for',
    born: 'People born on it',
    next: (date) => `Your day comes round again on ${date}.`,
    today: (n, name) => `Today is ${n} ${name}.`,
    newRound: (date) => `The next new round, 8 B’atz’, begins on ${date}.`,
    respectTitle: 'A living tradition',
    respect: [
      'Maya communities in the highlands of Guatemala still count these days. Daykeepers (ajq’ij) train for a long time to read them, and use them for ceremonies, planting, and helping people decide.',
      'The meanings here are retold from a list written by daykeepers in Zunil, Guatemala. Other towns tell some of them differently.',
      'What you see here is a first look. A real reading comes from a daykeeper, who will ask about you as well as your date.',
    ],
    count: 'The number goes from 1 to 13 and the name through twenty signs, so each pair comes back after 260 days. Dates are matched the usual way, with 21 December 2012 as 4 Ajpu. The calendar date where you were born is used.',
  },
}

export const SMALL_WORDS = { en: EN, th: TH }
