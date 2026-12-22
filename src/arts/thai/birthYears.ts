// สมพงศ์ปีเกิด: a couple by the animals of their two birth years (ROADMAP J66). Words only: Po
// decided on 22 December 2026 that no pair gets a score, a colour or a mark, not even the best ones.
// The groups and what the books say of each pair are in docs/world-2026/arts/thaimore/rules.md, and
// the wording below is culture.md's. Lines about parting, illness and death were left out for every
// pair, and nothing here may ever tell a couple to put up with things, forgive or stay.
import { BRANCHES, pairKey, SIX_CLASH, SIX_COMBINE, type Branch } from '../../core/ganzhi/index.ts'
import type { YMD } from '../../core/time/index.ts'
import { chineseYearOf, songkranYearOf } from '../../sections/birth/chong.ts'
import { tr, type Lang, type Tr } from '../../i18n/lang.ts'
import { ANIMAL_TH, ANIMAL_YEAR_EN } from './animals.ts'

/** D deva, H human, Y giant (yaksha). The books' "male" and "female" years (m, f) are the year's own, not the person's, and are never shown. */
type Group = 'Dm' | 'Df' | 'Hm' | 'Hf' | 'Ym' | 'Yf'
/** By animal, Rat first. */
export const GROUPS: readonly Group[] = ['Dm', 'Hm', 'Yf', 'Hf', 'Dm', 'Hm', 'Df', 'Df', 'Ym', 'Ym', 'Yf', 'Hf']

const b = (th: string, en: string): Required<Tr> => ({ en, th })
/** All 21 pairs. The comment is how the books rate them (A best), which is our own sorting and is never shown. */
export const PAIRS: Record<string, Required<Tr>> = {
  /* A */ 'Dm-Df': b('ตำราว่าคู่นี้รักกันดีมาก ลองนัดกันทำเรื่องที่ชอบทั้งคู่', 'The old books say this pair get on very well. Plan something you both enjoy.'),
  /* A */ 'Hm-Hf': b('ตำราว่าคู่นี้เข้ากันดีมาก ลองคุยกันว่าอยากมีบ้านแบบไหน', 'The old books say this pair suit each other well. Talk about the home you’d both like.'),
  /* A */ 'Ym-Yf': b('ตำราว่าคู่นี้รักกันดี และชอบเถียงกันด้วย ถ้าเริ่มเสียงดัง พักก่อนแล้วค่อยคุยต่อ', 'The old books say this pair are fond of each other, and of arguing. If voices rise, take a break and talk later.'),
  /* B */ 'Ym-Ym': b('ตำราว่าคู่นี้อยู่กันเหมือนเพื่อนสนิท หาเวลาไปเที่ยวกันสองคนบ้าง', 'The old books say this pair live like close friends. Make time for a day out, just the two of you.'),
  /* B */ 'Yf-Yf': b('ตำราว่าคู่นี้เป็นเหมือนเพื่อนสนิท ถ้าอยากได้คนละอย่าง ผลัดกันเลือก', 'The old books say this pair are like close friends. When you want different things, take turns choosing.'),
  /* B */ 'Dm-Dm': b('ตำราว่าคู่นี้เริ่มต้นกันได้ดี ลองเล่าให้กันฟังว่าแต่ละวันเจออะไรมาบ้าง', 'The old books say this pair start well. Tell each other how your day went.'),
  /* B */ 'Df-Df': b('ตำราว่าคู่นี้เข้ากันได้พอสมควร และชอบพูดขัดกัน ฟังอีกคนพูดจบก่อนค่อยตอบ', 'The old books say this pair get on fairly well, and like to contradict each other. Hear the other out before you answer.'),
  /* B */ 'Hm-Hm': b('ตำราว่าคู่นี้ไปกันได้กลางๆ เรื่องที่เห็นไม่ตรงกัน เก็บไว้คุยตอนใจเย็น', 'The old books put this pair in the middle. Keep disagreements for a calm moment.'),
  /* C */ 'Hf-Hf': b('ตำราว่าคู่นี้รักกันเร็ว ลองบอกอีกคนว่าชอบอะไรในตัวเขา', 'The old books say this pair fall in love quickly. Tell the other person what you like about them.'),
  /* B */ 'Dm-Hf': b('บางตำราว่าเป็นคู่ที่ดีที่สุด บางตำราว่ากลางๆ ลองเล่าให้กันฟังว่าอยากทำอะไรในปีหน้า', 'One book calls this the best pair of all, and others put it in the middle. Tell each other what you’d like to do next year.'),
  /* B */ 'Df-Hm': b('ตำราว่าคู่นี้เข้ากันดีตั้งแต่แรก หาเรื่องใหม่ๆ ทำด้วยกันบ้าง', 'The old books say this pair get on well from the start. Try something new together.'),
  /* B */ 'Dm-Yf': b('ตำราว่าคู่นี้ชอบแข่งกัน ลองเล่นอะไรที่ได้อยู่ทีมเดียวกัน', 'The old books say this pair like to compete. Play something where you’re on the same side.'),
  /* C */ 'Df-Ym': b('ตำราว่าคู่นี้คิดไม่ค่อยตรงกัน เรื่องใหญ่ๆ ถามอีกคนก่อนตัดสินใจ', 'The old books say this pair often think differently. Ask each other before a big decision.'),
  /* C */ 'Ym-Hf': b('ตำราว่าคู่นี้เริ่มต้นกันได้ดี ลองบอกกันตรงๆ ว่าชอบและไม่ชอบอะไร', 'The old books say this pair start well. Tell each other plainly what you like and don’t like.'),
  /* B */ 'Yf-Hm': b('ตำราว่าคู่นี้รักกันเร็ว ลองกลับไปที่ที่เคยไปด้วยกันตอนคบกันใหม่ๆ', 'The old books say this pair grow fond quickly. Go back to a place you visited when you first met.'),
  /* C */ 'Dm-Hm': b('ตำราว่าคู่นี้น้อยใจกันง่าย ถ้ามีเรื่องค้างใจ บอกกันดีๆ ไม่ต้องให้อีกคนเดา', 'The old books say this pair take things to heart. If something bothers you, say it kindly and don’t leave the other to guess.'),
  /* C */ 'Df-Hf': b('ตำราว่าคู่นี้ใช้เวลากว่าจะเปิดใจ ค่อยๆ เล่าเรื่องของตัวเองให้กันฟัง', 'The old books say this pair take time to open up. Tell each other a little at a time.'),
  /* C */ 'Dm-Ym': b('ตำราว่าคู่นี้ไม่ค่อยมีใครยอมใคร แบ่งกันไว้ว่าใครตัดสินใจเรื่องไหน', 'The old books say neither of this pair gives way easily. Agree who decides what.'),
  /* C */ 'Df-Yf': b('ตำราว่าคู่นี้เถียงกันบ่อย คุยทีละเรื่อง ไม่ต้องรื้อเรื่องเก่า', 'The old books say this pair argue often. Take one subject at a time and leave old ones alone.'),
  /* C */ 'Ym-Hm': b('ตำราว่าคู่นี้เห็นไม่ตรงกันบ่อย เรื่องสำคัญ เลือกคุยตอนที่ไม่เหนื่อยทั้งคู่', 'The old books say this pair often disagree. Talk about the important things when neither of you is tired.'),
  /* C */ 'Yf-Hf': b('ตำราว่าคู่นี้เริ่มต้นกันได้ดี เวลามีปัญหา ลองคุยกันว่าจะเริ่มแก้จากตรงไหน', 'The old books say this pair start well. When there’s a problem, talk about where to begin.'),
}

/** Which of the 21 lines two animals get, in either order. */
export function pairOf(x: Branch, y: Branch): string {
  const [p, q] = [GROUPS[BRANCHES.indexOf(x)], GROUPS[BRANCHES.indexOf(y)]]
  return `${p}-${q}` in PAIRS ? `${p}-${q}` : `${q}-${p}`
}

/** The two years' names and the books' line, for the screen. */
export interface BirthYears {
  /** "The Dog and the Rabbit", "ปีจอกับปีเถาะ". */
  pair: string
  line: string
  /** The same for another way of counting the year, when it gives another line. */
  others: string[]
  /** The Chinese books call the two a clash (沖) or a harmony (六合): people know that verdict, so the card explains. */
  chinese: 'clash' | 'harmony' | null
}

const named = (x: Branch, y: Branch, lang: Lang) => {
  const [i, j] = [BRANCHES.indexOf(x), BRANCHES.indexOf(y)]
  return lang === 'th' ? `ปี${ANIMAL_TH[i]}กับปี${ANIMAL_TH[j]}` : `${ANIMAL_YEAR_EN[i]} and ${ANIMAL_YEAR_EN[j]}`
}

/** Two animals picked by hand, or the pair of a couple. */
export function animalPair(x: Branch, y: Branch, lang: Lang): BirthYears {
  const k = pairKey(x, y)
  return { pair: named(x, y, lang), line: tr(PAIRS[pairOf(x, y)], lang), others: [], chinese: SIX_CLASH.has(k) ? 'clash' : SIX_COMBINE.has(k) ? 'harmony' : null }
}

const animalOfYear = (year: number): Branch => BRANCHES[(((year - 4) % 12) + 12) % 12]

/** A person as this rule needs them: the animal their Thai chart gives (it changes on the first waxing day of month 5) and their birth date. */
export interface YearBorn {
  animal: string
  birth: YMD
}

/**
 * A couple. People born between January and mid-April may know another animal as theirs, so the lines
 * by Chinese New Year and by 13 April follow whenever they differ from the first.
 */
export function birthYears(a: YearBorn, c: YearBorn, lang: Lang): BirthYears {
  const own = (x: YearBorn) => BRANCHES[ANIMAL_TH.indexOf(x.animal)]
  const [x, y] = [own(a), own(c)]
  const out = animalPair(x, y, lang)
  const seen = new Set([pairOf(x, y)])
  for (const [yearOf, say] of [
    [chineseYearOf, (p: string, l: string) => (lang === 'th' ? `ถ้านับปีแบบตรุษจีน จะเป็น${p} ${l}` : `If you count from Chinese New Year, it is ${p}. ${l}`)],
    [songkranYearOf, (p: string, l: string) => (lang === 'th' ? `ถ้านับปีตั้งแต่ 13 เมษายน จะเป็น${p} ${l}` : `If you count from 13 April, it is ${p}. ${l}`)],
  ] as const) {
    const [p, q] = [animalOfYear(yearOf(a.birth)), animalOfYear(yearOf(c.birth))]
    if (seen.has(pairOf(p, q))) continue
    seen.add(pairOf(p, q))
    out.others.push(say(named(p, q, lang), tr(PAIRS[pairOf(p, q)], lang)))
  }
  return out
}
