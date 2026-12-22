// Hindu astrology's lucky colours and numbers: the colours of the house lords for a person, and the
// weekday planet's colour for a day, for the lucky colours card (src/lucky). Numbers are the planets'
// numbers in Indian numerology.
import type { Tr } from '../../i18n/lang.ts'
import type { ChartResult } from '../../chart/engine/chart.ts'
import type { GdPerson } from '../../calendar/gooddays/person.ts'
import type { YMD } from '../../core/time/index.ts'
import { safe } from '../../core/text/index.ts'
import { sw, type ArtLuck, type LuckRow, type Swatch } from '../../lucky/lucky.ts'
import { vedicFromChart } from './reading.ts'

type Graha = 'Sun' | 'Moon' | 'Mars' | 'Mercury' | 'Jupiter' | 'Venus' | 'Saturn' | 'Rahu' | 'Ketu'
const GRAHA_NAME: Record<Graha, Tr> = {
  Sun: { en: 'Sun (Surya)', th: 'อาทิตย์' }, Moon: { en: 'Moon (Chandra)', th: 'จันทร์' }, Mars: { en: 'Mars (Mangala)', th: 'อังคาร' },
  Mercury: { en: 'Mercury (Budha)', th: 'พุธ' }, Jupiter: { en: 'Jupiter (Guru)', th: 'พฤหัสบดี' }, Venus: { en: 'Venus (Shukra)', th: 'ศุกร์' },
  Saturn: { en: 'Saturn (Shani)', th: 'เสาร์' }, Rahu: { en: 'Rahu', th: 'ราหู' }, Ketu: { en: 'Ketu', th: 'เกตุ' },
}
const GRAHA_COLOURS: Record<Graha, Swatch[]> = {
  Sun: [sw('#e0822b', 'orange', 'ส้ม'), sw('#c8312b', 'copper red', 'แดงอิฐ')],
  Moon: [sw('#f4f1ea', 'white', 'ขาว'), sw('#b8bcc4', 'silver', 'เงิน')],
  Mars: [sw('#c8312b', 'red', 'แดง')],
  Mercury: [sw('#2f8a4f', 'green', 'เขียว')],
  Jupiter: [sw('#e8c547', 'yellow', 'เหลือง')],
  Venus: [sw('#f4f1ea', 'white', 'ขาว'), sw('#e9c8d4', 'pale pink', 'ชมพูอ่อน')],
  Saturn: [sw('#1d1d22', 'black', 'ดำ'), sw('#203a6b', 'dark blue', 'น้ำเงินเข้ม')],
  Rahu: [sw('#55565c', 'smoky grey', 'เทาควันบุหรี่')],
  Ketu: [sw('#8a7a68', 'grey-brown', 'น้ำตาลเทา')],
}
/** Numbers of the planets in Indian numerology (अंक ज्योतिष). */
const GRAHA_NUMBER: Record<Graha, number> = { Sun: 1, Moon: 2, Jupiter: 3, Rahu: 4, Mercury: 5, Venus: 6, Ketu: 7, Saturn: 8, Mars: 9 }
const SIGN_LORD: Graha[] = ['Mars', 'Venus', 'Mercury', 'Moon', 'Sun', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Saturn', 'Jupiter']

const grahaRow = (occasion: Tr, ps: Graha[], why: Tr, avoid = false): LuckRow => ({
  occasion,
  colours: ps.flatMap((p) => GRAHA_COLOURS[p]).filter((c, i, a) => a.findIndex((x) => x.hex === c.hex) === i),
  numbers: [...new Set(ps.map((p) => GRAHA_NUMBER[p]))],
  why,
  avoid,
})
/** A planet's English name inside a sentence: "the Moon (Chandra)". */
const inText = (p: Graha) => (p === 'Sun' || p === 'Moon' ? `the ${GRAHA_NAME[p].en}` : GRAHA_NAME[p].en)
const names = (ps: Graha[]) => ({ en: ps.map(inText).join(' and '), th: ps.map((p, i) => `${i ? 'ดาว' : ''}${GRAHA_NAME[p].th}`).join('และ') })

/** What each of the twelve houses stands for, in everyday words. */
const HOUSE_ABOUT: Tr[] = [
  { en: 'you yourself', th: 'ตัวคุณเอง' }, { en: 'savings', th: 'เงินเก็บ' }, { en: 'brothers and sisters', th: 'พี่น้อง' }, { en: 'home', th: 'บ้าน' },
  { en: 'children and learning', th: 'ลูกและการเรียน' }, { en: 'illness, debts and rivals', th: 'การเจ็บป่วย หนี้ และคู่แข่ง' }, { en: 'marriage and partners', th: 'คู่ชีวิตและหุ้นส่วน' }, { en: 'sudden trouble', th: 'เหตุไม่คาดคิด' },
  { en: 'luck and teachers', th: 'โชคและครูอาจารย์' }, { en: 'work', th: 'การงาน' }, { en: 'income and friends', th: 'รายได้และเพื่อน' }, { en: 'spending', th: 'รายจ่าย' },
]
/** "work, and luck and teachers (your 9th and 10th houses)" */
const about = (hs: number[]): Tr => ({
  en: `${hs.map((h) => HOUSE_ABOUT[h - 1].en).join(', and ')} (your ${ordinals(hs)} house${hs.length > 1 ? 's' : ''})`,
  th: `${hs.map((h) => `เรื่อง${HOUSE_ABOUT[h - 1].th}`).join(' และ')} (ภพที่ ${hs.join(' และ ')} ของคุณ)`,
})
const ordinals = (hs: number[]) => hs.map((h) => `${h}${h === 1 ? 'st' : h === 2 ? 'nd' : h === 3 ? 'rd' : 'th'}`).join(' and ')
const shortEn = (p: Graha) => inText(p).replace(/ \(.*\)$/, '')
const colourNames = (cs: Swatch[]): Tr => ({ en: cs.map((c) => c.name.en).join(' and '), th: cs.map((c) => `สี${c.name.th}`).join('และ') })

/** The matters a planet's colour may be worn for although it also rules a house to avoid. */
const MATTERS: { houses: number[]; name: Tr }[] = [
  { houses: [2, 11], name: { en: 'money', th: 'การเงิน' } },
  { houses: [10], name: { en: 'work', th: 'การงาน' } },
  { houses: [7], name: { en: 'love', th: 'ความรัก' } },
]

/**
 * What a planet is to a person, by the houses it rules from their lagna (0 Aries). `good`: lord of
 * the 1st, 5th or 9th. `avoid`: lord of the 6th, 8th or 12th and of nothing helpful. `only`: lord of
 * one of those and of a money, work or love house too (Venus stands for love in every chart), so
 * its colour is for `matters` alone. `plain`: the rest. The lifelong colours and Today both use it.
 */
export function vedicRole(p: Graha, firstSign: number): { role: 'good' | 'avoid' | 'only' | 'plain'; houses: number[]; matters: Tr[]; hard: number[] } {
  const houses = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter((h) => SIGN_LORD[(firstSign + h - 1) % 12] === p)
  const hard = houses.filter((h) => h === 6 || h === 8 || h === 12)
  const matters = MATTERS.filter((m) => m.houses.some((h) => houses.includes(h)) || (p === 'Venus' && m.houses[0] === 7)).map((m) => m.name)
  const role = houses.some((h) => h === 1 || h === 5 || h === 9) ? 'good' : !hard.length ? 'plain' : matters.length ? 'only' : 'avoid'
  return { role, houses, matters, hard }
}

/** "Keep yellow for money matters": said beside a colour that is lucky for one thing and not for every day. */
function onlyNote(ps: Graha[], firstSign: number): Tr {
  // White is Venus's and the Moon's: if the Moon makes it an everyday colour, Venus can't narrow it.
  const everyday = new Set((Object.keys(GRAHA_COLOURS) as Graha[]).filter((p) => vedicRole(p, firstSign).role === 'good').flatMap((p) => GRAHA_COLOURS[p].map((c) => c.hex)))
  const two = ps.map((p) => ({ p, r: vedicRole(p, firstSign), cs: GRAHA_COLOURS[p].filter((c) => !everyday.has(c.hex)) })).filter((x) => x.r.role === 'only' && x.cs.length)
  return {
    en: two.map(({ p, r, cs }) => `. Keep ${colourNames(cs).en} for ${r.matters.map((m) => m.en).join(' or ')} only, not every day, because ${shortEn(p)} also stands for ${about(r.hard).en}`).join(''),
    th: two.map(({ p, r, cs }) => ` ใช้${colourNames(cs).th}เฉพาะเรื่อง${r.matters.map((m) => m.th).join('หรือ')} ไม่ใช่ทุกวัน เพราะดาว${GRAHA_NAME[p].th}คุม${about(r.hard).th} ด้วย`).join(''),
  }
}

/**
 * Colours of the house lords, the way Hindu astrologers choose a person’s
 * colours and stones: the lagna lord for all-round luck, the 10th lord for
 * work, the 2nd and 11th lords for money, the 7th lord for marriage; lords
 * of the 6th, 8th and 12th (unless they also help) are avoided. A lord with both
 * roles is kept for its one matter and said to be so, never shown as lucky and to avoid at once.
 * `firstSign` is the lagna’s sign (0 Aries), or the Moon’s when the time is unknown.
 */
export function vedicLuck(firstSign: number, lagnaKnown: boolean): ArtLuck {
  const lord = (h: number) => SIGN_LORD[(firstSign + h - 1) % 12]
  const l1 = lord(1)
  const money = [...new Set([lord(2), lord(11)])]
  const love = [...new Set([lord(7), 'Venus' as Graha])]
  const bad = [...new Set([lord(6), lord(8), lord(12)])].filter((p) => vedicRole(p, firstSign).role === 'avoid')
  const [money2, work, love7] = [onlyNote(money, firstSign), onlyNote([lord(10)], firstSign), onlyNote(love, firstSign)]
  const rows: LuckRow[] = [
    grahaRow({ en: 'Every day, all-round luck', th: 'ทุกวัน เสริมดวงทั่วไป' }, [l1], { en: `the colour of ${inText(l1)}, your own planet`, th: `สีของดาว${GRAHA_NAME[l1].th} ซึ่งเป็นดาวประจำตัวคุณ` }),
    grahaRow({ en: 'Luck and blessings', th: 'โชคและบุญบารมี' }, [...new Set([lord(5), lord(9)])], { en: `from ${names([...new Set([lord(5), lord(9)])]).en}, which bring${lord(5) === lord(9) ? 's' : ''} you luck (5th and 9th houses)`, th: `สีของดาว${names([...new Set([lord(5), lord(9)])]).th} ซึ่งดูแลเรื่องโชคของคุณ (ภพที่ 5 และ 9)` }),
    grahaRow({ en: 'Work and career', th: 'การงานและอาชีพ' }, [lord(10)], { en: `from ${inText(lord(10))}, your planet for work (10th house)${work.en}`, th: `สีของดาว${GRAHA_NAME[lord(10)].th} ซึ่งดูแลเรื่องงานของคุณ (ภพที่ 10)${work.th}` }),
    grahaRow({ en: 'Money', th: 'การเงิน' }, money, { en: `from ${names(money).en}, your planet${money.length > 1 ? 's' : ''} for money (2nd and 11th houses)${money2.en}`, th: `สีของดาว${names(money).th} ซึ่งดูแลเรื่องเงินของคุณ (ภพที่ 2 และ 11)${money2.th}` }),
    grahaRow({ en: 'Love and marriage', th: 'ความรักและการแต่งงาน' }, love, {
      en: `${lord(7) === 'Venus' ? 'from Venus (Shukra), your planet for marriage (7th house)' : `from ${inText(lord(7))}, your planet for marriage (7th house), and Venus, the planet of love for everyone`}${love7.en}`,
      th: `${lord(7) === 'Venus' ? 'สีของดาวศุกร์ ซึ่งดูแลเรื่องคู่ของคุณ (ภพที่ 7)' : `สีของดาว${GRAHA_NAME[lord(7)].th} ซึ่งดูแลเรื่องคู่ของคุณ (ภพที่ 7) และดาวศุกร์ ซึ่งเป็นดาวความรักของทุกคน`}${love7.th}`,
    }),
  ]
  // White belongs to both the Moon and Venus: a colour already offered above is never on this list too.
  const used = new Set(rows.flatMap((x) => x.colours.map((c) => c.hex)))
  const avoid = grahaRow({ en: 'Avoid', th: 'ไม่ควรใช้' }, bad, { en: `from ${names(bad).en}, your planet${bad.length > 1 ? 's' : ''} for illness, trouble or loss (6th, 8th or 12th house)`, th: `สีของดาว${names(bad).th} ซึ่งดูแลเรื่องเจ็บป่วย เรื่องไม่คาดคิด หรือรายจ่ายของคุณ (ภพที่ 6 8 หรือ 12)` }, true)
  avoid.colours = avoid.colours.filter((c) => !used.has(c.hex))
  if (avoid.colours.length) rows.push(avoid)
  return {
    art: 'vedic',
    title: { en: 'Indian planet colours', th: 'สีตามดาวแบบอินเดีย' },
    basis: lagnaKnown
      ? { en: 'In an Indian chart a planet looks after each part of your life, and you wear that planet’s colour for it. The numbers are the planets’ numbers in Indian numerology.', th: 'ในดวงอินเดีย แต่ละเรื่องในชีวิตมีดาวดวงหนึ่งดูแล อยากให้เรื่องไหนดีก็ใส่สีของดาวดวงนั้น ส่วนเลขคือเลขประจำดาวในเลขศาสตร์อินเดีย' }
      : { en: 'In an Indian chart a planet looks after each part of your life, and you wear that planet’s colour for it. Your birth time isn’t known, so this is worked out from your Moon sign and may change if you add it. The numbers are the planets’ numbers in Indian numerology.', th: 'ในดวงอินเดีย แต่ละเรื่องในชีวิตมีดาวดวงหนึ่งดูแล อยากให้เรื่องไหนดีก็ใส่สีของดาวดวงนั้น คุณยังไม่ได้ใส่เวลาเกิด จึงคิดจากราศีที่ดวงจันทร์อยู่ ถ้าใส่เวลาเกิดแล้วสีอาจเปลี่ยน ส่วนเลขคือเลขประจำดาวในเลขศาสตร์อินเดีย' },
    rows,
  }
}

/** Hindu colour of the day: the weekday lord’s colour (0 Sunday). */
function vedicDayLuck(weekday: number): ArtLuck {
  const p: Graha = (['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn'] as Graha[])[weekday]
  return {
    art: 'vedic',
    title: { en: 'Indian colour of the day', th: 'สีประจำวันแบบอินเดีย' },
    basis: { en: `Each day of the week belongs to a planet. Today is the day of ${inText(p)}.`, th: `แต่ละวันมีดาวประจำวัน วันนี้เป็นวันของดาว${GRAHA_NAME[p].th}` },
    rows: [grahaRow({ en: 'Wear today, for any purpose', th: 'ควรใส่วันนี้ ใช้ได้ทุกเรื่อง' }, [p], { en: `the colour of ${inText(p)}, today's planet`, th: `สีของดาว${GRAHA_NAME[p].th} ดาวประจำวันนี้` })],
  }
}

/**
 * Today's Hindu colour for one person: the weekday's planet judged by the houses it rules in their
 * chart, by the same rule as the lifelong list (vedicRole). Lord of the 1st, 5th or 9th: wear it.
 * To avoid: leave it and wear the lagna lord instead. Good for one matter only: say which, and wear
 * the lagna lord for everything else. Anything else: the lagna lord's colour, with the day's also fine.
 */
function vedicPersonDayLuck(weekday: number, firstSign: number, lagnaKnown: boolean): ArtLuck {
  const p: Graha = (['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn'] as Graha[])[weekday]
  const lord = (h: number) => SIGN_LORD[(firstSign + h - 1) % 12]
  const l1 = lord(1)
  const { role, houses, matters, hard } = vedicRole(p, firstSign)
  const good = role === 'good'
  const bad = role === 'avoid'
  const only = role === 'only'
  const matter: Tr = { en: matters.map((m) => m.en).join(' or '), th: matters.map((m) => m.th).join('หรือ') }
  const lucky = houses.filter((h) => h === 1 || h === 5 || h === 9)
  const ruled: Tr = houses.length
    ? good
      ? { en: `is one of your lucky planets: it stands for ${about(lucky).en}`, th: `เป็นดาวดีของคุณ คุม${about(lucky).th}` }
      : { en: `stands for ${about(houses).en}`, th: `คุม${about(houses).th}` }
    : { en: 'stands for no one part of your life', th: 'ไม่ได้คุมเรื่องไหนของคุณเป็นพิเศษ' }
  const rows: LuckRow[] = [
    good
      ? grahaRow({ en: 'Wear today', th: 'ควรใส่วันนี้' }, [p], { en: `the colour of ${inText(p)}, today's planet`, th: `สีของดาว${GRAHA_NAME[p].th} ดาวประจำวันนี้` })
      : grahaRow({ en: 'Wear today', th: 'ควรใส่วันนี้' }, [l1], { en: `the colour of ${inText(l1)}, your own planet`, th: `สีของดาว${GRAHA_NAME[l1].th} ซึ่งเป็นดาวประจำตัวคุณ` }),
  ]
  if (bad) rows.push(grahaRow({ en: 'Leave aside today', th: 'วันนี้ไม่ควรใช้' }, [p], { en: `the colour of ${inText(p)}, today's planet, which does not suit you`, th: `สีของดาว${GRAHA_NAME[p].th} ดาวประจำวันนี้ ซึ่งไม่เข้ากับคุณ` }, true))
  if (only)
    rows.push(
      grahaRow({ en: `Only for ${matter.en} today`, th: `วันนี้ใช้เฉพาะเรื่อง${matter.th}` }, [p], {
        en: `the colour of ${inText(p)}, today's planet. It also stands for ${about(hard).en}, so keep it for this only`,
        th: `สีของดาว${GRAHA_NAME[p].th} ดาวประจำวันนี้ แต่ดาวนี้คุม${about(hard).th} ด้วย จึงควรใช้เฉพาะเรื่องนี้`,
      }),
    )
  const pn = { en: shortEn(p), th: GRAHA_NAME[p].th }
  const ln = { en: shortEn(l1), th: GRAHA_NAME[l1].th }
  return {
    art: 'vedic',
    title: { en: 'Indian colour for you today', th: 'สีตามดาวแบบอินเดียของคุณวันนี้' },
    lead: good
      ? { en: `Today's planet, ${pn.en}, is on your side. Wear its colour.`, th: `ดาวประจำวันนี้คือดาว${pn.th} ซึ่งช่วยคุณ ใส่สีของดาวนี้ได้เลย` }
      : bad
        ? { en: `Today's planet, ${pn.en}, does not suit you. Wear the colour of ${ln.en} instead, and leave ${pn.en}'s colour aside.`, th: `ดาวประจำวันนี้คือดาว${pn.th} ซึ่งไม่เข้ากับคุณ ใส่สีของดาว${ln.th}แทน และงดสีของดาว${pn.th}ไว้ก่อน` }
        : only
          ? { en: `Today's planet, ${pn.en}, helps you with ${matter.en} and nothing else. Wear its colour for that, and the colour of ${ln.en} for everything else.`, th: `ดาวประจำวันนี้คือดาว${pn.th} ช่วยคุณเฉพาะเรื่อง${matter.th} จะทำเรื่องนั้นก็ใส่สีของดาวนี้ เรื่องอื่นใส่สีของดาว${ln.th}` }
          : { en: `Today's planet, ${pn.en}, is neither good nor bad for you, so wear the colour of your own planet, ${ln.en}.`, th: `ดาวประจำวันนี้คือดาว${pn.th} ไม่ดีไม่ร้ายกับคุณ จึงใส่สีของดาวประจำตัวคุณ คือดาว${ln.th}` },
    basis: {
      en: `Today is the day of ${inText(p)}. In your Indian chart this planet ${ruled.en}, so ${good ? 'the day is on your side' : bad ? 'its colour does not suit you today' : only ? `its colour is for ${matter.en} only` : 'it is neither good nor bad for you'}.${lagnaKnown ? '' : ' Your birth time isn’t known, so this is worked out from your Moon sign.'}`,
      th: `วันนี้เป็นวันของดาว${GRAHA_NAME[p].th} ในดวงอินเดียของคุณ ดาวนี้${ruled.th} ${good ? 'วันนี้ดาวจึงช่วยคุณ' : bad ? 'สีของดาวนี้จึงไม่เหมาะกับคุณวันนี้' : only ? `สีของดาวนี้จึงใช้เฉพาะเรื่อง${matter.th}` : 'จึงไม่ดีไม่ร้ายกับคุณ'}${lagnaKnown ? '' : ' (ไม่รู้เวลาเกิด จึงคิดจากราศีจันทร์ของคุณ)'}`,
    },
    rows,
  }
}

// ---------- For a person and for a day (the registry's lucky slot) ----------

export function vedicPerson(p: GdPerson): ArtLuck | null {
  const v = safe(() => vedicFromChart(p.chart))
  return v ? vedicLuck(v.lagnaKnown ? v.lagna.sign : v.grahas[1].sign, v.lagnaKnown) : null
}

const vedicCache = new WeakMap<ChartResult, { firstSign: number; lagnaKnown: boolean } | null>()
function vedicStart(chart: ChartResult) {
  if (!vedicCache.has(chart)) {
    const v = safe(() => vedicFromChart(chart))
    vedicCache.set(chart, v ? { firstSign: v.lagnaKnown ? v.lagna.sign : v.grahas[1].sign, lagnaKnown: v.lagnaKnown } : null)
  }
  return vedicCache.get(chart)!
}

export function vedicLuckDay(_date: YMD, weekday: number, person: GdPerson | null): ArtLuck {
  const v = person ? vedicStart(person.chart) : null
  return v ? vedicPersonDayLuck(weekday, v.firstSign, v.lagnaKnown) : vedicDayLuck(weekday)
}
