// The person's own Balinese count, as the day in a sentence on Home and Today (ArtModule.daily). It rests on one
// modern book, so it never moves the day's grade, and a slow step always says that appointments go on as usual.
import type { Tr } from '../../i18n/lang.ts'
import { longDate } from '../../i18n/dates.ts'
import type { DayCtx } from '../../calendar/gooddays/types.ts'
import type { ArtDaily } from '../daily.types.ts'
import { daysOf, inRange } from './birth.ts'
import { isSlow, nextToAct, stepOn } from './javabali.ts'
import { JAVABALI_WORDS, type JavaBaliWords } from './words.ts'

const both = (f: (w: JavaBaliWords, lang: 'en' | 'th') => string): Tr => ({ en: f(JAVABALI_WORDS.en, 'en'), th: f(JAVABALI_WORDS.th, 'th') })

export function javabaliDaily({ date, person }: DayCtx): ArtDaily | null {
  const days = person && daysOf(person.chart)
  if (!days || !inRange(date.year)) return null
  const birth = days.bali.day
  const step = stepOn(birth, date)
  const slow = isSlow(step)
  const next = nextToAct(birth, date)
  return {
    lead: {
      text: both((w, lang) => `${w.step[step].head}${lang === 'th' ? '' : '.'} ${w.step[step].say}`),
      why: both((w, lang) => [w.days.daily.why, ...(slow ? [w.reading.count.next(longDate(next, lang))] : [])].join(' ')),
    },
    best: { text: both((w) => (slow ? w.days.daily.bestSmall : w.days.daily.best)), small: both((w) => w.days.daily.bestSmall), why: both((w) => w.days.daily.bestWhy) },
    areas: {},
    needsTime: days.bali.other?.why === 'noTime',
    term: { en: 'Catur bekel.', th: 'จาตูร์เบอเกิล' },
    how: [both((w) => w.days.daily.how)],
  }
}
