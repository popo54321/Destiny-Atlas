// The working of the Lucky names and numbers page (ROADMAP J6), without React. Pages may not
// reach inside an art's folder, so the page gets the numerology art's Thai tables from here.
// A name: each letter's ทักษา group, and the place that group holds for the birth day.
// A phone number or a car plate: the digit sum, the digit pairs, and the birth day's
// bad-luck digit (เลขกาลกิณี). The letter table, the sums and the pairs are the
// numerology art's own (src/arts/numerology/thaiNumbers.ts). House and bank account numbers add
// down to one digit (oneDigit.ts holds their meanings). The numerology reading's "Check a
// number" uses the same functions through src/shared/numbers, so both give the same answer.
import * as S from 'suriyayatra'
import { addDigits, birthPlanet, letterGroup, norm, pairKey, pairsOf, phoneCheck, plateCheck, PLANET_LETTERS, splitTitle, thaiName, toArabic, type ThaiName } from '../../arts/numerology/thaiNumbers.ts'
import { THAI_PAIR, THAI_TOTAL, VERDICT_EN, type ThaiMeaning, type Verdict } from '../../arts/numerology/thaiTexts.ts'
import { BANK, FEEL, FEEL_VALUE, FEEL_VOWELS, HOUSE } from './oneDigit.ts'
import { THAI_PAIR_TH, THAI_TOTAL_TH, VERDICT_TH } from '../../arts/numerology/thaiTexts.th.ts'

export type { ThaiMeaning, Verdict }
export { birthPlanet, pairKey, splitTitle }

/** The 1–100 meanings, the pair and one-digit meanings and the grade words of Thai เลขศาสตร์, in each language. */
export const MEANINGS = {
  en: { total: THAI_TOTAL, pair: THAI_PAIR, verdict: VERDICT_EN, house: HOUSE.en, bank: BANK.en, feel: FEEL.en },
  th: { total: THAI_TOTAL_TH, pair: THAI_PAIR_TH, verdict: VERDICT_TH, house: HOUSE.th, bank: BANK.th, feel: FEEL.th },
}

export type Place = S.TaksaPlace
export type DayPlanet = S.DayPlanet

/** The birth days in the order of the week: Wednesday night (ราหู, 8) after Wednesday. */
export const BIRTH_DAYS: readonly DayPlanet[] = [1, 2, 3, 4, 8, 5, 6, 7]

/** The eight places, in ทักษา order. */
export const PLACES: readonly Place[] = S.TAKSA_PLACES

/** The places naming guides want the first letter of a name to come from. */
export const BEST_PLACES: readonly Place[] = ['เดช', 'ศรี', 'มนตรี']

/** How a place reads for a name or a number: one of the best three, the bad-luck place, or fine. */
export type Feel = 'best' | 'fine' | 'bad'
export const placeFeel = (p: Place): Feel => (p === 'กาลกิณี' ? 'bad' : BEST_PLACES.includes(p) ? 'best' : 'fine')

/** The planet in each place for a birth day. */
export const placesFor = (birth: DayPlanet): Record<Place, DayPlanet> => S.taksa(birth)

/** The letters of each place for a birth day, in ทักษา order. */
export function lettersByPlace(birth: DayPlanet): { place: Place; planet: DayPlanet; letters: string[] }[] {
  const t = placesFor(birth)
  return PLACES.map((place) => ({ place, planet: t[place], letters: [...PLANET_LETTERS[t[place]]] }))
}

/** The digit of a place for a birth day: the Thai planet numbers are the digits 1 to 8. */
export const digitOf = (birth: DayPlanet, place: Place): number => placesFor(birth)[place]

/** The bad-luck digit (เลขกาลกิณี) for a birth day: Sunday 6, Monday 1, Tuesday 2 and so on. */
export const kalakiniDigit = (birth: DayPlanet): number => digitOf(birth, 'กาลกิณี')

/** The digits of the best three places for a birth day, smallest first. */
export const goodDigits = (birth: DayPlanet): number[] => BEST_PLACES.map((p) => digitOf(birth, p)).sort((a, b) => a - b)

/** Adds the digits again and again until one is left: 46 → 10 → 1. */
export function digitRoot(n: number): number {
  let x = Math.abs(n)
  while (x > 9) x = [...String(x)].reduce((a, c) => a + Number(c), 0)
  return x
}

const isConsonant = (c: string) => /[ก-ฮ]/.test(c)

// ---------- One grade from several checks ----------

/** One check and how much it counts. */
export type Weighed = readonly [Verdict, number]

/**
 * One grade from several checks: weak when the weak ones weigh more than half, good when nothing
 * is weak and the good ones weigh more than half, else mixed.
 */
export function grade(checks: readonly Weighed[]): Verdict {
  const sum = (v?: Verdict) => checks.reduce((a, [x, n]) => (v === undefined || x === v ? a + n : a), 0)
  const all = sum()
  if (sum('bad') * 2 > all) return 'bad'
  return sum('bad') === 0 && sum('good') * 2 > all ? 'good' : 'mixed'
}

/** The same checks as a number from -1 (all weak) to 1 (all good), to put several in order. */
const scoreOf = (checks: readonly Weighed[]): number => checks.reduce((a, [v, n]) => a + (v === 'good' ? n : v === 'bad' ? -n : 0), 0) / checks.reduce((a, [, n]) => a + n, 0)

/** The grade of a total in the 1–100 list; undefined beyond it. */
export const totalVerdict = (n: number): Verdict | undefined => THAI_TOTAL[n]?.v
const totalCheck = (n: number): Verdict => totalVerdict(n) ?? 'mixed'

// ---------- A name ----------

export interface LetterRead {
  ch: string
  planet: DayPlanet
  place: Place
}

/** The number and grade of one part of a name. */
export interface PartTotal {
  text: string
  total: number
}

/** อายตนะ 6: the planets' strengths added down to one digit. */
export interface FeelRead {
  sum: number
  digit: number
  /** The digit when every vowel counts, as some teachers do; null when it comes to the same. */
  allVowels: number | null
}

export interface NameRead {
  /** The title left out of every sum (นาย, นางสาว …), or ''. */
  title: string
  /** Every letter and vowel that a ทักษา group holds, in the order typed (tone marks left out). */
  letters: LetterRead[]
  /** The bad-luck letters found, each once, without the sign some teachers allow. */
  bad: string[]
  /** Those of them in the first name. */
  badGiven: string[]
  /** True when ไม้หันอากาศ (◌ั) falls in the bad-luck group: Wongnai's list avoids it, Sanook's allows it. */
  soft: boolean
  /** The first consonant of the name (leading vowels such as เ are skipped), if any. */
  first: LetterRead | null
  /** The name's number by the เลขศาสตร์ letter table. */
  number: ThaiName | null
  given: PartTotal
  /** Everything after the first name, or null when only one name was typed. */
  surname: PartTotal | null
  /** The first name by อายตนะ 6. */
  feel: FeelRead
  grade: Verdict
  score: number
}

/** The first name by อายตนะ 6 (thaibabyname.com's way: only อะ อา อิ อี อุ อู เอ โอ count among the vowels). */
export function readFeel(given: string): FeelRead {
  let sum = 0
  let more = 0
  for (const ch of norm(given)) {
    const p = letterGroup(ch)
    if (!p || ch === 'ั') continue
    if (p !== 1 || FEEL_VOWELS.includes(ch)) sum += FEEL_VALUE[p]
    else more += FEEL_VALUE[1]
  }
  const digit = digitRoot(sum)
  const all = digitRoot(sum + more)
  return { sum, digit, allVowels: all === digit ? null : all }
}

const SOFT = 'ั'

/** Reads a Thai name for a birth day. Null when it holds no Thai letter. */
export function readName(full: string, birth: DayPlanet): NameRead | null {
  const { title, name } = splitTitle(full)
  const number = thaiName(full)
  if (!number) return null
  const lettersOf = (text: string): LetterRead[] =>
    [...norm(text)].flatMap((ch) => {
      const planet = letterGroup(ch)
      return planet ? [{ ch, planet, place: S.taksaPlace(birth, planet) }] : []
    })
  const letters = lettersOf(name)
  if (!letters.length) return null
  const badIn = (ls: LetterRead[]) => [...new Set(ls.filter((l) => l.place === 'กาลกิณี' && l.ch !== SOFT).map((l) => l.ch))]
  const [givenWord, ...rest] = number.words
  const given = { text: givenWord.word, total: givenWord.total }
  const surname = rest.length ? { text: rest.map((w) => w.word).join(' '), total: rest.reduce((a, w) => a + w.total, 0) } : null
  const bad = badIn(letters)
  const badGiven = badIn(lettersOf(given.text))
  const soft = letters.some((l) => l.ch === SOFT && l.place === 'กาลกิณี')
  const first = letters.find((l) => isConsonant(l.ch)) ?? null
  const feel = readFeel(given.text)
  // The bad-luck letters are the firm rule, so one in the first name makes the name weak by itself.
  // A family name is handed down and most people keep theirs, so there it only takes the edge off.
  const checks: Weighed[] = [
    [badGiven.length ? 'bad' : bad.length || soft ? 'mixed' : 'good', 3],
    [first ? ({ best: 'good', fine: 'mixed', bad: 'bad' } as const)[placeFeel(first.place)] : 'mixed', 1],
    [totalCheck(given.total), 1],
    [FEEL.en[feel.digit].v, 1],
  ]
  if (surname) checks.push([totalCheck(number.total), 1])
  return { title, letters, bad, badGiven, soft, first, number, given, surname, feel, grade: badGiven.length ? 'bad' : grade(checks), score: scoreOf(checks) }
}

// ---------- The birth day's bad-luck digit ----------

export interface DigitCheck {
  digit: number
  /** Where it matters most in the number: the last four, the middle, only the network prefix, or nowhere. */
  where: 'last' | 'middle' | 'prefix' | null
  /** True when the total, added down to one digit, is the bad-luck digit. */
  root: boolean
}

/** The digit check of a number whose first `free` digits do not count, and whose last `strong` digits count most. */
function digitCheck(digits: string, total: number, birth: DayPlanet | null, free = 0, strong = digits.length): DigitCheck | null {
  if (!birth) return null
  const digit = kalakiniDigit(birth)
  const d = String(digit)
  const where = digits.slice(Math.max(free, digits.length - strong)).includes(d) ? 'last' : digits.slice(free).includes(d) ? 'middle' : digits.includes(d) ? 'prefix' : null
  return { digit, where, root: digitRoot(total) === digit }
}
const digitVerdict = (k: DigitCheck): Verdict => (k.where === 'last' ? 'bad' : k.where === 'middle' || k.root ? 'mixed' : 'good')

// ---------- A phone number ----------

export interface PairRead {
  pair: string
  v: Verdict
}
const gradePairs = (digits: string): PairRead[] => pairsOf(digits).map((pair) => ({ pair, v: THAI_PAIR[pairKey(pair)].v }))

export interface PhoneRead {
  digits: string
  /** True when a country code (+66) was read as 0. */
  fromAbroad: boolean
  total: number
  pairs: PairRead[]
  counts: Record<Verdict, number>
  /** The pairs together. */
  pairsGrade: Verdict
  kalakini: DigitCheck | null
  /** The checks together: the pairs count twice, the total and the bad-luck digit once each. */
  grade: Verdict
  score: number
  /** What to look at first when changing the number. */
  weak: { part: 'digit' | 'total' | 'root' } | { part: 'pair'; pair: string } | null
}

/** A phone number: the six pairs of the last seven digits, the sum of every digit and, with a birth day, the bad-luck digit. */
export function readPhone(input: string, birth: DayPlanet | null): PhoneRead | null {
  const c = phoneCheck(input)
  if (!c) return null
  const pairs = gradePairs(c.digits.slice(-7))
  const counts: Record<Verdict, number> = { good: 0, mixed: 0, bad: 0 }
  for (const p of pairs) counts[p.v]++
  const pairsGrade: Verdict = counts.good >= 4 ? 'good' : counts.bad >= 3 ? 'bad' : 'mixed'
  // The network's digits do not count, and the last four count most (thaksa.ai, tarotmod.com).
  const kalakini = digitCheck(c.digits, c.total, birth, c.digits.length - 7, 4)
  const checks: Weighed[] = [[pairsGrade, 2], [totalCheck(c.total), 1]]
  if (kalakini) checks.push([digitVerdict(kalakini), 1])
  // The weak pair nearest the end.
  const badPair = [...pairs].reverse().find((p) => p.v === 'bad')
  const totalBad = totalCheck(c.total) === 'bad'
  const weak: PhoneRead['weak'] =
    kalakini?.where === 'last' ? { part: 'digit' }
    : badPair && pairsGrade !== 'good' ? { part: 'pair', pair: badPair.pair }
    : totalBad ? { part: 'total' }
    : badPair ? { part: 'pair', pair: badPair.pair }
    : kalakini?.where === 'middle' ? { part: 'digit' }
    : kalakini?.root ? { part: 'root' }
    : null
  return { digits: c.digits, fromAbroad: c.fromAbroad, total: c.total, pairs, counts, pairsGrade, kalakini, grade: grade(checks), score: scoreOf(checks), weak }
}

/**
 * Good last-four endings to ask for: three good pairs, no bad-luck digit and at least one helping
 * digit (tarotmod.com's test). Those that make the whole number good with its first digits kept
 * come first. The list takes one ending per starting digit, so it is not five of a kind.
 */
export function goodEndings(digits: string, birth: DayPlanet | null, n = 5): string[] {
  const start = digits.slice(0, -4)
  const avoid = birth ? String(kalakiniDigit(birth)) : ''
  const help = birth ? goodDigits(birth).map(String) : []
  const found: { end: string; whole: number; rank: number }[] = []
  for (let i = 0; i < 10_000; i++) {
    const end = String(i).padStart(4, '0')
    if (end.includes('0') || (avoid && end.includes(avoid)) || gradePairs(end).some((p) => p.v !== 'good')) continue
    if (help.length && !help.some((d) => end.includes(d))) continue
    const r = readPhone(start + end, birth)
    if (!r) continue
    const spread = new Set(end).size
    found.push({ end, whole: r.grade === 'good' ? 1 : 0, rank: spread + [...end].filter((d) => help.includes(d)).length + (r.kalakini?.root ? -2 : 0) + r.score })
  }
  found.sort((a, b) => b.whole - a.whole || b.rank - a.rank || a.end.localeCompare(b.end))
  const out: string[] = []
  for (const f of found) if (out.length < n && !out.some((e) => e[0] === f.end[0])) out.push(f.end)
  return out.sort()
}

/** Totals of the 1–100 list graded good, within reach of a few digits, that do not come down to the bad-luck digit. */
export function goodTotals(from: number, to: number, birth: DayPlanet | null): number[] {
  const avoid = birth ? kalakiniDigit(birth) : 0
  const out: number[] = []
  for (let n = Math.max(1, from); n <= to; n++) if (totalVerdict(n) === 'good' && digitRoot(n) !== avoid) out.push(n)
  return out
}

// ---------- A car plate ----------

/** Pairs Wongnai's plate article says to avoid on a car: the first group for bumps and a hot temper, the second for nagging repairs. */
const CAR_TEMPER = ['13', '37', '35']
const CAR_REPAIRS = ['00', '03', '07']
/** The totals the same article says to avoid on a car. */
export const CAR_TOTALS: readonly number[] = [13, 31, 37]

export interface PlateRead {
  letters: { ch: string; value: number }[]
  digits: string
  /** The digits after the letters. */
  tail: string
  /** Only the digits after the letters added up: the way most people count. */
  digitTotal: number
  /** The letters by the letter table and every digit together. */
  total: number
  /** Pairs in the digits that are best kept off a car. */
  carPairs: { pair: string; why: 'temper' | 'repairs' }[]
  kalakini: DigitCheck | null
  /** The owner's bad-luck letters in the plate, each once. */
  badLetters: string[]
  grade: Verdict
  score: number
  weak: 'digit' | 'letters' | 'pair' | 'total' | 'root' | null
  /** The total to change when the total is the weak part: the digits' own, unless only the one with letters is weak. */
  weakTotal: number
}

const carTotal = (n: number): Verdict => (CAR_TOTALS.includes(n) ? 'bad' : totalCheck(n))

/** A car plate: both totals, the pairs to keep off a car and, with the owner's birth day, the bad-luck digit and letters. The province is not counted. */
export function readPlate(input: string, birth: DayPlanet | null): PlateRead | null {
  const c = plateCheck(input)
  if (!c) return null
  const digitTotal = addDigits(c.tail)
  const carPairs = [...new Set(pairsOf(c.tail))].flatMap((pair): PlateRead['carPairs'] => {
    const k = pairKey(pair)
    return CAR_TEMPER.includes(k) ? [{ pair, why: 'temper' }] : CAR_REPAIRS.includes(k) ? [{ pair, why: 'repairs' }] : []
  })
  const kalakini = digitCheck(c.digits, c.tail ? digitTotal : c.total, birth)
  const badLetters = birth ? [...new Set(c.letters.map((l) => l.ch).filter((ch) => PLANET_LETTERS[placesFor(birth)['กาลกิณี']].includes(ch)))] : []
  const checks: Weighed[] = []
  if (c.tail) checks.push([carTotal(digitTotal), 2])
  if (c.letters.length) checks.push([carTotal(c.total), 1])
  if (c.tail.length > 1) checks.push([carPairs.length ? 'bad' : 'good', 1])
  if (kalakini) checks.push([badLetters.length ? 'bad' : digitVerdict(kalakini), 1])
  const weak =
    kalakini?.where ? 'digit'
    : badLetters.length ? 'letters'
    : carPairs.length ? 'pair'
    : (c.tail && carTotal(digitTotal) === 'bad') || (c.letters.length && carTotal(c.total) === 'bad') ? 'total'
    : kalakini?.root ? 'root'
    : null
  return { letters: c.letters, digits: c.digits, tail: c.tail, digitTotal, total: c.total, carPairs, kalakini, badLetters, grade: grade(checks), score: scoreOf(checks), weak, weakTotal: c.tail && carTotal(digitTotal) === 'bad' ? digitTotal : c.total }
}

// ---------- House and bank account numbers ----------

export interface OneDigitRead {
  digits: string
  total: number
  /** The total added down to one digit. */
  digit: number
  kalakini: DigitCheck | null
  grade: Verdict
  score: number
}

function readOneDigit(input: string, birth: DayPlanet | null, table: Record<number, ThaiMeaning>): OneDigitRead | null {
  const digits = toArabic(input).replace(/\D/g, '')
  const total = addDigits(digits)
  if (!total) return null
  const digit = digitRoot(total)
  const v = table[digit].v
  return { digits, total, digit, kalakini: digitCheck(digits, total, birth), grade: v, score: v === 'good' ? 1 : v === 'bad' ? -1 : 0 }
}

/** A house or flat number: every digit on both sides of the slash, added down to one. The birth day's digit is told, not graded: neither source for houses uses it. */
export const readHouse = (input: string, birth: DayPlanet | null) => readOneDigit(input, birth, HOUSE.en)

/** A bank account number: every digit added down to one. */
export const readBank = (input: string) => (toArabic(input).replace(/\D/g, '').length < 6 ? null : readOneDigit(input, null, BANK.en))

// ---------- Several side by side ----------

/** What can be compared. Bank accounts are left out on purpose: nobody should paste a list of them. */
export type CompareKind = 'phone' | 'plate' | 'name' | 'house'

export type Compared = { text: string } & (
  | { kind: 'phone'; read: PhoneRead }
  | { kind: 'plate'; read: PlateRead }
  | { kind: 'name'; read: NameRead }
  | { kind: 'house'; read: OneDigitRead }
)
export const COMPARE_MAX = 10

/** The lines of a pasted list, each once, the first ten. */
export const compareLines = (text: string): string[] => [...new Set(text.split(/[\n,;]+/).map((s) => s.trim()).filter(Boolean))].slice(0, COMPARE_MAX)

function readFor(kind: CompareKind, text: string, birth: DayPlanet | null): Compared | null {
  if (kind === 'phone') {
    const read = readPhone(text, birth)
    return read && { kind, text, read }
  }
  if (kind === 'plate') {
    const read = readPlate(text, birth)
    return read && { kind, text, read }
  }
  if (kind === 'house') {
    const read = readHouse(text, birth)
    return read && { kind, text, read }
  }
  const read = birth && readName(text, birth)
  return read ? { kind, text, read } : null
}

const RANK: Record<Verdict, number> = { good: 2, mixed: 1, bad: 0 }

/** Reads a list and puts the best first; lines that cannot be read come back apart. */
export function compare(kind: CompareKind, text: string, birth: DayPlanet | null): { rows: Compared[]; unread: string[] } {
  const lines = compareLines(text)
  const read = lines.map((t) => readFor(kind, t, birth))
  const good = (r: Compared) => (r.kind === 'phone' ? r.read.counts.good - r.read.counts.bad : 0)
  return {
    rows: read.filter((r) => r !== null).sort((a, b) => RANK[b.read.grade] - RANK[a.read.grade] || b.read.score - a.read.score || good(b) - good(a)),
    unread: lines.filter((_, i) => !read[i]),
  }
}
