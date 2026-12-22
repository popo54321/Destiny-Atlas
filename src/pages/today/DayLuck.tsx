import type { GdPerson } from '../../calendar/gooddays/person.ts'
import type { YMD } from '../../core/time/index.ts'
import type { ArtId } from '../../arts/ids.ts'
import { thatDay } from '../../i18n/thatDay.ts'
import { thaiList } from '../../i18n/thai.ts'
import { getLang, type Tr } from '../../i18n/lang.ts'
import { dayLuck, luckyArts } from '../../lucky/forPerson.ts'
import { LuckList } from '../../lucky/LuckView.tsx'
import { artName } from './dayParts.ts'
import { TODAY_PAGE_WORDS as W } from './words.ts'
import { pick as pickWords } from '../../i18n/lang.ts'

/** Lucky colours and numbers for the day, for the person or in general. */
/** Only the arts in the choice of what to see (ROADMAP J22). */
export default function DayLuck({ pick, person, whoName, date, weekday, arts, today }: { pick: (today: Tr, other: Tr) => string; person: GdPerson | null; whoName: string | undefined; date: YMD; weekday: number; arts: readonly ArtId[]; today: boolean }) {
  const colourArts = luckyArts(arts)
  const luck = dayLuck(date, weekday, person, arts)
  const names = arts.map((a) => artName(a))
  return (
    <details className="today-luck">
      <summary>
        <h3>{pick({ en: W.en.luckyToday, th: W.th.luckyToday }, { en: W.en.luckyForDay, th: W.th.luckyForDay })}</h3>
      </summary>
      {!colourArts.length && <p className="small">{pickWords(W).noLuckyColours(getLang() === 'th' ? thaiList(names) : names.join(', '), names.length === 1)}</p>}
      {colourArts.length > 0 && <p className="small">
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
      {colourArts.length > 0 && <LuckList list={today ? luck : thatDay(luck)} />}
      {colourArts.length > 0 && person && (
        <p className="small">
          <a href="#read">{pickWords(W).yourLifelongLuckyColours}</a>
        </p>
      )}
    </details>
  )
}
