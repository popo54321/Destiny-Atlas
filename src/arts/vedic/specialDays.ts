// The special days of the Indian almanac (ROADMAP J95; docs/world-2026/core/vedic.md 5.8): a weekday that meets
// a certain star of the Moon, and for two of them a certain lunar day too. The day runs from sunrise to sunrise,
// and the mark lasts only while the star (and the lunar day) lasts.
// Tables: Prokerala's pages on Amrit Siddhi, Sarvartha Siddhi, Dwipushkar and Tripushkar Yoga (opened 22 December
// 2026). Its printed Sarvartha Siddhi list has Ashlesha on a Sunday where its own dates use Ashwini: Ashwini here.
import type { PanchangDay } from './panchang.ts'

export type SpecialKind = 'guruPushya' | 'raviPushya' | 'amrita' | 'sarvartha' | 'twofold' | 'threefold'

export interface SpecialRun {
  /** The one to name; the others that hold at the same time are in `also`. */
  kind: SpecialKind
  also: SpecialKind[]
  from: number
  to: number
}

const PUSHYA = 7
/** Stars by number, 0 Ashwini to 26 Revati; the weekday from 0 Sunday. */
const AMRITA = [12, 4, 0, 16, 7, 26, 3]
const SARVARTHA = [[0, 7, 11, 12, 18, 20, 25], [3, 4, 7, 16, 21], [0, 2, 8, 25], [2, 3, 4, 12, 16], [0, 6, 7, 16, 26], [0, 6, 16, 21, 26], [3, 14, 21]]
const REPEAT_DAYS = [0, 2, 6]
const REPEAT_TITHIS = [2, 7, 12, 17, 22, 27]
const TWOFOLD = [4, 13, 22]
const THREEFOLD = [2, 6, 11, 15, 20, 24]

const spans = (limbs: PanchangDay['tithis'], d: PanchangDay) => limbs.map((l, i) => ({ index: l.index, from: i ? limbs[i - 1].ends! : d.sunrise, to: l.ends ?? d.nextSunrise }))

export function specialRuns(d: PanchangDay): SpecialRun[] {
  const out: SpecialRun[] = []
  const wd = d.weekday
  for (const n of spans(d.nakshatras, d)) {
    const kinds: SpecialKind[] = []
    if (n.index === PUSHYA && wd === 4) kinds.push('guruPushya')
    if (n.index === PUSHYA && wd === 0) kinds.push('raviPushya')
    if (AMRITA[wd] === n.index) kinds.push('amrita')
    if (SARVARTHA[wd].includes(n.index)) kinds.push('sarvartha')
    if (kinds.length) out.push({ kind: kinds[0], also: kinds.slice(1), from: n.from, to: n.to })
    const repeat: SpecialKind | null = !REPEAT_DAYS.includes(wd) ? null : TWOFOLD.includes(n.index) ? 'twofold' : THREEFOLD.includes(n.index) ? 'threefold' : null
    if (!repeat) continue
    for (const t of spans(d.tithis, d)) {
      const from = Math.max(n.from, t.from)
      const to = Math.min(n.to, t.to)
      if (REPEAT_TITHIS.includes(t.index) && to > from) out.push({ kind: repeat, also: [], from, to })
    }
  }
  return out
}

/** The ones worth showing on the calendar: half an hour or longer, so there is time to use them. */
export const usableRuns = (d: PanchangDay) => specialRuns(d).filter((r) => r.to - r.from >= 30 * 60_000)

/** What is said to come again, so good things are bought on these days and debts wait (Prokerala). By purpose id. */
const REPEAT_GOOD = new Set(['gold', 'collectibles', 'property', 'car', 'livestock', 'invest', 'business', 'moveoffice', 'merit'])
const REPEAT_BAD = new Set(['loan', 'lawsuit', 'medical', 'surgery'])

/**
 * Whether a special time helps (1), harms (-1) or leaves alone (0) a purpose; `rule` is the purpose whose rules it follows and
 * `start` says it is the start of something. Weddings are left alone: their dates have a published list of their own,
 * which takes no notice of these days.
 */
export function specialFor(run: SpecialRun, weekday: number, purpose: string, rule: string, start: boolean): 1 | 0 | -1 {
  const { kind } = run
  if (weekday === 2 && purpose === 'car') return 0 // no vehicle on a Tuesday, even then
  if (kind === 'twofold' || kind === 'threefold') return REPEAT_GOOD.has(purpose) ? 1 : REPEAT_BAD.has(purpose) ? -1 : 0
  if (!start || rule === 'wedding' || rule === 'engagement') return 0
  // Amrita Siddhi leaves out moving in and building on a Tuesday, and travel on a Saturday.
  if (kind === 'amrita' && ((weekday === 2 && (rule === 'move' || rule === 'renovation')) || (weekday === 6 && rule === 'travel'))) return 0
  return 1
}
