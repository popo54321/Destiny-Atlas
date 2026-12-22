// The English words of the Zi Wei reading views. The Thai is in viewWords.th.ts.
import type { ZiweiViewWords } from './viewWords.types.ts'
import { TH } from './viewWords.th.ts'

const EN: ZiweiViewWords = {
  ziWeiDouShu: 'Zi Wei Dou Shu',
  needsBirthTime: 'Zi Wei Dou Shu needs the birth time: the two-hour period of birth decides the Life palace and where most stars fall. Add a birth time to see the chart.',
  male: 'Male',
  female: 'Female',
  and: ' and ',
  profileReading: 'Profile reading',
  noMainStar: 'no main star',
  yearLabel: (y) => `Year ${y}`,
  yearBack: 'The year before',
  yearNext: 'The year after',
  monthLabel: (m) => `Chinese month ${m}`,
  monthBack: 'The month before',
  monthNext: 'The month after',
  backToNow: 'Back to now',
  yearList: (y) => `${y}, area by area`,
  wholeYear: 'The whole year',
  monthFeel: { good: 'Good', neutral: 'Ordinary', caution: 'Take care' },
  monthText: (start, area) => `it starts on ${start}, and is mostly about ${area}`,
}

export const ZIWEI_VIEW_WORDS = { en: EN, th: TH }
