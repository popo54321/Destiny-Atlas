// A part of Readings another page asks for: a culture (Home's buttons), or an art to open (the house
// chart from Lucky home and the compass).
import type { ArtId } from '../../arts/ids.ts'
import { makeAsk } from '../../shared/makeAsk.ts'
import { saveGroupChoice, type GroupId } from '../../systems/groups.ts'

interface ReadingAsk {
  culture: GroupId
  art?: ArtId
}

const { ask, peek: peekReadingAsk, clear: clearReadingAsk } = makeAsk<ReadingAsk>()
export { peekReadingAsk, clearReadingAsk }

/** Opens Readings on a culture, or on one art of it, the next time it opens. */
export function askReading(what: ReadingAsk): void {
  saveGroupChoice(what.culture)
  ask(what)
}
