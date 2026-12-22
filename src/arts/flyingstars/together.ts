// Feng shui on the card of main results (systems/together.ts): its headline and its facts.
import { BAD_MANSIONS, GOOD_MANSIONS } from './flyingstars.ts'
import { homeChart } from './home.ts'
import { flyingStarsReading } from './reading.ts'
import { plainFirst } from '../../systems/context.ts'
import type { ArtResult, Context, Fact } from '../../systems/context.ts'

export function flyingstarsResult(x: Context): ArtResult {
  const w = x.w
  const k = x.kua()
  const homes = x.homes()
  const f = w.flyingstars
  const facts: Fact[] = []
  facts.push({ label: f.gua, value: f.guaValue(k.kua, k.group) })
  facts.push({ label: f.good, value: f.goodValue(GOOD_MANSIONS.map((m) => ({ dir: k.dirs[m], m }))) })
  facts.push({ label: f.avoid, value: f.avoidValue(BAD_MANSIONS.map((m) => ({ dir: k.dirs[m], m }))) })
  for (const h of homes.slice(0, 2)) {
    const chart = homeChart(h)
    facts.push({ label: h.name, value: f.homeValue(chart.facing.palace, `${chart.sitting.zh}山${chart.facing.zh}向`) })
  }
  if (!homes.length) facts.push({ label: f.home, value: f.noHome })
  return { headline: plainFirst(flyingStarsReading({ kua: k, homes, today: x.today }, x.lang)), facts }
}
