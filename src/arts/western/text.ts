import { fmtDeg } from '../../astro/ephemeris.ts'
import type { WesternChart } from './western.ts'
import { helpers, lots, yearSpans, type Spot } from './yearLord.ts'
import { isoOf, type YMD } from '../../core/time/index.ts'

const label = (k: string) => (k === 'Node' ? 'North Node' : k === 'Lilith' ? 'Lilith' : k)

/** `other`: about someone else than the reader, so the planet that teaches patience is left out. */
export function westernText(c: WesternChart, name?: string, other = false): string {
  const lines = [`Western natal chart (tropical${c.houseSystem ? `, ${c.houseSystem} houses` : ''})${name ? ` for ${name}` : ''}`, `Birth (UTC): ${c.utc.toISOString().slice(0, 16).replace('T', ' ')}`]
  if (c.asc) lines.push(`Ascendant ${fmtDeg(c.asc)}; Midheaven ${fmtDeg(c.mc!)}`)
  for (const p of c.planets) lines.push(`${label(p.key)}: ${p.key === 'Moon' && c.moonRange ? `between ${fmtDeg(c.moonRange.from)} and ${fmtDeg(c.moonRange.to)} (no birth time)` : fmtDeg(p)}${p.retrograde && p.key !== 'Node' ? ' R' : ''}${p.house ? `, house ${p.house}` : ''}${p.dignity ? `, ${p.dignity}` : ''}`)
  if (c.cusps) lines.push('House cusps: ' + c.cusps.map((x, i) => `${i + 1} ${Math.floor(x % 30)}° ${['Ari', 'Tau', 'Gem', 'Can', 'Leo', 'Vir', 'Lib', 'Sco', 'Sag', 'Cap', 'Aqu', 'Pis'][Math.floor(x / 30)]}`).join(', '))
  lines.push(...chartLines(c, other))
  lines.push('Aspects: ' + c.aspects.map((a) => `${label(a.a)} ${a.name} ${label(a.b)} (${a.orb}°)`).join('; '))
  return lines.join('\n')
}


const spotText = (s: Spot) => `whole-sign house ${s.house}`

/** Day or night birth and the two lots; nothing without a birth time and place. */
function chartLines(c: WesternChart, other: boolean): string[] {
  const h = helpers(c)
  const l = lots(c)
  if (!h || !l) return []
  return [
    `Born by ${h.day ? 'day' : 'night'}${c.dayEdge ? ` (close to ${c.dayEdge}; some would call it a day birth)` : ''}: ${h.helper} in ${h.helperAt.sign} (${spotText(h.helperAt)}) helps most easily${other ? '' : `, ${h.patience} in ${h.patienceAt.sign} (${spotText(h.patienceAt)}) teaches patience`}`,
    `Part of Fortune: ${fmtDeg(c.fortune!)}, ${spotText(l.fortune)}; Lot of Spirit: ${fmtDeg(c.spirit!)}, ${spotText(l.spirit)}`,
  ]
}

/** One line for each birthday year in a range, for the export. */
export const yearLines = (c: WesternChart, from: YMD, to: YMD): string[] =>
  yearSpans(c, from, to).map(
    (y) => `Birthday year ${isoOf(y.from)} to ${isoOf(y.to)}, age ${y.age}: ${spotText(y)}, ${y.sign}; lord of the year ${y.lord}, born in ${y.at.sign} (${spotText(y.at)})${y.here.length ? `; also born in ${y.sign}: ${y.here.join(', ')}` : ''}`,
  )
