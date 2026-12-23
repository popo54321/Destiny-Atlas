// The home page: the Holy Moo cow says hello with "Your day" (today for the person, in one card),
// then the sections (from the sections registry): the charts across the whole width, a card to tap
// for each section with one page, a wider card for each with more, a
// smaller tile for each planned section, and the shell's other tabs.
import { Suspense, lazy, useRef, useState } from 'react'
import InstallButton from '../../install/InstallButton.tsx'
import AppCard, { APP_CARD_ID } from '../../install/AppCard.tsx'
import NewApkCard from '../../install/NewApkCard.tsx'
import { INSTALL_WORDS } from '../../install/words.ts'
import '../../install/install.css'
import { groupInfo, groupText, type GroupId } from '../../systems/groups.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { usePageArt } from '../../systems/pageTheme.ts'
import { usePersonChart } from '../../people/usePerson.ts'
import { personLabel } from '../../people/people.ts'
import { lensCultures, useLens } from '../../shared/lens/lens.ts'
import { askReading } from '../readings/handoff.ts'
import NewArtCard from '../../shared/lens/NewArtCard.tsx'
import { Cow } from '../../mascot/Cow.tsx'
import DateOnlyNote, { DateOnlyLine } from '../../people/DateOnlyNote.tsx'
import type { DayView } from '../today/DayTabs.tsx'
import QuickStart from './QuickStart.tsx'
import { SectionPicture } from './pictures.tsx'
import './home.css'
import { HOME_PAGE_WORDS as W } from './words.ts'

// "Your day" reads the arts for today, so its code loads after the page and works in small steps.
const YourDay = lazy(() => import('../today/YourDay.tsx'))
// The season (New Year, the clash year, Songkran) brings the festivals' calendars, so it loads after the page too.
const SeasonCard = lazy(() => import('./SeasonCard.tsx'))

/** A link to one tab, in the reader's language. */
export interface HomeLink {
  id: string
  label: string
  note: string
  icon: string
}

/** One section's tile: its name, a line on what it holds, and its tabs. */
export interface HomeSection {
  id: string
  name: string
  note: string
  links: HomeLink[]
  /** A planned section, not started yet: a small tile under "Coming later". */
  placeholder?: boolean
}

interface Props {
  sections: HomeSection[]
  /** The shell's own tabs (About the arts, Birth details). */
  more: HomeLink[]
  onGo: (tab: string) => void
}

function Links({ links, onGo }: { links: HomeLink[]; onGo: (tab: string) => void }) {
  return (
    <div className="moo-links">
      {links.map((l) => (
        <button key={l.id} className="moo-link" onClick={() => onGo(l.id)}>
          <span className="moo-link-icon" aria-hidden="true">
            {l.icon}
          </span>
          <span>
            <strong>{l.label}</strong>
            <span className="small muted">{l.note}</span>
          </span>
        </button>
      ))}
    </div>
  )
}

export default function HomePage({ sections, more, onGo }: Props) {
  usePageArt(null)
  const [lang] = useLang()
  const w = pick(W, lang)
  const { people, person, index, unfilled, view } = usePersonChart()
  const hasPerson = !unfilled
  const cultures = lensCultures(useLens().lens)
  const [day, setDay] = useState<DayView>('today')
  const head = useRef<HTMLHeadingElement>(null)
  // Never over the reading for everyone, which is what shows when the details give no chart.
  const name = view ? person.form.name.trim() : ''
  const ready = sections.filter((s) => !s.placeholder)
  // A section with one page is one card to tap: a link inside it would only repeat its name.
  const wide = ready.filter((s) => s.id === 'charts')
  const single = ready.filter((s) => s.id !== 'charts' && s.links.length === 1)
  const several = ready.filter((s) => s.id !== 'charts' && s.links.length > 1)
  const planned = sections.filter((s) => s.placeholder)
  const openGroup = (g: GroupId) => {
    askReading({ culture: g })
    onGo('read')
  }

  const yourDay = (
    <Suspense fallback={<p className="moo-luck yd-wait">…</p>}>
      <YourDay onView={setDay} />
    </Suspense>
  )

  const tile = (s: HomeSection) => (
    <section key={s.id} className={`moo-tile moo-tile-${s.id} card`}>
      <div className="moo-tile-head">
        <SectionPicture id={s.id} />
        <div>
          <h3>{s.name}</h3>
          <p className="small muted">{s.note}</p>
        </div>
      </div>
      <Links links={s.links} onGo={onGo} />
      {s.id === 'charts' && cultures.length > 1 && (
        <div className="moo-cultures">
          <p className="small">{w.byCulture}</p>
          <div className="moo-culture-row">
            {cultures.map((id) => {
              const { name } = groupText(groupInfo(id), lang)
              return (
                <button key={id} className="moo-culture" aria-label={w.cultureReadings(name)} onClick={() => openGroup(id)}>
                  {name}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </section>
  )

  return (
    <div className="moo-home">
      <NewApkCard />
      <section className="moo-hero card">
        <div className="moo-hero-head">
          <Cow size={150} title={w.cowHello} className="moo-hero-cow" />
          <div>
            <p className="moo-hello">{w.hello(name)}</p>
            <h2 ref={head} tabIndex={-1}>
              {w.luck[day](name || (view && people.people.length > 1 ? personLabel(person, index, lang) : ''))}
            </h2>
          </div>
        </div>
        <div className="moo-hero-text">
          {/* Once the date is in, the reader is taken back to the heading, as the answer stands where the form was. */}
          {hasPerson ? (
            <>
              <DateOnlyLine />
              {!view && (
                <p className="small muted">
                  {w.generalReading} <a href="#people">{w.enterBirthDetails}</a>
                </p>
              )}
              {yourDay}
            </>
          ) : (
            <QuickStart onDone={() => head.current?.focus()}>
              <p className="small muted">{w.generalReading}</p>
              {yourDay}
            </QuickStart>
          )}
          <DateOnlyNote />
          <div className="btn-row moo-hero-actions">
            <button className="btn" onClick={() => onGo('today')}>
              {w.seeToday}
            </button>
            {!hasPerson && (
              <button className="btn secondary" onClick={() => onGo('people')}>
                {w.enterBirthDetails}
              </button>
            )}
          </div>
        </div>
      </section>
      <Suspense fallback={null}>
        <SeasonCard onGo={onGo} />
      </Suspense>
      <NewArtCard hasPerson={hasPerson} />
      <p className="moo-fun small">{w.entertainmentOnly}</p>
      <InstallButton />
      <a className="get-app-link small" href={`#${APP_CARD_ID}`} onClick={(e) => (e.preventDefault(), document.getElementById(APP_CARD_ID)?.scrollIntoView({ behavior: 'smooth' }))}>
        🤖 {pick(INSTALL_WORDS, lang).jumpToGetTheApp} ↓
      </a>

      <h2 className="moo-h">{w.pickTopic}</h2>
      {wide.map(tile)}
      {single.length > 0 && (
        <div className="moo-singles">
          {single.map((s) => (
            <button key={s.id} className={`moo-single moo-tile-${s.id} card`} onClick={() => onGo(s.links[0].id)}>
              <SectionPicture id={s.id} />
              <span>
                <strong>{s.name}</strong>
                <span className="small muted">{s.note}</span>
              </span>
            </button>
          ))}
        </div>
      )}
      {several.length > 0 && <div className="moo-sections">{several.map(tile)}</div>}

      {planned.length > 0 && (
        <>
          <h2 className="moo-h">{w.comingLater}</h2>
          <p className="small muted">{w.laterNote}</p>
          <div className="moo-soon">
            {planned.map((s) => (
              <button key={s.id} className={`moo-soon-card moo-planned-${s.id}`} onClick={() => onGo(s.links[0]?.id ?? s.id)}>
                <span className="moo-link-icon" aria-hidden="true">
                  {s.links[0]?.icon}
                </span>
                <span>
                  <strong>{s.name}</strong>
                  <span className="small muted">{s.note}</span>
                  <span className="moo-soon-tag small">{w.placeholder}</span>
                </span>
              </button>
            ))}
          </div>
        </>
      )}

      {more.length > 0 && (
        <>
          <h2 className="moo-h">{w.more}</h2>
          <Links links={more} onGo={onGo} />
        </>
      )}

      <AppCard />
    </div>
  )
}
