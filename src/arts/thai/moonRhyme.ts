// The jewelled-elephant rhyme (โคงช้างแก้ว, ไชยฤกษ์หลวง, ROADMAP J66): a small picture for each day of the
// Thai moon, the same for the waxing and the waning half. It never counts: ดิถีอัคนิโรธ in the textbook
// and the year's bad weekdays can speak against a day the rhyme likes. The table and its sources are in
// docs/world-2026/arts/thaimore/rules.md section 4; the wording is culture.md's section 6. Days 2, 5, 7,
// 12, 14 and 15 speak of ghosts, enemies or bad luck in the old words, so those words are never shown.
import type { Tr } from '../../i18n/lang.ts'
import { lunarEn, S } from './thai.ts'
import type { YMD } from '../../core/time/index.ts'

const b = (th: string, en: string): Required<Tr> => ({ en, th })
interface Line {
  picture?: Required<Tr>
  then: Required<Tr>
  /** The old line, as the Chiang Khian handbook (2012) prints it. */
  old?: string
}

/** Lucky by five of the six sources that print the rhyme. */
export const LUCKY: readonly number[] = [1, 3, 6, 11, 13]
const USUAL = b('วันนี้ทำเรื่องประจำวันไปตามปกติ', 'Go about your usual day.')
const HOLY = b('วันพระ ไปทำบุญหรืออยู่กับบ้านก็ดี', 'A Buddhist holy day, for making merit or staying at home.')
/** By the day of the moon, 1 to 15. */
export const RHYME: Readonly<Record<number, Line>> = {
  1: { picture: b('ช้างแก้วเดินเข้าศาลาธรรม', 'The jewelled elephant walks into the temple hall'), then: b('ตำรานี้ว่าเป็นวันดีสำหรับเริ่มเรื่องใหม่', 'This rhyme calls it a good day to begin something.'), old: 'ช้างแก้วขึ้นสู่โรงธรรม' },
  2: { picture: b('นั่งฟังเทศน์อยู่เงียบๆ', 'Sitting quietly, listening to a sermon'), then: b('วันนี้ทำอะไรเบาๆ ก็พอ', 'Keep today light.') },
  3: { picture: b('ล้างมือรอกินข้าว', 'Hands washed, waiting for dinner'), then: b('ตำรานี้ว่าเป็นวันดีสำหรับเรื่องที่เตรียมไว้แล้ว', 'This rhyme calls it a good day for what you’ve prepared.'), old: 'ล้างมือถ้าคอยกิน' },
  4: { picture: b('นอนเหยียดเท้าตากแดด', 'Lying down with your feet in the sun'), then: b('เก็บงานเล็กๆ ให้เรียบร้อย', 'Tidy up small things.'), old: 'นอนปลายตีนตากแดด' },
  5: { then: USUAL },
  // Its old line suits trips too. Trips are left to "When to set out", which could say otherwise on the same page.
  6: { picture: b('ลงเรือสำเภาไปค้าขาย', 'Boarding a ship to trade'), then: b('ตำรานี้ว่าเป็นวันดีสำหรับค้าขาย', 'This rhyme calls it a good day for business.'), old: 'ลงสำเภาไปค้า' },
  7: { then: b('ไปไหนเผื่อเวลาไว้หน่อย', 'Leave a little extra time when you go out.') },
  8: { picture: b('งานยุ่งไม่จบสักที', 'Busy, with no end in sight'), then: HOLY, old: 'สาระวนบ่เมี้ยน' },
  9: { picture: b('โดนเสี้ยนตำมือ', 'A splinter in the hand'), then: b('เรื่องกวนใจเล็กๆ ปล่อยผ่านได้', 'Let small annoyances go.'), old: 'ถูกเสี้ยนพระยาราม' },
  10: { picture: b('หาของสวยยังไม่เจอ', 'Looking for something beautiful, not found yet'), then: b('วันธรรมดา ไม่ต้องให้ทุกอย่างสมบูรณ์แบบ', 'An ordinary day. It needn’t be perfect.'), old: 'หาความงามบ่ได้' },
  11: { picture: b('ของธรรมดากลายเป็นของดี', 'A plain thing turns out well'), then: b('ตำรานี้ว่าเป็นวันดี ลองกลับไปดูเรื่องที่ค้างอยู่', 'This rhyme calls it a good day. Go back to something you left unfinished.'), old: 'ขี้ไร้กลายเป็นดี' },
  12: { then: b('พักบ้างก็ดี', 'A little rest would do you good.') },
  13: { picture: b('ชนะไปทั่วแผ่นดิน', 'Victory across the land'), then: b('ตำรานี้ว่าเป็นวันดีสำหรับเรื่องที่ตั้งใจไว้นาน', 'This rhyme calls it a good day for something long planned.'), old: 'ชัยะผาบชมพู' },
  14: { then: USUAL },
  15: { then: HOLY },
}

export interface MoonRhyme {
  day: number
  /** The date by the Thai moon: "ขึ้น 13 ค่ำ เดือนอ้าย". */
  date: Required<Tr>
  lucky: boolean
  picture?: Required<Tr>
  /** What to do; missing on a lucky day that another Thai rule speaks against. */
  then?: Required<Tr>
  old?: string
}

/**
 * The rhyme's day. `clear` is false when the page's own Thai reading says to take care: a lucky day then
 * shows its picture alone, with no word on why.
 */
export function moonRhyme(date: YMD, clear = true): MoonRhyme {
  const l = S.toThaiLunar(date)
  const line = RHYME[l.day]
  const lucky = LUCKY.includes(l.day)
  const banned = S.thaiDayRules(date).bans.length > 0
  // The waning 14th that ends a short month is a holy day too.
  const then = l.holyDay ? HOLY : lucky && (!clear || banned) ? undefined : line.then
  return { day: l.day, date: b(l.label, lunarEn(l)), lucky, ...(line.picture ? { picture: line.picture } : {}), ...(then ? { then } : {}), ...(line.old ? { old: line.old } : {}) }
}
