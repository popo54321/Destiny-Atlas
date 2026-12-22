// The Maya day of birth (ROADMAP J44, J63), on Short readings and, with everything chosen, on Readings: what
// the day's name means, what daykeepers say of people born on it, its number, and when it comes round
// again. Each account stands under its own credit; the page says whose tradition it is.
import { pick, useLang } from '../../i18n/lang.ts'
import { longDate } from '../../i18n/dates.ts'
import { useWords } from '../../core/text/t.ts'
import { todayYmd } from '../../core/time/index.ts'
import { bornAfterDark, daysOn, EIGHT_BATZ, mayaDay, nextMayaDay, sameMayaDay } from '../../sections/small/tzolkin.ts'
import { DAY_SIGNS, TZOLKIN_SOURCES } from '../../sections/small/tzolkinText.ts'
import { MORE, NUMBER_LINES } from '../../sections/small/mayaText.ts'
import type { SmallCardProps } from '../../sections/small/registry.ts'
import { Fold } from '../../shared/answer/Fold.tsx'
import { Sources } from '../shelf/Shelf.tsx'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { WhoseCount } from './MayaParts.tsx'
import { dayText, signName, useMayaWords } from './mayaWords.ts'
import { SMALL_WORDS } from './words.ts'
import './small.css'

/** Without a chart nothing is said about a birth after dark. */
export function MayaDay({ birth, chart }: Pick<SmallCardProps, 'birth'> & Partial<SmallCardProps>) {
  const [lang] = useLang()
  const { title } = useWords(SMALL_WORDS).maya
  const w = useMayaWords()
  const today = todayYmd()
  const me = mayaDay(birth)
  const now = mayaDay(today)
  const sign = DAY_SIGNS[me.sign]
  const more = MORE[me.sign]
  const next = longDate(nextMayaDay(me, today), lang)
  const round = longDate(nextMayaDay(EIGHT_BATZ, today), lang)
  /** The person's own day has come round, today. */
  const yours = sameMayaDay(me, now)
  const dayAfter = dayText(mayaDay(daysOn(birth, 1)), lang)
  const subjects = (['love', 'work', 'money', 'family'] as const).filter((s) => more[s])
  return (
    <div className="small-art" data-ask>
      <p className="small-head">{w.head(pick(sign.sign, lang))}</p>
      <p className="small muted">{w.name(me.number, signName(me.sign, lang))}</p>
      {yours && <p className="seven-line">{w.todayIsYours(longDate(today, lang), next)}</p>}
      <h4>{w.born}</h4>
      <p>{pick(sign.born, lang)}</p>
      <h4>{w.numberTitle(me.number)}</h4>
      <p>{pick(NUMBER_LINES[me.number - 1], lang)}</p>
      <p className="small muted">{w.numberNote}</p>
      <p>{w.notFixed}</p>
      {!yours && <p>{w.next(next)}</p>}
      {chart && bornAfterDark(chart.input) && <p className="small">{w.afterDark(dayAfter)}</p>}
      <Fold title={w.moreTitle} className="maya-more">
        <h4>{w.fromFour}</h4>
        <p>{pick(more.four, lang)}</p>
        {more.tedlock && (
          <>
            <h4>{w.fromTedlock}</h4>
            <p>{pick(more.tedlock, lang)}</p>
          </>
        )}
        {subjects.map((s) => (
          <div key={s}>
            <h4>{w.subject[s]}</h4>
            <p>
              {pick(more[s]!, lang)}
              {s === 'money' && ` ${w.notAdvice}`}
            </p>
          </div>
        ))}
        <h4>{w.day}</h4>
        <p>{pick(sign.day, lang)}</p>
        <p className="small muted">{w.fromZunil}</p>
      </Fold>
      <WhoseCount />
      <Fold title={w.detailsTitle} className="maya-details">
        <p>{w.names(sign.kiche, sign.yucatec)}</p>
        <p>{w.count}</p>
        {chart && !chart.input.time && <p>{w.noTime(dayAfter)}</p>}
        <p>
          {sameMayaDay(now, EIGHT_BATZ) ? w.newRoundToday(round) : `${w.today(now.number, signName(now.sign, lang))} ${w.newRound(round)}`}
        </p>
        <p>{w.bands}</p>
        <p>{w.leftOut}</p>
        <p>{w.newer}</p>
        <Sources sources={TZOLKIN_SOURCES} />
      </Fold>
      <AskAi title={title} />
    </div>
  )
}
