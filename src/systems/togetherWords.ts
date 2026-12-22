// Words for "Read together": the fact labels, values and the notes on where the
// arts in a group meet. The rules (which note applies, agree or differ) stay in
// together.ts; these only turn the facts into sentences. English is EN here,
// Thai is TH in togetherWords.th.ts, and TOGETHER_WORDS holds both.
import type { Point } from '../astro/ephemeris.ts'
import type { Lang } from '../i18n/lang.ts'
import type { Palace } from '../arts/flyingstars/flyingstars.ts'
import { PALACE_EN } from '../arts/flyingstars/texts.ts'
import { FLYINGSTARS_TOGETHER_EN } from '../arts/flyingstars/togetherWords.ts'
import { NINESTAR_TOGETHER_EN } from '../arts/ninestar/togetherWords.ts'
import { NUMEROLOGY_TOGETHER_EN } from '../arts/numerology/togetherWords.ts'
import { elKo } from '../arts/saju/korean.ts'
import { SAJU_TOGETHER_EN } from '../arts/saju/togetherWords.ts'
import { SIGN_EN as THAI_SIGN_EN } from '../arts/thai/thai.ts'
import { THAI_TOGETHER_EN } from '../arts/thai/togetherWords.ts'
import { SIGN_EN as VEDIC_SIGN_EN } from '../arts/vedic/vedic.ts'
import { VEDIC_TOGETHER_EN } from '../arts/vedic/togetherWords.ts'
import { BAZI_TOGETHER_EN, STRETCH_EN } from '../arts/bazi/togetherWords.ts'
import { ZIWEI_TOGETHER_EN, zwStars } from '../arts/ziwei/togetherWords.ts'
import { MAIN_STAR_TEXT } from '../arts/ziwei/texts.ts'
import type { MainStar } from '../arts/ziwei/stars.ts'
import { HOUSE_TEXT, SIGN_TEXT } from '../arts/western/texts.ts'
import { PLAIN_POINT } from '../arts/western/plainTexts.ts'
import { VERDICT_PLAIN } from '../arts/saju/plainTexts.ts'
import { PLAIN_AREA } from '../arts/ziwei/plainTexts.ts'
import { TH } from './togetherWords.th.ts'
import { andList as list } from '../core/text/index.ts'
import type { DirEl, TogetherWords } from './togetherWords.types.ts'

export type { DirEl, WesternLink, TogetherWords } from './togetherWords.types.ts'

const dirName = (p: Palace) => PALACE_EN[p]
const describe = (ds: DirEl[]) => list(ds.map((d) => `${dirName(d.p)} (${d.e})`))
/** "the Sun" and "the Moon" inside a sentence; the other planets as they are. */
const inText = (p: string) => (p === 'Sun' || p === 'Moon' ? `the ${p}` : p)
/** Cheiro's planets for the single numbers. */
const CHEIRO_PLANET: Record<number, string> = { 1: 'Sun', 2: 'Moon', 3: 'Jupiter', 4: 'Uranus', 5: 'Mercury', 6: 'Venus', 7: 'Neptune', 8: 'Saturn', 9: 'Mars' }

const EN: TogetherWords = {
  list,
  couldNot: (msg) => `Could not summarise: ${msg}`,
  bazi: BAZI_TOGETHER_EN,
  ziwei: ZIWEI_TOGETHER_EN,
  flyingstars: FLYINGSTARS_TOGETHER_EN,
  ninestar: NINESTAR_TOGETHER_EN,
  saju: SAJU_TOGETHER_EN,
  thai: THAI_TOGETHER_EN,
  vedic: VEDIC_TOGETHER_EN,
  western: {
    sun: 'Who you are at heart (star sign, the Sun)',
    moon: 'What you feel and need (Moon sign)',
    rising: 'How you come across at first (rising sign)',
    ruler: 'The planet that leads your chart (chart ruler)',
    strongest: 'Your strongest element',
    sign: (s) => s,
    moonValue: (ss) => ss.join(' or '),
    risingValue: (s) => `${s}: ${list(SIGN_TEXT[s].keywords.split(', '))}`,
    rulerValue: (p) => `${inText(p)}, which stands for your ${PLAIN_POINT[p]}`,
    element: (e) => e,
  },
  numerology: NUMEROLOGY_TOGETHER_EN,
  notes: {
    dirAgreeTitle: 'Bazi and feng shui agree on your directions',
    dirAgree: (o) =>
      `The elements that help you in Bazi belong to the ${describe(o.meet)}. Feng shui counts these as good directions for you too. Face them when you work, or point the head of your bed that way.`,
    dirPartlyTitle: 'Bazi and feng shui agree on some directions',
    dirPartly: (o) =>
      `Both arts like the ${describe(o.meet)} for you. They differ on the ${describe(o.clash)}: a helpful element lives there, but feng shui tells you not to face or sleep that way. Use the ones they share first.`,
    dirDifferTitle: 'Bazi and feng shui differ on your directions',
    dirDiffer: (o) =>
      `The elements that help you in Bazi belong to the ${describe(o.clash)}, but feng shui tells you not to face or sleep that way. Its good directions for you are ${list(o.good.map(dirName))}. Many teachers use the feng shui directions for facing and sleeping, and bring in the helpful elements through colours, materials, work and surroundings.`,
    trigramTitle: 'Your direction number and your elements',
    trigram: (o) =>
      `In feng shui your direction number, ${o.kua} (Gua), belongs to ${o.el}. In Bazi, ${o.el} ${o.state === 'useful' ? 'is one of the elements that help you, so your direction for calm and sleep (伏位) suits you doubly' : o.state === 'unhelpful' ? 'is an element you already have enough of, so choose your other good directions before the one for calm and sleep (伏位)' : 'neither helps nor harms you'}.`,
    lifeStarsTitle: 'Your Zi Wei stars and your elements',
    lifeStars: (o) => {
      const names = (xs: MainStar[]) => list(xs.map((st) => `the ${MAIN_STAR_TEXT[st].en}`))
      const { good, bad } = o
      return [
        `In Zi Wei, ${list(o.all.map((st) => `the ${MAIN_STAR_TEXT[st].en} (${st}, ${MAIN_STAR_TEXT[st].element})`))} ${o.all.length > 1 ? 'describe' : 'describes'} who you are.`,
        good.length ? `Bazi says the element of ${names(good)} helps you, so this side of you works in your favour.` : '',
        bad.length ? `Bazi says you have enough of the element of ${names(bad)}, so go easy on that side of you.` : '',
      ].filter(Boolean).join(' ')
    },
    stageTitle: 'These ten years, seen two ways',
    stage: (o) =>
      `Bazi says how easy the years are: ${o.start} to ${o.end} ${{ favourable: 'should go your way', mixed: 'are mixed', challenging: 'take extra effort' }[o.verdict]} (${o.gz}). Zi Wei says what they are about: ${PLAIN_AREA[o.palace].area} (${o.palace}, ${zwStars(o.m)}).${o.ji ? ` This year, take a little more care with ${PLAIN_AREA[o.ji].area} (化忌 in ${o.ji}).` : ''}`,
    elementTitle: 'Your element in Nine Star Ki and in Bazi',
    element: (o) =>
      `Nine Star Ki gives you ${o.nsEl}, from your birth year (${o.ja}). Chinese Bazi gives you ${o.dm}, from your birth day (${o.stem}). ${o.nsEl === o.dm ? 'Both arts give you the same element, so its qualities are strong in you.' : 'Nine Star Ki speaks of the side others see and Bazi of your inner self, so both elements show in you.'}`,
    nsDirsTitle: (y) => `Good directions in ${y}`,
    nsDirs: (o) =>
      o.both.length
        ? `Nine Star Ki’s good directions for travel and moves this year include the ${list(o.both.map(dirName))}. Chinese feng shui counts ${o.both.length > 1 ? 'these' : 'this'} as good for you too, so a trip or a move that way has both arts on its side.`
        : 'Nine Star Ki’s good directions this year are not the same as your feng shui directions. Use Nine Star Ki’s for travel and moves this year, and the feng shui ones for the way you face and sleep, all your life.',
    sajuTitle: 'Which element helps you, in Korea and in China',
    saju: (o) =>
      `Korean Saju and Chinese Bazi read the same birth chart. Saju says ${o.yongsin} helps you most (용신 ${elKo(o.yongsin)}). Bazi says ${list(o.fav)}. ${o.agree ? 'The two agree.' : 'They differ because Saju puts heat and cold first when a winter chart has almost no fire, or a summer chart almost no water. Both views are classical.'}`,
    sajuLuckTitle: 'These ten years, in Korea and in China',
    sajuLuck: (o) =>
      `Saju calls these years ${VERDICT_PLAIN[o.verdictKo]} for you (${o.gzKo}). For Bazi the same stretch ${o.verdict === 'mixed' ? 'is mixed' : STRETCH_EN[o.verdict]} (${o.gz}). ${o.verdictKo === o.verdict ? 'They agree.' : 'They differ because Saju measures the years against the element that helps you most.'}`,
    risingTitle: 'Your rising sign in two arts',
    rising: (o) =>
      o.thai === o.vedic
        ? `Your rising sign, which shows how you come across, is ${THAI_SIGN_EN[o.thai]} in both Thai astrology (ลัคนา) and Vedic astrology (lagna).`
        : `Your rising sign, which shows how you come across, is ${THAI_SIGN_EN[o.thai]} in Thai astrology (ลัคนา) and ${VEDIC_SIGN_EN[o.vedic]} in Vedic astrology (lagna). The two arts place the stars a few degrees apart, which matters when you were born near the edge of a sign.`,
    moonTitle: 'Your Moon sign in two arts',
    moon: (o) =>
      o.thai === o.vedic
        ? `Your Moon sign, which shows your feelings, is ${THAI_SIGN_EN[o.thai]} in both Thai and Vedic astrology, so both read your feelings the same way.`
        : `Your Moon sign, which shows your feelings, is ${THAI_SIGN_EN[o.thai]} in Thai astrology and ${VEDIC_SIGN_EN[o.vedic]} in Vedic astrology.`,
    westernTitle: (o) => `Your ${o.what === 'lifePath' ? 'main number' : 'birth number'} ${o.single} and ${inText(o.planet)}`,
    western: (o) => {
      const links = o.links.map((l) =>
        l.kind === 'sun' ? `it rules your star sign, ${l.sign}` : l.kind === 'ruler' ? 'it leads your whole chart' : `it is strong where it stands, in ${l.sign}`,
      )
      return `Numerology links the number ${o.single} to ${inText(o.planet)}. ${links.length ? `Your birth chart backs this up: ${list(links)}.` : ''}${o.house ? ` In your chart ${inText(o.planet)} sits in the part about ${HOUSE_TEXT[o.house - 1]}, so expect the number to show most there${o.dignity === 'detriment' || o.dignity === 'fall' ? ', though with some effort' : ''}.` : o.links.length ? '' : ` In your chart ${inText(o.planet)} is in ${o.sign}${o.dignity === 'detriment' || o.dignity === 'fall' ? ', where its gifts take some effort' : ''}.`}`.replace(/ {2,}/g, ' ')
    },
  },
}

/** Cheiro's planet for a single number, as a Point the western word sets know. */
export const cheiroPlanet = (n: number) => CHEIRO_PLANET[n] as Point

export const TOGETHER_WORDS: Record<Lang, TogetherWords> = { en: EN, th: TH }
