// Java and Bali's section of the calendar export.
import { valueOf } from '../../core/javabali/cycle.ts'
import { baliMoon } from '../../core/javabali/moon.ts'
import type { ExportPerson } from '../../export/calendar/context.ts'
import type { ArtExport } from '../../export/calendar/arts/types.ts'
import { WEEKDAY } from '../../export/calendar/range.ts'
import { daysOf } from './birth.ts'
import { dayName, moonLine, weekLine } from './calendarWords.ts'
import { openingOn, stepOn } from './javabali.ts'
import { javabaliReading, javabaliText } from './reading.ts'
import { JAVABALI_WORDS } from './words.ts'

const me = (p: ExportPerson) => daysOf(p.chart)
const W = JAVABALI_WORDS.en
const OPENING = { clothing: 'good', food: 'good', luck: 'best', another: 'another day' }
const STEP = { act: 1, ahead: 2, slow: 3, quiet: 4 }

export const javabaliExport: ArtExport = {
  id: 'javabali',
  title: 'Java and Bali day counts (weton, dewasa)',
  school: () => 'Two islands kept apart. The weekday and the five-day market day make 35 pairs; Java and Bali each have a list of what people born on each are like, told in the app’s own words. Opening days are one village expert’s in East Java. The personal count is from one modern Balinese book. The app has no Balinese days for tasks yet.',
  timing: () => 'Java: a new day starts at sunset. Bali: at sunrise. A birth uses the sun at the birth place. Each line below is for the daylight of its date.',
  profile: (p, today) => {
    const days = me(p)
    return days ? javabaliText(days, today, p.name) : W.reading.range
  },
  reading: (p, today) => {
    const days = me(p)
    return days && javabaliReading(days, today)
  },
  periods: () => [],
  dayFields: 'date weekday | day in Java and its number | day in Bali, week and moon | opening a business (Java, for everyone) | personal step of 4 (Bali)',
  days: ({ person, days }) => {
    const own = me(person)
    return days.map((d) => {
      const moon = baliMoon(d)
      const bali = [dayName(d, 'bali', 'en'), weekLine(d, 'en'), ...(moon ? [moonLine(moon, 'en').replace(' in the Balinese calendar', '')] : [])].join(', ')
      return [`${d.iso} ${WEEKDAY[d.weekday]}`, `${dayName(d, 'java', 'en')} ${valueOf(d)}`, bali, OPENING[openingOn(d)], own ? `step ${STEP[stepOn(own.bali.day, d)]}` : '–'].join(' | ')
    })
  },
  notes: () => [
    `Personal steps: 1 ${W.step.act.head.toLowerCase()}, 2 ${W.step.ahead.head.toLowerCase()}, 3 ${W.step.slow.head.toLowerCase()}, 4 ${W.step.quiet.head.toLowerCase()}. ${W.reading.count.usual}`,
    'The numbers are used in sums and aren’t lucky numbers. The couple sum is something to talk about, and nobody should call off a wedding over it.',
  ],
}
