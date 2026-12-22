// The Thai words of the Bazi reading views. The English is in viewWords.ts.
import { thaiYear } from '../../i18n/thai.ts'
import type { BaziViewWords } from './viewWords.types.ts'

export const TH: BaziViewWords = {
  fourPillars: 'สี่เสา',
  dayMaster: 'ธาตุประจำตัว',
  dayAndHourPillars: ' เสาวันและเสายามใช้',
  trueSolarTime: 'เวลาสุริยะจริง',
  clockTime: 'เวลานาฬิกา',
  minFromClock: (x, solarCorrectionMinutes) => ` (ห่างจากเวลานาฬิกา ${x}${solarCorrectionMinutes} นาที)`,
  emptySpot: 'จุดว่าง',
  none: 'ไม่มี',
  fiveElementBalance: 'สมดุลห้าธาตุ 五行',
  visible: (count) => `เห็นได้ ${count}`,
  visibleStemsAndBranches: 'เห็นได้ คือก้านฟ้าและกิ่งดินที่มองเห็นในดวง ส่วนเปอร์เซ็นต์คิดแบบ 10 แต้ม ก้านฟ้าแต่ละตัวได้ 10 แต้ม กิ่งดินแต่ละตัวได้ 10 แต้มแบ่งให้ก้านแฝงในนั้น (6/3/1, 7/3 หรือ 10) และนับกิ่งเดือนสองเท่าเพราะเป็นตัวกำหนดฤดู',
  yourLifeInTen: 'ชีวิตคุณทีละสิบปี (วัยจร 大運)',
  showTheTenYears: 'ดูสิบปีในวัยจรนี้',
  age: 'อายุ',
  now: 'ตอนนี้',
  periodTapHelp: 'กดช่วงไหนก็ได้เพื่อดูทีละปี คำบนคือเรื่องเด่นของ 5 ปีแรก คำล่างคือของ 5 ปีหลัง สีเขียวคือช่วงดี สีทองคือกลางๆ สีแดงคือช่วงที่ต้องระวัง',
  yearByYear: (startYear, endYear) => `ทีละปี ${thaiYear(Number(startYear))}–${thaiYear(Number(endYear))}`,
  yearlyPillarsIn: 'ปีจร 流年 ในวัยจร',
  year: 'ปี',
  overall: 'ภาพรวม',
  whatToExpect: 'สิ่งที่น่าจะเกิด',
  detailsForBaziReaders: 'รายละเอียดสำหรับคนที่ดูดวงจีนเป็น',
  notes: 'หมายเหตุ',
  noCommonSymbolicStars: 'ดวงนี้ไม่มีดาวพิเศษที่พบกันบ่อย',
  noCombinationsOrClashes: 'เสาในดวงของคุณไม่มีการประสานหรือการชงกัน',
  mingGua: 'เลขกัว',
  profileReading: 'คำทำนายดวงกำเนิด 八字批命',
}
