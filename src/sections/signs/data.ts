// The Signs and everyday beliefs section's entries, joined from one file per
// topic: your body, animals, at home and things, and the everyday don'ts. Then
// the general ways to undo bad luck. To add a sign, add it to its topic's file.
import type { Sign } from './types.ts'
import { BODY_SIGNS } from './body.ts'
import { ANIMAL_SIGNS } from './animals.ts'
import { HOME_SIGNS } from './home.ts'
import { TABOO_SIGNS } from './taboos.ts'

export { UNDO_WAYS } from './undo.ts'

export const SIGNS: readonly Sign[] = [...BODY_SIGNS, ...ANIMAL_SIGNS, ...HOME_SIGNS, ...TABOO_SIGNS]
