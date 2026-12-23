// The words of the Zi Wei reading views.

interface ZiweiViewWords {
  ziWeiDouShu: string
  needsBirthTime: string
  male: string
  female: string
  and: string
  profileReading: string
  noMainStar: string
  /** The board's year and month, and the year in twelve lines (YearSteps.tsx). */
  yearLabel: (y: number) => string
  yearBack: string
  yearNext: string
  monthLabel: (m: number) => string
  monthBack: string
  monthNext: string
  backToNow: string
  yearList: (y: number) => string
  wholeYear: string
  monthFeel: Record<'good' | 'neutral' | 'caution', string>
  monthText: (start: string, area: string) => string
}

const EN: ZiweiViewWords = {
  ziWeiDouShu: 'Zi Wei Dou Shu',
  needsBirthTime: 'Zi Wei Dou Shu needs the birth time: the two-hour period of birth decides the Life palace and where most stars fall. Add a birth time to see the chart.',
  male: 'Male',
  female: 'Female',
  and: ' and ',
  profileReading: 'Profile reading',
  noMainStar: 'no main star',
  yearLabel: (y) => `Year ${y}`,
  yearBack: 'The year before',
  yearNext: 'The year after',
  monthLabel: (m) => `Chinese month ${m}`,
  monthBack: 'The month before',
  monthNext: 'The month after',
  backToNow: 'Back to now',
  yearList: (y) => `${y}, area by area`,
  wholeYear: 'The whole year',
  monthFeel: { good: 'Good', neutral: 'Ordinary', caution: 'Take care' },
  monthText: (start, area) => `it starts on ${start}, and is mostly about ${area}`,
}

const TH: ZiweiViewWords = {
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

export const ZIWEI_VIEW_WORDS = { en: EN, th: TH }
