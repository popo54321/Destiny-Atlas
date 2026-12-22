// The older belief about the days of the week among the Chechens and Ingush (ROADMAP J108, docs/world-2026/
// gaps/caucasus-central-asia.md part 3). Only what Z. A. Madaeva gives after B. Dalgat as pagan belief. The
// lucky Monday, Thursday and Sunday, the heavy Wednesday, Friday and Sunday, and the Ossetian and Karachay
// lists rest on newer religions (Po's rule), so they are out and those days have no line.
import type { Both, Source } from '../content.types.ts'

export interface WeekdayBelief {
  whose: Both
  custom: Both | null
}

/** Sunday first. */
export const VAINAKH_DAYS: readonly (WeekdayBelief | null)[] = [
  null,
  { whose: { en: 'The day of the Mother of Winds', th: 'วันของแม่แห่งลม' }, custom: { en: 'People left their fields alone.', th: 'คนหยุดงานในไร่นา' } },
  { whose: { en: 'The oxen’s day', th: 'วันของวัวงาน' }, custom: { en: 'Oxen had the day off: nobody put them to the plough.', th: 'วัวได้พัก ไม่มีใครเอาไปเทียมไถ' } },
  { whose: { en: 'The day of Sela, god of thunder and lightning', th: 'วันของเซลา เทพแห่งฟ้าร้องฟ้าผ่า' }, custom: null },
  { whose: { en: 'The day of a god called Ogoy', th: 'วันของเทพชื่อโอกอย' }, custom: null },
  null,
  { whose: { en: 'The wolves’ day', th: 'วันของหมาป่า' }, custom: null },
]

export const VAINAKH_SOURCES: readonly Source[] = [{ title: 'The folk calendar of the Chechens and Ingush in the late 19th and early 20th century (in Russian), Sovetskaya etnografiya 6', by: 'Z. A. Madaeva, after B. Dalgat', year: 1980, url: 'https://eo.iea.ras.ru/wp-content/uploads/1980/06/eoarchive_1980_6_078_madaeva.pdf' }]
