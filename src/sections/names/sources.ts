// Where the name and number rules come from. Each page with an address was opened while writing
// (17 and 22 December 2026). The letter values and the 1–100 meanings are the ones the
// numerology art already uses (src/arts/numerology/thaiNumbers.ts, thaiTexts.ts). Titles are the
// pages' own, so they stay in Thai in both languages.
import type { Source } from '../content.types.ts'

const LETTER_VALUES: Source = { title: 'เลขศาสตร์: ค่าตัวอักษรไทย', by: 'sinsae.com, s-momclub.com, programcalculator.com' }
const TOTALS: Source = { title: 'ความหมายของเลข 1-100', by: 'Sanook Horoscope', url: 'https://www.sanook.com/horoscope/84525/' }

export const NAME_SOURCES: readonly Source[] = [
  { title: '400+ ไอเดีย ตั้งชื่อลูกชาย ลูกสาว สมัยใหม่ พร้อมความหมาย ตามวันเกิด', by: 'Wongnai', url: 'https://www.wongnai.com/articles/baby-names' },
  { title: 'ตั้งชื่อให้ถูกโฉลกของตนเอง ตามหลักทักษาปกรณ์', by: 'Sanook Horoscope', url: 'https://www.sanook.com/horoscope/238457/' },
  { title: 'ศาสตร์แห่งการตั้งชื่อมงคล : อายตนะ 6', by: 'Thaibabyname.com', url: 'https://www.thaibabyname.com/astrology_ayatana6.asp' },
  { title: 'วิเคราะห์ตั้งชื่อ ตามหลักอายตนะ 6', by: '79hora.com', url: 'https://79hora.com/%E0%B8%9A%E0%B8%97%E0%B8%84%E0%B8%A7%E0%B8%B2%E0%B8%A1%E0%B8%94%E0%B8%B9%E0%B8%94%E0%B8%A7%E0%B8%87-5.html' },
  LETTER_VALUES,
  TOTALS,
]

/** The name finder: every meaning is from the dictionary, the letters and numbers from the same guides as the name check, and the rule for registering a name from the ministry's manual. */
export const FIND_SOURCES: readonly Source[] = [
  { title: 'พจนานุกรม ฉบับราชบัณฑิตยสถาน พ.ศ. 2554', by: 'Office of the Royal Society, Thailand', year: 2011, url: 'https://dictionary.orst.go.th/' },
  { title: 'คู่มือทางการทะเบียน: ทะเบียนชื่อบุคคล', by: 'Department of Provincial Administration, Ministry of Interior', url: 'https://www.bora.dopa.go.th/?p=36845' },
  ...NAME_SOURCES,
]

export const PHONE_SOURCES: readonly Source[] = [
  { title: 'เบอร์มงคล ผลรวมเบอร์โทรศัพท์แบบไหนเสริมพลังแห่งโชคลาภ', by: 'Thairath Online', year: 2021, url: 'https://www.thairath.co.th/horoscope/belief/2272055' },
  { title: 'เลขศาสตร์ไทย — คู่มือฉบับสมบูรณ์ เบอร์มงคล ชื่อมงคล', by: 'thaksa.ai', url: 'https://thaksa.ai/guide/thai-numerology' },
  { title: 'เบอร์มงคลคนเกิดวันศุกร์ เลขกาลกิณี เลขเสริมดวง คู่เลขและผลรวมที่ดี', by: 'tarotmod.com', url: 'https://tarotmod.com/phone-numerology/born-friday/' },
  TOTALS,
  { title: 'ความหมายคู่เลข', by: 'simdeedonjai.com, muutelu.com' },
]

export const PLATE_SOURCES: readonly Source[] = [
  { title: 'แนะนำวิธีเลือกเลขทะเบียนรถมงคล 2569', by: 'Wongnai', year: 2026, url: 'https://www.wongnai.com/articles/lucky-car-registration' },
  LETTER_VALUES,
  TOTALS,
]

export const HOUSE_SOURCES: readonly Source[] = [
  { title: 'บ้านเลขที่มงคลแบบไหน อยู่แล้วดี? ดูฮวงจุ้ยบ้านจากผลรวมเลขที่บ้าน', by: 'Wongnai', year: 2025, url: 'https://www.wongnai.com/articles/house-number-numerology' },
  { title: 'ทำนายผลรวมเลขที่บ้าน 1-9', by: 'Sanook Horoscope', url: 'https://www.sanook.com/horoscope/329538/' },
]

export const BANK_SOURCES: readonly Source[] = [
  { title: 'ผลรวมของเลขบัญชีบอกอะไรเกี่ยวกับการเงิน', by: 'ดวง Live, LINE Today', url: 'https://today.line.me/th/v3/article/Yal9eZ8' },
  { title: 'เลขบัญชีธนาคารกับเรือนทรัพย์ของคุณ', by: 'MuCraft', year: 2026, url: 'https://mucraft.in.th/th/blog/bank-account-numerology-wealth-house' },
]
