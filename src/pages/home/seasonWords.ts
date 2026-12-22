// The English words of Home's season card. The Thai is in seasonWords.th.ts.
import type { SeasonWords } from './seasonWords.types.ts'
import { TH } from './seasonWords.th.ts'

const EN: SeasonWords = {
  title: {
    newyear: (y) => `New Year ${y}`,
    chinese: (y) => `Chinese New Year ${y}`,
    songkran: (y) => `Songkran ${y}, the Thai New Year`,
  },
  count: (n) => (n > 1 ? `in ${n} days` : n === 1 ? 'tomorrow' : n === 0 ? 'today' : 'just past'),
  newyear: 'See which of the next 12 months look good and which need more care.',
  clashList: (y, animals) => `Birth animals that clash with ${y} on the Thai list (ปีชง): ${animals}.`,
  clashBasis: 'From the birth date you saved, by the Thai list. Many people go to a Chinese temple around Chinese New Year to ask for a smooth year.',
  songkran: (dates) => `${dates}. People go home, make merit, pour water over Buddha images and ask their elders for a blessing.`,
  toYear: 'See the next 12 months',
  toChong: 'Check the clash year',
  toChinese: 'What to offer and do',
  toSongkran: 'What people do at Songkran',
  toPray: 'Find a place to make merit',
}

export const SEASON_WORDS = { en: EN, th: TH }
