// Places to pray (ROADMAP step 13): which temple or shrine to visit to ask for
// what, and how to pray there; Thailand first, then South-East and East Asia.
// The topic (what to ask for) is the main way in; the tradition and the country are second filters.
// The data is in src/sections/pray/data.ts.
import { useEffect, useState } from 'react'
import type { CultureFilter } from '../../shared/lens/lens.ts'
import LensNote from '../../shared/lens/LensNote.tsx'
import { cultureName, filterLabel, mineOption } from '../../shared/lens/lensLabel.ts'
import { useCultureFilter } from '../../shared/lens/useCultureFilter.ts'
import { PRAY_TRADITIONS, type PrayTradition } from '../../sections/pray/traditions.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { useWords } from '../../core/text/t.ts'
import { usePageArt } from '../../systems/pageTheme.ts'
import { PLACES } from '../../sections/pray/data.ts'
import { PRAY_WISHES, type Country, type Place, type PrayWish } from '../../sections/pray/types.ts'
import type { Both } from '../../sections/content.types.ts'
import type { TabProps } from '../../sections/types.ts'
import { PlaceChants } from '../chants/PlaceChants.tsx'
import { Lines, Part, Picker, ShelfAdjust, ShelfCard, ShelfDetail, ShelfIntro, ShelfList, Sources, Topics } from '../shelf/Shelf.tsx'
import { filterPlaces, mapLink, placeCountries, wishCounts } from './filters.ts'
import { clearPlaceAsk, peekPlaceAsk } from './handoff.ts'
import { PRAY_WORDS } from './words.ts'
import './pray.css'

/** An icon per topic, beside its name on the topic buttons. */
const WISH_ICON: Record<PrayWish, string> = {
  love: '💗',
  work: '💼',
  money: '💰',
  luck: '🍀',
  study: '📚',
  health: '🩺',
  children: '👶',
  safety: '🧳',
  protection: '🛡️',
  court: '⚖️',
  house: '🏠',
  visa: '✈️',
  charm: '✨',
}

function PlaceDetail({ p, onBack, go }: { p: Place; onBack: () => void; go?: TabProps['go'] }) {
  const [lang] = useLang()
  const w = useWords(PRAY_WORDS)
  const t = (b: Both) => pick(b, lang)
  const other = lang === 'th' ? p.names.en : p.names.th
  const local = p.names.local?.map((n) => n.text) ?? []
  return (
    <ShelfDetail title={t(p.names)} sub={`${w.kind[p.kind]} · ${t(p.region)}, ${w.countries[p.country]} · ${w.alsoCalled}: ${[other, ...local].join(' · ')}`} onBack={onBack}>
      <Part title={w.why}>
        <p>{t(p.why)}</p>
        <p className="pray-wishes">
          {p.askFor.map((x) => (
            <span key={x} className="shelf-tag small">
              {WISH_ICON[x]} {w.wish[x]}
            </span>
          ))}
        </p>
        <p className="small muted">{w.beliefNote}</p>
      </Part>
      <Part title={w.whoIsThere}>
        <p>{t(p.deity)}</p>
      </Part>
      <Part title={w.howToPray}>
        <ol>
          {p.howToPray.map((s) => (
            <li key={s.en}>{t(s)}</li>
          ))}
        </ol>
      </Part>
      {go && <PlaceChants place={p} go={go} />}
      <Part title={w.offerings}>
        <Lines items={p.offerings.map(t)} />
      </Part>
      <Part title={w.etiquette}>
        <Lines items={p.etiquette.map(t)} />
      </Part>
      <Part title={w.beforeYouGo} tone="care">
        <p>{t(p.visitNote)}</p>
        <p className="small">{w.notice}</p>
        <p>
          <a href={mapLink(p)} target="_blank" rel="noreferrer">
            {w.map}
          </a>
        </p>
      </Part>
      <Sources sources={p.sources} />
    </ShelfDetail>
  )
}

export default function PrayPage({ go }: Partial<TabProps>) {
  usePageArt(null)
  const [lang] = useLang()
  const w = useWords(PRAY_WORDS)
  const t = (b: Both) => pick(b, lang)
  // Starts on the tradition chosen in the header, in whatever country its places stand (ROADMAP J22).
  const [tradition, setTradition] = useCultureFilter<PrayTradition>(PRAY_TRADITIONS)
  const names = Object.fromEntries(PRAY_TRADITIONS.map((c) => [c, cultureName(c, lang)])) as Record<PrayTradition, string>
  const [country, setCountry] = useState<Country | null>(null)
  const [wish, setWish] = useState<PrayWish | null>(null)
  // Another page (ปีชง, Your birthday) can ask for one place to be open.
  const [open, setOpen] = useState<string | null>(peekPlaceAsk)
  useEffect(clearPlaceAsk, [])
  const show = (id: string | null) => {
    setOpen(id)
    window.scrollTo({ top: 0 })
  }
  const place = open ? PLACES.find((p) => p.id === open) : undefined
  if (place)
    return (
      <div className="shelf-page pray-page">
        <PlaceDetail p={place} go={go} onBack={() => show(null)} />
      </div>
    )

  // Every country is offered. Picking one where the tradition has no place shows all its places.
  const pickCountry = (c: Country | null) => {
    if (c && !filterPlaces(PLACES, c, null, tradition).length) setTradition(null)
    setCountry(c)
  }
  const pickTradition = (x: CultureFilter<PrayTradition>) => {
    if (country && !filterPlaces(PLACES, country, null, x).length) setCountry(null)
    setTradition(x)
  }
  const places = filterPlaces(PLACES, country, wish, tradition)
  const counts = wishCounts(PLACES, country, tradition)
  const clear = () => {
    setTradition(null)
    setCountry(null)
    setWish(null)
  }
  return (
    <div className="shelf-page pray-page">
      <ShelfIntro pose="wai" cowAlt={w.cowAlt} title={w.title} notice={w.notice}>
        <p>{w.intro}</p>
      </ShelfIntro>
      {/* What to ask for and the country sit behind Adjust (ROADMAP J20). */}
      <ShelfAdjust shown={places.length} total={PLACES.length} on={[filterLabel(tradition, names, lang), wish && `${WISH_ICON[wish]} ${w.wish[wish]}`, country && w.countries[country]].filter((x): x is string => !!x)} onClear={clear}>
        <Topics
          id="pray-topics-title"
          title={w.topicsTitle}
          options={PRAY_WISHES.map((id) => ({ id, icon: WISH_ICON[id], label: w.wish[id], count: counts[id], countLabel: w.places(counts[id]) }))}
          value={wish}
          onChange={setWish}
        />
        <div className="shelf-filters">
          <Picker label={w.tradition} options={[...mineOption(lang), ...PRAY_TRADITIONS.map((id) => ({ id, label: names[id] }))]} value={tradition} onChange={pickTradition} />
          <Picker label={w.country} options={placeCountries(PLACES).map((id) => ({ id, label: w.countries[id] }))} value={country} onChange={pickCountry} />
        </div>
      </ShelfAdjust>
      <LensNote options={PRAY_TRADITIONS} filter={tradition} names={names} onAll={() => setTradition(null)} lang={lang} />
      {wish && (
        <p className="pray-chosen">
          <strong>
            {WISH_ICON[wish]} {w.wish[wish]}
          </strong>{' '}
          <span className="muted">{w.wishNote[wish]}</span>
          <br />
          <span className="small muted">{w.shownFor(places.length, w.wish[wish])}</span>
        </p>
      )}
      <ShelfList pose="wai" total={PLACES.length} shown={places.length} onReset={clear}>
        {places.map((p) => (
          <ShelfCard key={p.id} title={t(p.names)} sub={`${w.kind[p.kind]} · ${t(p.region)}, ${w.countries[p.country]}`} text={t(p.why)} tags={p.askFor.map((x) => w.wish[x])} onOpen={() => show(p.id)} />
        ))}
      </ShelfList>
    </div>
  )
}
