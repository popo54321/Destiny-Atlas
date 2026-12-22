// 恵方 (ehō), the lucky direction of a year, which people in Japan face while eating a sushi roll on
// Setsubun (ROADMAP J91). There are only four, and they go by the last digit of the year:
// media.jreast.co.jp/articles/2681 (opened 22 December 2026) gives the table and the degrees.
import type { Both } from '../content.types.ts'
import { b } from './sources.ts'

export interface LuckyDirection {
  /** Degrees clockwise from north. */
  degrees: 75 | 165 | 255 | 345
  name: Both
  /** The same without compass words of three parts. */
  plain: Both
  local: string
}

const ENE: LuckyDirection = { degrees: 75, name: b('east-north-east', 'ทิศตะวันออกค่อนไปทางเหนือ'), plain: b('Face east, then turn a little towards the north.', 'หันไปทางทิศตะวันออก แล้วหมุนไปทางเหนืออีกนิดหน่อย'), local: '東北東' }
const SSE: LuckyDirection = { degrees: 165, name: b('south-south-east', 'ทิศใต้ค่อนไปทางตะวันออก'), plain: b('Face south, then turn a little towards the east.', 'หันไปทางทิศใต้ แล้วหมุนไปทางตะวันออกอีกนิดหน่อย'), local: '南南東' }
const WSW: LuckyDirection = { degrees: 255, name: b('west-south-west', 'ทิศตะวันตกค่อนไปทางใต้'), plain: b('Face west, then turn a little towards the south.', 'หันไปทางทิศตะวันตก แล้วหมุนไปทางใต้อีกนิดหน่อย'), local: '西南西' }
const NNW: LuckyDirection = { degrees: 345, name: b('north-north-west', 'ทิศเหนือค่อนไปทางตะวันตก'), plain: b('Face north, then turn a little towards the west.', 'หันไปทางทิศเหนือ แล้วหมุนไปทางตะวันตกอีกนิดหน่อย'), local: '北北西' }

/** By the last digit of the Western year, 0 to 9. */
const BY_DIGIT: readonly LuckyDirection[] = [WSW, SSE, NNW, SSE, ENE, WSW, SSE, NNW, SSE, ENE]

export const luckyDirection = (year: number): LuckyDirection => BY_DIGIT[((year % 10) + 10) % 10]

/** How far to turn, −180 to 180: to the right when above 0. */
export const turnTo = (heading: number, degrees: number): number => ((((degrees - heading) % 360) + 540) % 360) - 180

/** Close enough to eat: within this many degrees either side. A phone's compass is no finer. */
export const ON_TARGET = 8

export const EHO_SOURCE = { title: '恵方巻の方角', by: 'JREメディア (JR East)', url: 'https://media.jreast.co.jp/articles/2681' }
