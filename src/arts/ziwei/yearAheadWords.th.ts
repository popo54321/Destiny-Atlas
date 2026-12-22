// Zi Wei Dou Shu's Year ahead words in Thai (see yearAheadWords.ts). Palaces are ตำหนัก, as in the
// Zi Wei word set (texts.th.ts).
import { PALACE_TH } from './texts.th.ts'
import { LAYER_TH } from './layerWords.th.ts'
import type { DayReason } from './flow.ts'
import { monthStars, type ZiweiYaWords } from './yearAheadWords.ts'

const WHY: Record<DayReason['kind'], string> = {
  'lu-in': 'มีโชคเรื่องนี้',
  'lu-near': 'มีโชคจากเรื่องอื่นมาช่วย',
  'hua-in': 'อาจได้เป็นผู้นำหรือมีคนเห็นผลงาน',
  'ji-in': 'เรื่องนี้อาจติดขัด',
  'ji-near': 'อาจติดขัดเพราะเรื่องอื่น',
  'ji-ming': 'คุณอาจกังวลหรือเหนื่อยกว่าปกติ',
  lucky: 'มีคนพร้อมช่วย',
  harsh: 'อาจไม่ค่อยราบรื่น ให้ใจเย็นๆ',
}

export const ZIWEI_YA_TH: ZiweiYaWords = {
  monthTitle: (name) => `เดือนนี้${PALACE_TH[name].period}`,
  monthText: (good, caution, why) => `${why.length ? `${[...new Set(why.map((r) => WHY[r.kind]))].join(' ')} · ` : ''}${good ? `มีวันดี ${good} วัน` : 'ไม่มีวันดี'} ${caution ? `และมีวันที่ต้องระวัง ${caution} วัน` : 'และไม่มีวันที่ต้องระวัง'}${good || caution ? ' ดูวันได้ในปฏิทินจื่อเวย' : ''}`,
  monthTerm: (name, why) => `ตำหนักประจำเดือน (流月) ${name} ตำหนัก${PALACE_TH[name].en} นับตามเดือนจันทรคติ${why.length ? `: ${monthStars(why).join(' · ')}` : ''}`,
  yearTitle: (name) => `ตรุษจีน: ปีนี้${PALACE_TH[name].period}`,
  yearText: (name, word) => `เรื่องที่เด่นคือ${PALACE_TH[name].theme} ${LAYER_TH.word[word]}`,
  yearTerm: (name) => `ตำหนักประจำปี (流年) ${name} ตำหนัก${PALACE_TH[name].en}`,
}
