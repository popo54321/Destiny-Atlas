// Indian astrology on the card of main results (systems/together.ts): its headline and its facts.
import { vedicReading } from './reading.ts'
import { plainFirst } from '../../systems/context.ts'
import type { ArtResult, Context, Fact } from '../../systems/context.ts'

export function vedicResult(x: Context): ArtResult {
  const base = x.base
  const w = x.w
  const c = x.vedic()
  const v = w.vedic
  const ex = x.vedicEx()
  const moon = c.grahas.find((g) => g.key === 'Moon')!
  const at = x.today.getTime()
  const facts: Fact[] = [
    { label: v.lagna(c.lagnaKnown), value: v.sign(c.lagna.sign) },
    { label: v.nak, value: v.nakValue(moon.nak, moon.sign) },
  ]
  if (ex.now) facts.push({ label: v.dasha, value: v.dashaValue(ex.now.maha.lord, ex.now.antar.lord, ex.now.antar.end) })
  const ss = ex.phases.find((p) => p.kind === 'sade-sati' && p.end > at)
  if (ss) facts.push({ label: v.sadeSati, value: ss.start <= at ? v.sadeSatiNow(ss.end) : v.sadeSatiNext(ss.start, ss.end) })
  return { headline: plainFirst(vedicReading(c, { gender: base.input.gender, today: x.today, extras: ex }, x.lang)), facts }
}
