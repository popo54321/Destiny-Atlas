// The Tibetan art's section of the calendar export.
import { inTibetanRange, tibetanDay } from '../../core/tibetan/calendar.ts'
import type { ExportPerson } from '../../export/calendar/context.ts'
import type { ArtExport } from '../../export/calendar/arts/types.ts'
import { WEEKDAY } from '../../export/calendar/range.ts'
import { isoOf } from '../../core/time/index.ts'
import { FORCES, PEBBLES, dayPair, meetYear, tibetanOf, weekdaysOf } from './tibetan.ts'
import { seatLines, tibetanReading, tibetanText } from './reading.ts'
import { TIBETAN_WORDS } from './words.ts'
import { signOf, yearsBetween } from './yearAhead.ts'

const me = (p: ExportPerson) => tibetanOf(p.chart)
const W = TIBETAN_WORDS.en

export const tibetanExport: ArtExport = {
  id: 'tibetan',
  title: 'Tibetan elements འབྱུང་རྩིས',
  school: () => 'The birth year gives an element to five parts of life, compared with those of each Tibetan year (Janson for the elements; Erlewine and the Dzogchen Community for the comparison). The sentences are the app’s own. Days follow Berzin and Henning, weekdays Benchen and Rabten.',
  timing: () => 'The year turns at Losar by the Phugpa calendar, and a day begins at 5 in the morning where the person was born.',
  profile: (p) => {
    const m = me(p)
    return m ? tibetanText(m, p.name) : W.outside
  },
  reading: (p, today) => {
    const m = me(p)
    return m && tibetanReading(m, today)
  },
  periods: ({ person, from, to }) => {
    const m = me(person)
    if (!m) return []
    return yearsBetween(from, to).filter((y) => y.year > m.year).flatMap((y) => {
      const r = meetYear(m.year, y.year)
      return [`Tibetan ${signOf(y.year, 'en')} year (${isoOf(y.from)} to ${isoOf(y.to)}): ${FORCES.map((f) => `${W.force[f].name} ${W.pebbles(...PEBBLES[r[f]])}`).join('; ')}`, ...seatLines(m, y.year)]
    })
  },
  dayFields: 'date weekday | Tibetan month.day | day animal | the day, by its pair of elements | your weekday',
  days: (ctx) => {
    const m = me(ctx.person)
    const mine = m && weekdaysOf(m.animal)
    return ctx.days.filter((d) => inTibetanRange(d.year)).map((d) => {
      const t = tibetanDay(d)
      const p = dayPair(d)
      const own = !mine ? '–' : d.weekday === mine.best ? 'best' : d.weekday === mine.good ? 'good' : d.weekday === mine.light ? 'routine things' : '–'
      return [`${d.iso} ${WEEKDAY[d.weekday]}`, `${t.month}${t.leapMonth ? ' (first of two)' : ''}.${t.day}${t.twice ? (t.twice === 1 ? ' (first)' : ' (second)') : ''}`, W.animals[t.animal].name, `${W.days.pair[p.pair].mark} (${W.days.pairTerm(p.weekday, p.moon)})`, own].join(' | ')
    })
  },
  notes: () => ['White pebbles mean help and black ones mean take care. They show a tendency and no source adds them up. The day’s pair of elements is the same for everyone. A date can stand twice in a month or be left out.'],
}
