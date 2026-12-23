import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { applyAtlas } from './systems/themes.ts'
import PageGuard from './shared/PageGuard.tsx'
import BackToTop from './shared/BackToTop.tsx'
import { FileNote, type FileAnswer } from './people/OpenPeopleFile.tsx'
import { noOneYet, usePeople } from './people/people.ts'
import { useSyncMe } from './people/useSyncMe.ts'
import LensSwitch, { LensWelcome } from './shared/lens/LensSwitch.tsx'
import { lensArts, useLens } from './shared/lens/lens.ts'
import ArtsReady from './shared/arts/ArtsReady.tsx'
import { useLang, pick, tr } from './i18n/lang.ts'
import { useYears } from './i18n/years.ts'
import { HOME, TABS, tabOf } from './app/tabs.tsx'
import { APP_WORDS as UI_WORDS } from './app/words.ts'
import Arrived from './app/Arrived.tsx'
import BottomBar from './app/BottomBar.tsx'
import SubTabs from './app/SubTabs.tsx'
import PersonAvatar from './app/PersonAvatar.tsx'
import SavedNotes from './app/SavedNotes.tsx'
import SideBar from './app/SideBar.tsx'
import { Loading } from './shared/Loading.tsx'
import { useLayout } from './app/layout.ts'
import { backStep, closeNewestPanel, depthOf, depthState, matchPanels, openPanels, panelsIn, panelsMoved } from './app/back.ts'
import { isNative } from './install/native.ts'
import { CowFace } from './mascot/Cow.tsx'
import { lazyPage } from './core/ui/lazyPage.ts'

const WelcomePage = lazyPage(() => import('./pages/welcome/WelcomePage.tsx'))

// The tabs, their pages and their looks all come from the registry: the shell's own tabs
// in src/app/tabs.tsx and each section's in src/sections/ (see HANDOVER "How to add a
// section"). The bottom bar groups them into five places (src/app/places.ts, ROADMAP
// J17). On a computer (1024 px and wider) a sidebar holds the same places instead
// (src/app/SideBar.tsx, src/app/layout.ts, ROADMAP J21). Each page loads when its tab
// is first opened (src/core/ui/lazyPage.ts).

/** The pages that show no heading of their own: a screen reader gets one. */
const UNNAMED = ['read', 'people', 'calendar']

const fromHash = () => tabOf(location.hash).id

export default function App() {
  const [tab, setTab] = useState<string>(fromHash)
  // Until somebody's birth date is saved, the welcome screen stands in for every page (J123). The
  // address stays, so the page a link asked for opens after it, and no history entry is added.
  const people = usePeople()
  const locked = noOneYet(people)
  // What came of a people file opened on the welcome screen, said again above the first page after it.
  const [answer, setAnswer] = useState<FileAnswer | null>(null)
  useSyncMe()
  const [lang] = useLang()
  // A new choice of what to see opens each page afresh, so its own filters start from it (ROADMAP J16).
  const { lens } = useLens()
  // A new choice opens the page afresh. Settings holds the choice itself, so it stays as it is while
  // the person ticks one tradition after another.
  // The same goes for the years, พ.ศ. or ค.ศ.
  const [years] = useYears()
  // The page waits for a chosen art that loads on its own (src/shared/arts/ArtsReady.tsx).
  const chosen = useMemo(() => lensArts(lens), [lens])
  const mainKey = tab === 'settings' ? lang : `${lang}|${lens}|${years}`
  const current = tabOf(tab)
  useEffect(applyAtlas, [])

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
    // The page was loaded again on a panel's entry: the panel is gone.
    matchPanels()
    // The browser's Back and Forward buttons, and links such as <a href="#today">.
    const onMove = () => {
      const n = depthOf(history.state)
      if (n === null) {
        // A plain link added this entry: number it as one more screen.
        depth.current += 1
        history.replaceState(depthState(depth.current), '')
      } else depth.current = n
      panelsMoved()
      const next = fromHash()
      if (next !== tabNow.current) {
        tabNow.current = next
        setTab(next)
        setAnswer(null)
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
      // From an open panel, the new screen takes the place of the panel's entry.
      history[panelsIn(history.state) ? 'replaceState' : 'pushState'](depthState(depth.current), '', `#${id}`)
      tabNow.current = id
      setTab(id)
      setAnswer(null)
    }
    window.scrollTo({ top: 0 })
  }
  const mainRef = useRef<HTMLElement>(null)
  const begun = useRef(false)
  const wasLocked = useRef(locked)
  useEffect(() => {
    if (wasLocked.current === locked) return
    wasLocked.current = locked
    // The last person has been removed: whoever comes next starts at Home, not on the page left behind.
    if (locked) {
      history.replaceState(depthState(depth.current), '', `#${HOME}`)
      window.dispatchEvent(new Event('hashchange'))
    }
    window.scrollTo({ top: 0 })
    mainRef.current?.focus({ preventScroll: true })
  }, [locked])
  // Android's back button: close a panel, go back a screen, then the home page, then close the app.
  const back = useRef(() => {})
  useEffect(() => {
    back.current = () => {
      const step = backStep({ panels: openPanels(), depth: locked ? 0 : depth.current, tab: locked ? HOME : tabNow.current, home: HOME })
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
  const title = locked || tab === HOME ? w.homeTitle : `${tr(current.label, lang)} · Holy Moo`
  useEffect(() => {
    document.title = title
  }, [title])
  const layout = useLayout()
  const page = (
    <PageGuard key={tab} page={tab}>
      <Suspense fallback={<Loading />}>
        <ArtsReady arts={chosen}>
          {UNNAMED.includes(tab) && <h2 className="said-only">{tr(current.label, lang)}</h2>}
          <current.Page go={choose} tabs={TABS} />
          <Arrived begunRef={begun} />
        </ArtsReady>
      </Suspense>
    </PageGuard>
  )
  const footer = (
    <footer className="app-footer">
      <b>{w.entertainmentOnly}</b>{' '}
      {w.allInBrowser}
    </footer>
  )
  const notes = (
    <>
      <SavedNotes tab={locked ? 'people' : tab} />
      {!locked && answer && <FileNote answer={answer} />}
    </>
  )
  if (locked)
    return (
      <div className="app welcoming">
        <main ref={mainRef} tabIndex={-1}>
          {notes}
          <PageGuard page="welcome">
            <Suspense fallback={<Loading />}>
              {/* A file can bring someone with a name and no date: the form then opens with theirs. */}
              <WelcomePage key={people.activeId} answer={answer} onAnswer={setAnswer} />
            </Suspense>
          </PageGuard>
        </main>
        {footer}
      </div>
    )
  if (layout === 'computer') {
    // The computer layout (ROADMAP J21): the sidebar on the left, the page on the right. The page
    // sits in .page-body inside main.page-<tab>, which src/app/wide.css uses for the wide pages.
    return (
      <div className="app layout-computer">
        <button type="button" className="skip-link" onClick={() => mainRef.current?.focus()}>
          {w.skipToPage}
        </button>
        <SideBar tab={tab} tabs={TABS} go={choose} />
        <div className="app-main">
          <main key={mainKey} ref={mainRef} tabIndex={-1} className={`page-${tab}`}>
            <LensWelcome />
            <SubTabs tab={tab} tabs={TABS} go={choose} />
            {notes}
            <div className="page-body">{page}</div>
          </main>
          {footer}
        </div>
      </div>
    )
  }
  return (
    <div className={layout === 'tablet' ? 'app layout-tablet' : 'app'}>
      <header className="app-header">
        <h1>
          <button className="brand" onClick={() => choose(HOME)} aria-label={w.backHome}>
            <CowFace />
            <span className="brand-name">
              Holy Moo
              <small>{w.tagline}</small>
            </span>
          </button>
        </h1>
        <div className="header-tools">
          <PersonAvatar onEdit={() => choose('people')} />
          <LensSwitch />
        </div>
      </header>
      <main key={mainKey} ref={mainRef} tabIndex={-1} className={`page-${tab}`}>
        <LensWelcome />
        <SubTabs tab={tab} tabs={TABS} go={choose} />
        {notes}
        {page}
      </main>
      {footer}
      <BackToTop />
      <BottomBar tab={tab} go={choose} />
    </div>
  )
}
