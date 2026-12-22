// Flying Stars feng shui's Good days words in Thai (see goodDaysWords.ts). Chinese terms stay
// in Chinese; directions and animals use the art's own Thai names.
import { OFFICER_TH, thActivity as act } from '../../core/almanac/almanac.ts'
import { addTerm, joinTermed, withTerm } from '../../calendar/gooddays/term.ts'
import { ANIMAL } from '../../calendar/gooddays/hours.th.ts'
import type { Branch } from '../../core/ganzhi/index.ts'
import { PALACE_TH as DIR_TH, type Palace, type Star } from '../../core/luoshu/index.ts'
import { thaiList as list, thaiYear } from '../../i18n/thai.ts'
import type { FlyingStarsGdWords, FsMansion } from './goodDaysWords.ts'
import { STAR_FS } from './texts.ts'
import { TH as FS } from './words.th.ts'
import { eraYear } from '../../i18n/years.ts'

const semi = (xs: string[]) => xs.join(' · ')
const officer = (zh: string) => (OFFICER_TH[zh] ? `${zh} (${OFFICER_TH[zh]})` : zh)
const dir = (p: Palace) => `ทิศ${DIR_TH[p]}`
const dirs = (ps: Palace[]) => list(ps.map(dir))
const animal = (b: Branch) => ANIMAL[b]
const FS_NAME: Record<Star, string> = { 1: 'หนึ่งขาว', 2: 'สองดำ', 3: 'สามเขียวหยก', 4: 'สี่เขียว', 5: 'ห้าเหลือง', 6: 'หกขาว', 7: 'เจ็ดแดง', 8: 'แปดขาว', 9: 'เก้าม่วง' }
const zh2 = (s: Star) => STAR_FS[s].zh.slice(0, 2)
const FS_WHY = {
  ruling: 'ดาวที่ดีที่สุดในช่วงนี้',
  celebration: 'ดาวแห่งงานฉลอง',
  white: 'ดาวขาว',
  scholarGood: 'ดาวบัณฑิตและความรัก เหมาะกับเรื่องนี้',
  scholar: 'ดาวบัณฑิตที่อ่อนโยน',
  quarrel: 'ดาววิวาท',
  robbery: 'ดาวโจร',
  sickness: 'ดาวโรค',
  five: 'ห้าเหลือง',
}

export const FLYINGSTARS_GD_TH: FlyingStarsGdWords = {
  star: (s) => `${zh2(s)} (${FS_NAME[s]})`,
  ruling: (name, e) => `ดาวประจำวัน ${name}: ดาวประจำยุค ${e.period} (${thaiYear(e.from)}–${thaiYear(e.to)}) เป็นดาวที่ดีที่สุดในช่วงนี้`,
  nine: (name) => `ดาวประจำวัน ${name}: สว่างและเหมาะกับงานฉลอง`,
  white: (name) => `ดาวประจำวัน ${name}: หนึ่งในสามดาวขาว ดีกับเรื่องส่วนใหญ่`,
  s4Good: (name) => `ดาวประจำวัน ${name}: ดาวบัณฑิตและความรัก เหมาะกับเรื่องนี้`,
  s4: (name) => `ดาวประจำวัน ${name}: ดาวอ่อนโยน ช่วยเรื่องการเรียนและความรัก`,
  s3: (name) => `ดาวประจำวัน ${name}: ดาววิวาท ทะเลาะและนินทากันง่าย`,
  s7: (name) => `ดาวประจำวัน ${name}: ดาวโจร ระวังเงินและข้อตกลง`,
  s2: (name) => `ดาวประจำวัน ${name}: ดาวโรค`,
  s5Block: (name) => `ดาวประจำวัน ${name}: ห้าเหลืองอยู่กลางผัง วันนี้อย่าเพิ่งขึ้นบ้านใหม่หรือเปิดหน้าดิน`,
  s5: (name) => `ดาวประจำวัน ${name}: ห้าเหลือง ดาวที่ต้องระวังที่สุด`,
  officer: (zh) => `วัน${officer(zh)}`,
  breaker: (off) => `${off} (月破 วันปะทะเดือน): อย่าเพิ่งเริ่มเรื่องสำคัญ`,
  verdict: (off, reasons) => `${off}: ${semi(reasons)}`,
  goodOfficer: (off) => `${off}: เทพประจำวันฝ่ายดี`,
  closeOfficer: (off) => `${off}: ไม่เหมาะจะเริ่มเรื่องใหม่`,
  nothing: 'ปฏิทินบอกว่าวันนี้ไม่เหมาะกับอะไรเลย',
  yearBreaker: (b, yb) => `歲破日 วันปะทะปี: กิ่งของวัน ${b} ชงกับ ${yb} ของปี เป็นวันที่ควรเลี่ยงที่สุดในรอบปี`,
  clashBirth: (b) => `วันนี้ชงกับกิ่งปีเกิดของคุณ ${b}`,
  affliction: { y5: 'ปี 五黃', y2: 'ปี 二黑', ySanSha: 'ปี 三煞', yBreak: '歲破', yTaiSui: 'ไท้ส่วย 太歲', m5: 'เดือน 五黃', m2: 'เดือน 二黑', mBreak: '月破', mSanSha: 'เดือน 三煞' },
  afflicted: (p, what) => `${dir(p)} (${list(what)})`,
  travelAvoid: (xs) => `ทิศที่ต้องระวัง อย่าเพิ่งเดินทางไป: ${semi(xs)}`,
  houseAvoid: (xs) => `อย่าเปิดหน้าดิน ซ่อมแซม หรือย้ายไปทาง: ${semi(xs)}`,
  kuaClear: (kua, ds) => `ทิศดีตามเลขกัว ${kua} ของคุณที่ใช้ได้ดีในเดือนนี้: ${list(ds.map((d) => `${dir(d.p)} (${FS.mansion[d.m].zh} ${FS.mansion[d.m].en})`))}`,
  kuaNone: (kua) => `เดือนนี้ทิศดีทุกทิศตามเลขกัว ${kua} ของคุณมีดาวที่ต้องระวังทับอยู่`,
  slotsNote:
    'แบ่งวันเป็นสิบสองยาม ยามละสองชั่วโมงตามเวลานาฬิกา แต่ละยามมีดาวเหินประจำยาม (時家紫白 เดินขึ้นหลังเหมายันและเดินลงหลังครีษมายัน) ยามที่ดาวเหมาะกับเรื่องที่ทำได้คะแนนมาก ยามที่ปะทะวัน (ชงกับกิ่งของวัน) หรือชงกับปีเกิดของคุณได้คะแนนน้อย ไม่ได้ใช้เทพประจำยาม เพราะไม่มีตำราที่เชื่อถือได้',
  hourWhy: FS_WHY,
  hourStar: (s, why) => `${zh2(s)} ${FS_WHY[why]}`,
  hourBreaker: (b) => `ยามปะทะวัน ชงกับ ${b}`,
  hourClashBirth: (b) => `ชงกับปีเกิดของคุณ ${b}`,
  hourLabel: (o) => `ยาม ${o.branch} (${animal(o.branch)}) ดาว ${o.star} ${zh2(o.star)}${o.late ? ' ยาม 子 ช่วงดึก นับเป็นของวันถัดไป' : o.branch === '子' ? ' ยาม 子 ช่วงต้น' : ''}`,
}

// ---------- Plain Thai ----------

const ziPart = (branch: Branch, part: -1 | 0 | 1, late: string) => (part === 1 ? ` ${late}` : branch === '子' ? ' ช่วงต้น' : '')
const MANSION: Record<FsMansion, string> = { shengQi: 'ความสำเร็จ', tianYi: 'สุขภาพ', yanNian: 'ความรักและครอบครัว', fuWei: 'ความสงบ' }
const MANSION_ZH: Record<FsMansion, string> = { shengQi: '生氣', tianYi: '天醫', yanNian: '延年', fuWei: '伏位' }
const FS_WHY_PLAIN = {
  ruling: 'ดาวที่ดีที่สุดในช่วงนี้',
  celebration: 'ดาวสว่าง ดีกับงานฉลอง',
  white: 'ดาวขาวที่ให้โชค',
  scholarGood: 'ช่วยเรื่องการเรียนและความรัก เหมาะกับเรื่องนี้',
  scholar: 'ดาวอ่อนโยน ช่วยเรื่องการเรียน',
  quarrel: 'ทำให้ทะเลาะกันง่าย',
  robbery: 'ระวังเรื่องเงินและของหาย',
  sickness: 'ดูแลสุขภาพหน่อย',
  five: 'ดาวที่ต้องระวังที่สุด',
}
const BAD_DIRS = 'ทิศที่ต้องระวัง: 五黃 二黑 三煞 歲破 月破'

export const FLYINGSTARS_GD_PLAIN_TH: FlyingStarsGdWords = {
  ...FLYINGSTARS_GD_TH,
  star: (s: Star) => `${zh2(s)} ${FS_NAME[s]}`,
  ruling: (name, e) => withTerm('ดาวประจำวันเป็นดาวที่ดีที่สุดในช่วงนี้ เหมาะกับงานฉลอง', `ดาวประจำวัน ${name} ยุค ${e.period} (${eraYear(e.from, 'th')}–${thaiYear(e.to)})`),
  nine: (name) => withTerm('ดาวประจำวันเป็นดาวสว่าง เหมาะกับงานฉลอง', `ดาวประจำวัน ${name}`),
  white: (name) => withTerm('ดาวประจำวันเป็นหนึ่งในสามดาวขาวที่ให้โชค ดีกับเรื่องส่วนใหญ่', `ดาวประจำวัน ${name}`),
  s4Good: (name) => withTerm('ดาวประจำวันช่วยเรื่องการเรียนและความรัก เหมาะกับเรื่องนี้', `ดาวประจำวัน ${name}`),
  s4: (name) => withTerm('ดาวประจำวันอ่อนโยน ช่วยเรื่องการเรียนและความรัก', `ดาวประจำวัน ${name}`),
  s3: (name) => withTerm('วันนี้ทะเลาะและนินทากันง่าย พูดจาให้ระวัง', `ดาวประจำวัน ${name}`),
  s7: (name) => withTerm('วันนี้ระวังเรื่องเงินและข้อตกลง', `ดาวประจำวัน ${name}`),
  s2: (name) => withTerm('วันนี้ดูแลสุขภาพหน่อย', `ดาวประจำวัน ${name}`),
  s5Block: (name) => withTerm('วันนี้อย่าเพิ่งขึ้นบ้านใหม่หรือเปิดหน้าดิน เพราะดาวที่ต้องระวังที่สุดอยู่กลางผัง', `ดาวประจำวัน ${name}`),
  s5: (name) => withTerm('ดาวประจำวันเป็นดาวที่ต้องระวังที่สุด', `ดาวประจำวัน ${name}`),
  officer: (zh) => `วัน${officer(zh)}`,
  breaker: (off) => withTerm('วันนี้ไม่ควรเริ่มเรื่องใหม่', off, 'วันปะทะเดือน 月破'),
  verdict: (off, reasons) => addTerm(joinTermed(reasons.map(fsPlainTh), ' · '), off),
  goodOfficer: (off) => withTerm('วันดีในรอบสิบสองวันของปฏิทิน', off),
  closeOfficer: (off) => withTerm('ปฏิทินจีนว่าไม่เหมาะจะเริ่มเรื่องใหม่ ไม่ดีกับการเริ่มเรื่องใหม่', off),
  yearBreaker: (b, yb) => withTerm('วันที่ควรเลี่ยงที่สุดในรอบปี เพราะวันนี้ขัดกับตัวปีเอง', `歲破日 วันปะทะปี ${b} ชง ${yb}`),
  clashBirth: (b) => withTerm('วันนี้ขัดกับปีเกิดของคุณ', `ชง ${b}`),
  affliction: { y5: 'ต้องระวังที่สุดของปี', y2: 'ระวังสุขภาพทั้งปี', ySanSha: 'ห้ามหันหลังให้ทั้งปี', yBreak: 'ขัดกับปี', yTaiSui: 'ทิศที่ปีนี้ห้ามรบกวน', m5: 'ต้องระวังที่สุดของเดือน', m2: 'ระวังสุขภาพเดือนนี้', mBreak: 'ขัดกับเดือน', mSanSha: 'ห้ามหันหลังให้เดือนนี้' },
  travelAvoid: (xs) => withTerm(`ทิศที่ยังไม่ควรเดินทางไป: ${xs.join(' · ')}`, BAD_DIRS),
  houseAvoid: (xs) => withTerm(`อย่าเปิดหน้าดิน ซ่อมแซม หรือย้ายไปทาง: ${xs.join(' · ')}`, BAD_DIRS.replace('五黃', '太歲 五黃')),
  kuaClear: (kua, ds) => withTerm(`ทิศดีประจำตัวคุณที่ใช้ได้ดีในเดือนนี้: ${list(ds.map((d) => `${dirs([d.p])} (${MANSION[d.m]})`))}`, `เลขกัว ${kua}: ${ds.map((d) => MANSION_ZH[d.m]).join(' ')}`),
  kuaNone: (kua) => withTerm('เดือนนี้ทิศดีประจำตัวคุณมีดาวที่ต้องระวังทับอยู่ทุกทิศ', `เลขกัว ${kua}`),
  slotsNote: withTerm('แบ่งวันเป็นช่วงละสองชั่วโมง แต่ละช่วงมีดาวของตัวเอง ช่วงที่ดาวเหมาะกับเรื่องที่ทำได้คะแนนมาก ช่วงที่ขัดกับวันหรือปีเกิดของคุณได้คะแนนน้อย', '時家紫白 ดาวเหินประจำยาม'),
  hourWhy: FS_WHY_PLAIN,
  hourStar: (s, why) => withTerm(FS_WHY_PLAIN[why], `ดาว ${zh2(s)}`),
  hourBreaker: (b) => withTerm('ช่วงเวลานี้ปะทะกับวัน', `ชง ${b}`),
  hourClashBirth: (b) => withTerm('ขัดกับปีเกิดของคุณ', `ชง ${b}`),
  hourLabel: (o) => withTerm(`ยาม${animal(o.branch)}${ziPart(o.branch, o.late ? 1 : 0, 'ช่วงดึก นับเป็นของวันถัดไป')}`, `${o.branch} ดาว ${o.star} ${zh2(o.star)}`),
}

/** คำตัดสินจากปฏิทินฮวงจุ้ย (words.th.ts) โดยเอาคำจีนออก */
function fsPlainTh(s: string): string {
  return s.replace(' แต่เป็นวันปิด (閉) ', ' แต่เป็นวันปิด ').replace(/^閉 วันปิด: /, 'วันปิด: ').replace(/^破 วันปะทะเดือน \(月破\): /, 'วันนี้ไม่ควรเริ่มเรื่องใหม่: ').replace('เทพประจำวันดี แต่', 'วันดีในรอบสิบสองวัน แต่')
    .replace(/^ปฏิทินบอกว่า (.+) ทำได้(.*)$/, (_, ws: string, rest: string) => withTerm(`ปฏิทินบอกว่าวันนี้${list(ws.split(' ').map(act))}ได้${rest}`, `宜 ${ws}`))
    .replace(/^ปฏิทินให้เลี่ยง (.+)$/, (_, ws: string) => withTerm(`ปฏิทินให้เลี่ยง${list(ws.split(' ').map(act))}`, `忌 ${ws}`))
}
