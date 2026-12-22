// The English words of the page on Rahu, Saturn and Jupiter changing sign. The Thai is in words.th.ts.
import type { MovesWords } from './words.types.ts'
import { SIGN_EN } from '../../arts/planetMoves.ts'
import { TH } from './words.th.ts'
import { yearIn } from '../../i18n/years.ts'

const EN: MovesWords = {
  planet: { rahu: 'Rahu', saturn: 'Saturn', jupiter: 'Jupiter' },
  signs: SIGN_EN,
  title: 'When Rahu, Saturn and Jupiter move',
  intro: 'These three stay in one sign of the zodiac for months or years. When one moves on, Thai astrologers say it turns to another part of your life. Here is when, and which part.',
  notice: 'This is a belief, to take or leave. Nobody has to do or pay for anything when a planet moves.',
  cowAlt: 'The cow with stars',
  moves: (planet, sign, back) => (back ? `${planet} steps back into ${sign}` : `${planet} moves into ${sign}`),
  next: 'The next move',
  latest: 'Today',
  at: (time) => `${time}, Thai time`,
  hour: (time) => time,
  count: (n) => (n > 1 ? `in ${n} days` : n === 1 ? 'tomorrow' : n === 0 ? 'today' : n === -1 ? 'yesterday' : `${-n} days ago`),
  backNote: (planet) => `${planet} looks as if it runs backwards for a few months each year, so it can return to a sign it has just left. It moves on again later.`,
  nowTitle: 'Where they are now',
  nowIn: (sign, until) => (until ? `in ${sign} until ${until}` : `in ${sign}`),

  ownTitle: (name) => `What it means for ${name}`,
  ownBasis: (sign) => `Counted from your rising sign (ลัคนา), ${sign}.`,
  signTitle: (sign) => `What it means with ${sign} rising`,
  mark: { good: 'Good', mixed: 'Some of each', care: 'Take care' },
  about: (part, until) => `Now about ${part}${until ? `, until ${until}` : ''}`,
  from: (date, sign) => `From ${date}, in ${sign}`,
  term: (house) => `house ${house} (ภพที่ ${house})`,
  strong: (planet, sign) => `${planet} is strong in ${sign}, which counts in your favour.`,
  careYear: (planet, until) => `Until your birthday on ${until}, ${planet} is also the planet to be careful with in your year of life, so go a little more slowly even with good things.`,
  careYearTwelve: (planet, until) => `Until your birthday on ${until}, ${planet} is the unlucky planet of your year of life. Thai columnists count that as good news when it stands here, so take this one lightly.`,
  luckyYearTwelve: 'It is also the lucky planet of your year of life, so something you lost may come back.',
  near: (minutes, when, sign) => `Check your birth time. ${minutes === 1 ? 'One minute' : `${minutes} minutes`} ${when}, your rising sign would be ${sign} and all of this would change.`,
  seeSign: (sign) => `See it with ${sign} rising`,
  whose: 'Whose, and which rising sign',
  ofPerson: (name) => `${name}’s own`,
  risingPick: 'Rising sign (ลัคนา)',

  noTimeTitle: 'What it means for you',
  noTime: 'This needs your birth time. It gives your rising sign (ลัคนา), the sign that was coming up in the east when you were born, and the parts of your life are counted from there.',
  noPlace: 'This needs your rising sign (ลัคนา), and there isn’t one: either the birth place is missing, or it is so near a pole that some signs never rise there.',
  nobody: 'Add your birth date, time and place to see which part of your life each planet turns to.',
  addTime: 'Add your birth time',
  addBirth: 'Add your birth details',
  pickTitle: 'If you know your rising sign',
  pickText: 'Tap it. This is not the sign of your birth month, which gives a different answer.',

  datesTitle: 'All the dates',
  datesIntro: (year) => `From this year to ${yearIn(year, 'en')}, in Thai time.`,
  noMove: (planet, year, sign, until) => `${planet} doesn’t change sign in ${yearIn(year, 'en')}. It stays in ${sign}${until ? ` until ${until}` : ''}.`,
  noMoveOther: (date) => `If a site says ${date}, it counts the Indian way (Lahiri).`,
  allOf: (planet) => `${planet}: every move`,
  done: 'past',

  whyTitle: 'Why another site may give a different date',
  why: [
    'There are two ways to work out where the planets are, and both are used in Thailand. This page uses the traditional Thai one (สุริยยาตร์), as the Thai news and almanac pages we checked it against do.',
    'Some sites use the Indian one (ลาหิรี, Lahiri), which goes by the planets’ measured places in the sky. Its dates are usually between two days and three weeks apart from these. For Saturn it can be ten months.',
    'Choose one and stay with it. Neither site is broken.',
    'If only the time differs, by 18 minutes, the other site uses Bangkok’s old clock, which ran 18 minutes behind today’s Thai time.',
  ],
  bothTitle: 'The two sets of dates, this year and next',
  bothMove: 'Move',
  bothThai: 'Thai way (this page)',
  bothOther: 'Indian way',
  none: 'no move',

  doTitle: 'If you would like to do something',
  doLines: [
    'For Jupiter, people give to schools or hospitals, or say a prayer 19 times, as 19 is Jupiter’s number.',
    'For Rahu, people say his chant. You can say it at home, with nothing to buy.',
    'The best use of the dates is to plan: put big steps in the good stretches, and check papers and money twice in the others.',
  ],
  toRahuChant: 'The chant for Phra Rahu',
  toRahuTemple: 'A temple known for Phra Rahu',
  sources: 'Where this comes from',

  homeOwn: (part) => `For you it turns to ${part}.`,
  homeNoTime: 'With your birth time, the app can say which part of your life it turns to.',
  homeButton: 'See what it means for you',
}

export const MOVES_WORDS = { en: EN, th: TH }
