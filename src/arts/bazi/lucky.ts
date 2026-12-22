// Bazi's lucky colours and numbers: the five elements' colours and the 河圖 numbers, for a person
// (from the favourable elements and the Ten Gods) and for a day (the day stem's element against the
// person's chart), for the lucky colours card (src/lucky).
import { Solar } from 'lunar-typescript'
import type { GdPerson } from '../../calendar/gooddays/person.ts'
import { CONTROLS, GENERATES, STEM_INFO, splitGanZhi, type Element } from '../../core/ganzhi/index.ts'
import type { Tr } from '../../i18n/lang.ts'
import { generatedBy, sw, type ArtLuck, type LuckRow, type Swatch } from '../../lucky/lucky.ts'
import type { StrengthResult } from './strength.ts'
import type { YMD } from '../../core/time/index.ts'

// ---------- Chinese: the five elements ----------

export const ELEMENT_COLOURS: Record<Element, Swatch[]> = {
  Wood: [sw('#2f8a4f', 'green', 'เขียว'), sw('#2c7a7b', 'teal', 'เขียวอมฟ้า')],
  Fire: [sw('#c8312b', 'red', 'แดง'), sw('#e07fa8', 'pink', 'ชมพู'), sw('#6b3fa0', 'purple', 'ม่วง')],
  Earth: [sw('#d9b13b', 'yellow', 'เหลือง'), sw('#8a5a2b', 'brown', 'น้ำตาล'), sw('#d8c8a8', 'beige', 'ครีม')],
  Metal: [sw('#f4f1ea', 'white', 'ขาว'), sw('#c9a43b', 'gold', 'ทอง'), sw('#b8bcc4', 'silver', 'เงิน')],
  Water: [sw('#1d1d22', 'black', 'ดำ'), sw('#203a6b', 'navy blue', 'น้ำเงินเข้ม')],
}
/** The 河圖 (Yellow River Map) numbers of each element. */
const ELEMENT_NUMBERS: Record<Element, number[]> = { Water: [1, 6], Fire: [2, 7], Wood: [3, 8], Metal: [4, 9], Earth: [5, 0] }
export const ELEMENT_NAME: Record<Element, Tr> = {
  Wood: { en: 'Wood', th: 'ไม้' }, Fire: { en: 'Fire', th: 'ไฟ' }, Earth: { en: 'Earth', th: 'ดิน' }, Metal: { en: 'Metal', th: 'ทอง' }, Water: { en: 'Water', th: 'น้ำ' },
}
const controlledBy = (e: Element) => (Object.keys(CONTROLS) as Element[]).find((k) => CONTROLS[k] === e)!

const elRow = (occasion: Tr, el: Element, why: Tr, avoid = false): LuckRow => ({ occasion, colours: ELEMENT_COLOURS[el], numbers: ELEMENT_NUMBERS[el], why, avoid })

/** Lucky colours from the Bazi chart: favourable elements, and the element of each Ten God for its occasion. */
export function chineseLuck(dayMaster: Element, strength: StrengthResult, gender: 'male' | 'female'): ArtLuck {
  const fav = strength.favourable
  const unfav = strength.unfavourable
  const wealth = CONTROLS[dayMaster]
  const influence = controlledBy(dayMaster)
  const resource = generatedBy(dayMaster)
  const output = GENERATES[dayMaster]
  const best = fav[0]
  const strong = strength.label === 'Strong' || strength.label === 'Very strong'
  /** Why an element works against this chart, in the terms the strength call was made on. */
  const against = (el: Element): Tr => {
    const [n, own] = [ELEMENT_NAME[el], ELEMENT_NAME[dayMaster]]
    if (strong) {
      // The first element to avoid is what the chart has plenty of; the others feed it or are fed by it.
      const plenty = unfav[0]
      if (el === plenty || GENERATES[el] !== plenty) return { en: `You already have plenty of ${n.en}`, th: `ในดวงมีธาตุ${n.th}มากอยู่แล้ว` }
      return { en: `${n.en} feeds the ${ELEMENT_NAME[plenty].en} you already have plenty of`, th: `ธาตุ${n.th}ไปเพิ่มธาตุ${ELEMENT_NAME[plenty].th}ที่มีมากอยู่แล้ว` }
    }
    const light = { en: `your own element, ${own.en}, which is light in your chart`, th: `ธาตุ${own.th}ซึ่งเป็นธาตุประจำตัวของคุณและยังมีแรงน้อย` }
    if (el === output) return { en: `${n.en} draws strength out of ${light.en}`, th: `ธาตุ${n.th}ดึงแรงไปจาก${light.th}` }
    if (el === wealth) return { en: `Handling ${n.en} takes strength from ${light.en}`, th: `การคุมธาตุ${n.th}ต้องดึงแรงจาก${light.th}` }
    return { en: `${n.en} presses on ${light.en}`, th: `ธาตุ${n.th}กด${light.th}` }
  }
  /** An occasion's own element if it helps the chart; otherwise the chart's best element, which has to come first. */
  const occ = (occasion: Tr, el: Element, god: Tr) =>
    fav.includes(el)
      ? elRow(occasion, el, { en: `${ELEMENT_NAME[el].en} is your ${god.en}, and it helps your chart`, th: `ธาตุ${ELEMENT_NAME[el].th}คือ${god.th}ของคุณ และเป็นคุณกับดวง` })
      : elRow(occasion, best, {
          en: `your ${god.en} is ${ELEMENT_NAME[el].en}. ${against(el).en}, so use ${ELEMENT_NAME[best].en} instead`,
          th: `${god.th} ของคุณเป็นธาตุ${ELEMENT_NAME[el].th} ${against(el).th} จึงใช้ธาตุ${ELEMENT_NAME[best].th}แทน`,
        })
  const rows: LuckRow[] = [
    ...fav.slice(0, 2).map((el, i) =>
      elRow(i === 0 ? { en: 'Every day, all-round luck (用神)', th: 'ทุกวัน เสริมดวงโดยรวม (用神)' } : { en: 'Every day, second choice', th: 'ทุกวัน ตัวเลือกรอง' }, el, {
        en: `${ELEMENT_NAME[el].en} balances your ${strength.label.toLowerCase()} Day Master`,
        th: `ธาตุ${ELEMENT_NAME[el].th}ช่วยปรับสมดุลธาตุประจำตัวของคุณ`,
      }),
    ),
    occ({ en: 'Money and deals', th: 'การเงินและค้าขาย' }, wealth, { en: 'Wealth element (財)', th: 'ธาตุทรัพย์ (財)' }),
    occ({ en: 'Career, rank and exams of authority', th: 'การงาน ตำแหน่ง และการสอบ' }, influence, { en: 'Influence element (官)', th: 'ธาตุอำนาจ (官)' }),
    occ({ en: 'Study, support and health', th: 'การเรียน คนคอยช่วย และสุขภาพ' }, resource, { en: 'Resource element (印)', th: 'ธาตุอุปถัมภ์ (印)' }),
    occ({ en: 'Speaking, selling and creative work', th: 'การพูด การขาย และงานสร้างสรรค์' }, output, { en: 'Output element (食傷)', th: 'ธาตุแสดงออก (食傷)' }),
    occ(
      { en: 'Love and marriage', th: 'ความรักและการแต่งงาน' },
      gender === 'male' ? wealth : influence,
      gender === 'male' ? { en: 'spouse star, Wealth (財)', th: 'ดาวคู่ครอง คือธาตุทรัพย์ (財)' } : { en: 'spouse star, Influence (官)', th: 'ดาวคู่ครอง คือธาตุอำนาจ (官)' },
    ),
    ...unfav.slice(0, 1).map((el) =>
      elRow({ en: 'Avoid in large amounts', th: 'ไม่ควรใช้มาก' }, el, { en: `${ELEMENT_NAME[el].en} tips your chart further out of balance`, th: `ธาตุ${ELEMENT_NAME[el].th}ทำให้ดวงเสียสมดุลยิ่งขึ้น` }, true),
    ),
  ]
  return {
    art: 'bazi',
    title: { en: 'Chinese 五行 colours', th: 'สีตามธาตุจีน 五行' },
    basis: {
      en: `Your Day Master is ${ELEMENT_NAME[dayMaster].en}. Colours follow the five elements, and numbers the 河圖 pairs (Water 1 and 6, Fire 2 and 7, Wood 3 and 8, Metal 4 and 9, Earth 5 and 0).`,
      th: `ธาตุประจำตัวของคุณคือธาตุ${ELEMENT_NAME[dayMaster].th} สีเป็นไปตามห้าธาตุ ส่วนเลขเป็นไปตามคู่เลขในแผนภูมิ 河圖 (น้ำ 1 กับ 6 ไฟ 2 กับ 7 ไม้ 3 กับ 8 ทอง 4 กับ 9 ดิน 5 กับ 0)`,
    },
    rows,
    note: {
      en: 'The favourable elements come from a first reading of chart strength; a full Bazi reading may refine them. Korean Saju uses the same five elements.',
      th: 'ธาตุที่เป็นคุณมาจากการประเมินกำลังดวงเบื้องต้น ถ้าดูดวงจีนแบบเต็มอาจเปลี่ยนได้อีก ดวงเกาหลี (ซาจู) ใช้ห้าธาตุชุดเดียวกัน',
    },
  }
}

/** Today in the Chinese way: is the day’s element one the person needs? */
function chineseDayLuck(dayStemElement: Element, dayGanZhi: string, strength: StrengthResult): ArtLuck {
  const good = strength.favourable.includes(dayStemElement)
  const bad = strength.unfavourable.includes(dayStemElement)
  const best = strength.favourable[0]
  const el = ELEMENT_NAME[dayStemElement]
  return {
    art: 'bazi',
    title: { en: 'Chinese colour for today', th: 'สีตามธาตุจีนวันนี้' },
    term: '五行',
    lead: good
      ? { en: `Today's element is ${el.en}, and it suits you, so the day is on your side. Wear its colours.`, th: `ธาตุของวันนี้คือธาตุ${el.th} ซึ่งเข้ากับคุณ วันนี้จึงหนุนคุณ ใส่สีของธาตุนี้ได้เลย` }
      : bad
        ? {
            en: `Today's element is ${el.en}, and it works against you. Wear your own lucky colours to balance it, and go easy on the day's colours.`,
            th: `ธาตุของวันนี้คือธาตุ${el.th} ซึ่งไม่เข้ากับคุณ ใส่สีมงคลของคุณช่วยได้ และอย่าใส่สีของวันมากนัก`,
          }
        : { en: `Today's element is ${el.en}, neither good nor bad for you. Wear your own lucky colours.`, th: `ธาตุของวันนี้คือธาตุ${el.th} ไม่ดีไม่ร้ายกับคุณ ใส่สีมงคลของคุณเองได้เลย` },
    basis: {
      en: `Today in the Chinese calendar is ${dayGanZhi} (the day pillar, 日柱). Its first character, ${dayGanZhi.charAt(0)}, gives the day's element, which is weighed against the favourable elements (用神) of your Bazi chart.`,
      th: `วันนี้ในปฏิทินจีนคือวัน ${dayGanZhi} (เสาวัน 日柱) อักษรตัวแรก ${dayGanZhi.charAt(0)} บอกธาตุของวัน แล้วนำไปเทียบกับธาตุที่เป็นคุณ (用神) ในดวงปาจื้อของคุณ`,
    },
    rows: [
      elRow({ en: 'Wear today', th: 'ควรใส่วันนี้' }, good ? dayStemElement : best, good ? { en: 'goes with the day and with you', th: 'เข้ากับวันและเข้ากับคุณ' } : { en: 'your most helpful element', th: 'ธาตุที่เป็นคุณที่สุดของคุณ' }),
      ...(bad ? [elRow({ en: 'Go easy on today', th: 'วันนี้ไม่ควรใช้มาก' }, dayStemElement, { en: 'the day’s element, already strong today', th: 'เป็นธาตุของวันนี้ ซึ่งแรงอยู่แล้ว' }, true)] : []),
    ],
  }
}

// ---------- For a person ----------

export function baziPerson(p: GdPerson): ArtLuck {
  const dm = p.pillars.find((x) => x.key === 'day')!.stem
  const g = p.chart.input.gender === 'female' ? 'female' : 'male'
  return chineseLuck(STEM_INFO[dm].element, p.strength, g)
}

// ---------- For a day ----------
// With a person, every art is counted for them: their own ทักษา against today’s planet,
// today’s Chinese element against their chart, today’s Hindu planet against their houses,
// and their personal day number. With no one chosen, only the Thai and Hindu general
// colours of the day are given.

export function baziDay(date: YMD, _weekday: number, person: GdPerson | null): ArtLuck | null {
  if (!person) return null
  const gz = Solar.fromYmd(date.year, date.month, date.day).getLunar().getDayInGanZhi()
  return chineseDayLuck(STEM_INFO[splitGanZhi(gz).stem].element, gz, person.strength)
}
