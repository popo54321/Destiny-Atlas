// The Maya day of birth (ROADMAP J44), on Short readings and, with everything chosen, on Readings: the number
// and day sign, what daykeepers say the day is for, and when it comes round again. It says plainly
// whose tradition it is and that the real reading is a daykeeper's.
import { pick, useLang } from '../../i18n/lang.ts'
import { longDate } from '../../i18n/dates.ts'
import { useWords } from '../../core/text/t.ts'
import type { YMD } from '../../core/time/date.ts'
import { EIGHT_BATZ, mayaDay, nextMayaDay, sameMayaDay } from '../../sections/small/tzolkin.ts'
import { DAY_SIGNS, TZOLKIN_SOURCES } from '../../sections/small/tzolkinText.ts'
import { Fold } from '../../shared/answer/Fold.tsx'
import { Lines, Sources } from '../shelf/Shelf.tsx'
import { todayYmd } from '../birth/helpers.ts'
import { SMALL_WORDS } from './words.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import './small.css'

export function MayaDay({ birth }: { birth: YMD }) {
  const [lang] = useLang()
  const words = useWords(SMALL_WORDS)
  const w = words.maya
  const today = todayYmd()
  const me = mayaDay(birth)
  const now = mayaDay(today)
  const sign = DAY_SIGNS[me.sign]
  const name = (i: number) => (lang === 'th' ? DAY_SIGNS[i].thai : DAY_SIGNS[i].kiche)
  const next = longDate(nextMayaDay(me, today), lang)
  const round = longDate(nextMayaDay(EIGHT_BATZ, today), lang)
  /** The person's own day has come round, today. */
  const yours = sameMayaDay(me, now)
  return (
    <div className="small-art" data-ask>
      <p className="small-head">{w.head(pick(sign.sign, lang))}</p>
      <p className="small muted">{w.name(me.number, name(me.sign))}</p>
      {yours && <p className="seven-line">{w.todayIsYours(longDate(today, lang), next)}</p>}
      <h4>{w.day}</h4>
      <p>{pick(sign.day, lang)}</p>
      <h4>{w.born}</h4>
      <p>{pick(sign.born, lang)}</p>
      {!yours && <p>{w.next(next)}</p>}
      <p className="small muted">{w.names(sign.kiche, sign.yucatec)}</p>
      <h4>{w.respectTitle}</h4>
      <Lines items={[...w.respect]} />
      <Fold title={words.sources}>
        <p>{w.count}</p>
        <p>
          {sameMayaDay(now, EIGHT_BATZ) ? w.newRoundToday(round) : `${w.today(now.number, name(now.sign))} ${w.newRound(round)}`}
        </p>
        <Sources sources={TZOLKIN_SOURCES} />
      </Fold>
      <AskAi title={w.title} />
    </div>
  )
}
