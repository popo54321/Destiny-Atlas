// Western astrology on the card of main results (systems/together.ts): its headline and its facts.
import { moonSigns } from './western.ts'
import { westernReading } from './reading.ts'
import { themeOn } from './yearLordText.ts'
import { YEAR_LORD_WORDS } from './yearLordWords.ts'
import { pick } from '../../i18n/lang.ts'
import { ymdOf } from '../../yearahead/dates.ts'
import { plainFirst } from '../../systems/context.ts'
import type { ElementW } from './western.ts'
import type { ArtResult, Context, Fact } from '../../systems/context.ts'

export function westernResult(x: Context): ArtResult {
  const w = x.w
  const c = x.western()
  const ww = w.western
  const p = (k: string) => c.planets.find((q) => q.key === k)!
  const facts: Fact[] = [
    { label: ww.sun, value: ww.sign(p('Sun').sign) },
    { label: ww.moon, value: ww.moonValue(moonSigns(c)) },
  ]
  if (c.asc) facts.push({ label: ww.rising, value: ww.risingValue(c.asc.sign) })
  if (c.chartRuler) facts.push({ label: ww.ruler, value: ww.rulerValue(c.chartRuler) })
  const els = (Object.entries(c.elements) as [ElementW, number][]).sort((a, b) => b[1] - a[1])
  facts.push({ label: ww.strongest, value: ww.element(els[0][0]) })
  const yl = pick(YEAR_LORD_WORDS, x.lang)
  const theme = themeOn(c, ymdOf(x.today.getTime()), yl)
  if (theme) facts.push({ label: yl.fact.label, value: yl.fact.value(theme.name, theme.to) })
  return { headline: plainFirst(westernReading(c, x.today, x.lang)), facts }
}
