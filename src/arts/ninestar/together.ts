// Nine Star Ki on the card of main results (systems/together.ts): its headline and its facts.
import { boardsAt, yearPeriod } from './ninestar.ts'
import { nineStarReading } from './reading.ts'
import { plainFirst } from '../../systems/context.ts'
import type { Palace } from '../flyingstars/flyingstars.ts'
import type { ArtResult, Context } from '../../systems/context.ts'

export function ninestarResult(x: Context): ArtResult {
  const w = x.w
  const c = x.nineStar()
  const n = w.ninestar
  const yp = yearPeriod(c, boardsAt(x.today.getTime()).year)
  const best = yp.dirs.filter((d) => d.status === 'best' || d.status === 'good').map((d) => d.palace as Palace)
  return {
    headline: plainFirst(nineStarReading(c, x.today, x.lang)),
    facts: [
      { label: n.main, value: n.starValue(c.honmei) },
      { label: n.month, value: n.starValue(c.getsumei) },
      { label: n.tilt, value: n.tiltValue(c.keisha ? (c.keisha as Palace) : null) },
      { label: n.dirs(yp.solarYear), value: n.dirsValue(best) },
    ],
  }
}
