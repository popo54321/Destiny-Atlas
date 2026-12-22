// The Home page's filters: whose belief and which part of the home.
import { inFilter, type CultureFilter } from '../../shared/lens/lens.ts'
import { HOUSE_TOPICS, type HouseTip, type HouseTopic } from '../../sections/house/types.ts'
import { TIPS } from '../../sections/house/data.ts'
import { originsIn, shownWith, type OriginId } from '../../systems/regions.ts'

/** The tips that match the filters (null means any), in the list's own order. */
export const filterTips = (list: readonly HouseTip[], tradition: CultureFilter<OriginId>, topic: HouseTopic | null): HouseTip[] =>
  list.filter((t) => inFilter(tradition, shownWith({ origins: [t.tradition] })) && (!topic || t.topic === topic))

/** The topics that have at least one tip (within a tradition if one is chosen), in the order of HOUSE_TOPICS. */
export const tipTopics = (list: readonly HouseTip[], tradition: CultureFilter<OriginId>): HouseTopic[] =>
  HOUSE_TOPICS.filter((x) => list.some((t) => t.topic === x && inFilter(tradition, shownWith({ origins: [t.tradition] }))))

const HOUSE_ORIGINS = originsIn(TIPS.map((t) => t.tradition))

/** Whether a tip belongs to a people the choice shows, its own or through the culture it comes under. */
export const tipFor = (t: HouseTip, shown: readonly OriginId[]): boolean => shownWith({ origins: [t.tradition] }).some((o) => shown.includes(o))

/** Whose tips the page can show: Thai custom and feng shui always, Indian Vastu and Japanese home lore only when the choice of what to see includes them. */
export const shownTraditions = (cultures: readonly string[]): OriginId[] => HOUSE_ORIGINS.filter((t) => t === 'thai' || t === 'chinese' || cultures.includes(t))

/** A people with fewer of the app's own tips than this is no page of its own: Korea has one (J103). */
const ENOUGH = 3
const THIN = HOUSE_ORIGINS.filter((o) => TIPS.filter((t) => t.tradition === o).length < ENOUGH)

/** The traditions the page may open on. Someone who follows Korea opens on Thai custom and feng shui, as before, with the Korean tip on top. */
export const startTraditions = (traditions: readonly OriginId[]): OriginId[] => traditions.filter((o) => !THIN.includes(o))

/** Puts the tips of a people with few of them first, for someone who follows that people. */
export const thinFirst = (tips: readonly HouseTip[], cultures: readonly string[]): HouseTip[] => {
  const mine = (t: HouseTip) => THIN.includes(t.tradition) && cultures.includes(t.tradition)
  return [...tips.filter(mine), ...tips.filter((t) => !mine(t))]
}
