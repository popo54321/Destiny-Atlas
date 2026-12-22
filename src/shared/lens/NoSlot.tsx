// "This art doesn't do that": shown by a page when no art in the choice of what to see does what the
// page is for (Good days, Today, Compatibility, a calendar, Export, Year ahead). Every one of the
// first nine arts does all of them, so this is for the arts that come later.
import type { ArtId } from '../../arts/ids.ts'
import type { ArtSlot } from '../../arts/base.ts'
import { andList } from '../../core/text/index.ts'
import { pick, type Lang } from '../../i18n/lang.ts'
import { thaiList } from '../../i18n/thai.ts'
import { systemText } from '../../systems/systems.ts'
import { NO_SLOT_WORDS } from './noSlotWords.ts'

/** The sentence alone, naming the arts. */
function noSlotLine(arts: readonly ArtId[], slot: ArtSlot, lang: Lang): string {
  const names = arts.map((a) => systemText(a, lang).name)
  return pick(NO_SLOT_WORDS, lang)[slot](lang === 'th' ? thaiList(names) : andList(names), arts.length === 1)
}

export default function NoSlot({ arts, slot, lang }: { arts: readonly ArtId[]; slot: ArtSlot; lang: Lang }) {
  const w = pick(NO_SLOT_WORDS, lang)
  // The chosen art's files are missing: ArtsReady's card above the page says so.
  if (!arts.length) return null
  return (
    <div className="card no-slot">
      <p>{noSlotLine(arts, slot, lang)}</p>
      <p className="small">
        {w.addAnother} <a href="#read">{w.toReading}</a>
      </p>
    </div>
  )
}
