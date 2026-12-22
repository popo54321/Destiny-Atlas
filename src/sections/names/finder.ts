// The working of the name finder (ROADMAP J41), without React. The names and their meanings are
// in firstNames.ts; the rules are the name checker's own (check.ts), so a name found here gets the
// same answer when it is checked. The birth day decides which names are shown at all (none with a
// bad-luck letter), and the wish decides which come first: by the first letter's ทักษา place and by
// what the name means.
import { BEST_PLACES, readName, type DayPlanet, type NameRead, type Place } from './check.ts'
import { FIRST_NAMES, NICKNAMES, ROOTS, type FirstName, type Theme, type Usual } from './firstNames.ts'

export type { FirstName, Usual }

export type Wish = 'any' | 'honour' | 'money' | 'support' | 'health' | 'home' | 'work' | 'people'

/** Each wish: the ทักษา place its first letter should come from, and the meanings that suit it. */
const WISH: Record<Exclude<Wish, 'any'>, { place: Place; about: readonly Theme[] }> = {
  honour: { place: 'เดช', about: ['strong', 'honour'] },
  money: { place: 'ศรี', about: ['wealth', 'good'] },
  support: { place: 'มนตรี', about: ['good', 'kind'] },
  health: { place: 'อายุ', about: ['lasting', 'joy'] },
  home: { place: 'มูละ', about: ['lasting', 'wealth'] },
  work: { place: 'อุตสาหะ', about: ['grow', 'wise'] },
  people: { place: 'บริวาร', about: ['kind', 'joy'] },
}
export const WISHES: readonly Wish[] = ['any', 'money', 'honour', 'support', 'health', 'home', 'work', 'people']

/** The place a wish asks the first letter to come from; null when any of the best three will do. */
export const wishPlace = (wish: Wish): Place | null => (wish === 'any' ? null : WISH[wish].place)

export type NameKind = 'first' | 'nick'
/** Syllables; 4 stands for four or more. */
export type Length = 1 | 2 | 3 | 4

export interface FindChoice {
  wish: Wish
  kind: NameKind
  usual: Usual
  /** For a baby, the names more usual among grandparents come lower. */
  baby: boolean
  /** A first letter, or '' for any. */
  letter: string
  length: Length | null
  surname: string
}
export const NO_CHOICE: FindChoice = { wish: 'any', kind: 'first', usual: 'a', baby: true, letter: '', length: null, surname: '' }

export interface Found {
  entry: FirstName
  read: NameRead
  /** The first letter is in the place the wish asks for (for any wish, one of the best three). */
  letterFits: boolean
  /** The meaning suits the wish. Never true for any wish. */
  meaningFits: boolean
}

/** A surname as it is added to a name: Thai text only, one space between words. */
export const cleanSurname = (s: string): string => s.replace(/[^ก-๎\s]/g, ' ').trim().replace(/\s+/g, ' ')

/** A name with the surname after it, as the checker and the list to compare read it. A nickname goes without. */
export const withSurname = (name: string, c: Pick<FindChoice, 'surname' | 'kind'>): string => (c.kind === 'first' ? `${name} ${cleanSurname(c.surname)}`.trim() : name)

const lengthOf = (e: FirstName): Length => Math.min(e.syllables, 4) as Length

/** What a name is worth for a wish: the checker's score, then the first letter, then the meaning, less for an older name when it is for a baby. */
const worth = (f: Found, baby: boolean) => f.read.score + (f.letterFits ? 1 : 0) + (f.meaningFits ? 0.6 : 0) - (baby && f.entry.older ? 1 : 0)

/** Every name with no bad-luck letter for the birth day that passes the choices, the best fit for the wish first. */
export function findNames(birth: DayPlanet, c: FindChoice): Found[] {
  const found: Found[] = []
  for (const entry of c.kind === 'nick' ? NICKNAMES : FIRST_NAMES) {
    if (c.usual !== 'a' && entry.usual !== 'a' && entry.usual !== c.usual) continue
    if (c.length && lengthOf(entry) !== c.length) continue
    const read = readName(withSurname(entry.name, c), birth)
    if (!read?.first || read.badGiven.length) continue
    if (c.letter && read.first.ch !== c.letter) continue
    const { place } = read.first
    const letterFits = c.wish === 'any' ? BEST_PLACES.includes(place) : place === WISH[c.wish].place
    const meaningFits = c.wish !== 'any' && entry.about.some((t) => WISH[c.wish as Exclude<Wish, 'any'>].about.includes(t))
    found.push({ entry, read, letterFits, meaningFits })
  }
  return found.sort((a, b) => worth(b, c.baby) - worth(a, c.baby) || (a.entry.name < b.entry.name ? -1 : 1))
}

/** The first letters that still give a name with the other choices, in the order of the alphabet. */
export const lettersLeft = (birth: DayPlanet, c: FindChoice): string[] => [...new Set(findNames(birth, { ...c, letter: '' }).map((f) => f.read.first!.ch))].sort()

/** The words a name is made of with what each means; empty when the name is one word. */
export const wordsOf = (e: FirstName): { word: string; en: string; th: string }[] => (e.words.length < 2 ? [] : e.words.map((word) => ({ word, en: ROOTS[word][0], th: ROOTS[word][1] })))
