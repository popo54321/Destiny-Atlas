// The words for a couple's years and wedding months (couple.ts; ROADMAP J83), English and Thai side by side.
import { CHINESE_WEDDING_WORDS } from '../../calendar/chineseWeddingWords.ts'
import { andList } from '../../core/text/index.ts'
import { shortDate, yearIn } from '../../i18n/dates.ts'
import type { Lang } from '../../i18n/lang.ts'
import { thaiList } from '../../i18n/thai.ts'
import type { MatchNow } from '../../match/types.ts'
import type { CoupleFacts } from './couple.types.ts'
import { BAZI_WORDS } from './words.ts'

interface CoupleWords {
  now: (f: CoupleFacts, a: string, b: string) => MatchNow
  /** One's birth day or year is the other's sign of charm. */
  charm: string
  charmTerm: string
  charmText: string
}

type Part = MatchNow['parts'][number]

/** The part on wedding months and the table, the same in both languages but for the words. */
function build(f: CoupleFacts, a: string, b: string, lang: Lang, w: { title: string; first: string; parts: Part[]; wedding: string; custom: string; days: string; table: string; year: string; basis: string }): MatchNow {
  const words = BAZI_WORDS[lang]
  const cw = CHINESE_WEDDING_WORDS[lang]
  const months = f.brides.map((x) => cw.bride(x.name, words.animal[x.animal], x.months.map((m) => cw.month(m.month, shortDate(m.from, lang), shortDate(m.to, lang)))))
  return {
    title: w.title,
    first: w.first,
    parts: [...w.parts, { head: w.wedding, lines: [...(months.length ? [...months, w.custom] : []), w.days] }],
    table: { title: w.table, head: [w.year, a, b], rows: f.years.map((y) => ({ year: String(yearIn(y.year, lang)), marks: [{ tone: y.a, text: words.verdict[y.a] }, { tone: y.b, text: words.verdict[y.b] }] })) },
    basis: w.basis,
    term: '流年 · 大運',
  }
}

/** Whose good year it is, in a year that is good for one of the two. */
const goodFor = (f: CoupleFacts, year: number) => (f.years.find((y) => y.year === year)!.a === 'favourable' ? 'a' : 'b')
const ys = (xs: number[]) => andList(xs.map((y) => String(yearIn(y, 'en'))))
/** Nothing to say when the best year is the very next one. */
const waitEn = (f: CoupleFacts): string[] => (f.best[0] === f.years[0].year ? [] : [f.sooner ? `You needn’t wait: ${yearIn(f.sooner, 'en')} is easy enough for both, and a well chosen day helps too.` : 'You needn’t wait for it. A well chosen day helps in any year.'])
const EN: CoupleWords = {
  now: (f, a, b) =>
    build(f, a, b, 'en', {
      title: 'The next twelve years for the two of you',
      first: 'Each year is read in both birth charts. Use the good ones for big plans. None of it is a promise, and the score above doesn’t change.',
      parts: [
        f.bestIs === 'both'
          ? { head: 'Good for both', lines: [`${ys(f.best)}: ${f.best.length > 1 ? 'good years' : 'a good year'} to marry, buy a home or start something together.`, ...waitEn(f)] }
          : f.bestIs === 'one'
            ? { head: 'The gentlest years', lines: [`${andList(f.best.map((y) => `${yearIn(y, 'en')} is good for ${goodFor(f, y) === 'a' ? a : b}`))}, and mixed for the other. Let the one with the good year take the lead.`, ...waitEn(f)] }
            : { head: 'No year stands out', lines: ['In each of the twelve, either both of you have a mixed year or one of you needs care. Plan in small steps, and choose a good day.'] },
        ...(f.love.length ? [{ head: 'Love comes up for both', lines: [`${ys(f.love)}: make time for a trip or a big step together.`] }] : []),
        ...(f.careful.length ? [{ head: 'Go easy together', lines: [`${ys(f.careful)} ${f.careful.length > 1 ? 'ask' : 'asks'} care of you both. ${f.lighter ? `Leave big loans until ${yearIn(f.lighter, 'en')}, which is lighter.` : 'Keep loans small, and rest together.'}`] }] : []),
      ],
      wedding: 'If you are choosing a wedding date',
      custom: 'These months are a Chinese family custom. The Qing court’s own scholars called it baseless, so don’t let it stop you.',
      days: 'The button “Find a wedding day for both of you” on this page checks each day and hour against both charts.',
      table: 'See all twelve years',
      year: 'Year',
      basis: 'A year runs from about 4 February to the next, and is read with the ten years each of you is in. Which years to call good is worked out by this app’s own points.',
    }),
  charm: 'You may have noticed each other quickly.',
  charmTerm: 'One’s birth day or year is the other’s Peach Blossom (桃花).',
  charmText: 'Peach Blossom 桃花 across the two charts: a quick attraction. It adds no points.',
}

const yt = (xs: number[]) => `ปี ${thaiList(xs.map((y) => String(yearIn(y, 'th'))))}`
const waitTh = (f: CoupleFacts): string[] => (f.best[0] === f.years[0].year ? [] : [f.sooner ? `ไม่จำเป็นต้องรอ ปี ${yearIn(f.sooner, 'th')} ก็ราบรื่นกับทั้งคู่ และเลือกวันดีช่วยได้อีกทาง` : 'ไม่จำเป็นต้องรอ ปีไหนก็เลือกวันดีช่วยได้'])
const TH: CoupleWords = {
  now: (f, a, b) =>
    build(f, a, b, 'th', {
      title: '12 ปีข้างหน้าของคุณทั้งสองคน',
      first: 'ดูแต่ละปีจากดวงของทั้งสองคน ปีที่ดีเก็บไว้ทำเรื่องใหญ่ แต่ไม่ได้รับรองว่าจะเกิดขึ้น และคะแนนข้างบนยังเหมือนเดิม',
      parts: [
        f.bestIs === 'both'
          ? { head: 'ปีที่ดีกับทั้งคู่', lines: [`${yt(f.best)} เหมาะจะแต่งงาน ซื้อบ้าน หรือเริ่มอะไรด้วยกัน`, ...waitTh(f)] }
          : f.bestIs === 'one'
            ? { head: 'ปีที่สบายที่สุด', lines: [`${f.best.map((y) => `ปี ${yearIn(y, 'th')} ดีกับ ${goodFor(f, y) === 'a' ? a : b}`).join(' ')} ส่วนอีกคนกลางๆ ให้คนที่ได้ปีดีเป็นคนนำ`, ...waitTh(f)] }
            : { head: 'ไม่มีปีไหนเด่นเป็นพิเศษ', lines: ['ใน 12 ปีนี้ แต่ละปีถ้าไม่กลางๆ ทั้งคู่ ก็มีคนหนึ่งที่ต้องระวัง ค่อยๆ วางแผนทีละขั้น แล้วเลือกวันที่ดีแทน'] },
        ...(f.love.length ? [{ head: 'ปีที่ความรักเด่นทั้งคู่', lines: [`${yt(f.love)} หาเวลาไปเที่ยวหรือทำเรื่องใหญ่ด้วยกัน`] }] : []),
        ...(f.careful.length ? [{ head: 'ปีที่ควรค่อยๆ ไปด้วยกัน', lines: [`${yt(f.careful)} ต้องระวังทั้งคู่ ${f.lighter ? `เรื่องกู้เงินก้อนใหญ่รอถึงปี ${yearIn(f.lighter, 'th')} ซึ่งเบากว่า` : 'กู้เงินให้น้อย และหาเวลาพักด้วยกัน'}`] }] : []),
      ],
      wedding: 'ถ้ากำลังเลือกวันแต่งงาน',
      custom: 'เดือนเหล่านี้เป็นธรรมเนียมของครอบครัวจีน นักปราชญ์ในราชสำนักชิงเองก็บอกว่าไม่มีที่มา ถ้าไม่ตรงก็แต่งได้',
      days: 'ปุ่ม "หาวันแต่งงานที่ดีกับทั้งคู่" ในหน้านี้ช่วยเช็กวันและเวลาให้ตรงกับดวงของทั้งสองคน',
      table: 'ดูครบทั้ง 12 ปี',
      year: 'ปี',
      basis: 'ปีเริ่มราววันที่ 4 กุมภาพันธ์ และดูพร้อมช่วงสิบปีที่แต่ละคนอยู่ ปีไหนนับว่าดี แอปคิดจากคะแนนที่กำหนดเอง',
    }),
  charm: 'คุณสองคนน่าจะสะดุดตากันเร็ว',
  charmTerm: 'วันเกิดหรือปีเกิดของคนหนึ่งเป็นดาวเสน่ห์ (桃花) ของอีกคน',
  charmText: 'ดาวเสน่ห์ 桃花 ข้ามดวงกัน: สะดุดตากันเร็ว ไม่นับคะแนน',
}

export const COUPLE_WORDS: Record<Lang, CoupleWords> = { en: EN, th: TH }
