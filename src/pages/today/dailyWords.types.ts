// The words of the person's own day (DayOwn.tsx, WeekView.tsx, DayTabs.tsx), as a type only.
import type { DailyArea } from '../../arts/daily.types.ts'

/** How an area looks: `small` is a good one on a day to leave big things alone. */
export type AreaLevel = 'good' | 'small' | 'ordinary' | 'care'

export interface DailyWords {
  // The days to choose between
  days: string
  today: string
  tomorrow: string
  week: string
  /** Over a day opened from the week. */
  backToWeek: string
  openDay: string
  weekLead: string
  // The rows
  area: Record<DailyArea, string>
  level: Record<AreaLevel, string>
  /** One everyday line for each area and level. They take turns by date (`lineFor`), so eight means none comes back within a week. */
  line: Record<DailyArea, Record<AreaLevel, readonly string[]>>
  best: string
  /** The same on a day to leave big things alone. */
  bestCareful: string
  // Why
  why: string
  /** The day's own rules, when they speak for or against an area. */
  dayGood: Record<DailyArea, string>
  dayBad: Record<DailyArea, string>
  /** The whole day is one for leaving big things alone. */
  dayCareful: string
  /** Nothing the art looks at speaks of this area. */
  nothing: string
  how: string
  /** Several arts put together: where the rows come from. */
  together: string
  from: (time: string) => string
  // More of one's own
  addTime: string
  addTimeLink: string
  // The evening
  eveningWear: string
  eveningSee: string
}
