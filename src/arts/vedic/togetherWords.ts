// Hindu astrology's words on the Read together card (systems/togetherWords.ts puts them under `vedic`).
import { shortDate, monthYear } from '../../i18n/dates.ts'
import { NAK_PLAIN, PLANET_PLAIN } from './plainTexts.ts'
import { NAKSHATRAS, RASHI, SIGN_EN as VEDIC_SIGN_EN, type Graha } from './vedic.ts'

export interface VedicTogetherWords {
  lagna: (known: boolean) => string
  sign: (s: number) => string
  nak: string
  nakValue: (nak: number, sign: number) => string
  dasha: string
  dashaValue: (maha: Graha, antar: Graha, end: number) => string
  sadeSati: string
  sadeSatiNow: (end: number) => string
  sadeSatiNext: (start: number, end: number) => string
}

const fmtDate = (ms: number) => shortDate(new Date(ms).toISOString().slice(0, 10), 'en')
const fmtMonth = (ms: number) => monthYear(new Date(ms).getUTCFullYear(), new Date(ms).getUTCMonth() + 1, 'en')

export const VEDIC_TOGETHER_EN: VedicTogetherWords = {
  lagna: (known) => (known ? 'How you come across (rising sign, lagna)' : 'Your Moon sign, used because there is no birth time (Chandra lagna)'),
  sign: (s) => `${VEDIC_SIGN_EN[s]} (${RASHI[s]})`,
  nak: 'Your birth star, where the Moon was (nakshatra)',
  nakValue: (n) => `${NAKSHATRAS[n]}: ${NAK_PLAIN[n].split('.')[0]}`,
  dasha: 'Your life chapter now (dasha)',
  dashaValue: (maha, antar, end) => maha === antar ? `${PLANET_PLAIN[maha].short} (${maha}). Its opening part runs until ${fmtDate(end)}` : `${PLANET_PLAIN[maha].short} (${maha}); until ${fmtDate(end)}, also ${PLANET_PLAIN[antar].short} (${antar})`,
  sadeSati: 'Slow, testing years to pace yourself (Sade Sati)',
  sadeSatiNow: (end) => `now, until ${fmtDate(end)}`,
  sadeSatiNext: (start, end) => `not now; next from ${fmtMonth(start)} to ${fmtMonth(end)}`,
}
