import { FAMILIES, familyArts } from '../../systems/groups.ts'
import { tr, type Lang, pick } from '../../i18n/lang.ts'
import { groupThemeStyle, themeStyle } from '../../systems/themes.ts'
import { ART_BASE } from '../../arts/registry.ts'
import type { ArtId } from '../../arts/types.ts'
import { ALL_ARTS } from './options.ts'
import { EXPORT_PAGE_WORDS as W } from './words.ts'
import { Native } from '../../shared/Native.tsx'

/** The arts to export: a button per culture, all or none, and a box per art. */
export default function ArtsFieldset({ arts, allowed = ALL_ARTS, pickOnly, toggleArt, lang }: { arts: ArtId[]; allowed?: readonly ArtId[]; pickOnly: (ids: ArtId[]) => void; toggleArt: (id: ArtId, on: boolean) => void; lang: Lang }) {
  const w = pick(W, lang)
  // Only the families with an art in the choice of what to see get a button.
  const families = FAMILIES.filter((f) => familyArts(f).some((a) => allowed.includes(a)))
  return (
    <fieldset className="export-fs">
      <legend>{w.arts}</legend>
      <div className="export-shortcuts">
        {families.length > 1 && families.map((f) => (
          <button key={f.id} type="button" className="person-chip" style={groupThemeStyle(f.groups[0])} onClick={() => pickOnly(familyArts(f).filter((a) => allowed.includes(a)))} title={w.tickOnlyTheArts(tr(f.name, 'en'), tr(f.name, 'th'))}>
            {tr(f.name)} <Native of={f.native} name={tr(f.name)} />
          </button>
        ))}
        <button type="button" className="person-chip" onClick={() => pickOnly([...allowed])}>
          {w.all}
        </button>
        <button type="button" className="person-chip" onClick={() => pickOnly([])}>
          {w.noArts}
        </button>
      </div>
      <div className="export-arts">
        {allowed.map((id) => (
          <label key={id} className={`export-art${arts.includes(id) ? ' on' : ''}`} style={themeStyle(id)}>
            <input type="checkbox" checked={arts.includes(id)} onChange={(e) => toggleArt(id, e.target.checked)} /> {lang === 'th' ? ART_BASE[id].names.exportTh : ART_BASE[id].names.exportLabel[0]} <span className="small">{ART_BASE[id].names.exportLabel[1]}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
