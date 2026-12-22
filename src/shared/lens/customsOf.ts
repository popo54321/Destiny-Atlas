// Which peoples beyond the first six have customs in the app, for "Customs only" in "What to see" (J100).
import { SECTIONS } from '../../sections/registry.ts'
import { allWorlds, peopleOf } from '../../sections/world.ts'
import { FIRST_SIX, type OriginId } from '../../systems/regions.ts'

/** The topics that have something of each people beyond the first six, by the tab they are on. */
export async function customsOf(): Promise<Map<OriginId, string[]>> {
  const out = new Map<OriginId, string[]>()
  const add = (o: OriginId, tab: string) => {
    if (!FIRST_SIX.includes(o) && !out.get(o)?.includes(tab)) out.set(o, [...(out.get(o) ?? []), tab])
  }
  // The blue eye bead stands among the app's own charms.
  const { CHARMS } = await import('../../sections/charms/charmList.ts')
  for (const c of CHARMS) for (const o of c.origins) add(o, 'charms')
  for (const { topic, lists } of await allWorlds()) {
    const tabs = SECTIONS.find((s) => s.id === topic)?.tabs.map((t) => t.id) ?? []
    // A list named after one of the section's tabs is on that tab, else on its first.
    for (const [list, entries] of Object.entries(lists)) for (const e of entries) for (const o of peopleOf(e)) add(o, tabs.includes(list) ? list : tabs[0])
  }
  return out
}
