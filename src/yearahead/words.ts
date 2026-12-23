// Every word of the Year ahead page's month and date texts, kept apart from the
// rules in yearAhead.ts. Each row leads with everyday words and keeps the art's
// own terms for a small grey note (Po's plain-words rule, ROADMAP 8e). The
// plain words come from the arts' own plain sets where they exist (PLAIN_LUCK,
// planetPlain, plainTransit, PERIOD_PLAIN) so the page says what Readings says. English is here; Thai is in
// words.th.ts with the same shape. The rules pick one set with pick(YA_WORDS, lang).
import type { Lang } from '../i18n/lang.ts'
import type { YMD } from '../calendar/gooddays/types.ts'
import type { Aspect } from '../arts/western/western.ts'
import { WESTERN_WORDS } from '../arts/western/words.ts'
import { YEAR_LORD_WORDS } from '../arts/western/yearLordWords.ts'
import { NINESTAR_YA_EN } from '../arts/ninestar/yearAheadWords.ts'
import { NUMEROLOGY_YA_EN } from '../arts/numerology/yearAheadWords.ts'
import { THAI_YA_EN } from '../arts/thai/yearAheadWords.ts'
import { VEDIC_YA_EN } from '../arts/vedic/yearAheadWords.ts'
import { ZIWEI_YA_EN } from '../arts/ziwei/yearAheadWords.ts'
import { FLYINGSTARS_YA_EN } from '../arts/flyingstars/yearAheadWords.ts'
import { SAJU_YA_EN } from '../arts/saju/yearAheadWords.ts'
import { TH } from './words.th.ts'
import { andList as list } from '../core/text/index.ts'
import { BAZI_YA_EN } from '../arts/bazi/yearAheadWords.ts'
import type { YaWords } from './words.types.ts'

export type { YaWords } from './words.types.ts'

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const SHORT = MONTHS.map((m) => m.slice(0, 3))
const date = (d: YMD) => `${d.day} ${SHORT[d.month - 1]} ${d.year}`
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`
const pointName = (b: string) => (b === 'Ascendant' ? 'rising sign' : b === 'Midheaven' ? 'Midheaven (career point)' : b)
const hit = (a: Aspect) => `${a.a} ${a.name.toLowerCase()} your ${pointName(a.b)}`

/** What to do in a month a slow planet marks, from what the app says that planet brings (PLAIN_FORCE): when it helps, and when it presses. */
const WESTERN_ADVICE: Record<string, [string, string]> = {
  Jupiter: ['say yes to a chance to learn or grow.', 'take the chance if you like it, but don’t promise more than you can do.'],
  Saturn: ['work steadily on something that takes time.', 'finish what you have promised before you take on more.'],
  Uranus: ['try a new way of doing things.', 'leave room in your plans for surprises, and don’t decide in a hurry.'],
  Neptune: ['give time to ideas and creative work.', 'check the facts before you agree to anything, and give unclear matters more time.'],
  Pluto: ['make a change you have been thinking about.', 'take a big change one step at a time.'],
}

export const EN: YaWords = {
  months: MONTHS,
  date,
  monthLabel: (y, m) => `${MONTHS[m - 1]} ${y}`,
  art: {
    bazi: { name: 'Bazi', how: 'compares each Chinese month with your birth chart (month pillars, 月柱)' },
    vedic: { name: 'Indian', how: 'follows the chapter of life you are in and the shorter stretch inside it, each ruled by a planet (Vimshottari dasha), and where Jupiter and Saturn are now, counted from your Moon (gochar)' },
    western: { name: 'Western', how: 'watches the slow planets, Jupiter to Pluto, as they touch the main points of your birth chart (transits) and, from your birth time and place, names what each birthday year is about' },
    ninestar: { name: 'Nine Star Ki', how: 'looks at which square of the month’s board your own star sits in' },
    ziwei: { name: 'Zi Wei', how: 'finds which part of your life each lunar month is about, and counts its good days and days to take care (流月)' },
    numerology: { name: 'Numerology', how: 'works out a number for each month from your birth date (Personal Month)' },
    thai: { name: 'Thai', how: 'splits each year of your life into eight periods, one for each planet (อนุทักษา), and looks for days when the planets in the sky now set off your birth chart (ดาวจร)' },
    saju: { name: 'Korean', how: 'compares each month and year with what balances your birth chart (월운, 세운), and marks the three careful years that come round every twelve (삼재)' },
    mahabote: { name: 'Burmese', how: 'names one house for each Burmese year, from April to April, by the weekday you were born on. It puts no mark on single months' },
    tibetan: { name: 'Tibetan', how: 'compares the five elements of your birth year with those of each Tibetan year, from one Tibetan New Year to the next. It puts no mark on single months' },
    flyingstars: { name: 'Feng shui', how: 'follows nine stars that change places in a home each month and each year (玄空飛星). It says which part of your home to use more and which to leave alone, for any home' },
  },

  bazi: BAZI_YA_EN,
  vedic: VEDIC_YA_EN,
  western: {
    title: (hits) => `Mostly about your ${list([...new Set(hits.map((a) => WESTERN_WORDS.en.plainPoint[a.b]))])}`,
    text: (hits, more, exact) => `${hits.map((a) => WESTERN_WORDS.en.now.plainTransit(a)).join(' ')}${more > 0 ? ` Plus ${more} smaller ${more === 1 ? 'influence' : 'influences'}.` : ''}${exact.length ? ` You may feel it most around ${list(exact.map((d) => String(d.day)))} ${SHORT[exact[0].month - 1]}.` : ''}`,
    advice: (body, easy) => `What to do: ${WESTERN_ADVICE[body][easy ? 0 : 1]}`,
    term: (hits, more) => `${cap(list(hits.map(hit)))}${more > 0 ? `, plus ${plural(more, 'lighter contact')}` : ''} (transits)`,
    noneTitle: 'A quiet month',
    noneText: 'Nothing big pushes on you from outside, so carry on with your own plans.',
    noneTerm: 'No close slow transits to your personal planets',
    returnTitle: (body) => (body === 'Jupiter' ? 'A new round of growth begins' : 'A time to take stock and grow up'),
    returnText: (body) =>
      body === 'Jupiter'
        ? 'This comes round about every 12 years. Say yes to chances to learn, travel and grow.'
        : 'This comes round about every 29 years. Life asks you to take on adult responsibility in a new way, so let go of what no longer works.',
    returnTerm: (body) => `${body} return: ${body} is back where it was when you were born`,
    lord: YEAR_LORD_WORDS.en,
    birthdayTitle: 'Your birthday',
    birthdayText: (sun) => `A new year of your life starts. A good day to set your aims for the months ahead.${sun && !sun.sameDay ? ` Going by the exact place of the Sun, your year starts on ${date(sun.on)}.` : ''}`,
    birthdayTerm: (sun) => (sun ? `Solar return: the Sun is back where it was when you were born on ${date(sun.on)} at ${sun.time}, Bangkok time` : 'Solar return: about this day the Sun is back where it was when you were born'),
    retroTitle: 'Check messages, travel plans and contracts twice',
    retroText: (until) => `Until ${date(until)}. Mix-ups and delays happen more easily. A good time to review and finish things.`,
    retroTerm: 'Mercury retrograde: Mercury seems to move backwards',
  },
  ninestar: NINESTAR_YA_EN,
  ziwei: ZIWEI_YA_EN,
  numerology: NUMEROLOGY_YA_EN,
  saju: SAJU_YA_EN,
  flyingstars: FLYINGSTARS_YA_EN,
  thai: THAI_YA_EN,
}

export const YA_WORDS: Record<Lang, YaWords> = { en: EN, th: TH }
