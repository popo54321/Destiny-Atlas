// The words of the trip and moving planner. The Thai is in words.th.ts.
import { andList } from '../../../core/text/index.ts'
import { MONTHS_EN, shortDate } from '../../../i18n/dates.ts'
import type { Lang } from '../../../i18n/lang.ts'
import { PALACE_EN } from '../../../core/luoshu/index.ts'
import type { YMD } from '../../../core/time/index.ts'
import { byMonth } from './byMonth.ts'
import type { TripWords } from './words.types.ts'
import { TH } from './words.th.ts'

const date = (d: YMD) => shortDate(d, 'en')
/** Days that follow a dated window: "5, 11 and 12 Feb", with no year. */
const dates = (ds: YMD[]) => byMonth(ds).map(({ month, days }) => `${andList(days.map(String))} ${MONTHS_EN[month - 1].slice(0, 3)}`).join('; ')
const why = (xs: string[]) => (xs.length ? ` (${xs.join(', ')})` : '')

export const EN: TripWords = {
  title: 'Lucky trips and moving house',
  term: '祐気取り · 引っ越し',
  jump: 'Plan a lucky trip or a move',
  intro: 'In this Japanese art, travelling in a direction that suits you is a way to bring luck home. Say where you live and how long you’ll be away, and see when and which way to go.',
  home: 'Where you live now',
  homeNote: 'This starts from your birth place. Change it if you live somewhere else. The app doesn’t save it.',
  homeMissing: 'Choose the town you live in first.',
  birthPlace: (name) => `${name} (your birth place)`,
  thailand: 'Thailand',
  length: 'What are you planning?',
  lengths: { day: 'Out and back in a day', short: 'One to three nights', long: 'Four nights or more', move: 'Moving house' },
  to: 'Where to?',
  anywhere: 'Show me the good directions',
  directions: 'I know the direction',
  counts: {
    day: 'For a day trip close to home, only the day has to suit you.',
    month: 'For a trip like this, the month is what counts.',
    year: 'For a trip this long or this far, the year is what counts, and a good month makes it better.',
    move: 'A move needs a good year and a good month at the same time.',
  },
  side: PALACE_EN,
  distance: (o) => `${o.town} lies to the ${PALACE_EN[o.side]} of ${o.home}, about ${o.km.toLocaleString('en-GB')} km away.`,
  towards: (s) => `Going ${PALACE_EN[s]} from your home.`,
  edge: (a, b) => `It is almost on the line between ${PALACE_EN[a]} and ${PALACE_EN[b]}, so only times that suit both are called good here.`,
  tooNear: (town) => `${town} is so close that the direction depends on exactly where your home is. Open a map with north at the top, see which way the place lies from your bed, and choose that direction above.`,
  range: (a, b) => `${date(a)} to ${date(b)}`,
  setOff: (ds) => `Good days to set off: ${dates(ds)}.`,
  moveIn: (ds) => `Good days to move: ${dates(ds)}.`,
  keepShort: (w) => `The year is against this direction${why(w)}, so keep the stay short.`,
  head: { good: 'Good times to go', fine: 'Times with nothing against them, though not especially lucky' },
  dayHead: 'Good days for this trip in the next two months',
  noDay: 'No day in the next two months suits this direction. An ordinary day out is fine all the same.',
  yearAgainst: (w) => `For the next year this direction has the year against it${why(w)}. You can still go: treat it as a place to visit and come home from, not one to move to.`,
  clearMonths: 'The best months to visit, when nothing in the month is against it',
  noTime: 'No time in the next year suits this direction. If your trip is already booked, go and enjoy it.',
  noMove: 'No month in the next two years suits a move in this direction. If you can wait or choose another area, do. If you can’t, pick a month from your own plans and take the move slowly.',
  detour: 'People in old Japan had a way round this. They spent a night somewhere in another direction first, then went on from there, so they never travelled straight in the bad direction.',
  centre: (d) => `Your own star is in the centre until ${date(d)}, and this art gives no good direction for a move until then. Wait if you can. If you can’t, choose a month with nothing against it.`,
  turns: (d, w, move) => `From ${date(d)} the year turns against this direction${why(w)}. ${move ? 'If you plan to move this way, do it before then.' : 'After that it is still fine for a visit, but choose the month with care.'}`,
  goodSides: {
    day: 'Good directions for a day out in the next two months',
    short: 'Good directions for one to three nights in the next year',
    long: 'Good directions for a long trip in the next year',
    move: 'Good directions for a move in the next two years',
  },
  noSides: 'No direction is good in this time. Choose a place above to see when nothing is against it.',
  soonest: (ds) => `Next good days: ${dates(ds)}.`,
  towns: (ns) => `For example ${andList(ns)}.`,
  how: 'How this is worked out',
  howText: [
    'Directions run from your home along the shortest line over the globe, with north where maps put it. North, east, south and west are 30° wide each, and the four corners 60°. Some teachers use compass north or other widths.',
    'Trips out and back within 200 km go by the day (日盤). One to three nights, or 200 km and more, go by the month (月盤). Four nights and more, or 500 km and more, go by the year (年盤). A move needs the year and the month to agree. Teachers draw these lines in different places, so take them as a guide.',
    'The months here are the Japanese solar months, which start between the 4th and the 8th. The old custom of going round a bad direction is called 方違え. Town positions are from GeoNames (CC BY 4.0) and are for the middle of each town.',
  ],
}

export const TRIP_WORDS: Record<Lang, TripWords> = { en: EN, th: TH }
