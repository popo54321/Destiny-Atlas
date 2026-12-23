// The Tibetan art on the card of main results (systems/together.ts): its headline and its facts.
import { pick } from '../../i18n/lang.ts'
import type { ArtResult, Context } from '../../systems/context.ts'
import { meetYear, tibetanOf, weekdaysOf, yearNow, yearOpening } from './tibetan.ts'
import { TIBETAN_WORDS } from './words.ts'
import { signOf } from './yearAhead.ts'

export function tibetanResult(x: Context): ArtResult {
  const w = pick(TIBETAN_WORDS, x.lang)
  const me = tibetanOf(x.base)
  if (!me) return { headline: w.outside, facts: [] }
  const now = yearNow(x.today)
  const o = now > me.year ? yearOpening(meetYear(me.year, now)) : null
  const names = (xs: NonNullable<typeof o>['best']) => w.list(xs.map((f) => w.force[f].short))
  return {
    headline: signOf(me.year, x.lang),
    facts: [
      ...(o ? [{ label: o.small ? w.together.year : w.together.best, value: o.small ? w.together.small : names(o.best) }] : []),
      ...(o && o.gently.length ? [{ label: w.together.gently, value: names(o.gently) }] : []),
      { label: w.together.weekday, value: w.weekday[weekdaysOf(me.animal).best] },
    ],
  }
}
