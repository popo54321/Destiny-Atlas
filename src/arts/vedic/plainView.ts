// Plain words for the Vedic chart card on the Readings page: everyday words
// first, the Jyotish term after them in small grey type. Same idea as
// src/arts/bazi/plainChart.ts. The reading text itself lives in words.ts.
import type { Lang } from '../../i18n/lang.ts'
import type { DoshaStatus } from './words.ts'

export type Labelled = [string, string]

export interface VedicViewWords {
  title: Labelled
  rising: Labelled
  feelings: Labelled
  core: Labelled
  chapterNow: Labelled
  starTerm: (pada: number) => string
  noLagna: (timeKnown: boolean) => string
  style: string
  north: string
  south: string
  charts: { d1: Labelled; d9: Labelled; d10: Labelled }
  northNote: string
  southNote: string
  legend: string
  details: string
  /** The marriage and career charts five minutes earlier or later. */
  nearChart: (chart: string, earlier: string, later: string) => string
  nearCheck: string
  method: (ayanamsa: string) => string
  d9Line: string
  col: { planet: Labelled; house: Labelled; strength: Labelled; star: Labelled }
  inSign: string
  risingRow: Labelled
  houseTerm: (h: number) => string
  starLord: (pada: number, lord: string) => string
  dignity: Record<string, string>
  flag: { retro: Labelled; combust: Labelled; vargottama: Labelled }
  dayTitle: Labelled
  moonDay: (day: number, waxing: boolean) => string
  limbs: { tithi: string; vara: string; nak: string; yoga: string; karana: string }
  limbTerm: { tithi: string; vara: string; nak: string; yoga: string; karana: string }
  chaptersTitle: Labelled
  /** `years` is ready to read: "8 years", "5 months". */
  chaptersNote: (lord: string, years: string) => string
  yearsLeft: (years: number) => string
  extrasTitle: Labelled
  noYoga: string
  /** The fold that holds the patterns something else softens. */
  softer: string
  doshaStatus: Record<DoshaStatus, string>
  saturnTitle: Labelled
  saturnNow: string
  saturnNot: (sign: string, nth: string) => string
  saturnIn: (sign: string) => string
  lagna: string
  yourReading: string
}

const EN: VedicViewWords = {
  title: ['Your Indian birth chart', 'ज्योतिष, Jyotish'],
  rising: ['How you come across', 'lagna, rising sign'],
  feelings: ['Your feelings', 'Moon sign and birth star'],
  core: ['Your core self', 'Sun sign'],
  chapterNow: ['Life chapter now', 'dasha'],
  starTerm: (pada) => `pada ${pada}`,
  noLagna: (timeKnown) =>
    `${timeKnown ? 'Add your birth place to find how you come across (the lagna).' : 'No birth time, so how you come across (the lagna) is unknown.'} The chart counts the parts of life from the Moon’s sign instead (Chandra lagna). If the Moon changed birth star that day, the star and the life-chapter dates may be off.`,
  style: 'Two ways to draw the same chart. Pick the one you find easier to read:',
  north: 'North Indian',
  south: 'South Indian',
  charts: { d1: ['Main chart', 'Rasi D1'], d9: ['Marriage chart', 'Navamsa D9'], d10: ['Career chart', 'Dasamsa D10'] },
  northNote:
    'North Indian style: the top diamond is you (the 1st house, lagna) and the other eleven parts of life run anticlockwise from it. The small numbers are the signs (1 Aries to 12 Pisces).',
  southNote: 'South Indian style: the signs stay in fixed places (Pisces top left, then clockwise), and the box marked Asc with a slanted line is how you come across (lagna).',
  legend:
    'Su Sun, Mo Moon, Ma Mars, Me Mercury, Ju Jupiter, Ve Venus, Sa Saturn, Ra Rahu, Ke Ketu. ᴿ means the planet seems to move backwards (retrograde), ᶜ that it is hidden by the Sun (combust). Green is strong, red at its weakest. The marriage chart shows marriage and inner strength; the career chart shows your work.',
  details: 'Details for Indian astrology readers',
  nearChart: (chart, earlier, later) =>
    `${chart}: it would start from ${[earlier && `${earlier} if you were born five minutes earlier`, later && `${later} if ${earlier ? '' : 'you were born '}five minutes later`].filter(Boolean).join(', or from ')}.`,
  nearCheck: 'Check the time on your birth certificate before you rely on this part.',
  method: (a) =>
    `Worked out the way most Indian astrologers and apps do by default: signs measured against the fixed stars (sidereal zodiac, Lahiri or Chitrapaksha ayanamsa ${a}), one whole sign for each part of life (whole-sign houses), and the average path of Rahu and Ketu (mean nodes).`,
  d9Line: 'Signs in the marriage chart (navamsa D9):',
  col: {
    planet: ['Planet and what it brings', 'graha, rashi'],
    house: ['Part of life', 'house, bhava'],
    strength: ['How strong', 'dignity'],
    star: ['What its star adds', 'nakshatra, pada and lord'],
  },
  risingRow: ['You, as others see you', 'lagna'],
  inSign: 'in',
  houseTerm: (h) => `house ${h}`,
  starLord: (pada, lord) => `pada ${pada}, ruled by ${lord}`,
  dignity: {
    exalted: 'at its strongest',
    moolatrikona: 'very strong',
    'own sign': 'strong, at home',
    'great friend': 'well supported',
    friend: 'comfortable',
    neutral: 'average',
    enemy: 'uneasy',
    'great enemy': 'under strain',
    debilitated: 'at its weakest',
  },
  flag: {
    retro: ['seems to move backwards', 'retrograde'],
    combust: ['hidden by the Sun', 'combust'],
    vargottama: ['extra steady', 'vargottama'],
  },
  dayTitle: ['The day you were born', 'पञ्चाङ्ग, birth panchang'],
  moonDay: (day, waxing) => `day ${day} of the ${waxing ? 'waxing' : 'waning'} Moon`,
  limbs: { tithi: 'Moon day', vara: 'Weekday', nak: 'Moon’s star', yoga: 'Sun and Moon together', karana: 'Half of the Moon day' },
  limbTerm: { tithi: 'tithi', vara: 'vara', nak: 'nakshatra', yoga: 'yoga', karana: 'karana' },
  chaptersTitle: ['Your life chapters', 'विंशोत्तरी दशा, Vimshottari dasha'],
  yearsLeft: (y) => {
    const n = y < 1 ? Math.max(1, Math.round(y * 12)) : Math.round(y)
    return `${n} ${y < 1 ? 'month' : 'year'}${n === 1 ? '' : 's'}`
  },
  chaptersNote: (lord, years) =>
    `Each chapter of life is ruled by a planet. You were born partway through the ${lord} chapter, with about ${years} left of it. Tap a chapter to see the shorter ones inside it (antardashas).`,
  extrasTitle: ['Special strengths and patterns to check', 'योग yogas and दोष doshas'],
  noYoga: 'No special strength stands out on its own in your chart.',
  softer: 'Softened by something else in your chart',
  doshaStatus: { present: 'present', cancelled: 'there, but cancelled by other parts of your chart', absent: 'not present' },
  saturnTitle: ['Saturn’s slower years', 'साढ़े साती, Sade Sati'],
  saturnNow: 'You are in Saturn’s slower years now.',
  saturnNot: (sign, nth) => `Not now. Saturn is in ${sign}, the ${nth} sign from your Moon.`,
  saturnIn: (sign) => `Saturn is in ${sign}.`,
  lagna: 'Lagna',
  yourReading: 'Your reading',
}

const TH: VedicViewWords = {
  title: ['ดวงกำเนิดแบบอินเดีย', 'ज्योतिष ดวงอินเดีย'],
  rising: ['คนอื่นมองคุณแบบไหน', 'ลัคนา'],
  feelings: ['ความรู้สึกและจิตใจ', 'ราศีและกลุ่มดาวที่ดวงจันทร์อยู่ตอนเกิด'],
  core: ['ตัวตนของคุณ', 'ราศีของดาวอาทิตย์'],
  chapterNow: ['ช่วงชีวิตตอนนี้', 'ทศา'],
  starTerm: (pada) => `บาทที่ ${pada}`,
  noLagna: (timeKnown) =>
    `ถ้าใส่${timeKnown ? 'สถานที่เกิด' : 'เวลาเกิด'} จะรู้ว่าคนอื่นมองคุณแบบไหน (ลัคนา) ตอนนี้แอปนับเรื่องต่างๆ ในชีวิตจากราศีของดาวจันทร์แทน (จันทรลัคนา) ถ้าวันนั้นดวงจันทร์ย้ายกลุ่มดาว วันที่ของแต่ละช่วงชีวิตอาจคลาดได้`,
  style: 'ดวงเดียวกันวาดได้สองแบบ เลือกแบบที่อ่านง่ายสำหรับคุณ:',
  north: 'แบบอินเดียเหนือ',
  south: 'แบบอินเดียใต้',
  charts: { d1: ['ผังหลัก', 'ราศีจักร D1'], d9: ['ผังเรื่องคู่', 'นวางศ์ D9'], d10: ['ผังการงาน', 'ทศางศ์ D10'] },
  northNote: 'แบบอินเดียเหนือ ช่องข้าวหลามตัดบนสุดคือตัวคุณ (ภพที่ 1 ลัคนา) แล้วเรื่องอื่นๆ อีก 11 เรื่องเวียนทวนเข็มนาฬิกา ตัวเลขเล็กๆ คือราศี (1 เมษ ถึง 12 มีน)',
  southNote: 'แบบอินเดียใต้ ราศีอยู่กับที่ (มีนอยู่มุมซ้ายบน แล้วเวียนตามเข็มนาฬิกา) ช่องที่เขียนว่าลัคนาและมีเส้นเฉียงบอกว่าคนอื่นมองคุณแบบไหน (ถ้าไม่รู้ลัคนาจะเขียนว่า ล.จันทร์)',
  legend:
    'ชื่อดาวใช้ตัวย่อ อา อาทิตย์ จ จันทร์ อ อังคาร พ พุธ พฤ พฤหัสบดี ศ ศุกร์ ส เสาร์ รา ราหู เก เกตุ สีเขียวคือดวงดีในเรื่องนั้น สีแดงคือต้องระวัง ᴿ คือดาวที่ดูเหมือนเดินถอยหลัง (พักร์) ᶜ คือดาวที่อยู่ใกล้ดวงอาทิตย์จนมองไม่เห็น (อัสตังคต) ผังเรื่องคู่ดูเรื่องแต่งงาน ผังการงานดูเรื่องอาชีพ',
  details: 'รายละเอียดสำหรับคนที่ดูดวงอินเดียเป็น',
  nearChart: (chart, earlier, later) => `${chart}จะเริ่มที่${[earlier && `${earlier} ถ้าเกิดเร็วขึ้น 5 นาที`, later && `${later} ถ้าเกิดช้าลง 5 นาที`].filter(Boolean).join(' หรือที่')}`,
  nearCheck: 'ถ้ามีใบเกิด ลองเช็กเวลาก่อนอ่านส่วนนี้',
  method: (a) =>
    `คำนวณแบบที่โหรและโปรแกรมของอินเดียส่วนใหญ่ใช้กัน คือวัดราศีเทียบกับดาวฤกษ์ (จักรราศีนิรายนะ อยนางศ์ลาหิรีหรือจิตรปักษ์ ${a}) นับหนึ่งราศีเป็นหนึ่งภพ และใช้ราหูเกตุแบบเฉลี่ย`,
  d9Line: 'ราศีในผังเรื่องคู่ (นวางศ์ D9):',
  col: {
    planet: ['ดาว ความหมาย และราศีที่อยู่', ''],
    house: ['เรื่องในชีวิต', 'ภพ'],
    strength: ['ดีแค่ไหน', 'กำลังดาว'],
    star: ['นิสัยจากกลุ่มดาวที่อยู่', 'นักษัตร บาท และเจ้านักษัตร'],
  },
  risingRow: ['คนอื่นมองคุณแบบไหน', 'ลัคนา'],
  inSign: 'อยู่',
  houseTerm: (h) => `ภพที่ ${h}`,
  starLord: (pada, lord) => `บาทที่ ${pada} เจ้านักษัตร${lord}`,
  dignity: {
    exalted: 'ดีที่สุด',
    moolatrikona: 'ดีมาก',
    'own sign': 'ดีมาก (อยู่ราศีของตัวเอง)',
    'great friend': 'ดี',
    friend: 'ดี',
    neutral: 'กลางๆ',
    enemy: 'ไม่ค่อยดี',
    'great enemy': 'ไม่ดี',
    debilitated: 'ต้องระวังที่สุด',
  },
  flag: {
    retro: ['ดูเหมือนเดินถอยหลัง', 'พักร์'],
    combust: ['อยู่ใกล้ดวงอาทิตย์จนมองไม่เห็น', 'อัสตังคต'],
    vargottama: ['มั่นคงขึ้น', 'วรโคตมะ'],
  },
  dayTitle: ['วันที่คุณเกิด', 'पञ्चाङ्ग ปัญจางค์วันเกิด'],
  moonDay: (day, waxing) => `${waxing ? 'ข้างขึ้น' : 'ข้างแรม'} ${day} ค่ำ`,
  limbs: { tithi: 'วันทางจันทรคติ', vara: 'วันในสัปดาห์', nak: 'กลุ่มดาวที่ดวงจันทร์อยู่', yoga: 'ดวงอาทิตย์รวมกับดวงจันทร์', karana: 'ครึ่งวันทางจันทรคติ' },
  limbTerm: { tithi: 'ดิถี', vara: 'วาร', nak: 'นักษัตร', yoga: 'โยค', karana: 'กรณ' },
  chaptersTitle: ['ช่วงต่างๆ ของชีวิต', 'विंशोत्तरी दशा วิมโศตตรีทศา'],
  yearsLeft: (y) => (y < 1 ? `${Math.max(1, Math.round(y * 12))} เดือน` : `${Math.round(y)} ปี`),
  chaptersNote: (lord, years) => `แต่ละช่วงของชีวิตมีดาวประจำ คุณเกิดระหว่างช่วงของ${lord} ซึ่งเหลืออีกราว ${years} กดที่แต่ละช่วงเพื่อดูช่วงย่อยข้างใน (อันตรทศา)`,
  extrasTitle: ['จุดเด่นพิเศษและเรื่องที่หมอดูมักเช็ก', 'योग โยค และ दोष โทษ'],
  noYoga: 'ในดวงไม่มีจุดเด่นข้อไหนที่เด่นชัดด้วยตัวเอง',
  softer: 'ข้อที่มีเรื่องอื่นในดวงทำให้เบาลง',
  doshaStatus: { present: 'มี', cancelled: 'มี แต่อย่างอื่นในดวงหักล้างไปแล้ว', absent: 'ไม่มี' },
  saturnTitle: ['ช่วงเจ็ดปีครึ่งของดาวเสาร์', 'साढ़े साती สาเฑสาตี'],
  saturnNow: 'ตอนนี้คุณอยู่ในช่วงเจ็ดปีครึ่งของดาวเสาร์',
  saturnNot: (sign, nth) => `ตอนนี้ไม่ได้อยู่ในช่วงนี้ ดาวเสาร์อยู่${sign} ราศีที่ ${nth} นับจากดาวจันทร์ของคุณ`,
  saturnIn: (sign) => `ดาวเสาร์อยู่${sign}`,
  lagna: 'ลัคนา',
  yourReading: 'คำทำนายดวงกำเนิด',
}

export const VEDIC_VIEW: Record<Lang, VedicViewWords> = { en: EN, th: TH }
