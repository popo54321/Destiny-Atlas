// Numerology's Compatibility words in Thai (see matchWords.ts).
import { thaiList as list, thaiYear } from '../../i18n/thai.ts'
import type { NumerologyMatchPlainWords, NumerologyMatchWords } from './matchWords.ts'

const THEME: Record<number, string> = {
  1: 'การเริ่มใหม่ การพึ่งตัวเอง และการกล้าลงมือ',
  2: 'ความอดทน การมีคู่ และการร่วมมือ',
  3: 'การแสดงออก ความคิดสร้างสรรค์ และการเข้าสังคม',
  4: 'งาน ความเป็นระเบียบ และการวางรากฐาน',
  5: 'ความเปลี่ยนแปลง อิสระ และการเดินทาง',
  6: 'บ้าน ครอบครัว ความรับผิดชอบ และความรัก',
  7: 'การเรียนรู้ การทบทวนตัวเอง และการเติบโตข้างใน',
  8: 'ความสำเร็จ เงิน และอำนาจ',
  9: 'การปิดเรื่องเก่า การปล่อยวาง และการให้',
  11: 'ลางสังหรณ์ แรงบันดาลใจ และความรู้สึกที่ไวเป็นพิเศษ',
  22: 'การสร้างงานใหญ่และแผนที่ทำได้จริง',
  33: 'การช่วยเหลือคนอื่นและการสอน',
}

export const NUMEROLOGY_MATCH_TH: NumerologyMatchWords = {
  numberHead: (what, a, na, b, nb) => `${what} ของ ${a} คือ ${na} ของ ${b} คือ ${nb}`,
  sameNumber: (h) => `${h} เลขเดียวกัน มองโลกคล้ายกันและมีจุดอ่อนเหมือนกัน`,
  sameFamily: (h, fam) => `${h} อยู่ตระกูลเลขเดียวกัน (${fam}) เข้ากันได้เอง`,
  diffFamily: (h, x, y) => `${h} อยู่คนละตระกูลเลข เลข ${x} เป็นเรื่อง${THEME[x]} ส่วนเลข ${y} เป็นเรื่อง${THEME[y]} ได้เรียนรู้จากกัน แต่ต้องปรับเข้าหากัน`,
  numberLabel: { lifePath: 'เลขเส้นทางชีวิต', birthday: 'เลขวันเกิด', expression: 'เลขชื่อ (จากชื่อเต็ม)', soul: 'เลขหัวใจ (สิ่งที่ใจต้องการ)' },
  addNames: (names) => `ถ้าอยากเทียบเลขจากชื่อด้วย ให้ใส่ชื่อเต็มตอนเกิดของ ${list(names)} ในหน้าเลขศาสตร์`,
  sameYear: (n, y) => `ปี ${thaiYear(y)} ทั้งคู่มีเลขปีส่วนตัว ${n} เด่นเรื่องเดียวกันคือ${THEME[n]}`,
  yearNote: (y, a, pa, b, pb) => `ปี ${thaiYear(y)} ${a} มีเลขปีส่วนตัว ${pa} (${THEME[pa]}) ส่วน ${b} มีเลขปีส่วนตัว ${pb} (${THEME[pb]})`,
}

export const NUMEROLOGY_MATCH_PLAIN_TH: NumerologyMatchPlainWords = {
  numberLabel: { lifePath: 'เส้นทางชีวิต', birthday: 'วันเกิด', expression: 'ชื่อ', soul: 'สิ่งที่ใจต้องการ' },
  sameNumber: (l) => `${l} เลขเดียวกัน มองโลกคล้ายกันและมีจุดอ่อนเหมือนกัน`,
  sameFamily: (l) => `${l} เข้ากันได้เอง`,
  diffFamily: (l, a, x, b, y) => `${l} ต่างกัน ของ ${a} เป็นเรื่อง${THEME[x]} ของ ${b} เป็นเรื่อง${THEME[y]} ได้เรียนรู้จากกัน แต่ต้องปรับเข้าหากัน`,
  numberTerm: (what, na, nb, fam) => `${what} ${na} กับ ${nb}${fam ? ` ตระกูลเลข ${fam}` : ''}`,
  sameYear: (n) => `ปีนี้ทั้งคู่เด่นเรื่องเดียวกันคือ${THEME[n]}`,
  yearNote: (a, pa, b, pb) => `ปีนี้ ${a} เด่นเรื่อง${THEME[pa]} ส่วน ${b} เด่นเรื่อง${THEME[pb]}`,
  phaseTerm: (y, pa, pb) => `เลขปีส่วนตัว ${pa}${pb === undefined ? '' : ` กับ ${pb}`} ปี ${thaiYear(y)}`,
}
