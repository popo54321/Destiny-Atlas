// Two charts for a birth on a border (J85, docs/world-2026/core/ziwei-fengshui.md, rule 9): two hours,
// two days for a birth just before midnight, or two months for a birth in a leap month. The hour and
// the night come from chart/engine/border.ts, which Bazi can use too; leap months are Zi Wei's own.
import type { ChartResult } from '../../chart/engine/chart.ts'
import { chartForArt } from '../../chart/engine/artTime.ts'
import { hourBorder, slotOf, type BorderPick, type HourBorder } from '../../chart/engine/border.ts'
import { MAIN_STARS } from './stars.ts'
import { starPos, ziweiChart, type ZiweiChart } from './chart.ts'

export interface BorderChoice {
  /** What is added to the saved choice when the person takes this one. */
  pick: BorderPick
  chart: ZiweiChart
  /** The one the app shows now. */
  shown: boolean
}

export interface Border {
  kind: 'hour' | 'night' | 'leap'
  /** The earlier one first. */
  choices: [BorderChoice, BorderChoice]
  /** The person has chosen between these two. */
  chosen: boolean
  hour?: HourBorder
}

/** The same boxes, main stars and month: nothing a person could tell apart. */
const alike = (a: ZiweiChart, b: ZiweiChart): boolean =>
  a.ming === b.ming && a.body === b.body && a.monthUsed === b.monthUsed && a.input.yearStem === b.input.yearStem && a.bureau.n === b.bureau.n && MAIN_STARS.every((s) => starPos(a, s) === starPos(b, s))

/** Every border this birth is on, each with its two charts. Empty for most people. */
export function ziweiBorders(base: ChartResult): Border[] {
  const pick = base.input.borderPick ?? {}
  const now = ziweiChart(base, pick)
  if (!now) return []
  const out: Border[] = []
  const add = (kind: Border['kind'], picks: [BorderPick, BorderPick], isShown: (p: BorderPick) => boolean, chosen: boolean, hour?: HourBorder) => {
    const choices = picks.map((p) => ({ pick: p, chart: ziweiChart(base, { ...pick, ...p })!, shown: isShown(p) })) as Border['choices']
    if (!alike(choices[0].chart, choices[1].chart)) out.push({ kind, choices, chosen, ...(hour ? { hour } : {}) })
  }

  const h = hourBorder(chartForArt(base, 'ziwei'))
  if (h) {
    const mine = { hour: slotOf(h.counted) }
    const other = { hour: slotOf(h.other) }
    add('hour', h.earlier ? [other, mine] : [mine, other], (p) => p.hour === now.input.hourBranch, pick.hour === mine.hour || pick.hour === other.hour, h)
  }
  // The night and the month are asked of the hour the person has now.
  const zi = now.noteFacts.find((n) => n.kind === 'zi')
  if (zi?.kind === 'zi') add('night', [{ night: 'same' }, { night: 'next' }], (p) => (p.night === 'next') === zi.nextDay, !!pick.night)
  const leap = now.noteFacts.find((n) => n.kind === 'leap')
  if (leap?.kind === 'leap') add('leap', [{ leap: 'this' }, { leap: 'next' }], (p) => (p.leap === 'this') === leap.first, !!pick.leap)
  return out
}
