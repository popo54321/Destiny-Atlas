// The words of the year for two people in Nine Star Ki (couple.ts), in both languages.
import type { YMD } from '../../core/time/index.ts'
import { andList } from '../../core/text/index.ts'
import { shortDate } from '../../i18n/dates.ts'
import type { Lang } from '../../i18n/lang.ts'
import { thaiList } from '../../i18n/thai.ts'
import type { MatchNow } from '../../match/types.ts'
import type { Purpose } from '../../match/kinds.ts'
import { coupleYears, softened, type CoupleYear } from './couple.ts'
import { HIT_WORDS } from './hitWords.ts'
import type { CycleKind, NineStarChart, Palace } from './ninestar.ts'
import { NINESTAR_WORDS } from './words.ts'

interface CoupleWords {
  title: string
  until: (d: string) => string
  from: (d: string) => string
  years: (a: string, x: string, b: string, y: string) => string
  same: (x: string) => string
  /** By the two kinds of year in the order good, rest, care; `x` is the one named first in that order. */
  pace: Record<'good good' | 'good rest' | 'good care' | 'rest rest' | 'rest care' | 'care care', (x: string, y: string) => string>
  hit: (name: string, text: string) => string
  hitBoth: (text: string) => string
  /** `home`: what to say about moving home together, for a couple. */
  directions: (ds: string) => string
  home: { pick: string; wait: string }
  noDirections: string
  softened: string
  basis: string
}

const EN: CoupleWords = {
  title: 'The two of you this year',
  until: (d) => `Until ${d}`,
  from: (d) => `From ${d}`,
  years: (a, x, b, y) => `For ${a} it is ${x}. For ${b} it is ${y}.`,
  same: (x) => `For both of you it is ${x}.`,
  pace: {
    'good good': () => 'You both have energy to push, so agree on one plan to put it into.',
    'good rest': (x, y) => `${x} has the energy to take the lead, and ${y} should decide the pace.`,
    'good care': (x, y) => `${x} can take the lead, as ${y} has to tread more carefully. Give ${y} time before a big decision.`,
    'rest rest': () => 'Neither of you needs to push. Save, plan and rest together.',
    'rest care': (x, y) => `Keep plans small. ${y} has to tread carefully, and ${x} has little energy to spare.`,
    'care care': () => 'Plans may shift for you both. Keep a spare one, and take big decisions slowly.',
  },
  hit: (name, text) => `For ${name}: ${text.charAt(0).toLowerCase()}${text.slice(1)}`,
  hitBoth: (text) => `For both of you: ${text.charAt(0).toLowerCase()}${text.slice(1)}`,
  directions: (ds) => `Good directions for you both on a long trip: ${ds}.`,
  home: { pick: 'For moving home, pick a month that agrees too.', wait: 'Leave moving home for another year if you can.' },
  noDirections: 'No direction is good for you both on a long trip. For a short one, the month counts instead.',
  softened: 'Your main stars press on each other but your month stars, which stand for feelings, agree. You may argue and still comfort each other.',
  basis: 'Directions are from your own home, for a trip of four nights or more. “Lucky trips and moving house” in the Nine Star Ki reading gives each of you the dates. None of this counts in the score.',
}

const TH: CoupleWords = {
  title: 'ปีนี้ของทั้งคู่',
  until: (d) => `ถึงวันที่ ${d}`,
  from: (d) => `ตั้งแต่วันที่ ${d}`,
  years: (a, x, b, y) => `ของ ${a} เป็น${x} ของ ${b} เป็น${y}`,
  same: (x) => `เป็น${x}ของทั้งคู่`,
  pace: {
    'good good': () => 'มีแรงเดินหน้าทั้งคู่ ตกลงกันให้ได้ว่าจะทุ่มให้เรื่องไหน',
    'good rest': (x, y) => `${x} มีแรงนำ ส่วนจะไปเร็วหรือช้าให้ ${y} เป็นคนบอก`,
    'good care': (x, y) => `ให้ ${x} นำไปก่อน เพราะเป็นปีที่ ${y} ต้องระวังหน่อย เรื่องใหญ่ให้เวลา ${y} คิดก่อน`,
    'rest rest': () => 'ไม่ต้องรีบทั้งคู่ เก็บเงิน วางแผน และพักด้วยกัน',
    'rest care': (x, y) => `ทำแผนเล็กๆ ไปก่อน ${y} ต้องระวังหน่อย ส่วน ${x} ยังไม่ค่อยมีแรง`,
    'care care': () => 'แผนอาจเปลี่ยนได้ทั้งคู่ เตรียมแผนสำรองไว้ เรื่องใหญ่ค่อยๆ ตัดสินใจ',
  },
  hit: (name, text) => `${name} ควรระวัง: ${text}`,
  hitBoth: (text) => `ทั้งคู่ควรระวัง: ${text}`,
  directions: (ds) => `ทิศที่ดีกับทั้งคู่เวลาเที่ยวหลายวัน: ${ds}`,
  home: { pick: 'ถ้าจะย้ายบ้าน ให้เลือกเดือนที่ดีด้วย', wait: 'ถ้ารอได้ เรื่องย้ายบ้านให้เลื่อนไปปีอื่น' },
  noDirections: 'เที่ยวหลายวันยังไม่มีทิศไหนดีกับทั้งคู่ ถ้าไปไม่กี่วันให้ดูเป็นรายเดือนแทน',
  softened: 'ดาวประจำปีเกิดข่มกัน แต่ดาวประจำเดือนเกิดซึ่งบอกเรื่องความรู้สึกไปด้วยกันได้ อาจเถียงกันบ้างแต่ก็ปลอบใจกันได้',
  basis: 'ทิศนับจากบ้านของตัวเอง สำหรับเที่ยว 4 คืนขึ้นไป ดูวันของแต่ละคนได้ที่ "เที่ยวเสริมดวงและย้ายบ้าน" ในดวงเก้าดาว เรื่องพวกนี้ไม่คิดเป็นคะแนน',
}

const WORDS = { en: EN, th: TH }
const RANK: Record<CycleKind, number> = { good: 0, rest: 1, care: 2 }

/** The section for the art's card on the Compatibility page. */
export function coupleNow(a: { name: string; chart: NineStarChart }, b: { name: string; chart: NineStarChart }, purpose: Purpose, today: YMD, lang: Lang): MatchNow {
  const w = WORDS[lang]
  const ns = NINESTAR_WORDS[lang]
  const hw = HIT_WORDS[lang]
  const short = (p: Palace) => ns.periodPlain[p].short
  const part = (y: CoupleYear) => {
    const flip = RANK[y.a.kind] > RANK[y.b.kind]
    const [x, z] = flip ? [y.b, y.a] : [y.a, y.b]
    const [nx, nz] = flip ? [b.name, a.name] : [a.name, b.name]
    const ha = y.a.hits.length ? hw.brief(y.a.hits) : null
    // Nobody has a good direction for a move while their star is in the centre (trip/plan.ts).
    const closed = y.a.palace === 'C' || y.b.palace === 'C'
    const hb = y.b.hits.length ? hw.brief(y.b.hits) : null
    return {
      head: y.from ? w.from(shortDate(y.from, lang)) : w.until(shortDate(y.until, lang)),
      lines: [
        y.a.palace === y.b.palace ? w.same(short(y.a.palace)) : w.years(a.name, short(y.a.palace), b.name, short(y.b.palace)),
        w.pace[`${x.kind} ${z.kind}` as keyof CoupleWords['pace']](nx, nz),
        ...(ha && ha === hb ? [w.hitBoth(ha)] : [ha && w.hit(a.name, ha), hb && w.hit(b.name, hb)]),
        y.directions.length ? w.directions((lang === 'th' ? thaiList : andList)(y.directions.map((d) => ns.palace[d]))) : w.noDirections,
        purpose === 'love' && (closed ? w.home.wait : y.directions.length ? w.home.pick : null),
      ].filter((t) => typeof t === 'string'),
    }
  }
  return {
    title: w.title,
    first: softened(a.chart, b.chart) ? w.softened : undefined,
    parts: coupleYears(a.chart, b.chart, today).map(part),
    basis: w.basis,
    term: '年盤 · 吉方位',
  }
}
