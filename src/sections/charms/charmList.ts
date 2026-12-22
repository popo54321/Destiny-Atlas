// The charms of the charm finder (ROADMAP J34), by where they come from: Thai, Chinese, Japanese,
// Korean, Indian, then the West and the Mediterranean.
import type { Charm } from './charmTypes.ts'
import { THAI_CHARMS } from './charmsThai.ts'
import { EAST_ASIAN_CHARMS } from './charmsEastAsia.ts'
import { INDIAN_WESTERN_CHARMS } from './charmsIndiaWest.ts'
import { originsIn } from '../../systems/regions.ts'

export const CHARMS: readonly Charm[] = [...THAI_CHARMS, ...EAST_ASIAN_CHARMS, ...INDIAN_WESTERN_CHARMS]

/** Whose charms there are, in the table's order. */
export const CHARM_ORIGINS = originsIn(CHARMS.flatMap((c) => c.origins))
