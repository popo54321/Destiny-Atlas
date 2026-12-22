// The words of ROADMAP J78, English and Thai side by side: a planet weighed with its house, the
// person's ดาวเสวยอายุ and ดาวแทรก, and why another site may show another chart. The conclusions
// follow docs/world-2026/core/thai.md, part 6 rules 3, 6 and 7.
import type { TaksaPlace } from 'suriyayatra'
import { andList } from '../../core/text/index.ts'
import type { Lang } from '../../i18n/lang.ts'
import { thaiList } from '../../i18n/thai.ts'
import type { ChapterTone } from './chapter.ts'
import { HOUSE_PART } from './dailyTexts.ts'
import type { Verdict } from './weigh.ts'

export interface DeeperWords {
  weigh: {
    /** The planet's one conclusion, a sentence of its own. */
    verdict: Record<Verdict, string>
    /** In the detail, after the planet's standing: which house, and the conclusion. */
    sum: (house: number, v: Verdict) => string
    /** The planet that looks after the whole life, in plain words. */
    life: (v: Verdict, house: number) => string
    /** Parts of life that go well for more work. */
    earned: (areas: string[]) => string
    /** The houses of effort (6, 8 and 12) with a strong owner, and with a weak one. */
    handles: (houses: number[]) => string
    ready: (houses: number[]) => string
    /** Heading of the table column. */
    col: [string, string]
  }
  chapter: {
    /** What the ruling planet is for this person. */
    main: Record<ChapterTone, (place: string) => string>
    /** The shorter stretch: what it adds, and what to do. */
    sub: (theme: string, until: string) => string
    subTone: Record<ChapterTone, string>
    /** The same planet runs both: one line in place of the theme again. */
    same: (until: string) => string
    subTerm: (planet: string, place: string) => string
    /** The change is near. The chart's card names what comes next itself, so it leaves the theme out. */
    soon: (left: { years: number; months: number }, theme?: string) => string
    doTitle: string
    doLines: (main: { planet: string; n: number }, sub: { planet: string; n: number } | null) => string[]
    doLink: (days: string[]) => string
    /** In the reading's detail. */
    placeNote: (place: TaksaPlace, tone: ChapterTone) => string
  }
  sites: {
    title: string
    /** The one line on the chart itself. */
    differ: (names: string[]) => string
    same: string
    rising: string
    /** When the rising sign itself differs: why it matters, each description, and which to go by. */
    risingTwo: (ours: string, oursIs: string, theirs: string, theirsIs: string) => string[]
    kept: string
    six: (sign: string) => string
    col: [string, string, string]
    other: string
    left: string
  }
}

const part = (h: number, lang: Lang) => (lang === 'th' ? HOUSE_PART[h - 1].th! : HOUSE_PART[h - 1].en)
/** The houses of effort as things a person can handle, or put off. */
const EFFORT_EN: Record<number, string[]> = { 6: ['rivals', 'debts'], 8: ['unexpected things'], 12: ['spending'] }
const EFFORT_TH: Record<number, string[]> = { 6: ['คู่แข่ง', 'หนี้สิน'], 8: ['เรื่องไม่คาดคิด'], 12: ['รายจ่าย'] }
/** "เรื่อง" before a list, said once when its first word already starts with it. */
const about = (xs: string[]) => `เรื่อง${thaiList(xs).replace(/^เรื่อง/, '')}`

const VERDICT_EN: Record<Verdict, string> = {
  point: 'One of your strong points.',
  earned: 'You do well here, but it takes more work from you than from others.',
  usual: 'It goes along as normal.',
  slow: 'Take it step by step. Results come a little slowly.',
  chance: 'The chances are good, but you need practice or someone’s help.',
  practice: 'You need practice or someone’s help with this.',
  unhurried: 'Don’t rush this. Ask someone you trust to look at it with you.',
  climbs: 'Little at first, but it keeps getting better.',
}
const VERDICT_TH: Record<Verdict, string> = {
  point: 'เรื่องนี้เป็นจุดแข็งของคุณ',
  earned: 'ทำได้ดี แต่ต้องลงแรงมากกว่าคนอื่น',
  usual: 'ไปได้ตามปกติ',
  slow: 'ค่อยๆ ทำ จะเห็นผลช้าหน่อย',
  chance: 'มีโอกาสดี แต่ต้องฝึกหรือมีคนช่วย',
  practice: 'ต้องฝึก หรือหาคนช่วย',
  unhurried: 'เรื่องนี้อย่ารีบ หาคนที่ไว้ใจช่วยดู',
  climbs: 'ช่วงแรกได้น้อย แต่ดีขึ้นเรื่อยๆ',
}

const span = (n: number, one: string) => (n ? [`${n} ${one}${n > 1 ? 's' : ''}`] : [])

const EN: DeeperWords = {
  weigh: {
    verdict: VERDICT_EN,
    sum: (h, v) => `Weighed with house ${h}${[6, 8, 12].includes(h) ? ', one of the three houses of effort' : ''}: ${VERDICT_EN[v].charAt(0).toLowerCase()}${VERDICT_EN[v].slice(1)}`,
    life: (v, h) =>
      ({
        point: 'This part of your chart is strong, so you tend to stand on firm ground in life.',
        earned: `This part of your chart is strong, so you can stand on firm ground through your own work. It takes more effort from you than from others, above all with ${part(h, 'en')}.`,
        usual: 'This part of your chart is neither strong nor weak, so the people and events around you shape much of how it plays out.',
        slow: `This part of your chart is neither strong nor weak, and results come a little slowly, above all with ${part(h, 'en')}. Take it step by step.`,
        chance: 'This part of your chart is weaker, but it stands in a good place. The chances are there, and you do best when you practise or let someone help.',
        practice: 'This part of your chart is weaker, so you do best by building patiently and choosing your company with care.',
        unhurried: `This part of your chart is weaker, so take your time, above all with ${part(h, 'en')}. Ask someone you trust to look things over with you.`,
        climbs: 'This part of your chart is weaker at first, but the longer you keep going, the better it gets.',
      })[v],
    earned: (areas) => `Areas where you do well by working harder than others: ${andList(areas)}.`,
    handles: (hs) => `You handle ${andList(hs.flatMap((h) => EFFORT_EN[h]))} well when they come up.`,
    ready: (hs) => `Don’t rush anything to do with ${andList(hs.flatMap((h) => EFFORT_EN[h]))}. Ask someone you trust to look at it with you.`,
    col: ['In short', 'กำลังดาว'],
  },
  chapter: {
    main: {
      good: (p) => `For you this planet stands for ${p}, so this chapter is on your side.`,
      mixed: (p) => `For you this planet stands for ${p}.`,
      hard: () => 'For you this is the planet to be careful with, so go step by step and don’t wait for others to help.',
    },
    sub: (theme, until) => `Inside it, a shorter stretch until ${until} adds ${theme}.`,
    subTone: {
      good: 'It is an easy stretch for you, so start what you have been putting off.',
      mixed: 'It is an ordinary stretch for you: you get out what you put in.',
      hard: 'It takes more of your own effort than usual, so don’t wait for others to help.',
    },
    same: (until) => `Until ${until} the shorter stretch inside it is about the same things, so they stand out even more.`,
    subTerm: (planet, place) => `ดาวแทรก: ${planet}, ${place}`,
    soon: ({ years, months }, theme) => {
      const left = [...span(years, 'year'), ...span(months, 'month')]
      return `${left.length ? `In ${andList(left)}` : 'In less than a month'} your life chapter changes${theme ? ` to ${theme}` : ''}.`
    },
    doTitle: 'If you would like to do something for these planets',
    doLines: (m, s) => [
      `People say the ruling planet’s chant as many times as its number: ${m.n} for ${m.planet}${s ? `. Then ${s.n} for ${s.planet}, the planet of the shorter stretch` : ''}. Some offer that many candles or flowers.`,
      'Any good deed counts as well. Nobody has to do this, and it need not cost anything.',
    ],
    doLink: (days) => `Chants under “Your birthday”: choose ${andList(days)}`,
    placeNote: (place, tone) => `In your birth wheel this planet is ${place}, ${tone === 'good' ? 'one of the three helpful places (ศรี เดช มนตรี), so things tend to go more easily' : tone === 'hard' ? 'the place to be careful with, so it takes more of your own effort' : 'an ordinary place, neither helped nor held back'}.`,
  },
  sites: {
    title: 'Why another site may show a different chart',
    differ: (names) => `On a site that calculates the Indian way (ลาหิรี), your ${andList(names)} would stand in a different sign.`,
    same: 'A site that calculates the Indian way (ลาหิรี) would put your planets in the same signs as here.',
    rising: 'rising sign',
    risingTwo: (a, ai, b, bi) => [
      'The rising sign matters most, because the parts of life are counted from it.',
      `Here it is ${a}. ${ai}`,
      `The Indian way it is ${b}. ${bi}`,
      'Read both, and go by the one that is more like you.',
    ],
    kept: 'The day you were born on, the Thai moon date, your animal year, your lucky colours and your life chapters are the same either way.',
    six: (sign) => `Some charts are counted as if the Sun rose at 06:00 every day, not at its real time. Counted that way, your rising sign would be ${sign}.`,
    col: ['Planet', 'Thai way (this app)', 'Indian way'],
    other: 'different',
    left: 'Ketu and Uranus are not compared here.',
  },
}

const TH: DeeperWords = {
  weigh: {
    verdict: VERDICT_TH,
    sum: (h, v) => `เมื่อดูรวมกับภพที่ ${h}${[6, 8, 12].includes(h) ? ' ซึ่งเป็นหนึ่งในสามภพที่ต้องลงแรง' : ''} สรุปว่า${VERDICT_TH[v].replace(/^เรื่องนี้/, '')}`,
    life: (v, h) =>
      ({
        point: 'ดวงเรื่องนี้ของคุณดี ชีวิตจึงมักมั่นคง',
        earned: `ชีวิตคุณมั่นคงได้ด้วยงานของตัวเอง แต่ต้องลงแรงมากกว่าคนอื่น โดยเฉพาะ${part(h, 'th')}`,
        usual: 'ดวงเรื่องนี้ของคุณกลางๆ คนและเรื่องรอบตัวจึงมีผลกับคุณมาก',
        slow: `ดวงเรื่องนี้ของคุณกลางๆ และจะเห็นผลช้าหน่อย โดยเฉพาะ${part(h, 'th')} ค่อยๆ ทำไปทีละเรื่อง`,
        chance: 'ดวงเรื่องนี้ของคุณต้องพยายามหน่อย แต่มีโอกาสดีๆ เข้ามา ถ้าฝึกหรือมีคนช่วยก็ไปได้ดี',
        practice: 'ดวงเรื่องนี้ของคุณต้องพยายามหน่อย ค่อยๆ สร้างตัวและเลือกคบคนให้ดี แล้วจะไปได้ดี',
        unhurried: `ดวงเรื่องนี้ของคุณต้องพยายามหน่อย อย่ารีบ โดยเฉพาะ${part(h, 'th')} หาคนที่ไว้ใจช่วยดูด้วย`,
        climbs: 'ดวงเรื่องนี้ของคุณช่วงแรกได้น้อย แต่ยิ่งทำไปนานๆ ก็ยิ่งดีขึ้น',
      })[v],
    earned: (areas) => `เรื่องที่คุณทำได้ดี แต่ต้องลงแรงมากกว่าคนอื่น คือ${thaiList(areas)}`,
    handles: (hs) => `ถ้ามี${about(hs.flatMap((h) => EFFORT_TH[h]))}เข้ามา คุณรับมือได้ดี`,
    ready: (hs) => `${about(hs.flatMap((h) => EFFORT_TH[h]))} อย่ารีบตัดสินใจ หาคนที่ไว้ใจช่วยดู`,
    col: ['สรุปแล้ว', 'กำลังดาว'],
  },
  chapter: {
    main: {
      good: (p) => `สำหรับคุณ ดาวดวงนี้ดูแลเรื่อง${p} ช่วงนี้จึงเป็นช่วงที่ดวงช่วย`,
      mixed: (p) => `สำหรับคุณ ดาวดวงนี้ดูแลเรื่อง${p}`,
      hard: () => 'สำหรับคุณ ดาวดวงนี้เป็นดาวที่ต้องระวัง ค่อยๆ ทำไปทีละเรื่อง อย่ารอให้คนช่วย',
    },
    sub: (theme, until) => `ในช่วงนี้มีช่วงสั้นๆ ไปจนถึง ${until} ที่มีเรื่อง${theme}ด้วย`,
    subTone: {
      good: 'เป็นช่วงที่ทำอะไรง่ายกว่าปกติ เรื่องไหนผัดไว้ลองเริ่มเลย',
      mixed: 'เป็นช่วงธรรมดาของคุณ ทำแค่ไหนได้แค่นั้น',
      hard: 'แต่ช่วงนี้ต้องลงแรงเองมากกว่าปกติ อย่ารอให้คนช่วย',
    },
    same: (until) => `จนถึง ${until} ช่วงสั้นๆ ข้างในก็เป็นเรื่องเดียวกัน เรื่องนี้จึงยิ่งเด่น`,
    subTerm: (planet, place) => `ดาวแทรก: ${planet} (${place})`,
    soon: ({ years, months }, theme) => {
      const left = [years ? `${years} ปี` : '', months ? `${months} เดือน` : ''].filter(Boolean).join(' ')
      return `${left ? `อีก ${left}` : 'อีกไม่ถึงเดือน'} ช่วงชีวิตจะเปลี่ยน${theme ? `เป็นเรื่อง${theme}` : ''}`
    },
    doTitle: 'ถ้าอยากไหว้ดาวที่ดูแลช่วงนี้',
    doLines: (m, s) => [
      `คนนิยมสวดคาถาของดาวที่เสวยอายุเท่ากำลังดาว คือ${m.planet} ${m.n} จบ${s ? ` แล้วค่อยสวดของดาวแทรก คือ${s.planet} ${s.n} จบ` : ''} บางคนใช้ธูปเทียนหรือดอกไม้จำนวนเท่ากัน`,
      'ทำบุญอย่างอื่นก็ได้เหมือนกัน ไม่ทำก็ไม่เป็นไร และไม่จำเป็นต้องเสียเงิน',
    ],
    doLink: (days) => `ดูบทสวดในหน้าวันเกิดของคุณ แล้วเลือก${thaiList(days)}`,
    placeNote: (place, tone) => `ดาวนี้เป็น${place}ในทักษาของคุณ ${tone === 'good' ? 'ซึ่งเป็นตำแหน่งที่ช่วย (ศรี เดช มนตรี) ช่วงนี้จึงทำอะไรง่ายขึ้น' : tone === 'hard' ? 'ซึ่งเป็นตำแหน่งที่ต้องระวัง ช่วงนี้จึงต้องลงแรงเองมากกว่าปกติ' : 'ซึ่งเป็นตำแหน่งกลางๆ'}`,
  },
  sites: {
    title: 'ทำไมบางเว็บบอกดวงไม่ตรงกัน',
    differ: (names) => `ถ้าดูในเว็บที่คำนวณแบบอินเดีย (ลาหิรี) ${thaiList(names)}ของคุณจะอยู่คนละราศีกับในแอปนี้`,
    same: 'ถ้าดูในเว็บที่คำนวณแบบอินเดีย (ลาหิรี) ดาวของคุณก็อยู่ราศีเดียวกับในแอปนี้',
    rising: 'ลัคนา',
    risingTwo: (a, ai, b, bi) => [
      'ที่สำคัญที่สุดคือลัคนา เพราะเรื่องต่างๆ ในชีวิตนับจากลัคนา',
      `ในแอปนี้ลัคนาของคุณคือ${a} ${ai}`,
      `แบบอินเดียคือ${b} ${bi}`,
      'ลองอ่านทั้งสองแบบ แบบไหนตรงกับคุณกว่าก็ดูแบบนั้น',
    ],
    kept: 'วันเกิดแบบไทย ข้างขึ้นข้างแรม ปีนักษัตร สีมงคล และช่วงชีวิต (ดาวเสวยอายุ) เหมือนกันทั้งสองแบบ',
    six: (sign) => `บางที่นับว่าพระอาทิตย์ขึ้น 06:00 น. ทุกวัน แทนเวลาขึ้นจริง ถ้านับแบบนั้น ลัคนาของคุณจะเป็น${sign}`,
    col: ['ดาว', 'แบบไทย (แอปนี้)', 'แบบอินเดีย'],
    other: 'ต่างกัน',
    left: 'ตารางนี้ไม่ได้เทียบดาวเกตุกับดาวมฤตยู',
  },
}
export const DEEPER_WORDS: Record<Lang, DeeperWords> = { en: EN, th: TH }
