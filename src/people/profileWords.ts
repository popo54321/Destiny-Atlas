// The English words of the person's profile page. The Thai is in profileWords.th.ts.
import { PRIVACY_NOTE } from './privacyNote.ts'
import type { ProfileWords } from './profileWords.types.ts'
import { TH } from './profileWords.th.ts'

const EN: ProfileWords = {
  opened: ({ loaded, stayed, left, mended, kept, choices }, file, ask) => {
    const of = (n: number) => (n === 1 ? '1 person' : `${n} people`)
    return [
      loaded > 0 && `Loaded ${of(loaded)} from ${file}.`,
      stayed > 0 && `${of(stayed)} stayed as they are on this device, where the details are newer than in the file, or locked.`,
      left > 0 && `${of(left)} in the file could not be read and ${left === 1 ? 'was' : 'were'} left out.`,
      mended > 0 && `The name, date, time or place of ${of(mended)} could not be read and is left blank, so check their birth details.`,
      choices && 'Your choices came too, such as what to see, the language and the reminders.',
      choices && ask && 'Android asks before it shows reminders, so open Reminders and turn one off and on again.',
      !kept && 'This device has no room to keep the file’s details. They will be gone when you close the app.',
    ].filter(Boolean).join(' ')
  },
  addPerson: '+ Add person',
  downloadAll: 'Save people to a file',
  loadFromFile: 'Open people from a file',
  unlock: (label) => `🔓 Unlock ${label}`,
  lock: (label) => `🔒 Lock ${label}`,
  removeFromThisBrowser: (label, vows) => `Remove ${label} from this browser? Everything saved for them goes too: their dream diary, names, numbers and homes${vows ? `, and ${vows === 1 ? 'the promise' : `the ${vows} promises`} in My promises and thanks` : ''}.`,
  remove: (label) => `Remove ${label}`,
  needsDate: 'Put in the birth date below, and the readings appear.',
  storageNote: `${PRIVACY_NOTE.en} Saving a file is the only backup and the only way to another phone. It holds everyone here, with their birth details, names, numbers, homes, dream diary and promises, and your choices in the app, so keep it somewhere private.`,
  lockedNote: (label) => `${label} is locked, so these birth details cannot be changed or removed by accident. To edit them, tap Unlock at the bottom of this page.`,
  yourChineseBirthChart: 'Your Chinese birth chart in short: one column each for the year, month, day and hour you were born, with its element and animal underneath. Open the reading to see what they mean for you.',
  thisIsYouMarked: 'This is you, marked “me” in the list at the top of the page.',
  thisPersonIsMe: 'This person is me',
  today: (name) => (name ? `See today for ${name}` : 'See today’s luck'),
  read: (name) => (name ? `See ${name}’s reading →` : 'See the full reading →'),
}

export const PROFILE_WORDS = { en: EN, th: TH }
