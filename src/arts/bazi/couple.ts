// A couple on one line of years (ROADMAP J83; docs/world-2026/core/bazi.md, job 10): the years good for
// both and the years that ask care of both, when love comes up for both, and the months a bride's family
// chooses by her birth animal, told as a custom. Words only: nothing here moves the score, and nothing
// says that two people should part or stay. Days and hours for both are on Good days.
import { isAdult } from '../../core/time/age.ts'
import { isoOf, todayYmd } from '../../core/time/index.ts'
import type { MatchNow, MatchPerson } from '../../match/types.ts'
import { brideMonths } from './brideMonths.ts'
import { COUPLE_WORDS } from './coupleWords.ts'
import type { CoupleFacts, CoupleYear } from './couple.types.ts'
import type { Lang } from '../../i18n/lang.ts'
import { starBranches } from './stars.ts'
import { firstYear, whenOf, yearsAhead } from './when.ts'

const SHOWN = 3

export function coupleFacts(a: MatchPerson, b: MatchPerson, today: Date): CoupleFacts | null {
  const on = todayYmd(today)
  if (!isAdult(a.chart.input.date, on) || !isAdult(b.chart.input.date, on)) return null
  const from = firstYear(today)
  const [ya, yb] = [yearsAhead(a.chart, from), yearsAhead(b.chart, from)]
  const years = ya.map(({ year, f }, i): CoupleYear => ({ year, a: f.verdict, b: yb[i].f.verdict }))
  const pick = (test: (y: CoupleYear) => boolean) => years.filter(test).map((y) => y.year)
  const hard = (y: CoupleYear) => y.a === 'challenging' || y.b === 'challenging'
  const both = pick((y) => y.a === 'favourable' && y.b === 'favourable')
  const one = pick((y) => !hard(y) && (y.a === 'favourable' || y.b === 'favourable'))
  const best = (both.length ? both : one).slice(0, SHOWN)
  const careful = pick((y) => y.a === 'challenging' && y.b === 'challenging')
  const opens = (p: MatchPerson, ys: typeof ya) => new Set(whenOf(p.chart, 'love', ys).all.filter((y) => y.level !== 'slow').map((y) => y.year))
  const [la, lb] = [opens(a, ya), opens(b, yb)]
  // The months are given for the first year that is hard for neither, or from now on when there is none.
  const calm = years.find((y) => !hard(y))?.year
  const start = calm ? `${calm}-02-04` : ''
  const now = isoOf({ year: today.getFullYear(), month: today.getMonth() + 1, day: today.getDate() })
  return {
    years,
    best,
    bestIs: both.length ? 'both' : one.length ? 'one' : 'none',
    sooner: calm && best.length && calm < best[0] ? calm : null,
    love: years.map((y) => y.year).filter((y) => la.has(y) && lb.has(y)).slice(0, SHOWN),
    careful: careful.slice(0, SHOWN),
    lighter: careful.length ? (years.find((y) => y.year > careful[0] && !hard(y))?.year ?? null) : null,
    brides: [a, b].filter((p) => p.chart.input.gender === 'female').map((p) => ({ name: p.name, animal: p.yearBranch, months: brideMonths(p.yearBranch, start > now ? start : now) })),
  }
}

export function coupleNow(a: MatchPerson, b: MatchPerson, today: Date, lang: Lang): MatchNow | undefined {
  const f = coupleFacts(a, b, today)
  return f ? COUPLE_WORDS[lang].now(f, a.name, b.name) : undefined
}

/** Whether one's birth day or year is the other's 桃花: people who noticed each other quickly. */
export function charmed(me: MatchPerson, other: MatchPerson): boolean {
  const mine = starBranches('桃花', me.pillars)
  return mine.includes(other.dayBranch) || mine.includes(other.yearBranch)
}
