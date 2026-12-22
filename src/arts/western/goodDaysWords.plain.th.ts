// Plain Thai for Western astrology on the Good days screen. Same shape as WESTERN_GD_TH, with the
// everyday words first and the art's term after the TERM mark (src/calendar/gooddays/term.ts).
import { DAY_TH as DAY } from '../../calendar/gooddays/weekdays.ts'
import { termOf, textOf, withTerm } from '../../calendar/gooddays/term.ts'
import type { WesternGdWords } from './goodDaysWords.ts'
import { ASPECT, WESTERN_GD_TH, GLOSS, MOD, PLANET, SIGN, TARGET } from './goodDaysWords.th.ts'

/** What each point of the birth chart is about, to follow เรื่อง. */
const MATTER = { Sun: 'ความมั่นใจ', Moon: 'ความรู้สึก', Ascendant: 'การพบปะผู้คน' }
const MOD_WORD = { cardinal: 'เหมาะกับเรื่องที่อยากเริ่มให้เร็ว', fixed: 'เหมาะกับเรื่องที่อยากให้อยู่ยาว', mutable: 'เหมาะกับเรื่องที่อาจเปลี่ยนได้' }

export const WESTERN_GD_PLAIN_TH: WesternGdWords = {
  ...WESTERN_GD_TH,
  moonMod: (s, mod) => withTerm(`ดวงจันทร์อยู่${SIGN[s]} ${MOD_WORD[mod]}`, MOD[mod]),
  bodyPart: (signs) => withTerm(WESTERN_GD_TH.bodyPart(signs), 'ราศีกับร่างกาย'),
  exaltTaurus: withTerm('ดวงจันทร์มีกำลังมากที่สุดในราศีพฤษภ เรื่องที่เริ่มจะมั่นคงและได้ผลดี', 'อุจจ์'),
  homeCancer: withTerm('ดวงจันทร์อยู่ราศีกรกฎซึ่งเป็นบ้านของตัวเอง มีกำลังดี', 'เกษตร'),
  fallScorpio: withTerm('ดวงจันทร์อ่อนกำลังในราศีพิจิก วันนี้อารมณ์แรงง่าย ใจเย็นไว้', 'นิจ'),
  detrCapricorn: withTerm('วันนี้ทำอะไรอาจติดขัดหน่อย คนรอบตัวก็อาจดูเย็นชา', 'ประ'),
  vocAll: (span) => withTerm(`ช่วงที่คุณใช้ได้ (${span}) ไม่เหมาะเริ่มเรื่องใหม่ตลอดทั้งช่วง มักไม่เห็นผล`, 'ดวงจันทร์ว่างราศี'),
  vocPart: (span) => withTerm(`อย่าเพิ่งเริ่มเรื่องใหม่ช่วง ${span} มักไม่เห็นผล`, 'ดวงจันทร์ว่างราศี'),
  mercury2: withTerm('ดาวพุธดูเหมือนเดินถอยหลัง โหรเลี่ยงการเซ็นสัญญา เปิดตัว ซื้อของ และวางแผนเดินทางช่วงนี้ เพราะมักล่าช้า ต้องแก้งาน และเข้าใจผิดกัน', 'ดาวพุธพักร์'),
  mercury1: withTerm('ดาวพุธดูเหมือนเดินถอยหลัง อาจล่าช้า ตรวจรายละเอียดซ้ำอีกรอบ', 'ดาวพุธพักร์'),
  mercuryStation: withTerm('ดาวพุธกำลังจะกลับทิศ แผนและการติดต่ออาจติดขัด', 'ดาวพุธหยุดนิ่ง'),
  venus2: withTerm('ดาวศุกร์ดูเหมือนเดินถอยหลัง ตำราว่ายังไม่ควรแต่งงานหรือตกลงคบกันจริงจัง มักคิดถึงคนเก่าหรือลังเล', 'ดาวศุกร์พักร์'),
  venus1: withTerm('ดาวศุกร์ดูเหมือนเดินถอยหลัง อย่าเพิ่งเปลี่ยนทรงผม เปลี่ยนแนวแต่งตัว หรือซื้อของชิ้นใหญ่', 'ดาวศุกร์พักร์'),
  mars: withTerm('ดาวอังคารดูเหมือนเดินถอยหลัง ทำอะไรมักชะงักหรือมีปัญหาตามมาทีหลัง เลี่ยงการผ่าตัด การทะเลาะ และการเริ่มก่อสร้างใหญ่', 'ดาวอังคารพักร์'),
  aspect: (tone, body, angle, target) => {
    const text = tone === 'help' ? `วันนี้เรื่อง${MATTER[target]}ของคุณไปได้ดี` : tone === 'pressure' ? `วันนี้คุณอาจรู้สึกกดดันเรื่อง${MATTER[target]}` : `วันนี้เรื่อง${MATTER[target]}ของคุณอาจติดขัดเล็กน้อย`
    return withTerm(text, `ดาว${PLANET[body]}จรทำมุม${ASPECT[angle]}กับ${TARGET[target]}กำเนิด`)
  },
  best: (from, to, ruler) => withTerm(`${from}–${to}: เหมาะกับ${GLOSS[ruler]}`, `ชั่วโมง${PLANET[ruler]}`),
  slotsNote: withTerm(
    'แบ่งกลางวันและกลางคืนเป็นอย่างละ 12 ช่วงเท่าๆ กัน นับจากพระอาทิตย์ขึ้นและตก แต่ละช่วงมีดาวประจำ ช่วงไหนดาวเข้ากับเรื่องที่จะทำจะได้คะแนนมาก ส่วนช่วงที่ไม่เหมาะเริ่มเรื่องใหม่จะได้น้อยลง',
    'ชั่วโมงดาว ดวงจันทร์ว่างราศี',
  ),
  hourLabel: (o) => {
    const name = o.kind === 'prevNight' ? `ชั่วโมงกลางคืนที่ ${o.n} ของ${DAY[o.weekday]}` : o.kind === 'day' ? `ชั่วโมงกลางวันที่ ${o.n}` : `ชั่วโมงกลางคืนที่ ${o.n}`
    return withTerm(`ชั่วโมงของดาว${PLANET[o.ruler]}${o.before ? ' เริ่มก่อนเที่ยงคืน' : ''}${o.past ? ' ต่อเลยเที่ยงคืน' : ''}`, `ชั่วโมงดาว ${name}`)
  },
  hourMalefic: (ruler) => withTerm(`ช่วงนี้ต้องระวัง: ${GLOSS[ruler]}`, 'บาปเคราะห์'),
  voc: withTerm('ช่วงนี้ไม่เหมาะเริ่มเรื่องใหม่ มักไม่เห็นผล', 'ดวงจันทร์ว่างราศี'),
  plusVoc: (note) => withTerm(`${textOf(note)} แต่เรื่องที่เพิ่งเริ่มช่วงนี้มักไม่เห็นผล`, termOf(note), 'ดวงจันทร์ว่างราศี'),
}
