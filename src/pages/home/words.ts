// The English words of the home page. The Thai is in words.th.ts.
import type { HomePageWords } from './words.types.ts'
import { TH } from './words.th.ts'

const EN: HomePageWords = {
  hello: (name) => (name ? `Hello, ${name}!` : 'Hello there!'),
  luck: {
    today: (name) => (name ? `Today’s luck for ${name}` : 'Today’s luck'),
    tomorrow: (name) => (name ? `Tomorrow’s luck for ${name}` : 'Tomorrow’s luck'),
    week: (name) => (name ? `The next 7 days for ${name}` : 'The next 7 days'),
  },
  generalReading: 'Below is today’s reading for everyone. It is not worked out from your birth date.',
  seeToday: 'See today’s good times',
  enterBirthDetails: 'Enter birth details',
  entertainmentOnly: 'For entertainment only: these are the old arts’ own rules, worked out for you. They cannot tell what will happen.',
  needTitle: 'What’s on your mind?',
  need: {
    bigDay: { label: 'I have a big day', note: 'Find a good day to marry, move or open a shop' },
    worry: { label: 'I have a worry', note: 'Where to pray for love, work, money or health' },
    dream: { label: 'I had a dream', note: 'What it means, and its lucky numbers' },
    two: { label: 'Us two', note: 'How you get on, as a couple, friends or at work' },
    year: { label: 'My year ahead', note: 'Which of the next 12 months look good, and which need care' },
  },
  pickTopic: 'Everything in Holy Moo',
  byCulture: 'Read your chart the way one culture does',
  cultureReadings: (name) => `${name} readings`,
  more: 'More',
  appAndUpdates: 'Android, iPhone and updates',
  cowHello: 'The Holy Moo cow, with a gold halo, waving hello',
}

export const HOME_PAGE_WORDS = { en: EN, th: TH }
