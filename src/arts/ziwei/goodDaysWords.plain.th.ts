// ภาษาไทยแบบเข้าใจง่ายสำหรับจื่อเวยในหน้าหาฤกษ์ (ROADMAP 8e). Same shape as ZIWEI_GD_TH: each
// reason leads with everyday Thai, and the art's own term follows after the TERM mark
// (src/calendar/gooddays/term.ts). Entries left as ZIWEI_GD_TH were plain already.
import type { Branch } from '../../core/ganzhi/index.ts'
import { ANIMAL } from '../../calendar/gooddays/hours.th.ts'
import { addTerm, pt, termOf, textOf, withTerm } from '../../calendar/gooddays/term.ts'
import { thaiList as list } from '../../i18n/thai.ts'
import type { PalaceName } from './chart.ts'
import type { ZiweiGdWords } from './goodDaysWords.ts'
import { ZIWEI_GD_TH } from './goodDaysWords.th.ts'
import type { Hua } from './stars.ts'

const ziPart = (branch: Branch, part: -1 | 0 | 1, late: string) => (part === 1 ? ` ${late}` : branch === '子' ? ' ช่วงต้น' : '')
/** ตำหนักจื่อเวยในชื่อเรื่องที่ดูแล */
export const PALACE_PLAIN_TH: Record<PalaceName, string> = {
  命宮: 'ตัวคุณเอง', 兄弟: 'พี่น้องและเพื่อนร่วมงาน', 夫妻: 'ความรักและชีวิตคู่', 子女: 'ลูก', 財帛: 'เงิน', 疾厄: 'สุขภาพ',
  遷移: 'การเดินทางและชีวิตนอกบ้าน', 交友: 'เพื่อนและคนช่วยงาน', 官祿: 'การงาน', 田宅: 'บ้านและที่ดิน', 福德: 'ความสบายใจ', 父母: 'พ่อแม่',
}
/** What each transformation does to a day or an hour: "วันนี้…", "ช่วงนี้…". */
const HUA_PLAIN: Record<Hua, string> = { 祿: 'มีโชค', 權: 'ช่วยให้คนเชื่อฟัง', 科: 'ช่วยเรื่องชื่อเสียง', 忌: 'มักติดขัด' }

export const ZIWEI_GD_PLAIN_TH: ZiweiGdWords = {
  ...ZIWEI_GD_TH,
  palace: (n) => withTerm(PALACE_PLAIN_TH[n], `${n}宮`.replace('宮宮', '宮')),
  dayIn: (p) => addTerm(pt`วันนี้ดวงคุณเด่นเรื่อง${p} ตรงกับเรื่องที่จะทำ`, '流日'),
  dayNear: (p, main) => addTerm(pt`วันนี้ดวงคุณเด่นเรื่อง${p} และช่วยเรื่อง${main}`, '流日'),
  hua: (stem, star, h) => withTerm(`วันนี้${HUA_PLAIN[h]}`, `ก้านวัน ${stem}: ${star} 化${h}`),
  jiMain: (label, main) => pt`${label}เรื่อง${main} ซึ่งเป็นเรื่องที่จะทำพอดี`,
  jiIn: (label, p) => pt`${label}เรื่อง${p}`,
  jiNear: (label, main, from) => pt`${label}เรื่อง${from} ซึ่งกระทบเรื่อง${main}`,
  huaIn: (label, p) => pt`${label} โดยเฉพาะเรื่อง${p}`,
  luNear: (label, main) => pt`${label} และช่วยเรื่อง${main}`,
  generalGood: (reasons) => withTerm('โดยรวมเป็นวันดีของคุณ', reasons.join(' · ')),
  generalCaution: (reasons) => withTerm('โดยรวมเป็นวันที่ต้องระวัง', reasons.join(' · ')),
  generalPlain: (p, reasons) => addTerm(pt`วันธรรมดา ดวงคุณเด่นเรื่อง${p}`, '流日', reasons.join(' · ')),
  huaLent: (label, p, from) => addTerm(pt`${label}เรื่อง${from} ซึ่งมีผลถึงเรื่อง${p}ด้วย`, '借星'),
  hourJiNear: (star, from) => withTerm(`อาจติดขัดบ้างจากเรื่อง${PALACE_PLAIN_TH[from]}`, `${star} 化忌 三方四正`),
  hourLuNear: (star, from) => withTerm(`มีโชคจากเรื่อง${PALACE_PLAIN_TH[from]}มาช่วย`, `${star} 化祿 三方四正`),
  hourJi: (star, palace) => withTerm(`มักติดขัดเรื่อง${PALACE_PLAIN_TH[palace]}`, `${star} 化忌`),
  hourHua: (star, h) => withTerm(HUA_PLAIN[h], `${star} 化${h}`),
  hourPalace: (palace) => withTerm(`ช่วงนี้เด่นเรื่อง${PALACE_PLAIN_TH[palace]}`, palace),
  best: (range, gz, why) => withTerm(`${range}: ${list(why.map(textOf))}`, `ยาม ${gz}`, ...why.map(termOf)),
  noTouch: withTerm('ช่วงเวลานี้ไม่ดีไม่ร้ายสำหรับเรื่องนี้', '四化'),
  hourLabel: (gz, branch, palace, part) => addTerm(pt`ยาม${ANIMAL[branch]}${ziPart(branch, part, 'ช่วงดึก เป็นยามแรกของวันถัดไป')} เด่นเรื่อง${palace}`, gz),
  slotsNote: (palaces) =>
    withTerm(
      `แบ่งวันเป็นช่วงละสองชั่วโมง ช่วงไหนช่วยเรื่อง${list(palaces.map(textOf))}ได้คะแนนมาก ช่วงไหนมักติดขัดได้คะแนนน้อย`,
      '流時 化祿 化權 化科 化忌',
      ...palaces.map(termOf),
    ),
}
