// The answer card when several arts are chosen and "Combine the arts" is off (ROADMAP J16, J18):
// each art gives its own verdict for the day, in one line, with its best time. No combined line.
import type { ArtDay } from '../../calendar/gooddays/types.ts'
import { GRADE_WORD } from '../../core/tone/index.ts'
import { pick, tr, type Lang, type Tr } from '../../i18n/lang.ts'
import { artDayLine, splitBest } from './plainToday.ts'
import { artName } from './dayParts.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { thaiIndianSplit } from '../../calendar/gooddays/thaiIndian.ts'
import { TODAY_PAGE_WORDS as W } from './words.ts'

export default function EachArtAnswer({ arts, aim, live, lang }: { arts: ArtDay[]; aim: Tr; live: boolean; lang: Lang }) {
  const w = pick(W, lang)
  const split = thaiIndianSplit(arts, lang)
  return (
    <div className="card today-each" data-ask>
      <h3>{live ? w.eachArtSaysToday : w.eachArtSaysDay}</h3>
      <ul>
        {arts.map((a) => {
          const best = a.best ? splitBest(a.best) : null
          return (
            <li key={a.art}>
              <span className="today-each-head">
                <b>{artName(a.art)}</b> <span className={`grade ${a.grade.toLowerCase()}`}>{tr(GRADE_WORD[a.grade], lang)}</span>
              </span>
              <span className="small">{tr(artDayLine(a.grade, aim, live), lang)}</span>
              {best && (
                <span className="small">
                  {w.bestTime} {best.times}
                </span>
              )}
            </li>
          )
        })}
      </ul>
      {split && <p className="small muted">{split}</p>}
      <AskAi title={live ? w.eachArtSaysToday : w.eachArtSaysDay} />
    </div>
  )
}
