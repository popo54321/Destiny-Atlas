// The unlucky ages (ROADMAP J44), the second shelf of the clash-year page: เบญจเพส as Thais count it
// and 厄年 as Japan does, with the person's own dates. It follows the choice of what to see: Thai,
// Japanese or both. The sums are in src/sections/birth/ages.ts.
import { useState } from 'react'
import { pick, useLang } from '../../i18n/lang.ts'
import { shortDate, yearIn } from '../../i18n/dates.ts'
import { useWords } from '../../core/text/t.ts'
import type { YMD } from '../../core/time/date.ts'
import { BENJAPHET_AGES, YAKUDOSHI, runningAge, goingOn, thaiAgeNow, thaiAgeSpans, yakuNow, yakuYears, type Sex } from '../../sections/birth/ages.ts'
import { AGE_SOURCES, JAPAN_AGE_DO, THAI_AGE_DO } from '../../sections/birth/agesText.ts'
import { AgesElsewhere, HappyAges } from './Customs.tsx'
import { lensCultures, useLens } from '../../shared/lens/lens.ts'
import { Fold } from '../../shared/answer/Fold.tsx'
import { Lines, Part, Sources } from '../shelf/Shelf.tsx'
import { todayYmd, useBirthPerson } from './helpers.ts'
import { BIRTH_WORDS } from './words.ts'

type Born = { birth: YMD; sex: Sex } | null

function ThaiAges({ born }: { born: Born }) {
  const [lang] = useLang()
  const w = useWords(BIRTH_WORDS).ages
  const today = todayYmd()
  const at = born && thaiAgeNow(born.birth, today)
  const span = (a: { from: YMD; to: YMD }) => w.span(shortDate(a.from, lang), shortDate(a.to, lang))
  const full = born && goingOn(born.birth, 26)
  return (
    <Part title={w.thaiTitle} ask={born ? 'person' : 'nobody'}>
      {born && at && (
        <>
          <p className="birth-lead">
            {at.now ? w.thaiNow(at.now.age) : at.full25 ? w.thaiFull25 : w.thaiClear(runningAge(born.birth, today))}
            {at.now && <span className="muted"> · {span(at.now)}</span>}
          </p>
          <p>{at.next ? w.thaiNext(at.next.age, shortDate(at.next.from, lang), shortDate(at.next.to, lang)) : w.thaiPast}</p>
        </>
      )}
      <p>{w.thaiCount}</p>
      <p className="small muted">{w.thaiTerm}</p>
      <Fold title={w.doTitle} eager>
        <Lines items={THAI_AGE_DO.map((x) => pick(x, lang))} />
      </Fold>
      <Fold title={w.whichAges} eager>
        <p>{w.thaiOthers}</p>
        <ul>
          {(born ? thaiAgeSpans(born.birth) : BENJAPHET_AGES.map((age) => ({ age, from: null, to: null }))).map((a) => (
            <li key={a.age}>
              {a.age === 25 ? <strong>{w.goingOn(a.age)}</strong> : w.goingOn(a.age)}
              {a.from && <>: {span(a)}</>}
            </li>
          ))}
        </ul>
        {full && <p className="small muted">{w.thaiFull(shortDate(full.from, lang), shortDate(full.to, lang))}</p>}
      </Fold>
    </Part>
  )
}

function JapanAges({ born }: { born: Born }) {
  const [lang] = useLang()
  const w = useWords(BIRTH_WORDS).ages
  const [picked, setPicked] = useState<Sex | null>(null)
  const sex: Sex = picked ?? born?.sex ?? 'male'
  const year = todayYmd().year
  const y = (n: number) => String(yearIn(n, lang))
  const at = born && yakuNow(born.birth, sex, year)
  const list = born ? yakuYears(born.birth, sex) : YAKUDOSHI[sex].map((x) => ({ age: x.age, great: !!x.great, some: !!x.some, before: 0, main: 0, after: 0 }))
  return (
    <Part title={w.japanTitle} ask={born ? 'person' : 'nobody'} askIn={`${w.japanTitle} · ${w.sex[sex]}`}>
      {at && (
        <>
          <p className="birth-lead">{at.part && at.now ? w.japanNow(at.part, at.now.age, y(year)) : w.japanClear(at.counted, y(year))}</p>
          {at.next && <p>{w.japanNext(y(at.next.before), y(at.next.after), at.next.age)}</p>}
        </>
      )}
      <p>{w.japanCount}</p>
      <p className="small muted">{w.japanTerm}</p>
      <p className="small" data-no-ask>{w.sexLabel}</p>
      <div className="btn-row shelf-switch" role="group" aria-label={w.sexLabel}>
        {(['male', 'female'] as const).map((s) => (
          <button key={s} type="button" className={`person-chip${s === sex ? ' active' : ''}`} aria-pressed={s === sex} onClick={() => setPicked(s)}>
            {w.sex[s]}
          </button>
        ))}
      </div>
      <Fold title={w.doTitle} eager>
        <Lines items={JAPAN_AGE_DO.map((x) => pick(x, lang))} />
      </Fold>
      <Fold title={w.whichAges} eager>
        <ul className="age-list">
          {list.map((a) => (
            <li key={a.age}>
              <strong>{w.japanAge(a.age)}</strong>
              {(a.great || a.some) && <span className="muted"> ({a.great ? w.great : w.some})</span>}
              {born && (
                <span className="age-years">
                  {(['before', 'main', 'after'] as const).map((p) => (
                    <span key={p} className={a[p] === year ? 'mine' : undefined}>
                      {w.part[p]} {y(a[p])}
                    </span>
                  ))}
                </span>
              )}
            </li>
          ))}
        </ul>
        <p className="small muted">{w.varies}</p>
      </Fold>
    </Part>
  )
}

export function Ages({ go }: { go: (tab: string) => void }) {
  const words = useWords(BIRTH_WORDS)
  const w = words.ages
  const person = useBirthPerson()
  const { lens } = useLens()
  const [both, setBoth] = useState(false)
  const cultures = lensCultures(lens)
  const thai = both || cultures.includes('thai')
  const japan = both || cultures.includes('japanese')
  return (
    <>
      {!person && (
        <section className="card">
          <p>{w.noBirth}</p>
          <button type="button" className="btn secondary" onClick={() => go('people')}>
            {words.addBirth}
          </button>
        </section>
      )}
      {thai && <ThaiAges born={person} />}
      {japan && <JapanAges born={person} />}
      <AgesElsewhere born={person} go={go} />
      {!thai && !japan && (
        <section className="card">
          <p>{w.notInChoice}</p>
          <button type="button" className="btn secondary" onClick={() => setBoth(true)}>
            {w.showBoth}
          </button>
        </section>
      )}
      <HappyAges born={person} go={go} />
      <Fold title={words.sources}>
        <Sources sources={AGE_SOURCES} />
      </Fold>
    </>
  )
}
