// The "What to see" button in the header, its panel, the first-launch question and the
// small note a page shows when several arts answer on their own (ROADMAP J16).
import { useEffect, useRef, useState } from 'react'
import type { ArtId, CultureId } from '../../arts/ids.ts'
import { tr, pick, useLang, type Lang } from '../../i18n/lang.ts'
import { cultureName, lensLabel, shortLensLabel } from './lensLabel.ts'
import { FAMILIES, familyArts, groupInfo, groupOfArt, readyArts } from '../../systems/groups.ts'
import { systemText } from '../../systems/systems.ts'
import { groupThemeStyle } from '../../systems/themes.ts'
import { keepLens, lensArts, setCombine, setLens, toggled, useLens, wholeCultures, THAI_CHINESE } from './lens.ts'
import { LENS_WORDS } from './words.ts'
import { useBackCloses } from '../../app/back.ts'
import './lens.css'

/** One choice button in the panel. A ticked one has a tick, so it is plain that several can be on. */
function Choice({ on, onTap, label, note, sub, culture }: { on: boolean; onTap: () => void; label: string; note?: string; sub?: boolean; culture?: CultureId }) {
  return (
    <button
      type="button"
      className={`person-chip${sub ? ' sub' : ''}${on ? ' active' : ''}`}
      aria-pressed={on}
      style={culture ? groupThemeStyle(culture) : undefined}
      onClick={onTap}
    >
      {on && <span aria-hidden="true">✓ </span>}
      {label}
      {note && <span className="small"> {note}</span>}
    </button>
  )
}

/** What stands beside a culture's name: its own name for itself, and its art when it has just one. */
function cultureNote(c: CultureId, lang: Lang, withArt: boolean): string | undefined {
  const { native, arts } = groupInfo(c)
  const name = cultureName(c, lang)
  const parts = [native === name || native === cultureName(c, 'en') ? '' : native, withArt && arts.length === 1 ? systemText(arts[0], lang).name : '']
  return parts.filter(Boolean).join(' · ') || undefined
}

/** The choices: everything, then each family with its cultures and their arts. Any of them can be ticked together. */
export function LensChoices({ lang }: { lang: Lang }) {
  const w = pick(LENS_WORDS, lang)
  const { lens, combine, arts } = useLens()
  const all = lens === 'all'
  const whole = all ? [] : wholeCultures(lens)
  // A single art is ticked only when its culture is not chosen whole.
  const artOn = (a: ArtId) => !all && arts.includes(a) && !whole.includes(groupOfArt(a))
  return (
    <div className="lens-choices">
      <div className="lens-row">
        <Choice on={all} onTap={() => setLens('all')} label={w.everything} note={w.everythingNote} />
      </div>
      {FAMILIES.map((f) => {
        const severalArts = f.groups.filter((c) => lensArts(`culture:${c}`).length > 1)
        return (
          <section key={f.id} className="lens-family">
            <h4>
              {w.family(tr(f.name, lang))} <span className="small muted">{f.native}</span>
            </h4>
            <div className="lens-row">
              {f.groups.length > 1 && <Choice on={!all && familyArts(f).every((a) => arts.includes(a))} onTap={() => setLens(toggled(lens, `family:${f.id}`))} label={w.allOfFamily(tr(f.name, lang))} />}
              {f.groups.map((c) => (
                <Choice key={c} on={whole.includes(c)} onTap={() => setLens(toggled(lens, `culture:${c}`))} label={cultureName(c, lang)} note={cultureNote(c, lang, severalArts.length > 0)} culture={c} />
              ))}
            </div>
            {severalArts.length > 0 && (
              <div className="lens-row lens-arts">
                <span className="small muted">{w.orOneArt}</span>
                {severalArts.flatMap((c) => readyArts(groupInfo(c))).map((a) => (
                  <Choice key={a} on={artOn(a)} onTap={() => setLens(toggled(lens, `art:${a}`))} label={systemText(a, lang).name} note={w.artNote[a]} sub />
                ))}
              </div>
            )}
          </section>
        )
      })}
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

/** The header button: "What to see" in small type over the current choice's name; it opens the panel of choices. */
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
        <span className="lens-pill-label">
          <span aria-hidden="true">👁️ </span>
          {w.whatToSee}
          <span aria-hidden="true"> ▾</span>
        </span>
        <span className="lens-pill-name">{shortLensLabel(lens, lang)}</span>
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
        <button type="button" className="person-chip" onClick={() => setLens(THAI_CHINESE)}>
          {lensLabel(THAI_CHINESE, lang)}
        </button>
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
