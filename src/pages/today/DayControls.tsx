import { useState } from 'react'
import type { ArtId } from '../../arts/types.ts'
import type { Purpose } from '../../calendar/purposes.ts'
import { ART_ORDER, type ArtDay } from '../../calendar/gooddays/types.ts'
import { pick, tr } from '../../i18n/lang.ts'
import type { PersonView } from '../../people/usePerson.ts'
import { PlaceChoice } from '../../shared/homeTown/PlaceChoice.tsx'
import { Sheet } from '../../shared/sheet/Sheet.tsx'
import { PurposeOptions } from '../gooddays/PurposeOptions.tsx'
import { artName, placeName, type Saved } from './dayParts.ts'
import { TODAY_PAGE_WORDS as W } from './words.ts'

interface Props {
  purpose: Purpose
  saved: Saved
  set: (patch: Partial<Saved>) => void
  who: PersonView | null
  allArts: ArtDay[]
  toggle: (a: ArtId) => void
}

/**
 * The day's choices behind one button (ROADMAP J18): a line saying what the day is read for,
 * and "Adjust", which opens a panel from the bottom with what the day is read for, whose hours,
 * waking hours only, and which arts to show. The defaults ("Any important matter", Bangkok, the
 * whole day, every art) give an answer at once.
 */
export default function DayControls(props: Props) {
  const { purpose, saved, allArts } = props
  const [open, setOpen] = useState(false)
  const hidden = allArts.filter((a) => saved.hidden.includes(a.art)).length
  return (
    <div className="today-adjust-row">
      <span className="small">
        {pick(W).readFor(tr({ en: purpose.en, th: purpose.th }))}
        {hidden > 0 && <span className="muted"> · {pick(W).artsHidden(hidden)}</span>}
      </span>
      <button type="button" className="btn secondary today-adjust" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)}>
        {pick(W).adjust}
      </button>
      <Sheet open={open} onClose={() => setOpen(false)} title={pick(W).adjustTitle} done={pick(W).done} className="today-sheet">
        <DayChoices {...props} />
      </Sheet>
    </div>
  )
}

/** What the day is read for, whose hours, waking hours only, and which arts to show. */
function DayChoices({ purpose, saved, set, who, allArts, toggle }: Props) {
  return (
    <>
      <div className="today-choices">
        <label>
          {pick(W).whatFor}
          <select value={purpose.id} onChange={(e) => set({ purpose: e.target.value })}>
            <PurposeOptions />
          </select>
        </label>
        <PlaceChoice
          label={pick(W).timesFor}
          value={saved.place}
          onChange={(v) => set({ place: v as Saved['place'] })}
          options={[
            { value: 'bangkok', text: pick(W).bangkok },
            { value: 'birth', text: `${pick(W).birthPlace}${who?.birthPlace ? ` (${placeName(who.birthPlace)})` : ''}`, disabled: !who?.birthPlace },
          ]}
        />
        <label className="today-check">
          <input type="checkbox" checked={saved.waking} onChange={(e) => set({ waking: e.target.checked })} />
          <span>{pick(W).wakingHoursOnly}</span>
        </label>
      </div>

      {allArts.length > 1 && (
        <div className="today-filter" role="group" aria-label={pick(W).artsToShow}>
          <span className="small muted">{pick(W).show}</span>
          {allArts.map((a) => (
            <button key={a.art} type="button" className={`person-chip${saved.hidden.includes(a.art) ? '' : ' active'}`} aria-pressed={!saved.hidden.includes(a.art)} onClick={() => toggle(a.art)}>
              {artName(a.art)}
            </button>
          ))}
          {saved.hidden.length > 0 ? (
            <button type="button" className="link-btn small" onClick={() => set({ hidden: [] })}>
              {pick(W).showAll}
            </button>
          ) : (
            <button type="button" className="link-btn small" onClick={() => set({ hidden: [...ART_ORDER] })}>
              {pick(W).clearAll}
            </button>
          )}
        </div>
      )}
    </>
  )
}
