// Thai astrology's words on the Read together card (systems/togetherWords.ts puts them under `thai`).
import type { ReukGroup } from 'suriyayatra'
import { lowerFirst } from '../../core/text/index.ts'
import { DAY_PLANET_EN, SIGN_EN as THAI_SIGN_EN, type DayPlanet, type YMD } from './thai.ts'
import { fmtDate as thaiDate } from './reading.ts'
import { THAI_COLOUR } from './lucky.ts'
import { SIGN_TEXT, WEEKDAY_TEXT } from './texts.ts'
import { THAI_VIEW } from './plainView.ts'

export interface ThaiTogetherWords {
  born: string
  bornValue: (p: DayPlanet) => string
  rising: string
  moon: string
  /** The rising sign with the manner it gives. */
  risingValue: (s: number) => string
  /** The Moon's sign with what its star group makes you good at. */
  moonValue: (s: number, reuk: ReukGroup) => string
  maha: string
  mahaValue: (p: DayPlanet, start: YMD, end: YMD) => string
  animal: string
  animalValue: (en: string, th: string) => string
}

export const THAI_TOGETHER_EN: ThaiTogetherWords = {
  born: 'The day you were born',
  bornValue: (p) => `${WEEKDAY_TEXT[p].day}, lucky colour ${THAI_COLOUR[p].name.en}`,
  rising: 'How you come across (rising sign, ลัคนา)',
  moon: 'Your feelings and instincts (Moon sign)',
  risingValue: (s) => `${THAI_SIGN_EN[s]}: ${lowerFirst(SIGN_TEXT[s].lagna.split('.')[0])}`,
  moonValue: (s, reuk) => `${THAI_SIGN_EN[s]}, with a feel for ${THAI_VIEW.en.reuk[reuk]}`,
  maha: 'Your life chapter now (มหาทักษา)',
  mahaValue: (p, a, b) => `${thaiDate(a)} to ${thaiDate(b)} (${DAY_PLANET_EN[p]} period)`,
  animal: 'The animal of your birth year',
  animalValue: (en, th) => `${en} (ปี${th})`,
}
