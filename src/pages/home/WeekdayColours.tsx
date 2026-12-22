// Today's Thai colours for a weekday of birth (ROADMAP J76): the same rule and rows as the "Your
// day" card gives someone born on it (arts/thai/lucky.ts), and a line on what they rest on.
import type { GdPerson } from '../../calendar/gooddays/person.ts'
import { useWords } from '../../core/text/t.ts'
import { nowIn } from '../../core/time/index.ts'
import { tr, useLang } from '../../i18n/lang.ts'
import { dayLuck } from '../../lucky/forPerson.ts'
import type { Swatch } from '../../lucky/lucky.ts'
import '../../lucky/lucky.css'
import type { BirthDay } from '../../sections/birth/birthday.ts'
import { placeOfSaved } from '../today/dayAnswer.ts'
import { load } from '../today/dayParts.ts'
import { useClock } from '../today/useClock.ts'
import { QUICK_WORDS } from './quickWords.ts'

/** The day's colours to wear, by matter, and the ones to skip. The Thai rule asks nothing of the person but the birth day. */
export function weekdayColours(date: { year: number; month: number; day: number }, weekday: number, day: BirthDay) {
  const luck = dayLuck(date, weekday, { thaiPlanet: day } as GdPerson, ['thai'])[0]
  return { lead: luck.lead!, wear: luck.rows.filter((r) => !r.avoid), skip: luck.rows.filter((r) => r.avoid).at(-1)!.colours }
}

const Swatches = ({ colours }: { colours: readonly Swatch[] }) => (
  <span className="luck-swatches">
    {colours.map((c) => (
      <span key={c.hex} className="luck-swatch">
        <span className="luck-dot" style={{ background: c.hex }} aria-hidden="true" />
        {tr(c.name)}
      </span>
    ))}
  </span>
)

export default function WeekdayColours({ day, onClear }: { day: BirthDay; onClear: () => void }) {
  const w = useWords(QUICK_WORDS)
  const [lang] = useLang()
  const now = nowIn(placeOfSaved(load(), null).timeZone, useClock())
  const { lead, wear, skip } = weekdayColours(now.date, now.weekday, day)
  const name = w.day[day]
  return (
    <section className="quick-colours" aria-live="polite">
      <h4>{w.coloursFor(name)}</h4>
      <p>{tr(lead, lang)}</p>
      <dl>
        {wear.map((r) => (
          <div key={r.occasion.en}>
            <dt>{tr(r.occasion, lang)}</dt>
            <dd>
              <Swatches colours={r.colours} />
            </dd>
          </div>
        ))}
        <div className="quick-skip">
          <dt>{w.avoid}</dt>
          <dd>
            <Swatches colours={skip} />
          </dd>
        </div>
      </dl>
      <p className="small">{w.restsOn(name)}</p>
      <button type="button" className="btn secondary" onClick={onClear}>
        {w.clear}
      </button>
    </section>
  )
}
