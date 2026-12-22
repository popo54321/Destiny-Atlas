// The nine-day count of southern Bénin, fêzan (ROADMAP J108, docs/world-2026/africa.md part 2 and
// gaps/africa-arts.md part 2). Day 1 is the date of the new moon in Bénin; count to nine and begin again,
// and begin again at every new moon. It comes from Vodun, a living religion: no spells, no oracle, no
// cures, and nothing of illness or death but the plain meaning of a day.
import { A } from '../../astro/ephemeris.ts'
import { HOUR_MS, type YMD } from '../../core/time/date.ts'
import type { Both, Source } from '../content.types.ts'

export interface BeninDay {
  name: Both
  /** What the day stands for in the story of a life. */
  means: Both
  suits: Both
  /** The suits line is the app's own: Bernard Maupoil's book gives only the meaning. */
  own?: true
}

export const BENIN_DAYS: readonly BeninDay[] = [
  { name: { en: 'Mêdjo', th: 'เมโจ' }, means: { en: 'someone is born', th: 'คนเกิดมา' }, suits: { en: 'Starting anything you like', th: 'เริ่มทำอะไรก็ได้ที่อยากทำ' } },
  { name: { en: 'Mêkou', th: 'เมกู' }, means: { en: 'someone leaves this life', th: 'คนจากโลกนี้ไป' }, suits: { en: 'Nothing you badly want to succeed. Leave that for tomorrow', th: 'งานที่อยากให้สำเร็จมากๆ ให้เลื่อนไปพรุ่งนี้' } },
  { name: { en: 'Vodoun', th: 'โวดุน' }, means: { en: 'they become a spirit', th: 'กลายเป็นวิญญาณศักดิ์สิทธิ์' }, suits: { en: 'Getting married', th: 'แต่งงาน' } },
  { name: { en: 'Azon', th: 'อาซอน' }, means: { en: 'a time of feeling weak', th: 'ช่วงที่อ่อนแรง' }, suits: { en: 'Taking it easy', th: 'พักบ้าง ไม่ต้องรีบ' }, own: true },
  { name: { en: 'Vo', th: 'โว' }, means: { en: 'someone makes an offering', th: 'คนทำพิธีถวายของ' }, suits: { en: 'Putting something right', th: 'แก้เรื่องที่ค้างใจให้เรียบร้อย' }, own: true },
  { name: { en: 'Houè', th: 'ฮูเอ' }, means: { en: 'someone has to go to court', th: 'คนต้องขึ้นศาล' }, suits: { en: 'Keeping out of arguments', th: 'เลี่ยงเรื่องเถียงกัน' }, own: true },
  { name: { en: 'Bô', th: 'โบ' }, means: { en: 'someone makes a charm', th: 'คนทำเครื่องราง' }, suits: { en: 'Looking after what is yours', th: 'ดูแลของและคนของตัวเอง' }, own: true },
  { name: { en: 'Hin', th: 'ฮิน' }, means: { en: 'money runs short', th: 'เงินไม่พอใช้' }, suits: { en: 'Holding off on spending', th: 'ชะลอการใช้เงินไว้ก่อน' }, own: true },
  { name: { en: 'Fâ', th: 'ฟา' }, means: { en: 'someone asks for guidance', th: 'คนขอคำแนะนำ' }, suits: { en: 'Thinking over a big decision', th: 'คิดเรื่องสำคัญให้รอบคอบก่อนตัดสินใจ' }, own: true },
]

/** Odd days are good signs and even ones obstacles: the reading Maupoil calls the better of two. */
export const beninGood = (n: number): boolean => n % 2 === 1

/** The day of the nine, 1 to 9, for a date. Bénin is an hour ahead of UTC all year. */
export function beninDay({ year, month, day }: YMD): number {
  const end = Date.UTC(year, month - 1, day + 1) - HOUR_MS
  const DAY = 24 * HOUR_MS
  let nm = A.SearchMoonPhase(0, new Date(end - 32 * DAY), 40)!.date.getTime()
  for (;;) {
    const later = A.SearchMoonPhase(0, new Date(nm + 20 * DAY), 20)!.date.getTime()
    if (later >= end) break
    nm = later
  }
  return ((Date.UTC(year, month - 1, day) / DAY - Math.floor((nm + HOUR_MS) / DAY)) % 9) + 1
}

export const BENIN_SOURCES: readonly Source[] = [
  { title: 'La géomancie à l’ancienne Côte des Esclaves, pages 210 to 217', by: 'Bernard Maupoil', year: 1943, url: 'https://www.awure.com.br/wp-content/uploads/2025/10/Bernard-Maupoil-La-Geomancie-a-l_ancienne-Cote-des-Esclaves.pdf' },
  { title: 'Le Fêzan', by: 'Tche-Tula, Bénin', url: 'https://tchetula1.wixsite.com/tche-tula/le-fezan' },
  { title: 'Calendrier Fêzan 2026 to 2030', by: 'pleine-lune.org', url: 'https://pleine-lune.org/calendrier-fezan' },
]
