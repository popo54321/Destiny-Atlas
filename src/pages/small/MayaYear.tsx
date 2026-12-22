// The 365-day year of the K'iche' and what kind of year it is (ROADMAP J63), on Short readings and, with
// everything chosen, on Year ahead. It is the same for everyone: no source reads a year against a birthday.
import { pick, useLang } from '../../i18n/lang.ts'
import { longDate, shortDate } from '../../i18n/dates.ts'
import { useWords } from '../../core/text/t.ts'
import { todayYmd } from '../../core/time/index.ts'
import type { Person } from '../../people/people.ts'
import { SHORT_SIGNS, YEAR_LINES } from '../../sections/small/mayaText.ts'
import { daysOn, mayaYear } from '../../sections/small/tzolkin.ts'
import { TZOLKIN_SOURCES } from '../../sections/small/tzolkinText.ts'
import { Fold } from '../../shared/answer/Fold.tsx'
import { Sources } from '../shelf/Shelf.tsx'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { WhoseCount } from './MayaParts.tsx'
import { signName, useMayaWords } from './mayaWords.ts'
import { SMALL_WORDS } from './words.ts'
import './small.css'

const NOBODY: readonly Person[] = []

export function MayaYear() {
  const [lang] = useLang()
  const { yearTitle } = useWords(SMALL_WORDS).maya
  const w = useMayaWords()
  const year = mayaYear(todayYmd())
  const next = mayaYear(daysOn(year.end, 1))
  const means = (sign: number) => pick(SHORT_SIGNS[sign], lang)
  return (
    <div className="small-art" data-ask>
      <p className="small-head">{w.yearHead(means(year.first.sign))}</p>
      <p className="small muted">{w.yearName(year.first.number, signName(year.first.sign, lang), shortDate(year.start, lang), shortDate(year.end, lang))}</p>
      <p>{pick(YEAR_LINES[year.first.sign], lang)}</p>
      <p>{w.forAll}</p>
      <p>{w.nextYear(next.first.number, signName(next.first.sign, lang), means(next.first.sign), longDate(next.start, lang), pick(YEAR_LINES[next.first.sign], lang))}</p>
      <p>{w.quiet(shortDate(daysOn(year.start, 360), lang), shortDate(year.end, lang))}</p>
      <p className="small muted">{w.yearFrom[0]}</p>
      <WhoseCount />
      <Fold title={w.detailsTitle} className="maya-details">
        <p>{w.yearFrom[1]}</p>
        {w.yearDetails.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <p>{w.leftOut}</p>
        <Sources sources={TZOLKIN_SOURCES} />
      </Fold>
      <AskAi title={yearTitle} people={NOBODY} />
    </div>
  )
}
