// Hindu astrology's Year ahead words in Thai (see yearAheadWords.ts).
import { shortDate } from '../../i18n/dates.ts'
import type { YMD } from '../../core/time/index.ts'
import type { Graha } from './vedic.ts'
import { TH as VEDIC_TH } from './words.th.ts'
import type { Strength, TestKind, VedicYaWords } from './yearAheadWords.ts'

const date = (d: YMD) => shortDate(d, 'th')
/** The Vimshottari lords as Thai astrologers name them. */
const GRAHA: Record<string, string> = {
  Sun: 'ดาวอาทิตย์', Moon: 'ดาวจันทร์', Mars: 'ดาวอังคาร', Mercury: 'ดาวพุธ', Jupiter: 'ดาวพฤหัสบดี',
  Venus: 'ดาวศุกร์', Saturn: 'ดาวเสาร์', Rahu: 'ราหู', Ketu: 'เกตุ',
}
const graha = (g: string) => GRAHA[g] ?? g
const planet = (g: string) => VEDIC_TH.planetPlain[g as Graha]
/** What a Vedic planet brings, by how strong it is in the chart. */
const brings = (g: string, s: Strength) => (s === 'strong' ? `จะได้${planet(g).strong}` : s === 'weak' ? `ระวัง${planet(g).weak}` : `เรื่องเด่นคือ${planet(g).period}`)

const JUPITER: Record<number, string> = {
  1: 'ความมั่นใจและการเริ่มต้นใหม่', 2: 'เงินเก็บและครอบครัว', 3: 'พี่น้องและการเดินทางใกล้ๆ', 4: 'บ้านและความสบายใจ',
  5: 'การเรียน ลูก และความรัก', 6: 'หนี้สิน สุขภาพ และเรื่องขัดแย้ง', 7: 'ชีวิตคู่ หุ้นส่วน และการเดินทาง', 8: 'เรื่องกะทันหันและเงินที่ใช้ร่วมกับคนอื่น',
  9: 'โชค ครูอาจารย์ และการเดินทางไกล', 10: 'การงานและชื่อเสียง', 11: 'รายได้ เพื่อน และเรื่องที่หวังไว้', 12: 'รายจ่ายและการพักผ่อน',
}
const KIND_TH: Record<TestKind, string> = { 'sade-sati': 'สาเฑสาตี', ashtama: 'ดาวเสาร์จรอยู่ราศีที่ 8 จากดวงจันทร์ของคุณ (อัษฏมศนิ)', kantaka: 'ดาวเสาร์จรอยู่ราศีที่ 4 จากดวงจันทร์ของคุณ (กัณฏกศนิ)' }

export const VEDIC_YA_TH: VedicYaWords = {
  gocharText: (o) =>
    [
      o.jupiterGood ? `ตอนนี้ดาวพฤหัสบดีซึ่งเป็นดาวแห่งโชคช่วยหนุนเรื่อง${JUPITER[o.jupiter]}` : '',
      o.test === 'sade-sati'
        ? 'ช่วงเจ็ดปีที่ดาวเสาร์ทดสอบยังไม่จบ เก็บเงินเพิ่มอีกนิดและค่อยๆ ทำทีละเรื่อง'
        : o.test === 'ashtama'
          ? 'ช่วงนี้ดาวเสาร์กำลังทดสอบคุณ ระวังเรื่องสุขภาพและแผนใหญ่'
          : o.test === 'kantaka'
            ? 'ช่วงนี้ดาวเสาร์กดดันเรื่องบ้าน ให้เวลากับบ้านและการพักผ่อนมากขึ้น'
            : o.saturnGood
              ? 'ช่วงนี้ดาวเสาร์ให้ผลกับคนที่ทำงานสม่ำเสมอ ทำต่อไปได้เลย'
              : '',
    ]
      .filter(Boolean)
      .join(' '),
  gocharTerm: (j, s) => ` ส่วนดาวจร ดาวพฤหัสบดีอยู่ราศีที่ ${j} และดาวเสาร์อยู่ราศีที่ ${s} จากดวงจันทร์ของคุณ (โคจร)`,
  sadeTitle: (part) => (part === 12 ? 'เข้าสู่ช่วงเจ็ดปีที่ต้องค่อยๆ เดิน' : part === 1 ? 'ถึงช่วงกลางของเจ็ดปีที่ต้องค่อยๆ เดิน' : 'ถึงช่วงท้ายของเจ็ดปีที่ต้องค่อยๆ เดิน'),
  sadeText: (part, until) =>
    `${part === 12 ? 'เรื่องเงินและการนอนอาจตึงกว่าเดิม ใช้จ่ายให้น้อยลง เคลียร์หนี้เก่า และพักให้มากขึ้น' : part === 1 ? 'อาจเหนื่อยและไม่ค่อยมั่นใจในตัวเอง ดูแลสุขภาพ ส่วนเรื่องใหญ่รอให้หายเหนื่อยก่อนค่อยตัดสินใจ' : 'เรื่องเงินและครอบครัวต้องดูแลเป็นพิเศษ พูดกันดีๆ และตั้งงบใช้จ่ายไว้ สิ่งที่ลงแรงไว้ก่อนหน้านี้เริ่มให้ผล'} ช่วงนี้ไปจนถึง ${date(until)} หลายคนผ่านช่วงนี้แล้วชีวิตมั่นคงขึ้น ไม่ต้องกลัว`,
  sadeTerm: (part, end) => `สาเฑสาตี: ดาวเสาร์จรเข้าราศีที่ ${part} จากดวงจันทร์ของคุณ ทั้งช่วงจบวันที่ ${date(end)}`,
  testTitle: (k) => (k === 'ashtama' ? 'ดาวเสาร์เริ่มช่วงทดสอบ' : 'ดาวเสาร์เริ่มกดดันเรื่องบ้าน'),
  testText: (k, until) => `ไปจนถึง ${date(until)} ${k === 'ashtama' ? 'ระวังเรื่องสุขภาพและแผนใหญ่ ไปตรวจสุขภาพไว้ และอ่านให้ละเอียดอีกรอบก่อนเซ็นอะไร' : 'ให้เวลากับบ้าน ครอบครัว และการพักผ่อนมากขึ้น จะย้ายหรือซื้อบ้านให้คิดดีๆ ก่อน'}`,
  testTerm: (k) => KIND_TH[k],
  testEndTitle: 'ดาวเสาร์จบช่วงทดสอบ',
  testEndText: 'จากนี้น่าจะเบาขึ้น แผนไหนที่เลื่อนไว้ หยิบกลับมาทำได้',
  testEndTerm: (k) => `จบช่วง ${KIND_TH[k]}`,
  jupiterTitle: (h, say) => (say === 'helps' ? `ดาวพฤหัสบดีเริ่มหนุนเรื่อง${JUPITER[h]}` : say === 'even' ? `ดาวพฤหัสบดีย้ายมาที่เรื่อง${JUPITER[h]}` : 'ดาวพฤหัสบดีย้ายไป โชคเบาลงหน่อย'),
  jupiterText: (h, say) => (say === 'helps' ? 'ดาวพฤหัสบดีเป็นดาวแห่งโชคและการเติบโต มีโอกาสในเรื่องนี้เข้ามาก็รับไว้' : say === 'even' ? 'ดาวพฤหัสบดีเป็นดาวแห่งโชคและการเติบโต เรื่องนี้จะเด่นขึ้น ไม่ได้ง่ายหรือยากเป็นพิเศษ แบ่งเวลาให้หน่อย' : `ช่วงนี้พึ่งตัวเองมากกว่าโชค และดูแลเรื่อง${JUPITER[h]}ให้ดี`),
  jupiterTerm: (h) => `ดาวพฤหัสบดีจรเข้าราศีที่ ${h} จากดวงจันทร์ของคุณ (โคจร)`,
  monthTitle: (maha, antar) => (maha === antar ? `ช่วง${planet(maha).short}` : `ช่วง${planet(maha).short} มีเรื่อง${planet(antar).short}แทรกเข้ามา`),
  monthText: (o) => `ไปจนถึง ${date(o.until)} ${brings(o.antar, o.as)} ${planet(o.antar).tip}`,
  monthTerm: (maha, antar) => `มหาทศา${graha(maha)} ${maha === antar ? `อันตรทศาแรก (${graha(antar)})` : `อันตรทศา${graha(antar)}`} (วิมโศตตรี)`,
  mahaTitle: (lord) => `ชีวิตเข้าช่วงใหม่: ${planet(lord).short}`,
  mahaText: (lord, years) => `อีก ${years} ปีข้างหน้า เรื่องเด่นคือ${planet(lord).period} ${planet(lord).tip}`,
  mahaTerm: (lord) => `มหาทศา${graha(lord)} (วิมโศตตรี)`,
  antarTitle: (lord) => `ช่วงย่อยใหม่: ${planet(lord).short}`,
  antarText: (lord, months, s) => `ราว ${months} เดือนข้างหน้า ${brings(lord, s)}`,
  antarTerm: (maha, antar) => `อันตรทศา${graha(maha)}–${graha(antar)}`,
}
