// The seven houses drawn the old way: one box above, three in each of two rows. Tapping a box says whose it
// is. A box shows our short word for it and never the old name, which stands only in Details with its note.
import { useState } from 'react'
import { pick, useLang } from '../../i18n/lang.ts'
import { HOUSES, chartOf, type House } from './mahabote.ts'
import { MAHABOTE_WORDS } from './words.ts'

export default function HouseChart({ year, mine }: { year: number; mine: House }) {
  const [lang] = useLang()
  const w = pick(MAHABOTE_WORDS, lang)
  const [open, setOpen] = useState<House>(mine)
  const chart = chartOf(year)
  return (
    <>
      <div className="mb-chart" role="group" aria-label={w.view.chart}>
        {HOUSES.map((h) => {
          const own = h === mine
          const day = w.weekday[chart[h]]
          return (
            <button
              key={h}
              type="button"
              className={`mb-box mb-${h}${own ? ' mine' : ''}`}
              aria-pressed={open === h}
              aria-label={own ? w.view.yours(w.house[h].box, day) : `${w.house[h].box}. ${day}`}
              data-ask-keep
              onClick={() => setOpen(h)}
            >
              <b>{w.house[h].box}</b>
              <span>
                {w.weekdayShort[chart[h]]}
                {own && <span className="mb-you">{w.view.you}</span>}
              </span>
            </button>
          )
        })}
      </div>
      <p className="mb-open" aria-live="polite">
        <b>{w.house[open].title}</b>
        <span className="small">{w.view.bornOn(w.weekday[chart[open]])}</span>
      </p>
    </>
  )
}
