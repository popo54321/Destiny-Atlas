// The English words of the "What to see" choice. The Thai is in words.th.ts.
import type { LensWords } from './words.types.ts'
import { TH } from './words.th.ts'

const EN: LensWords = {
  whatToSee: 'What to see',
  panelHelp: 'Every page shows only what you tick here. Tap a region to see its traditions. The arrow beside one opens its arts, the different ways it reads luck.',
  everything: 'Everything',
  everythingNote: 'All six traditions and all nine arts',
  someOn: (on, total) => `${on} of ${total} arts are on. Tap to turn them all on`,
  andMore: (first, more) => `${first} + ${more} more`,
  everythingLater: 'Every tradition and art, and new ones when they come',
  chosenNow: (name, n) => `${name}: ${n} ${n === 1 ? 'art' : 'arts'}`,
  yourChoice: 'Your choice',
  takeOff: (name) => `Take off ${name}`,
  keepOnly: (name) => `Keep only ${name}`,
  onOf: (on, total) => `${on} of ${total} on`,
  allOfRegion: (name) => `All of ${name.replace(/^The /, 'the ')}`,
  cultureTells: {
    chinese: 'Your character, your year and your home’s directions',
    korean: 'Your character and your year, the Korean way',
    japanese: 'The star of your birth year, and good directions for a trip',
    thai: 'Your birth weekday, its lucky colours and the chapters of your life',
    indian: 'Where the Moon was at your birth, and the chapters of your life',
    western: 'Star signs, planets, and the numbers in your birth date and name',
    burmese: 'Your character from your birth day, and days for starting things',
    tibetan: 'Your five results for this year, and days that suit you',
  },
  showArts: (name) => `Single arts: ${name}`,
  orOneArt: 'Or tick single arts:',
  artNote: { bazi: 'From your birth date and time', ziwei: 'A chart of the stars at your birth', flyingstars: 'Your home and its directions', western: 'Star signs and planets', sukuyo: 'Couples and days, by 27 moon stations', mahabote: 'Your birth day and the Burmese year', tibetan: 'Your birth year’s elements against this year’s', numerology: 'The numbers in your birth date and name' },
  combine: 'Combine the arts into one answer',
  combineHelp: 'Adds one overall answer that weighs every art you picked, such as “4 of 5 traditions agree”. Leave it off to see each art on its own.',
  done: 'Done',
  welcomeTitle: 'Which tradition do you follow?',
  welcomeBody: 'Holy Moo reads your fortune the way six cultures do. Pick the one you follow, and every page shows only that. Not sure? Tap “Show me everything for now”. You can change this any time with the 👁️ button at the top.',
  later: 'Show me everything for now',
  moreChoices: 'More ways to choose',
  eachOnItsOwn: 'Each art gives its own answer below.',
  turnOnCombine: 'Combine them into one answer',
  allTogether: 'All of them together',
  otherTraditions: 'What other traditions say',
  onlyFrom: (name) => `Showing ${name} only, as you chose under “What to see” (the 👁️ button at the top).`,
  showAll: 'Show all',
  noneYet: (name) => `There is nothing here from the ${name} tradition yet, so everything is shown.`,
  thaiWay: 'Everything on this page is the Thai way, whatever you chose under “What to see”.',
}

export const LENS_WORDS = { en: EN, th: TH }
