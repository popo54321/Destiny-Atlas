// The English words for two Zi Wei charts read together (couple.ts). The Thai is in coupleWords.th.ts.
// Advice both people can use. Nothing here may tell two people to part, to stay or to put up with things.
import type { PalaceName } from './chart.ts'
import type { CoupleWords } from './coupleWords.types.ts'
import { TH } from './coupleWords.th.ts'
import { PLAIN_AREA, PLAIN_STAR } from './plainTexts.ts'
import { andList } from '../../core/text/index.ts'
import type { Purpose } from '../../match/kinds.ts'

const area = (p: PalaceName) => (p === '命宮' ? 'their own plans' : p === '夫妻' ? 'love' : PLAIN_AREA[p].area)
const ABOUT: Record<Purpose, string> = { love: 'love', business: 'money', coworker: 'work', friend: 'friends', parent: 'parents and children', siblings: 'brothers and sisters' }

const EN: CoupleWords = {
  shared: (stars, purpose) =>
    `Your charts have ${stars.length === 1 ? 'a main star' : `${['', '', 'two', 'three'][stars.length] ?? stars.length} main stars`} in common where they speak of yourselves and of ${ABOUT[purpose]}, so you may understand each other quickly. What you both bring: ${stars.slice(0, 2).map((s) => PLAIN_STAR[s].gift).join('; ')}. Find one thing to do together that uses it.`,
  sharedTerm: (stars) => `shared main stars: ${stars.join(' ')}`,
  sharedFull: (a, b, stars, boxA, boxB) => `${a}'s 命宮 and ${boxA} and ${b}'s 命宮 and ${boxB} share ${stars.length === 1 ? 'the main star' : 'the main stars'} ${andList(stars)}.`,

  lives: 'The ten years each of you is in',
  stretch: ({ from, to }, p, rating) => `${from} to ${to}, mostly about ${area(p)}. ${rating === 'good' ? 'These years look fairly easy.' : 'These years ask for more effort.'}`,
  child: (year) => `still in early childhood. The first ten years start in about ${year}.`,
  bothGood: 'These are good years for plans you share. Agree who does what before you start.',
  bothHard: 'You may both have a lot on your plate, so take one big step at a time, and ask people around you for help early.',
  oneEach: (easier, harder) => `Things may come more easily to ${easier} for now. ${harder} can say what would help, ${easier} can say how much they can take on, and you can look at it again when either stretch ends.`,
  withChild: 'A small child’s years follow the family’s, so plan around what the grown-up has time for.',
  noScore: 'This part is not counted in the score.',

  school: 'How another school reads the two of you',
  flight: {
    祿: (me, o) => `${me} tends to look after ${o} and give freely.`,
    權: (me, o) => `${me} tends to take charge when with ${o}.`,
    科: (me, o) => `${me} tends to admire ${o} and speak well of them.`,
    忌: (me, o) => `${me} tends to hold on to ${o} tightly.`,
  },
  flightTerm: (xs) => xs.map((x) => `${x.from} → ${x.star}化${x.hua} → ${x.to}`).join(', '),
  more: (giver, o) => `In this reading ${giver} is the one who puts more of themselves in. ${giver} can say what they would like in return, and ${o} can ask.`,
  even: 'In this reading you both put in about the same.',
  none: 'It finds nothing passing between your charts here. That is common, and says nothing bad about you.',
  schoolNote: 'Teachers of this school follow the changes each box of a chart sends out. The app’s own reading does not, so this is not counted in the score. Whatever it says, either of you can always say when you need time alone or want to decide something yourself.',
}

export const COUPLE_WORDS = { en: EN, th: TH }
