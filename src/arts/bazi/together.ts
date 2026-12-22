// Bazi on the card of main results (systems/together.ts): its headline and its facts.
import { plainFirst } from '../../systems/context.ts'
import type { ArtResult, Context, Fact } from '../../systems/context.ts'

export function baziResult(x: Context): ArtResult {
  const base = x.base
  const w = x.w
  const s = x.strength()
  const dm = base.dayMaster
  const luck = x.luckNow()
  const b = w.bazi
  const facts: Fact[] = [
    { label: b.dm, value: b.dmValue(dm.stem, dm.polarity, dm.element) },
    { label: b.strength, value: b.strengthValue(s.label, s.supportPercent, s.chart) },
    { label: b.useful, value: b.usefulValue(s.favourable) },
    { label: b.unhelpful, value: b.elements(s.unfavourable) },
  ]
  if (luck) facts.push({ label: b.luck, value: b.luckValue({ gz: `${luck.l.stem}${luck.l.branch}`, start: luck.l.startYear, end: luck.l.endYear + 1, verdict: luck.a.verdict }) })
  return { headline: plainFirst(x.bazi()), facts }
}
