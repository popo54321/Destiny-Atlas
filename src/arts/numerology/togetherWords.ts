// Numerology's words on the Read together card (systems/togetherWords.ts puts them under `numerology`).
import { CHEIRO_SINGLE } from './texts.ts'
import { PLAIN_TABLES } from './plainTexts.ts'

export interface NumerologyTogetherWords {
  lifePath: string
  expression: string
  birthday: string
  year: (y: number) => string
  cheiro: string
  /** A number as numLabel writes it ("15/6", "11/2" or "8"), said in words. */
  number: (label: string) => string
  /** The number with its theme in a word or two. */
  themed: (label: string, single: number) => string
  yearValue: (label: string, single: number) => string
  cheiroValue: (n: number) => string
}

const number = (label: string) => {
  const [a, b] = label.split('/')
  if (!b) return a
  return ['11', '22', '33'].includes(a) ? `${a} (a special double number, also read as ${b})` : `${b} (added up from ${a})`
}

export const NUMEROLOGY_TOGETHER_EN: NumerologyTogetherWords = {
  lifePath: 'Your main number, from your birth date (Life Path)',
  expression: 'Your talents, from your name (Expression)',
  birthday: 'A natural gift, from the day of the month (Birthday number)',
  year: (y) => `What ${y} is like for you (Personal Year)`,
  cheiro: 'Your planet in an older number system (Cheiro)',
  number,
  themed: (label, s) => `${number(label)}: ${PLAIN_TABLES.shortTheme[s]}`,
  yearValue: (label, s) => `${number(label)}: ${PLAIN_TABLES.year[s].gist}`,
  cheiroValue: (n) => `${CHEIRO_SINGLE[n].split(':')[0]}, number ${n}: ${PLAIN_TABLES.old[n]}`,
}
