// Thai astrology's lucky colours and numbers: the eight planets of ทักษา, for a person
// (from their birth weekday) and for a day (lucky/forPerson.ts gathers every art's).
import * as S from 'suriyayatra'
import type { GdPerson } from '../../calendar/gooddays/person.ts'
import type { Tr } from '../../i18n/lang.ts'
import type { YMD } from '../../core/time/index.ts'
import { sw, type ArtLuck, type LuckRow, type Swatch, type TableRow } from '../../lucky/lucky.ts'

/** The first letter in capitals, to start a sentence. */
const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1)

export type ThaiPlanet = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8

/** The colour of each weekday planet, as Thai almanacs give it. */
export const THAI_COLOUR: Record<ThaiPlanet, Swatch> = {
  1: sw('#c8312b', 'red', 'แดง'),
  2: sw('#e8c547', 'yellow', 'เหลือง'),
  3: sw('#e07fa8', 'pink', 'ชมพู'),
  4: sw('#2f8a4f', 'green', 'เขียว'),
  5: sw('#e0822b', 'orange', 'ส้ม'),
  6: sw('#5b9bd5', 'light blue', 'ฟ้า'),
  7: sw('#6b3fa0', 'purple', 'ม่วง'),
  8: sw('#55565c', 'grey', 'เทา'),
}
/**
 * The other colours each planet has, as hora.in.th/color and KTC's table print them (ROADMAP J79). On a day
 * when black belongs to a colour to avoid, the other planet that has black goes without it.
 */
const SHADES: Partial<Record<ThaiPlanet, Tr[]>> = {
  2: [{ en: 'cream', th: 'ครีม' }, { en: 'white', th: 'ขาว' }],
  3: [{ en: 'old rose', th: 'โอรส' }],
  5: [{ en: 'gold', th: 'ทอง' }],
  6: [{ en: 'blue', th: 'น้ำเงิน' }, { en: 'navy', th: 'กรมท่า' }],
  7: [{ en: 'black', th: 'ดำ' }],
  8: [{ en: 'brown', th: 'น้ำตาล' }, { en: 'black', th: 'ดำ' }],
}
/** A planet's colour with its shades. `bad`: the planets whose colours are to be avoided. */
function swatch(p: ThaiPlanet, bad: readonly ThaiPlanet[]): Swatch {
  const out = bad.includes(p) ? [] : bad.flatMap((b) => (SHADES[b] ?? []).map((x) => x.en))
  const left = (SHADES[p] ?? []).filter((x) => !out.includes(x.en))
  return left.length ? { ...THAI_COLOUR[p], shades: { en: left.map((x) => x.en).join(', '), th: left.map((x) => x.th).join(' ') } } : THAI_COLOUR[p]
}
const THAI_PLANET: Record<ThaiPlanet, Tr> = {
  1: { en: 'Sun', th: 'อาทิตย์' }, 2: { en: 'Moon', th: 'จันทร์' }, 3: { en: 'Mars', th: 'อังคาร' }, 4: { en: 'Mercury', th: 'พุธ' },
  5: { en: 'Jupiter', th: 'พฤหัสบดี' }, 6: { en: 'Venus', th: 'ศุกร์' }, 7: { en: 'Saturn', th: 'เสาร์' }, 8: { en: 'Rahu', th: 'ราหู' },
}

/** A planet's name inside a sentence: "the Sun", "Mars". */
const nameIn = (p: ThaiPlanet) => (p <= 2 ? `the ${THAI_PLANET[p].en}` : THAI_PLANET[p].en)
/** The birth day behind a planet, in everyday words (Rahu stands for Wednesday night). */
const BORN: Record<ThaiPlanet, Tr> = {
  1: { en: 'a Sunday', th: 'วันอาทิตย์' }, 2: { en: 'a Monday', th: 'วันจันทร์' }, 3: { en: 'a Tuesday', th: 'วันอังคาร' }, 4: { en: 'a Wednesday', th: 'วันพุธ' },
  5: { en: 'a Thursday', th: 'วันพฤหัสบดี' }, 6: { en: 'a Friday', th: 'วันศุกร์' }, 7: { en: 'a Saturday', th: 'วันเสาร์' }, 8: { en: 'a Wednesday night', th: 'คืนวันพุธ' },
}

/** The ทักษา places in the order the occasions are shown, with what each is worn for. */
const THAI_PLACES: { place: S.TaksaPlace; occasion: Tr }[] = [
  { place: 'เดช', occasion: { en: 'Work, authority and winning', th: 'การงาน อำนาจ และการแข่งขัน' } },
  { place: 'ศรี', occasion: { en: 'Money, luck and charm', th: 'การเงิน โชคลาภ และเสน่ห์' } },
  { place: 'มนตรี', occasion: { en: 'Help from elders and bosses', th: 'ผู้ใหญ่เมตตา มีคนคอยช่วย' } },
  { place: 'อายุ', occasion: { en: 'Health and long life', th: 'สุขภาพและอายุยืน' } },
  { place: 'บริวาร', occasion: { en: 'Family, partner and the people around you', th: 'ครอบครัว แฟนหรือคู่ชีวิต และคนรอบข้าง' } },
  { place: 'มูละ', occasion: { en: 'Property, savings and stability', th: 'ทรัพย์สิน เงินเก็บ และความมั่นคง' } },
  { place: 'อุตสาหะ', occasion: { en: 'Hard work and persistence', th: 'ความขยันและความอดทน' } },
  { place: 'กาลกิณี', occasion: { en: 'Avoid', th: 'สีที่ควรเลี่ยง' } },
]

/** The occasions in two or three words, for the table people pass round. */
const SHORT: Record<S.TaksaPlace, Tr> = {
  เดช: { en: 'Work and authority', th: 'งานและอำนาจ' },
  ศรี: { en: 'Money and charm', th: 'เงินและเสน่ห์' },
  มนตรี: { en: 'Help from seniors', th: 'ผู้ใหญ่เมตตา' },
  อายุ: { en: 'Health', th: 'สุขภาพ' },
  บริวาร: { en: 'Family and partner', th: 'ครอบครัวและแฟน' },
  มูละ: { en: 'Savings', th: 'เงินเก็บ' },
  อุตสาหะ: { en: 'Hard work', th: 'ความขยัน' },
  กาลกิณี: { en: 'Avoid', th: 'สีที่ควรเลี่ยง' },
}

type Taksa = Record<S.TaksaPlace, ThaiPlanet>
/** The day's colours, with the person's own beside them when there is one. */
function dayTable(dayPlanet: ThaiPlanet, birthPlanet?: ThaiPlanet): NonNullable<ArtLuck['table']> {
  const day = S.taksa(dayPlanet) as Taksa
  const mine = birthPlanet && (S.taksa(birthPlanet) as Taksa)
  const [dayBad, myBad] = [day['กาลกิณี'], mine?.['กาลกิณี']]
  const rows = THAI_PLACES.map(({ place }): TableRow => {
    const avoid = place === 'กาลกิณี'
    return {
      occasion: SHORT[place],
      day: swatch(day[place], [dayBad]),
      ...(mine && { mine: swatch(mine[place], [mine['กาลกิณี'], dayBad]) }),
      ...(!avoid && day[place] === myBad && { skipDay: true }),
      ...(!avoid && mine?.[place] === dayBad && { skipMine: true }),
      ...(avoid && { avoid }),
    }
  })
  if (!myBad) return { rows }
  if (dayPlanet === birthPlanet) return { rows, says: { en: 'You were born on this weekday, so today everyone’s colours are the same as yours.', th: `คุณเกิด${BORN[birthPlanet].th}เหมือนวันนี้ สีทั้งสองช่องเลยเหมือนกัน` } }
  const c = THAI_COLOUR[myBad].name
  return { rows, says: { en: `${cap(c.en)} is a lucky colour for everyone today, but not for you. Choose another one.`, th: `สี${c.th}เป็นสีมงคลของวันนี้ แต่ไม่ถูกโฉลกกับคุณ เลือกสีอื่นดีกว่า` } }
}
/** Why another list can differ, and which day to go by. */
const TABLE_NOTE: Tr = {
  en: 'Clothes go by the day you wear them. A car, wallet or phone goes by its owner’s birth day. Some pages share a list that one astrologer makes afresh each year, and lists also differ on which colour is for work, so theirs may not match this one.',
  th: 'เสื้อผ้าให้ดูสีของวันที่ใส่ ส่วนรถ กระเป๋าสตางค์ และมือถือ ให้ดูสีตามวันเกิดเจ้าของ ตารางของบางเพจเป็นของหมอดูแต่ละคนที่ทำใหม่ทุกปี และแต่ละที่เลือกสีเรื่องงานไม่เหมือนกัน เลยอาจไม่ตรงกับตารางนี้',
}

/** `mine`: counted from the person's birth day, not from the day's own planet. */
function thaiRows(from: ThaiPlanet, mine: boolean): LuckRow[] {
  const t = S.taksa(from) as Record<S.TaksaPlace, ThaiPlanet>
  return THAI_PLACES.map(({ place, occasion }) => {
    const p = t[place]
    return {
      occasion,
      term: place,
      colours: [swatch(p, [t['กาลกิณี']])],
      numbers: [p],
      why:
        place === 'กาลกิณี'
          ? mine
            ? { en: `the colour of ${nameIn(p)}, which is unlucky for people born on your day`, th: `สีของดาว${THAI_PLANET[p].th} ซึ่งไม่ถูกโฉลกกับคนเกิดวันเดียวกับคุณ` }
            : { en: `the colour of ${nameIn(p)}, the unlucky planet today`, th: `สีของดาว${THAI_PLANET[p].th} ซึ่งไม่ถูกโฉลกกับวันนี้` }
          : mine
            ? { en: `the colour of ${nameIn(p)}, your planet for this`, th: `สีของดาว${THAI_PLANET[p].th} ซึ่งดูแลเรื่องนี้ให้คุณ` }
            : { en: `the colour of ${nameIn(p)}, the planet for this today`, th: `สีของดาว${THAI_PLANET[p].th} ซึ่งดูแลเรื่องนี้วันนี้` },
      avoid: place === 'กาลกิณี',
    }
  })
}

/** Lucky colours for a person from their birth weekday (Wednesday night is Rahu, 8). */
export function thaiPersonLuck(birthPlanet: ThaiPlanet): ArtLuck {
  return {
    art: 'thai',
    title: { en: 'Thai lucky colours', th: 'สีมงคลแบบไทย' },
    term: 'ทักษา',
    basis: {
      en: `You were born on ${BORN[birthPlanet].en}. In Thai astrology, your birth day decides which planet looks after each part of your life. That planet’s colour and number are your lucky ones for it.`,
      th: `คุณเกิด${BORN[birthPlanet].th} ตำราไทยดูจากวันเกิดว่าดาวดวงไหนดูแลเรื่องไหนให้คุณ สีและเลขของดาวดวงนั้นจึงเป็นสีและเลขมงคลของเรื่องนั้น`,
    },
    rows: thaiRows(birthPlanet, true),
    note: {
      en: 'These hold every day of your life, so use them for things you keep, such as a car, a wallet or a phone. For the colour to wear on a given day, see the Today tab. It leaves out any colour that is unlucky that day.',
      th: 'ชุดนี้ใช้ได้ตลอดชีวิต เหมาะกับของที่ใช้นานๆ เช่น รถ กระเป๋าสตางค์ และมือถือ ส่วนสีเสื้อประจำแต่ละวัน ดูได้ที่หน้าวันนี้ ซึ่งตัดสีที่ไม่ถูกโฉลกกับวันนั้นออกให้แล้ว',
    },
  }
}

/** Today’s colours for everyone, counted from the day’s planet, plus the person’s own colour to avoid. */
export function thaiDayLuck(dayPlanet: ThaiPlanet, birthPlanet?: ThaiPlanet): ArtLuck {
  const rows = thaiRows(dayPlanet, false)
  if (birthPlanet) {
    const bad = (S.taksa(birthPlanet) as Record<S.TaksaPlace, ThaiPlanet>)['กาลกิณี']
    rows.push({
      occasion: { en: 'Your own colour to avoid, every day', th: 'สีที่คุณควรเลี่ยงทุกวัน' },
      term: 'กาลกิณี',
      colours: [swatch(bad, [bad])],
      numbers: [bad],
      why: { en: `because you were born on ${BORN[birthPlanet].en}`, th: `เพราะคุณเกิด${BORN[birthPlanet].th}` },
      avoid: true,
    })
  }
  return {
    art: 'thai',
    title: { en: 'Thai colours of the day', th: 'สีมงคลประจำวัน' },
    term: 'ทักษา',
    lead: {
      en: 'The colour to wear today for each kind of matter. Pick the row for what matters most to you today, and skip the colour to avoid.',
      th: 'สีที่ควรใส่วันนี้ แยกตามเรื่อง เลือกแถวของเรื่องที่สำคัญกับคุณที่สุดวันนี้ และเลี่ยงสีที่ไม่ถูกโฉลก',
    },
    basis: {
      en: `Every day of the week has its own planet. Today’s is ${nameIn(dayPlanet)}, and it decides the colour for each matter below. Thai newspapers print the same table.`,
      th: `แต่ละวันมีดาวประจำวัน วันนี้คือดาว${THAI_PLANET[dayPlanet].th} สีของแต่ละเรื่องจึงเริ่มนับจากดาวนี้ แบบเดียวกับตารางสีเสื้อมงคลที่ลงในหนังสือพิมพ์`,
    },
    rows,
    table: dayTable(dayPlanet, birthPlanet),
    note: TABLE_NOTE,
  }
}

/** What each ทักษา place means when today's planet lands on it in your own ทักษา. */
const PLACE_TODAY: Record<S.TaksaPlace, Tr> = {
  บริวาร: { en: 'a day for family, your partner and the people around you', th: 'วันนี้เด่นเรื่องครอบครัว แฟนหรือคู่ชีวิต และคนรอบข้าง' },
  อายุ: { en: 'a day to look after your health and energy', th: 'วันนี้เหมาะกับการดูแลสุขภาพ' },
  เดช: { en: 'a strong day for work, authority and winning', th: 'วันนี้เด่นเรื่องงาน อำนาจ และการแข่งขัน' },
  ศรี: { en: 'a lucky day for money and charm', th: 'วันนี้เด่นเรื่องเงิน โชคลาภ และเสน่ห์' },
  มูละ: { en: 'a day for property, savings and laying foundations', th: 'วันนี้เด่นเรื่องทรัพย์สิน เงินเก็บ และการสร้างฐานะ' },
  อุตสาหะ: { en: 'a day that rewards hard work', th: 'วันนี้ความขยันจะได้ผล' },
  มนตรี: { en: 'a day when elders and bosses are on your side', th: 'วันนี้ผู้ใหญ่และหัวหน้าเมตตา' },
  กาลกิณี: { en: 'your unlucky day: go carefully and put off big starts', th: 'วันนี้ไม่ถูกโฉลกกับคุณ (กาลกิณี) ทำอะไรให้ระวัง เรื่องใหญ่เลื่อนไปก่อน' },
}

/**
 * Today's colours for one person. The occasions come from the person's own ทักษา (counted from
 * their birth planet); today's planet says which place the day falls on for them; any colour that
 * is today's กาลกิณี (counted from the day's planet) or the person's own กาลกิณี is set aside.
 */
function thaiPersonDayLuck(dayPlanet: ThaiPlanet, birthPlanet: ThaiPlanet): ArtLuck {
  const mine = S.taksa(birthPlanet) as Record<S.TaksaPlace, ThaiPlanet>
  const todayBad = (S.taksa(dayPlanet) as Record<S.TaksaPlace, ThaiPlanet>)['กาลกิณี']
  const myBad = mine['กาลกิณี']
  const where = (Object.keys(mine) as S.TaksaPlace[]).find((k) => mine[k] === dayPlanet)!
  const rows: LuckRow[] = thaiRows(birthPlanet, true)
    .filter((r) => !r.avoid)
    .map((r) => ({ ...r, colours: [swatch(r.numbers![0] as ThaiPlanet, [myBad, todayBad])] }))
    .map((r) =>
      r.numbers![0] === todayBad
        ? { ...r, avoid: true, why: { en: `skip ${THAI_COLOUR[todayBad].name.en} today: it is usually yours for this, but it is unlucky today`, th: `วันนี้งดสี${THAI_COLOUR[todayBad].name.th}ไว้ก่อน ปกติใช้กับเรื่องนี้ได้ แต่สีนี้ไม่ถูกโฉลกกับวันนี้` } }
        : r,
    )
  rows.push({
    occasion: { en: 'Avoid today', th: 'สีที่ควรเลี่ยงวันนี้' },
    term: 'กาลกิณี',
    colours: [...new Map([myBad, todayBad].map((p) => [THAI_COLOUR[p].hex, swatch(p, [p])])).values()],
    numbers: [...new Set([myBad, todayBad])],
    why: {
      en: myBad === todayBad ? `${THAI_COLOUR[myBad].name.en} is unlucky for you every day, and for everyone today` : `${THAI_COLOUR[myBad].name.en} is unlucky for you every day; ${THAI_COLOUR[todayBad].name.en} is unlucky for everyone today`,
      th: myBad === todayBad ? `สี${THAI_COLOUR[myBad].name.th}ไม่ถูกโฉลกทั้งกับคุณและกับวันนี้` : `สี${THAI_COLOUR[myBad].name.th}ไม่ถูกโฉลกกับคุณทุกวัน ส่วนสี${THAI_COLOUR[todayBad].name.th}ไม่ถูกโฉลกเฉพาะวันนี้`,
    },
    avoid: true,
  })
  return {
    art: 'thai',
    title: { en: 'Thai colours for you today', th: 'สีมงคลแบบไทยของคุณวันนี้' },
    term: 'ทักษา',
    lead: {
      en: `${cap(PLACE_TODAY[where].en)}. Wear the colour for what you want help with today, and skip the colours marked to avoid.`,
      th: `${PLACE_TODAY[where].th} ใส่สีของเรื่องที่อยากให้ดีวันนี้ และเลี่ยงสีที่เขียนว่าควรเลี่ยง`,
    },
    basis: {
      en: `You were born on ${BORN[birthPlanet].en}. In Thai astrology, your birth day decides which planet, colour and number go with each part of your life. The table shows yours, and marks the colours that are unlucky today.`,
      th: `คุณเกิด${BORN[birthPlanet].th} ตำราไทยดูจากวันเกิดว่าดาว สี และเลขไหนเข้ากับเรื่องไหนของคุณ ตารางนี้เป็นของคุณเอง และบอกไว้ด้วยว่าสีไหนไม่ถูกโฉลกกับวันนี้`,
    },
    rows,
    table: dayTable(dayPlanet, birthPlanet),
    note: TABLE_NOTE,
  }
}

/** The registry's lucky rules: for a person, and for a day with or without a person chosen. */
export const thaiLucky = {
  person: (p: GdPerson): ArtLuck | null => (p.thaiPlanet ? thaiPersonLuck(p.thaiPlanet as ThaiPlanet) : null),
  day: (_date: YMD, weekday: number, person: GdPerson | null): ArtLuck =>
    person?.thaiPlanet ? thaiPersonDayLuck((weekday + 1) as ThaiPlanet, person.thaiPlanet as ThaiPlanet) : thaiDayLuck((weekday + 1) as ThaiPlanet),
}
