// "Customs only" in "What to see" (J100): the peoples whose festivals, charms, signs and the like a person
// can add to their pages without a fortune art. It offers a people only when some topic has an entry of it.
import { useEffect, useState } from 'react'
import { tr, pick, type Lang } from '../../i18n/lang.ts'
import { SECTIONS } from '../../sections/registry.ts'
import { FIRST_SIX, originsIn, regionsWith, type OriginId } from '../../systems/regions.ts'
import { Fold } from '../answer/Fold.tsx'
import { customsOf } from './customsOf.ts'
import { setFollowed, toggleFollow, useFollowed } from './customs.ts'
import { CUSTOMS_WORDS } from './customsWords.ts'
import { lensCultures, useLens } from './lens.ts'
import { cultureName } from './lensLabel.ts'

/** How many are ticked, and one tap to take them all off (Po, 23 December 2026). A slip can be undone until something else is ticked. */
function TakeAllOff({ lang, shown }: { lang: Lang; /** The ticked peoples on the list. */ shown: number }) {
  const w = pick(CUSTOMS_WORDS, lang)
  const followed = useFollowed()
  const [before, setBefore] = useState<{ list: readonly OriginId[]; shown: number } | null>(null)
  const undo = !followed.length && before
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
          setFollowed([])
        }}
      >
        {undo ? w.bringBack : w.takeAllOff}
      </button>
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
  const chosen = lensCultures(lens) as readonly OriginId[]
  const topics = has instanceof Map ? has : null
  // A followed people stays on the list whatever happens, so that it can always be taken off.
  const offered = originsIn([...FIRST_SIX, ...(topics?.keys() ?? []), ...followed]).filter((o) => !chosen.includes(o) || (followed.includes(o) && !FIRST_SIX.includes(o)))
  const label = (tab: string) => tab === 'chong' ? w.ages : tr(SECTIONS.flatMap((s) => s.tabs).find((t) => t.id === tab)!.label, lang)
  return (
    <>
      <p className="small muted">{w.help}</p>
      <TakeAllOff lang={lang} shown={offered.filter((o) => followed.includes(o)).length} />
      {regionsWith(offered).map(({ region, origins }) => (
        <div key={region.id} className="lens-customs" role="group" aria-label={tr(region.name, lang)}>
          <h5>{tr(region.name, lang)}</h5>
          {origins.map((o) => {
            const on = followed.includes(o)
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
  const chosen = lensCultures(lens) as readonly OriginId[]
  const on = useFollowed().filter((o) => !chosen.includes(o))
  return (
    <Fold title={w.title} note={on.map((o) => cultureName(o, lang)).join(lang === 'th' ? ' ' : ', ') || undefined} className="lens-customs-fold">
      <Peoples lang={lang} />
    </Fold>
  )
}
