// The customs in "What to see" (J100): the peoples whose festivals, charms, signs and the like are on the
// person's pages. Those of a chosen tradition are ticked and locked (J124); any other people with an entry in some
// topic can be added without its fortune art.
import { useEffect, useId, useState } from 'react'
import type { CultureId } from '../../arts/ids.ts'
import { tr, pick, type Lang } from '../../i18n/lang.ts'
import { SECTIONS } from '../../sections/registry.ts'
import { FIRST_SIX, originsIn, regionsWith, type OriginId } from '../../systems/regions.ts'
import { Fold } from '../answer/Fold.tsx'
import { customsOf } from './customsOf.ts'
import { setFollowed, toggleFollow, useFollowed } from './customs.ts'
import { CUSTOMS_WORDS } from './customsWords.ts'
import { broughtBy, isWide, lensCultures, useLens } from './lens.ts'
import { cultureName } from './lensLabel.ts'

/** How many are ticked by hand, and one tap to take them all off (Po, 23 December 2026). A slip can be undone until something else is ticked. */
function TakeAllOff({ lang }: { lang: Lang }) {
  const w = pick(CUSTOMS_WORDS, lang)
  const { lens } = useLens()
  const followed = useFollowed()
  // A tick under a locked people stays: it counts again once the art is taken off.
  const locked = followed.filter((o) => broughtBy(o, lens))
  const shown = followed.length - locked.length
  const [before, setBefore] = useState<{ list: readonly OriginId[]; shown: number } | null>(null)
  const undo = !shown && before
  if (!shown && !undo) return null
  return (
    <div className="lens-clear">
      <span className="small" role="status">
        {undo ? w.takenOff(before.shown) : w.ticked(shown)}
      </span>
      <button
        type="button"
        className="btn secondary"
        onClick={() => {
          if (undo) return setFollowed(before.list)
          setBefore({ list: followed, shown })
          setFollowed(locked)
        }}
      >
        {undo ? w.bringBack : w.takeAllOff}
      </button>
    </div>
  )
}

/** A people whose art is chosen: ticked, and a tap only says why it can't be taken off. */
function LockedRow({ o, by, lang }: { o: OriginId; by: CultureId; lang: Lang }) {
  const w = pick(CUSTOMS_WORDS, lang)
  const wide = isWide(useLens().lens)
  const [told, setTold] = useState(false)
  const id = useId()
  const name = cultureName(by, lang)
  return (
    <div className="lens-locked">
      <button type="button" className="lens-row sub on" aria-pressed="true" aria-disabled="true" aria-describedby={id} onClick={() => setTold(true)}>
        <span className="lens-tick" aria-hidden="true">
          ✓
        </span>
        <span>
          <b>{cultureName(o, lang)}</b>
          <span id={id} className="lens-row-note small muted">
            {w.comesWith(name)}
          </span>
        </span>
        <span aria-hidden="true">🔒</span>
      </button>
      {/* Always there, so that a screen reader reads out what a tap puts in it. */}
      <p className="small" role="status">
        {told && (wide ? w.lockedAll : w.locked(name))}
      </p>
    </div>
  )
}

function Peoples({ lang }: { lang: Lang }) {
  const w = pick(CUSTOMS_WORDS, lang)
  const { lens } = useLens()
  const followed = useFollowed()
  const [has, setHas] = useState<Map<OriginId, string[]> | 'failed' | null>(null)
  useEffect(() => {
    let live = true
    customsOf().then(
      (m) => live && setHas(m),
      () => live && setHas('failed'),
    )
    return () => {
      live = false
    }
  }, [])
  const topics = has instanceof Map ? has : null
  // A followed people stays on the list whatever happens, so that it can always be taken off.
  const offered = originsIn([...FIRST_SIX, ...lensCultures(lens), ...(topics?.keys() ?? []), ...followed])
  const label = (tab: string) => tab === 'chong' ? w.ages : tr(SECTIONS.flatMap((s) => s.tabs).find((t) => t.id === tab)!.label, lang)
  return (
    <>
      <p className="small muted">{w.help}</p>
      <TakeAllOff lang={lang} />
      {regionsWith(offered).map(({ region, origins }) => (
        <div key={region.id} className="lens-customs" role="group" aria-label={tr(region.name, lang)}>
          <h5>{tr(region.name, lang)}</h5>
          {origins.map((o) => {
            const on = followed.includes(o)
            const by = broughtBy(o, lens)
            if (by) return <LockedRow key={`${o} ${lens}`} o={o} by={by} lang={lang} />
            return (
              <button key={o} type="button" className={`lens-row sub${on ? ' on' : ''}`} aria-pressed={on} onClick={() => toggleFollow(o)}>
                <span className="lens-tick" aria-hidden="true">
                  {on ? '✓' : ''}
                </span>
                <span>
                  <b>{cultureName(o, lang)}</b>
                  <span className="lens-row-note small muted">{FIRST_SIX.includes(o) ? w.sixNote : topics?.get(o)?.map(label).join(' · ')}</span>
                </span>
              </button>
            )
          })}
        </div>
      ))}
      {!topics && (
        <p className="small muted" role="status">
          {has === 'failed' ? w.failed : w.loading}
        </p>
      )}
    </>
  )
}

export function CustomsOnly({ lang }: { lang: Lang }) {
  const w = pick(CUSTOMS_WORDS, lang)
  const { lens } = useLens()
  const on = useFollowed().filter((o) => !broughtBy(o, lens))
  return (
    <Fold title={w.title} note={on.map((o) => cultureName(o, lang)).join(lang === 'th' ? ' ' : ', ') || undefined} className="lens-customs-fold">
      <Peoples lang={lang} />
    </Fold>
  )
}
