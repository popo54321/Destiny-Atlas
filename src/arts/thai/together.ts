// Thai astrology on the card of main results (systems/together.ts): its headline and its facts.
import { THAI_VIEW } from './plainView.ts'
import { thaiReading } from './reading.ts'
import { plainFirst } from '../../systems/context.ts'
import type { ArtResult, Context, Fact } from '../../systems/context.ts'

export function thaiResult(x: Context): ArtResult {
  const w = x.w
  const c = x.thai()
  if (!c) return { headline: THAI_VIEW[x.lang].outside, facts: [] }
  const t = w.thai
  const moon = c.planets.find((p) => p.key === 'moon')
  const facts: Fact[] = [{ label: t.born, value: t.bornValue(c.weekday.planet) }]
  if (c.lagna) facts.push({ label: t.rising, value: t.risingValue(c.lagna.sign) })
  if (moon) facts.push({ label: t.moon, value: t.moonValue(moon.sign, moon.nakshatra.reuk) })
  facts.push({ label: t.maha, value: t.mahaValue(c.maha.lord.planet, c.maha.lord.start, c.maha.lord.end) })
  facts.push({ label: t.animal, value: t.animalValue(c.animalEn, c.animal) })
  return { headline: plainFirst(thaiReading(c, x.lang)), facts }
}
