// Places to pray (ROADMAP step 13): which temple or shrine to visit to ask for
// what, and how to pray there; Thailand first, then the rest of Asia.
// The search (search.ts) and the topic (what to ask for) are the main ways in, both in view over the
// list (ROADMAP J47); the god, the tradition and the country are second filters, behind Adjust.
// A card shows the first line of why people go; a place's page has the rest.
// The data is in src/sections/pray/data.ts.
import { useEffect, useRef, useState } from 'react'
import type { CultureFilter } from '../../shared/lens/lens.ts'
import LensNote from '../../shared/lens/LensNote.tsx'
import { cultureName, filterLabel, mineOption } from '../../shared/lens/lensLabel.ts'
import { useCultureFilter } from '../../shared/lens/useCultureFilter.ts'
import { PRAY_TRADITIONS, type PrayTradition } from '../../sections/pray/traditions.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { useWords } from '../../core/text/t.ts'
import { usePageArt } from '../../systems/pageTheme.ts'
import { DEITIES, DEITY_IDS, deitiesOf, type DeityId } from '../../sections/pray/deities.ts'
import { FIRST_VISIT, visitKindOf } from '../../sections/pray/firstVisit.ts'
import { firstLine } from '../../sections/pray/firstLine.ts'
import { thanksOf } from '../../sections/pray/thanks.ts'
import { BIRTH_CHEDIS } from '../../sections/birth/chedis.ts'
import { Fold } from '../../shared/answer/Fold.tsx'
import { PLACES } from '../../sections/pray/data.ts'
import { PRAY_WISHES, type Country, type Place, type PrayWish } from '../../sections/pray/types.ts'
import type { Both } from '../../sections/content.types.ts'
import type { TabProps } from '../../sections/types.ts'
import { PlaceChants } from '../chants/PlaceChants.tsx'
import { Lines, Part, Picker, ShelfAdjust, ShelfCard, ShelfDetail, ShelfIntro, ShelfList, ShelfNote, ShelfNotFound, ShelfSearch, Sources, Topics } from '../shelf/Shelf.tsx'
import { SHELF_WORDS } from '../shelf/words.ts'
import { filterPlaces, mapLink, placeCountries, wishCounts } from './filters.ts'
import { clearPlaceAsk, peekPlaceAsk } from './handoff.ts'
import { searchPlaces } from './search.ts'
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

/** The twelve birth-year relic towers. */
const BIRTH_YEAR = new Set(Object.values(BIRTH_CHEDIS).map((c) => c.place))

/** Offered when a search finds nothing. */
const COMMON: DeityId[] = ['ganesha', 'guanyin', 'wessuwan', 'brahma', 'lakshmi']

function PlaceDetail({ p, onBack, onDeity, go }: { p: Place; onBack: () => void; onDeity: (id: DeityId) => void; go?: TabProps['go'] }) {
  const [lang] = useLang()
  const w = useWords(PRAY_WORDS)
  const t = (b: Both) => pick(b, lang)
  const other = lang === 'th' ? p.names.en : p.names.th
  const thanks = thanksOf(p)
  const visit = visitKindOf(p)
  const facts = ([['hours', p.hours], ['fee', p.fee], ['getThere', p.getThere]] as const).filter((x): x is readonly ['hours' | 'fee' | 'getThere', Both] => !!x[1])
  // The gods with other places to see as well.
  const shared = deitiesOf(p.id).filter((id) => PLACES.some((x) => x.id !== p.id && deitiesOf(x.id).includes(id)))
  const local = p.names.local?.map((n) => n.text) ?? []
  return (
    <ShelfDetail title={t(p.names)} sub={`${w.kind[p.kind]} · ${t(p.region)}, ${w.countries[p.country]} · ${w.alsoCalled}: ${[other, ...local].join(' · ')}`} onBack={onBack}>
      <Part title={w.why}>
        <p>{t(p.why)}</p>
        {BIRTH_YEAR.has(p.id) && (
          <>
            <p>{w.birthYear}</p>
            {go && (
              <p>
                <button type="button" className="btn secondary pray-birth-year" onClick={() => go('birthday')}>
                  {w.findBirthYear}
                </button>
              </p>
            )}
          </>
        )}
        {p.askFor.length > 0 && (
          <p className="pray-wishes">
            {p.askFor.map((x) => (
              <span key={x} className="shelf-tag small">
                {WISH_ICON[x]} {w.wish[x]}
              </span>
            ))}
          </p>
        )}
        <p className="small muted">{w.beliefNote}</p>
      </Part>
      <Part title={w.whoIsThere}>
        <p>{t(p.deity)}</p>
        {shared.length > 0 && (
          <div className="shelf-offers">
            {shared.map((id) => (
              <button key={id} type="button" className="btn secondary" onClick={() => onDeity(id)}>
                {w.morePlaces(t(DEITIES[id].names))}
              </button>
            ))}
          </div>
        )}
      </Part>
      {visit && (
        <Fold title={w.firstVisit[visit]}>
          <div className="card pray-first">
            <ol>
              {FIRST_VISIT[visit].steps.map((s) => (
                <li key={s.en}>{t(s)}</li>
              ))}
            </ol>
            <p className="small muted">{w.firstVisitNote}</p>
          </div>
        </Fold>
      )}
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
      {p.dont && (
        <Part title={w.dont}>
          <Lines items={p.dont.map(t)} />
        </Part>
      )}
      <Part title={w.thanks}>
        <Lines items={thanks.lines.map(t)} />
        {thanks.common && <p className="small muted">{w.thanksCommon}</p>}
      </Part>
      <Part title={w.beforeYouGo} tone="care">
        {facts.length > 0 && (
          <dl className="pray-facts">
            {facts.map(([id, text]) => (
              <div key={id}>
                <dt>{w[id]}</dt>
                <dd>{t(text)}</dd>
              </div>
            ))}
          </dl>
        )}
        {p.visitNote && <p>{t(p.visitNote)}</p>}
        <p className="small">{w.notice}</p>
        <p>
          <a className="btn secondary pray-map" href={mapLink(p)} target="_blank" rel="noreferrer">
            {w.map}
          </a>
        </p>
      </Part>
      <Sources sources={[...p.sources, ...(visit ? FIRST_VISIT[visit].sources : []), ...thanks.sources]} />
    </ShelfDetail>
  )
}

export default function PrayPage({ go }: Partial<TabProps>) {
  usePageArt(null)
  const [lang] = useLang()
  const w = useWords(PRAY_WORDS)
  const sw = useWords(SHELF_WORDS)
  const t = (b: Both) => pick(b, lang)
  const [query, setQuery] = useState('')
  const [deity, setDeity] = useState<DeityId | null>(null)
  // Starts on the tradition chosen in the header, in whatever country its places stand (ROADMAP J22).
  const [tradition, setTradition] = useCultureFilter<PrayTradition>(PRAY_TRADITIONS)
  const names = Object.fromEntries(PRAY_TRADITIONS.map((c) => [c, cultureName(c, lang)])) as Record<PrayTradition, string>
  const [country, setCountry] = useState<Country | null>(null)
  const [wish, setWish] = useState<PrayWish | null>(null)
  // The topic buttons fill most of a phone's screen, so choosing one brings its list into view.
  const chosen = useRef<HTMLParagraphElement>(null)
  const pickedWish = useRef(false)
  useEffect(() => {
    if (pickedWish.current && wish) chosen.current?.scrollIntoView?.({ block: 'nearest' })
    pickedWish.current = false
  }, [wish])
  // Another page (ปีชง, Your birthday) can ask for one place to be open.
  const [open, setOpen] = useState<string | null>(peekPlaceAsk)
  useEffect(clearPlaceAsk, [])
  const show = (id: string | null) => {
    setOpen(id)
    window.scrollTo({ top: 0 })
  }
  const clear = () => {
    setTradition(null)
    setCountry(null)
    setWish(null)
    setDeity(null)
  }
  const reset = () => {
    setQuery('')
    clear()
  }
  // From a place to every place with the same god.
  const showDeity = (id: DeityId) => {
    reset()
    setDeity(id)
    show(null)
  }
  const place = open ? PLACES.find((p) => p.id === open) : undefined
  if (place)
    return (
      <div className="shelf-page pray-page">
        <PlaceDetail p={place} go={go} onBack={() => show(null)} onDeity={showDeity} />
      </div>
    )

  // Every country is offered. Picking one where the tradition or the god has no place drops that filter.
  const pickCountry = (c: Country | null) => {
    if (c && !filterPlaces(PLACES, c, null, tradition, deity).length) {
      if (!filterPlaces(PLACES, c, null, tradition).length) setTradition(null)
      setDeity(null)
    }
    setCountry(c)
  }
  const pickTradition = (x: CultureFilter<PrayTradition>) => {
    if (country && !filterPlaces(PLACES, country, null, x).length) setCountry(null)
    if (deity && !filterPlaces(PLACES, null, null, x, deity).length) setDeity(null)
    setTradition(x)
  }
  const pickWish = (x: PrayWish | null) => {
    pickedWish.current = true
    setWish(x)
  }
  const pickDeity = (x: DeityId | null) => {
    if (x && !filterPlaces(PLACES, country, null, tradition, x).length) {
      setCountry(null)
      setTradition(null)
    }
    setDeity(x)
  }
  const { found: all, meant, near } = searchPlaces(PLACES, query)
  const matching = filterPlaces(all, country, wish, tradition, deity)
  // A filter left on must not hide the one place someone typed the name of.
  const outside = !matching.length && all.length > 0 && !!query.trim()
  const places = outside ? all : matching
  const counts = wishCounts(PLACES, country, tradition, deity)
  const deityCounts = DEITY_IDS.map((id) => ({ id, n: PLACES.filter((p) => deitiesOf(p.id).includes(id)).length }))
  const on = [filterLabel(tradition, names, lang), deity && t(DEITIES[deity].names), wish && `${WISH_ICON[wish]} ${w.wish[wish]}`, country && w.countries[country]].filter((x): x is string => !!x)
  return (
    <div className="shelf-page pray-page">
      <ShelfIntro pose="wai" cowAlt={w.cowAlt} title={w.title} notice={w.notice}>
        <p>{w.intro}</p>
      </ShelfIntro>
      <div className="shelf-filters">
        <ShelfSearch label={w.search} hint={w.searchHint} value={query} onChange={setQuery} />
      </div>
      <Topics
        id="pray-topics-title"
        title={w.topicsTitle}
        options={PRAY_WISHES.map((id) => ({ id, icon: WISH_ICON[id], label: w.wish[id], count: counts[id], countLabel: w.places(counts[id]) }))}
        value={wish}
        onChange={pickWish}
      />
      {/* The god, the tradition and the country sit behind Adjust (ROADMAP J20). */}
      <ShelfAdjust shown={places.length} total={PLACES.length} on={on} onClear={clear}>
        <div className="shelf-filters">
          <Picker label={w.deity} options={deityCounts.map(({ id, n }) => ({ id, label: `${t(DEITIES[id].names)} (${n})` }))} value={deity} onChange={pickDeity} />
          <Picker label={w.tradition} options={[...mineOption(lang), ...PRAY_TRADITIONS.map((id) => ({ id, label: names[id] }))]} value={tradition} onChange={pickTradition} />
          <Picker label={w.country} options={placeCountries(PLACES).map((id) => ({ id, label: w.countries[id] }))} value={country} onChange={pickCountry} />
        </div>
      </ShelfAdjust>
      <LensNote options={PRAY_TRADITIONS} filter={tradition} names={names} onAll={() => setTradition(null)} lang={lang} />
      {wish && !outside && (
        <p className="pray-chosen" ref={chosen}>
          <strong>
            {WISH_ICON[wish]} {w.wish[wish]}
          </strong>{' '}
          <span className="muted">{w.wishNote[wish]}</span>
          <br />
          <span className="small muted">{w.shownFor(places.length, w.wish[wish])}</span>
        </p>
      )}
      {meant && <ShelfNote>{sw.didYouMean(meant.join(' '))}</ShelfNote>}
      {near && <ShelfNote>{w.near}</ShelfNote>}
      {outside && <ShelfNote>{sw.outsideFilter}</ShelfNote>}
      {!all.length ? (
        <ShelfNotFound query={query} near={false} tip={w.searchTip} offers={COMMON.map((id) => ({ id, label: t(DEITIES[id].names) }))} onOpen={(id) => showDeity(id as DeityId)} onReset={reset} />
      ) : (
        <ShelfList pose="wai" total={PLACES.length} shown={places.length} onReset={reset}>
          {places.map((p) => (
            <ShelfCard key={p.id} title={t(p.names)} sub={`${w.kind[p.kind]} · ${t(p.region)}, ${w.countries[p.country]}`} text={t(firstLine(p))} tags={p.askFor.map((x) => w.wish[x])} onOpen={() => show(p.id)} />
          ))}
        </ShelfList>
      )}
    </div>
  )
}
