// The words around the sixty portraits, and the marker stars told both ways (ROADMAP J87). The stars'
// gift, watch-out and use follow the table in docs/world-2026/core/korean.md, rule 7. The Thai is in
// dayWords.th.ts.
import { andList } from '../../core/text/index.ts'
import { BRANCH_INFO } from '../../core/ganzhi/index.ts'
import { godKo, stageKo } from './korean.ts'
import { MONTH_NAMES } from './texts.ts'
import { dayNameEn, PORTRAITS_EN } from './portraits.ts'
import { DAY_TH } from './dayWords.th.ts'
import type { DayWords, StarPlace } from './dayWords.types.ts'

const PLACE: Record<StarPlace, string> = { strong: 'You feel this one strongly.', work: 'It shows most at work.', light: 'In your chart it is a light touch.' }
const two = (n: number) => String(n).padStart(2, '0')

export const DAY_EN: DayWords = {
  name: dayNameEn,
  title: 'Your birth day',
  plainTitle: (o) => `Your birth day: ${o.name}, the ${o.element.toLowerCase()} ${BRANCH_INFO[o.branch].animal.toLowerCase()}`,
  portraits: PORTRAITS_EN,
  portrait: (p) => [p.see, p.home, `Your gift is ${p.gift}. Watch for ${p.watch}. ${p.tryIt}`],
  note: (o) => `“${o.name}” (${o.hangul}) is the Korean name of the day you were born, one of sixty that take turns. A Korean reading starts here.`,
  moved: (o) => `Korea counts the birth time its own way: yours comes to ${two(o.hour)}:${two(o.minute)} on ${o.day} ${MONTH_NAMES[o.month - 1]}, so that is the day you read.`,
  noTime: 'If you were born close to midnight, your day may be the one before or after. Add your birth time to be sure.',
  detail: {
    p1: (o) => `Your 일주 (日柱, day pillar) is ${o.gz}, number ${o.number} of the sixty. Korean readers begin with this pair (일주론): the top sign is you, and the bottom sign is your seat, which speaks of home and partner.`,
    seat: (o) => `In the seat: the main hidden stem of ${o.branch} is ${o.stem}, your ${godKo(o.god)}, which suggests ${o.text}.`,
    stage: (o) => `Life stage: your 일간 is at ${stageKo(o.stage)} here: ${o.text}.`,
    stars: (names) => (names.length ? `Stars that come with this pair: ${andList(names)}.` : 'No star comes with this pair by itself.'),
    source: 'The portrait above is written for this app from these facts. The picture is the top sign seen on the bottom sign.',
  },
  stars: {
    천을귀인: { name: 'helper star', gift: 'people tend to turn up when you need them', watch: 'trying to manage alone', use: 'asking for help and working with others' },
    문창귀인: { name: 'study star', gift: 'you learn quickly and have a way with words', watch: 'relying on last-minute reading', use: 'exams, writing and teaching' },
    연살: { name: 'charm star', gift: 'people notice you', watch: 'attention you didn’t ask for', use: 'selling, performing or making content' },
    역마살: { name: 'travel star', gift: 'you do well on the move', watch: 'tiring yourself out', use: 'travel, trade or work abroad' },
    화개살: { name: 'artist’s star', gift: 'you have depth, with a feeling for art and faith', watch: 'shutting people out', use: 'study, art or writing' },
    홍염살: { name: 'warm-charm star', gift: 'you are tender and romantic', watch: 'giving mixed signals', use: 'work that puts you with people' },
    현침살: { name: 'needle star', gift: 'you are precise', watch: 'sharp words', use: 'fine handwork, medicine or design' },
    괴강살: { name: 'commander star', gift: 'you lead, and you find odd solutions that work', watch: 'all-or-nothing choices', use: 'running things' },
    양인살: { name: 'blade star', gift: 'you have courage', watch: 'pushing too hard', use: 'work that needs quick decisions' },
    백호살: { name: 'tiger star', gift: 'you have drive and focus', watch: 'rushing', use: 'demanding, exact work' },
    귀문관살: { name: 'sensitive star', gift: 'you have a quick mind and strong hunches', watch: 'overthinking', use: 'research, art or listening to people' },
    원진살: { name: 'rub-the-wrong-way star', gift: 'you can tell at once what is wrong', watch: 'holding a grudge', use: 'fixing problems' },
  },
  star: (s, at) => `You have the ${s.name}: ${s.gift}. Use it for ${s.use}, and watch for ${s.watch}. ${PLACE[at]}`,
  moreStars: (xs) => `You also have ${andList(xs.map((s) => (xs.length > 2 ? `the ${s.name}` : `the ${s.name} (${s.gift})`)))}.`,
}

export const DAY_WORDS = { en: DAY_EN, th: DAY_TH }
