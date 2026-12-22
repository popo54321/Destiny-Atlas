// The English words of the month's good days. The Thai is in words.th.ts.
import type { MonthPurpose } from './monthList.ts'
import type { MonthdaysWords } from './words.types.ts'
import { TH } from './words.th.ts'

const FOR: Record<MonthPurpose, string> = { car: 'a new car', wedding: 'a wedding', housewarming: 'a house-warming', business: 'opening a shop', haircut: 'a haircut' }

const EN: MonthdaysWords = {
  title: 'Best days by month',
  forEveryone: 'The best days by Thai custom, the same for everyone.',
  pickPurpose: 'What for',
  purpose: { car: 'New car', wedding: 'Wedding', housewarming: 'House-warming', business: 'Opening a shop', haircut: 'Haircut' },
  listTitle: (p, month) => `Good days for ${FOR[p]}, ${month}`,
  time: 'Best time: ',
  few: 'There are few good days here. These are mixed, and usable if you can’t wait:',
  noGood: 'No good day here. These are mixed, and usable if you can’t wait:',
  none: 'No usable day is left this month. Try the next one.',
  restOfMonth: 'From today to the end of the month.',
  mine: 'Find days that suit me',
  mineNote: 'This list doesn’t look at your birth date. A day on it can still be your unlucky weekday.',
  yearDays: (month) => `Lucky and unlucky weekdays, ${month}`,
  yearDaysNote: 'Each Thai year, changing on 16 April, has its own.',
  kala: {
    thongchai: { name: 'วันธงชัย', what: 'Best for starting things' },
    athibodi: { name: 'วันอธิบดี', what: 'Good for a new post and for seeing bosses' },
    ubat: { name: 'วันอุบาทว์', what: 'Avoid for happy events' },
    lokawinat: { name: 'วันโลกาวินาศ', what: 'Avoid most of all' },
  },
  clash: 'Some dates are in both a lucky and an unlucky row. Some websites call them good days, but many books say to avoid them, so the list above leaves them out.',
  wholeYear: 'The whole year, with a picture to share',
  noDates: 'none',
}

export const MONTHDAYS_WORDS = { en: EN, th: TH }
