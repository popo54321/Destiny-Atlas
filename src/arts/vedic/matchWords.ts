// Hindu astrology's words on the Compatibility page. match/words.ts and match/plainView.ts
// take these fields into their word sets (MatchWords, MatchPlainWords).
import type { MatchTone } from '../../core/tone/index.ts'
import { TARAS } from './panchang.ts'
import { NAKSHATRAS, RASHI, SIGN_EN as V_SIGN_EN, type Graha } from './vedic.ts'

export type KootaId = 'Varna' | 'Vashya' | 'Tara' | 'Yoni' | 'Graha Maitri' | 'Gana' | 'Bhakoot' | 'Nadi'

export const VARNA = ['Kshatriya', 'Vaishya', 'Shudra', 'Brahmin'] as const
const VASHYA = ['Chatushpada', 'Manava', 'Jalachara', 'Vanachara', 'Keeta'] as const
const VASHYA_EN = ['four-footed', 'human', 'water', 'wild', 'insect'] as const
const YONI = ['Horse', 'Elephant', 'Sheep', 'Serpent', 'Dog', 'Cat', 'Rat', 'Cow', 'Buffalo', 'Tiger', 'Deer', 'Monkey', 'Mongoose', 'Lion'] as const
const GANA = ['Deva', 'Manushya', 'Rakshasa'] as const
const GANA_EN = ['divine', 'human', 'fierce'] as const
const NADI = ['Adi', 'Madhya', 'Antya'] as const

/** An old rule that sets the Nadi point aside: one star in two signs, or one sign with two stars. */
export type NadiAside = 'same-star' | 'same-sign' | 'friends' | 'star' | null
/** An old rule that sets the Bhakoot point aside: one planet rules both signs, or the two rulers are friends. */
export type BhakootAside = 'same-lord' | 'friends' | null

/** What the Mars check says when it is not the plain "one has it, the other does not". */
interface MangalWords {
  mangalNone: string
  /** The mark is there but an exception in the old rules sets it aside. */
  mangalAside: (names: string[]) => string
  /** Both have it, and for the second person an exception also applies. */
  mangalBothAside: (has: string, aside: string) => string
}

export interface VedicMatchWords extends MangalWords {
  kootaName: (k: KootaId) => string
  varna: (b: number, g: number) => string
  vashya: (b: number, g: number) => string
  tara: (b: number, g: number) => string
  yoni: (b: number, g: number) => string
  maitri: (b: Graha, g: Graha) => string
  gana: (b: number, g: number) => string
  bhakoot: (n: number) => string
  nadi: (b: number, g: number) => string
  moonStars: (boy: string, nb: number, sb: number, girl: string, ng: number, sg: number) => string
  groomSide: (boy: string) => string
  kootaLine: (name: string, got: string, max: number, text: string) => string
  nadiDosha: (aside: NadiAside) => string
  bhakootDosha: (aside: BhakootAside) => string
  gunaHead: (total: string, level: 'excellent' | MatchTone) => string
  workHead: (got: string) => string
  workNote: string
  kinHead: (got: string) => string
  kinNote: string
  mangalBoth: string
  mangalOne: (has: string, not: string) => string
}

/** The plain words the page shows first, with the art's term kept apart. */
export interface VedicMatchPlainWords extends MangalWords {
  moonStars: string
  groomSide: (boy: string) => string
  koota: Record<KootaId, string>
  kootaLine: (area: string, got: number, max: number, gotText: string) => string
  kootaTerm: (name: string, gotText: string, max: number, detail: string) => string
  kootaDetail: {
    varna: (b: number, g: number) => string
    vashya: (b: number, g: number) => string
    tara: (b: number, g: number) => string
    yoni: (b: number, g: number) => string
    maitri: (b: Graha, g: Graha) => string
    gana: (b: number, g: number) => string
    bhakoot: (n: number) => string
    nadi: (b: number, g: number) => string
  }
  fourChecks: (work: boolean) => string
  fourChecksTerm: string
  nadiDosha: (aside: NadiAside) => string
  bhakootDosha: (aside: BhakootAside) => string
  mangalBoth: string
  mangalOne: (has: string, not: string) => string
  doshaTerm: { nadi: string; bhakoot: string; mangal: string }
}

const NADI_ASIDE: Record<NonNullable<NadiAside>, string> = {
  'same-star': 'Jyotirnibandha sets it aside for one nakshatra in two rashis',
  'same-sign': 'Jyotirnibandha sets it aside for one rashi with two nakshatras',
  friends: 'Muhurta Ganapati sets it aside when the lords of the two Moon signs are friends',
  star: 'Narada Samhita and Piyushdhara both exempt these nakshatras (Rohini, Ardra, Pushya, Shravana, Uttara Bhadrapada)',
}

export const VEDIC_MATCH_EN: VedicMatchWords = {
  kootaName: (k) => k,
  varna: (b, g) => `${VARNA[b]} and ${VARNA[g]}: spiritual outlook`,
  vashya: (b, g) => `${VASHYA[b]} (${VASHYA_EN[b]}) and ${VASHYA[g]} (${VASHYA_EN[g]}): who draws whom`,
  tara: (b, g) => `${TARAS[b].name} and ${TARAS[g].name}: the luck each star brings the other`,
  yoni: (b, g) => `${YONI[b]} and ${YONI[g]}: physical and instinctive match`,
  maitri: (b, g) => `${b} and ${g}, the Moon-sign lords: how your minds get on`,
  gana: (b, g) => `${GANA[b]} (${GANA_EN[b]}) and ${GANA[g]} (${GANA_EN[g]}): temperament`,
  bhakoot: (n) => `Moon signs ${n === 1 ? 'the same' : n === 7 ? 'opposite' : `${Math.min(n, 14 - n)} and ${Math.max(n, 14 - n)} from each other`}: family welfare and money`,
  nadi: (b, g) => `${NADI[b]} and ${NADI[g]}: health and children`,
  moonStars: (boy, nb, sb, girl, ng, sg) => `Moon stars: ${boy} ${NAKSHATRAS[nb]} in ${RASHI[sb]} (${V_SIGN_EN[sb]}), ${girl} ${NAKSHATRAS[ng]} in ${RASHI[sg]} (${V_SIGN_EN[sg]}).`,
  groomSide: (boy) => `The kootas are written for a bride and groom; ${boy} is read on the groom's side here.`,
  kootaLine: (name, got, max, text) => `${name} ${got} of ${max}: ${text}.`,
  nadiDosha: (x) => `Nadi dosha: both Moons share one nadi. ${x ? `The points stay as they are, but ${NADI_ASIDE[x]}, as here.` : 'None of the exceptions used here (Jyotirnibandha, Muhurta Ganapati, and the stars that both Narada Samhita and Piyushdhara exempt) fits this pair; other texts list more.'}`,
  bhakootDosha: (x) => `Bhakoot dosha: the Moon signs sit at a hard distance. ${x ? `The points stay as they are, but it is counted as cancelled because ${x === 'same-lord' ? 'one planet rules both Moon signs' : 'the lords of the two Moon signs are friends'}.` : 'The usual exception (one lord for both Moon signs, or lords who are friends) does not fit this pair.'}`,
  gunaHead: (total, level) => `${total} of 36 gunas: ${{ excellent: 'very good', good: 'good', mixed: 'mixed', hard: 'needs care' }[level]}`,
  workHead: (got) => `${got} of 21 on the working kootas`,
  workNote: 'Ashtakoota is made for marriage. For a working match, astrologers look mainly at Tara (luck), Graha Maitri (how minds get on), Gana (temperament) and Bhakoot (money together).',
  kinHead: (got) => `${got} of 21 on the kootas for goodwill and temperament`,
  kinNote: 'Ashtakoota is made for marriage. For family and friends, astrologers look mainly at Tara (luck), Graha Maitri (how minds get on), Gana (temperament) and Bhakoot (how you prosper together).',
  mangalBoth: 'Both have Mangal (Mars) dosha, so tradition says it cancels out between you.',
  mangalNone: 'Neither has Mangal (Mars) dosha, so there is nothing to weigh here.',
  mangalAside: (names) => `${names.join(' and ')} ${names.length > 1 ? 'have' : 'has'} Mars in a Mangal dosha house, but an exception in the texts cancels it.`,
  mangalBothAside: (has, aside) => `Both have Mars in a Mangal dosha house, and for ${aside} an exception also cancels it, so the usual warning for ${has} is softened.`,
  mangalOne: (has, not) => `${has} has Mangal (Mars) dosha and ${not} does not: the usual warning before marriage. Many astrologers ask for remedies or look for cancellations.`,
}

export const VEDIC_MATCH_PLAIN_EN: VedicMatchPlainWords = {
  groomSide: (boy) => `The old rules are written for a bride and groom, so ${boy} is read on the groom's side here.`,
  moonStars: 'The Indian match compares your two Moons at birth: the star and the sign each one was in.',
  koota: {
    Varna: 'Outlook and values',
    Vashya: 'Who draws whom',
    Tara: 'The luck you bring each other',
    Yoni: 'Physical and instinctive match',
    'Graha Maitri': 'How your minds get on',
    Gana: 'Temperament',
    Bhakoot: 'Family life and money together',
    Nadi: 'Health and children',
  },
  kootaLine: (area, got, max, gotText) => `${area}: ${got >= max * 0.75 ? 'good' : got <= max * 0.25 ? 'needs care' : 'mixed'} (${gotText} of ${max}).`,
  kootaTerm: (name, gotText, max, detail) => `${name} ${gotText}/${max}: ${detail}`,
  kootaDetail: {
    varna: (b, g) => `${VARNA[b]} + ${VARNA[g]}`,
    vashya: (b, g) => `${VASHYA[b]} + ${VASHYA[g]}`,
    tara: (b, g) => `${TARAS[b].name} + ${TARAS[g].name}`,
    yoni: (b, g) => `${YONI[b]} + ${YONI[g]}`,
    maitri: (b, g) => `${b} + ${g}, the Moon-sign lords`,
    gana: (b, g) => `${GANA[b]} + ${GANA[g]}`,
    bhakoot: (n) => `Moon signs ${n === 1 ? 'the same' : n === 7 ? 'opposite' : `${Math.min(n, 14 - n)}/${Math.max(n, 14 - n)} apart`}`,
    nadi: (b, g) => `${NADI[b]} + ${NADI[g]}`,
  },
  fourChecks: (work) =>
    work
      ? 'The Indian match is made for marriage. For people who work together, only four of its eight checks count: luck, how your minds get on, temperament and money together.'
      : 'The Indian match is made for marriage. For family and friends, only four of its eight checks count: luck, how your minds get on, temperament and how you prosper together.',
  fourChecksTerm: 'Ashtakoota: Tara, Graha Maitri, Gana, Bhakoot',
  nadiDosha: (x) =>
    x
      ? `Your two Moons fall in the same group, so this check scores 0. An old rule sets it aside for you: ${{ 'same-star': 'you share a birth star but not a Moon sign', 'same-sign': 'you share a Moon sign but not a birth star', friends: 'the planets that rule your two Moon signs are friends', star: 'two old lists leave out the birth stars you both have' }[x]}. The score stays as counted; you needn't worry about it.`
      : 'Your two Moons fall in the same group, so this check scores 0. The old rules link it to health and children. It says nothing about your actual health, and some texts have more exceptions that an astrologer can look up.',
  bhakootDosha: (x) =>
    x
      ? `Your Moon signs sit at an awkward distance, so this check scores 0. An old rule sets it aside for you: ${x === 'same-lord' ? 'the same planet rules both signs' : 'the planets that rule your two signs are friends'}. The score stays as counted; you needn't worry about it.`
      : 'Your Moon signs sit at an awkward distance, so this check scores 0. The old rules link it to strain over family life and money, and the usual exceptions do not fit the two of you.',
  mangalBoth: 'You both have the Mars mark that the old rules check before marriage, so it cancels out between you.',
  mangalNone: 'Neither of you has the Mars mark that the old rules check before marriage, so there is nothing to watch here.',
  mangalAside: (names) => `${names.join(' and ')} ${names.length > 1 ? 'have' : 'has'} the Mars mark that the old rules check before marriage, but the same rules make an exception for how Mars sits there. It doesn't count against you.`,
  mangalBothAside: (has, aside) => `You both have the Mars mark that the old rules check before marriage, and for ${aside} the rules also make an exception. That softens the usual warning for ${has}.`,
  mangalOne: (has, not) => `${has} has the Mars mark that the old rules check before marriage, and ${not} does not. One of you may decide fast while the other needs time, so agree early on how you’ll argue. Many people with the mark have happy marriages, and astrologers differ on what cancels it.`,
  doshaTerm: { nadi: 'Nadi dosha', bhakoot: 'Bhakoot dosha', mangal: 'Mangal dosha' },
}
