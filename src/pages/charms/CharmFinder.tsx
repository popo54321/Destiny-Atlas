// The charm finder (ROADMAP J34): real charms and amulets, by what they are for, whose they are and
// where they are kept, and the guide to getting one safely. The data is in
// src/sections/charms/charmList.ts. The tradition starts on the choice of what to see.
import { pick, useLang } from '../../i18n/lang.ts'
import { useWords } from '../../core/text/t.ts'
import { cultureName } from '../../shared/lens/lensLabel.ts'
import { lensCultures, useLens } from '../../shared/lens/lens.ts'
import { CHARMS } from '../../sections/charms/charmList.ts'
import { CHARM_USES, FINDER_TRADITIONS, type Charm, type CharmUse, type FinderTradition } from '../../sections/charms/charmTypes.ts'
import { BUY_SAFELY, BUY_SOURCES } from '../../sections/charms/buySafely.ts'
import type { Both } from '../../sections/content.types.ts'
import { Lines, Part, Pills, ShelfAdjust, ShelfCard, ShelfDetail, ShelfList, Sources } from '../shelf/Shelf.tsx'
import { openGoodDay } from '../house/links.ts'
import { filterCharms, startTradition, type FinderFilters, type TraditionFilter } from './finder.ts'
import { CHARMS_WORDS } from './words.ts'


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
    <ShelfDetail title={t(c.names)} sub={[c.names.local?.map((x) => `${x.text} (${t(x.lang)})`).join(', '), w.list(c.traditions.map((x) => cultureName(x, lang))), w.kept[c.kept]].filter(Boolean).join(' · ')} onBack={onBack}>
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

export function CharmFinder({ filters, onFilters, onOpen, onGuide }: { filters: FinderFilters; onFilters: (f: FinderFilters) => void; onOpen: (id: string) => void; onGuide: () => void }) {
  const [lang] = useLang()
  const w = useWords(CHARMS_WORDS)
  const t = (b: Both) => pick(b, lang)
  const { lens } = useLens()
  const start = startTradition(lensCultures(lens))
  // A new choice of what to see starts the tradition again (the wish and the place stay).
  const tradition: TraditionFilter = filters.lens === lens ? filters.tradition : start
  const set = (f: Partial<FinderFilters>) => onFilters({ ...filters, tradition, lens, ...f })
  const all = () => onFilters({ lens, tradition: null, use: null, kept: null })
  const list = filterCharms(CHARMS, { ...filters, tradition }, lensCultures(lens))
  const names = (x: FinderTradition) => cultureName(x, lang)
  const mine = tradition === 'mine' ? w.list(FINDER_TRADITIONS.filter((x) => (lensCultures(lens) as readonly string[]).includes(x)).map(names)) : null
  const traditionLabel = tradition === 'mine' ? mine : tradition && names(tradition)
  return (
    <>
      <button type="button" className="btn secondary charm-guide" onClick={onGuide}>
        🛡️ {w.openGuide}
      </button>
      <ShelfAdjust shown={list.length} total={CHARMS.length} on={[traditionLabel, filters.use && w.use[filters.use], filters.kept && w.kept[filters.kept]].filter((x): x is string => !!x)} onClear={all}>
        <div className="shelf-filters">
          <Pills<CharmUse> label={w.forWhat} options={CHARM_USES.map((id) => ({ id, label: w.use[id] }))} value={filters.use} onChange={(use) => set({ use })} />
          <Pills<Exclude<TraditionFilter, null>> label={w.whose} options={[...(start === 'mine' ? [{ id: 'mine' as const, label: w.mine }] : []), ...FINDER_TRADITIONS.map((id) => ({ id, label: names(id) }))]} value={tradition} onChange={(x) => set({ tradition: x })} />
          <Pills<'worn' | 'home'> label={w.whereKept} options={(['worn', 'home'] as const).map((id) => ({ id, label: w.kept[id] }))} value={filters.kept} onChange={(kept) => set({ kept })} />
        </div>
      </ShelfAdjust>
      {tradition !== null && tradition === start && (
        <p className="small muted charm-lens">
          {w.onlyLens(traditionLabel ?? '')}{' '}
          <button type="button" className="btn secondary" onClick={() => set({ tradition: null })}>
            {w.allTraditions}
          </button>
        </p>
      )}
      <ShelfList pose="bracelet" total={CHARMS.length} shown={list.length} onReset={all}>
        {list.map((c) => (
          <ShelfCard key={c.id} title={t(c.names)} sub={[c.traditions.map(names).join(', '), w.kept[c.kept]].join(' · ')} text={t(c.what)} tags={c.uses.map((x) => w.use[x])} onOpen={() => onOpen(c.id)} />
        ))}
      </ShelfList>
    </>
  )
}
