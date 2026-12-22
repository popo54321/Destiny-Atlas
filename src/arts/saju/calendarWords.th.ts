// The Thai words of the Korean Saju calendar. The English is in calendarWords.ts.
import { thaiYear } from '../../i18n/thai.ts'
import type { SajuCalendarWords } from './calendarWords.types.ts'

export const TH: SajuCalendarWords = {
  your: 'ของคุณ',
  s: (name) => ` ของ ${name}`,
  calendarTitle: 'ปฏิทินเกาหลี 만세력 · 음력 일진 และ 손 없는 날',
  year: 'ปี',
  month: 'เดือน',
  thisMonth: 'เดือนนี้',
  yearRange: (MIN, MAX) => `ปฏิทินนี้ครอบคลุมปี ${thaiYear(Number(MIN))} ถึง ${thaiYear(Number(MAX))}`,
  lunarDatesAndSolar: 'วันทางจันทรคติ (음력) และสารท (절기) ใช้เวลาเกาหลี ตามประกาศของสถาบันดาราศาสตร์และอวกาศเกาหลี บางวันจึงต่างจากปฏิทินจีนหนึ่งวัน แต่ละวันบอก 일진 (日辰 เสาวัน) และ 12직 (十二直 เจ้าวันสิบสองตัวที่ใช้เลือกวัน)',
  daysWhoseBranchClashes: (whose, x, dayBranch) => `วันที่กิ่งปะทะ (충) กับกิ่งวัน${whose} ${x} (${dayBranch}) มีเครื่องหมาย 충 กดที่วันเพื่อดูว่าวันนั้นเข้ากับดวงนี้ไหม`,
  today: 'วันนี้',
}
