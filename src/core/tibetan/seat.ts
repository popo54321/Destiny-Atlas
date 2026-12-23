// The seat of the year: one of eight signs, by age (docs/world-2026/arts/tibetan/calculation.md, section 8). The
// Tibetan art reads its yearly directions from it, and the Mongolian card names it by Mongolia's own New Year.
const mod = (a: number, b: number) => ((a % b) + b) % b

export const SEATS = ['fire', 'earth', 'iron', 'sky', 'water', 'mountain', 'wood', 'wind'] as const
export type Seat = (typeof SEATS)[number]
export type Count = 'man' | 'woman'
/** The birth year counts as 1, and everyone is a year older at New Year. */
export const countedAge = (birthYear: number, year: number): number => year - birthYear + 1
/** A man's count goes forward from Fire, a woman's back from Water. */
export const seatOf = (age: number, count: Count): Seat => SEATS[count === 'man' ? mod(age - 1, 8) : mod(5 - age, 8)]
