// Numerology on the card of main results (systems/together.ts): its headline and its facts.
import { cycleLabel, label as numLabel, single as numSingle } from './numerology.ts'
import { numerologyReading } from './reading.ts'
import { plainFirst } from '../../systems/context.ts'
import type { ArtResult, Context, Fact } from '../../systems/context.ts'

export function numerologyResult(x: Context): ArtResult {
  const w = x.w
  const c = x.numerology()
  const n = w.numerology
  const facts: Fact[] = [{ label: n.lifePath, value: n.themed(numLabel(c.date.lifePath), numSingle(c.date.lifePath.value)) }]
  if (c.full) facts.push({ label: n.expression, value: n.themed(numLabel(c.full.expression), numSingle(c.full.expression.value)) })
  facts.push({ label: n.birthday, value: n.themed(numLabel(c.date.birthday), numSingle(c.date.birthday.value)) })
  if (c.years[0]) facts.push({ label: n.year(c.years[0].year), value: n.yearValue(cycleLabel(c.years[0].py), c.years[0].py.value) })
  facts.push({ label: n.cheiro, value: n.cheiroValue(c.chaldean.birth.birthNumber) })
  return { headline: plainFirst(numerologyReading(c, x.lang)), facts }
}
