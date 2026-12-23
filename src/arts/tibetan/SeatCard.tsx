// The year's good directions, from the seat of the year. Tibetan tradition counts it in two ways, a man's and a
// woman's. The card opens on the count from the birth details, always says which it is, and the other is one tap
// away: nobody has to have the count that goes with their sex (culture.md, part 7).
import { useState } from 'react'
import { newYear } from '../../core/tibetan/calendar.ts'
import { addDays } from '../../core/time/index.ts'
import { shortDate } from '../../i18n/dates.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { CountButtons } from '../../shared/seat/CountButtons.tsx'
import { COUNT_WORDS } from '../../shared/seat/countWords.ts'
import { Fold } from '../../shared/answer/Fold.tsx'
import { useLens } from '../../shared/lens/lens.ts'
import { DIR_USES, countedAge, seatDirections, seatOf, type Count, type Tibetan } from './tibetan.ts'
import { TIBETAN_WORDS } from './words.ts'

export default function SeatCard({ me, year }: { me: Tibetan; year: number }) {
  const [lang] = useLang()
  const { has } = useLens()
  const w = pick(TIBETAN_WORDS, lang)
  const v = w.view
  const [count, setCount] = useState<Count>(me.count)
  const seat = seatOf(countedAge(me.year, year), count)
  const { good, less } = seatDirections(seat)
  return (
    <section className="card" data-ask>
      <h3>{v.seatTitle}</h3>
      <p>
        {v.seatIs(w.seat[seat])} <span className="muted small">({pick(COUNT_WORDS, lang)[count]} · {shortDate(newYear(year), lang)} – {shortDate(addDays(newYear(year + 1), -1), lang)})</span>
      </p>
      <dl className="tb-dirs">
        {DIR_USES.map((u) => (
          <div key={u}>
            <dt>
              {w.use[u].name}: {w.dir[good[u]]}
            </dt>
            <dd className="small">{w.use[u].text}</dd>
          </div>
        ))}
      </dl>
      <p className="small">{v.less(w.list(less.map((d) => w.dir[d])))}</p>
      <CountButtons count={count} onChange={setCount} />
      <p className="small">{v.noNeed}</p>
      {has('flyingstars') && <p className="small">{v.fengshui}</p>}
      {has('ninestar') && <p className="small">{v.ninestar}</p>}
      <Fold title={w.reading.how.title}>
        <p className="small">{v.counted}</p>
        <p className="small">
          {v.mongolian} <a href="#short">{v.mongolianLink}</a>
        </p>
      </Fold>
      <AskAi title={v.seatTitle} />
    </section>
  )
}
