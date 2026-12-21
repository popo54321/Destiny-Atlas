import { Suspense, useEffect, useRef, useState } from 'react'
import { PageArtContext, applyLook } from './systems/pageTheme.ts'
import PageGuard from './shared/PageGuard.tsx'
import BackToTop from './shared/BackToTop.tsx'
import { useSyncMe } from './people/useSyncMe.ts'
import LensSwitch, { LensWelcome } from './shared/lens/LensSwitch.tsx'
import { useLens } from './shared/lens/lens.ts'
import { useLang, pick } from './i18n/lang.ts'
import { HOME, TABS, tabOf } from './app/tabs.tsx'
import { APP_WORDS as UI_WORDS } from './app/words.ts'
import BottomBar from './app/BottomBar.tsx'
import SubTabs from './app/SubTabs.tsx'
import PersonAvatar from './app/PersonAvatar.tsx'
import { backStep, closeNewestPanel, depthOf, depthState, openPanels } from './app/back.ts'
import { isNative } from './install/native.ts'
import { IS_NEXT } from './core/channel/channel.ts'
import { Cow, CowFace } from './mascot/Cow.tsx'

// The tabs, their pages and their looks all come from the registry: the shell's own tabs
// in src/app/tabs.tsx and each section's in src/sections/ (see HANDOVER "How to add a
// section"). The bottom bar groups them into five places (src/app/places.ts, ROADMAP
// J17). Each page loads when its tab is first opened (src/core/ui/lazyPage.ts).

const fromHash = () => tabOf(location.hash).id

const ignoreArt = () => {}

export default function App() {
  const [tab, setTab] = useState<string>(fromHash)
  useSyncMe()
  const [lang] = useLang()
  // A new choice of what to see opens each page afresh, so its own filters start from it (ROADMAP J16).
  const { lens } = useLens()
  // Each tab wears its section's look (today the Holy Moo look everywhere); only the
  // arts' own sections inside a page are themed.
  const current = tabOf(tab)
  useEffect(() => applyLook(current.look), [current.look])

  // How many screens deep this visit is, kept in each history entry (src/app/back.ts).
  const depth = useRef(0)
  const tabNow = useRef(tab)
  useEffect(() => {
    tabNow.current = tab
  }, [tab])
  useEffect(() => {
    const known = depthOf(history.state)
    if (known === null) history.replaceState(depthState(0), '')
    depth.current = known ?? 0
    // The browser's Back and Forward buttons, and links such as <a href="#today">.
    const onMove = () => {
      const n = depthOf(history.state)
      if (n === null) {
        // A plain link added this entry: number it as one more screen.
        depth.current += 1
        history.replaceState(depthState(depth.current), '')
      } else depth.current = n
      const next = fromHash()
      if (next !== tabNow.current) {
        tabNow.current = next
        setTab(next)
        window.scrollTo({ top: 0 })
      }
    }
    window.addEventListener('popstate', onMove)
    window.addEventListener('hashchange', onMove)
    return () => {
      window.removeEventListener('popstate', onMove)
      window.removeEventListener('hashchange', onMove)
    }
  }, [])
  const choose = (id: string) => {
    if (!TABS.some((t) => t.id === id)) return
    if (id !== tabNow.current) {
      depth.current += 1
      history.pushState(depthState(depth.current), '', `#${id}`)
      tabNow.current = id
      setTab(id)
    }
    window.scrollTo({ top: 0 })
  }
  // Android's back button: close a panel, go back a screen, then the home page, then close the app.
  const back = useRef(() => {})
  useEffect(() => {
    back.current = () => {
      const step = backStep({ panels: openPanels(), depth: depth.current, tab: tabNow.current, home: HOME })
      if (step === 'close') closeNewestPanel()
      else if (step === 'back') history.back()
      else if (step === 'home') {
        history.replaceState(depthState(depth.current), '', `#${HOME}`)
        tabNow.current = HOME
        setTab(HOME)
        window.scrollTo({ top: 0 })
      } else void import('@capacitor/app').then(({ App: NativeApp }) => NativeApp.exitApp())
    }
  })
  useEffect(() => {
    if (!isNative()) return
    let off: (() => void) | null = null
    let gone = false
    void import('@capacitor/app').then(async ({ App: NativeApp }) => {
      const handle = await NativeApp.addListener('backButton', () => back.current())
      if (gone) void handle.remove()
      else off = () => void handle.remove()
    })
    return () => {
      gone = true
      off?.()
    }
  }, [])

  const w = pick(UI_WORDS, lang)
  return (
    <PageArtContext.Provider value={ignoreArt}>
    <div className="app">
      <header className="app-header">
        <h1>
          <button className="brand" onClick={() => choose(HOME)} aria-label={w.backHome}>
            <CowFace />
            <span className="brand-name">
              Holy Moo
              {IS_NEXT && <span className="test-badge">{w.testVersion}</span>}
              <small>{w.tagline}</small>
            </span>
          </button>
        </h1>
        <div className="header-tools">
          <PersonAvatar onEdit={() => choose('people')} />
          <LensSwitch />
        </div>
      </header>
      <main key={`${lang}|${lens}`}>
        <LensWelcome />
        <SubTabs tab={tab} tabs={TABS} go={choose} />
        <PageGuard key={tab} page={tab}>
          <Suspense
            fallback={
              <p className="moo-loading small">
                <Cow size={56} /> {w.loading}
              </p>
            }
          >
            <current.Page go={choose} tabs={TABS} />
          </Suspense>
        </PageGuard>
      </main>
      <footer className="app-footer">
        <b>{w.entertainmentOnly}</b>{' '}
        {w.allInBrowser}
      </footer>
      <BackToTop />
      <BottomBar tab={tab} go={choose} />
    </div>
    </PageArtContext.Provider>
  )
}
