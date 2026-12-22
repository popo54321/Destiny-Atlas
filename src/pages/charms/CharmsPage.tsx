// Charms (ROADMAP step 13): real charms and amulets (J34, CharmFinder.tsx), lucky stones and gems,
// and a maker for your own lucky bracelet (J2, BraceletMaker.tsx). The data is in src/sections/charms.
import { useLayoutEffect, useRef, useState } from 'react'
import { pick, useLang } from '../../i18n/lang.ts'
import { useWords } from '../../core/text/t.ts'
import { usePageArt } from '../../systems/pageTheme.ts'
import { STONES } from '../../sections/charms/data.ts'
import { CHARM_WISHES, STONE_COLOURS, type CharmWish, type Stone, type StoneColour } from '../../sections/charms/types.ts'
import type { Both } from '../../sections/content.types.ts'
import type { TabProps } from '../../sections/types.ts'
import { Lines, OriginPicker, Part, Pills, ShelfAdjust, ShelfCard, ShelfDetail, ShelfIntro, ShelfList, Sources } from '../shelf/Shelf.tsx'
import { PRECIOUS } from '../../sections/charms/braceletRules.ts'
import { BraceletMaker } from './BraceletMaker.tsx'
import { MAKER_START, type MakerChoices } from './makerChoices.ts'
import { CHARMS, CHARM_ORIGINS } from '../../sections/charms/charmList.ts'
import { BuyGuide, CharmDetail, CharmFinder } from './CharmFinder.tsx'
import { FINDER_START, type FinderFilters } from './finder.ts'
import LensNote from '../../shared/lens/LensNote.tsx'
import { filterLabel } from '../../shared/lens/lensLabel.ts'
import { useCultureFilter } from '../../shared/lens/useCultureFilter.ts'
import { STONE_ORIGINS } from '../../sections/charms/traditions.ts'
import { filterStones, stonePeople } from './filters.ts'
import { CHARMS_WORDS } from './words.ts'
import { CHARMS_WORLD } from '../../sections/world.ts'
import { sortWorld, useWorld } from '../../shared/lens/useWorld.ts'
import { useFolds } from '../shelf/useFolds.ts'
import { WorldFold } from '../shelf/WorldFold.tsx'
import { ORIGIN_NAMES, originsIn } from '../../systems/regions.ts'

function StoneDetail({ s, onBack }: { s: Stone; onBack: () => void }) {
  const [lang] = useLang()
  const w = useWords(CHARMS_WORDS)
  const t = (b: Both) => pick(b, lang)
  return (
    <ShelfDetail title={t(s.names)} sub={[lang === 'th' ? s.names.en : s.names.th, s.colours.map((c) => w.colours[c]).join(', ')].join(' · ')} onBack={onBack} origins={s.origins}>
      <Part title={w.saidToHelp}>
        <p>{t(s.saidToHelp)}</p>
        <p className="small muted">{s.wishes.map((x) => w.wish[x]).join(', ')}</p>
      </Part>
      {s.whatItIs && (
        <Part title={w.whatItIs}>
          <p>{t(s.whatItIs)}</p>
        </Part>
      )}
      {s.goesWith && (
        <Part title={w.goesWith}>
          <Lines items={s.goesWith.map(t)} />
        </Part>
      )}
      <Part title={w.howToWear}>
        <Lines items={[...s.wear.map(t), ...(PRECIOUS[s.id]?.length ? [w.standInFor(w.list(PRECIOUS[s.id].map((id) => t(STONES.find((x) => x.id === id)!.names))))] : [])]} />
      </Part>
      <Part title={w.care}>
        <Lines items={s.care.map(t)} />
      </Part>
      {s.cleanse && (
        <Part title={w.cleanse}>
          <Lines items={s.cleanse.map(t)} />
        </Part>
      )}
      {s.caution && (
        <Part title={w.watchOut} tone="care">
          <p>{t(s.caution)}</p>
        </Part>
      )}
      <Sources sources={s.sources} />
    </ShelfDetail>
  )
}

/** The guide to getting a charm safely, opened like an entry. */
const GUIDE = 'guide'

export default function CharmsPage({ go }: Partial<TabProps>) {
  usePageArt(null)
  const [lang] = useLang()
  const w = useWords(CHARMS_WORDS)
  const t = (b: Both) => pick(b, lang)
  const [shelf, setShelf] = useState<'charms' | 'stones' | 'maker'>('charms')
  // The charms' own filters live here, so opening a charm keeps them (J34).
  const [finder, setFinder] = useState<FinderFilters>(FINDER_START)
  // The rest of the world's charms and stones come once the page has drawn (J100).
  const world = useWorld(CHARMS_WORLD)
  const folds = useFolds()
  const charmOrigins = originsIn([...CHARM_ORIGINS, ...world.charms.flatMap((c) => c.origins)])
  const stoneOrigins = originsIn([...STONE_ORIGINS, ...world.stones.flatMap((s) => s.origins)])
  const [charmsOf, setCharmsOf] = useCultureFilter(charmOrigins)
  const [wish, setWish] = useState<CharmWish | null>(null)
  const [colour, setColour] = useState<StoneColour | null>(null)
  // Whose belief: starts on the choice of what to see (ROADMAP J22).
  const [tradition, setTradition] = useCultureFilter(stoneOrigins)
  const names = ORIGIN_NAMES[lang]
  const clear = () => {
    setTradition(null)
    setWish(null)
    setColour(null)
  }
  const [open, setOpen] = useState<string | null>(null)
  // The charm the buying guide was opened from, to go back to it.
  const [guideFrom, setGuideFrom] = useState<string | null>(null)
  // The bracelet's choices live here, so opening a stone keeps them (J33).
  const [maker, setMaker] = useState<MakerChoices>(MAKER_START)
  // Where the page was when an entry was opened: going back returns there.
  const left = useRef(0)
  const show = (id: string | null) => {
    if (id && !open) left.current = window.scrollY
    setOpen(id)
  }
  useLayoutEffect(() => {
    window.scrollTo({ top: open ? 0 : left.current })
  }, [open])
  const stone = open ? [...STONES, ...world.stones].find((s) => s.id === open) : undefined
  if (stone) return <div className="shelf-page"><StoneDetail s={stone} onBack={() => show(null)} /></div>

  const charm = open ? [...CHARMS, ...world.charms].find((c) => c.id === open) : undefined
  if (charm) return <div className="shelf-page"><CharmDetail c={charm} onBack={() => show(null)} onGuide={() => { setGuideFrom(charm.id); show(GUIDE) }} go={go} /></div>
  if (open === GUIDE) return <div className="shelf-page"><BuyGuide onBack={() => { setGuideFrom(null); show(guideFrom) }} /></div>

  const { shown: stones, rest } = sortWorld<Stone>(STONES, world.stones, tradition, (l, of) => filterStones(l, wish, colour, of), stonePeople)
  const card = (s: Stone) => (
    <ShelfCard key={s.id} title={t(s.names)} sub={[...(s.origins ? [s.origins.map((x) => names[x]).join(', ')] : []), s.colours.map((c) => w.colours[c]).join(', ')].join(' · ')} text={t(s.saidToHelp)} tags={s.wishes.map((x) => w.wish[x])} onOpen={() => show(s.id)} />
  )
  return (
    <div className="shelf-page charms-page">
      <ShelfIntro pose="bracelet" cowAlt={w.cowAlt} title={w.title} notice={w.notice}>
        <p>{w.intro}</p>
      </ShelfIntro>
      <div className="shelf-switch" role="group" aria-label={w.title}>
        {(['charms', 'stones', 'maker'] as const).map((s) => (
          <button key={s} className={`btn${shelf === s ? '' : ' secondary'}`} aria-pressed={shelf === s} onClick={() => setShelf(s)}>
            {w[s]}
          </button>
        ))}
      </div>
      {shelf === 'charms' ? (
        <CharmFinder filters={finder} onFilters={setFinder} tradition={charmsOf} onTradition={setCharmsOf} onOpen={show} onGuide={() => show(GUIDE)} folds={folds} origins={charmOrigins} />
      ) : shelf === 'stones' ? (
        <>
          <p>{w.stonesIntro}</p>
          <ShelfAdjust shown={stones.length} total={Math.max(STONES.length, stones.length)} on={[filterLabel(tradition, names, lang), wish && w.wish[wish], colour && w.colours[colour]].filter((x): x is string => !!x)} onClear={clear}>
            <div className="shelf-filters">
              <OriginPicker pills label={w.tradition} options={stoneOrigins} names={names} value={tradition} onChange={setTradition} />
              <Pills label={w.forWhat} options={CHARM_WISHES.map((id) => ({ id, label: w.wish[id] }))} value={wish} onChange={setWish} />
              <Pills label={w.colour} options={STONE_COLOURS.map((id) => ({ id, label: w.colours[id] }))} value={colour} onChange={setColour} />
            </div>
          </ShelfAdjust>
          <LensNote options={stoneOrigins} filter={tradition} names={names} onAll={() => setTradition(null)} lang={lang} />
          <ShelfList pose="bracelet" total={STONES.length} shown={stones.length} onReset={clear}>
            {stones.map(card)}
          </ShelfList>
          <WorldFold id="stones" entries={rest} peopleOf={stonePeople} folds={folds}>
            {(l) => <div className="shelf-cards">{l.map(card)}</div>}
          </WorldFold>
        </>
      ) : (
        <BraceletMaker choices={maker} onChoices={setMaker} onOpen={show} />
      )}
    </div>
  )
}
