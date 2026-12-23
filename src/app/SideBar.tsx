// The sidebar of the computer layout (ROADMAP J21), in place of the phone's slim header and
// bottom bar: Holy Moo at the top, then the person (tap to switch) and "What to see", then the
// same five places as the bottom bar, with every item of More listed under More.
import { useEffect, useRef } from 'react'
import { pick, tr, useLang } from '../i18n/lang.ts'
import type { TabEntry } from '../sections/types.ts'
import LensSwitch from '../shared/lens/LensSwitch.tsx'
import { CowFace } from '../mascot/Cow.tsx'
import { PLACES, moreTabs, placeOf } from './places.ts'
import PersonAvatar from './PersonAvatar.tsx'
import { APP_WORDS } from './words.ts'

export interface SideBarProps {
  tab: string
  tabs: readonly TabEntry[]
  go: (tab: string) => void
}

export default function SideBar({ tab, tabs, go }: SideBarProps) {
  const [lang] = useLang()
  const w = pick(APP_WORDS, lang)
  const here = placeOf(tab)?.id
  // The list can be longer than the window: the marked page stays in view.
  const nav = useRef<HTMLElement>(null)
  useEffect(() => {
    // Braces: newer browsers return a promise here, which must not become the effect's clean-up.
    nav.current?.querySelector('[aria-current=page]')?.scrollIntoView?.({ block: 'nearest' })
  }, [tab])
  const more = moreTabs(tabs.map((t) => t.id))
  return (
    <div className="side-bar">
      <header className="side-head">
        <h1>
          <button type="button" className="brand side-brand" onClick={() => go('home')} aria-label={w.backHome}>
            <CowFace />
            <span className="brand-name">
              Holy Moo
              <small>{w.tagline}</small>
            </span>
          </button>
        </h1>
      </header>
      <div className="side-who">
        <PersonAvatar onEdit={() => go('people')} withName />
        <LensSwitch />
      </div>
      <nav ref={nav} className="side-nav" aria-label={w.mainSections}>
        <ul className="side-places">
          {PLACES.map((p) => (
            <li key={p.id}>
              <button type="button" className="side-place" aria-current={here === p.id && (p.id !== 'more' || tab === 'more') ? 'page' : undefined} onClick={() => go(p.tabs[0])}>
                <span className="side-icon" aria-hidden="true">
                  {p.icon}
                </span>
                <span>{w[p.label] as string}</span>
              </button>
              {p.id === 'more' && (
                <ul className="side-more" aria-label={w.more}>
                  {more.map((id) => {
                    const t = tabs.find((x) => x.id === id)!
                    return (
                      <li key={id}>
                        <button type="button" className="side-item" aria-current={tab === id ? 'page' : undefined} onClick={() => go(id)}>
                          <span className="side-icon" aria-hidden="true">
                            {t.icon}
                          </span>
                          <span>{tr(t.label, lang)}</span>
                        </button>
                      </li>
                    )
                  })}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
