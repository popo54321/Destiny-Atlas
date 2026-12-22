// Thai words for Western astrology's Good days scorer. Same shape as WESTERN_GD_EN in goodDaysWords.ts.
// Signs and aspects use the Thai names (ราศีเมษ, กุม, ตรีโกณ…).
import type { Body, Sign } from '../../astro/ephemeris.ts'
import { DAY_TH as DAY } from '../../calendar/gooddays/weekdays.ts'
import type { WesternGdWords } from './goodDaysWords.ts'

export const SIGN: Record<Sign, string> = {
  Aries: 'ราศีเมษ', Taurus: 'ราศีพฤษภ', Gemini: 'ราศีเมถุน', Cancer: 'ราศีกรกฎ', Leo: 'ราศีสิงห์', Virgo: 'ราศีกันย์',
  Libra: 'ราศีตุลย์', Scorpio: 'ราศีพิจิก', Sagittarius: 'ราศีธนู', Capricorn: 'ราศีมังกร', Aquarius: 'ราศีกุมภ์', Pisces: 'ราศีมีน',
}
export const MOD = { cardinal: 'จรราศี', fixed: 'สถิรราศี', mutable: 'ทวิภาวะราศี' }
export const PLANET: Record<Body, string> = {
  Sun: 'อาทิตย์', Moon: 'จันทร์', Mercury: 'พุธ', Venus: 'ศุกร์', Mars: 'อังคาร', Jupiter: 'พฤหัส', Saturn: 'เสาร์',
  Uranus: 'ยูเรนัส', Neptune: 'เนปจูน', Pluto: 'พลูโต',
} as Record<Body, string>
export const ASPECT: Record<number, string> = { 0: 'กุม', 60: 'โยค', 90: 'จตุโกณ', 120: 'ตรีโกณ', 180: 'เล็ง' }
export const TARGET = { Sun: 'ดาวอาทิตย์', Moon: 'ดาวจันทร์', Ascendant: 'ลัคนา' }
export const GLOSS: Record<string, string> = {
  Sun: 'เรื่องตำแหน่ง ฐานะ และการติดต่อผู้ใหญ่',
  Moon: 'การเดินทาง การพบผู้คน และเรื่องบ้าน',
  Mercury: 'การเขียน เซ็นเอกสาร ค้าขาย และส่งข่าว',
  Venus: 'ความรัก การแต่งงาน ความงาม และความสุขสบาย',
  Mars: 'การทะเลาะ ของมีคม และความรีบร้อน',
  Jupiter: 'การหารายได้ เรื่องกฎหมาย และเรื่องที่ต้องใช้โชค',
  Saturn: 'ความล่าช้า ภาระ และการปิดฉาก',
}
const ECLIPSE_KIND: Record<string, string> = { total: 'เต็มดวง', partial: 'บางส่วน', annular: 'วงแหวน', penumbral: 'เงามัว', hybrid: 'ผสม' }
const MONTH_SHORT = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.']

/** ส่วนของร่างกายที่แต่ละราศีดูแล (Zodiac Man) */
const BODY_PART: Record<Sign, string> = {
  Aries: 'ศีรษะและใบหน้า',
  Taurus: 'คอ',
  Gemini: 'ไหล่ แขน และมือ',
  Cancer: 'หน้าอก',
  Leo: 'หัวใจ สีข้าง และหลังส่วนบน',
  Virgo: 'ท้อง',
  Libra: 'หลังส่วนล่างและสะโพก',
  Scorpio: 'อวัยวะเพศ',
  Sagittarius: 'ต้นขา',
  Capricorn: 'เข่า',
  Aquarius: 'น่องและหน้าแข้ง',
  Pisces: 'เท้า',
}

export const WESTERN_GD_TH: WesternGdWords = {
  moonSuits: (s) => `ตอนเที่ยงดวงจันทร์อยู่${SIGN[s]} ซึ่งเหมาะกับเรื่องนี้`,
  moonMod: (s, mod) => `ดวงจันทร์อยู่${SIGN[s]} ซึ่งเป็น${MOD[mod]} (${mod === 'fixed' ? 'เหมาะกับเรื่องที่อยากให้อยู่ยาว' : mod === 'cardinal' ? 'เหมาะกับเรื่องที่อยากเริ่มให้เร็ว' : 'เหมาะกับเรื่องที่อาจเปลี่ยนได้'})`,
  exaltTaurus: 'ดวงจันทร์เป็นอุจจ์ในราศีพฤษภ เรื่องที่เริ่มจะมั่นคงและได้ผลดี',
  homeCancer: 'ดวงจันทร์เป็นเกษตรในราศีกรกฎ',
  fallScorpio: 'ดวงจันทร์เป็นนิจในราศีพิจิก อารมณ์แรงง่าย ใจเย็นไว้',
  detrCapricorn: 'ดวงจันทร์เป็นประในราศีมังกร ทำอะไรอาจติดขัด คนรอบตัวก็อาจดูเย็นชา',
  newMoon: 'วันจันทร์ดับ วันนี้ตั้งเป้าไว้ก่อน แล้วค่อยลงมืออีกหนึ่งหรือสองวัน ตอนเห็นจันทร์เสี้ยว',
  bodyPart: (signs) => `ดวงจันทร์อยู่${signs.map((s) => SIGN[s]).join(' แล้วย้ายไป')} ตำราเก่าให้เลี่ยงผ่าตัดหรือรักษา${signs.map((s) => BODY_PART[s]).join('และ')}วันนี้ ถ้าต้องทำตรงส่วนนั้น ลองขอหมอเลื่อนไปวันอื่น ยกเว้นหมอบอกว่ารอไม่ได้`,
  waxing: (pct) => `ดวงจันทร์ข้างขึ้น (เดินมาแล้ว ${pct}% ของทางสู่วันเพ็ญ) เหมาะกับเรื่องที่อยากให้เติบโต`,
  waning: 'ดวงจันทร์ข้างแรม เหมาะกับปิดงานมากกว่าเริ่มงาน',
  waningTreat: 'ดวงจันทร์ข้างแรม ตามตำราเป็นช่วงรักษาโรคและกำจัดสิ่งที่ไม่ต้องการ',
  fullSurgery: 'ใกล้วันเพ็ญ ตำราเก่าให้เลี่ยงการผ่าตัด (บวมและเลือดออกมากกว่าปกติ)',
  span: (from, to) => `${from}–${to ?? 'หลังเที่ยงคืน'}`,
  vocAll: (span) => `ดวงจันทร์ว่างราศีตลอดช่วงเวลาที่คุณใช้ได้ (${span}) ตำราว่าเรื่องที่เริ่มตอนนี้มักไม่เห็นผล`,
  vocPart: (span) => `ดวงจันทร์ว่างราศีช่วง ${span} อย่าเริ่มเรื่องในช่วงนั้น`,
  mercury2: 'ดาวพุธพักร์ (เดินถอยหลัง) โหรที่หาฤกษ์เลี่ยงการเซ็นสัญญา เปิดตัว ซื้อของ และวางแผนเดินทางช่วงนี้ เพราะมักล่าช้า ต้องแก้งาน และเข้าใจผิดกัน',
  mercury1: 'ดาวพุธพักร์ (เดินถอยหลัง) อาจล่าช้า ตรวจรายละเอียดซ้ำอีกรอบ',
  mercuryStation: 'ดาวพุธหยุดนิ่งเพื่อกลับทิศภายในหนึ่งวัน แผนและการติดต่ออาจติดขัด',
  venus2: 'ดาวศุกร์พักร์ (เดินถอยหลัง) ตำราว่ายังไม่ควรแต่งงานหรือตกลงคบกันจริงจัง มักคิดถึงคนเก่าหรือลังเล',
  venus1: 'ดาวศุกร์พักร์ (เดินถอยหลัง) อย่าเพิ่งเปลี่ยนทรงผม เปลี่ยนแนวแต่งตัว หรือซื้อของชิ้นใหญ่',
  mars: 'ดาวอังคารพักร์ (เดินถอยหลัง) ทำอะไรมักชะงักหรือมีปัญหาตามมาทีหลัง เลี่ยงการผ่าตัด การทะเลาะ และการเริ่มก่อสร้างใหญ่',
  eclipse: (o) => {
    const parts = new Intl.DateTimeFormat('en-GB', { timeZone: o.tz, day: 'numeric', month: 'numeric' }).formatToParts(new Date(o.at))
    const day = parts.find((x) => x.type === 'day')?.value
    const month = Number(parts.find((x) => x.type === 'month')?.value)
    const kind = ECLIPSE_KIND[o.kind]
    return `${o.solar ? 'สุริยุปราคา' : 'จันทรุปราคา'}${kind ? kind : ''} เวลา ${o.time} วันที่ ${day} ${MONTH_SHORT[month - 1]}`
  },
  eclipseDay: (name) => `วันคราส: ${name} ตำราเลี่ยงการเริ่มเรื่องใหม่ทุกอย่างในวันคราส`,
  eclipseNear: (name) => `ไม่เกินสามวันจาก${name} เลี่ยงการเริ่มเรื่องใหม่`,
  aspect: (tone, body, angle, target) => {
    const text = `ดาว${PLANET[body]}จรทำมุม${ASPECT[angle]}กับ${TARGET[target]}กำเนิดของคุณ`
    return tone === 'help' ? `${text} ส่งผลดีต่อคุณ` : tone === 'pressure' ? `${text} วันนี้อาจรู้สึกกดดัน` : `${text} วันนี้อาจติดขัดเล็กน้อย`
  },
  best: (from, to, ruler) => `${from}–${to} (ชั่วโมง${PLANET[ruler]})`,
  slotsNote: 'ชั่วโมงดาว: แบ่งกลางวันและกลางคืนเป็นอย่างละ 12 ช่วงเท่าๆ กัน นับจากพระอาทิตย์ขึ้นและตก แต่ละช่วงมีดาวประจำ ช่วงไหนดาวเข้ากับเรื่องที่จะทำจะได้คะแนนมาก ส่วนช่วงที่ดวงจันทร์ว่างราศีจะได้น้อยลง',
  hourLabel: (o) => {
    const name = o.kind === 'prevNight' ? `ชั่วโมงกลางคืนที่ ${o.n} ของ${DAY[o.weekday]}` : o.kind === 'day' ? `ชั่วโมงกลางวันที่ ${o.n}` : `ชั่วโมงกลางคืนที่ ${o.n}`
    return `ชั่วโมง${PLANET[o.ruler]} (${name}${o.before ? ' เริ่มก่อนเที่ยงคืน' : ''}${o.past ? ' ต่อเลยเที่ยงคืน' : ''})`
  },
  hourSuits: (ruler) => `ดาว${PLANET[ruler]}เหมาะกับเรื่องนี้: ${GLOSS[ruler]}`,
  hourMalefic: (ruler) => `ดาว${PLANET[ruler]}เป็นบาปเคราะห์: ${GLOSS[ruler]}`,
  hourPlain: (ruler) => `ดาว${PLANET[ruler]}: ${GLOSS[ruler]}`,
  voc: 'ดวงจันทร์ว่างราศี เรื่องที่เริ่มตอนนี้มักไม่เห็นผล',
  plusVoc: (note) => `${note} แต่ดวงจันทร์ว่างราศี`,
}
