// Thai เลขศาสตร์ (Thai popular number lore): the value of every Thai letter, vowel and tone mark,
// name sums, the กาลกิณี letter check, and the phone-number and car-plate method.
import * as S from 'suriyayatra'

/**
 * The letter table of เลขศาสตร์. Checked against sinsae.com, s-momclub.com and
 * programcalculator.com, which agree on every sign they list. ไม้ตรี (๊) is missing from those
 * three; 7 is the value common tables give it.
 */
const ROWS: [number, string][] = [
  [1, 'กดถทภฤ' + 'าำุ' + '่'],
  [2, 'ขงชบป' + 'เแู' + '้'],
  [3, 'ฆตฑฒฃ' + '๋'],
  [4, 'คธญรษ' + 'ะโัิ'],
  [5, 'ฉฌณนมหฎฮฬ' + 'ึ'],
  [6, 'จลวอ' + 'ใ'],
  [7, 'ซศส' + 'ีื' + '๊'],
  [8, 'ยผฝพฟ' + '็'],
  [9, 'ฏฐ' + 'ไ' + '์'],
]
const THAI_VALUE: Record<string, number> = {}
for (const [v, chars] of ROWS) for (const c of chars) THAI_VALUE[c] = v
export const THAI_TABLE = ROWS.map(([v, chars]) => ({ value: v, chars: [...chars] }))

/** Thai letters with no agreed value in the common tables (left out of the sum, and shown). */
const isThaiLetter = (c: string) => /[ก-๎]/.test(c) && !/[๐-๙]/.test(c)

interface ThaiWord {
  word: string
  letters: { ch: string; value: number }[]
  total: number
}

export interface ThaiName {
  /** The title in front (นาย, นาง, นางสาว …), left out of the sum; '' when there is none. */
  title: string
  words: ThaiWord[]
  total: number
  /** Characters that have no value in the table, such as ฅ, ฦ or ๆ. */
  skipped: string[]
}

/** Normalises นิคหิต + สระอา typed as two marks into สระอำ. */
export const norm = (s: string) => s.normalize('NFC').replace(/ํา/g, 'ำ')

/** Titles in front of a Thai name, longest first. */
const TITLES = ['นางสาว', 'เด็กชาย', 'เด็กหญิง', 'น.ส.', 'ด.ช.', 'ด.ญ.', 'นาย', 'นาง', 'คุณ', 'ดร.', 'ดช.', 'ดญ.', 'นส.', 'ด.ช', 'ด.ญ', 'น.ส']
const LATIN_TITLE = /^(mr|mrs|ms|miss|dr)\.?\s+(?=\S)/i
/** Given names that only look as if they start with a title. */
const NOT_A_TITLE = /^(นางเยาว์|นางนวล|นางฟ้า)(\s|$)/

/**
 * Splits a title off the front of a name: "นายสมชาย ใจดี" gives "นาย" and "สมชาย ใจดี". A title is part
 * of the paperwork, not of the name, so it is never counted. คุณ and the Latin titles need a space
 * after them (คุณากร is a name), and a title is only taken when a name is left (นายิกา and นายก stay whole).
 */
export function splitTitle(name: string): { title: string; name: string } {
  const s = norm(name).trim()
  const latin = LATIN_TITLE.exec(s)
  if (latin) return { title: latin[0].trim(), name: s.slice(latin[0].length).trim() }
  if (NOT_A_TITLE.test(s)) return { title: '', name: s }
  for (const title of TITLES) {
    if (!s.startsWith(title)) continue
    const after = s.slice(title.length)
    const rest = after.trim()
    if (!rest) break
    if (/^\s/.test(after) || title.includes('.')) return { title, name: rest }
    // Typed without a space: a name must follow, not a vowel sign or a single letter.
    if (title !== 'คุณ' && /^[ก-ฮเแโใไ][ก-๎]/.test(rest)) return { title, name: rest }
  }
  return { title: '', name: s }
}

export function thaiName(full: string): ThaiName | null {
  const { title, name } = splitTitle(full)
  const words = norm(name)
    .split(/\s+/)
    .map((w) => [...w].filter((c) => /[฀-๿]/.test(c)).join(''))
    .filter(Boolean)
  if (!words.length) return null
  const skipped = new Set<string>()
  const out = words.map((word): ThaiWord => {
    const letters = [...word]
      .filter((ch) => {
        if (THAI_VALUE[ch]) return true
        if (isThaiLetter(ch)) skipped.add(ch)
        return false
      })
      .map((ch) => ({ ch, value: THAI_VALUE[ch] }))
    return { word, letters, total: letters.reduce((a, l) => a + l.value, 0) }
  })
  return { title, words: out, total: out.reduce((a, w) => a + w.total, 0), skipped: [...skipped] }
}

// ---------- กาลกิณี letters ----------

/** Thai letters of each weekday planet in ทักษา. Group 1 (Sun) is all vowels and อ. */
export const PLANET_LETTERS: Record<S.DayPlanet, string> = {
  1: 'อะาำิีึืุูเแโใไัฤฦ',
  2: 'กขฃคฅฆง',
  3: 'จฉชซฌญ',
  4: 'ฎฏฐฑฒณ',
  5: 'บปผฝพฟภม',
  6: 'ศษสหฬฮ',
  7: 'ดตถทธน',
  8: 'ยรลว',
}

/** The ทักษา group (the weekday planet) a Thai letter or vowel belongs to; undefined for tone marks and signs that no group holds. */
export function letterGroup(ch: string): S.DayPlanet | undefined {
  for (const k of Object.keys(PLANET_LETTERS)) {
    const p = Number(k) as S.DayPlanet
    if (PLANET_LETTERS[p].includes(ch)) return p
  }
  return undefined
}

export interface Kalakini {
  dayTh: string
  planet: S.DayPlanet
  letters: string
  /** Kalakini letters found in the name. */
  found: string[]
}

/** The กาลกิณี (misfortune) letters for a birth day and which of them appear in a Thai name. */
export function kalakini(name: string, birth: { year: number; month: number; day: number }, time: { hour: number; minute: number } | null): Kalakini {
  const t = time ? S.birthTaksa(birth, time.hour, time.minute) : S.birthTaksa(birth)
  const planet = t.places['กาลกิณี']
  const letters = PLANET_LETTERS[planet]
  const found = [...new Set([...splitTitle(name).name].filter((c) => letters.includes(c)))]
  return { dayTh: t.dayTh, planet, letters, found }
}

/** The planet of the birth day by the Thai day (from 06:00, with Wednesday night apart): the planet in the first place of ทักษา. */
export function birthPlanet(birth: { year: number; month: number; day: number }, time: { hour: number; minute: number } | null): S.DayPlanet {
  return (time ? S.birthTaksa(birth, time.hour, time.minute) : S.birthTaksa(birth)).places['บริวาร']
}

// ---------- Phone numbers and car plates ----------

export interface PhoneCheck {
  digits: string
  total: number
  /** Adjacent pairs of the last seven digits. */
  pairs: string[]
  /** True when the number was typed with Thailand's country code, which reads as 0. */
  fromAbroad: boolean
}

/**
 * The digits of a phone number as dialled in Thailand: Thai digits, spaces and dashes are fine, and
 * the country code (+66, 0066, or a bare 66 as phones often save it) reads as 0. A Thai number never
 * starts with 6 without the 0, so a bare 66 with 10 to 12 digits is always the country code.
 */
export function phoneDigits(input: string): { digits: string; fromAbroad: boolean } {
  const digits = toArabic(input).replace(/\D/g, '')
  const bare = digits.replace(/^00(?=66)/, '')
  const coded = bare !== digits || (bare.startsWith('66') && (/^\s*[+＋]/.test(input) || (bare.length >= 10 && bare.length <= 12)))
  // "+66 (0) 81 …" already has its 0.
  return coded ? { digits: '0' + bare.slice(2).replace(/^0/, ''), fromAbroad: true } : { digits, fromAbroad: false }
}

/**
 * The common Thai method for a mobile number: add all ten digits, and read the six adjacent
 * pairs of the last seven digits (the three-digit prefix belongs to the network, not to you).
 */
export function phoneCheck(input: string): PhoneCheck | null {
  const { digits, fromAbroad } = phoneDigits(input)
  if (digits.length < 7) return null
  const total = addDigits(digits)
  return { digits, total, pairs: pairsOf(digits.slice(-7)), fromAbroad }
}

/** The neighbouring pairs of a run of digits: 4567 gives 45, 56, 67. */
export const pairsOf = (digits: string): string[] => Array.from({ length: Math.max(0, digits.length - 1) }, (_, i) => digits.slice(i, i + 2))

/** All the digits added once: 5900 gives 14. */
export const addDigits = (digits: string): number => [...digits].reduce((a, c) => a + Number(c), 0)

export interface PlateCheck {
  letters: { ch: string; value: number }[]
  /** Every digit, with the one in front of the letters on newer plates. */
  digits: string
  /** The digits after the letters, which Wongnai's digits-only way adds up: 5900 in 4กข 5900. */
  tail: string
  /** Letters and every digit together. */
  total: number
}

/**
 * Car plate: the Thai letters by the letter table and the digits. A province typed along with it
 * (กรุงเทพมหานคร, before or after the digits) is left out.
 */
export function plateCheck(input: string): PlateCheck | null {
  // "ก ข 1234" and "กข 1234" are the same plate.
  const s = toArabic(norm(input)).replace(/([ก-ฮ])[\s.-]+(?=[ก-ฮ](?:[\s\d.-]|$))/g, '$1')
  // The letters: the first run of one to three consonants that stands on its own.
  const m = /(^|[^ก-๎])([ก-ฮ]{1,3})(?![ก-๎])/.exec(s)
  const letters = m ? [...m[2]].filter((c) => THAI_VALUE[c]).map((ch) => ({ ch, value: THAI_VALUE[ch] })) : []
  const digits = s.replace(/\D/g, '')
  if (!digits && !letters.length) return null
  const tail = m ? s.slice(m.index + m[0].length).replace(/\D/g, '') : digits
  return { letters, digits, tail, total: letters.reduce((a, l) => a + l.value, 0) + addDigits(digits) }
}

export const toArabic = (s: string) => s.replace(/[๐-๙]/g, (c) => String(c.charCodeAt(0) - 0x0e50))

/** Normalise a pair to its smaller-first key, as pair tables list reversed pairs together. */
export const pairKey = (p: string) => (p[0] <= p[1] ? p : p[1] + p[0])
