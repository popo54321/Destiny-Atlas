// The day's lucky direction, from the arts whose own rules give one: the Chinese almanac's wealth
// god (財神), Nine Star Ki's lucky directions of the day (吉方位) and feng shui's own directions
// for the person (Ming Gua) that carry no bad star this month. Shown on Home's "Your day" card.
import type { Tr } from '../i18n/lang.ts'

/** The eight directions, in the English the almanac's direction words use (core/almanac DIRECTION_TH). */
export type Direction = 'North' | 'North-east' | 'East' | 'South-east' | 'South' | 'South-west' | 'West' | 'North-west'

export const PALACE_DIRECTION: Record<'N' | 'NE' | 'E' | 'SE' | 'S' | 'SW' | 'W' | 'NW', Direction> = {
  N: 'North', NE: 'North-east', E: 'East', SE: 'South-east', S: 'South', SW: 'South-west', W: 'West', NW: 'North-west',
}

export interface DayDirection {
  to: Direction[]
  /** What the direction is good for, in everyday words. */
  use: Tr
  /** The art's own word for it. */
  term: string
}
