// The shape of the Places to pray section's data (data.ts). Types only.
import type { Both, Entry } from '../content.types.ts'
import type { OriginId } from '../../systems/regions.ts'
import type { Country } from './countries.ts'

export type { Country }

/**
 * What people go to ask for: the main way to browse the page. In the order of
 * the topic buttons. `luck` covers lottery and gambling luck, `protection`
 * warding off bad luck (แก้ชง, สะเดาะเคราะห์), `court` court cases, rivals and disputes,
 * `house` buying or selling a house or land, `visa` visas and moving abroad to
 * study or work, `charm` being liked and helped by others (เสน่ห์, เมตตามหานิยม),
 * `anything` a place known for granting whatever is asked, or one free wish (its source must say so).
 */
export const PRAY_WISHES = ['love', 'work', 'money', 'luck', 'study', 'health', 'children', 'safety', 'protection', 'court', 'house', 'visa', 'charm', 'anything'] as const
export type PrayWish = (typeof PRAY_WISHES)[number]

/**
 * What kind of place it is. `candomble-house` is a house of one of the gods of Candomblé. `sacred-nature` is a holy rock, mountain or tree. `folk-spot` is a statue, stone or
 * street with a lucky custom (จุดเสริมดวง): nobody is worshipped there, so the page puts it under a heading of its own.
 */
export type PlaceKind = 'buddhist-temple' | 'hindu-shrine' | 'chinese-shrine' | 'shinto-shrine' | 'spirit-shrine' | 'city-pillar' | 'royal-shrine' | 'sikh-temple' | 'candomble-house' | 'sacred-nature' | 'folk-spot'

/** One temple or shrine. */
export interface Place extends Entry {
  kind: PlaceKind
  country: Country
  /**
   * Whose place it is, its own people first. A place of the first six cultures leaves it out: traditions.ts
   * works it out from the kind and the country. A place of any other people must say.
   */
  origins?: OriginId[]
  /** Other things people call it, for the search: an entry in a world file says them here (the rest are in pages/pray/search.ts). */
  search?: string[]
  /** The province, state or city, in both languages. */
  region: Both
  /**
   * Where it is, for the map link, only when the position was checked. Without it
   * the map link searches for the address, or else the English name and region.
   */
  at?: { lat: number; lng: number }
  /**
   * The street address as a source gives it, for the map link when there is no
   * checked position: closer than a search for the name.
   */
  address?: string
  /** Who is worshipped there, in plain words. At a folk spot: the story behind it. */
  deity: Both
  /** What people ask for there, the main reason first. Empty for a place of pilgrimage, where people go to pay respects (the Buddha's birthplace). */
  askFor: PrayWish[]
  /** Why people go there for those things. */
  why: Both
  /** How to pray there, one step each. */
  howToPray: Both[]
  /** What people bring, and what they give back when a wish comes true. Empty at a folk spot where nothing is needed. */
  offerings: Both[]
  /** What to wear and how to behave there. */
  etiquette: Both[]
  /** Opening hours, when a source gives them. */
  hours?: Both
  /** What it costs to go in, for Thai people and for others. */
  fee?: Both
  /** How to get there. */
  getThere?: Both
  /** What not to do there, one line each. */
  dont?: Both[]
  /**
   * What to do when the wish comes true. A place with no custom of its own shows the
   * common way for its kind (thanks.ts).
   */
  thanks?: Both[]
  /**
   * Anything else worth knowing before going. Never "check the hours before you go":
   * the page says that once (w.notice), not on every place.
   */
  visitNote?: Both
}
