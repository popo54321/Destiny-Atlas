// Zi Wei Dou Shu's Year ahead words in Thai (see yearAheadWords.ts). Palaces are ตำหนัก, as in the
// Zi Wei word set (texts.th.ts).
import { PALACE_TH } from './texts.th.ts'
import type { DayReason } from './flow.ts'
import { monthStars, type ZiweiYaWords } from './yearAheadWords.ts'

const WHY: Record<DayReason['kind'], string> = {
  'lu-in': 'มีโชคลาภมาตรงเรื่องนี้',
  'lu-near': 'มีโชคลาภจากเรื่องใกล้กันมาช่วย',
  'hua-in': 'มีโอกาสได้นำหรือมีคนเห็นผลงาน',
  'ji-in': 'มีอุปสรรคตกตรงเรื่องนี้',
  'ji-near': 'มีอุปสรรคจากเรื่องใกล้กันมากดดัน',
  'ji-ming': 'มีอุปสรรคที่กระทบตัวคุณเอง',
  lucky: 'มีดาวช่วยอยู่ตรงนี้',
  harsh: 'มีดาวร้ายอยู่ตรงนี้',
}

export const ZIWEI_YA_TH: ZiweiYaWords = {
  monthTitle: (name) => `เดือนนี้${PALACE_TH[name].period}`,
  monthText: (good, caution, why) => `${why.length ? `${[...new Set(why.map((r) => WHY[r.kind]))].join(' ')} · ` : ''}${good ? `มีวันดี ${good} วัน` : 'ไม่มีวันดี'} ${caution ? `และมีวันที่ต้องระวัง ${caution} วัน` : 'และไม่มีวันที่ต้องระวัง'}`,
  monthTerm: (name, why) => `ตำหนักประจำเดือน (流月) ${name} ตำหนัก${PALACE_TH[name].en} นับตามเดือนจันทรคติ${why.length ? `: ${monthStars(why).join(' · ')}` : ''}`,
  yearTitle: (name) => `ตรุษจีน: ปีนี้${PALACE_TH[name].period}`,
  yearText: (name) => `ด้านนี้ของชีวิตคือ${PALACE_TH[name].theme}`,
  yearTerm: (name) => `ตำหนักประจำปี (流年) ${name} ตำหนัก${PALACE_TH[name].en}`,
}
