// The "What to see" button in the header, its panel, the first-launch question and the
// small note a page shows when several arts answer on their own (ROADMAP J16).
import { useEffect, useRef, useState } from 'react'
import type { CultureId } from '../../arts/ids.ts'
import { tr, pick, useLang, type Lang } from '../../i18n/lang.ts'
import { cultureName, lensLabel } from './lensLabel.ts'
import { FAMILIES, groupInfo, readyArts } from '../../systems/groups.ts'
import { systemText } from '../../systems/systems.ts'
import { groupThemeStyle } from '../../systems/themes.ts'
import { keepLens, lensArts, setCombine, setLens, useLens, MIXES, type Lens, type MixId } from './lens.ts'
import { LENS_WORDS } from './words.ts'
import { useBackCloses } from '../../app/back.ts'
import './lens.css'

const MIX_IDS = Object.keys(MIXES) as MixId[]

/** One choice button in the panel. */
function Choice({ lens, current, label, note, sub, culture }: { lens: Lens; current: Lens; label: string; note?: string; sub?: boolean; culture?: CultureId }) {
  const on = lens === current
  return (
    <button
      type="button"
      className={`person-chip${sub ? ' sub' : ''}${on ? ' active' : ''}`}
      aria-pressed={on}
      style={culture ? groupThemeStyle(culture) : undefined}
      onClick={() => setLens(lens)}
    >
      {label}
      {note && <span className="small"> {note}</span>}
    </button>
  )
}

/** The choices: everything, then each family with its cultures and their arts. */
export function LensChoices({ lang }: { lang: Lang }) {
  const w = pick(LENS_WORDS, lang)
  const { lens, combine, arts } = useLens()
  return (
    <div className="lens-choices">
      <div className="lens-row">
        <Choice lens="all" current={lens} label={w.everything} note={w.everythingNote} />
        {MIX_IDS.map((m) => (
          <Choice key={m} lens={`mix:${m}`} current={lens} label={lensLabel(`mix:${m}`, lang)} note={w.mixNote} />
        ))}
      </div>
      {FAMILIES.map((f) => (
        <section key={f.id} className="lens-family">
          <h4>
            {w.family(tr(f.name, lang))} <span className="small muted">{f.native}</span>
          </h4>
          <div className="lens-row">
            {f.groups.length > 1 && <Choice lens={`family:${f.id}`} current={lens} label={w.allOfFamily(tr(f.name, lang))} />}
            {f.groups.map((c) => (
              <Choice key={c} lens={`culture:${c}`} current={lens} label={cultureName(c, lang)} note={groupInfo(c).native === cultureName(c, 'en') ? undefined : groupInfo(c).native} culture={c} />
            ))}
          </div>
          {f.groups.some((c) => lensArts(`culture:${c}`).length > 1) && (
            <div className="lens-row lens-arts">
              <span className="small muted">{w.orOneArt}</span>
              {f.groups.flatMap((c) => readyArts(groupInfo(c))).map((a) => (
                <Choice key={a} lens={`art:${a}`} current={lens} label={systemText(a, lang).name} sub />
              ))}
            </div>
          )}
        </section>
      ))}
      {arts.length > 1 && (
        <label className="lens-combine">
          <input type="checkbox" checked={combine} onChange={(e) => setCombine(e.target.checked)} />
          <span>
            <b>{w.combine}</b>
            <span className="small muted"> {w.combineHelp}</span>
          </span>
        </label>
      )}
    </div>
  )
}

/** The header button: the current choice's name; it opens the panel of choices. */
export default function LensSwitch() {
  const [lang] = useLang()
  const w = pick(LENS_WORDS, lang)
  const { lens } = useLens()
  const [open, setOpen] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  const close = () => {
    setOpen(false)
    button.current?.focus()
  }
  // Android's back button closes the panel first (ROADMAP J17).
  useBackCloses(open, close)
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])
  return (
    <div className="lens-switch">
      <button ref={button} type="button" className="lens-pill" aria-expanded={open} aria-haspopup="dialog" aria-label={`${w.whatToSee}: ${lensLabel(lens, lang)}`} onClick={() => setOpen(!open)}>
        <span aria-hidden="true">👁️ </span>
        {lensLabel(lens, lang)} <span aria-hidden="true">▾</span>
      </button>
      {open && (
        <>
          <div className="lens-backdrop" onClick={close} />
          <div className="lens-panel card" role="dialog" aria-label={w.whatToSee}>
            <h3>{w.whatToSee}</h3>
            <p className="small muted">{w.panelHelp}</p>
            <LensChoices lang={lang} />
            <button type="button" className="btn lens-done" onClick={close}>
              {w.done}
            </button>
          </div>
        </>
      )}
    </div>
  )
}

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
      <div className="lens-row">
        {FAMILIES.flatMap((f) => f.groups).map((c) => (
          <button key={c} type="button" className="person-chip" style={groupThemeStyle(c)} onClick={() => setLens(`culture:${c}`)}>
            {cultureName(c, lang)} {groupInfo(c).native !== cultureName(c, 'en') && <span className="small">{groupInfo(c).native}</span>}
          </button>
        ))}
        {MIX_IDS.map((m) => (
          <button key={m} type="button" className="person-chip" onClick={() => setLens(`mix:${m}`)}>
            {lensLabel(`mix:${m}`, lang)}
          </button>
        ))}
      </div>
      <button type="button" className="link" onClick={() => (lens === 'all' ? keepLens() : setLens('all'))}>
        {w.later}
      </button>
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
