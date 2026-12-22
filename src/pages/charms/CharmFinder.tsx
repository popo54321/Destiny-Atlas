// The charm finder (ROADMAP J34): real charms and amulets, by what they are for, whose they are and
// where they are kept, and the guide to getting one safely. The data is in
// src/sections/charms/charmList.ts. The tradition starts on the choice of what to see.
import type { ReactNode } from 'react'
import { pick, useLang } from '../../i18n/lang.ts'
import { useWords } from '../../core/text/t.ts'
import LensNote from '../../shared/lens/LensNote.tsx'
import { sortWorld, useWorld } from '../../shared/lens/useWorld.ts'
import { CHARMS_WORLD } from '../../sections/world.ts'
import type { Folds } from '../shelf/useFolds.ts'
import { WorldFold } from '../shelf/WorldFold.tsx'
import { filterLabel } from '../../shared/lens/lensLabel.ts'
import type { CultureFilter } from '../../shared/lens/lens.ts'
import { CHARMS } from '../../sections/charms/charmList.ts'
import { CHARM_USES, type Charm, type CharmUse } from '../../sections/charms/charmTypes.ts'
import { BUY_SAFELY, BUY_SOURCES } from '../../sections/charms/buySafely.ts'
import type { Both } from '../../sections/content.types.ts'
import { Lines, OriginPicker, Part, Pills, ShelfAdjust, ShelfCard, ShelfDetail, ShelfList, Sources } from '../shelf/Shelf.tsx'
import { Results, SearchBox } from './SearchBox.tsx'
import { searchBoth } from './search.ts'
import { openGoodDay } from '../house/links.ts'
import { FINDER_START, filterCharms, type FinderFilters } from './finder.ts'
import { CHARMS_WORDS } from './words.ts'
import { ORIGIN_NAMES, type OriginId } from '../../systems/regions.ts'

export function CharmDetail({ c, onBack, onGuide, go }: { c: Charm; onBack: () => void; onGuide: () => void; go?: (tab: string) => void }) {
  const [lang] = useLang()
  const w = useWords(CHARMS_WORDS)
  const t = (b: Both) => pick(b, lang)
  const parts: [string, readonly Both[] | undefined][] = [
    [w.placeOf[c.kept], c.place],
    [w.firstUse, c.firstUse],
    [w.care, c.care],
    [w.taboos, c.taboos],
    [w.retire, c.retire],
  ]
  return (
    <ShelfDetail title={t(c.names)} sub={[c.names.local?.map((x) => `${x.text} (${t(x.lang)})`).join(', '), w.list(c.origins.map((x) => ORIGIN_NAMES[lang][x])), w.kept[c.kept]].filter(Boolean).join(' · ')} onBack={onBack} origins={c.origins}>
      <Part title={w.whatCharm}>
        <p>{t(c.what)}</p>
      </Part>
      <Part title={w.meaning}>
        <p>{t(c.meaning)}</p>
        <p className="small muted">{c.uses.map((x) => w.use[x]).join(', ')}</p>
      </Part>
      {c.safety && (
        <Part title={w.safety} tone="care">
          <Lines items={c.safety.map(t)} />
        </Part>
      )}
      {parts.map(([title, lines]) =>
        lines?.length ? (
          <Part key={title} title={title}>
            <Lines items={lines.map(t)} />
          </Part>
        ) : null,
      )}
      <Part title={c.temple ? w.beforeRenting : w.beforeBuying}>
        {c.buying && <Lines items={c.buying.map(t)} />}
        <div className="btn-row">
          <button type="button" className="btn secondary" onClick={onGuide}>
            {w.openGuide}
          </button>
          {c.goodDay && go && (
            <button type="button" className="btn secondary" onClick={() => openGoodDay(go, c.goodDay!)}>
              📅 {w.blessDay}
            </button>
          )}
        </div>
      </Part>
      <Sources sources={c.sources} />
    </ShelfDetail>
  )
}

/** The guide to getting a charm safely, as a page of its own. */
export function BuyGuide({ onBack }: { onBack: () => void }) {
  const [lang] = useLang()
  const w = useWords(CHARMS_WORDS)
  return (
    <ShelfDetail title={w.guideTitle} sub={w.guideNote} onBack={onBack}>
      {BUY_SAFELY.map((p) => (
        <Part key={p.id} title={pick(p.title, lang)} tone={p.tone}>
          <Lines items={p.lines.map((x) => pick(x, lang))} />
        </Part>
      ))}
      <Sources sources={BUY_SOURCES} />
    </ShelfDetail>
  )
}

interface FinderProps {
  filters: FinderFilters
  onFilters: (f: FinderFilters) => void
  /** Whose charms: starts on the choice of what to see (ROADMAP J22). */
  tradition: CultureFilter<OriginId>
  onTradition: (t: CultureFilter<OriginId>) => void
  onOpen: (id: string) => void
  onGuide: () => void
  folds: Folds
  /** Whose charms there are, the world's too. */
  origins: readonly OriginId[]
  query: string
  onQuery: (q: string) => void
  /** The way to the stones, when the search finds some. */
  other?: ReactNode
}

const peopleOf = (c: Charm) => c.origins
/** Offered when a search finds nothing. */
const COMMON = ['buddha-amulet', 'pixiu', 'yue-lao-thread', 'maneki-neko', 'omamori', 'nazar']

export function CharmFinder({ filters, onFilters, tradition, onTradition, onOpen, onGuide, folds, origins, query, onQuery, other }: FinderProps) {
  const [lang] = useLang()
  const w = useWords(CHARMS_WORDS)
  const t = (b: Both) => pick(b, lang)
  const names = ORIGIN_NAMES[lang]
  const clear = () => {
    onFilters(FINDER_START)
    onTradition(null)
  }
  const reset = () => {
    clear()
    onQuery('')
  }
  const { charms: world } = useWorld(CHARMS_WORLD)
  const found = searchBoth(CHARMS, world, query, peopleOf)
  const { shown: matching, rest } = sortWorld(found.own, found.world, tradition, (l, of) => filterCharms(l, filters, of), peopleOf)
  // A filter left on must not hide the one charm someone typed the name of.
  const outside = !matching.length && found.own.length > 0 && !!query.trim()
  const list = outside ? found.own : matching
  const card = (c: Charm) => (
    <ShelfCard key={c.id} title={t(c.names)} sub={[c.origins.map((x) => names[x]).join(', '), w.kept[c.kept]].join(' · ')} text={t(c.what)} tags={c.uses.map((x) => w.use[x])} onOpen={() => onOpen(c.id)} />
  )
  return (
    <>
      <SearchBox shelf="charms" query={query} onQuery={onQuery} />
      <button type="button" className="btn secondary charm-guide" onClick={onGuide}>
        🛡️ {w.openGuide}
      </button>
      <ShelfAdjust shown={list.length} total={Math.max(CHARMS.length, list.length)} on={[filterLabel(tradition, names, lang), filters.use && w.use[filters.use], filters.kept && w.kept[filters.kept]].filter((x): x is string => !!x)} onClear={clear}>
        <div className="shelf-filters">
          <Pills<CharmUse> label={w.forWhat} options={CHARM_USES.map((id) => ({ id, label: w.use[id] }))} value={filters.use} onChange={(use) => onFilters({ ...filters, use })} />
          <OriginPicker label={w.tradition} options={origins} names={names} value={tradition} onChange={onTradition} />
          <Pills<'worn' | 'home'> label={w.whereKept} options={(['worn', 'home'] as const).map((id) => ({ id, label: w.kept[id] }))} value={filters.kept} onChange={(kept) => onFilters({ ...filters, kept })} />
        </div>
      </ShelfAdjust>
      <LensNote options={origins} filter={tradition} names={names} onAll={() => onTradition(null)} lang={lang} />
      <Results query={query} meant={found.meant} outside={outside} found={list.length} more={rest.length} offers={COMMON.flatMap((id) => CHARMS.filter((c) => c.id === id)).map((c) => ({ id: c.id, label: t(c.names) }))} onOpen={onOpen} onReset={reset} other={other}>
        {(list.length > 0 || !rest.length || !query.trim()) && (
          <ShelfList pose="bracelet" total={CHARMS.length} shown={list.length} onReset={reset}>
            {list.map(card)}
          </ShelfList>
        )}
        <WorldFold entries={rest} peopleOf={peopleOf} folds={folds} startOpen={!!query.trim() && !list.length}>
          {(l) => <div className="shelf-cards">{l.map(card)}</div>}
        </WorldFold>
      </Results>
    </>
  )
}
