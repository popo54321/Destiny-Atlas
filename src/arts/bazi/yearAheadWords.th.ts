// Bazi's Year ahead words in Thai (see yearAheadWords.ts). The Ten Gods' themes come from the Bazi
// reading's Thai word set (words.th.ts) and the plain words from PLAIN_LUCK.
import { thaiList as list } from '../../i18n/thai.ts'
import { areasOf } from './areas.ts'
import type { Verdict } from './flow.ts'
import { PLAIN_LUCK, type PlainFacts } from './plainLuck.ts'
import { splitAreas, type BaziYaWords } from './yearAheadWords.ts'
import { TH as BAZI_TH } from './words.th.ts'

const VERDICT: Record<Verdict, string> = { favourable: 'ปีที่ดี', mixed: 'ปีกลางๆ มีทั้งดีและไม่ดี', challenging: 'ปีที่ต้องระวัง' }

/** A Bazi month in plain words: what each half brings, whether it helps, and where to take care. */
function baziMonth(f: PlainFacts): string {
  const theme = BAZI_TH.rolePlain
  const tone = (t: PlainFacts['stemTone']) => (t === 'good' ? ' และไปได้ดี' : t === 'bad' ? ' แต่ต้องเหนื่อยกว่าปกติ' : '')
  const a = theme[f.stemGod].theme
  const b = theme[f.branchGod].theme
  const both = f.stemTone && f.stemTone === f.branchTone
  const head =
    a === b
      ? `ทั้งเดือนเด่นเรื่อง${a}${tone(f.stemTone ?? f.branchTone)}`
      : both
        ? `ต้นเดือนเด่นเรื่อง${a} ปลายเดือนเด่นเรื่อง${b} ${f.stemTone === 'good' ? 'ทั้งสองช่วงไปได้ดี' : 'ทั้งสองช่วงต้องเหนื่อยกว่าปกติ'}`
        : `ต้นเดือนเด่นเรื่อง${a}${tone(f.stemTone)} ปลายเดือนเด่นเรื่อง${b}${tone(f.branchTone)}`
  const { care, help, both: mixed } = splitAreas(areasOf(f))
  const area = PLAIN_LUCK.th.area
  return [head, care.length ? `ระวัง${list(care.map((k) => `เรื่อง${area[k]}`))}` : '', help.length ? `มีคนช่วย${list(help.map((k) => `เรื่อง${area[k]}`))}` : '', mixed.length ? `${list(mixed.map((k) => `เรื่อง${area[k]}`))}มีทั้งคนช่วยและเรื่องขัดใจ` : ''].filter(Boolean).join(' ')
}

export const BAZI_YA_TH: BaziYaWords = {
  monthTitle: (f) => {
    const s = PLAIN_LUCK.th.godShort
    return f.stemGod === f.branchGod || s[f.stemGod] === s[f.branchGod] ? `เด่นเรื่อง${s[f.stemGod]}ทั้งเดือน` : `ต้นเดือนเรื่อง${s[f.stemGod]} ปลายเดือนเรื่อง${s[f.branchGod]}`
  },
  monthText: baziMonth,
  monthTerm: (gz) => `เสาเดือน ${gz} (月柱) เดือนจีนเริ่มราววันที่ 6`,
  yearTitle: (v) => `เปลี่ยนปีจีน: โดยรวมเป็น${VERDICT[v]}สำหรับคุณ`,
  yearTerm: (gz) => `ปี ${gz} (流年) นับจาก 立春 วันเริ่มฤดูใบไม้ผลิตามปฏิทินสุริยคติจีน`,
  luckTitle: 'เริ่มช่วงสิบปีใหม่ของชีวิต',
  luckTerm: (stem, branch) => `วัยจรสิบปี ${stem}${branch} (大運)`,
  yearText: PLAIN_LUCK.th.year,
  periodText: PLAIN_LUCK.th.period,
}
