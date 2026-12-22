// Korean Saju's lucky colours, numbers and direction (개운법, ROADMAP J89, rule 8 of
// docs/world-2026/core/korean.md): from the element that helps the person most (용신) and the one that
// helps it (희신), for life and for a day (the two signs of the day's pillar). The colours are the five
// elements' own, shared with Bazi; what differs is which element each art says helps.
import type { GdPerson } from '../../calendar/gooddays/person.ts'
import { BRANCH_INFO, STEM_INFO, type Element } from '../../core/ganzhi/index.ts'
import type { YMD } from '../../core/time/index.ts'
import type { Tr } from '../../i18n/lang.ts'
import type { ArtLuck, LuckRow } from '../../lucky/lucky.ts'
import { ELEMENT_COLOURS, ELEMENT_NAME } from '../bazi/lucky.ts'
import { dayPillar } from './almanac.ts'
import type { SajuChart } from './chart.types.ts'
import { gzKo } from './korean.ts'
import { chartOf } from './yearAhead.ts'

const NUMBERS: Record<Element, number[]> = { Wood: [3, 8], Fire: [2, 7], Earth: [5, 10], Metal: [4, 9], Water: [1, 6] }
const DIRECTION: Record<Element, Tr> = {
  Wood: { en: 'east', th: 'ทิศตะวันออก' },
  Fire: { en: 'south', th: 'ทิศใต้' },
  Earth: { en: 'the centre, north-east and south-west', th: 'ตรงกลาง ทิศตะวันออกเฉียงเหนือ และทิศตะวันตกเฉียงใต้' },
  Metal: { en: 'west', th: 'ทิศตะวันตก' },
  Water: { en: 'north', th: 'ทิศเหนือ' },
}
const N = ELEMENT_NAME
const row = (occasion: Tr, e: Element, why: Tr, avoid = false): LuckRow => ({ occasion, colours: ELEMENT_COLOURS[e], numbers: NUMBERS[e], why, ...(avoid ? { avoid } : {}) })

/** Why this card and the Chinese one can name different elements for the same person. */
function differs(c: SajuChart): Tr {
  if (c.yongsin.method === '조후') {
    const cold = c.yongsin.yongsin === 'Fire'
    return {
      en: `The Chinese card may name other colours. You were born in a ${cold ? 'cold' : 'hot'} month with hardly any ${N[c.yongsin.yongsin].en.toLowerCase()} in your chart, and the Korean reading puts that right first.`,
      th: `สีของฝั่งจีนอาจไม่ตรงกับตรงนี้ เพราะคุณเกิดในเดือนที่${cold ? 'หนาว' : 'ร้อน'}และในดวงแทบไม่มีธาตุ${N[c.yongsin.yongsin].th} ตำราเกาหลีจึงเติมธาตุนี้ก่อน`,
    }
  }
  return {
    en: 'The Chinese card may name other colours. The two arts count the birth hour and weigh the chart in their own ways.',
    th: 'สีของฝั่งจีนอาจไม่ตรงกับตรงนี้ เพราะสองศาสตร์นับยามเกิดและชั่งน้ำหนักธาตุในดวงคนละแบบ',
  }
}

function sajuPerson(p: GdPerson): ArtLuck {
  const c = chartOf(p)
  const { yongsin: best, huisin: next, gisin: worst } = c.yongsin
  return {
    art: 'saju',
    title: { en: 'Korean lucky colours', th: 'สีมงคลแบบเกาหลี' },
    term: '개운법',
    basis: {
      en: `${N[best].en} is the element that helps you most, and ${N[next].en} comes next. Each has its colours, two numbers and a side of the compass: yours are ${DIRECTION[best].en}, then ${DIRECTION[next].en}.`,
      th: `ธาตุ${N[best].th}ช่วยคุณมากที่สุด รองลงมาคือธาตุ${N[next].th} แต่ละธาตุมีสี เลขสองตัว และทิศของตัวเอง ทิศของคุณคือ${DIRECTION[best].th} รองลงมาคือ${DIRECTION[next].th}`,
    },
    rows: [
      row({ en: 'Every day, first choice', th: 'ทุกวัน เลือกสีนี้ก่อน' }, best, { en: `the colours of ${N[best].en}, which helps you most (용신)`, th: `สีของธาตุ${N[best].th}ซึ่งช่วยคุณมากที่สุด (용신)` }),
      row({ en: 'Every day, second choice', th: 'ทุกวัน ตัวเลือกรอง' }, next, { en: `the colours of ${N[next].en}, which helps ${N[best].en} (희신)`, th: `สีของธาตุ${N[next].th}ซึ่งช่วยหนุนธาตุ${N[best].th} (희신)` }),
      row({ en: 'Go easy on', th: 'ไม่ควรใช้มาก' }, worst, { en: `${N[worst].en} works against the element that helps you (기신)`, th: `ธาตุ${N[worst].th}ไปขัดกับธาตุที่ช่วยคุณ (기신)` }, true),
    ],
    ...(p.strength.favourable[0] === best ? {} : { note: differs(c) }),
  }
}

/** For a day: wear the one of your two that the day doesn't already bring. */
function sajuDay(date: YMD, _weekday: number, p: GdPerson | null): ArtLuck | null {
  if (!p) return null
  const { yongsin: best, huisin: next, gisin: worst } = chartOf(p).yongsin
  const { stem, branch } = dayPillar(date.year, date.month, date.day)
  const brings = new Set<Element>([STEM_INFO[stem].element, BRANCH_INFO[branch].element])
  const [a, b] = [brings.has(best), brings.has(next)]
  const wear = a && !b ? next : best
  const bad = brings.has(worst)
  const lead: Tr = a && b
    ? { en: `Today brings both elements that help you, ${N[best].en} and ${N[next].en}. Any of their colours will do.`, th: `วันนี้มีธาตุที่ช่วยคุณครบทั้งสอง คือธาตุ${N[best].th}และธาตุ${N[next].th} ใส่สีของธาตุไหนก็ได้` }
    : a
      ? { en: `Today already brings ${N[best].en}, which helps you most. Add ${N[next].en} with what you wear.`, th: `วันนี้มีธาตุ${N[best].th}ซึ่งช่วยคุณมากที่สุดอยู่แล้ว ใส่สีของธาตุ${N[next].th}เพิ่มเข้าไป` }
      : b
        ? { en: `Today already brings ${N[next].en}. Add ${N[best].en}, which helps you most, with what you wear.`, th: `วันนี้มีธาตุ${N[next].th}อยู่แล้ว ใส่สีของธาตุ${N[best].th}ซึ่งช่วยคุณมากที่สุดเพิ่มเข้าไป` }
        : { en: `Today brings neither of the elements that help you, so bring ${N[best].en} yourself with what you wear.`, th: `วันนี้ไม่มีธาตุที่ช่วยคุณ ใส่สีของธาตุ${N[best].th}ช่วยได้` }
  return {
    art: 'saju',
    title: { en: 'Korean colour for today', th: 'สีแบบเกาหลีวันนี้' },
    term: '일진',
    lead,
    basis: {
      en: `The Korean calendar gives every day two signs, each with its element. Today is ${gzKo(stem, branch)}: ${[...brings].map((e) => N[e].en).join(' and ')}. The app compares them with the elements that help you in your Saju chart.`,
      th: `ปฏิทินเกาหลีให้แต่ละวันมีอักษรสองตัว แต่ละตัวมีธาตุของตัวเอง วันนี้คือ ${gzKo(stem, branch)} ได้ธาตุ${[...brings].map((e) => N[e].th).join('และธาตุ')} แอปเทียบกับธาตุที่ช่วยคุณในดวงซาจู`,
    },
    rows: [
      row({ en: 'Wear today', th: 'ควรใส่วันนี้' }, wear, { en: `the colours of ${N[wear].en}`, th: `สีของธาตุ${N[wear].th}` }),
      ...(bad ? [row({ en: 'Go easy on today', th: 'วันนี้ไม่ควรใช้มาก' }, worst, { en: `the colours of ${N[worst].en}, which today already brings and which works against you`, th: `สีของธาตุ${N[worst].th} ซึ่งวันนี้มีอยู่แล้วและไม่เข้ากับคุณ` }, true)] : []),
    ],
  }
}

export const sajuLucky = { person: sajuPerson, day: sajuDay }
