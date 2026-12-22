// "What happened in it?": the choices inside a dream that change the answer (ROADMAP J32).
import type { DreamChoices } from '../types.ts'
import { ANIMAL_CHOICES } from './animals.ts'
import { OTHER_CHOICES } from './others.ts'

/** By the dream's id. A dream with nothing here has no choices to make. */
export const DREAM_CHOICES: Readonly<Record<string, DreamChoices>> = { ...ANIMAL_CHOICES, ...OTHER_CHOICES }
