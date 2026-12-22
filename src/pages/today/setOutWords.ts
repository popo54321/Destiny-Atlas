// "When to set out" (ROADMAP J66), in English. The Thai is in setOutWords.th.ts.
import { TH } from './setOutWords.th.ts'
import type { SetOutWords } from './setOutWords.types.ts'

const EN: SetOutWords = {
  row: 'Set out',
  nowUntil: (end) => `now, until ${end}`,
  stretch: (from, to, tomorrow) => `${tomorrow ? 'tomorrow ' : ''}${from}–${to}`,
  nextGood: 'the next good time',
  see: 'See the other times',
  title: 'When to set out',
  titleThatDay: 'When to set out that day',
  now: 'Now:',
  says: {
    best: () => 'the best time to set out',
    good: () => 'a good time to set out',
    ordinary: () => 'an ordinary time. Go as usual',
    wait: (then) => `if you can wait, leave after ${then}`,
    skip: (then) => `skip this time if you can, and leave after ${then}`,
  },
  until: (end) => `(until ${end})`,
  at: (time, tomorrow) => `${time}${tomorrow ? ' tomorrow' : ''}`,
  next: 'Next good time:',
  short: { best: 'Best', good: 'Good', ordinary: 'Ordinary', wait: 'Wait if you can', skip: 'Skip if you can' },
  justGo: 'If you have an appointment, a ticket or need a doctor, just go.',
  sleepy: 'If you’re sleepy, don’t drive. Rest first.',
  drive: 'The table doesn’t make the road any safer. Drive as carefully as ever.',
  phoneClock: 'By the clock on your phone.',
  beforeSix: (weekday) => `Before 06:00 it still counts as ${weekday} night.`,
  both: (times) => `${times.join(' and ')}: good in both old Thai tables of hours.`,
  bothNote: 'Putting the two together is our own reading.',
  fold: {
    tonight: 'Tonight, and where this comes from',
    tomorrow: 'Tomorrow, and where this comes from',
    daytime: 'The daytime, and where this comes from',
    thatNight: 'That night, and where this comes from',
  },
  signs: 'In the old table:',
  blank: 'an empty box',
  about:
    'This is ยามอุบากอง (yam Ubakong), an old Thai table for choosing when to leave. It goes by the weekday and the clock, and needs no birth date. It is named after Ubakong, a Burmese commander in the first reign. The story goes that he taught it while he was held in Bangkok. Some versions also go by the Moon, so their times can differ from ours.',
  twoTables:
    'The Thai hours elsewhere on this page come from another table, which divides the day differently. This one is for leaving home, and the other is for what you plan to do. If you already have an appointment, keep it.',
}

export const SET_OUT_WORDS: { en: SetOutWords; th: SetOutWords } = { en: EN, th: TH }
