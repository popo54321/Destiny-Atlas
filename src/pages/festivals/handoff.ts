// A festival another page asks the Festivals page to open with: Today's holy day,
// or a tapped day in the Calendar (ROADMAP J39).
import { makeAsk } from '../../shared/makeAsk.ts'

interface FestivalAsk {
  id: string
  /** The year to show it in. */
  year: number
}

export const { ask: askFestival, peek: peekFestivalAsk, clear: clearFestivalAsk } = makeAsk<FestivalAsk>()
