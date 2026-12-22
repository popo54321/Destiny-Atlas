// The shape of the words in words.ts and words.th.ts, as a type only, so the two files
// need not import each other.
import type { VisitKind } from '../../sections/pray/firstVisit.ts'
import type { Country, PlaceKind, PrayWish } from '../../sections/pray/types.ts'

export interface PrayWords {
  title: string
  intro: string
  notice: string
  cowAlt: string
  /** The search box: its label and an example inside it. */
  search: string
  searchHint: string
  /** Under "nothing found": what to try. */
  searchTip: string
  /** Over results that fit only part of what was asked. */
  near: string
  /** The filter: which god or figure. */
  deity: string
  /** The filter: whose tradition the place belongs to. */
  tradition: string
  country: string
  askFor: string
  /** The heading over the topic buttons. */
  topicsTitle: string
  /** One line under each topic: what it covers, in everyday words. */
  wishNote: Record<PrayWish, string>
  /** "12 places" on a topic button. */
  places: (n: number) => string
  /** The line over a topic's list. */
  mainFirst: string
  countries: Record<Country, string>
  wish: Record<PrayWish, string>
  kind: Record<PlaceKind, string>
  /** The heading over statues, stones and streets with a lucky custom, and the line under it. */
  luckySpots: string
  luckySpotsNote: string
  /** On a lucky spot's page, in place of the notice about temples. */
  spotNotice: string
  /** On a lucky spot's page, in place of who is worshipped, how to pray and what to offer. */
  story: string
  whatToDo: string
  toBring: string
  whoIsThere: string
  why: string
  howToPray: string
  offerings: string
  /** The fold over the steps, for someone new to this kind of place. */
  firstVisit: Record<VisitKind, string>
  /** Under those steps: the place's own way comes first. */
  firstVisitNote: string
  /** On the page of a birth-year relic tower: what that is, and a button to find one's own. */
  birthYear: string
  findBirthYear: string
  etiquette: string
  dont: string
  thanks: string
  /** Under the common way to give thanks, when the place has no custom of its own on record. */
  thanksCommon: string
  hours: string
  fee: string
  getThere: string
  /** "Other places with Ganesha", on a button. */
  morePlaces: (deity: string) => string
  alsoCalled: string
  /** Under "what people ask for": these are beliefs, nothing is promised. */
  beliefNote: string
  beforeYouGo: string
  map: string
}
