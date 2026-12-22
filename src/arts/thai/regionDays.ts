// The purposes the regional customs setting (shared/thaiRegion) has a word on, whichever region: the fold
// on Good days shows for these (ROADMAP J66 and J57).
import { ISAN_PURPOSES } from './isanDays.ts'
import { NORTH_PURPOSES } from './northernDays.ts'

export const REGION_PURPOSES: readonly string[] = [...new Set([...NORTH_PURPOSES, ...ISAN_PURPOSES])]
