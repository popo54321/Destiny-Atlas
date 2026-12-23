// Plain words for the Western chart card on the Readings page: everyday words
// first, the astrology term after them in small grey type. Same idea as
// src/arts/bazi/plainChart.ts. The reading text itself lives in words.ts.
import type { Lang } from '../../i18n/lang.ts'
import type { Dignity } from './western.ts'

type Labelled = [string, string]

export interface WesternViewWords {
  title: Labelled
  noTime: string
  noPlace: string
  rising: Labelled
  career: Labelled
  houses: Labelled
  options: { placidus: string; whole: string; equal: string }
  lines: string
  details: string
  method: string
  col: { planet: Labelled; sign: Labelled; house: Labelled; strength: Labelled }
  houseTerm: (h: number) => string
  area: string[]
  dignity: Record<Dignity, string>
  ordinary: string
  retro: Labelled
  birthChartWheel: string
  wheelRising: string
  risingSignAscendantHow: string
  yourReading: string
}

const EN: WesternViewWords = {
  title: ['Your birth chart', 'natal chart'],
  noTime: 'No birth time, so the parts of life (houses) and how you come across (the rising sign) are left out, along with what helps you and what this year is about, and the Moon is given as the stretch it covered that day, with its links to the other planets left out.',
  noPlace: 'Add your birth place to see the parts of life (houses), how you come across (the rising sign), what helps you and what this year is about.',
  rising: ['How you come across', 'rising sign, Ascendant'],
  career: ['Where your career points', 'Midheaven, MC'],
  houses: ['How to draw the parts of life (if unsure, leave it as it is)', 'house system'],
  options: { placidus: 'Placidus (most common today)', whole: 'Whole sign (the oldest way)', equal: 'Equal' },
  lines:
    'The lines in the wheel join planets that affect each other: blue for an easy link, red for a tense one (aspects). The small numbers are the twelve parts of life (houses).',
  details: 'Details for Western astrology readers',
  method: 'Tropical zodiac: the signs are measured from the spring equinox, as in most Western astrology.',
  col: {
    planet: ['Planet and the side of you it shows', 'planet or point'],
    sign: ['Where it sits', 'sign and degree'],
    house: ['Part of life', 'house'],
    strength: ['How strong', 'dignity'],
  },
  houseTerm: (h) => `house ${h}`,
  area: ['yourself', 'money', 'talking and short trips', 'home', 'fun and romance', 'daily work and health', 'partners', 'shared money and deep change', 'travel and beliefs', 'career', 'friends and hopes', 'rest and hidden things'],
  dignity: { domicile: 'strong, at home', exaltation: 'at its best', detriment: 'uneasy', fall: 'at its weakest' },
  ordinary: 'ordinary',
  retro: ['seems to move backwards', 'retrograde ℞'],
  birthChartWheel: 'Birth chart wheel',
  wheelRising: 'Rising',
  risingSignAscendantHow: 'Rising sign (Ascendant): how you come across',
  yourReading: 'Your reading',
}

const TH: WesternViewWords = {
  title: ['ดวงกำเนิดของคุณ', 'ดวงกำเนิดแบบตะวันตก'],
  noTime: 'ถ้าใส่เวลาเกิด จะเห็นเพิ่มว่าคนอื่นมองคุณแบบไหน (ลัคนา) ดวงแต่ละเรื่องในชีวิต (เรือน) อะไรช่วยคุณ และปีนี้เรื่องไหนเด่น ตอนนี้ดาวจันทร์บอกได้แค่ช่วงที่เดินผ่านในวันนั้น และไม่ได้ใส่มุมกับดาวอื่น',
  noPlace: 'ถ้าใส่สถานที่เกิด จะเห็นเพิ่มว่าคนอื่นมองคุณแบบไหน (ลัคนา) ดวงแต่ละเรื่องในชีวิต (เรือน) อะไรช่วยคุณ และปีนี้เรื่องไหนเด่น',
  rising: ['คนอื่นมองคุณแบบไหน', 'ลัคนา'],
  career: ['การงานไปทางไหน', 'จุดกลางฟ้า'],
  houses: ['วิธีแบ่งเรื่องในชีวิต (ไม่แน่ใจก็ใช้แบบที่เลือกไว้)', 'ระบบเรือน'],
  options: { placidus: 'พลาซิดัส (ใช้มากที่สุดในปัจจุบัน)', whole: 'เรือนเต็มราศี (แบบเก่าแก่ที่สุด)', equal: 'เรือนเท่ากัน' },
  lines: 'เส้นในวงดวงโยงดาวที่ส่งผลถึงกัน สีน้ำเงินคือเข้ากันดี สีแดงคือขัดกัน (มุมดาว) ตัวเลขเล็กๆ คือเรื่องในชีวิต 12 เรื่อง (เรือน)',
  details: 'รายละเอียดสำหรับคนที่ดูดวงตะวันตกเป็น',
  method: 'ใช้จักรราศีแบบสายนะ นับราศีจากวันวสันตวิษุวัต ตามที่โหราศาสตร์ตะวันตกส่วนใหญ่ใช้',
  col: {
    planet: ['ดาวและนิสัยที่ดาวบอก', ''],
    sign: ['อยู่ราศีไหน', ''],
    house: ['เรื่องในชีวิต', 'เรือน'],
    strength: ['ส่งผลแค่ไหน', 'กำลังดาว'],
  },
  houseTerm: (h) => `เรือนที่ ${h}`,
  area: ['ตัวเอง', 'เงิน', 'การพูดคุยและการเดินทางใกล้', 'บ้าน', 'ความสนุกและความรัก', 'งานประจำวันและสุขภาพ', 'คู่ชีวิตและหุ้นส่วน', 'เงินที่ใช้ร่วมกับคนอื่นและการเปลี่ยนแปลงครั้งใหญ่', 'การเดินทางและความเชื่อ', 'การงาน', 'เพื่อนและความหวัง', 'การพักผ่อนและเรื่องที่ไม่มีใครรู้'],
  dignity: { domicile: 'ส่งผลมาก (อยู่ราศีของตัวเอง)', exaltation: 'ส่งผลมากที่สุด', detriment: 'ส่งผลไม่เต็มที่', fall: 'ส่งผลน้อยที่สุด' },
  ordinary: 'ปกติ',
  retro: ['ดูเหมือนเดินถอยหลัง', 'พักร์ ℞'],
  birthChartWheel: 'วงดวงกำเนิด',
  wheelRising: 'ลัคนา',
  risingSignAscendantHow: 'ลัคนา คนอื่นมองคุณแบบไหน',
  yourReading: 'คำทำนายดวงกำเนิด',
}

export const WESTERN_VIEW: Record<Lang, WesternViewWords> = { en: EN, th: TH }
