// The Year ahead page's month and date texts in Thai, the same shape as EN in
// words.ts. Years are in พ.ศ., as everywhere in the Thai app (src/i18n/dates.ts). Each art's terms come from that
// art's own Thai word set, so the page reads the same as the art's reading.
// Each row leads with everyday Thai; the art's terms go in the small grey note.
import type { YMD } from '../calendar/gooddays/types.ts'
import type { Aspect } from '../arts/western/western.ts'
import { MONTHS_TH, monthYear, shortDate } from '../i18n/dates.ts'
import { thaiList } from '../i18n/thai.ts'
import { NINESTAR_YA_TH } from '../arts/ninestar/yearAheadWords.th.ts'
import { NUMEROLOGY_YA_TH } from '../arts/numerology/yearAheadWords.th.ts'
import { THAI_YA_TH } from '../arts/thai/yearAheadWords.th.ts'
import { VEDIC_YA_TH } from '../arts/vedic/yearAheadWords.th.ts'
import { ZIWEI_YA_TH } from '../arts/ziwei/yearAheadWords.th.ts'
import { FLYINGSTARS_YA_TH } from '../arts/flyingstars/yearAheadWords.th.ts'
import { SAJU_YA_TH } from '../arts/saju/yearAheadWords.th.ts'
import { TH as WESTERN_TH } from '../arts/western/words.th.ts'
import { TH as YEAR_LORD_TH } from '../arts/western/yearLordWords.th.ts'
import type { YaWords } from './words.types.ts'
import { BAZI_YA_TH } from '../arts/bazi/yearAheadWords.th.ts'

const date = (d: YMD) => shortDate(d, 'th')
const list = thaiList

/** A planet or point in the Western chart, with the career point spelt out. */
const westernPoint = (b: string) => (b === 'Midheaven' ? 'จุดกลางฟ้า (จุดการงาน)' : WESTERN_TH.point[b as keyof typeof WESTERN_TH.point])
const westernHit = (a: Aspect) => {
  const verb = a.name === 'Conjunction' || a.name === 'Opposition' ? WESTERN_TH.aspectName[a.name] : `ทำมุม${WESTERN_TH.aspectName[a.name]}กับ`
  return `${westernPoint(a.a)}จร${verb}${westernPoint(a.b)}ของคุณ`
}

/** What to do in a month a slow planet marks: when it helps, and when it presses. */
const WESTERN_ADVICE: Record<string, [string, string]> = {
  Jupiter: ['มีโอกาสได้เรียนหรือได้ขยับขยายก็รับไว้', 'โอกาสไหนชอบก็รับได้ แต่อย่ารับปากเกินที่ทำไหว'],
  Saturn: ['ค่อยๆ ทำงานที่ต้องใช้เวลา', 'ทำเรื่องที่รับปากไว้ให้เสร็จก่อน ค่อยรับเรื่องใหม่'],
  Uranus: ['ลองทำอะไรด้วยวิธีใหม่ๆ', 'เผื่อเปลี่ยนแผนไว้บ้าง และอย่ารีบตัดสินใจ'],
  Neptune: ['ให้เวลากับไอเดียและงานสร้างสรรค์', 'เช็กข้อมูลให้ชัดก่อนตกลงอะไร เรื่องไหนยังไม่ชัดก็รอก่อน'],
  Pluto: ['เริ่มเปลี่ยนเรื่องที่คิดไว้มานาน', 'เรื่องใหญ่ค่อยๆ เปลี่ยนทีละขั้น'],
}

export const TH: YaWords = {
  lang: 'th',
  months: MONTHS_TH,
  date,
  monthLabel: (y, m) => monthYear(y, m, 'th'),
  art: {
    bazi: { name: 'ดวงจีน', how: 'เทียบเดือนจีนแต่ละเดือนกับดวงกำเนิดของคุณ (เสาเดือน 月柱)' },
    vedic: { name: 'อินเดีย', how: 'ดูว่าตอนนี้คุณอยู่ช่วงชีวิตไหนและช่วงย่อยไหน แต่ละช่วงมีดาวดวงหนึ่งคุม (วิมโศตตรีทศา) และตอนนี้ดาวพฤหัสบดีกับดาวเสาร์อยู่ตรงไหนเมื่อนับจากดวงจันทร์ของคุณ (โคจร)' },
    western: { name: 'ตะวันตก', how: 'ดูดาวเดินช้าตั้งแต่ดาวพฤหัสบดีถึงดาวพลูโต เวลาเดินมาทำมุมกับจุดสำคัญในดวงกำเนิดของคุณ ถ้ามีเวลาและสถานที่เกิด จะบอกด้วยว่าแต่ละปีนับจากวันเกิดเด่นเรื่องไหน' },
    ninestar: { name: 'เก้าดาว', how: 'ดูว่าดาวประจำตัวของคุณไปอยู่ช่องไหนในผังของเดือน' },
    ziwei: { name: 'จื่อเวย', how: 'ดูว่าเดือนจันทรคติแต่ละเดือนเน้นด้านไหนของชีวิตคุณ แล้วนับวันดีกับวันที่ต้องระวัง (流月)' },
    numerology: { name: 'เลขศาสตร์', how: 'คิดเลขประจำแต่ละเดือนจากวันเกิดของคุณ (เลขเดือนส่วนตัว)' },
    thai: { name: 'ไทย', how: 'แบ่งแต่ละปีของชีวิตเป็นแปดช่วง ช่วงละหนึ่งดาว (อนุทักษา) แล้วดูวันที่ดาวบนฟ้าตอนนี้ไปกระทบดวงเกิดของคุณ (ดาวจร)' },
    saju: { name: 'เกาหลี', how: 'ดูว่าแต่ละเดือนและแต่ละปีเข้ากับดวงคุณแค่ไหน (월운 세운) แล้วบอกสามปีที่ต้องระวัง ซึ่งวนมาทุกสิบสองปี (삼재)' },
    mahabote: { name: 'พม่า', how: 'บอกเรือนประจำปีตามปีพม่า จากเมษายนถึงเมษายน ดูจากวันในสัปดาห์ที่เกิด ไม่มีผลแยกเป็นรายเดือน' },
    tibetan: { name: 'ทิเบต', how: 'เทียบธาตุห้าอย่างของปีเกิดกับของแต่ละปีทิเบต ตั้งแต่ปีใหม่ทิเบตหนึ่งถึงอีกปีหนึ่ง ไม่ได้บอกผลรายเดือน' },
    flyingstars: { name: 'ฮวงจุ้ย', how: 'ดูดาวเก้าดวงที่ย้ายที่ในบ้านทุกเดือนและทุกปี (玄空飛星) แล้วบอกว่าส่วนไหนของบ้านควรใช้ให้มากขึ้น ส่วนไหนควรให้เงียบไว้ ใช้ได้กับบ้านทุกหลัง' },
  },

  bazi: BAZI_YA_TH,
  vedic: VEDIC_YA_TH,
  western: {
    title: (hits) => `เรื่องที่เด่น: ${list([...new Set(hits.map((a) => WESTERN_TH.plainPoint[a.b]))])}`,
    text: (hits, more, exact) => `${hits.map((a) => WESTERN_TH.now.plainTransit(a)).join(' ')}${more > 0 ? ` และยังมีเรื่องเล็กกว่านี้อีก ${more} เรื่อง` : ''}${exact.length ? ` น่าจะรู้สึกชัดสุดราววันที่ ${list(exact.map((d) => String(d.day)))} ${MONTHS_TH[exact[0].month - 1]}` : ''}`,
    advice: (body, easy) => `สิ่งที่ควรทำ: ${WESTERN_ADVICE[body][easy ? 0 : 1]}`,
    term: (hits, more) => `${list(hits.map(westernHit))}${more > 0 ? ` และมุมที่เบากว่านี้อีก ${more} มุม` : ''} (ดาวจร)`,
    noneTitle: 'เดือนเรียบๆ',
    noneText: 'ไม่มีเรื่องใหญ่มากวน ทำตามแผนที่วางไว้ได้',
    noneTerm: 'ไม่มีดาวเดินช้าทำมุมใกล้กับดาวส่วนตัวของคุณ',
    returnTitle: (body) => (body === 'Jupiter' ? 'รอบใหม่ของการเติบโต' : 'ถึงเวลาทบทวนชีวิตและโตขึ้นอีกขั้น'),
    returnText: (body) =>
      body === 'Jupiter'
        ? 'มาราวทุก 12 ปี มีโอกาสได้เรียน ได้เดินทาง หรือได้ขยับขยาย ก็รับไว้'
        : 'มาราวทุก 29 ปี ช่วงนี้ต้องรับผิดชอบมากขึ้น อะไรที่ไม่ได้ผลแล้วก็ปล่อยไป',
    returnTerm: (body) => (body === 'Jupiter' ? 'ดาวพฤหัสบดีกลับมาอยู่ตรงที่เคยอยู่ตอนคุณเกิด' : 'ดาวเสาร์กลับมาอยู่ตรงที่เคยอยู่ตอนคุณเกิด'),
    lord: YEAR_LORD_TH,
    birthdayTitle: 'วันเกิดของคุณ',
    birthdayText: (sun) => `ปีใหม่ของชีวิตคุณเริ่มขึ้น เป็นวันที่ดีสำหรับตั้งเป้าของปีข้างหน้า${sun && !sun.sameDay ? ` ถ้านับตามดวงอาทิตย์ ปีใหม่ของคุณเริ่มวันที่ ${date(sun.on)}` : ''}`,
    birthdayTerm: (sun) => (sun ? `ดาวอาทิตย์กลับมาอยู่ตรงที่เคยอยู่ตอนคุณเกิด วันที่ ${date(sun.on)} เวลา ${sun.time} น. ตามเวลาไทย` : 'ดาวอาทิตย์กลับมาอยู่ตรงที่เคยอยู่ตอนคุณเกิดราววันนี้'),
    retroTitle: 'ตรวจข้อความ แผนเดินทาง และสัญญาให้ดีอีกรอบ',
    retroText: (until) => `ไปจนถึง ${date(until)} เรื่องคลาดเคลื่อนและล่าช้าเกิดง่ายกว่าปกติ เหมาะกับการทบทวนและเก็บงานให้จบ`,
    retroTerm: 'ดาวพุธพักร์ (ดูเหมือนเดินถอยหลัง)',
  },
  ninestar: NINESTAR_YA_TH,
  ziwei: ZIWEI_YA_TH,
  numerology: NUMEROLOGY_YA_TH,
  saju: SAJU_YA_TH,
  flyingstars: FLYINGSTARS_YA_TH,
  thai: THAI_YA_TH,
}
