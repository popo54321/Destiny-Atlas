// The words around the Songkran lady (SongkranLady.tsx), in both languages: on the Songkran page and on
// Your birthday (ROADMAP J66). Who she is and what she rides are in src/sections/festivals/songkranLady.ts.
import type { Pose } from '../../sections/festivals/songkranLady.ts'

export interface LadyWords {
  /** Part titles. */
  ofYear: (year: string) => string
  yours: string
  /** How she comes; `null` when the hour can't tell her pose. */
  comes: (pose: Pose | null, rides: string, flower: string) => string
  /** The day and time the Sun changes sign, and whose turn that is. */
  sun: (date: string, time: string, exact: boolean) => string
  turn: (weekday: string) => string
  beforeDawn: (weekday: string) => string
  seven: string
  notice: string
  /** `ahead`: the Songkran has not come yet, so the palace may still announce it. */
  calculated: (ahead: boolean) => string
  either: (year: string, a: string, b: string) => string
  or: (names: string[]) => string
  holiday: string
  toYours: string
  /** Your birthday. */
  notWeekday: string
  noCharacter: string
  onTheDay: (older: string, newer: string) => string
  songkranOf: (year: string) => string
  whichYear: string
  whichYearHelp: string
  outOfRange: string
  /** The calendar file. */
  file: (names: string) => string
}

const HOW_EN: Record<Pose, (on: string, hair: string) => string> = {
  stand: (on, hair) => `She stands on ${on}, with ${hair} in her hair.`,
  sit: (on, hair) => `She sits on ${on}, with ${hair} in her hair.`,
  eyesOpen: (on, hair) => `She lies on ${on} with her eyes open, and ${hair} in her hair.`,
  eyesClosed: (on, hair) => `She lies on ${on} with her eyes closed, and ${hair} in her hair.`,
}
const HOW_TH: Record<Pose, string> = { stand: 'ยืนมา', sit: 'นั่งมา', eyesOpen: 'นอนลืมตามา', eyesClosed: 'นอนหลับตามา' }

const EN: LadyWords = {
  ofYear: (year) => `The Songkran lady of ${year}`,
  yours: 'The Songkran lady of the year you were born',
  comes: (pose, rides, flower) => (pose ? HOW_EN[pose](rides, flower) : `She rides ${rides}, with ${flower} in her hair.`),
  sun: (date, time, exact) => `The Sun enters Aries on ${date}, at ${exact ? '' : 'about '}${time} in Thailand.`,
  turn: (weekday) => `That makes it the turn of ${weekday}’s lady.`,
  beforeDawn: (weekday) => `The old day changes at 06:00, so it is still ${weekday}, and the turn of ${weekday}’s lady.`,
  seven: 'There are seven sisters. The weekday when the Sun enters Aries decides whose turn it is.',
  notice: 'From the palace’s Songkran notice.',
  calculated: (ahead) => (ahead ? 'Calculated. We haven’t seen the palace’s notice for that year yet.' : 'Calculated. We haven’t found that year’s notice.'),
  either: (year, a, b) => `In ${year} the Sun crossed at exactly 06:00, just when the old day changes. The lady could be ${a} or ${b}.`,
  or: (names) => names.join(' or '),
  holiday: 'The holiday always starts on 13 April. By the old calendar the Sun crosses on the 13th or 14th in most years now.',
  toYours: 'See the lady of the year you were born',
  notWeekday: 'This goes by the Thai year, which begins in mid-April. It isn’t about the weekday you were born.',
  noCharacter: 'The old books don’t say she makes you any kind of person.',
  onTheDay: (older, newer) => `You were born on the day the Sun crossed, and your birth time isn’t saved. Before it crossed the lady was ${older}, and after it ${newer}.`,
  songkranOf: (year) => `She came at Songkran ${year}.`,
  whichYear: 'Which year were you born?',
  whichYearHelp: 'If you were born between January and mid-April, type the year before.',
  outOfRange: 'We can work this out for births from 1890 to 2237.',
  file: (names) => `This year’s Songkran lady is ${names}.`,
}

const TH: LadyWords = {
  ofYear: (year) => `นางสงกรานต์ปี ${year}`,
  yours: 'นางสงกรานต์ประจำปีที่คุณเกิด',
  comes: (pose, rides, flower) => `${pose ? HOW_TH[pose] : 'มา'}บนหลัง${rides} ทัด${flower}`,
  sun: (date, time, exact) => `ดวงอาทิตย์ย้ายเข้าราศีเมษ${date} ${exact ? 'เวลา' : 'ราว'} ${time} น.`,
  turn: (weekday) => `จึงเป็นนางประจำ${weekday}`,
  beforeDawn: (weekday) => `ตามตำราเปลี่ยนวันตอน 06:00 น. ตอนนั้นจึงยังนับเป็น${weekday} และเป็นนางประจำ${weekday}`,
  seven: 'มีเจ็ดนาง ผลัดกันมาตามวันที่ดวงอาทิตย์ย้ายเข้าราศีเมษ',
  notice: 'ตามประกาศสงกรานต์ของสำนักพระราชวัง',
  calculated: (ahead) => (ahead ? 'ตามการคำนวณ ยังไม่เห็นประกาศของปีนั้น' : 'ตามการคำนวณ ยังไม่พบประกาศของปีนั้น'),
  either: (year, a, b) => `ปี ${year} ดวงอาทิตย์ย้ายราศีตอน 06:00 น. พอดี ซึ่งเป็นเวลาที่เปลี่ยนวันตามตำรา นางสงกรานต์จึงเป็น${a}หรือ${b}ก็ได้`,
  or: (names) => names.join('หรือ'),
  holiday: 'วันหยุดเริ่ม 13 เมษายนทุกปี แต่ตามตำรา ช่วงนี้ดวงอาทิตย์มักย้ายราศีวันที่ 13 หรือ 14',
  toYours: 'ดูนางสงกรานต์ปีที่คุณเกิด',
  notWeekday: 'นับตามปีไทยที่เริ่มกลางเดือนเมษายน ไม่ใช่วันเกิดของคุณ',
  noCharacter: 'ตำราไม่ได้บอกว่าเธอทำให้คนเกิดปีนั้นเป็นคนแบบไหน',
  onTheDay: (older, newer) => `คุณเกิดวันที่ดวงอาทิตย์ย้ายราศีพอดี แต่ยังไม่ได้บันทึกเวลาเกิด ถ้าเกิดก่อนย้ายคือ${older} ถ้าเกิดหลังย้ายคือ${newer}`,
  songkranOf: (year) => `มาตอนสงกรานต์ปี ${year}`,
  whichYear: 'เกิดปีไหน',
  whichYearHelp: 'ถ้าเกิดระหว่างเดือนมกราคมถึงกลางเดือนเมษายน ให้ใส่ปีก่อนหน้า',
  outOfRange: 'ดูได้เฉพาะคนที่เกิด พ.ศ. 2433 ถึง 2780',
  file: (names) => `นางสงกรานต์ปีนี้คือ${names}`,
}

export const LADY_WORDS: { en: LadyWords; th: LadyWords } = { en: EN, th: TH }
