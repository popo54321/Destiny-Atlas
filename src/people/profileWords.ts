// The English words of the person's profile page. The Thai is in profileWords.th.ts.
import type { ProfileWords } from './profileWords.types.ts'
import { TH } from './profileWords.th.ts'

const EN: ProfileWords = {
  loadedFrom: (n, x, name) => `Loaded ${n} ${x} from ${name}.`,
  addPerson: '+ Add person',
  downloadAll: 'Save people to a file',
  loadFromFile: 'Open people from a file',
  unlock: (label) => `🔓 Unlock ${label}`,
  lock: (label) => `🔒 Lock ${label}`,
  removeFromThisBrowser: (label, vows) => `Remove ${label} from this browser? Their dream diary, if there is one, goes too.${vows ? ` So ${vows === 1 ? 'does the promise' : `do the ${vows} promises`} in My promises and thanks.` : ''}`,
  remove: (label) => `Remove ${label}`,
  exampleNote: 'The date and place below are only an example. Change them to your own and your readings appear.',
  exampleIsRight: 'They are right, and I don’t know the time',
  storageNote: 'Everything stays in this browser; nothing is sent anywhere. Save a file to keep a backup or to move your people to another device. The file also holds their dream diary and promises, so keep it somewhere private.',
  lockedNote: (label) => `${label} is locked, so these birth details cannot be changed or removed by accident. To edit them, tap Unlock at the bottom of this page.`,
  yourChineseBirthChart: 'Your Chinese birth chart in short: one column each for the year, month, day and hour you were born, with its element and animal underneath. Open the reading to see what they mean for you.',
  thisIsYouMarked: 'This is you, marked “me” in the list at the top of the page.',
  thisPersonIsMe: 'This person is me',
  today: (name) => (name ? `See today for ${name}` : 'See today’s luck'),
  read: (name) => (name ? `See ${name}’s reading →` : 'See the full reading →'),
}

export const PROFILE_WORDS = { en: EN, th: TH }
