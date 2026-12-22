// The shape of the words in hitWords.ts and hitWords.th.ts, as a type only, so the two files need not
// import each other.
import type { Hit } from './hits.ts'
import type { Star } from './ninestar.ts'

export interface HitWords {
  /** What to look out for, and when it lifts (`end` is a date as the reader sees it). */
  plain: (o: { hits: Hit[]; end: string }) => string
  /** The same with the art's own terms. */
  detail: (o: { hits: Hit[]; month: boolean; end: string }) => string
  /** The short form in the list of months. */
  brief: (hits: Hit[]) => string
  visit: (s: Star) => string
  visitDetail: (s: Star, name: string) => string
}
