// Whose hours a page uses: its own choices (Bangkok, the birth place) and "Where I live now", which is one
// setting for every page that has this box. Today and the Indian calendar use it.
import { useState, type ReactNode } from 'react'
import { pick, useLang } from '../../i18n/lang.ts'
import { HomeTownPicker } from './HomeTownPicker.tsx'
import { switchHome, useHomeTown } from './homeTown.ts'
import { placeNameIn } from '../../chart/engine/places.ts'
import { HOME_TOWN_WORDS as W } from './words.ts'

interface Props {
  label: ReactNode
  /** The page's own choice, used while no town is on. */
  value: string
  onChange: (v: string) => void
  options: { value: string; text: string; disabled?: boolean }[]
}

export function PlaceChoice({ label, value, onChange, options }: Props) {
  const [lang] = useLang()
  const w = pick(W, lang)
  const home = useHomeTown()
  const [picking, setPicking] = useState(false)
  return (
    <>
      <label>
        {label}
        <select
          value={home?.on ? 'home' : value}
          onChange={(e) => {
            const v = e.target.value
            setPicking(v === 'pick')
            if (v === 'pick') return
            switchHome(v === 'home')
            if (v !== 'home') onChange(v)
          }}
        >
          {options.map((o) => (
            <option key={o.value} value={o.value} disabled={o.disabled}>{o.text}</option>
          ))}
          {home && <option value="home">{w.here(placeNameIn(home, lang))}</option>}
          <option value="pick">{home ? w.change : w.choose}</option>
        </select>
      </label>
      {picking && <HomeTownPicker onDone={() => setPicking(false)} />}
    </>
  )
}
