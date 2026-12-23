// The twelve birth-year animals by their Thai names, Rat first, as the Thai chart writes them.
import { ANIMAL_TH as BY_BRANCH, BRANCHES } from '../../core/ganzhi/index.ts'

export const ANIMAL_TH: readonly string[] = BRANCHES.map((b) => BY_BRANCH[b])
export const ANIMAL_YEAR_EN: readonly string[] = ['Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake', 'Horse', 'Goat', 'Monkey', 'Rooster', 'Dog', 'Pig']
