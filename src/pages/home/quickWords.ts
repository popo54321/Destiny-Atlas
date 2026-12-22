// The English words of Home's short way in. The Thai is in quickWords.th.ts.
import type { QuickWords } from './quickWords.types.ts'
import { TH } from './quickWords.th.ts'

const EN: QuickWords = {
  title: 'See your own luck today',
  birthDate: 'Your birth date',
  see: 'See my luck today',
  later: 'The date is enough to start. You can add the time and place later. It all stays on this device.',
  orWeekday: 'Or just today’s colours: pick the weekday you were born on.',
  day: { 1: 'Sunday', 2: 'Monday', 3: 'Tuesday', 4: 'Wednesday (day)', 8: 'Wednesday (night)', 5: 'Thursday', 6: 'Friday', 7: 'Saturday' },
  dayStarts: 'The Thai day starts at 06:00, so if you were born before that, pick the day before. Wednesday night starts at 18:00.',
  coloursFor: (day) => `Today’s colours if you were born on a ${day}`,
  avoid: 'Colours to skip',
  restsOn: (day) => `This rests on your weekday of birth alone, by the Thai rule, so everyone born on a ${day} gets the same. For a reading of your own, put in your birth date above.`,
  clear: 'Clear my choice',
  general: 'Today’s reading for everyone',
}

export const QUICK_WORDS = { en: EN, th: TH }
