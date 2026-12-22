// The Thai words of the lucky colours view. The English is in viewWords.ts.
import type { LuckViewWords } from './viewWords.types.ts'

export const TH: LuckViewWords = {
  number: 'เลข',
  numbers: 'เลข',
  forWhat: 'เรื่อง',
  everyone: 'ทุกคน',
  mine: 'ตามวันเกิดคุณ',
  skip: 'เลี่ยง',
  whyFold: 'ดูเหตุผลและเลขมงคล',
  tableTitle: (weekday) => `สีมงคล${weekday}`,
  share: 'แชร์ตารางสีเป็นรูป',
  skipRow: 'สีที่ควรเลี่ยง',
}
