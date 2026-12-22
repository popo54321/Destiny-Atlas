// The Thai year's four weekdays on one card (ROADMAP J79). It rests on today's date alone.
import { todayYmd } from '../../core/time/index.ts'
import { shortDate } from '../../i18n/dates.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { isGood, YEAR_DAYS, yearOn, yearWeekdays, type YearWeekdays as Year } from '../../sections/small/yearWeekdays.ts'
import { YEAR_WEEKDAYS_SOURCES, YEAR_WEEKDAYS_WORDS } from '../../sections/small/yearWeekdaysWords.ts'
import { Fold } from '../../shared/answer/Fold.tsx'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { SharePicture } from '../../shared/picture/SharePicture.tsx'
import { Sources } from '../shelf/Shelf.tsx'
import './small.css'

function Four({ year }: { year: Year }) {
  const [lang] = useLang()
  const w = pick(YEAR_WEEKDAYS_WORDS, lang)
  return (
    <>
      <p className="small muted">{w.dates(shortDate(year.from, lang), shortDate(year.to, lang))}</p>
      <ul className="seven-lines">
        {YEAR_DAYS.map((k) => {
          const both = year.clash.includes(year.days[k])
          return (
            <li key={k} className={`seven-line ${isGood(k) ? (both ? '' : 'good') : 'care'}`} data-ask-as="line">
              <strong>{w.days[year.days[k]]}</strong> · {w.what[k].what} <small className="muted">{w.what[k].term}</small>
              <p className="small">{w.what[k].tip}</p>
            </li>
          )
        })}
      </ul>
      {year.clash.length > 0 && <p>{w.clash(year.clash.map((d) => w.days[d]))}</p>}
    </>
  )
}

export function YearWeekdays() {
  const [lang] = useLang()
  const w = pick(YEAR_WEEKDAYS_WORDS, lang)
  const now = yearOn(todayYmd())
  return (
    <div className="small-art" data-ask>
      <p>{w.intro}</p>
      <h4>{w.head(now.year)}</h4>
      <Four year={now} />
      <p data-no-ask>
        <a href="#monthdays">{w.finder}</a>
      </p>
      <Fold title={w.next(now.year + 1)}>
        <Four year={yearWeekdays(now.year + 1)} />
        <p className="small muted">{w.nextNote}</p>
      </Fold>
      <Fold title={w.howTitle}>
        <p>{w.how}</p>
        <Sources sources={YEAR_WEEKDAYS_SOURCES} />
      </Fold>
      <SharePicture
        name="holy-moo-year-weekdays"
        label={w.share}
        card={() => ({
          over: w.head(now.year),
          title: w.pictureTitle,
          lines: [w.dates(shortDate(now.from, lang), shortDate(now.to, lang))],
          rows: YEAR_DAYS.map((k) => ({ text: lang === 'th' ? `${w.what[k].term}: ${w.what[k].what}` : w.what[k].what, value: w.days[now.days[k]], tone: isGood(k) ? (now.clash.includes(now.days[k]) ? 'mixed' : 'good') : 'hard' })),
          who: now.clash.length ? [w.clash(now.clash.map((d) => w.days[d]))] : [],
        })}
      />
      <AskAi title={w.title} people={[]} />
    </div>
  )
}
