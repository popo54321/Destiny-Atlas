// The Songkran lady (ROADMAP J66): on the Songkran page for the year shown, and on Your birthday for the
// year someone was born. She has a weekday of her own, so Your birthday says first that it isn't theirs.
import { useId, useState } from 'react'
import { longDate } from '../../i18n/dates.ts'
import { todayYmd, type YMD } from '../../core/time/index.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { typedYear, yearIn } from '../../i18n/years.ts'
import { ladiesAtBirth, songkranLady, type SongkranLady } from '../../sections/festivals/songkranLady.ts'
import { Part } from '../shelf/Shelf.tsx'
import { ladyName, namesOf } from './lady.ts'
import { LADY_WORDS } from './ladyWords.ts'
import { BIRTH_WORDS } from './words.ts'
import { hm } from '../../calendar/gooddays/types.ts'

function Lines({ l, born }: { l: SongkranLady; born?: boolean }) {
  const [lang] = useLang()
  const w = pick(LADY_WORDS, lang)
  const weekday = (i: number) => pick(BIRTH_WORDS, lang).weekdays[i]
  const own = l.ladies[0]
  const two = l.ladies.length > 1
  const today = todayYmd()
  const ahead = l.year > today.year || (l.year === today.year && (today.month < 4 || (today.month === 4 && today.day <= l.date.day)))
  return (
    <>
      <p className="lady-name">
        <strong>{ladyName(l, lang)}</strong>
      </p>
      {two ? <p>{w.either(String(yearIn(l.year, lang)), ...(namesOf(l, lang) as [string, string]))}</p> : <p>{w.comes(l.pose ?? null, pick(own.lady.rides, lang), pick(own.lady.flower, lang))}</p>}
      {born && <p>{w.songkranOf(String(yearIn(l.year, lang)))}</p>}
      {!two && (
        <p className="small">
          {w.seven} {w.sun(longDate(l.date, lang), hm(Math.floor(l.second / 60)), l.exact)} {l.beforeDawn ? w.beforeDawn(weekday(own.weekday)) : w.turn(weekday(own.weekday))}
        </p>
      )}
      <p className="small muted">{l.notice ? w.notice : w.calculated(ahead)}</p>
    </>
  )
}

/** On the Songkran page: the lady of the year shown. */
export function LadyOfYear({ year, go }: { year: number; go: (tab: string) => void }) {
  const [lang] = useLang()
  const w = pick(LADY_WORDS, lang)
  const l = songkranLady(year)
  if (!l) return null
  return (
    <Part title={w.ofYear(String(yearIn(year, lang)))}>
      <Lines l={l} />
      <p className="small">{w.holiday}</p>
      <p>
        <button type="button" className="btn secondary" onClick={() => go('birthday')}>
          {w.toYours}
        </button>
      </p>
    </Part>
  )
}

/** On Your birthday: the lady looking after the year of birth, or a box for the year when there is no birth date to go by. */
export function LadyOfBirth({ birth }: { birth: { date: YMD; second: number | null } | null }) {
  const [lang] = useLang()
  const w = pick(LADY_WORDS, lang)
  const id = useId()
  const [typed, setTyped] = useState('')
  const year = typedYear(typed)
  const byYear = year === null ? null : songkranLady(year)
  const own = birth && ladiesAtBirth(birth.date, birth.second)
  if (own && !own.length) return null
  const shown = own ?? (byYear ? [byYear] : [])
  return (
    <Part title={w.yours} ask={shown.length ? (own ? 'person' : 'nobody') : undefined}>
      <p className="small">{w.notWeekday}</p>
      {!own && (
        <div className="lady-year" data-no-ask>
          <label htmlFor={id}>{w.whichYear}</label>
          <input id={id} type="text" inputMode="numeric" maxLength={4} size={6} value={typed} onChange={(e) => setTyped(e.target.value.replace(/\D/g, ''))} />
          <p className="small muted">{w.whichYearHelp}</p>
          {typed.length === 4 && !byYear && <p className="small">{w.outOfRange}</p>}
        </div>
      )}
      {shown.length > 1 && <p>{w.onTheDay(ladyName(shown[0], lang), ladyName(shown[1], lang))}</p>}
      {shown.map((l) => (
        <Lines key={l.year} l={l} born />
      ))}
      {shown.length > 0 && <p className="small">{w.noCharacter}</p>}
    </Part>
  )
}
