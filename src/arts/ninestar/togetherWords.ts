// Nine Star Ki's words on the Read together card (systems/togetherWords.ts puts them under `ninestar`).
import { andList as list } from '../../core/text/index.ts'
import { PALACE_EN, PALACE_JA, STARS, type Palace, type Star } from './ninestar.ts'
import { KEISHA_TEXT, STAR_TEXT } from './texts.ts'

export interface NineStarTogetherWords {
  main: string
  month: string
  /** A star with the character it gives. */
  starValue: (s: Star) => string
  tilt: string
  tiltValue: (p: Palace | null) => string
  dirs: (year: number) => string
  dirsValue: (ps: Palace[]) => string
}

export const NINESTAR_TOGETHER_EN: NineStarTogetherWords = {
  main: 'How others see you (birth-year star, 本命星)',
  month: 'Your inner side (birth-month star, 月命星)',
  starValue: (s) => `${STAR_TEXT[s].nature.split('.')[0]} (${STARS[s].en}, ${STARS[s].ja})`,
  tilt: 'What drives you underneath (傾斜)',
  tiltValue: (p) => (p ? `${KEISHA_TEXT[p].split(': inside you are ')[1].split('.')[0]} (${PALACE_JA[p]})` : 'left out: both your stars are number five, and teachers disagree on that case (五黄)'),
  dirs: (y) => `Good directions for moves and travel in ${y}`,
  dirsValue: (ps) => (ps.length ? list(ps.map((p) => PALACE_EN[p])) : 'none this year; stay close to home for big moves'),
}
