// The home page: the Holy Moo cow says hello with "Your day" (today for the person, in one card),
// then five tiles by what people come with (a big day, a worry, a dream…), the season, and every
// page of the app by name in small tiles: the sections (from the sections registry), each with its
// cow, and the shell's other tabs. The app and its updates are on Settings, one line away.
import { Suspense, lazy, useState } from 'react'
import InstallButton from '../../install/InstallButton.tsx'
import { askAppCard } from '../../install/appCardAsk.ts'
import NewApkCard from '../../install/NewApkCard.tsx'
import '../../install/install.css'
import { groupInfo, groupText, type GroupId } from '../../systems/groups.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { usePersonChart } from '../../people/usePerson.ts'
import { personLabel } from '../../people/people.ts'
import { lensCultures, useLens } from '../../shared/lens/lens.ts'
import { askReading } from '../readings/handoff.ts'
import NewArtCard from '../../shared/lens/NewArtCard.tsx'
import { Cow } from '../../mascot/Cow.tsx'
import DateOnlyNote, { DateOnlyLine } from '../../people/DateOnlyNote.tsx'
import type { DayView } from '../today/DayTabs.tsx'
import { SectionPicture } from './pictures.tsx'
import './home.css'
import { HOME_PAGE_WORDS as W } from './words.ts'
import type { HomeNeed } from './words.types.ts'

// "Your day" reads the arts for today, so its code loads after the page and works in small steps.
const YourDay = lazy(() => import('../today/YourDay.tsx'))
// The season (New Year, the clash year, Songkran) brings the festivals' calendars, so it loads after the page too.
const SeasonCard = lazy(() => import('./SeasonCard.tsx'))

/** What people come with, and the page that answers it. */
const NEEDS: readonly { id: HomeNeed; tab: string; icon: string }[] = [
  { id: 'bigDay', tab: 'gooddays', icon: '💍' },
  { id: 'worry', tab: 'pray', icon: '🕯️' },
  { id: 'dream', tab: 'dreams', icon: '😴' },
  { id: 'two', tab: 'match', icon: '💞' },
  { id: 'year', tab: 'year', icon: '📈' },
]

/** A link to one tab, in the reader's language. */
interface HomeLink {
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
          <strong>{l.label}</strong>
        </button>
      ))}
    </div>
  )
}

export default function HomePage({ sections, more, onGo }: Props) {
  const [lang] = useLang()
  const w = pick(W, lang)
  const { people, person, index, view } = usePersonChart()
  const cultures = lensCultures(useLens().lens)
  const [day, setDay] = useState<DayView>('today')
  // Never over the reading for everyone, which is what shows when the details give no chart.
  const name = view ? person.form.name.trim() : ''
  // A section with one page is one card to tap: a link inside it would only repeat its name.
  const wide = sections.filter((s) => s.id === 'charts')
  const single = sections.filter((s) => s.id !== 'charts' && s.links.length === 1)
  const several = sections.filter((s) => s.id !== 'charts' && s.links.length > 1)
  const openGroup = (g: GroupId) => {
    askReading({ culture: g })
    onGo('read')
  }

  const tile = (s: HomeSection) => (
    <section key={s.id} className={`moo-tile moo-tile-${s.id} card`}>
      <div className="moo-tile-head">
        <SectionPicture id={s.id} />
        <h3>{s.name}</h3>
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
            <h2>
              {w.luck[day](name || (view && people.people.length > 1 ? personLabel(person, index, lang) : ''))}
            </h2>
          </div>
        </div>
        <div className="moo-hero-text">
          <DateOnlyLine />
          {!view && (
            <p className="small muted">
              {w.generalReading} <a href="#people">{w.enterBirthDetails}</a>
            </p>
          )}
          <Suspense fallback={<p className="moo-luck yd-wait">…</p>}>
            <YourDay onView={setDay} />
          </Suspense>
          <DateOnlyNote />
          <div className="btn-row moo-hero-actions">
            <button className="btn" onClick={() => onGo('today')}>
              {w.seeToday}
            </button>
          </div>
        </div>
      </section>
      <h2 className="moo-h">{w.needTitle}</h2>
      <div className="moo-needs">
        {NEEDS.map((n) => (
          <button key={n.id} className="moo-need card" onClick={() => onGo(n.tab)}>
            <span className="moo-need-icon" aria-hidden="true">
              {n.icon}
            </span>
            <strong>{w.need[n.id].label}</strong>
            <span className="small muted">{w.need[n.id].note}</span>
          </button>
        ))}
      </div>
      <Suspense fallback={null}>
        <SeasonCard onGo={onGo} />
      </Suspense>
      <NewArtCard />

      <h2 className="moo-h">{w.pickTopic}</h2>
      {wide.map(tile)}
      {single.length > 0 && (
        <div className="moo-singles">
          {single.map((s) => (
            <button key={s.id} className={`moo-single moo-tile-${s.id} card`} onClick={() => onGo(s.links[0].id)}>
              <SectionPicture id={s.id} />
              <strong>{s.name}</strong>
            </button>
          ))}
        </div>
      )}
      {several.length > 0 && <div className="moo-sections">{several.map(tile)}</div>}

      {more.length > 0 && (
        <>
          <h2 className="moo-h">{w.more}</h2>
          <Links links={more} onGo={onGo} />
        </>
      )}

      <p className="moo-fun small">{w.entertainmentOnly}</p>
      <div className="moo-app">
        <InstallButton compact />
        <button className="btn secondary" onClick={() => (askAppCard(), onGo('settings'))}>
          🤖 {w.appAndUpdates}
        </button>
      </div>
    </div>
  )
}
