// The words of following a people's customs without its fortune art, and of the fold that holds the rest
// of the world at the end of a list (J100). The Thai is in customsWords.th.ts.
import { TH } from './customsWords.th.ts'
import type { CustomsWords } from './customsWords.types.ts'

const EN: CustomsWords = {
  restOfWorld: (n) => `From the rest of the world (${n})`,
  always: (name) => `Always show ${name} customs`,
  alwaysNote: 'Adds this people’s festivals, charms, signs and the like to your pages. Your readings stay the same.',
  title: 'Customs: festivals, charms, signs',
  help: 'The traditions you chose above are ticked for you and stay on. Tick any other people to see its customs too, without its fortune telling. Those festivals also come to Home, Today and the Calendar, and you can turn on reminders for them on the Reminders page. Your readings stay the same.',
  sixNote: 'Festivals, charms and signs',
  ages: 'Special ages',
  comesWith: (name) => `Comes with your ${name} arts`,
  locked: (name) => `You chose ${name} above, so its customs are always on. To take them off, choose other traditions above in place of ${name}.`,
  lockedAll: 'You chose Everything above, so these customs are always on. To take them off, choose only the traditions you want.',
  ticked: (n) => `You ticked ${n}`,
  takeAllOff: 'Untick all',
  takenOff: (n) => `${n} unticked`,
  bringBack: 'Undo',
  loading: 'Loading…',
  failed: 'The list couldn’t be loaded. Try again when you are online.',
  moreTags: (n) => `+${n} more`,
}

export const CUSTOMS_WORDS = { en: EN, th: TH }
