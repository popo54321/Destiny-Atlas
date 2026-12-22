// Korean Saju's Year ahead words in Thai (see yearAheadWords.ts).
import { MONTHS_TH } from '../../i18n/dates.ts'
import { thaiList as list } from '../../i18n/thai.ts'
import type { Verdict } from '../bazi/flow.ts'
import type { Samjae } from './sinsal.ts'
import { TH as SAJU_TH } from './words.th.ts'
import type { SajuFlowFacts, SajuYaWords } from './yearAheadWords.ts'

const SAMJAE_TITLE: Record<Samjae, string> = {
  들삼재: 'เข้าปีแรกในสามปีที่ต้องระวัง',
  눌삼재: 'เข้าปีที่สองในสามปีที่ต้องระวัง',
  날삼재: 'เข้าปีสุดท้ายในสามปีที่ต้องระวัง',
}
const SAMJAE_WAY: Record<Samjae, string> = { 들삼재: 'ขาเข้า', 눌삼재: 'ขาอยู่', 날삼재: 'ขาออก' }
const MONTH_TIP: Record<Verdict, string> = {
  favourable: 'เดือนนี้เป็นใจให้คุณ อยากขออะไร เริ่มอะไร หรือตัดสินใจเรื่องไหน ทำได้เลย',
  mixed: 'เดือนนี้กลางๆ เลือกทำสักเรื่องสองเรื่องแล้วทำให้เสร็จ',
  challenging: 'เดือนนี้ต้องเหนื่อยกว่าปกติ ทำแผนให้ง่าย พักให้มากขึ้น และเช็กรายละเอียดก่อนตกลงอะไร',
}
const YEAR_TIP: Record<Verdict, string> = {
  favourable: 'ปีนี้เป็นใจให้คุณ วางเรื่องใหญ่ไว้ทำปีนี้ได้',
  mixed: 'ปีนี้กลางๆ เลือกเรื่องสำคัญสักเรื่องสองเรื่องแล้วค่อยๆ ทำ',
  challenging: 'ปีนี้ต้องเหนื่อยกว่าปกติ ทำแผนให้ง่าย พักให้มากขึ้น และเช็กรายละเอียดก่อนตกลงอะไร',
}
const YEAR_WORD: Record<Verdict, string> = { favourable: 'เป็นปีที่ดีของคุณ', mixed: 'เป็นปีกลางๆ', challenging: 'เป็นปีที่ควรระวังหน่อย' }
/** What balances the person, and what to go gently with. */
const more = (f: SajuFlowFacts) =>
  [
    f.helps.length ? `ตัวช่วยคือ${list(f.helps.map((e) => SAJU_TH.energy(e)))}` : '',
    f.clash.length ? `เรื่อง${list(f.clash.map((k) => SAJU_TH.areaPlain[k]))}มักติดขัดง่าย ค่อยๆ ทำ ไม่ต้องรีบ` : '',
  ].filter(Boolean)
const under = (f: SajuFlowFacts) => (f.stemGod === f.branchGod ? '' : `มีเรื่อง${SAJU_TH.godPlain[f.branchGod]}ตามมาด้วย`)

export const SAJU_YA_TH: SajuYaWords = {
  monthTitle: (f) => `เด่นเรื่อง${SAJU_TH.godPlain[f.stemGod]}`,
  monthText: (f) => [under(f), MONTH_TIP[f.verdict], ...more(f)].filter(Boolean).join(' '),
  monthTerm: (f, d) => `월운 (月運) ${f.stem}${f.branch} เริ่มราววันที่ ${d.day} ${MONTHS_TH[d.month - 1]}`,
  yearTitle: (v) => `ขึ้นปีใหม่แบบเกาหลี ${YEAR_WORD[v]}`,
  yearText: (f) => [`ปีนี้เด่นเรื่อง${SAJU_TH.godPlain[f.stemGod]}`, under(f), YEAR_TIP[f.verdict], ...more(f)].filter(Boolean).join(' '),
  yearTerm: (f) => `세운 (歲運) ปี ${f.stem}${f.branch} นับจาก 입춘`,
  title: (kind) => SAMJAE_TITLE[kind],
  text: 'ตำราเกาหลีถือว่าทุกสิบสองปี ทุกคนมีสามปีที่ต้องระวัง ปีแบบนี้เรื่องใหญ่อย่าเพิ่งทุ่มหมดตัว เตรียมตัวให้พร้อม ระวังการลงทุนที่เสี่ยง สัญญา และการเดินทางเป็นพิเศษ',
  term: (stem, branch, kind) => `ปี 삼재 (三災) ${kind} ${SAMJAE_WAY[kind]} คือปี ${stem}${branch} นับจาก 입춘`,
}
