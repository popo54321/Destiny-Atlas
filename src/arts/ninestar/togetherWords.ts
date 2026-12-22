// Nine Star Ki's words on the Read together card (systems/togetherWords.ts puts them under `ninestar`).
import { andList as list } from '../../core/text/index.ts'
import { PALACE_EN, PALACE_JA, STARS, type Palace, type Star } from './ninestar.ts'

export interface NineStarTogetherWords {
  main: string
  month: string
  star: (s: Star) => string
  tilt: string
  tiltValue: (p: Palace | null) => string
  dirs: (year: number) => string
  dirsValue: (ps: Palace[]) => string
}

export const NINESTAR_TOGETHER_EN: NineStarTogetherWords = {
  main: 'Your birth-year star (本命星)',
  month: 'Your birth-month star (月命星)',
  star: (s) => `${STARS[s].en} (${STARS[s].ja})`,
  tilt: 'Your hidden side points (傾斜)',
  tiltValue: (p) => (p ? `${PALACE_EN[p]} (${PALACE_JA[p]})` : 'none, because both stars are 5 Yellow (五黄)'),
  dirs: (y) => `Good directions for moves and travel in ${y}`,
  dirsValue: (ps) => (ps.length ? list(ps.map((p) => PALACE_EN[p])) : 'none this year; stay close to home for big moves'),
}
