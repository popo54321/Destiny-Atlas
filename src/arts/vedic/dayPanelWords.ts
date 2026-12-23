// The words of the Indian calendar's day panel (DayDetail.tsx), in both languages.
import { NAKSHATRA_TH } from 'suriyayatra'
import { SIGN_TH, cap, ordinal } from '../../core/text/index.ts'
import type { YMD } from '../../core/time/index.ts'
import { MONTHS_EN, SHORT_DAYS_EN, longDate, yearIn } from '../../i18n/dates.ts'
import type { Lang } from '../../i18n/lang.ts'
import { thaiList } from '../../i18n/thai.ts'
import { LUNAR_MONTHS, TARAS, type PersonalPart, type Special } from './panchang.ts'
import { KARANA_GLOSS, SPECIAL_TEXT, YOGA_GLOSS } from './texts.ts'
import { KARANA_GLOSS_TH, KARANA_NAME_TH, LUNAR_MONTH_TH, SPECIAL_NAME_TH, SPECIAL_TH, TARA_TH, VARA_TH, YOGA_GLOSS_TH, YOGA_NAME_TH, tithiNameTh } from './texts.th.ts'
import { NAKSHATRAS, RASHI, SIGN_EN, VARA, YOGAS, karanaName, nakLord, tithiName } from './vedic.ts'

/** A name in bold, and what follows it. */
type Bold = [string, string]
interface DayPanelWords {
  heading: (d: YMD, weekday: number) => string
  /** A clock time, on the day or on the next. */
  time: (hhmm: string, nextDay: boolean) => string
  until: (time: string) => string
  then: string
  good: string
  avoid: string
  mild: string
  cautions: (xs: string[]) => string
  special: (s: Special) => Bold
  tara: (tara: number) => string
  term: (p: PersonalPart) => string
  /** The weekday and the lunar month: the words before the month's name, the name, and the words after it. */
  month: (weekday: number, month: number, adhika: boolean) => [string, string, string]
  /** The month in the northern count, when it is another: what stands before, the name, and after. */
  north: (month: number) => [string, string, string]
  monthEnd: string
  others: (yamaganda: string, gulika: string) => string
  /** The four limbs' names, and each limb in words. */
  tithi: { name: Bold; of: (t: number) => string }
  nakshatra: { name: Bold; of: (n: number) => string }
  yoga: { name: Bold; of: (y: number) => string }
  karana: { name: Bold; of: (k: number) => string; gloss: (k: number) => string }
  moon: (sign: number, next: { sign: number; at: string } | null) => Bold
  sun: (sign: number, next: { sign: number; at: string } | null) => Bold
}

const EN: DayPanelWords = {
  heading: (d, wd) => `${d.day} ${MONTHS_EN[d.month - 1]} ${yearIn(d.year, 'en')}, ${SHORT_DAYS_EN[wd]}`,
  time: (t, next) => `${t}${next ? ' (next day)' : ''}`,
  until: (t) => ` until ${t}`,
  then: ', then ',
  good: 'a good day to begin new things.',
  avoid: 'avoid starting important things today.',
  mild: 'a mild caution for new starts.',
  cautions: (xs) => `At sunrise: ${xs.join(', ')}`,
  special: (s) => [s, `${SPECIAL_TEXT[s]}.`],
  tara: (t) => `${cap(TARAS[t].text)}.`,
  term: (p) => `${ordinal(p.tara + 1)} tara ${TARAS[p.tara].name} (${TARAS[p.tara].en}); Moon ${p.houses.map(ordinal).join(', then ')} from your Moon sign, ${p.cb.label}`,
  month: (wd, m, adhika) => [`${VARA[wd]}. Lunar month `, `${adhika ? 'Adhika ' : ''}${LUNAR_MONTHS[m]}`, ' (amanta, the South and West Indian count)'],
  north: (m) => ['; ', LUNAR_MONTHS[m], ' in the purnimanta count used in the North'],
  monthEnd: '.',
  others: (y, g) => `Yamaganda ${y} · Gulika ${g} (two more stretches some people avoid)`,
  tithi: { name: ['Tithi', ' (lunar day)'], of: (t) => `${t <= 15 ? 'Shukla' : 'Krishna'} ${tithiName(t)}` },
  nakshatra: { name: ['Nakshatra', ' (the Moon’s star)'], of: (n) => `${NAKSHATRAS[n]} (lord ${nakLord(n)})` },
  yoga: { name: ['Yoga', ''], of: (y) => `${YOGAS[y]} (${YOGA_GLOSS[y]})` },
  karana: { name: ['Karana', ' (half a lunar day)'], of: karanaName, gloss: (k) => KARANA_GLOSS[karanaName(k)] },
  moon: (s, next) => ['Moon', ` in ${RASHI[s]} (${SIGN_EN[s]})${next ? `, entering ${RASHI[next.sign]} at ${next.at}` : ''}`],
  sun: (s, next) => ['Sun', ` in ${RASHI[s]}${next ? `, entering ${RASHI[next.sign]} at ${next.at} (${RASHI[next.sign]} Sankranti)` : ''}`],
}

const GRAHA_TH = { Sun: 'อาทิตย์', Moon: 'จันทร์', Mars: 'อังคาร', Mercury: 'พุธ', Jupiter: 'พฤหัสบดี', Venus: 'ศุกร์', Saturn: 'เสาร์', Rahu: 'ราหู', Ketu: 'เกตุ' } as const
/** Thai for the sunrise cautions panchang.ts gives in English. */
const CAUTION_TH: Record<string, string> = {
  'Rikta (empty) tithi': 'ดิถีริกตา (ดิถีว่าง)',
  'Amavasya, the new moon': 'วันดับ (อมาวสยา)',
  'inauspicious yoga': 'โยคไม่ดี',
  'Vishti (Bhadra) karana': 'กรณวิษฏิ (ภัทรา)',
}
/** Chandra Bala in Thai, from the house the day's Moon is in. */
const chandraTh = (cb: PersonalPart['cb']) =>
  cb.house === 8 ? 'จันทราษฏมะ (ดวงจันทร์อยู่ราศีที่ 8) เป็นวันที่อ่อนไหวที่สุดของเดือน' : cb.good ? 'ดวงจันทร์มีกำลัง' : cb.good === false ? 'ดวงจันทร์อ่อนกำลัง' : 'ดวงจันทร์มีกำลังพอใช้'
/** "ขึ้น 4 ค่ำ" or "แรม 15 ค่ำ": the Thai way to name a lunar day. */
const tithiDay = (t: number) => `${t <= 15 ? 'ขึ้น' : 'แรม'} ${((t - 1) % 15) + 1} ค่ำ`

const TH: DayPanelWords = {
  heading: (d) => longDate(d, 'th'),
  time: (t, next) => `${t} น.${next ? ' (วันถัดไป)' : ''}`,
  until: (t) => ` ถึง ${t}`,
  then: ' แล้วเป็น',
  good: 'วันดี เหมาะจะเริ่มเรื่องใหม่',
  avoid: 'วันนี้ไม่ควรเริ่มเรื่องสำคัญ',
  mild: 'ถ้าจะเริ่มเรื่องใหม่ให้ระวังหน่อย',
  cautions: (xs) => `ตอนพระอาทิตย์ขึ้นมี${thaiList(xs.map((c) => CAUTION_TH[c] ?? c))}`,
  special: (s) => [SPECIAL_NAME_TH[s], SPECIAL_TH[s]],
  tara: (t) => TARA_TH[t].text,
  term: (p) => `ตาราที่ ${p.tara + 1} ${TARA_TH[p.tara].name} (${TARA_TH[p.tara].en}) ดวงจันทร์อยู่ราศีที่ ${p.houses.join(' แล้วไปราศีที่ ')} นับจากราศีดวงจันทร์ตอนเกิด: ${chandraTh(p.cb)}`,
  month: (wd, m, adhika) => [`${VARA_TH[wd]} เดือนจันทรคติ `, `${adhika ? 'อธิก' : ''}${LUNAR_MONTH_TH[m]}`, ' (แบบอมานตะ ที่อินเดียใต้และตะวันตกใช้)'],
  north: (m) => [' ส่วนแบบปูรณิมานตะที่ทางเหนือใช้คือเดือน', LUNAR_MONTH_TH[m], ''],
  monthEnd: '',
  others: (y, g) => `ยมฆัณฏะ ${y} · คุลิกะ ${g} (อีกสองช่วงที่บางคนเลี่ยง)`,
  tithi: { name: ['ดิถี', ' (วันทางจันทรคติ)'], of: (t) => `${t <= 15 ? 'ศุกลปักษ์' : 'กฤษณปักษ์'} ${tithiNameTh(t)} (${tithiDay(t)})` },
  nakshatra: { name: ['นักษัตร', ' (กลุ่มดาวที่ดวงจันทร์อยู่)'], of: (n) => `${NAKSHATRA_TH[n]} (เจ้านักษัตรคือดาว${GRAHA_TH[nakLord(n)]})` },
  yoga: { name: ['โยค', ''], of: (y) => `${YOGA_NAME_TH[y]} (${YOGA_GLOSS_TH[y]})` },
  karana: { name: ['กรณ', ' (ครึ่งดิถี)'], of: (k) => KARANA_NAME_TH[karanaName(k)] ?? karanaName(k), gloss: (k) => KARANA_GLOSS_TH[karanaName(k)] },
  moon: (s, next) => ['ดวงจันทร์', `อยู่ราศี${SIGN_TH[s]}${next ? ` ย้ายเข้าราศี${SIGN_TH[next.sign]}เวลา ${next.at}` : ''}`],
  sun: (s, next) => ['ดวงอาทิตย์', `อยู่ราศี${SIGN_TH[s]}${next ? ` ย้ายเข้าราศี${SIGN_TH[next.sign]}เวลา ${next.at} (สงกรานต์ราศี${SIGN_TH[next.sign]})` : ''}`],
}

export const DAY_PANEL: Record<Lang, DayPanelWords> = { en: EN, th: TH }
