// ปีชง and 犯太歲 (ROADMAP J28): which birth animals clash with a year, on the list Thais use
// and on the list Chinese almanacs use, and which animal year a birth date belongs to.
//
// The Thai list is the four animals that stand a quarter turn apart: the year's own animal
// (ปีคัก), the one straight across (ชงตรง), and the two to its sides (ชงร่วม). The Chinese list
// has five kinds, read off the branch tables: 值 the same animal, 沖 the clash, 刑 the
// punishment, 害 the harm and 破 the destruction. Both agree on the first two and differ on
// the rest, so the page shows them side by side.
import { Lunar } from 'lunar-typescript'
import { BRANCHES, DESTRUCTION, PUNISHMENT, SELF_PUNISH, SIX_CLASH, SIX_COMBINE, SIX_HARM, THREE_HARMONY, pairKey, yearPillar, type Branch } from '../../core/ganzhi/index.ts'
import { getSolarTerms } from '../../core/almanac/solarTerms.ts'
import type { YMD } from '../../core/time/date.ts'
import { S, THAI_FROM } from '../../arts/thai/thai.ts'
import { clashYears, yearClash } from '../../arts/bazi/yearClash.ts'

/** Years the page can show. */
export const CHONG_YEARS = { from: 1901, to: 2099 } as const

const mod12 = (n: number) => ((n % 12) + 12) % 12
/** The animal of a year (the year that begins at Chinese New Year of `year`): 2027 is 未, the Goat. */
export const animalOfYear = (year: number): Branch => yearPillar(year).branch

const before = (a: YMD, b: YMD) => a.year * 10000 + a.month * 100 + a.day < b.year * 10000 + b.month * 100 + b.day

/** Chinese New Year's Day (ตรุษจีน), when the animal changes in the Thai-Chinese custom. */
export function chineseNewYear(year: number): YMD {
  const s = Lunar.fromYmd(year, 1, 1).getSolar()
  return { year: s.getYear(), month: s.getMonth(), day: s.getDay() }
}

/** 立春, the start of spring, when the animal changes for Chinese astrologers. Thai time unless told otherwise. */
export function startOfSpring(year: number, utcOffset = 7): YMD {
  const t = getSolarTerms(year, utcOffset).find((x) => x.zh === '立春')!
  return { year: t.at.year, month: t.at.month, day: t.at.day }
}

/** Songkran, 13 April, when the animal changes in northern Thailand. */
const songkranDay = (year: number): YMD => ({ year, month: 4, day: 13 })

/** The animal year a day falls in, changing at Chinese New Year. */
export const chineseYearOf = (d: YMD): number => (before(d, chineseNewYear(d.year)) ? d.year - 1 : d.year)
/**
 * The animal year a day falls in for Thai astrologers, changing on ขึ้น 1 ค่ำ เดือน 5 (mid-March to
 * mid-April). It is the Thai chart's own animal, so every Thai page names the same one (ROADMAP J69).
 * Give it the Thai birth day, which is the day before for a birth before 06:00. Before the
 * library's lunar calendar starts (THAI_FROM), Songkran stands in for the day of the change.
 */
export const thaiYearOf = (d: YMD): number => (d.year < THAI_FROM ? songkranYearOf(d) : mod12(d.year - 4) === S.yearAnimal(d).index ? d.year : d.year - 1)
/**
 * The animal year on a birth certificate, as in the royal calendar: from ขึ้น 1 ค่ำ เดือนอ้าย (late
 * November or December), so one ahead of the astrologers' through months 1 to 4. The Interior
 * Ministry's circular มท 0310.1/ว4 of 5 February 1996 set it; older certificates vary.
 */
export const certificateYearOf = (d: YMD): number => thaiYearOf(d) + (d.year >= THAI_FROM && S.toThaiLunar(d).month <= 4 ? 1 : 0)
/** The animal year a day falls in, changing at Songkran, as in the north, where the birth-year chedis are from. */
export const songkranYearOf = (d: YMD): number => (before(d, songkranDay(d.year)) ? d.year - 1 : d.year)
/** The animal year a day falls in, changing on the day of 立春. */
export const springYearOf = (d: YMD): number => (before(d, startOfSpring(d.year)) ? d.year - 1 : d.year)

/** The page turns to the coming year this many days before Chinese New Year. */
export const CHONG_LEAD = 60
/** The year the page opens on: the running animal year, or the next one once it is that close. */
export function startYear(today: YMD): number {
  const y = chineseYearOf(today)
  const next = chineseNewYear(y + 1)
  const days = (Date.UTC(next.year, next.month - 1, next.day) - Date.UTC(today.year, today.month - 1, today.day)) / 86_400_000
  return days <= CHONG_LEAD ? y + 1 : y
}

// ---------- The two lists ----------

/** ชงตรง straight across, ปีคัก the same animal, ชงร่วม a quarter turn away. */
export type ThaiClash = 'direct' | 'own' | 'part'

export function thaiClash(animal: Branch, year: Branch): ThaiClash | null {
  const apart = mod12(BRANCHES.indexOf(animal) - BRANCHES.indexOf(year))
  if (apart === 0) return 'own'
  if (apart === 6) return 'direct'
  return apart % 3 === 0 ? 'part' : null
}

/** 值, 沖, 刑, 害 and 破. */
const CHINESE_CLASHES = ['same', 'clash', 'punish', 'harm', 'break'] as const
export type ChineseClash = (typeof CHINESE_CLASHES)[number]

export function chineseClash(animal: Branch, year: Branch): ChineseClash[] {
  const k = pairKey(animal, year)
  const own = animal === year
  const has: Record<ChineseClash, boolean> = {
    same: own,
    clash: SIX_CLASH.has(k),
    punish: own ? SELF_PUNISH.has(year) : PUNISHMENT.has(k),
    harm: SIX_HARM.has(k),
    break: DESTRUCTION.has(k),
  }
  return CHINESE_CLASHES.filter((c) => has[c])
}

/** Everyone on the Thai list of a year: straight across first, then the year's own animal, then the two at the sides. */
export function thaiList(year: Branch): { animal: Branch; kind: ThaiClash }[] {
  const rank: ThaiClash[] = ['direct', 'own', 'part']
  return BRANCHES.flatMap((animal) => {
    const kind = thaiClash(animal, year)
    return kind ? [{ animal, kind }] : []
  }).sort((a, b) => rank.indexOf(a.kind) - rank.indexOf(b.kind))
}

/** Everyone on the Chinese list of a year: the clash first, then the year's own animal, then the rest. */
export function chineseList(year: Branch): { animal: Branch; kinds: ChineseClash[] }[] {
  const rank = (k: ChineseClash[]) => (k.includes('clash') ? 0 : k.includes('same') ? 1 : 2)
  return BRANCHES.flatMap((animal) => {
    const kinds = chineseClash(animal, year)
    return kinds.length ? [{ animal, kinds }] : []
  }).sort((a, b) => rank(a.kinds) - rank(b.kinds))
}

/**
 * The year's clash graded by birth year, as Chinese almanac books do for a day (協紀辨方書 卷33; J82): strongest
 * when the year's stem controls the birth stem, then when both stems are the same, then by the animal alone.
 */
export function clashByBirthYear(year: number): { animal: Branch; strongest: number[]; next: number[]; rest: number[] } {
  const p = yearPillar(year)
  const { animal, years } = clashYears(p, year)
  const of = (k: ReturnType<typeof yearClash>) => years.filter((y) => yearClash(p, yearPillar(y)) === k)
  return { animal, strongest: of('controls'), next: of('same'), rest: of('animal') }
}

/** The next years on the Thai list for an animal, after `year`: one comes every three years. */
export function nextThaiClashes(animal: Branch, year: number, count = 4): { year: number; kind: ThaiClash }[] {
  const out: { year: number; kind: ThaiClash }[] = []
  for (let y = year + 1; out.length < count; y++) {
    const kind = thaiClash(animal, animalOfYear(y))
    if (kind) out.push({ year: y, kind })
  }
  return out
}

// ---------- Friends ----------

/** An animal's closest partner (六合), its two good friends (三合), the one across from it and the one it easily misunderstands (六害). */
export function friendsOf(animal: Branch): { partner: Branch; friends: Branch[]; across: Branch; friction: Branch } {
  const mate = (table: ReadonlyMap<string, string>) => BRANCHES.find((x) => x !== animal && table.has(pairKey(animal, x)))!
  return {
    partner: mate(SIX_COMBINE),
    friends: THREE_HARMONY.find(([g]) => g.includes(animal))![0].filter((x) => x !== animal),
    across: mate(SIX_CLASH),
    friction: mate(SIX_HARM),
  }
}
