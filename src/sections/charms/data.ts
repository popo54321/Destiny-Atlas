// The stones and the charm recipes. Each needs its sources. Add an entry only
// when the facts are checked. The stones are in three files: the nine gems of
// นพรัตน์, stones of Thai and Chinese belief, and Western crystals.
import { ASIAN_STONES } from './asianStones.ts'
import { CRYSTALS } from './crystals.ts'
import { NINE_GEMS } from './nineGems.ts'
import type { CharmRecipe, Stone } from './types.ts'

export const STONES: readonly Stone[] = [...NINE_GEMS, ...ASIAN_STONES, ...CRYSTALS]

/** Ways to make a lucky bracelet or charm. None yet: job J2 writes them. */
export const CHARM_RECIPES: readonly CharmRecipe[] = []
