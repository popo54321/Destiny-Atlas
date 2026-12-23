// The "What to see" button in the header, its panel, the first-launch question and the
// small note a page shows when several arts answer on their own (ROADMAP J16).
import { useEffect, useRef } from 'react'
import { createStore } from '../../core/store/createStore.ts'
import { useStore } from '../../core/store/hooks.ts'
import { pick, useLang, type Lang } from '../../i18n/lang.ts'
import { cultureName, lensLabel, shortLensLabel } from './lensLabel.ts'
import { groupInfo } from '../../systems/groups.ts'
import { groupThemeStyle } from '../../systems/themes.ts'
import { EVERYTHING, lensCultures, setCombine, setLens, useLens, THAI_CHINESE } from './lens.ts'
import { LensPanel } from './LensPanel.tsx'
import { LENS_WORDS } from './words.ts'
import './lens.css'
import { Native } from '../Native.tsx'

// Whether the panel is open. The first-launch question opens the header's panel too: the page under it
// starts afresh at the first tick, so a panel of its own would close there.
let isOpen = false
const panel = createStore(() => isOpen)
const setOpen = (open: boolean) => {
  isOpen = open
  panel.notify()
}

/** The header button: "What to see" in small type over the current choice's name; it opens the panel of choices. */
export default function LensSwitch() {
  const [lang] = useLang()
  const w = pick(LENS_WORDS, lang)
  const { lens } = useLens()
  const open = useStore(panel, () => false)
  const button = useRef<HTMLButtonElement>(null)
  const close = () => {
    setOpen(false)
    button.current?.focus()
  }
  useEffect(() => () => setOpen(false), [])
  return (
    <div className="lens-switch">
      <button ref={button} type="button" className="lens-pill" aria-expanded={open} aria-haspopup="dialog" aria-label={`${w.whatToSee}: ${lensLabel(lens, lang)}`} onClick={() => setOpen(!open)}>
        <span className="lens-pill-label">
          <span aria-hidden="true">👁️ </span>
          {w.whatToSee}
          <span aria-hidden="true"> ▾</span>
        </span>
        <span className="lens-pill-name">{shortLensLabel(lens, lang)}</span>
      </button>
      {open && <LensPanel lang={lang} onClose={close} />}
    </div>
  )
}

/** The cultures the question names: the six the app began with. Later ones are in the panel. */
const FIRST_ASKED = lensCultures('all')

/** The first-launch question, shown above every page until it is answered. */
export function LensWelcome() {
  const [lang] = useLang()
  const w = pick(LENS_WORDS, lang)
  const { chosen, lens } = useLens()
  if (chosen) return null
  // Thai readers start on Thai and are not asked; they can still change it from the header.
  if (lang === 'th' && lens === 'culture:thai') return null
  return (
    <section className="card lens-welcome" aria-label={w.welcomeTitle}>
      <h2>{w.welcomeTitle}</h2>
      <p>{w.welcomeBody}</p>
      <div className="lens-chips">
        {FIRST_ASKED.map((c) => (
          <button key={c} type="button" className="person-chip" style={groupThemeStyle(c)} onClick={() => setLens(`culture:${c}`)}>
            {cultureName(c, lang)} <Native of={groupInfo(c).native} name={cultureName(c, lang)} />
          </button>
        ))}
        <button type="button" className="person-chip" onClick={() => setLens(THAI_CHINESE)}>
          {lensLabel(THAI_CHINESE, lang)}
        </button>
      </div>
      <div className="lens-chips">
        <button type="button" className="link" onClick={() => setLens(EVERYTHING)}>
          {w.later}
        </button>
        <button type="button" className="link" onClick={() => setOpen(true)}>
          {w.moreChoices}
        </button>
      </div>
    </section>
  )
}

/** On a page with several arts and the combined verdict off: a line saying so, and a button to combine. */
export function EachOnItsOwn({ lang }: { lang: Lang }) {
  const w = pick(LENS_WORDS, lang)
  return (
    <p className="card small lens-own">
      {w.eachOnItsOwn}{' '}
      <button type="button" className="link" onClick={() => setCombine(true)}>
        {w.turnOnCombine}
      </button>
    </p>
  )
}
