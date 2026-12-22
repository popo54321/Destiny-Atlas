// Zi Wei Dou Shu on the card of main results (systems/together.ts): its headline and its facts.
import { ziweiReading } from './reading.ts'
import { mainStarsAt } from './chart.ts'
import { mod } from './stars.ts'
import { plainFirst } from '../../systems/context.ts'
import type { ZiweiChart } from './chart.ts'
import type { MainStar } from './stars.ts'
import type { ZwMains } from './togetherWords.ts'
import type { ArtResult, Context, Fact } from '../../systems/context.ts'

/** The main stars of a palace, or those of the palace opposite when it has none. */
export const zwMains = (c: ZiweiChart, pos: number): ZwMains => {
  const own = mainStarsAt(c, pos).map((s) => s.name as MainStar)
  if (own.length) return { stars: own, borrowed: false }
  return { stars: mainStarsAt(c, mod(pos + 6)).map((s) => s.name as MainStar), borrowed: true }
}

export function ziweiResult(x: Context): ArtResult {
  const w = x.w
  const c = x.ziwei()
  const z = w.ziwei
  if (!c) return { headline: z.noTime, facts: [] }
  const ming = c.palaces[c.ming]
  const now = x.ziweiNow()
  const facts: Fact[] = [
    { label: z.life, value: z.lifeValue(`${ming.stem}${ming.branch}`, zwMains(c, c.ming)) },
    { label: z.body, value: z.palace(c.palaces[c.body].name) },
    { label: z.bureau, value: z.bureauValue(c.bureau) },
  ]
  if (now?.decade) {
    const p = c.palaces[now.decade.pos]
    facts.push({ label: z.decade, value: z.decadeValue({ palace: p.name, start: now.decade.start, end: now.decade.end, m: zwMains(c, p.pos) }) })
  }
  if (now) facts.push({ label: z.year, value: z.yearValue(`${now.yearStem}${now.yearBranch}`, c.palaces[now.year].name) })
  return { headline: plainFirst(ziweiReading(c, x.today, x.lang)), facts }
}
