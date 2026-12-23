import type { ArtId } from '../../arts/types.ts'
import type { Purpose } from '../../calendar/purposes.ts'
import { ART_ORDER, type ArtDay } from '../../calendar/gooddays/types.ts'
import { pick, tr } from '../../i18n/lang.ts'
import type { PersonView } from '../../people/usePerson.ts'
import { PlaceChoice } from '../../shared/homeTown/PlaceChoice.tsx'
import { AdjustRow } from '../../shared/answer/AdjustRow.tsx'
import { ArtFilter } from '../../shared/answer/ArtFilter.tsx'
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
  const w = pick(W)
  const { purpose, saved, allArts } = props
  const hidden = allArts.filter((a) => saved.hidden.includes(a.art)).length
  return (
    <AdjustRow
      title={w.adjustTitle}
      summary={
        <>
          {w.readFor(tr({ en: purpose.en, th: purpose.th }))}
          {hidden > 0 && <span className="muted"> · {w.artsHidden(hidden)}</span>}
        </>
      }
    >
      <DayChoices {...props} />
    </AdjustRow>
  )
}

/** What the day is read for, whose hours, waking hours only, and which arts to show. */
function DayChoices({ purpose, saved, set, who, allArts, toggle }: Props) {
  const w = pick(W)
  return (
    <div className="adjust-together">
      <label>
        {w.whatFor}
        <select value={purpose.id} onChange={(e) => set({ purpose: e.target.value })}>
          <PurposeOptions />
        </select>
      </label>
      <PlaceChoice
        label={w.timesFor}
        value={saved.place}
        onChange={(v) => set({ place: v as Saved['place'] })}
        options={[
          { value: 'bangkok', text: w.bangkok },
          { value: 'birth', text: `${w.birthPlace}${who?.birthPlace ? ` (${placeName(who.birthPlace)})` : ''}`, disabled: !who?.birthPlace },
        ]}
      />
      <label className="check">
        <input type="checkbox" checked={saved.waking} onChange={(e) => set({ waking: e.target.checked })} />
        <span>{w.wakingHoursOnly}</span>
      </label>
      {allArts.length > 1 && <ArtFilter arts={allArts.map(({ art }) => ({ id: art, label: artName(art) }))} hidden={saved.hidden} onToggle={toggle} onAll={(shown) => set({ hidden: shown ? [] : [...ART_ORDER] })} />}
    </div>
  )
}
