// The stones. Each needs its sources. Add an entry only
// when the facts are checked. The stones are in three files: the nine gems of
// นพรัตน์, stones of Thai and Chinese belief, and Western crystals.
import { ASIAN_STONES } from './asianStones.ts'
import { CRYSTALS } from './crystals.ts'
import { NINE_GEMS } from './nineGems.ts'
import type { Stone } from './types.ts'

export const STONES: readonly Stone[] = [...NINE_GEMS, ...ASIAN_STONES, ...CRYSTALS]
