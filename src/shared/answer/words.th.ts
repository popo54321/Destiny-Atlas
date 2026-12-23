// The Thai words of the shared "Adjust" row and folds. The English is in words.ts.
import type { AnswerWords } from './words.types.ts'

export const TH: AnswerWords = {
  adjust: 'เปลี่ยนตัวเลือก',
  done: 'เสร็จ',
  hide: 'ซ่อน',
  showingSome: (shown, total) => `แสดง ${shown} จาก ${total}`,
  showingAll: (total) => `แสดงทั้งหมด ${total}`,
  clearFilters: 'ล้างตัวกรอง',
  artsToShow: 'ศาสตร์ที่จะแสดง',
  show: 'แสดง:',
  showAllArts: 'แสดงทั้งหมด',
  clearAllArts: 'ล้างทั้งหมด',
}
