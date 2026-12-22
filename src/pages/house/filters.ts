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
