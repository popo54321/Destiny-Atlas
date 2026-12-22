// Bazi's lucky colours and numbers: the five elements' colours and the 河圖 numbers, for a person
// (from the favourable elements and the Ten Gods) and for a day (the day stem's element against the
// person's chart), for the lucky colours card (src/lucky).
import { Solar } from 'lunar-typescript'
import type { GdPerson } from '../../calendar/gooddays/person.ts'
import { CONTROLS, GENERATES, STEM_INFO, splitGanZhi, type Element } from '../../core/ganzhi/index.ts'
import type { Tr } from '../../i18n/lang.ts'
import { generatedBy, sw, type ArtLuck, type LuckRow, type Swatch } from '../../lucky/lucky.ts'
import type { HelpResult } from './helping.ts'
import type { StrengthResult } from './strength.ts'
import { hourUnknown } from './notSure.ts'
import { NOT_SURE_EN } from './notSureWords.ts'
import { NOT_SURE_TH } from './notSureWords.th.ts'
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
export function chineseLuck(dayMaster: Element, strength: StrengthResult & Partial<Pick<HelpResult, 'chart' | 'climate' | 'other'>>, gender: 'male' | 'female'): ArtLuck {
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
    // A chart that follows can have an element that neither helps nor harms.
    if (!unfav.includes(el)) return { en: `${n.en} neither helps nor harms you`, th: `ธาตุ${n.th}ไม่ช่วยและไม่ขวางคุณ` }
    if (strength.chart === 'follow' || strength.chart === 'self') return { en: `${n.en} pulls against the way your whole chart leans`, th: `ธาตุ${n.th}สวนทางกับทั้งดวงของคุณ` }
    if (strong) {
      // The first element to avoid is what the chart has plenty of; the others feed it or are fed by it.
      const plenty = unfav[0]
      if (el === plenty || GENERATES[el] !== plenty) return { en: `You already have plenty of ${n.en}`, th: `ในดวงมีธาตุ${n.th}มากอยู่แล้ว` }
      return { en: `${n.en} feeds the ${ELEMENT_NAME[plenty].en} you already have plenty of`, th: `ธาตุ${n.th}ไปเพิ่มธาตุ${ELEMENT_NAME[plenty].th}ที่มีมากอยู่แล้ว` }
    }
    const light = { en: `your own element, ${own.en}, which is already weak in your chart`, th: `ธาตุ${own.th}ซึ่งเป็นธาตุประจำตัวของคุณและยังมีแรงน้อย` }
    if (el === output) return { en: `${n.en} draws strength out of ${light.en}`, th: `ธาตุ${n.th}ดึงแรงไปจาก${light.th}` }
    if (el === wealth) return { en: `Handling ${n.en} takes strength from ${light.en}`, th: `การคุมธาตุ${n.th}ต้องดึงแรงจาก${light.th}` }
    return { en: `${n.en} presses on ${light.en}`, th: `ธาตุ${n.th}กด${light.th}` }
  }
  /** Why the first element comes first, when the season put it there. */
  const warm = strength.climate?.state === 'first' ? strength.climate : null
  const bestWhy: Tr = warm
    ? warm.season === 'cold'
      ? { en: 'You were born in the cold of winter by the Chinese calendar, so Fire, which warms you, helps you most', th: 'ตามปฏิทินจีนคุณเกิดหน้าหนาว ธาตุไฟให้ความอุ่น จึงช่วยคุณมากที่สุด' }
      : { en: 'You were born in the heat of summer by the Chinese calendar, so Water, which cools you, helps you most', th: 'ตามปฏิทินจีนคุณเกิดหน้าร้อน ธาตุน้ำให้ความเย็น จึงช่วยคุณมากที่สุด' }
    : { en: `${ELEMENT_NAME[best].en} is the element that helps you most`, th: `ธาตุ${ELEMENT_NAME[best].th}ช่วยคุณมากที่สุด` }
  /** The colours of the other way to read a chart that can be read in two, said in the note so that no list takes them for the person's own. */
  const other = strength.other?.favourable.slice(0, 2) ?? []
  const names = (k: 'en' | 'th') => other.map((e) => ELEMENT_COLOURS[e].map((c) => c.name[k]))
  const twoWays: Tr = other.length
    ? {
        en: `Your chart can be read in two ways. If these colours don’t suit you, try the other way: ${names('en').map((x) => x.join(', ')).join(', or ')}. `,
        th: `ดวงคุณดูได้สองทาง ถ้าใช้สีพวกนี้แล้วไม่ถูกกัน ลองอีกทางได้ คือสี${names('th').map((x) => x.join(' ')).join(' หรือ')} `,
      }
    : { en: '', th: '' }
  /** An occasion's own element if it helps the chart; otherwise the chart's best element, which has to come first. */
  const occ = (occasion: Tr, el: Element, god: Tr) =>
    fav.includes(el)
      ? elRow(occasion, el, { en: `${ELEMENT_NAME[el].en} is your ${god.en}, and it suits you`, th: `ธาตุ${ELEMENT_NAME[el].th}คือ${god.th} ของคุณ และเข้ากับคุณ` })
      : elRow(occasion, best, {
          en: `your ${god.en} is ${ELEMENT_NAME[el].en}. ${against(el).en}, so use ${ELEMENT_NAME[best].en} instead`,
          th: `${god.th} ของคุณเป็นธาตุ${ELEMENT_NAME[el].th} ${against(el).th} จึงใช้ธาตุ${ELEMENT_NAME[best].th}แทน`,
        })
  const rows: LuckRow[] = [
    ...fav.slice(0, 2).map((el, i) =>
      elRow(i === 0 ? { en: 'Every day, all-round luck', th: 'ทุกวัน เสริมดวงโดยรวม' } : { en: 'Every day, second choice', th: 'ทุกวัน ตัวเลือกรอง' }, el, {
        en: i === 0 ? bestWhy.en : `${ELEMENT_NAME[el].en} also helps you`,
        th: i === 0 ? bestWhy.th : `ธาตุ${ELEMENT_NAME[el].th}ก็ช่วยคุณได้`,
      }),
    ),
    occ({ en: 'Money and deals', th: 'การเงินและค้าขาย' }, wealth, { en: 'element for money (財)', th: 'ธาตุการเงิน (財)' }),
    occ({ en: 'Work, promotion and exams', th: 'การงาน ตำแหน่ง และการสอบ' }, influence, { en: 'element for work and rank (官)', th: 'ธาตุการงาน (官)' }),
    occ({ en: 'Study, support and health', th: 'การเรียน คนคอยช่วย และสุขภาพ' }, resource, { en: 'element for support (印)', th: 'ธาตุคนคอยช่วย (印)' }),
    occ({ en: 'Speaking, selling and creative work', th: 'การพูด การขาย และงานสร้างสรรค์' }, output, { en: 'element for speaking and making things (食傷)', th: 'ธาตุการพูดและผลงาน (食傷)' }),
    occ(
      { en: 'Love and marriage', th: 'ความรักและการแต่งงาน' },
      gender === 'male' ? wealth : influence,
      gender === 'male' ? { en: 'element for love (財)', th: 'ธาตุความรัก (財)' } : { en: 'element for love (官)', th: 'ธาตุความรัก (官)' },
    ),
    ...unfav.slice(0, 1).map((el) =>
      elRow({ en: 'Go easy on', th: 'ไม่ควรใช้มาก' }, el, { en: `${ELEMENT_NAME[el].en} is the element that suits you least`, th: `ธาตุ${ELEMENT_NAME[el].th}เข้ากับคุณน้อยที่สุด` }, true),
    ),
  ]
  return {
    art: 'bazi',
    title: { en: 'Chinese lucky colours', th: 'สีมงคลตามธาตุจีน' },
    term: '五行',
    basis: {
      en: `Your own element is ${ELEMENT_NAME[dayMaster].en}. Each of the five elements has its colours and two numbers: Water 1 and 6, Fire 2 and 7, Wood 3 and 8, Metal 4 and 9, Earth 5 and 0. Your lucky ones belong to the elements that help you.`,
      th: `ธาตุประจำตัวของคุณคือธาตุ${ELEMENT_NAME[dayMaster].th} ห้าธาตุมีสีและเลขของตัวเอง คือน้ำ 1 กับ 6 ไฟ 2 กับ 7 ไม้ 3 กับ 8 ทอง 4 กับ 9 และดิน 5 กับ 0 สีและเลขมงคลของคุณมาจากธาตุที่ช่วยคุณ`,
    },
    rows,
    note: {
      en: twoWays.en + 'The app looks at how strong your own element is, whether your chart leans to one side, and the season you were born in. A Bazi master may weigh these differently. Korean astrology uses the same five elements.',
      th: twoWays.th + 'แอปดูว่าธาตุประจำตัวแข็งแค่ไหน ดวงหนักไปข้างเดียวไหม และเกิดฤดูอะไร ซินแสอาจชั่งน้ำหนักต่างจากนี้ ดวงเกาหลี (ซาจู) ใช้ห้าธาตุชุดเดียวกัน',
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
      en: `The Chinese calendar gives every day one of five elements: Wood, Fire, Earth, Metal or Water. The app checks whether today's is one that helps you in your Bazi chart. (Today is ${dayGanZhi}.)`,
      th: `ปฏิทินจีนให้แต่ละวันมีธาตุประจำวัน คือไม้ ไฟ ดิน ทอง หรือน้ำ แอปดูว่าธาตุของวันนี้ช่วยคุณตามดวงจีนไหม (วันนี้คือวัน ${dayGanZhi})`,
    },
    rows: [
      elRow({ en: 'Wear today', th: 'ควรใส่วันนี้' }, good ? dayStemElement : best, good ? { en: 'they suit both the day and you', th: 'เข้ากับวันและเข้ากับคุณ' } : { en: `the colours of ${ELEMENT_NAME[best].en}, the element that helps you most`, th: `สีของธาตุ${ELEMENT_NAME[best].th} ซึ่งช่วยคุณมากที่สุด` }),
      ...(bad ? [elRow({ en: 'Go easy on today', th: 'วันนี้ไม่ควรใช้มาก' }, dayStemElement, { en: `the colours of ${el.en}, which is already strong today and works against you`, th: `สีของธาตุ${el.th} ซึ่งวันนี้แรงอยู่แล้วและไม่เข้ากับคุณ` }, true)] : []),
    ],
  }
}

// ---------- For a person ----------

export function baziPerson(p: GdPerson): ArtLuck {
  const dm = p.pillars.find((x) => x.key === 'day')!.stem
  const g = p.chart.input.gender === 'female' ? 'female' : 'male'
  return hourDecides(p, chineseLuck(STEM_INFO[dm].element, p.strength, g))
}

/**
 * Without a birth time, and when the hours of the date don't agree on what helps (notSure.ts), the card says so
 * first and gives each group of hours its own colours. The rows stay what the date alone gives, since the
 * wallpaper, the bracelet and the reminders take their colours from them.
 */
function hourDecides(p: GdPerson, luck: ArtLuck): ArtLuck {
  const u = hourUnknown(p.chart)
  if (!u || u.settled) return luck
  const best = p.strength.favourable[0]
  const say = (w: typeof NOT_SURE_EN, k: 'en' | 'th', sep: string) =>
    w.colours.note(u.groups.map((g) => ({ hours: w.list(g.spans.map((s) => w.span(s.from, s.to))), colours: ELEMENT_COLOURS[g.element].map((c) => c.name[k]).join(sep) })))
  const why: Tr = { en: NOT_SURE_EN.colours.first(ELEMENT_NAME[best].en), th: NOT_SURE_TH.colours.first(ELEMENT_NAME[best].th!) }
  return { ...luck, rows: luck.rows.map((r, i) => (i === 0 ? { ...r, why } : r)), note: { en: say(NOT_SURE_EN, 'en', ', ') + (luck.note?.en ?? ''), th: say(NOT_SURE_TH, 'th', ' ') + (luck.note?.th ?? '') } }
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
