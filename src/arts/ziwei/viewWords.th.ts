// The Thai words of the Zi Wei reading views. The English is in viewWords.ts.
import type { ZiweiViewWords } from './viewWords.types.ts'

export const TH: ZiweiViewWords = {
  ziWeiDouShu: 'จื่อเวยโต้วซู่',
  needsBirthTime: 'จื่อเวยโต้วซู่ต้องใช้เวลาเกิด เพราะยามเกิด (ช่วงละสองชั่วโมง) บอกตำหนักชีวิตและตำแหน่งของดาวส่วนใหญ่ ใส่เวลาเกิดแล้วจะเห็นผังดวง',
  male: 'ชาย',
  female: 'หญิง',
  and: ' และ',
  profileReading: 'คำทำนายดวงกำเนิด',
  noMainStar: 'ไม่มีดาวหลัก',
  yearLabel: (y) => `ปี ${y}`,
  yearBack: 'ปีก่อนหน้า',
  yearNext: 'ปีถัดไป',
  monthLabel: (m) => `เดือนจีนที่ ${m}`,
  monthBack: 'เดือนก่อนหน้า',
  monthNext: 'เดือนถัดไป',
  backToNow: 'กลับมาปัจจุบัน',
  yearList: (y) => `ปี ${y} ทีละเรื่อง`,
  wholeYear: 'ทั้งปี',
  monthFeel: { good: 'ดี', neutral: 'ธรรมดา', caution: 'ต้องระวัง' },
  monthText: (start, area) => `เริ่ม ${start} เรื่องหลักคือ${area}`,
}
