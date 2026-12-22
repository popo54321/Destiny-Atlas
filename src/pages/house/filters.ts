// The Home page's filters: whose belief and which part of the home.
import { inFilter, type CultureFilter } from '../../shared/lens/lens.ts'
import { HOUSE_TOPICS, HOUSE_TRADITIONS, type HouseTip, type HouseTopic, type HouseTradition } from '../../sections/house/types.ts'

/** The tips that match the filters (null means any), in the list's own order. */
export const filterTips = (list: readonly HouseTip[], tradition: CultureFilter<HouseTradition>, topic: HouseTopic | null): HouseTip[] =>
  list.filter((t) => inFilter(tradition, t.tradition) && (!topic || t.topic === topic))

/** The topics that have at least one tip (within a tradition if one is chosen), in the order of HOUSE_TOPICS. */
export const tipTopics = (list: readonly HouseTip[], tradition: CultureFilter<HouseTradition>): HouseTopic[] =>
  HOUSE_TOPICS.filter((x) => list.some((t) => t.topic === x && inFilter(tradition, t.tradition)))

/** Whose tips the page can show: Thai custom and feng shui always, Indian Vastu and Japanese home lore only when the choice of what to see includes them. */
export const shownTraditions = (cultures: readonly string[]): HouseTradition[] => HOUSE_TRADITIONS.filter((t) => t === 'thai' || t === 'chinese' || cultures.includes(t))
