import type { GdPerson } from '../../calendar/gooddays/person.ts'
import type { YMD } from '../../core/time/index.ts'
import type { ArtId } from '../../arts/ids.ts'
import { thatDay } from '../../i18n/thatDay.ts'
import { thaiList } from '../../i18n/thai.ts'
import { getLang, pick } from '../../i18n/lang.ts'
import { dayLuck, luckyArts } from '../../lucky/forPerson.ts'
import { LuckList } from '../../lucky/LuckView.tsx'
import { tableCard } from '../../lucky/tableCard.ts'
import { LUCK_VIEW_WORDS } from '../../lucky/viewWords.ts'
import { SharePicture } from '../../shared/picture/SharePicture.tsx'
import { artName } from './dayParts.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { TODAY_PAGE_WORDS as W } from './words.ts'

/** Lucky colours and numbers for the day, for the person or in general, by the arts in the choice of what to see (ROADMAP J22). */
export default function DayLuck({ person, whoName, date, weekday, arts, today }: { person: GdPerson | null; whoName: string | undefined; date: YMD; weekday: number; arts: readonly ArtId[]; today: boolean }) {
  const w = pick(W)
  const title = today ? w.luckyToday : w.luckyForDay
  const colourArts = luckyArts(arts)
  const luck = dayLuck(date, weekday, person, arts)
  const table = luck.find((l) => l.table)?.table
  const listed = (ids: readonly ArtId[]) => (getLang() === 'th' ? thaiList(ids.map((a) => artName(a))) : ids.map((a) => artName(a)).join(', '))
  return (
    <details className="today-luck" data-ask>
      <summary>
        <h3>{title}</h3>
      </summary>
      {!colourArts.length && <p className="small">{w.noLuckyColours(listed(arts), arts.length === 1)}</p>}
      {colourArts.length > 0 && !luck.length && <p className="small">{person ? w.noDayColours(listed(colourArts), colourArts.length === 1) : w.coloursNeedBirth}</p>}
      {luck.length > 0 && <p className="small">
        {person ? (today ? w.workedOutToday(whoName) : w.workedOutForDay(whoName)) : today ? w.noOneChosenToday : w.noOneChosenDay}
      </p>}
      {luck.length > 0 && <LuckList list={today ? luck : thatDay(luck)} />}
      {table && <SharePicture name="holy-moo-colours" label={pick(LUCK_VIEW_WORDS).share} card={() => tableCard(table.rows, date, getLang())} />}
      <div className="ask-row">
        {colourArts.length > 0 && person && (
          <a className="small" href="#read" data-no-ask>
            {w.yourLifelongLuckyColours}
          </a>
        )}
        {luck.length > 0 && <AskAi title={title} />}
      </div>
    </details>
  )
}
