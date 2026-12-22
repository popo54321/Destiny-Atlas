// Korean Saju on the card of main results (systems/together.ts): its headline and its facts.
import { stretchNow } from '../bazi/luckNow.ts'
import { gzKo } from './korean.ts'
import { nextSamjae, sajuReading, sajuYearOf } from './reading.ts'
import { plainFirst } from '../../systems/context.ts'
import type { ArtResult, Context, Fact } from '../../systems/context.ts'

export function sajuResult(x: Context): ArtResult {
  const w = x.w
  const c = x.saju()
  const k = w.saju
  const day = c.pillars.find((p) => p.key === 'day')!
  const s = c.base.analysis.strength.label
  const year = sajuYearOf(x.today)
  const cur = c.daeun && stretchNow(c.daeun, x.today)
  const sam = nextSamjae(c, year)
  const facts: Fact[] = [
    { label: k.day, value: k.dayValue(day.stem, gzKo(day.stem, day.branch)) },
    { label: k.strength, value: k.strengthValue(s, `${c.strength.ko} ${c.strength.hanja}`) },
    { label: k.useful, value: k.usefulValue({ yongsin: c.yongsin.yongsin, method: c.yongsin.method, huisin: c.yongsin.huisin, gisin: c.yongsin.gisin, gusin: c.yongsin.gusin }) },
  ]
  if (cur) facts.push({ label: k.luck, value: k.luckValue({ gz: gzKo(cur.stem, cur.branch), start: cur.startYear, end: cur.endYear + 1, verdict: cur.verdict }) })
  if (sam.length) facts.push({ label: k.samjae, value: k.samjaeValue(sam[0].year, sam[sam.length - 1].year) })
  return { headline: plainFirst(sajuReading(c, x.today, x.lang)), facts }
}
