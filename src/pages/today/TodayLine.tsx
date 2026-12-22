// Today's luck in a line or two, for the home page: the same answer the Today page gives
// (dayAnswer.ts), for the person in the header and the choice of what to see. One art, or several
// combined, give one verdict; several arts on their own are listed by what each says (ROADMAP J22).
import type { Grade } from '../../calendar/gooddays/types.ts'
import { AGREE_WORDS } from '../../core/agree/index.ts'
import { GRADE_WORD } from '../../core/tone/index.ts'
import { pick, tr, useLang } from '../../i18n/lang.ts'
import { thaiList } from '../../i18n/thai.ts'
import { usePerson } from '../../people/usePerson.ts'
import { useLens } from '../../shared/lens/lens.ts'
import { useTradition } from '../../shared/tradition.ts'
import { dayAnswer, placeOfSaved, purposeOfSaved } from './dayAnswer.ts'
import { artName, load } from './dayParts.ts'
import { artDayLine } from './plainToday.ts'
import { nowIn } from './today.ts'
import { useClock } from './useClock.ts'
import { TODAY_PAGE_WORDS as W } from './words.ts'

const GRADES: readonly Grade[] = ['Excellent', 'Good', 'Fair', 'Avoid']

export default function TodayLine() {
  const who = usePerson()
  const [lang] = useLang()
  const lens = useLens()
  const [own] = useTradition()
  const clock = useClock()
  const saved = load()
  const purpose = purposeOfSaved(saved)
  const now = nowIn(placeOfSaved(saved, who).timeZone, clock)
  const { arts, grade, ag } = dayAnswer({ iso: now.iso, saved, who, lens, own, lang })
  if (!arts.length) return null
  if (grade && ag)
    return (
      <p className="moo-luck">
        <span className={`moo-grade ${grade.toLowerCase()}`}>{ag.head.solo || !ag.head.verdict ? tr(GRADE_WORD[grade], lang) : pick(AGREE_WORDS, lang).verdict[ag.head.verdict]}</span> {tr(artDayLine(grade, { en: purpose.en, th: purpose.th }), lang)}
      </p>
    )
  return (
    <>
      <p className="moo-luck">{pick(W, lang).artsDiffer}</p>
      <ul className="moo-luck-arts">
        {GRADES.map((g) => ({ g, names: arts.filter((a) => a.grade === g).map((a) => artName(a.art)) }))
          .filter((x) => x.names.length)
          .map(({ g, names }) => (
            <li key={g}>
              <span className={`moo-grade ${g.toLowerCase()}`}>{tr(GRADE_WORD[g], lang)}</span> {lang === 'th' ? thaiList(names) : names.join(', ')}
            </li>
          ))}
      </ul>
    </>
  )
}
