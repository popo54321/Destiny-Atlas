// The calendar library keeps only the last lunar year it worked out. Around New Year each hour of a day asks
// for two years in turn, so a month of the calendar worked the same two years out hundreds of times and took
// seconds. This keeps every year asked for.
import { LunarYear } from 'lunar-typescript'

const make = LunarYear.fromYear
const years = new Map<number, LunarYear>()

LunarYear.fromYear = (year) => {
  let y = years.get(year)
  if (!y) years.set(year, (y = make(year)))
  return y
}
