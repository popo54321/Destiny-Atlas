// The choices of "What to see" (J16), as a list that folds by region of the world (J99): everything,
// what is chosen now, then one row per region with its cultures inside. A region is only a heading for
// finding things: what is saved is cultures and arts (lens.ts), never a region.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { ArtId, CultureId } from '../../arts/ids.ts'
import { ORDER } from '../../arts/base.ts'
import { tr, pick, type Lang } from '../../i18n/lang.ts'
import { SECTIONS } from '../../sections/registry.ts'
import { groupInfo, readyArts } from '../../systems/groups.ts'
import { REGIONS, type RegionId } from '../../systems/regions.ts'
import { systemText } from '../../systems/systems.ts'
import { groupThemeStyle } from '../../systems/themes.ts'
import { useBackCloses } from '../../app/back.ts'
import { useModal } from '../sheet/useModal.ts'
import { EVERYTHING, holdsFirstNine, isWide, laterArtsIn, lensArts, lensCultures, regionCultures, setCombine, setLens, toggled, useLens, wholeCultures } from './lens.ts'
import { CustomsOnly } from './CustomsOnly.tsx'
import { cultureName, lensLabel } from './lensLabel.ts'
import { LENS_WORDS } from './words.ts'
import './lens.css'
import { Native } from '../Native.tsx'

/** The Short readings page (J98), when the app has one: its small arts are not ticked here, so its row only opens it. */
const SHORT = SECTIONS.flatMap((s) => s.tabs).find((t) => t.id === 'short')

/** One thing to tick, across the whole width. 'some' is a culture with only some of its arts chosen. */
function Row({ on, onTap, label, native, note, culture, sub }: { on: boolean | 'some'; onTap: () => void; label: string; native?: string; note?: string; culture?: CultureId; sub?: boolean }) {
  return (
    <button type="button" className={`lens-row${sub ? ' sub' : ''}${on ? ' on' : ''}`} aria-pressed={on === 'some' ? 'mixed' : on} style={culture ? groupThemeStyle(culture) : undefined} onClick={onTap}>
      <span className="lens-tick" aria-hidden="true">
        {on === 'some' ? '–' : on ? '✓' : ''}
      </span>
      <span>
        <b>{label}</b>
        {native && ' '}
        {native && <Native of={native} name={label} className="small muted" />}
        {note && <span className="lens-row-note small muted">{note}</span>}
      </span>
    </button>
  )
}

/** One culture: a row to tick and, when it has several arts, an arrow that opens them. */
function CultureRow({ c, lang }: { c: CultureId; lang: Lang }) {
  const w = pick(LENS_WORDS, lang)
  const { lens, arts } = useLens()
  const wide = isWide(lens)
  const name = cultureName(c, lang)
  const { native } = groupInfo(c)
  const all = readyArts(groupInfo(c))
  const whole = !wide && wholeCultures(lens).includes(c)
  const some = !wide && !whole && all.some((a) => arts.includes(a))
  const later = laterArtsIn(c)
  // With a whole culture chosen a tap on one of its arts keeps only that one, so they are not shown as
  // ticked one by one. An art that came later is, as it stands beside the culture.
  const artOn = (a: ArtId) => !wide && arts.includes(a) && (!whole || later.includes(a) || all.length - later.length === 1)
  const [open, setOpen] = useState(some || (!wide && later.some((a) => arts.includes(a))))
  return (
    <li>
      <div className="lens-culture">
        <Row on={whole || (some && 'some')} onTap={() => setLens(toggled(lens, `culture:${c}`))} label={name} native={native} note={w.cultureTells[c]} culture={c} />
        {all.length > 1 && (
          <button type="button" className="lens-more" aria-expanded={open} aria-label={w.showArts(name)} onClick={() => setOpen(!open)}>
            <span aria-hidden="true">▾</span>
          </button>
        )}
      </div>
      {open && all.length > 1 && (
        <div className="lens-arts" role="group" aria-label={w.showArts(name)}>
          <p className="small muted">{w.orOneArt}</p>
          {all.map((a) => (
            <Row key={a} on={artOn(a)} onTap={() => setLens(toggled(lens, `art:${a}`))} label={systemText(a, lang).name} note={w.artNote[a]} sub />
          ))}
        </div>
      )}
    </li>
  )
}

/** One region, folded unless something in it is chosen. */
function Region({ id, name, cultures, lang }: { id: RegionId; name: string; cultures: CultureId[]; lang: Lang }) {
  const w = pick(LENS_WORDS, lang)
  const { lens } = useLens()
  const wide = isWide(lens)
  const on = wide ? 0 : cultures.filter((c) => lensCultures(lens).includes(c)).length
  const [open, setOpen] = useState(on > 0)
  return (
    <section className="lens-region">
      <h4>
        <button type="button" className="lens-region-head" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span>
            <b>{name}</b>
            <span className="small muted">{cultures.length === 1 ? !open && w.cultureTells[cultures[0]] : cultures.map((c) => cultureName(c, lang)).join(lang === 'th' ? ' ' : ', ')}</span>
          </span>
          {on > 0 && <span className="lens-count small">{w.onOf(on, cultures.length)}</span>}
          <span className="lens-arrow" aria-hidden="true">
            ▾
          </span>
        </button>
      </h4>
      {open && (
        <ul>
          {cultures.map((c) => (
            <CultureRow key={c} c={c} lang={lang} />
          ))}
          {cultures.length > 1 && (
            <li>
              <Row on={!wide && cultures.every((c) => wholeCultures(lens).includes(c))} onTap={() => setLens(toggled(lens, `region:${id}`))} label={w.allOfRegion(name)} />
            </li>
          )}
        </ul>
      )}
    </section>
  )
}

/** The choices themselves: in the panel, and on the Settings page. */
export function LensChoices({ lang, onLeave }: { lang: Lang; /** A row that opens a page was tapped. */ onLeave?: () => void }) {
  const w = pick(LENS_WORDS, lang)
  const { lens, combine, arts } = useLens()
  const mine = isWide(lens) ? [] : lensCultures(lens)
  const kept: CultureId = lang === 'th' && mine.includes('thai') ? 'thai' : mine[0]
  const held = lensArts(lens).length
  const full = held === ORDER.culture.length
  return (
    <div className="lens-choices">
      {/* One row, however much of it is on: "the first nine" is how a choice is saved, never a choice to offer (Po, 23 December 2026). */}
      <Row on={full || (holdsFirstNine(lens) && 'some')} onTap={() => setLens(EVERYTHING)} label={w.everything} note={!full && holdsFirstNine(lens) ? w.someOn(held, ORDER.culture.length) : w.everythingLater} />
      {/* With one culture there is nothing to take off: the last one stays. */}
      {mine.length > 1 && (
        <div className="lens-mine" role="group" aria-label={w.yourChoice}>
          <span className="small muted">{w.yourChoice}</span>
          {mine.map((c) => (
            <button key={c} type="button" className="person-chip active" style={groupThemeStyle(c)} aria-label={w.takeOff(cultureName(c, lang))} onClick={() => setLens(takenOff(c))}>
              {cultureName(c, lang)} <span aria-hidden="true">✕</span>
            </button>
          ))}
          {/* The choice is never empty, so clearing many leaves one: Thai for a Thai reader who has it, else the first ticked. */}
          {mine.length > 2 && (
            <button type="button" className="link" onClick={() => setLens(`culture:${kept}`)}>
              {w.keepOnly(cultureName(kept, lang))}
            </button>
          )}
        </div>
      )}
      {REGIONS.map((r) => ({ r, cultures: regionCultures(r.id) }))
        .filter((x) => x.cultures.length)
        .map(({ r, cultures }) => (
          <Region key={r.id} id={r.id} name={tr(r.name, lang)} cultures={cultures} lang={lang} />
        ))}
      <CustomsOnly lang={lang} />
      {SHORT && (
        <a className="lens-row lens-short" href={`#${SHORT.id}`} onClick={onLeave}>
          <span aria-hidden="true">{SHORT.icon}</span>
          <span>
            <b>{tr(SHORT.label, lang)}</b>
            <span className="lens-row-note small muted">{tr(SHORT.note, lang)}</span>
          </span>
          <span aria-hidden="true">›</span>
        </a>
      )}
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

  /** The choice without a culture, whether all or only some of its arts are in it. */
  function takenOff(c: CultureId) {
    const whole = wholeCultures(lens).includes(c)
    return toggled(whole ? lens : toggled(lens, `culture:${c}`), `culture:${c}`)
  }
}

/** The panel over the page: a bar that stays in view with the choice and Done, then the choices. */
export function LensPanel({ lang, onClose }: { lang: Lang; onClose: () => void }): ReactNode {
  const w = pick(LENS_WORDS, lang)
  const { lens } = useLens()
  // Android's back button closes the panel first (ROADMAP J17).
  useBackCloses(true, onClose)
  const panel = useRef<HTMLDivElement>(null)
  useModal(true, panel)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })
  return (
    <>
      <div className="lens-backdrop" onClick={onClose} />
      <div ref={panel} className="lens-panel card" role="dialog" aria-modal="true" tabIndex={-1} aria-label={w.whatToSee}>
        <div className="lens-bar">
          <div>
            <h3>{w.whatToSee}</h3>
            <p className="small" role="status">
              {w.chosenNow(lensLabel(lens, lang), lensArts(lens).length)}
            </p>
          </div>
          <button type="button" className="btn lens-done" onClick={onClose}>
            {w.done}
          </button>
        </div>
        <div className="lens-scroll">
          <p className="small muted">{w.panelHelp}</p>
          <LensChoices lang={lang} onLeave={onClose} />
        </div>
      </div>
    </>
  )
}
