import { todayIso } from '../../core/time/index.ts'
import { bisect } from '../../astro/bisect.ts'
import { A, SIGNS, placePoint, pointLon, type Body, type Point, type Sign, norm } from '../../astro/ephemeris.ts'

const HOUR = 3600_000
const signIdx = (lon: number) => Math.floor(norm(lon) / 30)

export type WEvent =
  | { kind: 'ingress'; at: Date; body: Point; to: Sign }
  | { kind: 'station'; at: Date; body: Body; direct: boolean }
  | { kind: 'phase'; at: Date; quarter: number }
  | { kind: 'eclipse'; at: Date; solar: boolean; type: string }

export const QUARTER = [
  { name: 'New Moon', glyph: '●', text: 'a time to decide what you want; start when the crescent shows, a day or two later' },
  { name: 'First Quarter', glyph: '◐', text: 'a time to act and push past the first obstacle' },
  { name: 'Full Moon', glyph: '○', text: 'a peak: things come to light, feelings run high, results show' },
  { name: 'Last Quarter', glyph: '◑', text: 'a time to clear out, finish and let go' },
]

const SLOW: Body[] = ['Sun', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto']
const RETRO: Body[] = ['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto']

/** Events between two moments (sign changes of every body including the Moon, stations, moon quarters, eclipses). */
export function eventsBetween(start: Date, end: Date, withMoon = true): WEvent[] {
  const out: WEvent[] = []
  const s = start.getTime()
  const e = end.getTime()
  const bodies: Body[] = withMoon ? [...SLOW, 'Moon'] : SLOW
  for (const b of bodies) {
    const step = b === 'Moon' ? 2 * HOUR : 12 * HOUR
    for (let t = s; t < e; t += step) {
      const t2 = Math.min(t + step, e)
      const a1 = signIdx(pointLon(b, new Date(t)))
      const a2 = signIdx(pointLon(b, new Date(t2)))
      if (a1 !== a2) {
        const at = bisect(t, t2, (x) => signIdx(pointLon(b, new Date(x))))
        out.push({ kind: 'ingress', at: new Date(at), body: b, to: SIGNS[a2] })
      }
    }
  }
  for (const b of RETRO) {
    const step = 24 * HOUR
    for (let t = s; t < e; t += step) {
      const t2 = Math.min(t + step, e)
      const r1 = placePoint(b, new Date(t)).speed < 0
      const r2 = placePoint(b, new Date(t2)).speed < 0
      if (r1 !== r2) {
        const at = bisect(t, t2, (x) => placePoint(b, new Date(x)).speed < 0)
        out.push({ kind: 'station', at: new Date(at), body: b, direct: !r2 })
      }
    }
  }
  let q = A.SearchMoonQuarter(new Date(s))
  while (q.time.date.getTime() < e) {
    out.push({ kind: 'phase', at: q.time.date, quarter: q.quarter })
    q = A.NextMoonQuarter(q)
  }
  let le = A.SearchLunarEclipse(new Date(s))
  while (le.peak.date.getTime() < e) {
    out.push({ kind: 'eclipse', at: le.peak.date, solar: false, type: le.kind })
    le = A.NextLunarEclipse(le.peak)
  }
  let se = A.SearchGlobalSolarEclipse(new Date(s))
  while (se.peak.date.getTime() < e) {
    out.push({ kind: 'eclipse', at: se.peak.date, solar: true, type: se.kind })
    se = A.NextGlobalSolarEclipse(se.peak)
  }
  return out.sort((a, b) => a.at.getTime() - b.at.getTime())
}

export interface WDay {
  date: Date // local midnight
  iso: string
  moonSign: Sign
  phase: number // 0 to 360
  events: WEvent[]
}

export function westernMonth(year: number, month: number): WDay[] {
  const start = new Date(year, month - 1, 1)
  const end = new Date(year, month, 1)
  const ev = eventsBetween(start, end)
  const days: WDay[] = []
  for (let d = new Date(start); d < end; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)) {
    const next = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)
    const noon = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12)
    days.push({
      date: d,
      iso: todayIso(d),
      moonSign: SIGNS[signIdx(pointLon('Moon', noon))],
      phase: A.MoonPhase(noon),
      events: ev.filter((x) => x.at >= d && x.at < next),
    })
  }
  return days
}

/** Retrograde periods that overlap a year, for the year summary; of all three planets, or only those asked for. */
export function retroPeriods(year: number, bodies: Body[] = ['Mercury', 'Venus', 'Mars']): { body: Body; from: Date; to: Date }[] {
  const s = new Date(year, 0, 1)
  const e = new Date(year + 1, 0, 1)
  const out: { body: Body; from: Date; to: Date }[] = []
  for (const b of bodies) {
    let t = s.getTime() - 120 * 86400_000
    let r1 = placePoint(b, new Date(t)).speed < 0
    let start: number | null = r1 ? t : null
    for (; t < e.getTime() + 120 * 86400_000; t += 86400_000) {
      const r2 = placePoint(b, new Date(t + 86400_000)).speed < 0
      if (!r1 && r2) start = bisect(t, t + 86400_000, (x) => placePoint(b, new Date(x)).speed < 0)
      if (r1 && !r2 && start != null) {
        const end = bisect(t, t + 86400_000, (x) => placePoint(b, new Date(x)).speed < 0)
        if (end > s.getTime() && start < e.getTime()) out.push({ body: b, from: new Date(start), to: new Date(end) })
        start = null
      }
      r1 = r2
    }
  }
  return out.sort((a, b) => a.from.getTime() - b.from.getTime())
}

export const HOUR_USE: Record<string, string> = {
  Sun: 'meeting people in charge, asking for recognition',
  Moon: 'home, family, the public and anything to do with feelings',
  Mercury: 'writing, study, calls, contracts and short trips',
  Venus: 'love, art, beauty, shopping and making peace',
  Mars: 'hard work, sport, courage and cutting things off',
  Jupiter: 'money, law, teachers, growth and big requests',
  Saturn: 'property, planning, discipline and finishing old tasks',
}
