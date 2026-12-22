// Hindu astrology's Year ahead words in Thai (see yearAheadWords.ts).
import { shortDate } from '../../i18n/dates.ts'
import type { YMD } from '../../core/time/index.ts'
import { SIGN_TH } from 'suriyayatra'
import type { Graha } from './vedic.ts'
import { TH as VEDIC_TH } from './words.th.ts'
import type { Strength, TestKind, VedicYaWords } from './yearAheadWords.ts'
import type { Weight } from './ashtakavarga.ts'

const date = (d: YMD) => shortDate(d, 'th')
/** The Vimshottari lords as Thai astrologers name them. */
const GRAHA: Record<string, string> = {
  Sun: 'ดาวอาทิตย์', Moon: 'ดาวจันทร์', Mars: 'ดาวอังคาร', Mercury: 'ดาวพุธ', Jupiter: 'ดาวพฤหัสบดี',
  Venus: 'ดาวศุกร์', Saturn: 'ดาวเสาร์', Rahu: 'ราหู', Ketu: 'เกตุ',
}
const graha = (g: string) => GRAHA[g] ?? g
const planet = (g: string) => VEDIC_TH.planetPlain[g as Graha]
/** What a Vedic planet brings, by how strong it is in the chart. */
const brings = (g: string, s: Strength) => (s === 'strong' ? `ดีเรื่อง${planet(g).strong}` : s === 'weak' ? `ระวัง${planet(g).weak}` : `เรื่องสำคัญคือ${planet(g).period}`)

const JUPITER: Record<number, string> = {
  1: 'ความมั่นใจและการเริ่มต้นใหม่', 2: 'เงินเก็บและครอบครัว', 3: 'พี่น้องและการเดินทางใกล้ๆ', 4: 'บ้านและความสบายใจ',
  5: 'การเรียน ลูก และความรัก', 6: 'หนี้สิน สุขภาพ และเรื่องที่ตกลงกันไม่ได้', 7: 'ชีวิตคู่ หุ้นส่วน และการเดินทาง', 8: 'เงินที่ใช้ร่วมกับคนอื่นและเหตุที่ไม่คาดคิด',
  9: 'โชค ครูอาจารย์ และการเดินทางไกล', 10: 'การงานและชื่อเสียง', 11: 'รายได้ เพื่อน และเรื่องที่หวังไว้', 12: 'รายจ่ายและการพักผ่อน',
}
const KIND_TH: Record<TestKind, string> = { 'sade-sati': 'สาเฑสาตี', ashtama: 'ดาวเสาร์จรอยู่ราศีที่ 8 จากดวงจันทร์ของคุณ (อัษฏมศนิ)', kantaka: 'ดาวเสาร์จรอยู่ราศีที่ 4 จากดวงจันทร์ของคุณ (กัณฏกศนิ)' }

const weigh = (w: Weight | null) => (w === 'heavy' ? ' ดูจากดวงคุณเอง ช่วงนี้ค่อนข้างหนัก ทำเรื่องใหญ่ทีละเรื่อง' : w === 'even' ? ' ดูจากดวงคุณเอง ช่วงนี้กลางๆ ไม่หนักไม่เบา' : w === 'light' ? ' ดูจากดวงคุณเอง ช่วงนี้ค่อนข้างเบา' : '')

export const VEDIC_YA_TH: VedicYaWords = {
  gocharText: (o) =>
    [
      o.jupiterGood ? `ตอนนี้ดาวพฤหัสบดี (ดาวโชคลาภ) ช่วยเรื่อง${JUPITER[o.jupiter]}` : '',
      o.rest
        ? 'ตอนนี้ดาวเสาร์ย้ายออกไป จึงได้พักสักระยะ'
        : o.test === 'sade-sati'
        ? o.weight === 'light' ? 'ยังอยู่ในช่วงเจ็ดปีครึ่งของดาวเสาร์ แต่ดูจากดวงคุณเองแล้วค่อนข้างเบา ทำไปเรื่อยๆ ได้เลย' : 'ช่วงเจ็ดปีครึ่งของดาวเสาร์ยังไม่จบ เก็บเงินเพิ่มอีกนิดและค่อยๆ ทำทีละเรื่อง'
        : o.test === 'ashtama'
          ? 'ช่วงนี้ทำอะไรให้ใจเย็น แผนใหญ่ให้ทำทีละขั้น'
          : o.test === 'kantaka'
            ? 'ช่วงนี้เรื่องบ้านอาจทำให้เหนื่อย ให้เวลากับบ้านและการพักผ่อนมากขึ้น'
            : o.saturnGood
              ? 'ช่วงนี้ทำงานสม่ำเสมอแล้วเห็นผล ทำต่อไปได้เลย'
              : '',
    ]
      .filter(Boolean)
      .join(' '),
  gocharTerm: (j, s) => ` ส่วนดาวจร ดาวพฤหัสบดีอยู่ราศีที่ ${j} และดาวเสาร์อยู่ราศีที่ ${s} จากดวงจันทร์ของคุณ (โคจร)`,
  sadeTitle: (part) => (part === 12 ? 'เข้าช่วงเจ็ดปีครึ่งที่ต้องค่อยเป็นค่อยไป' : part === 1 ? 'ถึงช่วงกลางของเจ็ดปีครึ่งที่ต้องค่อยเป็นค่อยไป' : 'ถึงช่วงท้ายของเจ็ดปีครึ่งที่ต้องค่อยเป็นค่อยไป'),
  sadeText: (part, until, weight) =>
    `${part === 12 ? 'เงินอาจตึงมือและนอนไม่ค่อยหลับ ใช้จ่ายให้น้อยลง สะสางหนี้เก่า และพักให้มากขึ้น' : part === 1 ? 'อาจเหนื่อยและไม่ค่อยมั่นใจในตัวเอง พักให้พอ ส่วนเรื่องใหญ่รอให้หายเหนื่อยก่อนค่อยตัดสินใจ' : 'เรื่องเงินและครอบครัวต้องดูแลเป็นพิเศษ พูดกันดีๆ และตั้งงบใช้จ่ายไว้ สิ่งที่พยายามไว้ก่อนหน้านี้เริ่มเห็นผล'} ช่วงนี้ไปจนถึง ${date(until)}${weigh(weight)}`,
  sadeTerm: (part, end) => `สาเฑสาตี: ดาวเสาร์จรเข้าราศีที่ ${part} จากดวงจันทร์ของคุณ ทั้งช่วงจบวันที่ ${date(end)}`,
  testTitle: (k) => (k === 'ashtama' ? 'ดาวเสาร์บอกให้ช้าลงหน่อย' : 'เริ่มช่วงที่ต้องดูแลเรื่องบ้าน'),
  testText: (k, until, weight) => `ไปจนถึง ${date(until)} ${k === 'ashtama' ? 'แผนใหญ่ให้ทำทีละขั้น และก่อนเซ็นอะไรให้อ่านอีกรอบ' : 'ให้เวลากับบ้าน ครอบครัว และการพักผ่อนมากขึ้น จะย้ายหรือซื้อบ้านให้คิดดีๆ ก่อน'}${weigh(weight)}`,
  testTerm: (k) => KIND_TH[k],
  testEndTitle: 'จบช่วงที่ต้องใจเย็นจากดาวเสาร์',
  testEndText: 'จากนี้น่าจะเบาขึ้น แผนไหนที่เลื่อนไว้ หยิบกลับมาทำได้',
  testEndTerm: (k) => `จบช่วง ${KIND_TH[k]}`,
  restTitle: 'ได้พักจากช่วงที่ต้องค่อยเป็นค่อยไป',
  restText: (until) => `ดาวเสาร์ย้ายออกไปจนถึง ${date(until)} ใช้เวลานี้พักผ่อน หรือทำเรื่องที่ค้างไว้ให้เสร็จ`,
  restTerm: (k) => `${KIND_TH[k]} ดาวเสาร์ย้ายออกชั่วคราว`,
  resumeTitle: 'กลับเข้าช่วงที่ต้องค่อยเป็นค่อยไป',
  resumeText: 'หมดช่วงพักแล้ว กลับมาทำทีละเรื่อง',
  resumeTerm: (k) => `${KIND_TH[k]} ดาวเสาร์กลับมาแล้ว`,
  nodesTitle: 'ราหูและเกตุย้ายราศี (นับแบบอินเดีย)',
  nodesText: 'ย้ายทุกราวปีครึ่ง บอกไว้ให้รู้วันเฉยๆ ไม่ได้ดีหรือไม่ดี วันอาจไม่ตรงกับดวงไทย เพราะคำนวณคนละแบบ',
  nodesTerm: (r, k) => `ราหูเข้าราศี${SIGN_TH[r]} เกตุเข้าราศี${SIGN_TH[k]} (ตำแหน่งเฉลี่ย อยนางศ์ลาหิรี)`,
  jupiterTitle: (h, say) => (say === 'helps' ? `ดาวพฤหัสบดีเริ่มช่วยเรื่อง${JUPITER[h]}` : say === 'even' ? `ดาวพฤหัสบดีย้ายมาที่เรื่อง${JUPITER[h]}` : 'ดาวพฤหัสบดีย้ายไป โชคเบาลงหน่อย'),
  jupiterText: (h, say) => (say === 'helps' ? 'ดาวพฤหัสบดีเป็นดาวโชคลาภ ถ้ามีโอกาสเรื่องนี้เข้ามาก็รับไว้' : say === 'even' ? 'ดาวพฤหัสบดีเป็นดาวโชคลาภ เรื่องนี้จะสำคัญขึ้น ไม่ได้ง่ายหรือยากเป็นพิเศษ แบ่งเวลาให้หน่อย' : `ช่วงนี้พึ่งตัวเองมากกว่าโชค และดูแลเรื่อง${JUPITER[h]}ให้ดี`),
  jupiterTerm: (h) => `ดาวพฤหัสบดีจรเข้าราศีที่ ${h} จากดวงจันทร์ของคุณ (โคจร)`,
  monthTitle: (maha, antar) => (maha === antar ? `ช่วงเรื่อง${planet(maha).short}` : `ช่วงเรื่อง${planet(maha).short} และมีเรื่อง${planet(antar).short}ด้วย`),
  monthText: (o) => `ไปจนถึง ${date(o.until)} ${brings(o.antar, o.as)} ${planet(o.antar).tip}`,
  monthTerm: (maha, antar) => `มหาทศา${graha(maha)} ${maha === antar ? `อันตรทศาแรก (${graha(antar)})` : `อันตรทศา${graha(antar)}`} (วิมโศตตรี)`,
  mahaTitle: (lord) => `ชีวิตเข้าช่วงใหม่: ${planet(lord).short}`,
  mahaText: (lord, years) => `ตลอด ${years} ปีนี้ เรื่องสำคัญคือ${planet(lord).period} ${planet(lord).tip}`,
  mahaTerm: (lord) => `มหาทศา${graha(lord)} (วิมโศตตรี)`,
  antarTitle: (lord) => `ช่วงย่อยใหม่: ${planet(lord).short}`,
  antarText: (lord, months, s) => `ราว ${months} เดือนนี้ ${brings(lord, s)}`,
  antarTerm: (maha, antar) => `อันตรทศา${graha(maha)}–${graha(antar)}`,
}
