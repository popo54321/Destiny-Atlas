// Zi Wei Dou Shu's Compatibility words in Thai (see matchWords.ts). Palaces are ตำหนัก, as in the
// Zi Wei word set (texts.th.ts).
import { HUA_TH, PALACE_TH } from './texts.th.ts'
import type { ZiweiMatchPlainWords, ZiweiMatchWords } from './matchWords.ts'

export const ZIWEI_MATCH_TH: ZiweiMatchWords = {
  palaceGloss: (p) => PALACE_TH[p].en,
  hua: { 祿: `${HUA_TH.祿.short}และเงินทอง`, 權: HUA_TH.權.short, 科: HUA_TH.科.short, 忌: `${HUA_TH.忌.short}และความกังวล` },
  where: (me, p) => `ตำหนัก${p} (${PALACE_TH[p].en}) ของ ${me}`,
  fly: (o, stem, star, hua, word, where) => `ก้านปีเกิด ${stem} ของ ${o} ทำให้ดาว ${star} เป็น 化${hua} (${word}) ใน${where}`,
  jiMing: (o, me) => `${me} อาจเป็นห่วงหรือกังวลเรื่อง ${o} บ่อย`,
  luKey: (o, me) => `${o} นำโชคมาให้ ${me} เรื่องที่สำคัญ`,
  mingOn: (o, me, p) => `命宮 ของ ${o} ตกที่ตำหนัก${p} (${PALACE_TH[p].en}) ของ ${me} ${o} เข้ากับดวงของ ${me} ในเรื่องนี้`,
  oneWay: (name) => `รู้เวลาเกิดของ ${name} คนเดียว จึงดูดาวได้ทางเดียว`,
}

export const ZIWEI_MATCH_PLAIN_TH: ZiweiMatchPlainWords = {
  area: {
    命宮: 'เรื่องชีวิตโดยรวม',
    兄弟: 'เรื่องพี่น้องและเพื่อนสนิท',
    夫妻: 'เรื่องความรัก',
    子女: 'เรื่องลูก',
    財帛: 'เรื่องเงิน',
    疾厄: 'เรื่องสุขภาพ',
    遷移: 'เรื่องเดินทางและชีวิตนอกบ้าน',
    交友: 'เรื่องเพื่อน',
    官祿: 'เรื่องงาน',
    田宅: 'เรื่องบ้านและทรัพย์สิน',
    福德: 'เรื่องความสบายใจ',
    父母: 'เรื่องพ่อแม่',
  },
  hua: {
    祿: (o, me, area) => `${o} นำโชคมาให้ ${me} ${area}`,
    權: (o, me, area) => `${o} ช่วยให้ ${me} มั่นใจและกล้าตัดสินใจมากขึ้น${area}`,
    科: (o, me, area) => `${o} ช่วยให้ ${me} มีชื่อเสียงดี${area}`,
    忌: (o, me, area) => `${o} อาจทำให้ ${me} กังวล${area}`,
  },
  jiMing: (o, me) => `${me} อาจเป็นห่วงหรือกังวลเรื่อง ${o} บ่อย`,
  luKey: 'และเป็นเรื่องสำคัญของคู่แบบนี้',
  huaTerm: (stem, star, hua, me, p) => `ก้าน ${stem} ทำให้ ${star} เป็น 化${hua} ในตำหนัก${p}ของ ${me}`,
  mingOn: (o, me, love, area) => (love ? `${o} เข้ากับดวงของ ${me}` : `${o} เข้ากับดวงของ ${me} ${area}`),
  mingTerm: (o, me, p) => `命宮 ของ ${o} ตกตำหนัก${p}ของ ${me}`,
}
