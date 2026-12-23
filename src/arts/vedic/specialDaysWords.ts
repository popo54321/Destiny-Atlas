// The English words of the Indian special days (specialDays.ts). The Thai is in specialDaysWords.th.ts.
import { SHORT_DAYS_EN } from '../../i18n/dates.ts'
import type { SpecialDaysWords } from './specialDaysWords.types.ts'
import { TH } from './specialDaysWords.th.ts'

const GOLD = 'People in India buy gold or start saving at this time.'
const REPEAT = 'Good for buying gold, a home or a car, investing, opening a business or giving to charity. Put off borrowing, lawsuits and any treatment that can wait.'

const EN: SpecialDaysWords = {
  term: { guruPushya: 'Guru Pushya', raviPushya: 'Ravi Pushya', amrita: 'Amrita Siddhi', sarvartha: 'Sarvartha Siddhi', twofold: 'Dwipushkar', threefold: 'Tripushkar' },
  name: {
    guruPushya: 'A time for gold and savings',
    raviPushya: 'A time for gold and savings',
    amrita: 'A very good time to begin',
    sarvartha: 'Good for most things',
    twofold: 'What you do now is said to happen twice',
    threefold: 'What you do now is said to happen three times',
  },
  use: (kind, wd) =>
    kind === 'guruPushya' ? `${GOLD} Not used for weddings.`
      : kind === 'raviPushya' ? GOLD
        : kind === 'amrita' ? `Sign, apply, or start what matters to you.${wd === 2 ? ' Not for moving in, starting to build or buying a car on a Tuesday.' : wd === 6 ? ' Not for travel or buying iron on a Saturday.' : ''}`
          : kind === 'sarvartha' ? `Start something new or get your errands done.${wd === 2 ? ' Don’t buy a car on a Tuesday, though.' : wd === 6 ? ' Don’t buy iron on a Saturday, though.' : ''}`
            : REPEAT,
  cell: 'Gold',
  legend: 'a day people buy gold or start saving',
  helps: (kind) =>
    kind === 'guruPushya' || kind === 'raviPushya' ? 'This is the time people in India choose for gold and savings, and it helps most other starts too.'
      : kind === 'amrita' ? 'The weekday and the Moon’s star make this a very good time to begin.'
        : kind === 'sarvartha' ? 'The weekday and the Moon’s star make this a good time for most things.'
          : `What you do at this time is said to happen ${kind === 'twofold' ? 'twice' : 'three times'}, which is welcome here.`,
  harms: (kind, treatment) => `What you do at this time is said to happen ${kind === 'twofold' ? 'twice' : 'three times'}, so ${treatment ? 'treatment that can wait is put off. Don’t delay anything urgent.' : 'this is better left for another day.'}`,
  monthTitle: 'Special days this month',
  monthNone: 'None this month.',
  monthNote: 'Open a day to see what to do with it.',
  date: (wd, day) => `${SHORT_DAYS_EN[wd]} ${day}:`,
}

export const SPECIAL_DAYS = { en: EN, th: TH }
