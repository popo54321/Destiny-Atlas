// Plain words for the Western calendar's day cells and day detail (ROADMAP 8e):
// the mood the Moon's sign gives a day, as a short word for the cell and a line
// for the detail. The sign names and degrees stay as small notes or under "Details".
import { thaiYear } from '../../i18n/thai.ts'
import { yearIn, eraYear } from '../../i18n/years.ts'
import type { Lang } from '../../i18n/lang.ts'
import type { Sign } from '../../astro/ephemeris.ts'

export interface WesternCalendarWords {
  art: string
  mood: Record<Sign, { short: string; text: string }>
  moodLine: (text: string) => string
  backwards: string
  forwards: string
  westernAstrologyCalendar: string
  year: string
  month: string
  yearRange: string
  timesHelp: string
  retrogradesIn: (year: number) => string
  whenAPlanetSeems: string
  to: string
  moonIn: string
  atNoon: string
  text: string
  noExactSlowPlanet: string
  planetaryHours: string
  /** In "Worked out for …". */
  birthPlace: string
  planetsAtNoon: string
}

const EN: WesternCalendarWords = {
  art: 'Western astrology',
  mood: {
    Aries: { short: 'Act fast', text: 'quick starts, sport and bold moves; tempers run short' },
    Taurus: { short: 'Slow and comfy', text: 'good food, money matters and anything that needs patience' },
    Gemini: { short: 'Talk, learn', text: 'messages, meetings, short trips and learning something new' },
    Cancer: { short: 'Home, family', text: 'home, family and looking after people; feelings run high' },
    Leo: { short: 'Shine, play', text: 'showing your work, parties, dates and creative play' },
    Virgo: { short: 'Tidy, fix', text: 'sorting, cleaning, health checks and careful detailed work' },
    Libra: { short: 'People, deals', text: 'meetings, making peace, partnerships and beauty' },
    Scorpio: { short: 'Dig deep', text: 'research, private talks and getting to the bottom of things' },
    Sagittarius: { short: 'Explore', text: 'travel, study, big plans and saying what you think' },
    Capricorn: { short: 'Hard work', text: 'serious work, plans and dealing with people in charge' },
    Aquarius: { short: 'Friends, ideas', text: 'friends, groups, new ideas and trying something different' },
    Pisces: { short: 'Rest, dream', text: 'rest, art, music, kindness and quiet time alone' },
  },
  moodLine: (t) => `A day for ${t}.`,
  backwards: 'goes backwards',
  forwards: 'moves forward',
  westernAstrologyCalendar: 'Western astrology calendar',
  year: 'Year',
  month: 'Month',
  get yearRange() {
    return `This calendar covers ${yearIn(1700, 'en')} to ${yearIn(2200, 'en')}.`
  },
  timesHelp: "Times are in this device's time zone. Each day shows the Moon's sign at noon, moon phases, planets changing sign and planets turning backwards (retrograde) or forwards.",
  retrogradesIn: (year) => `Retrograde periods in ${yearIn(year, 'en')}`,
  whenAPlanetSeems: 'When a planet seems to move backwards, its matters slow down and come back for review. Mercury retrograde is the best known: double-check messages, travel and contracts.',
  to: 'to',
  moonIn: 'Moon in',
  atNoon: 'at noon',
  text: '',
  noExactSlowPlanet: 'No exact slow-planet aspects to your chart on this day.',
  planetaryHours: 'Planetary hours',
  birthPlace: 'your birth place',
  planetsAtNoon: 'Planets at noon',
}

const TH: WesternCalendarWords = {
  art: 'โหราศาสตร์ตะวันตก',
  mood: {
    Aries: { short: 'ลงมือเร็ว', text: 'เริ่มอะไรเร็วๆ เล่นกีฬา และกล้าลงมือ แต่คนจะใจร้อนง่าย' },
    Taurus: { short: 'ช้าๆ สบายๆ', text: 'กินของอร่อย เรื่องเงิน และงานที่ต้องใจเย็น' },
    Gemini: { short: 'คุย เรียนรู้', text: 'ส่งข่าว นัดคุย เดินทางใกล้ๆ และเรียนเรื่องใหม่' },
    Cancer: { short: 'บ้าน ครอบครัว', text: 'เรื่องบ้าน ครอบครัว และดูแลคนอื่น แต่อารมณ์จะอ่อนไหวกว่าปกติ' },
    Leo: { short: 'สนุก ได้แสดงฝีมือ', text: 'ให้คนเห็นผลงาน งานเลี้ยง นัดกับคนที่ชอบ และงานสร้างสรรค์' },
    Virgo: { short: 'จัดระเบียบ', text: 'จัดของ ทำความสะอาด ตรวจสุขภาพ และงานละเอียด' },
    Libra: { short: 'พบปะ เจรจา', text: 'นัดพบ ปรับความเข้าใจ หาหุ้นส่วน และเรื่องความงาม' },
    Scorpio: { short: 'ค้นหาคำตอบ', text: 'ค้นคว้า คุยเรื่องส่วนตัว และหาต้นเหตุของเรื่อง' },
    Sagittarius: { short: 'เดินทาง เรียนรู้', text: 'เดินทาง เรียน วางแผนใหญ่ และพูดสิ่งที่คิด' },
    Capricorn: { short: 'ทำงานจริงจัง', text: 'งานจริงจัง วางแผน และติดต่อผู้ใหญ่' },
    Aquarius: { short: 'เพื่อน ไอเดีย', text: 'เพื่อน งานกลุ่ม ไอเดียใหม่ และลองอะไรที่ต่างไปจากเดิม' },
    Pisces: { short: 'พักผ่อน', text: 'พักผ่อน ศิลปะ ดนตรี ทำดีกับคนอื่น และอยู่เงียบๆ คนเดียว' },
  },
  moodLine: (t) => `วันนี้เหมาะกับ${t}`,
  backwards: 'เดินถอยหลัง',
  forwards: 'เดินหน้า',
  westernAstrologyCalendar: 'ปฏิทินโหราศาสตร์ตะวันตก',
  year: 'ปี',
  month: 'เดือน',
  get yearRange() {
    return `ปฏิทินนี้ดูได้ตั้งแต่ปี ${eraYear(1700, 'th')} ถึง ${thaiYear(2200)}`
  },
  timesHelp: 'เวลาทั้งหมดเป็นเวลาตามเขตเวลาของเครื่องนี้ แต่ละวันบอกราศีของดาวจันทร์ตอนเที่ยง ข้างขึ้นข้างแรม ดาวที่ย้ายราศี และดาวที่เริ่มเดินถอยหลังหรือกลับมาเดินหน้า',
  retrogradesIn: (year) => `ช่วงดาวเดินถอยหลังในปี ${thaiYear(year)}`,
  whenAPlanetSeems: 'เมื่อดาวดูเหมือนเดินถอยหลัง เรื่องที่เกี่ยวกับดาวนั้นมักช้าหรือต้องทำซ้ำ ที่รู้จักกันมากที่สุดคือดาวพุธเดินถอยหลัง ช่วงนั้นให้ตรวจข้อความ การเดินทาง และสัญญาให้ดีอีกรอบ',
  to: 'ถึง',
  moonIn: 'ดาวจันทร์อยู่',
  atNoon: 'ตอนเที่ยง',
  text: 'สว่าง ',
  noExactSlowPlanet: 'วันนี้ไม่มีเรื่องใหญ่เป็นพิเศษในดวงคุณ (ดาวเคลื่อนช้าไม่ได้ทำมุมกับดวง)',
  planetaryHours: 'ชั่วโมงดาว',
  birthPlace: 'สถานที่เกิดของคุณ',
  planetsAtNoon: 'ตำแหน่งดาวตอนเที่ยง',
}

export const WESTERN_CAL: Record<Lang, WesternCalendarWords> = { en: EN, th: TH }
