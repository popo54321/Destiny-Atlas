// Charms (ROADMAP step 13): lucky stones and gems, and a maker for your own
// lucky bracelet (J2, BraceletMaker.tsx). The data is in src/sections/charms/data.ts.
import { useState } from 'react'
import { pick, useLang } from '../../i18n/lang.ts'
import { useWords } from '../../core/text/t.ts'
import { usePageArt } from '../../systems/pageTheme.ts'
import { STONES } from '../../sections/charms/data.ts'
import { CHARM_WISHES, STONE_COLOURS, type CharmWish, type Stone, type StoneColour } from '../../sections/charms/types.ts'
import type { Both } from '../../sections/content.types.ts'
import { Lines, Part, Pills, ShelfAdjust, ShelfCard, ShelfDetail, ShelfIntro, ShelfList, Sources } from '../shelf/Shelf.tsx'
import { BraceletMaker } from './BraceletMaker.tsx'
import LensNote from '../../shared/lens/LensNote.tsx'
import { cultureName, filterLabel, mineOption } from '../../shared/lens/lensLabel.ts'
import { useCultureFilter } from '../../shared/lens/useCultureFilter.ts'
import { CHARM_TRADITIONS, type CharmTradition } from '../../sections/charms/traditions.ts'
import { filterStones } from './filters.ts'
import { CHARMS_WORDS } from './words.ts'

function StoneDetail({ s, onBack }: { s: Stone; onBack: () => void }) {
  const [lang] = useLang()
  const w = useWords(CHARMS_WORDS)
  const t = (b: Both) => pick(b, lang)
  return (
    <ShelfDetail title={t(s.names)} sub={[lang === 'th' ? s.names.en : s.names.th, s.colours.map((c) => w.colours[c]).join(', ')].join(' · ')} onBack={onBack}>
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
        <Lines items={s.wear.map(t)} />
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

export default function CharmsPage() {
  usePageArt(null)
  const [lang] = useLang()
  const w = useWords(CHARMS_WORDS)
  const t = (b: Both) => pick(b, lang)
  const [shelf, setShelf] = useState<'stones' | 'maker'>('stones')
  const [wish, setWish] = useState<CharmWish | null>(null)
  const [colour, setColour] = useState<StoneColour | null>(null)
  // Whose belief: starts on the choice of what to see (ROADMAP J22).
  const [tradition, setTradition] = useCultureFilter<CharmTradition>(CHARM_TRADITIONS)
  const names = Object.fromEntries(CHARM_TRADITIONS.map((c) => [c, cultureName(c, lang)])) as Record<CharmTradition, string>
  const clear = () => {
    setTradition(null)
    setWish(null)
    setColour(null)
  }
  const [open, setOpen] = useState<string | null>(null)
  const show = (id: string | null) => {
    setOpen(id)
    window.scrollTo({ top: 0 })
  }
  const stone = open ? STONES.find((s) => s.id === open) : undefined
  if (stone) return <div className="shelf-page"><StoneDetail s={stone} onBack={() => show(null)} /></div>

  const stones = filterStones(STONES, wish, colour, tradition)
  return (
    <div className="shelf-page charms-page">
      <ShelfIntro pose="bracelet" cowAlt={w.cowAlt} title={w.title} notice={w.notice}>
        <p>{w.intro}</p>
      </ShelfIntro>
      <div className="shelf-switch" role="group" aria-label={w.title}>
        {(['stones', 'maker'] as const).map((s) => (
          <button key={s} className={`btn${shelf === s ? '' : ' secondary'}`} aria-pressed={shelf === s} onClick={() => setShelf(s)}>
            {w[s]}
          </button>
        ))}
      </div>
      {shelf === 'stones' ? (
        <>
          <ShelfAdjust shown={stones.length} total={STONES.length} on={[filterLabel(tradition, names, lang), wish && w.wish[wish], colour && w.colours[colour]].filter((x): x is string => !!x)} onClear={clear}>
            <div className="shelf-filters">
              <Pills label={w.tradition} options={[...mineOption(lang), ...CHARM_TRADITIONS.map((id) => ({ id, label: names[id] }))]} value={tradition} onChange={setTradition} />
              <Pills label={w.forWhat} options={CHARM_WISHES.map((id) => ({ id, label: w.wish[id] }))} value={wish} onChange={setWish} />
              <Pills label={w.colour} options={STONE_COLOURS.map((id) => ({ id, label: w.colours[id] }))} value={colour} onChange={setColour} />
            </div>
          </ShelfAdjust>
          <LensNote options={CHARM_TRADITIONS} filter={tradition} names={names} onAll={() => setTradition(null)} lang={lang} />
          <ShelfList pose="bracelet" total={STONES.length} shown={stones.length} onReset={clear}>
            {stones.map((s) => (
              <ShelfCard key={s.id} title={t(s.names)} sub={s.colours.map((c) => w.colours[c]).join(', ')} text={t(s.saidToHelp)} tags={s.wishes.map((x) => w.wish[x])} onOpen={() => show(s.id)} />
            ))}
          </ShelfList>
        </>
      ) : (
        <BraceletMaker onOpen={show} />
      )}
    </div>
  )
}
