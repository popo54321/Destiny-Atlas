// Flying Stars feng shui's words on the Read together card (systems/togetherWords.ts puts them
// under `flyingstars`).
import { andList } from '../../core/text/index.ts'
import type { MansionStar, Palace, Star } from './flyingstars.ts'
import { KUA_TEXT, MANSION_TEXT, PALACE_EN } from './texts.ts'

export interface FlyingStarsTogetherWords {
  gua: string
  guaValue: (kua: Star, group: 'East' | 'West') => string
  good: string
  avoid: string
  /** The good directions, each with what it is for. */
  goodValue: (xs: { dir: Palace; m: MansionStar }[]) => string
  /** The directions to avoid, mildest first, naming the worst. */
  avoidValue: (xs: { dir: Palace; m: MansionStar }[]) => string
  home: string
  /** A home that was added: which way its front faces, with the compass names of back and front. */
  homeValue: (front: Palace, term: string) => string
  noHome: string
}

/** What each good direction is for. */
const USE: Partial<Record<MansionStar, string>> = {
  shengQi: 'money and getting ahead',
  tianYi: 'health',
  yanNian: 'love and getting on with people',
  fuWei: 'calm, study and sleep',
}

export const FLYINGSTARS_TOGETHER_EN: FlyingStarsTogetherWords = {
  gua: 'Your direction number (Gua, 命卦)',
  guaValue: (kua, group) => `${kua} (${KUA_TEXT[kua].trigram}, ${group} group)`,
  good: 'Good ways to face at your desk, or to point the head of your bed',
  avoid: 'Ways to avoid facing or sleeping',
  goodValue: (xs) => xs.map(({ dir, m }) => `${PALACE_EN[dir]} for ${USE[m]} (${MANSION_TEXT[m].zh})`).join('; '),
  avoidValue: (xs) => {
    const last = xs[xs.length - 1]
    return `${andList(xs.map((x) => PALACE_EN[x.dir]))}; ${PALACE_EN[last.dir]} most of all (${MANSION_TEXT[last.m].zh})`
  },
  home: 'Your home',
  homeValue: (front, term) => `front facing ${PALACE_EN[front]} (${term}). Open the full reading to see which rooms suit what`,
  noHome: 'Not added yet. Open the full feng shui reading and add it to see which rooms suit what.',
}
