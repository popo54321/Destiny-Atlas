// What a reading rests on, for someone who gave only their birth date on Home (ROADMAP J76): the
// place and sex are the form's own until the person has given each, or says they are right (J117),
// and the time may be unknown. A birth time that is only a guess (J82) has its note here too, since
// every reading rests on it. Nothing shows for anyone else.
import { useWords } from '../core/text/t.ts'
import { shortDate } from '../i18n/dates.ts'
import { useLang } from '../i18n/lang.ts'
import { useLens } from '../shared/lens/lens.ts'
import { DATE_ONLY_WORDS } from './dateOnlyWords.ts'
import { guessedTime } from '../chart/formState.ts'
import { confirmPerson, isUnfilled, settleGuess, type Person } from './people.ts'
import { useActivePerson } from './usePerson.ts'
import './dateOnly.css'

const noTime = ({ form }: Person) => form.timeUnknown || !form.time

/** One line to stand over an answer, whose note comes under it. */
export function DateOnlyLine() {
  const { person } = useActivePerson()
  const [lang] = useLang()
  const w = useWords(DATE_ONLY_WORDS)
  const guess = guessedTime(person.form)
  if (guess) return <p className="small muted">{w.guessShort(guess)}</p>
  return person.dateOnly && noTime(person) && !isUnfilled(person) ? <p className="small muted">{w.short(shortDate(person.form.date, lang))}</p> : null
}

/** `full`: on Birth details, with what each missing detail is for and a way to say they are right. */
export default function DateOnlyNote({ full = false }: { full?: boolean }) {
  const { person } = useActivePerson()
  const [lang] = useLang()
  const lens = useLens()
  const w = useWords(DATE_ONLY_WORDS)
  const guess = guessedTime(person.form)
  const what = person.dateOnly === true ? 'both' : person.dateOnly
  if (guess)
    return (
      <div className="date-only small" role="note">
        <p>
          {w.guess(guess)}
          {what && ` ${w.assumed[what]}`}
        </p>
        {!person.locked && (
          <div className="date-only-two" data-no-ask>
            <button type="button" className="btn secondary" onClick={() => settleGuess(person.id, false)}>
              {w.guessBack}
            </button>
            <button type="button" className="btn secondary" onClick={() => settleGuess(person.id, true)}>
              {w.guessRight}
            </button>
          </div>
        )}
      </div>
    )
  if (!what || isUnfilled(person)) return null
  const timeless = noTime(person)
  const [y, m, d] = person.form.date.split('-').map(Number)
  const wednesday = new Date(Date.UTC(y, m - 1, d)).getUTCDay() === 3
  const says = [
    timeless && w.restsOn(shortDate(person.form.date, lang)),
    w.assumed[what],
    w.mayChange,
    timeless && lens.has('thai') && w.thaiDay,
    timeless && lens.has('thai') && wednesday && w.thaiWednesday,
  ]
  const uses = [timeless && w.usesTime, what !== 'sex' && w.usesPlace, what !== 'place' && w.usesSex]
  return (
    <div className="date-only small" role="note">
      <p>{says.filter(Boolean).join(' ')}</p>
      {full && <p>{uses.filter(Boolean).join(' ')}</p>}
      {full ? (
        <button type="button" className="btn secondary" onClick={() => confirmPerson(person.id)}>
          {w.right(what, timeless)}
        </button>
      ) : (
        <a className="btn secondary" href="#people" data-no-ask>
          {w.add(what, timeless)}
        </a>
      )}
    </div>
  )
}
