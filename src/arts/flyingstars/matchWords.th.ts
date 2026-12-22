// Flying Stars feng shui's Compatibility words in Thai (see matchWords.ts).
import { PALACE_TH as DIR_TH } from '../../core/luoshu/index.ts'
import { thaiList as list } from '../../i18n/thai.ts'
import type { MansionStar } from './flyingstars.ts'
import type { FlyingStarsMatchPlainWords, FlyingStarsMatchWords } from './matchWords.ts'
import { TH as FS } from './words.th.ts'

/** What each Eight Mansions star is about, written to follow "บอกเรื่อง". */
const MANSION_ABOUT: Record<MansionStar, string> = {
  shengQi: 'ความสำเร็จ ความมั่งคั่ง และความก้าวหน้า',
  tianYi: 'สุขภาพ การฟื้นตัว และความช่วยเหลือจากคนใจดี',
  yanNian: 'ความรัก ความกลมเกลียวในบ้าน และอายุยืน',
  fuWei: 'ความสงบ ความคิดแจ่มใส และการพัฒนาตัวเอง',
  huoHai: 'เรื่องติดขัดเล็กน้อย การทะเลาะเรื่องจุกจิก และการเจ็บป่วยเล็กน้อย',
  liuSha: 'ข่าวลือ เหนื่อยเปล่า และการผิดใจกัน',
  wuGui: 'ไฟ ของหาย และความไว้ใจกัน',
  jueMing: 'เงิน สุขภาพ และแผนที่ไม่เป็นไปตามที่คิด',
}

export const FLYINGSTARS_MATCH_TH: FlyingStarsMatchWords = {
  mansionMeet: (a, ka, b, kb, m) => `${a} เป็นกัว ${ka} และ ${b} เป็นกัว ${kb} เจอกันเป็น ${FS.mansion[m].zh} (${FS.mansion[m].en}) บอกเรื่อง${MANSION_ABOUT[m]}`,
  sameGroup: (g) => `ทั้งคู่อยู่กลุ่ม${FS.group[g]} ทิศที่เหมาะจึงเป็นชุดเดียวกัน`,
  diffGroup: (a, ga, b, gb) => `${a} อยู่กลุ่ม${FS.group[ga]} ส่วน ${b} อยู่กลุ่ม${FS.group[gb]} ทิศที่ดีกับคนหนึ่งจึงไม่ค่อยดีกับอีกคน`,
  sharedDirs: (bond, dirs) => `ทิศที่ดีกับทั้งคู่ (สำหรับ${{ love: 'หัวเตียงหรือโซฟาที่ใช้ร่วมกัน', work: 'โต๊ะทำงานหรือที่นั่งประชุมร่วมกัน', kin: 'โต๊ะกินข้าวหรือโซฟาที่ใช้ร่วมกัน' }[bond]}) ${list(dirs.map((d) => `ทิศ${DIR_TH[d]}`))}`,
  noShared: 'ไม่มีทิศไหนดีกับทั้งคู่ ให้แต่ละคนหันไปทางทิศที่ดีที่สุดของตัวเอง',
}

const MANSION_PLAIN: Record<MansionStar, string> = {
  shengQi: 'ความสำเร็จ เงิน และความก้าวหน้า',
  tianYi: 'สุขภาพและความช่วยเหลือจากคนใจดี',
  yanNian: 'ความรัก ความกลมเกลียวในบ้าน และการอยู่ด้วยกันยืนยาว',
  fuWei: 'ความสงบและความก้าวหน้าที่มั่นคง',
  huoHai: 'เรื่องติดขัดเล็กน้อยและการทะเลาะเรื่องจุกจิก',
  liuSha: 'ข่าวลือ เหนื่อยเปล่า และการผิดใจกัน',
  wuGui: 'ความไว้ใจกันและอุบัติเหตุ',
  jueMing: 'เงิน สุขภาพ และแผนที่ไม่เป็นไปตามที่คิด',
}

export const FLYINGSTARS_MATCH_PLAIN_TH: FlyingStarsMatchPlainWords = {
  mansion: (m, good) => (good ? `ทิศประจำตัวของทั้งคู่เข้ากันดี ช่วยเรื่อง${MANSION_PLAIN[m]}` : `ทิศประจำตัวของทั้งคู่ไม่ค่อยเข้ากัน ให้ระวังเรื่อง${MANSION_PLAIN[m]}`),
  mansionTerm: (ka, kb, m) => `กัว ${ka} กับ ${kb} เป็น ${FS.mansion[m].zh} (${FS.mansion[m].en}) 八宅`,
  sameGroup: 'ทิศที่เหมาะกับทั้งคู่เป็นชุดเดียวกัน จัดบ้านหรือโต๊ะทำงานร่วมกันได้ง่าย',
  diffGroup: 'ทิศที่ดีกับคนหนึ่งมักไม่ดีกับอีกคน ให้แต่ละคนมีมุมของตัวเอง',
  groupTerm: (a, ga, b, gb) => (ga === gb ? `ทั้งคู่อยู่กลุ่ม${FS.group[ga]} (${ga === 'East' ? '東四命' : '西四命'})` : `${a} กลุ่ม${FS.group[ga]} ${b} กลุ่ม${FS.group[gb]} (東四命 กับ 西四命)`),
}
