// Flying Stars feng shui's Read together words in Thai (see togetherWords.ts).
import { PALACE_TH as DIR_TH } from '../../core/luoshu/index.ts'
import { thaiList as list } from '../../i18n/thai.ts'
import type { MansionStar, Palace } from './flyingstars.ts'
import type { FlyingStarsTogetherWords } from './togetherWords.ts'
import { TH as FS } from './words.th.ts'

/** "ทิศเหนือ", or the middle. */
const dir = (p: Palace) => (p === 'C' ? 'ตรงกลาง' : `ทิศ${DIR_TH[p]}`)

const USE: Partial<Record<MansionStar, string>> = {
  shengQi: 'เงินและความก้าวหน้า',
  tianYi: 'สุขภาพ',
  yanNian: 'ความรักและคนรอบตัว',
  fuWei: 'ความสงบ การเรียน และการนอน',
}

export const FLYINGSTARS_TOGETHER_TH: FlyingStarsTogetherWords = {
  gua: 'เลขทิศประจำตัว (เลขกัว 命卦)',
  guaValue: (kua, group) => `${kua} (ลักษณ์ ${FS.kua[kua].trigram} กลุ่ม${FS.group[group]})`,
  good: 'ทิศที่ควรหันหน้าเวลานั่งทำงาน หรือหันหัวเตียงไป',
  avoid: 'ทิศที่ไม่ควรหันหน้าหรือหันหัวเตียงไป',
  goodValue: (xs) => list(xs.map(({ dir: d, m }) => `${dir(d)} เรื่อง${USE[m]} (${FS.mansion[m].zh})`)),
  avoidValue: (xs) => {
    const last = xs[xs.length - 1]
    return `${list(xs.map((x) => dir(x.dir)))} โดยเฉพาะ${dir(last.dir)} (${FS.mansion[last.m].zh})`
  },
  home: 'บ้านของคุณ',
  homeValue: (front, term) => `หน้าบ้านหัน${dir(front)} (${term}) กดดูดวงแบบเต็มจะเห็นว่าห้องไหนเหมาะกับอะไร`,
  noHome: 'ยังไม่ได้เพิ่มบ้าน กดดูดวงแบบเต็มของฮวงจุ้ยแล้วเพิ่มบ้าน จะเห็นว่าห้องไหนเหมาะกับอะไร',
}
