// The Thai words of the Flying Stars reading views. The English is in viewWords.ts.
import type { FlyingstarsViewWords } from './viewWords.types.ts'
import { thaiYear } from '../../i18n/thai.ts'
import { eraName, getYears } from '../../i18n/years.ts'

export const TH: FlyingstarsViewWords = {
  fengShuiFlyingStars: 'ฮวงจุ้ยดาวเหิน',
  yourHomes: 'บ้านของคุณ',
  saveThePlacesYou: 'บันทึกบ้านหรือที่ทำงาน ข้อมูลเก็บไว้ในเครื่องนี้ แยกตามแต่ละคน',
  office: 'ที่ทำงาน',
  home: 'บ้าน',
  addAHome: 'เพิ่มบ้าน',
  removeConfirm: (name) => `ลบ ${name} ใช่ไหม`,
  profileReading: 'คำทำนายดวงกำเนิด',
  yourDirections: 'ทิศของคุณ ทิศใต้อยู่ด้านบน',
  name: 'ชื่อ',
  facingDegrees: 'องศาหน้าบ้าน',
  get yearBuiltOrMoved() {
    return `ปีที่สร้างหรือย้ายเข้า (${eraName(getYears('th'), 'th')})`
  },
  get yearExample() {
    return `เช่น ${thaiYear(2019)}`
  },
  save: 'บันทึก',
  cancel: 'ยกเลิก',
  edit: 'แก้ไข',
  remove: 'ลบ',
  peopleAndHealth: 'คนและสุขภาพ',
  moneyAndActivity: 'เงินและงาน',
  suits: 'เหมาะกับ:',
  flyingStarChartSouth: 'ผังดาวเหิน ทิศใต้อยู่ด้านบน',
  centre: 'กลาง',
  mountainStar: 'ดาวภูเขา 山星',
  facingStar: 'ดาวหน้าบ้าน 向星',
  baseStar: 'ดาวยุค 運星',
  yearStar: 'ดาวประจำปี 年星',
  monthStar: 'ดาวประจำเดือน 月星',
  compassLabel: (x) => `เข็มทิศ 24 ทิศย่อย หน้าบ้านหัน ${x} องศา`,
}
