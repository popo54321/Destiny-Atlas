// ภาษาไทยแบบเข้าใจง่ายสำหรับดวงจีนในหน้าหาฤกษ์ (ROADMAP 8e). Same shape as BAZI_GD_TH: each
// reason leads with everyday Thai, and the art's own term follows after the TERM mark
// (src/calendar/gooddays/term.ts). Entries left as BAZI_GD_TH were plain already.
import { ANIMAL } from '../../calendar/gooddays/hours.th.ts'
import { pt, termOf, textOf, withTerm } from '../../calendar/gooddays/term.ts'
import type { Role } from '../../calendar/purposes.ts'
import type { Branch, PillarName } from '../../core/ganzhi/index.ts'
import { thaiList as list } from '../../i18n/thai.ts'
import type { BaziGdWords } from './goodDaysWords.ts'
import { BAZI_GD_TH, EL, acts, god, officer } from './goodDaysWords.th.ts'

const godTerm = (lucky: boolean, g: string) => `${lucky ? '黃道 ทางเหลือง' : '黑道 ทางดำ'} ${god(g)}`
const ziPart = (branch: Branch, part: -1 | 0 | 1, late: string) => (part === 1 ? ` ${late}` : branch === '子' ? ' ช่วงต้น' : '')

const ROLE: Record<Role, string> = { Wealth: 'เงิน', Output: 'ไอเดียและผลงาน', Influence: 'ตำแหน่งและอำนาจ', Resource: 'คนช่วยและการเรียน', Companion: 'เพื่อนและพวกพ้อง' }
const PILLAR: Record<PillarName, string> = { year: 'ปีเกิด', month: 'เดือนเกิด', day: 'วันเกิด', hour: 'เวลาเกิด' }

export const BAZI_GD_PLAIN_TH: BaziGdWords = {
  ...BAZI_GD_TH,
  pathHour: (lucky, g) => withTerm(lucky ? 'ยามดีตามปฏิทินจีน' : 'ยามไม่ดีตามปฏิทินจีน', godTerm(lucky, g)),
  clashDay: withTerm('ช่วงเวลานี้ปะทะกับวัน', '日破'),
  clashMyDay: (b) => withTerm('ขัดกับวันเกิดของคุณ', `ชงกิ่งวัน ${b}`),
  clashMyYear: (b) => withTerm('ขัดกับปีเกิดของคุณ', `ชงกิ่งปี ${b}`),
  hourLabel: (stem, branch, part) => withTerm(`ยาม${ANIMAL[branch]}${ziPart(branch, part, 'ช่วงดึก นับเป็นของวันถัดไป')}`, `${stem}${branch}`),
  bestWhy: (f) => [
    ...(f.lucky ? [withTerm('ยามดี', `黃道 ${god(f.god)}`)] : []),
    ...(f.fits.length ? [`เหมาะกับ${acts(f.fits)}`] : []),
    ...(f.el ? [`ธาตุ${EL[f.el]}ของยามนี้ช่วยคุณ`] : []),
  ],
  best: (range, gz, why) => withTerm(`${range}${why.length ? `: ${list(why.map(textOf))}` : ''}`, `ยาม ${gz}`, ...why.map(termOf)),
  slotsNote: (chart) => withTerm(`แบ่งวันเป็นช่วงละสองชั่วโมง ช่วงที่ปฏิทินจีนว่าดี${chart ? 'และเข้ากับดวงของคุณ' : ''}ได้คะแนนมาก`, '時辰 ยามทางเหลืองและทางดำ'),
  dayPillar: () => '',
  day: (f) => {
    const reasons: string[] = []
    const warnings: string[] = []
    if (f.nothing) warnings.push(withTerm('ปฏิทินจีนว่าวันนี้ไม่เหมาะกับเรื่องสำคัญเลย', '诸事不宜'))
    if (f.monthBreak === 'ban') warnings.push(withTerm('วันนี้ขัดกับเดือน ปฏิทินให้งดเกือบทุกเรื่อง ยกเว้นรื้อถอน เก็บกวาด รักษาตัว และพิธีบางอย่าง', '月破 建除 破'))
    if (f.onlyListed) warnings.push(withTerm(f.onlyListed.length ? `วันนี้ปฏิทินให้ทำเฉพาะ${acts(f.onlyListed)} นอกนั้นไม่ควรทำ` : 'วันนี้ปฏิทินให้ทำแค่ธุระประจำวัน', '餘事勿取'))
    if (f.wedding?.yearBreak) warnings.push(withTerm('วันนี้ขัดกับปีนี้ หลายบ้านเลี่ยงงานแต่งในวันแบบนี้', '歲破'))
    if (f.wedding?.eve) warnings.push(f.wedding.eve === '四離' ? withTerm('พรุ่งนี้เป็นวันที่กลางวันกับกลางคืนยาวเท่ากัน หรือเป็นวันที่กลางวันยาวสุดหรือสั้นสุดของปี ธรรมเนียมเลี่ยงงานแต่งในวันก่อนหน้า', '四離') : withTerm('พรุ่งนี้เริ่มฤดูใหม่ ธรรมเนียมเลี่ยงงานแต่งในวันก่อนหน้า', '四絕'))
    if (f.wedding?.sanNiang) warnings.push(withTerm(`วันที่ ${f.wedding.sanNiang} ของเดือนจีน บางบ้านไม่จัดงานแต่งวันนี้`, '三娘煞'))
    if (f.wedding?.home) warnings.push(withTerm('ตำราเก่าให้เลี่ยงงานแต่งและการเดินทางไกลกลับบ้านในวันนี้', f.wedding.home))
    if (f.wedding?.mansion) warnings.push(withTerm('ดาวประจำวันนี้ในปฏิทินเก่าไม่ใช่ดาวสำหรับงานแต่ง', `二十八宿 ${f.star}`))
    if (f.suits.length) reasons.push(withTerm(`ปฏิทินจีนว่าวันนี้เหมาะกับ${acts(f.suits)}`, `宜 ${f.suits.join(' ')}`))
    if (f.avoid.length) warnings.push(withTerm(`ปฏิทินจีนให้เลี่ยง${acts(f.avoid)}วันนี้`, `忌 ${f.avoid.join(' ')}`))
    if (f.yellow) reasons.push(withTerm('วันดีตามปฏิทินจีน', godTerm(true, f.god)))
    else warnings.push(withTerm('วันไม่ดีตามปฏิทินจีน', godTerm(false, f.god)))
    const off = `建除 ${officer(f.officer)}`
    if (f.officerGood === true) reasons.push(withTerm('ในรอบสิบสองวันของปฏิทิน วันนี้เป็นวันดี', off))
    else if (f.monthBreak === 'allowed') reasons.push(withTerm('วันนี้ขัดกับเดือน แต่เรื่องนี้อยู่ในไม่กี่อย่างที่ปฏิทินยังให้ทำ', '月破 建除 破'))
    else if (f.officerGood === false && !f.monthBreak) warnings.push(withTerm('ในรอบสิบสองวันของปฏิทิน วันนี้ไม่เหมาะจะเริ่มเรื่องใหม่', off))
    if (f.mansion) reasons.push(withTerm('กลุ่มดาวประจำวันนี้เป็นกลุ่มดี', `二十八宿 ${f.mansion}`))
    const p = f.person
    if (p) {
      if (p.clashYear === 'animal') warnings.unshift(withTerm('วันนี้ขัดกับปีเกิดของคุณ เรื่องใหญ่เก็บไว้วันอื่นดีกว่า', `ชงกิ่งปี ${p.year}`))
      else if (p.clashYear) warnings.unshift(withTerm('วันนี้ขัดกับปีเกิดของคุณแรงกว่าปกติ เรื่องสำคัญให้เลือกวันอื่น', `${p.clashYear === 'same' ? '天比地沖' : '天剋地沖'} ${p.yearPillar}`))
      if (p.clashDay) warnings.push(withTerm('วันนี้ขัดกับวันเกิดของคุณ ทำอะไรให้ระวังหน่อย', `ชงกิ่งวัน ${p.day} (破日 ของคุณ)`))
      const note = (n: (typeof p.notes)[number]) =>
        n.kind === 'el'
          ? withTerm(`ธาตุ${EL[n.el]}ของวัน${n.good ? 'ช่วยคุณ' : 'ไม่ค่อยดีกับคุณ'}`, n.what === 'stem' ? 'ก้านฟ้าของวัน' : 'กิ่งดินของวัน')
          : withTerm(`ขัดกับ${list(n.with.map((x) => PILLAR[x]))}ของคุณ`, n.zh)
      if (p.verdict === 'favourable') reasons.push(pt`วันนี้เข้ากับดวงเกิดของคุณ: ${PLAIN_TH_COMMA(p.notes.filter((n) => n.kind === 'el' && n.good).map(note))}`)
      if (p.verdict === 'challenging') warnings.push(pt`วันนี้ไม่ค่อยเข้ากับดวงเกิดของคุณ: ${PLAIN_TH_COMMA(p.notes.map(note))}`)
      for (const h of p.harmony) reasons.push(withTerm('วันนี้เข้ากันได้ดีกับวันเกิดของคุณ', h.zh))
      if (p.helps.length) reasons.push(withTerm(`วันนี้ดีเรื่อง${list(p.helps.map((r) => ROLE[r]))} เหมาะกับเรื่องที่จะทำ`, '十神 สิบเทพ'))
    }
    return { reasons, warnings }
  },
}

function PLAIN_TH_COMMA(xs: string[]): string {
  return withTerm(list(xs.map(textOf)), ...xs.map(termOf))
}
