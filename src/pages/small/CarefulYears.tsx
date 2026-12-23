// The Korean year card (ROADMAP J89): the person's three careful years (삼재) first, then what this
// year and the next are to their birth animal, with their own chart's word under each. The twelve
// animals, the sides of a home and the old customs are folded underneath.
import { useMemo } from 'react'
import { todayYmd } from '../../core/time/index.ts'
import { animalYear, carefulYears, lunarDate, sajuChart, sajuYearOf, seun, sidesToLeave, solarOfLunar, yearSign } from '../../arts/koreanRules.ts'
import { BRANCHES } from '../../core/ganzhi/index.ts'
import { dayNumber } from '../../core/lunisolar/index.ts'
import { longDate } from '../../i18n/dates.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { animalOf } from '../../match/branches.ts'
import { CAREFUL_YEARS_SOURCES, CAREFUL_YEARS_WORDS } from '../../sections/small/carefulYearsWords.ts'
import type { SmallCardProps } from '../../sections/small/registry.ts'
import { Fold } from '../../shared/answer/Fold.tsx'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { Lines, Sources } from '../shelf/Shelf.tsx'
import './small.css'

export default function CarefulYears({ birth, chart }: SmallCardProps) {
  const [lang] = useLang()
  const w = pick(CAREFUL_YEARS_WORDS, lang)
  const t = todayYmd()
  const noon = Date.UTC(t.year, t.month - 1, t.day, 3)
  const now = sajuYearOf(new Date(noon))
  const c = useMemo(() => sajuChart(chart), [chart])
  const mine = c.pillars.find((p) => p.key === 'year')!.branch
  const careful = carefulYears(mine, now)
  const years = seun(c, now, 2)
  const lunar = lunarDate(birth.year, birth.month, birth.day).year
  const daily = yearSign(lunar)
  // The twelve animals and the sides: the coming year's once this one has under 90 days to run.
  const shown = sajuYearOf(new Date(noon + 90 * 86_400_000))
  const moon = [t.year, t.year + 1].map((y) => solarOfLunar(y, 1, 15)).find((d) => d && dayNumber(d.year, d.month, d.day) >= dayNumber(t.year, t.month, t.day))
  return (
    <div className="small-art" data-ask>
      <p>
        <b>{careful.now === null ? w.next(careful.from, careful.to) : w.inNow(careful.now, careful.from, careful.to)}</b> {w.dates(longDate(careful.start, lang), longDate(careful.end, lang))}{' '}
        <span className="muted small">삼재</span>
      </p>
      <p>{w.calm}</p>
      <h4>{w.doTitle}</h4>
      <Lines items={[...w.todo]} />
      <h4>{w.animalTitle}</h4>
      {years.map((y) => (
        <div key={y.year} className="seven-line">
          <p className="small muted">{w.yearOf(y.year, animalOf(y.branch, lang))}</p>
          <p>{w.animal[animalYear(mine, y.year)]}</p>
          <p className="small">{w.own[y.verdict]}</p>
        </div>
      ))}
      {daily !== mine && <p className="small muted">{w.everyday(animalOf(daily, lang))}</p>}
      <Fold title={w.allTitle(shown)}>
        <ul className="seven-lines">
          {BRANCHES.map((b) => (
            <li key={b}>
              <b>{animalOf(b, lang)}</b> {w.animal[animalYear(b, shown)]}
            </li>
          ))}
        </ul>
        <p className="small muted">{w.allNote}</p>
      </Fold>
      <Fold title={w.sidesTitle}>
        <p>{w.sides(shown, sidesToLeave(shown))}</p>
        <p>{w.sidesMove}</p>
        <p className="small muted">{w.sidesTerm}</p>
      </Fold>
      <Fold title={w.customsTitle}>
        <p>{w.try}</p>
        <Lines items={[...w.customs]} />
        {moon && <p className="small muted">{w.moon(longDate(moon, lang))}</p>}
        <Sources sources={CAREFUL_YEARS_SOURCES} />
      </Fold>
      <AskAi title={w.title} />
    </div>
  )
}
