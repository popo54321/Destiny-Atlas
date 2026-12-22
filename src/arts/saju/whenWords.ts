// The words for the years and months of love, money, work and study (when.ts; ROADMAP J88), English
// and Thai side by side. A window says what to try in it, never what will happen.
import { andList } from '../../core/text/index.ts'
import type { YMD } from '../../core/time/index.ts'
import { MONTHS_EN, SHORT_MONTHS_TH } from '../../i18n/dates.ts'
import type { Lang } from '../../i18n/lang.ts'
import { thaiList, thaiYear } from '../../i18n/thai.ts'
import type { MonthWindow, Subject, YearWindow } from './when.ts'

export interface WhenWords {
  title: string
  plainTitle: string
  /** The same for someone under 18, who gets study only. */
  young: string
  intro: string
  note: string
  head: Record<Subject, string>
  changeHead: string
  row: (s: Subject, o: { best: YearWindow[]; strong: boolean; nearest: number; months: MonthWindow[] }) => string
  change: (year: number) => string
  detail: {
    how: string
    love: string
    money: string
    /** One subject: its stars, then every year with its signs, points and mark. */
    line: (s: Subject, stars: string, years: string[]) => string
    year: (y: number, gz: string, points: number, mark: string) => string
    eitherWay: (years: number[]) => string
    children: (years: number[]) => string
    month: string
    change: (year: number, gz: string) => string
  }
}

const day = (d: YMD, year?: boolean) => `${d.day} ${MONTHS_EN[d.month - 1]}${year ? ` ${d.year}` : ''}`
const dayTh = (d: YMD, year?: boolean) => `${d.day} ${SHORT_MONTHS_TH[d.month - 1]}${year ? ` ${thaiYear(d.year)}` : ''}`
const careOf = (best: YearWindow[]) => best.filter((y) => y.verdict === 'challenging').map((y) => y.year)
const goodOf = (best: YearWindow[]) => best.filter((y) => y.verdict === 'favourable').map((y) => y.year)

const TODO: Record<Subject, string> = {
  love: 'meet people, or plan something with your partner',
  money: 'ask about your pay, sell something or start saving',
  work: 'apply for a job or ask for a bigger role',
  study: 'start a course, sit an exam or get your papers in order',
  output: 'show people your work or try a small job of your own',
}
const CARE: Record<Subject, string> = {
  love: 'take love slowly and talk things through',
  money: 'hold on to what comes in',
  work: 'take on less, and get what you agree in writing',
  study: 'give yourself extra time and check every form',
  output: 'keep your usual income while you try',
}
/** What to try in a year that asks for care, so that it doesn't argue with CARE. */
const TODO_SMALL: Record<Subject, string> = {
  love: 'see people you already like, with no hurry',
  money: 'go through what you spend and put a little aside',
  work: 'finish what you have and get ready for the next step',
  study: 'revise, practise and collect your papers',
  output: 'try something small and see what people say',
}
const years = (ys: readonly number[]) => andList(ys.map(String))
const ALL = ['', 'It', 'Both', 'All three']

export const WHEN_EN: WhenWords = {
  title: 'When: love, money, work and study',
  plainTitle: 'When love, money, work and study come up',
  young: 'When study comes up',
  intro: 'These are the years in the next ten when each subject tends to come up, with something to try in each. None of it is a promise.',
  note: 'A year here starts around 4 February, as Korean birth charts count it.',
  head: { love: 'Love', money: 'Money', work: 'Work and position', study: 'Study, exams and papers', output: 'Showing your own work' },
  changeHead: 'A change of scene',
  row: (s, { best, strong, nearest, months }) => {
    const [first, ...rest] = best.map((y) => y.year)
    const good = goodOf(best)
    const care = careOf(best)
    const lead = strong ? `${first} is the strongest year${rest.length ? `, then ${years(rest)}` : ''}.` : `The door is open in ${first}${rest.length ? `, then ${years(rest)}` : ''}.`
    const who = (ys: number[]) => (ys.length === best.length ? ALL[ys.length] : years(ys))
    const mark = [good.length ? `${who(good)} ${good.length > 1 ? 'are good years' : 'is a good year'} for you overall.` : '', care.length ? `${who(care)} ${care.length > 1 ? 'need' : 'needs'} care: ${CARE[s]}.` : ''].filter(Boolean)
    const at = months.map((m) => `${day(m.from)} to ${day(m.to, m.to.year !== nearest)}`)
    return [lead, ...mark, at.length ? `In ${nearest}, ${at.join(' and ')} ${at.length > 1 ? 'are good times' : 'is a good time'} to ${(care.includes(nearest) ? TODO_SMALL : TODO)[s]}.` : ''].filter(Boolean).join(' ')
  },
  change: (y) => `${y} may bring change at home. Use it to move, travel or talk things through.`,
  detail: {
    how: 'Each of the next ten years (세운) is scored for a subject: 2 points when its 천간 is the subject’s star, 2 when the main 지장간 of its 지지 is, and 1 when the 대운 running then carries the star. From 4 points it is called strong, from 2 an open door. Which star opens which subject is Korean practice; the points are this app’s own.',
    love: 'For love, a year also gets 2 points when its 지지 joins the 일지 (육합, or a full or half 삼합), and 1 when its 천간 pairs with the 일간 (천간합).',
    money: 'For money, 식신 and 상관 count only when the chart holds 10% or more of 재성.',
    line: (s, stars, ys) => `${WHEN_EN.head[s]} (${stars}): ${ys.join('; ')}.`,
    year: (y, gz, points, mark) => `${y} ${gz}, ${points} points, ${mark}`,
    eitherWay: (ys) => `The books read a man’s partner from 재성 and a woman’s from 관성. If you would rather not have love read by sex, count both: ${years(ys)}.`,
    children: (ys) => `${years(ys)} ${ys.length > 1 ? 'suit' : 'suits'} making things and time with the children in your life (식신, 상관).`,
    month: 'The months are those of the solar terms (월운), scored in the same way without the 대운.',
    change: (y, gz) => `${y} ${gz} clashes (충) with the 일지: a year to move, travel or talk things through.`,
  },
}

const TODO_TH: Record<Subject, string> = {
  love: 'ออกไปเจอคน หรือวางแผนอะไรกับแฟน',
  money: 'คุยเรื่องค่าจ้าง ขายของ หรือเริ่มเก็บเงิน',
  work: 'สมัครงาน หรือขอรับงานที่ใหญ่ขึ้น',
  study: 'เริ่มเรียน สอบ หรือจัดการเอกสารให้เรียบร้อย',
  output: 'โชว์ผลงาน หรือลองรับงานเล็กๆ ของตัวเอง',
}
const CARE_TH: Record<Subject, string> = {
  love: 'เรื่องความรักให้ค่อยๆ ไป และคุยกันให้เข้าใจ',
  money: 'ได้เงินมาแล้วเก็บไว้ก่อน',
  work: 'รับงานเท่าที่ไหว ตกลงอะไรให้เขียนไว้',
  study: 'เผื่อเวลาให้มาก และเช็กเอกสารทุกใบ',
  output: 'ลองได้ แต่อย่าเพิ่งทิ้งรายได้ประจำ',
}
const TODO_SMALL_TH: Record<Subject, string> = {
  love: 'ใช้เวลากับคนที่คุ้นเคย ไม่ต้องรีบ',
  money: 'ดูว่าใช้จ่ายอะไรไปบ้าง แล้วเก็บทีละนิด',
  work: 'ทำงานที่มีอยู่ให้เสร็จ และเตรียมตัวไว้สำหรับขั้นต่อไป',
  study: 'ทบทวน ฝึกทำ และรวบรวมเอกสารไว้',
  output: 'ลองทำอะไรเล็กๆ แล้วดูว่าคนชอบไหม',
}
const yearsTh = (ys: readonly number[]) => `ปี ${thaiList(ys.map((y) => String(thaiYear(y))))}`
const ALL_TH = ['', 'ปีนั้น', 'ทั้งสองปี', 'ทั้งสามปี']

export const WHEN_TH: WhenWords = {
  title: 'จังหวะของความรัก เงิน งาน และการเรียน',
  plainTitle: 'ความรัก เงิน งาน และการเรียน จะเด่นช่วงไหน',
  young: 'การเรียนจะเด่นช่วงไหน',
  intro: 'ในสิบปีข้างหน้า แต่ละเรื่องมักเด่นขึ้นมาในปีเหล่านี้ พร้อมสิ่งที่น่าลองทำ แต่ไม่ได้รับรองว่าจะเกิดขึ้น',
  note: 'ปีในที่นี้เริ่มราววันที่ 4 กุมภาพันธ์ ตามแบบที่ดวงเกาหลีใช้นับ',
  head: { love: 'ความรัก', money: 'เงิน', work: 'งานและตำแหน่ง', study: 'เรียน สอบ และเอกสาร', output: 'ผลงานของตัวเอง' },
  changeHead: 'ปีที่มักมีเรื่องเปลี่ยน',
  row: (s, { best, strong, nearest, months }) => {
    const [first, ...rest] = best.map((y) => y.year)
    const good = goodOf(best)
    const care = careOf(best)
    const at = months.map((m) => `${dayTh(m.from)} ถึง ${dayTh(m.to, m.to.year !== nearest)}`)
    const who = (ys: number[]) => (ys.length === best.length ? ALL_TH[ys.length] : `${yearsTh(ys)} `)
    return [
      `${strong ? `เด่นที่สุดคือปี ${thaiYear(first)}` : `มีจังหวะดีในปี ${thaiYear(first)}`}${rest.length ? ` รองลงมาคือ${yearsTh(rest)}` : ''}`,
      good.length ? `${who(good)}ดวงโดยรวม${good.length === best.length ? 'ก็ดีด้วย' : 'ดี'}` : '',
      care.length ? `${good.length ? 'ส่วน' : ''}${who(care)}ต้องระวัง ${CARE_TH[s]}` : '',
      at.length ? `ในปี ${thaiYear(nearest)} ช่วง ${at.join(' และ ')} เหมาะจะ${(care.includes(nearest) ? TODO_SMALL_TH : TODO_TH)[s]}` : '',
    ].filter(Boolean).join(' ')
  },
  change: (y) => `ปี ${thaiYear(y)} เรื่องในบ้านอาจเปลี่ยน เหมาะจะย้ายที่อยู่ เดินทาง หรือคุยเรื่องที่ค้างกันไว้`,
  detail: {
    how: 'ดูทีละปีในสิบปีข้างหน้า (세운) แล้วให้คะแนนแต่ละเรื่อง ได้ 2 คะแนนถ้าก้านฟ้าของปีเป็นดาวของเรื่องนั้น 2 คะแนนถ้าก้านแฝงหลักของกิ่งดินเป็นดาวนั้น และ 1 คะแนนถ้า 대운 ช่วงนั้นมีดาวเดียวกัน 4 คะแนนขึ้นไปคือปีที่เด่น 2 ถึง 3 คะแนนคือปีที่มีจังหวะ ดาวไหนคู่กับเรื่องไหนเป็นไปตามตำราเกาหลี ส่วนคะแนนแอปกำหนดเอง',
    love: 'เรื่องความรักได้เพิ่มอีก 2 คะแนนถ้ากิ่งของปีจับคู่กับ 일지 (육합 หรือ 삼합 ทั้งเต็มและครึ่ง) และ 1 คะแนนถ้าก้านของปีจับคู่กับ 일간 (천간합)',
    money: 'เรื่องเงินนับ 식신 และ 상관 ด้วยเฉพาะดวงที่มี 재성 ตั้งแต่ 10% ขึ้นไป',
    line: (s, stars, ys) => `${WHEN_TH.head[s]} (${stars}): ${ys.join(' / ')}`,
    year: (y, gz, points, mark) => `ปี ${thaiYear(y)} ${gz} ${points} คะแนน ภาพรวม${mark}`,
    eitherWay: (ys) => `ตำราดูคู่ของผู้ชายจาก 재성 และคู่ของผู้หญิงจาก 관성 ถ้าไม่อยากให้แยกตามเพศ นับรวมทั้งสองดาวจะได้${yearsTh(ys)}`,
    children: (ys) => `${yearsTh(ys)} เหมาะกับการทำผลงาน และใช้เวลากับเด็กๆ ใกล้ตัว (식신 상관)`,
    month: 'เดือนที่บอกเป็นเดือนตามสารท (월운) ให้คะแนนแบบเดียวกัน แต่ไม่นับ 대운',
    change: (y, gz) => `ปี ${thaiYear(y)} ${gz} ชน (충) กับ 일지 เหมาะจะย้ายที่อยู่ เดินทาง หรือคุยเรื่องที่ค้างกันไว้`,
  },
}

export const WHEN_WORDS: Record<Lang, WhenWords> = { en: WHEN_EN, th: WHEN_TH }
