// One family of traditions on one page: the family's name, then each of its cultures with that
// culture's own look, card of main results and arts (GroupPage). Which culture shows is chosen in
// the Readings page's Adjust panel (ROADMAP J20); with no choice, every culture of the family shows.
import { useState, type ReactNode } from 'react'
import type { ChartResult } from '../../chart/engine/chart.ts'
import { tr, pick } from '../../i18n/lang.ts'
import GroupPage from './GroupPage.tsx'
import { groupInfo, type FamilyInfo, type GroupId, type GroupInfo } from '../../systems/groups.ts'
import type { ArtId } from '../../arts/types.ts'
import { READINGS_PAGE_WORDS as W } from './words.ts'
import { Native } from '../../shared/Native.tsx'

export default function FamilyPage({
  family,
  group,
  chart,
  name,
  personId,
  focus,
  onFocused,
  only: shownCulture,
  arts,
  elements,
}: {
  family: FamilyInfo
  /** The culture asked for; when it is not the first, the page starts filtered to it. */
  group: GroupId
  chart: ChartResult
  name?: string
  personId: string
  focus?: ArtId | null
  onFocused?: () => void
  /** The culture to show, or every culture of the family, when the page above chooses. */
  only?: GroupId | 'all'
  /** The arts in the choice of what to see: a later art is left out for someone on the first nine. Missing: every art. */
  arts?: readonly ArtId[]
  /** What to do with your elements, shown under the Chinese card. */
  elements?: ReactNode
}) {
  const [own] = useState<GroupId | 'all'>(() => (group !== family.groups[0] && !focus ? group : 'all'))
  const only = shownCulture ?? own
  const cultures = family.groups.map(groupInfo)
  const shown = (only === 'all' ? cultures : cultures.filter((g) => g.id === only)).filter((g) => !arts || g.arts.some((a) => arts.includes(a)))
  /** Only some of the culture's arts are chosen; undefined when all of them are. */
  const some = (g: GroupInfo) => (arts && g.arts.some((a) => !arts.includes(a)) ? g.arts.filter((a) => arts.includes(a)) : undefined)
  return (
    <div className="family-page">
      {/* A family of one culture is that culture: its own card says it all. */}
      {cultures.length > 1 && (
        <header className="card family-head">
          <h2>
            {tr(family.name)} <Native of={family.native} name={tr(family.name)} className="native" />
          </h2>
          <details className="read-origin small">
            <summary>{pick(W).whereFrom}</summary>
            <p>{tr(family.origin)}</p>
          </details>
        </header>
      )}
      {shown.map((g) => (
        <div key={g.id} className="family-culture">
          <GroupPage group={g} only={some(g)} chart={chart} name={name} personId={personId} focus={focus} onFocused={onFocused} elements={elements} />
        </div>
      ))}
    </div>
  )
}
