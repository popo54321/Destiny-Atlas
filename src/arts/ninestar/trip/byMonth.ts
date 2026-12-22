import type { YMD } from '../../../core/time/index.ts'

/** Days in order, gathered under their months. */
export function byMonth(ds: readonly YMD[]): { month: number; days: number[] }[] {
  const out: { month: number; days: number[] }[] = []
  for (const d of ds) {
    const last = out[out.length - 1]
    if (last?.month === d.month) last.days.push(d.day)
    else out.push({ month: d.month, days: [d.day] })
  }
  return out
}
