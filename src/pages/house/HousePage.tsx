// Lucky home (บ้านมงคล, J7): Thai house beliefs and Chinese feng shui for the home.
// At the top, the person's good directions and moving day; then the tips, which
// can be narrowed by whose belief and which part of the home. The data is in
// src/sections/house/data.ts.
import { useState } from 'react'
import { isWide, shownOrigins, useLens } from '../../shared/lens/lens.ts'
import LensNote from '../../shared/lens/LensNote.tsx'
import { filterLabel } from '../../shared/lens/lensLabel.ts'
import { useCultureFilter } from '../../shared/lens/useCultureFilter.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { useWords } from '../../core/text/t.ts'
import { usePageArt } from '../../systems/pageTheme.ts'
import { TIPS } from '../../sections/house/data.ts'
import { type HouseTip, type HouseTopic } from '../../sections/house/types.ts'
import type { Both } from '../../sections/content.types.ts'
import type { TabProps } from '../../sections/types.ts'
import { Lines, OriginPicker, Part, Picker, ShelfAdjust, ShelfCard, ShelfDetail, ShelfIntro, ShelfList, Sources } from '../shelf/Shelf.tsx'
import { Directions, MovingDay } from './Directions.tsx'
import { openGoodDay } from './links.ts'
import { openNames } from '../names/handoff.ts'
import { filterTips, shownTraditions, startTraditions, thinFirst, tipFor, tipTopics } from './filters.ts'
import { HOUSE_WORLD } from '../../sections/world.ts'
import { useFollowed } from '../../shared/lens/customs.ts'
import { restOf, useWorld } from '../../shared/lens/useWorld.ts'
import { originsIn, type OriginId } from '../../systems/regions.ts'
import { useFolds } from '../shelf/useFolds.ts'
import { WorldFold } from '../shelf/WorldFold.tsx'
import { HOUSE_WORDS } from './words.ts'
import './house.css'

function TipDetail({ tip, onBack, go }: { tip: HouseTip; onBack: () => void; go: (tab: string) => void }) {
  const [lang] = useLang()
  const w = useWords(HOUSE_WORDS)
  const t = (b: Both) => pick(b, lang)
  const sub = [w.traditions[tip.tradition], w.topics[tip.topic], tip.terms].filter(Boolean).join(' · ')
  return (
    <ShelfDetail title={t(tip.names)} sub={sub} onBack={onBack} ask origins={[tip.tradition]}>
      <Part title={w.belief}>
        <p>{t(tip.belief)}</p>
        <p className="small muted">{w.beliefNote}</p>
      </Part>
      <Part title={w.doThis}>
        <Lines items={tip.doThis.map(t)} />
      </Part>
      {tip.avoid.length > 0 && (
        <Part title={w.avoid} tone="care">
          <Lines items={tip.avoid.map(t)} />
        </Part>
      )}
      {tip.sense && (
        <Part title={w.sense}>
          <p>{t(tip.sense)}</p>
        </Part>
      )}
      {tip.goodDay && (
        <p>
          <button className="btn" onClick={() => openGoodDay(go, tip.goodDay!)}>
            📅 {w.goodDay}
          </button>
        </p>
      )}
      <Sources sources={tip.sources} />
    </ShelfDetail>
  )
}

export default function HousePage({ go }: TabProps) {
  usePageArt(null)
  const [lang] = useLang()
  const w = useWords(HOUSE_WORDS)
  const t = (b: Both) => pick(b, lang)
  // Starts on the culture chosen in the header (ROADMAP J16).
  const { lens } = useLens()
  // India and Japan show only when "What to see" includes them (J42).
  const followed = useFollowed()
  const { tips: world } = useWorld(HOUSE_WORLD)
  const folds = useFolds()
  // With everything chosen, the rest of the world waits in the fold but for the peoples followed (J100).
  const mine = world.filter((x) => tipFor(x, isWide(lens) ? followed : shownOrigins(lens)))
  const traditions = originsIn([...shownTraditions(shownOrigins(lens)), ...mine.map((x) => x.tradition)])
  const [tradition, setTradition] = useCultureFilter<OriginId>(startTraditions(traditions))
  const all = thinFirst([...TIPS, ...mine].filter((x) => traditions.includes(x.tradition)), isWide(lens) ? [] : shownOrigins(lens))
  const [topic, setTopic] = useState<HouseTopic | null>(null)
  const [open, setOpen] = useState<string | null>(null)
  const show = (id: string | null) => {
    setOpen(id)
    window.scrollTo({ top: 0 })
  }
  const tip = open ? [...TIPS, ...world].find((x) => x.id === open) : undefined
  if (tip)
    return (
      <div className="shelf-page house-page">
        <TipDetail tip={tip} onBack={() => show(null)} go={go} />
      </div>
    )

  const topics = tipTopics(all, tradition)
  // A topic the chosen tradition has nothing for is dropped, so the list is never empty by accident.
  const shownTopic = topic && topics.includes(topic) ? topic : null
  const tips = filterTips(all, tradition, shownTopic)
  const rest = restOf(TIPS, world, tips, (l) => filterTips(l, null, shownTopic), (x) => [x.tradition])
  const card = (x: HouseTip) => <ShelfCard key={x.id} title={t(x.names)} sub={`${w.traditions[x.tradition]} · ${w.topics[x.topic]}`} text={t(x.summary)} tags={[]} onOpen={() => show(x.id)} />
  return (
    <div className="shelf-page house-page">
      <ShelfIntro pose="house" cowAlt={w.cowAlt} title={w.title} notice={w.notice}>
        <p>
          {w.intro}
          {(['indian', 'japanese', 'korean'] as const).filter((x) => traditions.includes(x)).map((x) => ` ${w.introMore[x]}`)}
        </p>
      </ShelfIntro>
      <div className="house-cards">
        <Directions go={go} />
        <MovingDay go={go} />
      </div>
      <p className="house-number">
        <button type="button" className="link-btn" onClick={() => openNames(go, 'house')}>
          🔢 {w.numberLink}
        </button>
      </p>
      {/* Whose belief and which part of the home sit behind Adjust (ROADMAP J20). */}
      <ShelfAdjust shown={tips.length} total={all.length} on={[filterLabel(tradition, w.traditions, lang), shownTopic && w.topics[shownTopic]].filter((x): x is string => !!x)} onClear={() => { setTradition(null); setTopic(null) }}>
        <div className="shelf-filters">
          <OriginPicker pills label={w.tradition} options={traditions} names={w.traditions} value={tradition} onChange={setTradition} />
          <Picker label={w.topic} options={topics.map((id) => ({ id, label: w.topics[id] }))} value={shownTopic} onChange={setTopic} />
        </div>
      </ShelfAdjust>
      {/* Only when there is nothing for the choice: whose tips show is on the line above. */}
      {!tradition && <LensNote options={traditions} filter={tradition} names={w.traditions} onAll={() => setTradition(null)} none={w.noneYet} lang={lang} />}
      <ShelfList pose="house" total={all.length} shown={tips.length} onReset={() => { setTradition(null); setTopic(null) }}>
        {tips.map(card)}
      </ShelfList>
      <WorldFold entries={rest} peopleOf={(x) => [x.tradition]} folds={folds}>
        {(l) => <div className="shelf-cards">{l.map(card)}</div>}
      </WorldFold>
    </div>
  )
}
