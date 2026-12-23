// The words of following a people's customs without its fortune art, and of the fold that holds the rest
// of the world at the end of a list (J100). The Thai is in customsWords.th.ts.
import { TH } from './customsWords.th.ts'
import type { CustomsWords } from './customsWords.types.ts'

const EN: CustomsWords = {
  restOfWorld: (n) => `From the rest of the world (${n})`,
  always: (name) => `Always show ${name} customs`,
  alwaysNote: 'Adds this people’s festivals, charms, signs and the like to your pages. Your readings stay the same.',
  title: 'Customs only: festivals, charms, signs',
  help: 'Tick a people to see its customs on your pages, without its fortune telling. Its festivals also come to Home, Today and the Calendar, and you can turn on reminders for them on the Reminders page. Your readings stay the same.',
  sixNote: 'Festivals, charms and signs',
  ages: 'Special ages',
  ticked: (n) => `${n} ticked`,
  takeAllOff: 'Untick all',
  takenOff: (n) => `${n} unticked`,
  bringBack: 'Undo',
  loading: 'Loading…',
  failed: 'The list couldn’t be loaded. Try again when you are online.',
  moreTags: (n) => `+${n} more`,
}

export const CUSTOMS_WORDS = { en: EN, th: TH }
