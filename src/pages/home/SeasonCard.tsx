// The season on Home (ROADMAP J76): one card while the New Year, the clash year with Chinese New
// Year, Songkran or a planet's move is near, answering for the person when their birth date is in. Loaded after
// the page, as it brings the festivals' calendars along.
import type { Branch } from '../../core/ganzhi/index.ts'
import { BRANCH_INFO } from '../../core/ganzhi/index.ts'
import { useWords } from '../../core/text/t.ts'
import { todayYmd } from '../../core/time/index.ts'
import { longDate, shortDate, yearIn } from '../../i18n/dates.ts'
import { tr, useLang } from '../../i18n/lang.ts'
import { isUnfilled } from '../../people/people.ts'
import { ANIMAL_TH } from '../../people/thaiNames.ts'
import { useActivePerson } from '../../people/usePerson.ts'
import { addDays, type YMD } from '../../core/time/date.ts'
import { animalOfYear, chineseClash, chineseYearOf, startYear, thaiClash, thaiList } from '../../sections/birth/chong.ts'
import { daysBetween, lastDay } from '../../sections/festivals/upcoming.ts'
import { lensCultures, useLens } from '../../shared/lens/lens.ts'
import { BIRTH_WORDS } from '../birth/words.ts'
import { askFestival } from '../festivals/handoff.ts'
import { useClock } from '../today/useClock.ts'
import { MoveSeason } from '../moves/MoveSeason.tsx'
import { seasonOn, type Season, type SeasonId } from './season.ts'
import { SEASON_WORDS } from './seasonWords.ts'
import './season.css'

const ICON = { newyear: '🎉', chinese: '🧧', songkran: '💦' } as const

/** The person's own clash line, as the clash-year page says it, or the animals on the list. */
function Clash({ year }: { year: number }) {
  const [lang] = useLang()
  const w = useWords(SEASON_WORDS)
  const page = useWords(BIRTH_WORDS).chong
  const { person } = useActivePerson()
  const yearAnimal = animalOfYear(year)
  const name = (b: Branch) => (lang === 'th' ? ANIMAL_TH[b] : BRANCH_INFO[b].animal)
  const shown = yearIn(year, lang)
  if (isUnfilled(person) || !person.form.date) return <p>{w.clashList(shown, thaiList(yearAnimal).map((x) => name(x.animal)).join(lang === 'th' ? ' ' : ', '))}</p>
  const [y, month, day] = person.form.date.split('-').map(Number)
  const own = animalOfYear(chineseYearOf({ year: y, month, day }))
  const kind = thaiClash(own, yearAnimal) ?? (chineseClash(own, yearAnimal).length ? 'chinese' : null)
  return (
    <>
      <p>
        <strong>{page.head(kind, String(shown), name(own))}</strong>
      </p>
      <p className="small">{w.clashBasis}</p>
    </>
  )
}

function Card({ season, today, onGo }: { season: Season & { id: SeasonId }; today: YMD; onGo: (tab: string) => void }) {
  const [lang] = useLang()
  const w = useWords(SEASON_WORDS)
  const { id, year, date } = season
  const festival = (f: string) => () => {
    askFestival({ id: f, year })
    onGo('festivals')
  }
  // Early in December the clash-year page still opens on the year running now.
  const chong = id === 'chinese' || (id === 'newyear' && startYear(today) === year)
  const button = (label: string, go: () => void, first = false) => (
    <button type="button" className={`btn${first ? '' : ' secondary'}`} onClick={go}>
      {label}
    </button>
  )
  return (
    <section className={`card season season-${id}`}>
      <h2>
        <span aria-hidden="true">{ICON[id]}</span> {w.title[id](yearIn(year, lang))}
      </h2>
      <p className="season-when">
        {longDate(season.day, lang)} <span className="season-count">{w.count(daysBetween(today, season.day))}</span>
      </p>
      {id === 'newyear' && <p>{w.newyear}</p>}
      {id === 'chinese' && date.days && (
        <ul className="season-days">
          {date.days.map((d, i) => (
            <li key={d.en} className={daysBetween(date.start, today) === i ? 'now' : undefined}>
              {tr(d, lang)} <span>{shortDate(addDays(date.start, i), lang)}</span>
            </li>
          ))}
        </ul>
      )}
      {chong && <Clash year={year} />}
      {id === 'songkran' && <p>{w.songkran(`${shortDate(date.start, lang)} – ${shortDate(lastDay(date), lang)}`)}</p>}
      <div className="season-go">
        {id === 'newyear' && button(w.toYear, () => onGo('yearahead'), true)}
        {chong && button(w.toChong, () => onGo('chong'), id === 'chinese')}
        {id === 'chinese' && button(w.toChinese, festival('chinese-new-year'))}
        {id === 'songkran' && button(w.toSongkran, festival('songkran'), true)}
        {id === 'songkran' && button(w.toPray, () => onGo('pray'))}
      </div>
    </section>
  )
}

export default function SeasonCard({ onGo }: { onGo: (tab: string) => void }) {
  const { lens } = useLens()
  // The same day as the "Your day" card above it.
  const date = todayYmd(useClock())
  const season = seasonOn(date, lensCultures(lens))
  if (season?.move) return <MoveSeason move={season.move} today={date} onGo={onGo} />
  return season && <Card season={season as Season & { id: SeasonId }} today={date} onGo={onGo} />
}
