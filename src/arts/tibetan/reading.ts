// The Tibetan reading: the birth year, the five parts this year, a careful year when there is one, the good
// weekdays, a second answer where another calendar counts the birth otherwise, and where it all comes from.
// The yearly directions are a card of their own (SeatCard.tsx), since they can be counted in two ways.
import { newYear } from '../../core/tibetan/calendar.ts'
import { addDays } from '../../core/time/index.ts'
import { shortDate } from '../../i18n/dates.ts'
import { pick, type Lang } from '../../i18n/lang.ts'
import type { Reading, ReadingSection } from '../../reading/types.ts'
import { COUNT_WORDS } from '../../shared/seat/countWords.ts'
import { FORCES, PEBBLES, carefulYear, countedAge, meetYear, seatDirections, seatOf, weekdaysOf, yearForces, yearNow, yearOpening, type Tibetan } from './tibetan.ts'
import { TIBETAN_WORDS } from './words.ts'
import { openingOf, signOf } from './yearAhead.ts'

/** The careful year to tell of: the present one, or the next. A year with nothing white is told in a shorter way and has no second message on top. */
export function carefulNow(me: Tibetan, now: number): { year: number; kind: 'own' | 'opposite' } | null {
  for (const year of [now, now + 1]) {
    const kind = carefulYear(me.year, year)
    if (kind) return yearOpening(meetYear(me.year, year)).small ? null : { year, kind }
  }
  return null
}

export function tibetanReading(me: Tibetan, today = new Date(), lang: Lang = 'en'): Reading {
  const w = pick(TIBETAN_WORDS, lang)
  const r = w.reading
  const end = lang === 'th' ? '' : '.'
  const now = yearNow(today)
  const sign = signOf(me.year, lang)
  const a = w.animals[me.animal]
  const date = (year: number) => shortDate(newYear(year), lang)
  const el = w.element[me.element]
  const sections: ReadingSection[] = [
    {
      id: 'sign', title: r.sign.title, plain: [a.is, a.grow], ...(a.aka ? { note: a.aka } : {}),
      paragraphs: [
        r.sign.element(el, w.elementIs[me.element]), a.is, a.grow, ...(a.aka ? [`${a.aka}${lang === 'th' || a.aka.endsWith('.') ? '' : '.'}`] : []), r.sign.traits, r.sign.forces,
        FORCES.map((f) => `${w.force[f].name}${lang === 'th' ? '' : ':'} ${w.element[me.forces[f]]}`).join(lang === 'th' ? ' · ' : '; ') + end,
        r.sign.iron, `${r.sign.number(me.number, w.colours[me.number - 1])} ${r.sign.sameStar}`,
      ],
    },
  ]
  if (now <= me.year) sections.push({ id: 'year', title: w.yearCard.heading, plain: [w.tooYoung], paragraphs: [w.tooYoung] })
  else {
    const res = meetYear(me.year, now)
    const theirs = yearForces(now)
    const next = r.year.next(date(now + 1), openingOf(meetYear(me.year, now + 1), lang, true))
    sections.push({
      id: 'year', title: r.year.title(date(now), shortDate(addDays(newYear(now + 1), -1), lang)),
      plain: [openingOf(res, lang)],
      rows: FORCES.map((f) => ({ head: `${w.force[f].name}${lang === 'th' ? ' ' : ': '}${lang === 'th' ? w.result[res[f]] : w.result[res[f]].toLowerCase()}`, text: w.force[f].lines[res[f]] })),
      note: w.tendency,
      paragraphs: [
        openingOf(res, lang),
        ...FORCES.map((f) => [r.year.compare(w.force[f].name, w.force[f].term, w.element[me.forces[f]], w.element[theirs[f]], w.why[res[f]], `${w.result[res[f]]}${end} ${w.force[f].lines[res[f]]}`), w.force[f].about, w.force[f].more].filter(Boolean).join(' ')),
        r.year.flags, next, r.year.everyone, w.tendency,
      ],
    })
    const careful = carefulNow(me, now)
    if (careful) {
      const text = careful.year === now ? w.careful[careful.kind] : w.careful.from(date(careful.year), w.careful[careful.kind])
      sections.push({ id: 'careful', title: w.careful.title, plain: [text], paragraphs: [text, w.careful.also, w.careful.prayers] })
    }
  }
  const d = weekdaysOf(me.animal)
  const [best, good, light] = [w.weekday[d.best], w.weekday[d.good], w.weekday[d.light]]
  sections.push({
    id: 'days', title: r.days.title, plain: [r.days.plain(best, good, light)],
    paragraphs: [`${r.days.best}: ${best}${end} ${r.days.bestText}`, `${r.days.good}: ${good}${end} ${r.days.goodText}`, `${r.days.light}: ${light}${end} ${r.days.lightText}`, r.days.from],
  })
  const other = otherCount(me, lang)
  if (other) sections.push({ id: 'other', title: r.others.title, plain: [other], paragraphs: [other], fold: true })
  sections.push({ id: 'how', title: r.how.title, plain: r.how.plain, paragraphs: [...r.how.plain, ...r.how.more], fold: true })
  return { system: r.system, headline: sign, plainHeadline: sign, sections }
}

/** One note, for a birth another count would put in another year. */
export function otherCount(me: Tibetan, lang: Lang): string {
  const w = pick(TIBETAN_WORDS, lang).reading.others
  const sign = signOf(me.year, lang)
  const by = (why: Tibetan['others'][number]['why']) => me.others.find((o) => o.why === why)
  const dawn = by('dawn')
  if (dawn) return w.dawn(signOf(dawn.year, lang))
  const cal = by('calendar')
  const early = by('astrologers')
  if (cal) return [w.calendar(Math.max(me.year, cal.year), sign, signOf(cal.year, lang)), early ? w.also : ''].filter(Boolean).join(' ')
  return early ? w.astrologers(sign, shortDate(newYear(me.year + 1), lang), signOf(early.year, lang)) : ''
}

/** The person's results as plain text, for "Copy" and Export: English. */
export function tibetanText(me: Tibetan, name = 'you', today = new Date()): string {
  const w = TIBETAN_WORDS.en
  const now = yearNow(today)
  const d = weekdaysOf(me.animal)
  const year = `Tibetan year from ${shortDate(newYear(now), 'en')} to ${shortDate(addDays(newYear(now + 1), -1), 'en')} (${signOf(now, 'en')})`
  const res = meetYear(me.year, now)
  return [
    `Tibetan elements (འབྱུང་རྩིས) for ${name}`,
    `Birth year: ${signOf(me.year, 'en')}. ${FORCES.map((f) => `${w.force[f].name} ${w.element[me.forces[f]]}`).join(', ')}. Birth number ${me.number}, ${w.colours[me.number - 1]}.`,
    `${w.animals[me.animal].is} ${w.animals[me.animal].grow}`,
    ...(now > me.year ? [`${year}: ${FORCES.map((f) => `${w.force[f].name} ${w.pebbles(...PEBBLES[res[f]])} (${w.result[res[f]].toLowerCase()})`).join('; ')}. ${w.tendency}`, ...seatLines(me, now)] : [w.tooYoung]),
    `Weekdays: best ${w.weekday[d.best]}, good ${w.weekday[d.good]}, for routine things ${w.weekday[d.light]}.`,
    ...(me.others.length ? [otherCount(me, 'en')] : []),
  ].join('\n')
}

/** The year's directions in both counts, for text that can't be tapped. */
export function seatLines(me: Tibetan, year: number): string[] {
  const w = TIBETAN_WORDS.en
  return (['man', 'woman'] as const).map((c) => {
    const seat = seatOf(countedAge(me.year, year), c)
    const { good } = seatDirections(seat)
    return `Directions for the year, ${COUNT_WORDS.en[c].toLowerCase()} (${w.seat[seat]}): best ${w.dir[good.best]}, lively ${w.dir[good.lively]}, gain ${w.dir[good.gain]}, travel ${w.dir[good.travel]}.`
  })
}
