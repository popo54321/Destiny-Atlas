// What a picture to share says (ROADMAP J40). Each page fills in a card without any name; names
// and birthdays come in only through withPeople, which is asked for exactly what was turned on.
import type { Tone } from '../../core/tone/index.ts'
import type { PictureWords } from './words.types.ts'

export interface ShareCard {
  /** The small line above the title: "Today", "Good days for a wedding". */
  over: string
  title: string
  badge?: { text: string; tone: Tone }
  lines: string[]
  /** Rows of an answer: a day and its grade, an art and its score. */
  rows?: { text: string; value: string; tone?: Tone; /** 0 to 100, drawn as a bar. */ bar?: number; /** A colour, drawn as a round spot before the value. */ dot?: string }[]
  /** Lists under a heading each, a mark before every line: a tick for good, an exclamation mark for care. */
  marked?: { head: string; tone: 'good' | 'hard'; lines: string[] }[]
  /** Rows of figures under each other, such as the nine rows of เลข ๗ ตัว. */
  grid?: { label: string; cells: readonly (string | number)[] }[]
  /** A bar for each part, with its figure at the end; the bars are measured against `max`. */
  chart?: { max: number; bars: { label: string; value: number }[] }
  colours?: { hex: string; name: string }[]
  /** Small print under the rest: whose reading it is. */
  who?: string[]
}

export interface CardPerson {
  name: string
  /** The birthday in words, or missing when it isn't known. */
  born?: string
}

export interface CardChoices {
  names: boolean
  birth: boolean
}

/** The card with the names or birthdays the person turned on; with nothing on, the card as the page made it. */
export function withPeople(card: ShareCard, people: readonly CardPerson[], on: CardChoices, w: Pick<PictureWords, 'born' | 'forWhom'>, titled?: (names: string[]) => string): ShareCard {
  if (!people.length || (!on.names && !on.birth)) return card
  const names = people.map((p) => p.name)
  const who: string[] = []
  if (on.birth)
    for (const p of people) {
      // Without the name, the birthday stands on its own.
      if (p.born) who.push(on.names ? w.born(p.name, p.born) : p.born)
    }
  else if (on.names && !titled) who.push(...names.map(w.forWhom))
  return { ...card, title: on.names && titled ? titled(names) : card.title, who }
}
