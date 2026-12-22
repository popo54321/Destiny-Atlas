import type { GdPerson } from '../../calendar/gooddays/person.ts'
import type { YMD } from '../../core/time/index.ts'
import type { ArtId } from '../../arts/ids.ts'
import { thatDay } from '../../i18n/thatDay.ts'
import { thaiList } from '../../i18n/thai.ts'
import { getLang, type Tr } from '../../i18n/lang.ts'
import { dayLuck, luckyArts } from '../../lucky/forPerson.ts'
import { LuckList } from '../../lucky/LuckView.tsx'
import { tableCard } from '../../lucky/tableCard.ts'
import { LUCK_VIEW_WORDS } from '../../lucky/viewWords.ts'
import { SharePicture } from '../../shared/picture/SharePicture.tsx'
import { artName } from './dayParts.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { TODAY_PAGE_WORDS as W } from './words.ts'
import { pick as pickWords } from '../../i18n/lang.ts'

/** Lucky colours and numbers for the day, for the person or in general. */
/** Only the arts in the choice of what to see (ROADMAP J22). */
export default function DayLuck({ pick, person, whoName, date, weekday, arts, today }: { pick: (today: Tr, other: Tr) => string; person: GdPerson | null; whoName: string | undefined; date: YMD; weekday: number; arts: readonly ArtId[]; today: boolean }) {
  const colourArts = luckyArts(arts)
  const luck = dayLuck(date, weekday, person, arts)
  const table = luck.find((l) => l.table)?.table
  const listed = (ids: readonly ArtId[]) => (getLang() === 'th' ? thaiList(ids.map((a) => artName(a))) : ids.map((a) => artName(a)).join(', '))
  return (
    <details className="today-luck" data-ask>
      <summary>
        <h3>{pick({ en: W.en.luckyToday, th: W.th.luckyToday }, { en: W.en.luckyForDay, th: W.th.luckyForDay })}</h3>
      </summary>
      {!colourArts.length && <p className="small">{pickWords(W).noLuckyColours(listed(arts), arts.length === 1)}</p>}
      {colourArts.length > 0 && !luck.length && <p className="small">{person ? pickWords(W).noDayColours(listed(colourArts), colourArts.length === 1) : pickWords(W).coloursNeedBirth}</p>}
      {luck.length > 0 && <p className="small">
        {person
          ? pick(
              { en: W.en.workedOutToday(whoName ?? 'you', whoName ?? 'คุณ'), th: W.th.workedOutToday(whoName ?? 'you', whoName ?? 'คุณ') },
              { en: W.en.workedOutForDay(whoName ?? 'you', whoName ?? 'คุณ'), th: W.th.workedOutForDay(whoName ?? 'you', whoName ?? 'คุณ') },
            )
          : pick(
              { en: W.en.noOneChosenToday, th: W.th.noOneChosenToday },
              { en: W.en.noOneChosenDay, th: W.th.noOneChosenDay },
            )}
      </p>}
      {luck.length > 0 && <LuckList list={today ? luck : thatDay(luck)} />}
      {table && <SharePicture name="holy-moo-colours" label={pickWords(LUCK_VIEW_WORDS).share} card={() => tableCard(table.rows, date, getLang())} />}
      <div className="ask-row">
        {colourArts.length > 0 && person && (
          <a className="small" href="#read" data-no-ask>
            {pickWords(W).yourLifelongLuckyColours}
          </a>
        )}
        {luck.length > 0 && <AskAi title={pick({ en: W.en.luckyToday, th: W.th.luckyToday }, { en: W.en.luckyForDay, th: W.th.luckyForDay })} />}
      </div>
    </details>
  )
}
