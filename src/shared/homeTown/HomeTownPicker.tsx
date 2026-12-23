// Picks "Where I live now": the town search the birth form uses, and the built-in towns for when there is no internet.
import PlaceSearch from '../../chart/PlaceSearch.tsx'
import { pick, useLang } from '../../i18n/lang.ts'
import { setHome } from './homeTown.ts'
import { BUILT_IN_PLACES as TOWNS, townName } from '../../chart/engine/places.ts'
import { HOME_TOWN_WORDS as W } from './words.ts'
import './homeTown.css'

export function HomeTownPicker({ onDone }: { onDone: () => void }) {
  const [lang] = useLang()
  const w = pick(W, lang)
  const choose = (p: (typeof TOWNS)[number]) => {
    setHome(p)
    onDone()
  }
  return (
    <div className="home-town">
      <PlaceSearch label={w.find} placeholder={w.placeholder} onPick={choose} />
      <label>
        {w.list}
        <select value="" onChange={(e) => e.target.value && choose(TOWNS[Number(e.target.value)])}>
          <option value="">{w.pick}</option>
          {TOWNS.map((p, i) => (
            <option key={p.name} value={i}>{townName(p.name, lang)}</option>
          ))}
        </select>
      </label>
      <span className="small muted">{w.help}</span>
      <button type="button" className="link-btn small" onClick={onDone}>{w.cancel}</button>
    </div>
  )
}
