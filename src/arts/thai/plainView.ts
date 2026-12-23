// Plain words for the Thai chart card on the Readings page: everyday words
// first, the Thai astrology term after them in small grey type. Same idea as
// src/arts/bazi/plainChart.ts. The reading text itself lives in words.ts.
import type { DignityKey, ReukGroup, TaksaPlace } from 'suriyayatra'
import type { Lang } from '../../i18n/lang.ts'
import { eraYear, yearIn } from '../../i18n/years.ts'
import { THAI_FROM } from './thai.ts'

/** A label in everyday words and the art's own term for it ('' when there is none). */
type Labelled = [string, string]

export interface ThaiViewWords {
  /** For a birth before the years the art covers (THAI_FROM). */
  outside: string
  title: Labelled
  born: string
  moonDate: string
  animalYear: string
  buddhistYear: string
  rising: Labelled
  wellPlanet: Labelled
  /** Between that planet's name and the side of you it stands for. */
  wellMeans: string
  /** When a birth certificate can name the next animal. */
  certificate: (animal: string) => string
  noTime: string
  noPlace: string
  bangkok: string
  legend: string
  details: string
  method: string
  col: { planet: Labelled; house: Labelled; strength: Labelled; star: Labelled }
  inSign: string
  houseTerm: (h: number, name: string) => string
  retro: string
  ordinary: string
  dignity: Record<DignityKey, string>
  reuk: Record<ReukGroup, string>
  taksaTitle: Labelled
  taksaIntro: string
  /** The eight parts of life on the wheel, in the words the lucky colours use. */
  taksaPlace: Record<TaksaPlace, string>
  avoid: string
  /** The ดาวเสวยอายุ card: the life chapter now and the next one. */
  chapter: {
    title: Labelled
    intro: string
    now: (o: { theme: string; from: string; to: string; ageFrom: number; ageTo: number }) => string
    next: (o: { theme: string; from: string; age: number }) => string
    last: string
    term: (th: string, en: string) => string
    bar: string
  }
  thaiBirthChartDrawing: string
  yourReading: string
}

const EN: ThaiViewWords = {
  get outside() {
    return `This Thai art covers births from ${yearIn(THAI_FROM, 'en')} on.`
  },
  title: ['Your Thai birth chart', 'ดวงชะตา'],
  born: 'Born on a',
  moonDate: 'Thai moon date',
  animalYear: 'Year of the',
  buddhistYear: 'Buddhist year',
  rising: ['How you come across', 'rising sign, ลัคนา'],
  wellPlanet: ['Who you are deep down', 'ตนุเศษ'],
  wellMeans: ', which stands for your ',
  certificate: (animal) => `Your birth certificate may say ${animal}, because official records change the animal in late November or December. Thai astrologers change it in the fifth lunar month, between mid-March and mid-April.`,
  noTime: 'No birth time, so how you come across (the rising sign) and the parts of life (the houses) are left out.',
  noPlace: 'Add your birth place to work out how you come across (the rising sign).',
  bangkok: 'How you come across was worked out from sunrise in Bangkok.',
  legend:
    'How to read the chart: ล marks your rising sign, the Thai numbers are the planets (๑ Sun to ๙ Ketu, ๐ Uranus), พ means the planet seems to move backwards, × marks the planet of who you are deep down, and the outer ring shows which planet rules each sign and which part of life it stands for.',
  details: 'Details for Thai astrology readers',
  method: 'Worked out by the traditional Thai method (สุริยยาตร์), with the signs fixed to the stars (นิรายนะ).',
  col: {
    planet: ['Planet and what it shows', 'ดาว, ราศี'],
    house: ['Part of life', 'house, ภพ'],
    strength: ['How strong', 'กำลังดาว'],
    star: ['Star theme', 'ฤกษ์'],
  },
  inSign: 'in',
  houseTerm: (h, name) => `house ${h}, ${name}`,
  retro: 'seems to move backwards (พ)',
  ordinary: 'ordinary',
  dignity: {
    uch: 'at its strongest',
    kaset: 'strong, in its own sign',
    mahachak: 'strong, in command',
    rachachok: 'favoured by people in charge',
    thewichok: 'helped through charm and partners',
    uchawilat: 'charming and well liked',
    uchaphimuk: 'getting stronger with time',
    chulachak: 'some authority',
    pra: 'uneasy',
    nich: 'at its weakest',
  },
  reuk: {
    thalittho: 'small starts and saving',
    mahatthano: 'money and trade',
    choro: 'quick, risky moves',
    phumipalo: 'home, land and caring',
    thesatri: 'travel and far places',
    thewi: 'charm and the arts',
    phetchakhat: 'firm decisions',
    racha: 'leading others',
    samano: 'peace and study',
  },
  taksaTitle: ['Your lucky colours for each part of life', 'ทักษา, the eight-planet wheel'],
  taksaIntro:
    'Thai tradition puts eight parts of life around a wheel, counted from the planet of the day you were born. Each part gets a planet and that planet’s colour. Wear the colour of a part you want more of, and keep away from the colour marked “avoid”.',
  taksaPlace: {
    บริวาร: 'Family and people around you',
    อายุ: 'Health and long life',
    เดช: 'Work and authority',
    ศรี: 'Money, luck and charm',
    มูละ: 'Property and savings',
    อุตสาหะ: 'Hard work and persistence',
    มนตรี: 'Help from elders and bosses',
    กาลกิณี: 'Bad luck',
  },
  avoid: 'avoid this colour',
  chapter: {
    title: ['Your life chapter now', 'ดาวเสวยอายุ, มหาทักษา'],
    intro: 'Thai astrology splits 108 years of life into eight chapters. Each one belongs to a planet, and the first is the planet of the day you were born.',
    now: (o) => `Now: ${o.theme}, from ${o.from} to ${o.to} (age ${o.ageFrom} to ${o.ageTo}).`,
    next: (o) => `Next, from ${o.from}, when you turn ${o.age}: ${o.theme}.`,
    last: 'This is the last of the eight chapters.',
    term: (th, en) => `ดาวเสวย: ${th} (${en})`,
    bar: 'The eight chapters, with your age when each one starts',
  },
  thaiBirthChartDrawing: 'Thai birth chart drawing',
  yourReading: 'Your reading',
}

const TH: ThaiViewWords = {
  get outside() {
    return `ศาสตร์ไทยนี้ดูได้เฉพาะคนที่เกิดตั้งแต่ปี ${eraYear(THAI_FROM, 'th')} เป็นต้นไป`
  },
  title: ['ดวงชะตาของคุณ', 'โหราศาสตร์ไทย'],
  born: 'เกิด',
  moonDate: '',
  animalYear: 'ปี',
  buddhistYear: 'พ.ศ.',
  rising: ['คนอื่นมองคุณแบบไหน', 'ลัคนา'],
  wellPlanet: ['ใจจริงของคุณ', 'ตนุเศษ'],
  wellMeans: ' หมายถึง',
  certificate: (animal) => `ในสูติบัตรอาจเขียนว่าปี${animal} เพราะทางราชการเปลี่ยนปีนักษัตรตั้งแต่เดือนอ้าย (ปลาย พ.ย. ถึง ธ.ค.) ส่วนโหรไทยเปลี่ยนที่เดือน 5 (กลาง มี.ค. ถึงกลาง เม.ย.)`,
  noTime: 'ถ้าใส่เวลาเกิด จะเห็นเพิ่มว่าคนอื่นมองคุณแบบไหน (ลัคนา) และดวงแต่ละเรื่องในชีวิต (ภพ)',
  noPlace: 'ถ้าใส่สถานที่เกิด จะเห็นเพิ่มว่าคนอื่นมองคุณแบบไหน (ลัคนา)',
  bangkok: 'ผูกลัคนาจากเวลาดวงอาทิตย์ขึ้นที่กรุงเทพฯ',
  legend:
    'วิธีอ่านดวง ล คือลัคนา เลขไทยคือดาว (๑ อาทิตย์ ถึง ๙ เกตุ และ ๐ มฤตยู) พ คือดาวที่ดูเหมือนเดินถอยหลัง × คือดาวที่บอกใจจริงของคุณ (ตนุเศษ) วงนอกบอกว่าราศีนั้นเป็นของดาวไหน และตรงกับเรื่องไหนในชีวิต',
  details: 'รายละเอียดสำหรับคนที่ดูดวงไทยเป็น',
  method: 'คำนวณตามคัมภีร์สุริยยาตร์ วัดราศีเทียบกับดาวฤกษ์จริงบนฟ้า (จักรราศีแบบนิรายนะ)',
  col: {
    planet: ['ดาว ความหมาย และราศีที่อยู่', ''],
    house: ['เรื่องในชีวิต', 'ภพ'],
    strength: ['ส่งผลแค่ไหน', 'กำลังดาว'],
    star: ['ตำแหน่งนี้เด่นเรื่อง', 'ฤกษ์'],
  },
  inSign: 'อยู่ราศี',
  houseTerm: (h, name) => `ภพที่ ${h} ${name}`,
  retro: 'ดูเหมือนเดินถอยหลัง (พ)',
  ordinary: 'ปกติ',
  dignity: {
    uch: 'ส่งผลมากที่สุด',
    kaset: 'ส่งผลมาก (อยู่ราศีของตัวเอง)',
    mahachak: 'ส่งผลมาก มีอำนาจ',
    rachachok: 'ผู้ใหญ่เมตตา',
    thewichok: 'มีคนช่วยเพราะเสน่ห์',
    uchawilat: 'มีเสน่ห์ คนรัก',
    uchaphimuk: 'ยิ่งนานยิ่งดี',
    chulachak: 'มีอำนาจในวงเล็กๆ',
    pra: 'ส่งผลไม่เต็มที่',
    nich: 'ส่งผลน้อยที่สุด',
  },
  reuk: {
    thalittho: 'เริ่มจากน้อยและรู้จักเก็บ',
    mahatthano: 'เงินและการค้า',
    choro: 'หัวไว กล้าเสี่ยง',
    phumipalo: 'บ้าน ที่ดิน และการดูแลคน',
    thesatri: 'การเดินทางและการไปไกลบ้าน',
    thewi: 'เสน่ห์และศิลปะ',
    phetchakhat: 'ตัดสินใจเด็ดขาด',
    racha: 'การเป็นผู้นำ',
    samano: 'ความสงบและการเรียน',
  },
  taksaTitle: ['สีมงคลของคุณในแต่ละเรื่อง', 'ทักษา'],
  taksaIntro:
    'ตำราไทยแบ่งชีวิตเป็นแปดเรื่อง เริ่มนับจากดาวประจำวันเกิดของคุณ แต่ละเรื่องมีดาวและสีประจำ อยากให้เรื่องไหนดีขึ้นก็ใช้สีของเรื่องนั้น และเลี่ยงสีในช่องที่เขียนว่าเลี่ยง',
  taksaPlace: {
    บริวาร: 'ครอบครัวและคนรอบข้าง',
    อายุ: 'สุขภาพและอายุยืน',
    เดช: 'การงานและอำนาจ',
    ศรี: 'การเงิน โชคลาภ และเสน่ห์',
    มูละ: 'ทรัพย์สินและเงินเก็บ',
    อุตสาหะ: 'ความขยันและความอดทน',
    มนตรี: 'ผู้ใหญ่และคนคอยช่วย',
    กาลกิณี: 'ไม่ถูกโฉลก',
  },
  avoid: 'เลี่ยงสีนี้',
  chapter: {
    title: ['ช่วงชีวิตของคุณตอนนี้', 'ดาวเสวยอายุ มหาทักษา'],
    intro: 'ตำราไทยแบ่งอายุ 108 ปีเป็นแปดช่วง แต่ละช่วงมีดาวเป็นเจ้าของ ช่วงแรกเป็นของดาวประจำวันเกิด',
    now: (o) => `ตอนนี้ชีวิตเด่นเรื่อง${o.theme} ตั้งแต่ ${o.from} ถึง ${o.to} (อายุ ${o.ageFrom} ถึง ${o.ageTo} ปี)`,
    next: (o) => `ช่วงต่อไปเริ่ม ${o.from} ตอนอายุ ${o.age} ปี เด่นเรื่อง${o.theme}`,
    last: 'ช่วงนี้เป็นช่วงสุดท้ายในแปดช่วง',
    term: (th) => `ดาวเสวย: ${th}`,
    bar: 'แปดช่วงของชีวิต ตัวเลขคืออายุตอนเริ่มแต่ละช่วง',
  },
  thaiBirthChartDrawing: 'ภาพดวงชะตา',
  yourReading: 'คำทำนายดวงกำเนิด',
}

export const THAI_VIEW: Record<Lang, ThaiViewWords> = { en: EN, th: TH }
