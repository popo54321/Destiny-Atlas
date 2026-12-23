// The words of the Korean Saju reading views.

interface SajuViewWords {
  koreanChartsRunRight: string
  atBirthTheRuling: (x: string | number, stem: string | number, role: string | number, day: string | number, term: string | number) => string
  profileReading: string
}

const EN: SajuViewWords = {
  koreanChartsRunRight: "Korean charts run right to left: 년주 (year) on the right, 시주 (hour) on the left. 십성 (ten gods) are read against the 일간. 지장간 (hidden stems) show 여기, 중기 and 정기 with the days each rules after the month's solar term (월률분야). 12운성 is your 일간's life stage in each branch; 자좌 is each stem's stage in its own branch. 12신살 are counted from the year branch (년) and from the day branch (일).",
  atBirthTheRuling: (x, stem, role, day, term) => `At birth the ruling stem (사령) was ${x}${stem} (${role}), day ${day} after ${term}.`,
  profileReading: 'Profile reading',
}

const TH: SajuViewWords = {
  koreanChartsRunRight: 'ผังดวงเกาหลีอ่านจากขวาไปซ้าย 년주 (เสาปี) อยู่ขวาสุด 시주 (เสาชั่วโมง) อยู่ซ้ายสุด 십성 (สิบเทพ) ดูเทียบกับ 일간 지장간 (ก้านแฝง) แสดง 여기 중기 และ 정기 พร้อมจำนวนวันที่แต่ละตัวคุมหลังสารทของเดือน (월률분야) 12운성 คือช่วงชีวิตของ 일간 ในแต่ละกิ่ง ส่วน 자좌 คือช่วงของก้านแต่ละตัวในกิ่งของเสาตัวเอง 12신살 นับจากกิ่งปี (년) และจากกิ่งวัน (일)',
  atBirthTheRuling: (x, stem, role, day, term) => `ตอนเกิด ก้านที่คุมเดือน (사령) คือ ${x}${stem} (${role}) วันที่ ${day} หลัง ${term}`,
  profileReading: 'คำทำนายดวงกำเนิด',
}

export const SAJU_VIEW_WORDS = { en: EN, th: TH }
