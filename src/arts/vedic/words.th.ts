// Thai words for the Indian astrology (Jyotish) reading. Same shape as EN in
// words.ts. Signs, houses, planets and lunar mansions use the words Thai
// astrology already has (ราศีเมษ, ภพที่ 10, ดาวพฤหัสบดี); a lunar mansion
// is นักษัตร and the planet ruling a house เจ้าของภพ. Sanskrit terms are written in Thai script
// (ลัคนา, ทศา, โยค, โทษ, ดิถี); the Devanagari stays in the section headings.
// Plain mode is everyday Thai and never names Rahu or Ketu. Years are พ.ศ.
import { NAKSHATRA_TH, SIGN_TH } from 'suriyayatra'
import { thaiList, thaiYear } from '../../i18n/thai.ts'
import { SIGN_LORD, fmtDm, fmtTime, type Dignity, type Graha } from './vedic.ts'
import {
  BODY_DETAIL_TH,
  CAREER_BRIEF_TH,
  CAREER_TH,
  DIGNITY_SHORT_TH,
  DIGNITY_TH,
  GANA_TH,
  GRAHA_TEXT_TH,
  HOUSE_TEXT_TH,
  KAAL_SARP_TH,
  KARANA_GLOSS_TH,
  KARANA_NAME_TH,
  NAK_TEXT_TH,
  PARTNER_STYLE_TH,
  PLACEMENT_TONE_TH,
  SADE_SATI_TEXT_TH,
  SIGN_TEXT_TH,
  SPECIAL_TH,
  TITHI_GROUP_TEXT_TH,
  TITHI_GROUP_TH,
  VARA_TEXT_TH,
  VARA_TH,
  WEEKDAY_TH,
  YOGA_GLOSS_TH,
  YOGA_NAME_TH,
  tithiNameTh,
} from './texts.th.ts'
import {
  AREA_PLAIN_TH,
  AREA_SHORT_TH,
  BODY_PLAIN_TH,
  CAREER_FIELDS_TH,
  DOSHA_PLAIN_TH,
  KARANA_PLAIN_TH,
  MAHAPURUSHA_PLAIN_TH,
  NAK_PLAIN_TH,
  PLANET_PLAIN_TH,
  SIGN_PLAIN_TH,
  TITHI_PLAIN_TH,
} from './plainTexts.th.ts'
import type { Weight } from './ashtakavarga.ts'
import type { FromPoint, PatternSay, Strength, VedicWords } from './words.types.ts'

const list = thaiList
const MONTH_SHORT = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.']
const MONTH_FULL = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม']
const parts = (ms: number, timeZone: string) =>
  Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone, year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(new Date(ms)).map((x) => [x.type, x.value]))
/** "1 ส.ค. 2487": Thai month, พ.ศ. */
const date = (ms: number, tz: string) => {
  const p = parts(ms, tz)
  return `${Number(p.day)} ${MONTH_SHORT[Number(p.month) - 1]} ${thaiYear(Number(p.year))}`
}
const monthYear = (ms: number, tz: string) => {
  const p = parts(ms, tz)
  return `${MONTH_FULL[Number(p.month) - 1]} ${thaiYear(Number(p.year))}`
}

const GRAHA_TH: Record<Graha, string> = { Sun: 'อาทิตย์', Moon: 'จันทร์', Mars: 'อังคาร', Mercury: 'พุธ', Jupiter: 'พฤหัสบดี', Venus: 'ศุกร์', Saturn: 'เสาร์', Rahu: 'ราหู', Ketu: 'เกตุ' }
const GRAHA_SA_TH: Record<Graha, string> = { Sun: 'สูรยะ', Moon: 'จันทระ', Mars: 'มังคละ', Mercury: 'พุธ', Jupiter: 'คุรุ', Venus: 'ศุกระ', Saturn: 'ศนิ', Rahu: 'ราหู', Ketu: 'เกตุ' }
const graha = (p: Graha) => `ดาว${GRAHA_TH[p]}`
const grahas = (ps: Graha[]) => list(ps.map(graha))
/** The library's names, but for Gemini: it writes มิถุน, and the app writes เมถุน everywhere. */
export const sign = (s: number) => `ราศี${s === 2 ? 'เมถุน' : SIGN_TH[s]}`
const nak = (n: number) => `นักษัตร${NAKSHATRA_TH[n]}`
const norm = (x: number) => ((x % 360) + 360) % 360
const pos = (lon: number) => `${fmtDm(norm(lon) % 30)} ${sign(Math.floor(norm(lon) / 30))}`
const houseName = (h: number) => `ภพที่ ${h} (${HOUSE_TEXT_TH[h - 1].sa})`
const dig = (d: Dignity) => DIGNITY_TH[d]
const nums = (hs: number[]) => list(hs.map(String))
const verdict = (s: Strength, good: string, bad: string, mid: string) => (s === 'strong' ? good : s === 'weak' ? bad : mid)
const STRENGTH: Record<Strength, string> = { strong: 'มีกำลัง', weak: 'อ่อนกำลัง', mixed: 'มีกำลังพอใช้' }
const fromWord: Record<FromPoint, string> = { lagna: 'ลัคนา', moon: 'ดาวจันทร์', venus: 'ดาวศุกร์' }
const kendraFrom = (f: 'lagna' | 'moon') => (f === 'lagna' ? 'ภพเกณฑ์นับจากลัคนา' : 'ภพเกณฑ์นับจากดาวจันทร์')
const firstChunks = (x: string, n: number) => x.split(' ').slice(0, n).join(' ')

const WEIGHT: Record<Weight, string> = { heavy: 'ค่อนข้างหนัก', even: 'กลางๆ', light: 'ค่อนข้างเบา' }
const yearOf = (ms: number, tz: string) => thaiYear(Number(parts(ms, tz).year))
/** "ปี 2568 ถึง 2584": the count follows the reader's choice through i18n/yearText.ts. */
const years = (start: number, end: number, tz: string) => `ปี ${yearOf(start, tz)} ถึง ${yearOf(end, tz)}`
const showsWhen = (o: Pick<PatternSay, 'chapter' | 'tz'>) => {
  const x = o.chapter
  if (!x) return ''
  const about = `ช่วงชีวิตเรื่อง${PLANET_PLAIN_TH[x.lord].short}`
  if (x.when === 'now') return ` ตอนนี้กำลังเห็นผลชัดที่สุด ไปจนถึงปี ${yearOf(x.end, o.tz)} เพราะอยู่ใน${about}`
  return ` ${x.when === 'past' ? 'เห็นผลชัดที่สุดไปแล้วใน' : 'จะเห็นผลชัดที่สุดใน'}${years(x.start, x.end, o.tz)} ซึ่งเป็น${about}`
}
const common = (n: number) => (n <= 5 ? `มีคนที่ชัดเท่าคุณไม่น้อย ราว 1 ใน ${n} คน` : `คนที่ชัดเท่าคุณมีแค่ราว 1 ใน ${n} คน`)
const BORDER_NAME = { rising: 'ลัคนา', star: 'นักษัตรของดาวจันทร์', d9: 'ลัคนาของผังเรื่องคู่ (นวางศ์ D9)', d10: 'ลัคนาของผังการงาน (ทศางศ์ D10)' } as const
const SADE_PART: Record<number, string> = { 12: 'ช่วงต้น', 1: 'ช่วงกลาง', 2: 'ช่วงท้าย' }

export const TH: VedicWords = {
  list,
  cap: (x) => x,
  date,
  monthYear,
  graha,
  signName: sign,
  rashi: sign,
  signEn: sign,
  nak,
  pos,
  houseName,
  nakBrief: (n) => firstChunks(NAK_TEXT_TH[n].text, 2),
  themeBrief: (h) => firstChunks(HOUSE_TEXT_TH[h - 1].themes, 1),
  weekday: (d) => WEEKDAY_TH[d],
  vara: (d) => VARA_TH[d],
  tithiName: tithiNameTh,
  yogaName: (y) => YOGA_NAME_TH[y],
  karanaName: (k) => KARANA_NAME_TH[k] ?? k,
  flag: { retro: 'เป็นพักร์ (วักรี เดินถอยหลัง)', combust: 'เป็นอัสตังคต (อยู่ใกล้ดวงอาทิตย์จนมองไม่เห็น)', vargottama: 'เป็นวรโคตมะ (อยู่ราศีเดียวกันในนวางศ์ จึงมีกำลังขึ้น)' },

  signText: SIGN_TEXT_TH,
  nakText: NAK_TEXT_TH,
  gana: GANA_TH,
  grahaText: GRAHA_TEXT_TH,
  houseText: HOUSE_TEXT_TH,
  placementTone: PLACEMENT_TONE_TH,
  partnerStyle: PARTNER_STYLE_TH,
  dignity: DIGNITY_TH,
  tithiGroup: TITHI_GROUP_TH,
  tithiGroupText: TITHI_GROUP_TEXT_TH,
  varaText: VARA_TEXT_TH,
  yogaGloss: YOGA_GLOSS_TH,
  karanaGloss: KARANA_GLOSS_TH,
  sadeSatiText: SADE_SATI_TEXT_TH,
  special: SPECIAL_TH,
  career: CAREER_TH,
  careerBrief: (p) => CAREER_BRIEF_TH[p],
  bodyDetail: BODY_DETAIL_TH,

  signPlain: SIGN_PLAIN_TH,
  nakPlain: NAK_PLAIN_TH,
  planetPlain: PLANET_PLAIN_TH,
  areaPlain: AREA_PLAIN_TH,
  areaShort: AREA_SHORT_TH,
  bodyPlain: BODY_PLAIN_TH,
  mahapurushaPlain: MAHAPURUSHA_PLAIN_TH,
  doshaPlain: DOSHA_PLAIN_TH,
  careerFields: CAREER_FIELDS_TH,
  tithiPlain: TITHI_PLAIN_TH,
  karanaPlain: KARANA_PLAIN_TH,
  colourChoice: (p) => GRAHA_TEXT_TH[p].colour.replace(' และ', ' หรือ'),
  heartJoin: (s) => SIGN_PLAIN_TH[s].heartShort.replace(' ', 'และ'),

  lordSentence: (o) => `เจ้าของภพนี้คือ${graha(o.lord)} ${PLACEMENT_TONE_TH[o.house - 1]} ${graha(o.lord)}${dig(o.dignity)}${o.flags.length ? ` และ${list(o.flags)}` : ''}`,
  periodMeaning: (o) => {
    const rule =
      o.p === 'Rahu' || o.p === 'Ketu'
        ? `${graha(o.p)}ไม่มีราศีเป็นของตัวเอง จึงให้ผลเหมือนเจ้าราศีที่ตัวเองอยู่ (${graha(SIGN_LORD[o.sign])})`
        : `${graha(o.p)}เป็นเจ้าของ${list(o.ruled.map((h) => `ภพที่ ${h} (${firstChunks(HOUSE_TEXT_TH[h - 1].themes, 1)})`))} ในดวงคุณ`
    return o.known ? `${rule} และอยู่ในภพที่ ${o.house} (${HOUSE_TEXT_TH[o.house - 1].themes}) ช่วงนี้เรื่องเหล่านี้จึงสำคัญ` : rule
  },
  phaseLine: (p, tz, points) => {
    const pts = (h: number) => {
      const n = points?.(h) ?? null
      return n === null ? '' : ` ได้ ${n} จาก 8 แต้ม`
    }
    const rest = p.breaks.length ? ` ดาวเสาร์ย้ายออกไป ${p.breaks.map((b) => `${date(b.start, tz)} ถึง ${date(b.end, tz)}`).join(' และ ')}` : ''
    if (p.kind === 'sade-sati') return `สาเฑสาตี ${date(p.start, tz)} ถึง ${date(p.end, tz)} (${p.parts.map((x) => `${SADE_PART[x.house]}ตั้งแต่ ${date(x.start, tz)}${pts(x.house)}`).join(' ')})${rest}`
    return `${p.kind === 'ashtama' ? 'อัษฏมศนิ (ดาวเสาร์อยู่ภพที่ 8 จากดาวจันทร์' : 'กัณฏกศนิ (ดาวเสาร์อยู่ภพที่ 4 จากดาวจันทร์'}${pts(p.parts[0].house)}) ${date(p.start, tz)} ถึง ${date(p.end, tz)}${rest}`
  },

  border: {
    plain: (b) => {
      const later = b.later !== null
      const to = (later ? b.later : b.earlier)!
      return `เวลาเกิดของคุณอยู่ใกล้จุดเปลี่ยน ถ้าเกิด${later ? 'ช้า' : 'เร็ว'}กว่านี้ 5 นาที ${b.part === 'star' ? 'วันที่ของแต่ละช่วงชีวิตจะเปลี่ยนไป' : `คนอื่นจะมองว่าคุณ${SIGN_PLAIN_TH[to].short}แทน`}`
    },
    detail: (b) => {
      const name = b.part === 'star' ? nak : sign
      const parts = [b.earlier !== null ? `ถ้าเกิดเร็วขึ้น 5 นาทีจะเป็น${name(b.earlier)}` : '', b.later !== null ? `ถ้าเกิดช้าลง 5 นาทีจะเป็น${name(b.later)}` : ''].filter(Boolean)
      return `${BORDER_NAME[b.part]}อยู่ใกล้จุดเปลี่ยน ${parts.join(' ')}`
    },
    check: 'ถ้ามีใบเกิด ลองเช็กเวลาอีกครั้ง',
    twice: (which) => `คืนนั้นมีการปรับนาฬิกาถอยหลัง เวลาเกิดของคุณจึงมีสองรอบ คำทำนายนี้ใช้รอบ${which === 'first' ? 'แรก' : 'ที่สอง'} ถ้าจริงๆ แล้วเกิดรอบ${which === 'first' ? 'ที่สอง' : 'แรก'} บางส่วนจะเปลี่ยนไป`,
  },

  overview: {
    title: 'ดวงของคุณโดยสรุป',
    native: 'जन्म कुण्डली',
    p1: (ay) =>
      `โหราศาสตร์อินเดียวัดตำแหน่งดาวเทียบกับดาวฤกษ์จริงบนฟ้า (จักรราศีแบบนิรายนะ) ซึ่งห่างจากจักรราศีแบบตะวันตกอยู่ช่วงหนึ่ง เรียกว่าอยนางศ์ ตอนคุณเกิดห่างกัน ${ay} ตามค่าลาหิรี (จิตรปักษ์) ที่ปฏิทินของรัฐบาลอินเดียและโหรอินเดียส่วนใหญ่ใช้ ดาวส่วนใหญ่ของคุณจึงอยู่ก่อนดวงแบบตะวันตกหนึ่งราศี`,
    lagna: (o) =>
      `ลัคนาของคุณ (ราศีที่ขึ้นทางขอบฟ้าตะวันออก คือภพที่ 1) อยู่${sign(o.lagna)} ${fmtDm(o.deg)} ใน${nak(o.lagnaNak)} ดาวจันทร์อยู่${sign(o.moonSign)} ใน${nak(o.moonNak)} และดาวอาทิตย์อยู่${sign(o.sunSign)}`,
    noLagna: (o) =>
      `ไม่มี${o.timeKnown ? 'ละติจูดของที่เกิด' : 'เวลาเกิด'} จึงหาลัคนาไม่ได้ คำทำนายนี้ใช้ราศีของดาวจันทร์เป็นภพที่ 1 แทน (จันทรลัคนา) ซึ่งเป็นวิธีเก่าแก่ที่โหรยอมรับ ดาวจันทร์ของคุณอยู่${sign(o.moonSign)} ใน${nak(o.moonNak)} และดาวอาทิตย์อยู่${sign(o.sunSign)}`,
    moonFirst: (now) =>
      `โหรอินเดียดูดาวจันทร์ก่อนอย่างอื่น ราศีของดาวจันทร์และกลุ่มดาวที่ดวงจันทร์อยู่ตอนเกิด (นักษัตร) บอกเรื่องจิตใจ และใช้คำนวณว่าช่วงไหนของชีวิตเป็นของดาวดวงใด (ทศา)${now ? ` ตอนนี้คุณอยู่ในมหาทศา (ช่วงใหญ่) ของ${graha(now.maha)} และอันตรทศา (ช่วงย่อย) ของ${graha(now.antar)}` : ''}`,
  },
  lagna: {
    title: (known) => (known ? 'ลัคนาและเจ้าลัคนา' : 'จันทรลัคนา: ใช้ดาวจันทร์เป็นภพที่ 1'),
    native: 'लग्न',
    sign: (o) => `${sign(o.sign)}เป็นราศีธาตุ${SIGN_TEXT_TH[o.sign].element} ประเภท${SIGN_TEXT_TH[o.sign].quality} มี${graha(o.lord)}เป็นเจ้าราศี เมื่อเป็น${o.known ? 'ลัคนา' : 'จันทรลัคนา'}ของคุณ จึงทำให้คุณ${SIGN_TEXT_TH[o.sign].lagna}`,
    star: (o) => `องศาลัคนาตกใน${nak(o.nak)} (บาทที่ ${o.pada}) มี${graha(o.lord)}เป็นเจ้านักษัตร คุณจึง${firstChunks(NAK_TEXT_TH[o.nak].text, 2)}`,
    lord: (o) =>
      `เจ้าลัคนา (ลัคเนศ) ของคุณคือ${graha(o.lord)} ดาวดวงนี้มีผลกับทิศทางชีวิตมาก ${PLACEMENT_TONE_TH[o.house - 1]} และ${dig(o.dignity)}${o.flags.length ? ` ${list(o.flags)}` : ''} ${o.strength === 'strong' ? 'เจ้าลัคนามีกำลัง ถือเป็นข้อดีที่สุดข้อหนึ่งในดวง สุขภาพดี มั่นใจ และเจอเรื่องแย่ก็ไม่จมอยู่นาน' : o.strength === 'weak' ? 'เจ้าลัคนากำลังน้อย ควรดูแลสุขภาพและหมั่นให้กำลังใจตัวเอง กิจวัตรที่สม่ำเสมอและวิธีแก้ด้านล่างช่วยได้' : 'เจ้าลัคนามีกำลังพอใช้ พยายามสม่ำเสมอแล้วจะได้ผล'}`,
    inFirst: (ps) => `${grahas(ps)}อยู่ในภพที่ 1 ของคุณ ดาวนี้มีผลกับหน้าตาและท่าทางของคุณ และเกี่ยวกับเรื่อง${list(ps.map((p) => firstChunks(GRAHA_TEXT_TH[p].karaka, 1)))}`,
    emptyFirst: 'ไม่มีดาวอยู่ในภพที่ 1 เจ้าลัคนาและราศีของลัคนาจึงมีผลมากที่สุด',
    yogakaraka: (text) => `${text} ลัคนา 6 ราศีจาก 12 ราศีมีดาวแบบนี้ จึงเป็นเรื่องของลัคนา ไม่ได้นับรวมกับโยคพิเศษด้านล่าง`,
    aspected: (ps, jupiter) => `${grahas(ps)}มองมาที่ภพที่ 1 ของคุณ (ทฤษฏิ)${jupiter ? ' ตำราถือว่าดาวพฤหัสบดีมองมาช่วยคุ้มครอง' : ''}`,
  },
  moon: {
    title: 'ราศีและนักษัตรของดาวจันทร์',
    native: 'चन्द्र राशि · नक्षत्र',
    sign: (o) => `ราศีของดาวจันทร์ (ราศีเกิด) ของคุณคือ${sign(o.sign)} ${SIGN_TEXT_TH[o.sign].moon} ดาวจันทร์${dig(o.dignity)}${o.house !== null ? ` อยู่ใน${houseName(o.house)}` : ''}`,
    star: (o) => {
      const nt = NAK_TEXT_TH[o.nak]
      return `กลุ่มดาวที่ดวงจันทร์อยู่ตอนคุณเกิดคือ${nak(o.nak)} บาทที่ ${o.pada} มี${graha(o.lord)}เป็นเจ้านักษัตร เทพประจำกลุ่มดาวคือ${nt.deity} สัญลักษณ์คือ${nt.symbol} คนที่เกิดในกลุ่มดาวนี้${nt.text}`
    },
    gana: (o) => `${nak(o.nak)}อยู่ใน${GANA_TH[NAK_TEXT_TH[o.nak].gana]} คณะเป็นข้อหนึ่งที่ใช้ตอนดูดวงคู่แต่งงาน ราศีนวางศ์ของดาวจันทร์คือ${sign(o.d9)} บอกละเอียดขึ้นว่าคุณแสดงความรู้สึกกับคนสนิทแบบไหน`,
    paksha: (o) =>
      `คุณเกิด${o.shukla ? 'ข้างขึ้น (ศุกลปักษ์)' : 'ข้างแรม (กฤษณปักษ์)'} ดวงจันทร์ห่างจากดวงอาทิตย์ ${Math.round(o.distance)}° ${o.strong ? 'ห่างขนาดนี้นับว่ามีกำลัง (ปักษพละ) คุณจึงทำใจได้เร็ว' : 'ใกล้ขนาดนี้นับว่ากำลังน้อย (ปักษพละ) ถ้าได้พักผ่อน มีกิจวัตรที่ดี และอยู่กับคนใจดี ใจจะสงบขึ้น'}`,
  },
  sun: {
    title: 'ดาวอาทิตย์: ตัวตนและเป้าหมาย',
    native: 'सूर्य',
    sign: (o) => `ดาวอาทิตย์ของคุณอยู่${sign(o.sign)} ${dig(o.dignity)}${o.house !== null ? ` อยู่ใน${houseName(o.house)}` : ''} ดาวอาทิตย์บอกตัวตนข้างใน (อาตมการกะ) ${SIGN_TEXT_TH[o.sign].sun}`,
    star: (o) =>
      `ดาวอาทิตย์อยู่ใน${nak(o.nak)} บาทที่ ${o.pada}${o.house !== null ? ` ดาวอาทิตย์อยู่ภพที่ ${o.house} เป้าหมายชีวิตของคุณจึงเกี่ยวกับ${HOUSE_TEXT_TH[o.house - 1].themes}` : ''} ${o.western !== null ? `ในดวงแบบตะวันตก ดาวอาทิตย์ของคุณจะอยู่${sign(o.western)} ความต่างนี้มาจากอยนางศ์` : `ในดวงแบบตะวันตก ดาวอาทิตย์ของคุณก็อยู่${sign(o.sign)}เหมือนกัน แต่อยู่ช่วงท้ายราศี`}`,
  },
  planets: {
    title: 'ดาวเคราะห์ทั้งเก้า',
    native: 'नवग्रह',
    intro: 'ดาวแต่ละดวงดูจากกำลังในราศี ภพที่อยู่ และดูว่าเป็นอัสตังคตหรือพักร์ไหม ดาวราหูกับดาวเกตุเป็นจุดตัดของวงโคจรดวงจันทร์และเดินถอยหลังเสมอ แอปนี้ใช้ตำแหน่งเฉลี่ยของราหูเกตุแบบที่โปรแกรมอินเดียส่วนใหญ่ใช้ และถือตามที่ใช้กันมากว่าราหูเป็นอุจในราศีพฤษภ เกตุเป็นอุจในราศีพิจิก (แต่ละตำราเห็นไม่ตรงกันเรื่องนี้)',
    bullet: (o) => {
      const { p } = o
      const t = GRAHA_TEXT_TH[p]
      const sa = GRAHA_SA_TH[p] !== GRAHA_TH[p] ? ` (${GRAHA_SA_TH[p]})` : ''
      return `${graha(p)}${sa} ${pos(o.lon)} ${nak(o.nak)} บาทที่ ${o.pada}${o.house !== null ? ` ภพที่ ${o.house}` : ''}: ${dig(o.dignity)}${o.flags.length ? ` ${list(o.flags)}` : ''} ${graha(p)}เป็นตัวแทนของ${t.karaka} ${o.strength === 'strong' ? `อยู่ในที่ดี จึงดีเรื่อง${t.strong}` : o.strength === 'weak' ? `กำลังน้อย จึงต้องระวัง${t.weak}` : `มีกำลังพอใช้ ดีเรื่อง${firstChunks(t.strong, 1)} แต่ระวัง${firstChunks(t.weak, 1)}บ้าง`}`
    },
  },
  houses: {
    title: 'ภพทั้งสิบสอง',
    native: 'भाव',
    intro: (known) =>
      `นับภพทีละราศีเต็มๆ จาก${known ? 'ลัคนา' : 'จันทรลัคนา'}ของคุณ ตามแบบปาราศรดั้งเดิม แต่ละภพดูจากเจ้าของภพ (ดาวที่เป็นเจ้าราศีของภพนั้น) และดาวที่อยู่ในภพ ภพเกณฑ์ (1 4 7 และ 10) เป็นเรื่องหลักของชีวิต ภพตรีโกณ (1 5 และ 9) เป็นเรื่องโชค ส่วนภพทุสถาน (6 8 และ 12) เป็นเรื่องที่ต้องพยายามมากกว่า`,
    bullet: (o) =>
      `${houseName(o.house)} ${sign(o.sign)} เรื่อง${HOUSE_TEXT_TH[o.house - 1].themes} ${o.lordSentence}${o.occ.length ? ` ดาวในภพนี้: ${list(o.occ.map((x) => `${graha(x.p)}${x.mark === 'debilitated' ? ' (นิจ)' : x.mark === 'strong' ? ' (มีกำลัง)' : ''}`))}` : ''}`,
  },
  work: {
    title: 'การงานและการเงิน',
    native: 'कर्म · धन',
    tenth: (o) => `ภพที่ 10 (กัมมภพ) บอกเรื่องงาน ภพที่ 10 ของคุณคือ${sign(o.sign)} ${o.lordSentence}${o.occ.length ? ` ${grahas(o.occ)}ในภพที่ 10 มีผลกับหน้าที่การงานของคุณโดยตรง` : ''}`,
    d10: (o) => `ทศางศ์ (D10) ดวงย่อยสำหรับอาชีพ มีลัคนาอยู่${sign(o.sign)} มี${graha(SIGN_LORD[o.sign])}เป็นเจ้าราศี ดูรวมกันแล้วงานที่เหมาะคือ${o.careers.map((p) => `${CAREER_BRIEF_TH[p]} (${graha(p)})`).join(' ')}`,
    noD10: (lord) => `ไม่มีเวลาเกิด ดวงอาชีพทศางศ์ (D10) จึงไม่แม่นพอ ถ้าดูจากดาวจันทร์ งานที่เหมาะกับคุณคือ${CAREER_TH[lord]}`,
    money: (o) => `เรื่องเงินดูจากภพที่ 2 (เงินเก็บ กดุมภภพ) และภพที่ 11 (รายได้ ลาภภพ) ซึ่งมี${grahas(o.lords)}เป็นเจ้าของภพ ${o.rows.map((r, i) => `เจ้าของภพที่ ${i === 0 ? 2 : 11} คือ${graha(r.p)} อยู่ภพที่ ${r.house} ${dig(r.dignity)}`).join(' ')}`,
    dhana: (n) => `คุณมีธนโยค (โยคแห่งทรัพย์) ${n} โยค ดูรายละเอียดได้ที่หัวข้อโยคด้านล่าง ${n > 1 ? 'โยคเหล่านี้' : 'โยคนี้'}ให้ผลมากที่สุดในทศาของดาวที่สร้างโยค`,
    noDhana: 'ไม่มีธนโยคแบบตำรา รายได้จึงมักมาจากงานที่ทำสม่ำเสมอมากกว่าลาภลอย ช่วงทศาของเจ้าของภพที่ 11 เหมาะจะสร้างฐานะ',
  },
  love: {
    title: 'ความรักและการแต่งงาน',
    native: 'कलत्र · विवाह',
    seventh: (o) => `ภพที่ 7 (ปัตนิภพ) บอกเรื่องคู่และการแต่งงาน ภพที่ 7 ของคุณคือ${sign(o.sign)} คุณจึงมักถูกใจคนที่${PARTNER_STYLE_TH[o.sign]} ${o.lordSentence}${o.occ.length ? ` ${grahas(o.occ)}ในภพที่ 7 มีผลทั้งกับคู่ของคุณและการใช้ชีวิตคู่` : ''}`,
    venus: (o) =>
      `ดาวศุกร์ (ศุกระ) ดาวแห่งความรัก${dig(o.dignity)} อยู่${sign(o.sign)}${o.house !== null ? ` ในภพที่ ${o.house}` : ''}${o.combust ? ' และเป็นอัสตังคต คุณจึงอาจรักแต่ไม่ค่อยแสดงออก' : ''}${o.jupiter ? ` ตำราดั้งเดิมยังดูสามีจากดาวพฤหัสบดีด้วย ซึ่ง${dig(o.jupiter.dignity)} อยู่${sign(o.jupiter.sign)}` : ''}`,
    d9: (o) => `นวางศ์ (D9) ดวงย่อยเรื่องการแต่งงานและความเข้มแข็งในใจ มีลัคนาอยู่${sign(o.d9)} ราศีที่ 7 ของนวางศ์คือ${sign((o.d9 + 6) % 12)} มี${graha(SIGN_LORD[(o.d9 + 6) % 12])}เป็นเจ้าราศี ใช้ดูเรื่องคู่ได้อีกทาง${o.same ? ' ทั้งสองดวงได้เจ้าของภพที่ 7 เป็นดาวดวงเดียวกัน เรื่องคู่จึงชัดเจน' : ''}`,
    kuja: (s) => `กุชโทษ (โทษของดาวอังคารที่ดูก่อนแต่งงาน): ${s === 'present' ? 'มี ดูที่หัวข้อโทษด้านล่าง' : s === 'cancelled' ? 'มีแต่หักล้างไปแล้ว ดูที่หัวข้อโทษด้านล่าง' : 'ไม่มี'}`,
  },
  health: {
    title: 'สุขภาพ',
    native: 'आरोग्य',
    vitality: (o) => `โหราศาสตร์อินเดียดูสุขภาพจากลัคนา เจ้าลัคนา และดาวอาทิตย์ และดูจิตใจจากดาวจันทร์ เจ้าลัคนาของคุณ${STRENGTH[o.lagnaLord]} ดาวอาทิตย์${STRENGTH[o.sun]} และดาวจันทร์${STRENGTH[o.moon]}`,
    body: (o) => `ตามตำรา ${sign(o.sign)}ที่เป็น${o.known ? 'ลัคนา' : 'จันทรลัคนา'}เกี่ยวกับ${BODY_DETAIL_TH[o.sign]} อ่านไว้เตือนให้ดูแลตัวเอง ไม่ใช่การวินิจฉัยโรค`,
    strain: (in6, in8) =>
      `${[in6.length ? `${grahas(in6)}ในภพที่ 6` : '', in8.length ? `${grahas(in8)}ในภพที่ 8` : ''].filter(Boolean).join(' และ')} จึงควรพักผ่อนและดูแลตัวเองสม่ำเสมอ โดยเฉพาะในทศาของ${grahas([...in6, ...in8])}`,
    noStrain: 'ไม่มีดาวอยู่ในภพที่ 6 หรือภพที่ 8 เรื่องสุขภาพถือว่าดี',
    doctor: 'มีปัญหาสุขภาพเมื่อไรให้ไปพบแพทย์ คำทำนายอ่านไว้เป็นแง่คิดเท่านั้น',
  },
  yogas: {
    title: 'โยค: ดาวที่มาเจอกันแบบพิเศษ',
    native: 'योग',
    intro: 'โยคคือดาวที่มาเจอกันในแบบที่ตำราบอกผลไว้ ตรงนี้แสดงเฉพาะโยคที่ครบเงื่อนไขในดวงคุณ โยคให้ผลมากที่สุดในทศาของดาวที่สร้างโยคนั้น',
    none: 'โยคหลักที่ตรวจในแอปนี้ (คชเกสรี พุธาทิตย์ ปัญจมหาบุรุษทั้งห้า ราชโยค ธนโยค และนีจภังค์) ไม่มีโยคไหนครบเงื่อนไข ซึ่งพบได้บ่อยและไม่ใช่เรื่องร้าย ให้ดูกำลังของดาวและทศาแทน',
    noLagna: 'ราชโยค ธนโยค และมหาบุรุษโยคต้องใช้ลัคนา จึงไม่ได้ตรวจเมื่อไม่มีเวลาเกิด',
    bullet: (y) => `${y.name} (${y.gloss}): ${y.formedBy} ${y.notes.join(' ')}`,
    share: (has, clear) => `ใน 100 คนมีโยคนี้ราว ${Math.round(has)} คน และมีแบบไม่มีจุดอ่อนราว ${Math.round(clear)} คน`,
    chapters: (xs, tz) => `ทศาของดาวที่สร้างโยคนี้ก่อนอายุ 80: ${list(xs.map((x) => `${graha(x.lord)} ${years(x.start, x.end, tz)}`))}`,
    noChapter: 'ดาวที่สร้างโยคนี้ไม่มีมหาทศาก่อนอายุ 80 จึงไม่ได้พูดถึงในคำทำนายแบบสั้น',
  },
  doshas: {
    title: 'โทษ: ข้อที่ต้องระวังและสิ่งที่หักล้าง',
    native: 'दोष',
    intro: 'โทษคือข้อที่โหรมักดู โดยเฉพาะก่อนแต่งงาน ส่วนใหญ่มีอย่างอื่นในดวงมาหักล้างหรือทำให้เบาลง และไม่มีข้อไหนตัดสินชีวิตได้ แต่ละข้อบอกไว้ว่ามีหรือไม่มี',
    bullet: (d) => {
      const st = d.status === 'present' ? 'มี' : d.status === 'cancelled' ? 'มีแต่หักล้างไปแล้ว' : 'ไม่มี'
      const extra =
        d.id === 'kaalsarp' && d.status === 'present'
          ? ' ตำราหลักเล่มเก่า (พฤหัตปาราศรโหราศาสตร์) ไม่ได้พูดถึงเรื่องนี้ และยังไม่มีใครบอกได้ว่าเริ่มมีเมื่อไร บี. วี. รามัน ซึ่งเขียนถึงเรื่องนี้เมื่อ ค.ศ. 1947 บอกไว้ทั้งผลดีและผลที่ต้องระวัง ใน 100 คนมีแบบนี้ราว 8 คน และไม่ต้องทำพิธีแก้'
          : d.id === 'kuja' && d.status === 'present'
            ? ' ตามธรรมเนียมมักให้คู่กับคนที่มีโทษเดียวกัน และหลายตำราว่าโทษนี้เบาลงหลังอายุ 28'
            : ''
      return `${d.name} (${d.gloss}): ${st} ${d.detail}${d.cancellations.length ? ` หักล้างเพราะ${list(d.cancellations)}` : ''}${extra}`
    },
  },
  dasha: {
    title: (maha, antar) => `ช่วงชีวิต: มหาทศา${graha(maha)} อันตรทศา${graha(antar)}`,
    native: 'विंशोत्तरी दशा',
    intro: (o) => `วิมโศตตรีทศาแบ่งชีวิต 120 ปีเป็นช่วงของเก้าดาวเรียงตามลำดับตายตัว คุณเกิดใน${nak(o.nak)} มี${graha(o.lord)}เป็นเจ้านักษัตร ช่วงแรกของชีวิตจึงเป็นช่วงของ${graha(o.lord)} ยาว ${o.years.toFixed(1)} ปี ดาวของแต่ละช่วงให้ผลตามภพที่ตัวเองเป็นเจ้าของและภพที่ตัวเองอยู่`,
    maha: (o) =>
      `มหาทศา (ช่วงใหญ่): ${graha(o.lord)} ตั้งแต่ ${date(o.start, o.tz)} ถึง ${date(o.end, o.tz)} เป็น${GRAHA_TEXT_TH[o.lord].dasha} ${o.meaning}${o.strength === 'strong' ? ` ${graha(o.lord)}มีกำลังในดวงคุณ ช่วงนี้จึงเป็นช่วงที่ดีช่วงหนึ่ง` : o.strength === 'weak' ? ` ${graha(o.lord)}มีกำลังน้อยในดวงคุณ ช่วงนี้จึงต้องเหนื่อยกว่าปกติ วิธีแก้ด้านล่างเลือกมาเพื่อดาวดวงนี้` : ''}`,
    antar: (o) =>
      `อันตรทศา (ช่วงย่อย): ${graha(o.antar)} ตั้งแต่ ${date(o.start, o.tz)} ถึง ${date(o.end, o.tz)} ${o.maha === o.antar ? 'ช่วงย่อยแรกเป็นของดาวดวงเดียวกัน เรื่องของดาวดวงนี้จึงชัดที่สุด' : `เป็น${firstChunks(GRAHA_TEXT_TH[o.antar].dasha, 3)} และมีเรื่องของ${graha(o.maha)}ด้วย ${o.meaning}`}${o.angle === null || o.tense === null ? '' : o.tense ? ` ${graha(o.antar)}อยู่ภพที่ ${o.angle} จาก${graha(o.maha)} เป็นมุมที่ขัดกัน เรื่องของสองดาวจึงอาจไปด้วยกันยากหน่อย` : ` ${graha(o.antar)}อยู่ภพที่ ${o.angle} จาก${graha(o.maha)} เป็นมุมที่ช่วยกัน เรื่องของสองดาวจึงไปด้วยกันได้ดี`}`,
    praty: (lord, end, tz) => `ปรัตยันตรทศา (ช่วงย่อยของช่วงย่อย): ${graha(lord)} ถึง ${date(end, tz)}`,
    pratyList: (maha, antar, xs, tz) => `ช่วงย่อยทั้งเก้า (ปรัตยันตรทศา) ใน${graha(maha)}–${graha(antar)} เริ่มราววันที่เหล่านี้: ${xs.map((x) => `${graha(x.lord)} ${date(x.start, tz)}`).join(' · ')} เวลาเกิดต่างกันไม่กี่นาที วันที่เหล่านี้ก็เลื่อนได้หลายสัปดาห์`,
    next: (lord, start, tz) => `มหาทศาถัดไป: ${graha(lord)} ตั้งแต่ ${date(start, tz)} เป็น${firstChunks(GRAHA_TEXT_TH[lord].dasha, 3)}`,
    bullet: (o) =>
      `${graha(o.maha)}–${graha(o.antar)} ${date(o.start, o.tz)} ถึง ${date(o.end, o.tz)}: ${firstChunks(GRAHA_TEXT_TH[o.antar].dasha, 3)}${!o.known ? '' : o.ruled.length ? ` ${graha(o.antar)}เป็นเจ้าของภพที่ ${nums(o.ruled)}` : ` ${graha(o.antar)}ให้ผลเหมือน${graha(o.signLord)} ซึ่งเป็นเจ้าราศีที่ตัวเองอยู่`}`,
  },
  sadesati: {
    title: (running) => (running ? 'สาเฑสาตี: กำลังเกิดขึ้นตอนนี้' : 'ดาวเสาร์และสาเฑสาตี'),
    native: 'साढ़े साती',
    intro: 'สาเฑสาตี (แปลว่า เจ็ดปีครึ่ง) คือช่วงที่ดาวเสาร์เดินผ่านราศีก่อนราศีดาวจันทร์ ราศีดาวจันทร์ และราศีถัดไป รวมราวเจ็ดปีครึ่ง มาทุกราวสามสิบปี เป็นช่วงที่ต้องอดทนมากกว่าปกติ จะหนักหรือเบาดูจากดวงของแต่ละคน',
    now: (o) => {
      const { curr, tz } = o
      return `ตอนนี้ดาวเสาร์อยู่${sign(o.sign)} ภพที่ ${o.house} นับจากดาวจันทร์ ${curr?.kind === 'sade-sati' ? `สาเฑสาตีของคุณเริ่ม ${date(curr.start, tz)} ถึง ${date(curr.end, tz)}${o.part !== null ? ` ตอนนี้อยู่ใน${SADE_SATI_TEXT_TH[o.part]}` : ''}` : curr?.kind === 'ashtama' ? `นี่คืออัษฏมศนิ (ดาวเสาร์อยู่ภพที่ 8 จากดาวจันทร์ ถึง ${date(curr.end, tz)}) สองปีครึ่งนี้ทำแผนใหญ่ทีละขั้น` : curr?.kind === 'kantaka' ? `นี่คือกัณฏกศนิ (ดาวเสาร์อยู่ภพที่ 4 จากดาวจันทร์ ถึง ${date(curr.end, tz)}) เรื่องบ้านและความสงบในใจต้องดูแลเป็นพิเศษ` : 'ตอนนี้คุณไม่ได้อยู่ในสาเฑสาตี'}`
    },
    points: (n, weight) => `ถ้านับแต้มแบบอัษฏกวรรค (แต้มจากแปดแหล่ง ตามตารางของปราศระ) ดาวเสาร์ได้ ${n} จาก 8 แต้มในราศีนี้สำหรับดวงคุณ โหรสมัยนี้ถือว่า${WEIGHT[weight]} (0 ถึง 3 แต้มหนัก 4 แต้มกลางๆ 5 ถึง 8 แต้มเบา)`,
    rest: (r, tz) => `ดาวเสาร์จะย้ายออกไป ${date(r.start, tz)} ถึง ${date(r.end, tz)} ช่วงนั้นจึงได้พัก`,
    jupiter: (o) => `ตอนนี้ดาวพฤหัสบดีอยู่${sign(o.sign)} ราศีที่ ${o.house} นับจากดาวจันทร์${o.points === null || !o.weight ? '' : ` ได้ ${o.points} จาก 8 แต้มในดวงคุณ (${WEIGHT[o.weight]})`}`,
    next: (start, tz) => `สาเฑสาตีครั้งต่อไปของคุณเริ่ม ${date(start, tz)}`,
    help: 'คนที่ขยัน ซื่อสัตย์ อดทน และชอบช่วยคนอื่นจะได้ผลดีในช่วงนี้ วิธีแก้ตามธรรมเนียมคือสวดบทหนุมานจาลีสาหรือมนตร์ของพระศนิในวันเสาร์ และทำทานให้ผู้สูงอายุและผู้ใช้แรงงาน',
  },
  panchang: {
    title: 'ปัญจางค์วันเกิด: องค์ห้าของวันที่คุณเกิด',
    native: 'जन्म पञ्चाङ्ग',
    intro: 'ปัญจางค์ (องค์ห้า) คือปฏิทินโหราศาสตร์อินเดีย แต่ละข้อของเวลาเกิดบอกนิสัยเพิ่มอีกอย่าง',
    tithi: (o) => `ดิถี (วันทางจันทรคติ): ${o.shukla ? 'ศุกลปักษ์' : 'กฤษณปักษ์'} ${tithiNameTh(o.tithi)} วันที่ ${((o.tithi - 1) % 15) + 1} ของ${o.shukla ? 'ข้างขึ้น' : 'ข้างแรม'} จัดอยู่ในกลุ่ม${TITHI_GROUP_TH[o.group]} ${TITHI_GROUP_TEXT_TH[o.group]}`,
    vara: (o) => `วาร (วัน นับจากพระอาทิตย์ขึ้น): ${VARA_TH[o.vara]} (${WEEKDAY_TH[o.vara]}) ${VARA_TEXT_TH[o.vara]}${o.sunrise ? ` วันนั้นพระอาทิตย์ขึ้นเวลา ${fmtTime(o.sunrise, o.tz)} น.` : ''}`,
    nak: (o) => `กลุ่มดาวที่ดวงจันทร์อยู่: ${nak(o.nak)} มี${graha(o.lord)}เป็นเจ้านักษัตร`,
    yoga: (y) => `โยค (ดวงอาทิตย์รวมดวงจันทร์): ${YOGA_NAME_TH[y]} (${YOGA_GLOSS_TH[y]})`,
    karana: (k) => `กรณ (ครึ่งดิถี): ${KARANA_NAME_TH[k] ?? k} ${KARANA_GLOSS_TH[k]}`,
  },
  remedies: {
    title: 'วิธีแก้แบบง่ายๆ',
    native: 'उपाय',
    intro: 'วิธีแก้แบบอินเดีย (อุปาย) ช่วยให้ใจนิ่งและฝึกนิสัยที่ดีของดาวแต่ละดวง วิธีง่ายๆ ด้านล่างมีมนตร์ (บทสวดสั้นๆ มักสวด 108 จบ) วันของดาว สีของดาว และการทำทาน เลือกมาให้ดาวของช่วงนี้ เจ้าลัคนา และดาวที่กำลังน้อย สีในข้อนี้ใส่เพื่อบูชาดาวในวันของดาวดวงนั้น เป็นคนละเรื่องกับสีมงคลประจำตัว สองรายการจึงไม่ต้องตรงกัน',
    gems: 'มีคนขายพลอยแก้ดวงกันมาก แต่แอปนี้ไม่แนะนำให้ซื้อ ตำราดั้งเดิมให้สวดมนตร์ ทำทาน และทำดีก่อน และว่ากันว่าใส่พลอยที่ไม่ถูกกับดวงก็ไม่ดี',
    bullet: (p) => {
      const t = GRAHA_TEXT_TH[p]
      return `${graha(p)}${GRAHA_SA_TH[p] !== GRAHA_TH[p] ? ` (${GRAHA_SA_TH[p]})` : ''}: ${t.mantra} ทำใน${t.day} ใส่หรือพกสี${t.colour} และทำทานด้วย${t.charity}`
    },
  },
  headline: (o) =>
    `${o.known ? 'ลัคนา' : 'จันทรลัคนา'}${sign(o.lagna)} · ดาวจันทร์${sign(o.moonSign)} ${nak(o.moonNak)}${o.now ? ` · ตอนนี้อยู่ในทศา${graha(o.now.maha)}–${graha(o.now.antar)}` : ''}${o.sadeSati ? ' · อยู่ในสาเฑสาตี' : ''}`,

  plain: {
    headline: (o) => {
      const who = o.known ? `คนอื่นมองว่าคุณ${SIGN_PLAIN_TH[o.lagna].short} แต่จริงๆ แล้วคุณ${SIGN_PLAIN_TH[o.moonSign].heartShort.replace(' ', 'และ')}` : `คุณเป็นคน${SIGN_PLAIN_TH[o.moonSign].short}`
      if (!o.now) return who
      const { maha, antar, end, area } = o.now
      return `ช่วงนี้ถึง${monthYear(end, o.tz)} เรื่องสำคัญคือ${PLANET_PLAIN_TH[antar].short}${area === null ? '' : ` โดยเฉพาะเรื่อง${AREA_SHORT_TH[area - 1]}`} ${maha === antar ? 'และเพิ่งเริ่มช่วงยาวของเรื่องนี้' : `ส่วนเรื่องหลักของช่วงยาวคือ${PLANET_PLAIN_TH[maha].short}`} ${who}`
    },
    overview: {
      title: 'ดวงของคุณโดยสรุป',
      known: (o) => `สรุปสั้นๆ คนอื่นมองว่าคุณ${SIGN_PLAIN_TH[o.lagna].short} แต่จริงๆ แล้วคุณ${SIGN_PLAIN_TH[o.moonSign].heartShort.replace(' ', 'และ')}`,
      unknown: (o) => `ไม่มี${o.timeKnown ? 'สถานที่เกิด' : 'เวลาเกิด'} คำทำนายนี้จึงเริ่มจากดวงจันทร์ ซึ่งบอกเรื่องความรู้สึก คุณเป็นคน${SIGN_PLAIN_TH[o.moonSign].heartShort.replace(' ', 'และ')}`,
      chapter: (lord, end, tz) => `โหราศาสตร์อินเดียแบ่งชีวิตเป็นช่วงยาวๆ แต่ละช่วงมีเรื่องหลักของตัวเอง ช่วงนี้ของคุณเป็นเรื่อง${PLANET_PLAIN_TH[lord].period} ไปจนถึง${monthYear(end, tz)}`,
    },
    lagna: {
      title: (known) => (known ? 'คนอื่นมองคุณแบบไหน' : 'ตัวตนของคุณ'),
      unknown: (s) => `ไม่มีเวลาเกิด จึงดูนิสัยจากดวงจันทร์แทน ${SIGN_PLAIN_TH[s].like}`,
      lord: (s, house) =>
        `${verdict(s, 'ดาวที่มีผลกับชีวิตคุณมากที่สุดอยู่ในตำแหน่งดี คุณจึงอดทน มั่นใจ และเจอเรื่องแย่ก็ไม่จมอยู่นาน', 'ดาวที่มีผลกับชีวิตคุณมากที่สุดส่งผลไม่เต็มที่ ควรดูแลสุขภาพและหมั่นให้กำลังใจตัวเอง กิจวัตรที่สม่ำเสมอช่วยได้', 'ดาวที่มีผลกับชีวิตคุณมากที่สุดอยู่ในระดับพอใช้ พยายามสม่ำเสมอแล้วจะได้ผล')} เรื่องที่สำคัญกับชีวิตคุณมากคือ${AREA_PLAIN_TH[house - 1]}`,
      helper: (o) => `ดาวที่ช่วยคุณมากที่สุดคือ${graha(o.p)} เพราะดูแลทั้งเรื่อง${AREA_SHORT_TH[o.houses[0] - 1]} และเรื่อง${AREA_SHORT_TH[o.houses[1] - 1]}${o.strong ? '' : ' ในดวงคุณดาวดวงนี้ช่วยได้ช้าหน่อย สองเรื่องนี้จึงต้องใจเย็น'}`,
      touch: (ps, jupiter) => `คนอื่นยังเห็น${list(ps.map((p) => PLANET_PLAIN_TH[p].touch))}ในตัวคุณด้วย${jupiter ? ' และตำราว่าคุณมีดาวดีคุ้มครอง เวลาลำบากมักมีคนช่วย' : ''}`,
      protection: 'ตำราว่าดวงคุณมีดาวดีคุ้มครอง เวลาลำบากมักมีคนช่วย',
    },
    moon: {
      title: 'ความรู้สึกและจิตใจ',
      heart: (o) => `${SIGN_PLAIN_TH[o.sign].heart}${o.firm ? ' ดวงจันทร์ของคุณอยู่ในตำแหน่งที่ดีมาก อารมณ์จึงมั่นคง' : o.debilitated ? ' ดวงจันทร์ของคุณอยู่ในตำแหน่งที่ต้องระวังที่สุด คุณอาจเก็บความรู้สึกไว้คนเดียว คุยกับคนที่ไว้ใจแล้วจะดีขึ้น' : ''}`,
      star: (n) => `กลุ่มดาวที่ดวงจันทร์อยู่ตอนคุณเกิดบอกว่าคุณ${NAK_PLAIN_TH[n]}`,
      phase: (o) =>
        o.far
          ? `คุณเกิด${o.growing ? 'ข้างขึ้น' : 'ข้างแรม'}ตอนที่ดวงจันทร์สว่างมาก เจอเรื่องแย่ก็ทำใจได้เร็ว`
          : `คุณเกิด${o.growing ? 'ข้างขึ้น' : 'ข้างแรม'}ตอนที่ดวงจันทร์สว่างน้อย ควรดูแลจิตใจให้ดี ถ้าได้พักผ่อน มีกิจวัตร และอยู่กับคนใจดี ใจจะสงบขึ้น`,
    },
    sun: {
      title: 'เป้าหมายในชีวิต',
      purpose: (o) => `${SIGN_PLAIN_TH[o.sign].purpose}${o.dignity === 'exalted' ? ' ดวงอาทิตย์ของคุณอยู่ในตำแหน่งที่ดีที่สุด คุณจึงมั่นใจและใจสู้' : o.dignity === 'debilitated' ? ' ดวงอาทิตย์ของคุณอยู่ในตำแหน่งที่ต้องระวังที่สุด ความมั่นใจต้องค่อยๆ สร้าง มีคนอยู่ข้างๆ แล้วจะง่ายขึ้น' : ''}`,
      area: (h) => `เรื่องในชีวิตที่เกี่ยวกับเป้าหมายนี้มากที่สุดคือ${AREA_PLAIN_TH[h - 1]}`,
      western: (o) =>
        o.western !== o.sign
          ? `ถ้าดูดวงแบบทั่วไป คุณคือ${sign(o.western)} แต่โหราศาสตร์อินเดียวัดเทียบกับดาวจริงบนฟ้า ดวงอาทิตย์ของคุณจึงอยู่${sign(o.sign)}`
          : `ดวงอาทิตย์ของคุณอยู่${sign(o.sign)}ทั้งแบบอินเดียและแบบทั่วไป`,
    },
    planets: {
      title: 'จุดแข็งและเรื่องที่ต้องดูแล',
      strong: (ps) => `เรื่องที่เด่นที่สุดของคุณคือ${list(ps.map((p) => PLANET_PLAIN_TH[p].word))} จุดแข็งที่ใช้ได้เสมอคือ${PLANET_PLAIN_TH[ps[0]].strong}`,
      noStrong: 'ในดวงไม่มีเรื่องไหนเด่นเป็นพิเศษ คุณจะเก่งขึ้นจากการฝึกสม่ำเสมอ',
      weak: (ps) => `เรื่องที่ต้องดูแลมากขึ้นคือ${list(ps.map((p) => PLANET_PLAIN_TH[p].word))} ระวัง${PLANET_PLAIN_TH[ps[0]].weak}`,
      noWeak: 'ในดวงไม่มีเรื่องไหนน่าห่วงเป็นพิเศษ ถือว่าดี',
      mixed: (ps) => `เรื่อง${list(ps.map((p) => PLANET_PLAIN_TH[p].word))}อยู่ในระดับพอใช้ มีทั้งวันที่ดีและวันที่ต้องพยายามหน่อย`,
    },
    houses: {
      title: 'แต่ละเรื่องในชีวิต',
      fromMoon: 'ไม่มีเวลาเกิด ส่วนนี้จึงนับเรื่องต่างๆ ในชีวิตจากดวงจันทร์',
      best: (hs) => `เรื่องที่ดวงช่วยมากที่สุดคือ${list(hs.map((h) => AREA_SHORT_TH[h - 1]))} ทำเรื่องนี้ก่อนจะได้ผลดี`,
      noBest: 'ไม่มีเรื่องไหนเด่นกว่าเรื่องอื่นมาก ทุกเรื่องพอๆ กัน',
      hard: (hs) => `เรื่อง${list(hs.map((h) => AREA_SHORT_TH[h - 1]))}ต้องพยายามมากกว่าเรื่องอื่น แต่ทำไปแล้วจะเก่งขึ้น อย่าเพิ่งถอดใจ`,
      noHard: 'ไม่มีเรื่องไหนยากเป็นพิเศษ',
    },
    work: {
      title: 'การงานและการเงิน',
      fields: (fields, s) =>
        `งานที่มักเหมาะกับคุณ เช่น ${list(fields)} ${verdict(s, 'ดวงเรื่องงานดี ทำงานสม่ำเสมอแล้วมักมีคนเห็นและได้ผลตอบแทน', 'ดวงเรื่องงานต้องใช้ความอดทน เลือกทางแล้วทำให้เต็มที่ อย่าเพิ่งท้อ', 'ดวงเรื่องงานพอใช้ ใจเย็นๆ และทำสม่ำเสมอ แล้วจะก้าวหน้า')}`,
      dhana: (o) => {
        const when = !o.chapter ? '' : o.chapter.when === 'now' ? ` ตอนนี้เป็นช่วงที่ดีที่สุด ไปจนถึงปี ${yearOf(o.chapter.end, o.tz)}` : ` ช่วงที่ดีที่สุดคือ${years(o.chapter.start, o.chapter.end, o.tz)}`
        return `${o.clear ? 'ดวงคุณมีข้อดีเรื่องสร้างฐานะที่เห็นชัด' : 'ดวงคุณมีข้อดีเรื่องสร้างฐานะอยู่บ้าง แต่ให้งานประจำเป็นรายได้หลัก'}${when}`
      },
      noDhana: 'ในดวงไม่มีข้อที่บอกว่าจะรวยเร็ว เงินมักมาจากการทำงานสม่ำเสมอมากกว่าลาภลอย',
      income: (s) => (s === 'weak' ? 'รายได้อาจขึ้นลงบ้าง ตั้งงบง่ายๆ และเก็บเงินสำรองไว้จะช่วยได้' : s === 'strong' ? 'รายได้ดีและมีคนคอยช่วย ติดต่อคนรู้จักไว้เสมอ' : 'คุณเหมาะกับการเก็บเงินทีละนิดมากกว่าเสี่ยงก้อนใหญ่'),
    },
    love: {
      title: 'ความรักและคู่ชีวิต',
      partner: (sg, s, area) => {
        const tied = area === null || area === 7 ? '' : `เรื่องคู่ของคุณเกี่ยวกับเรื่อง${AREA_SHORT_TH[area - 1]}มาก`
        return `คุณมักถูกใจคนที่${PARTNER_STYLE_TH[sg]} ${verdict(s, `ดวงเรื่องคู่ของคุณดี ${tied}`, `เรื่องคู่ต้องอดทนและคุยกันตรงๆ ทั้งสองฝ่าย ${tied}`, tied || 'ชีวิตคู่จะดีแค่ไหนอยู่ที่ทั้งสองคนช่วยกันดูแล').trim()}`
      },
      venus: (o) =>
        `${verdict(o.venus, 'ความรักเป็นเรื่องเด่นของคุณ', 'เรื่องรักต้องใส่ใจมากขึ้นหน่อย ระวังใช้เงินเกินตัวหรือมองข้ามคนที่อยู่ข้างๆ', o.area === null ? 'เรื่องรักของคุณอยู่ในระดับกลางๆ' : `คุณมักแสดงความรักผ่านเรื่อง${AREA_SHORT_TH[o.area - 1]}${o.again ? 'ด้วย' : ''}`)}${o.d9 === 'better' ? ' ในผังเรื่องคู่ ดาวแห่งความรักของคุณดีกว่าในผังหลัก พออยู่กับใครจริงจังแล้ว เรื่องรักน่าจะง่ายขึ้น' : o.d9 === 'worse' ? ' ในผังเรื่องคู่ ดาวแห่งความรักของคุณเบากว่าในผังหลัก พออยู่ด้วยกันแล้วก็ยังต้องหาเวลาให้กัน' : ''}${o.combust ? ' คุณอาจรักแต่ไม่ค่อยแสดงออก ลองพูดออกมาบ้าง' : ''}${o.jupiter ? ` ตำราดั้งเดิมยังดูคู่ของผู้หญิงจากดาวพฤหัสบดีด้วย ซึ่งในดวงคุณ${verdict(o.jupiter, 'อยู่ในตำแหน่งที่ดี', 'ส่งผลไม่เต็มที่', 'อยู่ในระดับพอใช้')}` : ''}`,
      kuja: (s) =>
        s === 'present'
          ? 'ดาวอังคารในดวงคุณอยู่ตรงที่ตำราอินเดียให้ระวังเรื่องคู่ คุณอาจใจร้อนกับคนรัก (ตำราเรียกว่ามังคลิก) ตามธรรมเนียมมักให้คู่กับคนที่มีเหมือนกัน และหลายตำราว่าจะเบาลงหลังอายุยี่สิบปลายๆ'
          : s === 'cancelled'
            ? 'ดาวอังคารในดวงคุณอยู่ตรงที่ตำราอินเดียให้ระวังเรื่องคู่ แต่มีข้อยกเว้นช่วยไว้แล้ว ไม่ต้องกังวล'
            : 'เรื่องคู่ ดาวอังคารในดวงคุณไม่ได้อยู่ตรงที่ตำราอินเดียให้ระวัง',
    },
    health: {
      title: 'สุขภาพ',
      energy: (o) =>
        `${o.nWeak >= 2 ? 'คุณต้องตั้งใจดูแลสุขภาพ นอนให้พอ กินให้ตรงเวลา และออกกำลังกาย' : o.nStrong >= 2 ? 'ดวงของคุณบอกว่าร่างกายแข็งแรงและหายป่วยเร็ว' : 'สุขภาพโดยรวมดี ดูแลตัวเองให้สม่ำเสมอ'} ตามตำรา ดวงของคุณเกี่ยวกับ${BODY_PLAIN_TH[o.sign]} อ่านไว้เตือนให้ดูแลตัวเอง ไม่ใช่การวินิจฉัยโรค`,
      rest: (ps) => `ควรพักผ่อนสม่ำเสมอ โดยเฉพาะในช่วงชีวิตเรื่อง${list(ps.map((p) => PLANET_PLAIN_TH[p].short))}`,
      calm: 'ในดวงไม่มีเรื่องสุขภาพที่น่าห่วงเป็นพิเศษ ถือว่าดี',
    },
    yogas: {
      title: 'จุดเด่นพิเศษในดวง',
      first: (o) => `จุดเด่นที่สุดในดวงคุณคือเรื่อง${TH.plain.yogas.meaning(o.id)} ${common(o.oneIn)}${showsWhen(o)}`,
      second: (o) => `อีกเรื่องที่เด่นคือ${TH.plain.yogas.meaning(o.id)} ${common(o.oneIn)}${showsWhen(o)}`,
      allSoft: 'ดวงคุณมีจุดเด่นแบบที่คนส่วนใหญ่ก็มี และแต่ละอย่างมีเรื่องอื่นในดวงทำให้เบาลง ไม่มีข้อไหนเด่นเป็นพิเศษ ส่วนอื่นของคำทำนายจึงบอกตัวคุณได้มากกว่า',
      moreInDetail: 'จุดเด่นที่เบากว่านี้ดูได้ในรายละเอียด',
      noTime: 'บางอย่างต้องใช้เวลาเกิด จึงยังไม่ได้ดู',
      none: 'ในดวงคุณไม่มีจุดเด่นพิเศษที่ครบเงื่อนไข ซึ่งพบได้บ่อย ไม่ต้องกังวล',
      meaning: (id) => {
        if (id === 'gajakesari') return 'ชื่อเสียงดีที่ช่วยคุ้มครองคุณ'
        if (id === 'budhaditya') return 'ความคิดที่เฉียบแหลม'
        if (id.startsWith('mahapurusha-')) return MAHAPURUSHA_PLAIN_TH[id.slice(12) as Graha] ?? 'พรสวรรค์ที่โดดเด่น'
        if (id.startsWith('raja-')) return 'ตำแหน่งที่สูงขึ้น'
        if (id.startsWith('dhana-')) return 'การสร้างฐานะ'
        if (id.startsWith('neecha-')) return 'การทำจุดอ่อนให้เป็นจุดแข็ง'
        return 'พรสวรรค์พิเศษ'
      },
    },
    doshas: {
      title: 'เรื่องที่หมอดูมักเช็ก',
      present: (ids) => {
        const tips = ids.map((id) =>
          id === 'kuja' ? 'เรื่องใจร้อน ตำรามักให้คู่กับคนที่มีเหมือนกัน' : id === 'kaalsarp' ? 'เรื่องดาวรวมกันฝั่งเดียว ตำราหลักเล่มเก่าไม่ได้พูดถึง และยังไม่มีใครบอกได้ว่าเริ่มมีเมื่อไร ไม่ต้องทำพิธีแก้' : 'ถ้ารู้สึกเหงา ให้อยู่กับคนดีๆ และหาคนคุยระบายบ้าง',
        )
        return `หมอดูมักเช็กสามเรื่อง ดวงของคุณมี${list(ids.map((id) => DOSHA_PLAIN_TH[id]))} ${tips.join(' ')}`
      },
      none: (saturn) => `สามเรื่องที่หมอดูมักเช็ก ดวงคุณไม่มีเลย${saturn ? ' ส่วนช่วงเจ็ดปีครึ่งของดาวเสาร์เป็นอีกเรื่องหนึ่ง อ่านได้ในหัวข้อดาวเสาร์' : ''}`,
      cancelled: (ids) => `${list(ids.map((id) => DOSHA_PLAIN_TH[id]))}มีอย่างอื่นในดวงหักล้างไปแล้ว จึงไม่นับ`,
    },
    dasha: {
      title: 'ช่วงชีวิตตอนนี้',
      chapter: (o) =>
        `ตั้งแต่${monthYear(o.start, o.tz)} ถึง${monthYear(o.end, o.tz)} เป็นช่วงยาวเรื่อง${PLANET_PLAIN_TH[o.lord].period}${o.stands === null ? '' : o.rules.includes(o.stands) ? ` สำหรับคุณเน้นที่เรื่อง${list(o.rules.map((h) => AREA_SHORT_TH[h - 1]))}` : o.rules.length ? ` สำหรับคุณ เรื่อง${list(o.rules.map((h) => AREA_SHORT_TH[h - 1]))}จะสำคัญขึ้น และมักมาทางเรื่อง${AREA_SHORT_TH[o.stands - 1]}` : ` สำหรับคุณมักมาทางเรื่อง${AREA_SHORT_TH[o.stands - 1]}`} ${verdict(o.strength, 'ดาวของช่วงนี้ดีในดวงคุณ จึงเป็นช่วงที่ดีช่วงหนึ่ง', 'ดาวของช่วงนี้ส่งผลไม่เต็มที่ในดวงคุณ จึงต้องพยายามมากกว่าปกติ', 'ดาวของช่วงนี้พอใช้ในดวงคุณ พยายามสม่ำเสมอแล้วจะได้ผล')}`,
      opening: (lord, end, tz) => `ไปจนถึง${monthYear(end, tz)} ยังเป็นช่วงแรก เรื่องเหล่านี้จึงเห็นชัดที่สุด ${PLANET_PLAIN_TH[lord].tip}`,
      within: (o) => `ไปจนถึง${monthYear(o.end, o.tz)} เรื่องที่สำคัญคือ${PLANET_PLAIN_TH[o.lord].period}${o.tense === true ? ' สองเรื่องนี้อาจขัดกันบ้าง ใจเย็นๆ' : o.tense === false ? ' สองเรื่องนี้ไปด้วยกันได้ดี' : ''} ${PLANET_PLAIN_TH[o.lord].tip}`,
      next: (rows, tz) => rows.map((r, i) => (r.opensChapter ? `${monthYear(r.start, tz)} เริ่มช่วงยาวใหม่เรื่อง${PLANET_PLAIN_TH[r.lord].short}` : `${monthYear(r.start, tz)} ${i ? 'เป็น' : 'เปลี่ยนมาเป็น'}เรื่อง${PLANET_PLAIN_TH[r.lord].short}`)).join(' '),
    },
    sadesati: {
      title: (running) => (running ? 'ช่วงเจ็ดปีครึ่งของดาวเสาร์: ตอนนี้' : 'ช่วงเจ็ดปีครึ่งของดาวเสาร์'),
      now: (o) => {
        const tip = o.part === 12 ? ' ตอนนี้อยู่ช่วงต้น จัดบ้าน สะสางเรื่องค้าง และเตรียมตัวไว้' : o.part === 1 ? ' ตอนนี้อยู่ช่วงกลาง อย่ากดดันตัวเอง และพักให้พอ' : o.part === 2 ? ' ตอนนี้อยู่ช่วงท้าย ดูแลเรื่องเงินและครอบครัว สิ่งที่พยายามไว้จะเริ่มเห็นผล' : ''
        return o.kind === 'sade-sati'
          ? `ทุกราวสามสิบปีจะมีช่วงเจ็ดปีครึ่งที่ต้องอดทนมากกว่าปกติ ของคุณไปจนถึง${monthYear(o.end, o.tz)}${tip}`
          : o.kind === 'ashtama'
            ? `ไปจนถึง${monthYear(o.end, o.tz)} ดาวเสาร์บอกให้ช้าลงหน่อย แผนใหญ่ให้ทำทีละขั้น`
            : o.kind === 'kantaka'
              ? `ไปจนถึง${monthYear(o.end, o.tz)} ดาวเสาร์บอกให้ใส่ใจเรื่องบ้าน ให้เวลากับครอบครัวและการพักผ่อนมากขึ้น`
              : 'ตอนนี้ไม่มีเรื่องที่ต้องระวังจากดาวเสาร์'
      },
      weight: (o) =>
        [
          o.weight === 'heavy'
            ? 'ดูจากดวงคุณเอง ช่วงนี้ค่อนข้างหนัก ทำเรื่องใหญ่ทีละเรื่อง และเก็บเงินไว้บ้าง'
            : o.weight === 'even'
              ? 'ดูจากดวงคุณเอง ช่วงนี้กลางๆ ไม่หนักไม่เบา ทำไปเรื่อยๆ ก็พอ'
              : o.weight === 'light'
                ? 'ดูจากดวงคุณเอง ช่วงนี้ค่อนข้างเบา ทำงานสม่ำเสมอก็ยังได้ผลดี'
                : '',
          !o.rest ? '' : o.rest.start <= o.at ? `ตอนนี้เป็นช่วงพัก ไปจนถึง${monthYear(o.rest.end, o.tz)}` : `มีช่วงให้พักตั้งแต่${monthYear(o.rest.start, o.tz)} ถึง${monthYear(o.rest.end, o.tz)}`,
        ]
          .filter(Boolean)
          .join(' '),
      next: (o) =>
        `ช่วงเจ็ดปีครึ่งรอบต่อไปของคุณเริ่ม${monthYear(o.start, o.tz)} ถึง${monthYear(o.end, o.tz)}${o.easiest === null ? '' : ` ดูจากดวงคุณเอง ${SADE_PART[o.easiest]}น่าจะเบาที่สุด`}${o.rest ? ` และมีช่วงให้พักตั้งแต่${monthYear(o.rest.start, o.tz)} ถึง${monthYear(o.rest.end, o.tz)}` : ''}`,
      meets: (o) =>
        `ช่วงใกล้กันนั้น (${monthYear(o.start, o.tz)}) จะเริ่มช่วงใหม่เรื่อง${PLANET_PLAIN_TH[o.lord].short}ด้วย ${verdict(o.strength, 'ดาวของช่วงใหม่นี้ดีในดวงคุณ ถ้ามีโอกาสใหญ่เข้ามาก็รับไว้ แล้วลดเรื่องอื่นลงสักเรื่อง', 'ปีนั้นอย่าเพิ่งวางแผนใหญ่', 'ปีนั้นเลือกเรื่องหลักเรื่องเดียว เรื่องอื่นไว้ทีหลัง')}`,
    },
    panchang: {
      title: 'วันที่คุณเกิด',
      day: (o) =>
        o.beforeSunrise
          ? `คุณเกิดก่อนพระอาทิตย์ขึ้น ปฏิทินอินเดียจึงนับว่าคุณเกิด${WEEKDAY_TH[o.vara]} ตามตำราเป็น${VARA_TEXT_TH[o.vara]}`
          : `คุณเกิด${WEEKDAY_TH[o.vara]} ตามตำราเป็น${VARA_TEXT_TH[o.vara]}`,
      moon: (o) =>
        `คุณเกิด${o.growing ? 'ข้างขึ้น' : 'ข้างแรม'} เป็นวัน${TITHI_PLAIN_TH[o.group]} ${o.karana === 'Vishti' ? 'เวลาที่คุณเกิด ตำราว่าไม่เหมาะกับการเริ่มเรื่องใหม่ คุณจึงอาจถนัดทำเรื่องที่ค้างไว้ให้เสร็จมากกว่า' : `เวลาที่คุณเกิด ตำราว่า${KARANA_PLAIN_TH[o.karana] ?? 'เป็นช่วงกลางๆ'}`}`,
    },
    remedies: {
      title: 'สิ่งง่ายๆ ที่อาจช่วยได้',
      intro: (ps) => `วิธีแก้แบบอินเดียทำได้ง่ายๆ มีบทสวดสั้นๆ วันและสีของดาว และการทำทาน ของคุณเลือกมาเพื่อช่วยเรื่อง${list(ps.map((p) => PLANET_PLAIN_TH[p].word))}`,
      example: (p) => `เช่น ทุก${GRAHA_TEXT_TH[p].day} ใส่สี${GRAHA_TEXT_TH[p].colour.replace(' และ', ' หรือ')} และทำทานด้วย${PLANET_PLAIN_TH[p].charity} สีนี้ใส่เฉพาะวันนั้น เป็นคนละเรื่องกับสีมงคลประจำตัว`,
      end: 'แอปนี้ไม่แนะนำให้ซื้อพลอยแก้ดวง ทุกอย่างในนี้ทำได้โดยไม่ต้องเสียเงิน คำทำนายไม่ได้ตัดสินชีวิตใคร ถ้ากังวลเรื่องสุขภาพให้ไปพบแพทย์',
    },
  },

  yoga: {
    link: { together: 'อยู่ราศีเดียวกัน', exchange: 'แลกราศีกัน (ปริวรรตน์)', mutual: 'มองถึงกัน (ทฤษฏิ)' },
    weak: (n) => {
      switch (n.kind) {
        case 'debilitated':
          return `${graha(n.p)}เป็นนิจ`
        case 'combust':
          return `${graha(n.p)}เป็นอัสตังคต (ใกล้ดวงอาทิตย์เกินไป)`
        case 'dusthana':
          return `${graha(n.p)}อยู่ภพที่ ${n.house} ซึ่งเป็นภพที่ต้องระวัง (ทุสถาน)`
        case 'rules':
          return `${graha(n.p)}เป็นเจ้าของภพที่ ${nums(n.houses)} ด้วย`
      }
    },
    gajakesari: {
      name: 'คชเกสรีโยค',
      gloss: 'ช้างกับสิงห์',
      formedBy: 'ดาวพฤหัสบดีอยู่ภพเกณฑ์ (1 4 7 หรือ 10) นับจากดาวจันทร์',
      from: (h) => `ดาวพฤหัสบดีอยู่ราศีที่ ${h} นับจากดาวจันทร์`,
      weak: 'ดาวพฤหัสบดีอ่อนกำลัง (เป็นนิจ อัสตังคต หรืออยู่ราศีศัตรู) ตำราจึงว่าโยคนี้ให้ผลน้อยลง',
    },
    budhaditya: {
      name: 'พุธาทิตยโยค',
      gloss: 'ดาวพุธกับดาวอาทิตย์',
      formedBy: (h) => `ดาวอาทิตย์กับดาวพุธอยู่ด้วยกันใน${h !== null ? `ภพที่ ${h}` : 'ราศีเดียวกัน'}`,
      combust: (d) => `ดาวพุธห่างดาวอาทิตย์ ${d.toFixed(0)}° อยู่ในระยะอัสตังคต โยคที่พบบ่อยนี้จึงให้ผลไม่มาก ถ้าดาวพุธอยู่ห่างกว่านี้จะให้ผลเต็มที่`,
      clear: (d) => `ดาวพุธห่างดาวอาทิตย์ ${d.toFixed(0)}° พ้นระยะอัสตังคต โยคนี้จึงให้ผลเต็ม`,
    },
    mahapurusha: {
      name: (nm) => `${nm}โยค`,
      gloss: (gift) => `หนึ่งในห้าโยคของมหาบุรุษ (ปัญจมหาบุรุษ) ดีเรื่อง${gift}`,
      formedBy: (p) => `${graha(p)}อยู่ราศีเกษตรหรือราศีอุจในภพเกณฑ์`,
      at: (p, d, h) => `${graha(p)}เป็น${DIGNITY_SHORT_TH[d]}ในภพที่ ${h}`,
      combust: (p) => `${graha(p)}เป็นอัสตังคต ตำราว่าทำให้โยคนี้ให้ผลน้อยลง`,
      names: {
        Mars: ['รุจก', 'ความกล้า ความมุ่งมั่น และการสั่งการ'],
        Mercury: ['ภัทร', 'สติปัญญา การพูด และหัวการค้า'],
        Jupiter: ['หังส', 'ปัญญา คุณธรรม และการมีคนนับถือ'],
        Venus: ['มาลัพย', 'ความสง่างาม ความสุขสบาย และรสนิยมทางศิลปะ'],
        Saturn: ['ศศ', 'อำนาจ ความอดทน และการเป็นผู้นำคนหมู่มาก'],
      },
    },
    yogakaraka: {
      line: (formedBy, note) => `โยคการกะของคุณ (ดาวที่ช่วยลัคนานี้มากที่สุด) คือ${formedBy} ${note}`,
      name: 'โยคการกะ',
      gloss: 'ดาวดวงเดียวที่เป็นเจ้าของทั้งภพเกณฑ์และภพตรีโกณ ถือเป็นดาวที่ดีที่สุดสำหรับลัคนานี้',
      formedBy: (p, hs) => `${graha(p)} เจ้าของภพที่ ${nums(hs)}`,
      reduced: (ns) => `ผลลดลงเพราะ${list(ns)}`,
      good: (p, h) => `${graha(p)}อยู่ในตำแหน่งดีในภพที่ ${h} จึงให้ผลเต็มที่ โดยเฉพาะในทศาของตัวเอง`,
    },
    raja: {
      name: 'ราชโยค',
      gloss: 'โยคของผู้เป็นใหญ่ ดาวเจ้าของภพเกณฑ์มาเจอกับดาวเจ้าของภพตรีโกณ',
      formedBy: (o) => `${graha(o.a)} (เจ้าของภพที่ ${nums(o.ar)}) กับ${graha(o.b)} (เจ้าของภพที่ ${nums(o.br)}) ${o.link}`,
      mixed: (ns) => `ให้ผลพอใช้เพราะ${list(ns)}`,
      good: 'ดาวทั้งสองไม่มีจุดอ่อนใหญ่ๆ โยคนี้จึงให้ผลดี โดยเฉพาะในทศาของสองดาวนี้',
    },
    dhana: {
      name: 'ธนโยค',
      gloss: 'โยคเรื่องเงิน ดาวเจ้าของภพรายได้และเงินเก็บมาเจอกับดาวเจ้าของภพโชค',
      weaker: (ns) => `ให้ผลน้อยลงเพราะ${list(ns)}`,
      good: 'ดาวทั้งสองมีกำลังพอสมควร',
    },
    neecha: {
      name: 'นีจภังคโยค',
      gloss: 'การหักล้างความเป็นนิจ',
      rule: (r) => {
        switch (r.kind) {
          case 'dispositor-kendra':
            return `${graha(r.q)} เจ้าราศีที่ดาวนั้นอยู่ อยู่ใน${kendraFrom(r.from)}`
          case 'exalted-kendra':
            return `${graha(r.q)} ซึ่งเป็นอุจในราศีนั้น อยู่ใน${kendraFrom(r.from)}`
          case 'exaltlord-kendra':
            return `${graha(r.q)} เจ้าราศีอุจของ${graha(r.p)} อยู่ใน${kendraFrom(r.from)}`
          case 'dispositor-joins':
            return `${graha(r.q)}มาอยู่ด้วยหรือมองมา (ทฤษฏิ)`
          case 'exchange':
            return `${graha(r.p)}กับ${graha(r.q)}แลกราศีกัน`
          case 'navamsa':
            return `${graha(r.p)}เป็นอุจในนวางศ์`
        }
      },
      formedBy: (p, rules) => `${graha(p)}เป็นนิจ แต่มีดาวอื่นช่วยเพราะ${list(rules)}`,
      note: (n) => `ตำราดั้งเดิม (ผลทีปิกา และพฤหัตปาราศรโหราศาสตร์) ว่าดาวที่มีดาวอื่นช่วยแบบนี้ ช่วงแรกอาจลำบาก แต่ต่อไปจะดีขึ้น บางทีดีกว่าดาวธรรมดาเสียอีก ${n >= 2 ? 'ครบตั้งแต่สองข้อขึ้นไป นับว่ามีกำลัง' : 'ครบหนึ่งข้อ'}`,
    },
  },
  dosha: {
    kemadruma: {
      name: 'เกมทรุมโยค',
      gloss: 'ดวงจันทร์โดดเดี่ยว',
      absent: (ps) => `ไม่มี เพราะ${grahas(ps)}อยู่ติดดาวจันทร์ (ราศีที่ 2 หรือ 12 นับจากดาวจันทร์)`,
      detail: 'ไม่มีดาว (นอกจากดาวอาทิตย์ ราหู และเกตุ) อยู่ในราศีก่อนหรือหลังดาวจันทร์',
    },
    kuja: {
      name: 'กุชโทษ (มังคลิกโทษ)',
      gloss: 'โทษของดาวอังคารที่ดูก่อนแต่งงาน',
      absent: (o) => `ดาวอังคารไม่ได้อยู่ภพที่ 1 2 4 7 8 หรือ 12 นับจาก${o.known ? 'ลัคนา' : 'ดาวจันทร์'}${o.where.length ? ` แต่อยู่ในตำแหน่งเหล่านั้นเมื่อนับจาก${list(o.where.map((x) => fromWord[x]))} ซึ่งโหรส่วนใหญ่ถือว่าเบา` : ''}`,
      detail: (o) => `ดาวอังคารอยู่ภพที่ ${o.house} นับจาก${o.known ? 'ลัคนา' : 'ดาวจันทร์'}${o.also.length ? ` (และเมื่อนับจาก${list(o.also.map((x) => fromWord[x]))}ก็เข้าเกณฑ์ด้วย)` : ''}`,
    },
    kaalSarp: {
      name: 'กาลสรรปโทษ',
      gloss: 'งูแห่งกาลเวลา ดาวทุกดวงอยู่ฝั่งเดียวของแกนราหู–เกตุ',
      type: (h, known) => `${KAAL_SARP_TH[h - 1]}${known ? '' : ' (นับจากดาวจันทร์)'}`,
      present: (o) => `ดาวทั้งเจ็ดอยู่ระหว่าง${o.rahuFirst ? 'ราหูกับเกตุ' : 'เกตุกับราหู'} ดูจากภพของราหูแล้วเป็นแบบ${o.type}${o.rahuFirst ? '' : ' ถ้าดาวเรียงจากเกตุไปราหูแบบนี้ บางสำนักเรียกว่ากาลอมฤต ซึ่งเบากว่า'}`,
      absent: (a, b) => `ดาวอยู่ทั้งสองฝั่งของแกนราหู–เกตุ (ฝั่งหนึ่ง ${a} ดวง อีกฝั่ง ${b} ดวง)`,
    },
    cancel: (c) => {
      switch (c.kind) {
        case 'with-moon':
          return `${grahas(c.ps)}อยู่กับดาวจันทร์`
        case 'kendra-moon':
          return `${grahas(c.ps)}อยู่ภพเกณฑ์นับจากดาวจันทร์`
        case 'kendra-lagna':
          return `${grahas(c.ps)}อยู่ภพเกณฑ์นับจากลัคนา`
        case 'jupiter-moon':
          return 'ดาวพฤหัสบดีมองถึงดาวจันทร์ (ทฤษฏิ)'
        case 'mars-own':
          return 'ดาวอังคารอยู่ราศีเกษตร'
        case 'mars-exalted':
          return 'ดาวอังคารเป็นอุจ'
        case 'textbook':
          return `ดาวอังคารในภพที่ ${c.house} ในราศีนี้เป็นข้อยกเว้นตามตำรา`
        case 'yogakaraka':
          return 'สำหรับลัคนากรกฎหรือลัคนาสิงห์ ดาวอังคารเป็นโยคการกะ จึงไม่ให้โทษ'
        case 'mars-joined':
          return `ดาวอังคารมี${grahas(c.ps)}อยู่ด้วย`
        case 'jupiter-mars':
          return 'ดาวพฤหัสบดีมองถึงดาวอังคาร (ทฤษฏิ)'
        case 'first-protects':
          return `${grahas(c.ps)}ในภพที่ 1 คอยคุ้มครอง`
      }
    },
  },
}
