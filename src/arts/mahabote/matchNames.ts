// Mahabote on the Compatibility page: the page's name for it, and what it compares.
import type { MatchNames } from '../../match/names.ts'

const partners = {
  method: { en: 'the four pairs of birth days that old Burmese lists call partners', th: 'คู่วันเกิดสี่คู่ที่ตำราพม่าเก่าเรียกว่าคู่ครองคู่ค้า' },
  looksAt: { en: 'the weekdays you were born on', th: 'วันในสัปดาห์ที่ทั้งสองคนเกิด' },
}

export const mahaboteMatchNames: MatchNames = {
  name: { en: 'Burmese Mahabote', th: 'มหาภูติพม่า' },
  method: {
    en: 'six old lists of pairs of birth days, with Wednesday split at noon. Joining them in one answer is the app’s own arrangement',
    th: 'คู่วันเกิดจากหกรายการในตำราเก่า แบ่งวันพุธตอนเที่ยง แอปเอาทั้งหกรายการมารวมเป็นคำตอบเดียวเอง',
  },
  looksAt: partners.looksAt,
  work: partners,
}
