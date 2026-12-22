// 토정비결 on the Year ahead page (ROADMAP J45): the year's verse in plain words first, then what to do
// with it. The old couplet, the working and the book's history are folded underneath.
import { useState } from 'react'
import { pick, useLang } from '../../i18n/lang.ts'
import { longDate, yearIn } from '../../i18n/dates.ts'
import { useWords } from '../../core/text/t.ts'
import type { YMD } from '../../core/time/date.ts'
import { seollal, tojeong, tojeongYear } from '../../sections/small/tojeong.ts'
import { TOJEONG_SOURCES } from '../../sections/small/tojeongText.ts'
import { VERSES } from '../../sections/small/tojeongVerses.ts'
import { Fold } from '../../shared/answer/Fold.tsx'
import { Lines, Sources } from '../shelf/Shelf.tsx'
import { todayYmd } from '../birth/helpers.ts'
import { SMALL_WORDS } from './words.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import './small.css'

export default function KoreanYearBook({ birth }: { birth: YMD }) {
  const [lang] = useLang()
  const words = useWords(SMALL_WORDS)
  const w = words.book
  const now = tojeongYear(todayYmd())
  const [year, setYear] = useState(now)
  const r = tojeong(birth, year)
  if (!r) return null
  const verse = VERSES[r.code]
  return (
    <div className="small-art" data-ask>
      <p>{w.intro}</p>
      <div className="year-pick" data-no-ask role="group" aria-label={w.pickYear}>
        <button type="button" className="btn secondary" onClick={() => setYear(year - 1)} disabled={r.age <= 1 || year <= now - 1}>
          ‹ {yearIn(year - 1, lang)}
        </button>
        <strong>{yearIn(year, lang)}</strong>
        <button type="button" className="btn secondary" onClick={() => setYear(year + 1)} disabled={year >= now + 1}>
          {yearIn(year + 1, lang)} ›
        </button>
      </div>
      <div className={`seven-line ${verse.tone}`} aria-live="polite">
        <p className="small muted">
          {w.yearHead(year)} · {w.tone[verse.tone]}
        </p>
        <p className="verse-says">{pick(verse.says, lang)}</p>
        <h4>{w.doTitle}</h4>
        <p>{pick(verse.advice, lang)}</p>
      </div>
      <p className="small muted">{w.from(longDate(seollal(year), lang))}</p>
      <p className="small muted">{w.belief}</p>
      <Fold title={w.howTitle} eager>
        <p className="small muted">{w.verse}</p>
        <blockquote className="old-verse">
          <p lang="zh-Hant">{verse.hanja}</p>
          <p lang="ko">{verse.hangul}</p>
        </blockquote>
        <p>{w.how({ ...r, month: r.lunar.month, day: r.lunar.day })}</p>
        <p className="small muted">
          {w.ages} {r.lunar.leap && w.leapMonth} {r.shortMonth && w.shortMonth}
        </p>
      </Fold>
      <Fold title={w.aboutTitle}>
        <Lines items={[...w.about]} />
        <Sources sources={TOJEONG_SOURCES} />
      </Fold>
      <AskAi title={w.title} />
    </div>
  )
}
