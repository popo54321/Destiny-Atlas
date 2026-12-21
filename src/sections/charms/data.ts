// The stones and the charm recipes. Each needs its sources. Add an entry only
// when the facts are checked. The stones are in three files: the nine gems of
// นพรัตน์, stones of Thai and Chinese belief, and Western crystals.
import { ASIAN_STONES } from './asianStones.ts'
import { CRYSTALS } from './crystals.ts'
import { NINE_GEMS } from './nineGems.ts'
import type { CharmRecipe, Stone } from './types.ts'

export const STONES: readonly Stone[] = [...NINE_GEMS, ...ASIAN_STONES, ...CRYSTALS]

/** Fixed ways to make a lucky bracelet. None: since J2 the bracelet maker picks each bracelet from the person's chart (src/pages/charms/bracelet.ts). */
export const CHARM_RECIPES: readonly CharmRecipe[] = []
