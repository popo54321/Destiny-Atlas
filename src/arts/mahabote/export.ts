// Mahabote's section of the calendar export.
import { burmeseDate } from '../../core/burmese/calendar.ts'
import type { ExportPerson } from '../../export/calendar/context.ts'
import type { ArtExport } from '../../export/calendar/arts/types.ts'
import { WEEKDAY } from '../../export/calendar/range.ts'
import { isoOf } from '../../core/time/index.ts'
import { longBurmese } from './calendarWords.ts'
import { dayMark, mahaboteOf, weddingMonth } from './mahabote.ts'
import { mahaboteReading, mahaboteText } from './reading.ts'
import { MAHABOTE_WORDS } from './words.ts'
import { yearLine, yearsBetween } from './yearAhead.ts'

const me = (p: ExportPerson) => mahaboteOf(p.chart)
const W = MAHABOTE_WORDS.en

export const mahaboteExport: ArtExport = {
  id: 'mahabote',
  title: 'Burmese Mahabote မဟာဘုတ်',
  school: () => 'The Burmese year divided by 7 and the weekday of birth give one of seven birth houses. Readings keep to what at least two teachers say (Nyein Aye Lu, Saya Wayda and others), in the app’s own words. The good and slow days are the Burmese calendar’s, where at least two of three sources agree.',
  timing: () => 'Days run from midnight by the reader’s own date, and Wednesday splits at noon. The Burmese year changes on Burmese New Year’s Day, 16 to 18 April.',
  profile: (p) => {
    const m = me(p)
    return m ? mahaboteText(m, p.name) : W.reading.outside
  },
  reading: (p, today) => {
    const m = me(p)
    return m && mahaboteReading(m, today)
  },
  periods: ({ person, from, to }) => {
    const m = me(person)
    return m ? yearsBetween(m.weekday, from, to).map((y) => `Burmese year ${y.my} (${isoOf(y.from)} to ${isoOf(y.to)}): ${yearLine(y.house, 'en')}`) : []
  },
  dayFields: 'date weekday | Burmese date | mark for starting something | month for weddings',
  days: (ctx) =>
    ctx.days.map((d) => {
      const month = weddingMonth(d)
      return [`${d.iso} ${WEEKDAY[d.weekday]}`, longBurmese(burmeseDate(d), 'en').replace(', Burmese year', ','), { good: 'good', slow: 'slow', untilNoon: 'good before noon, slow after', afterNoon: 'slow after noon', none: '–' }[dayMark(d) ?? 'none'], month === 'good' ? 'good' : month === 'lent' ? 'Lent, weddings wait' : '–'].join(' | ')
    }),
  notes: () => ['The marks are the same for everyone. They are for beginnings and important work: the sources name no purposes and forbid nothing. Dates after 2027 are expected, since a board in Burma sets each year’s calendar.'],
}
