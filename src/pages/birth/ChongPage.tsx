// The clash year, ปีชง (ROADMAP J28): whether a birth animal clashes with a year, on the Thai
// list and on the Chinese one side by side, what people do about it and where, what to be
// careful with, and the animal's friends. The rules are in src/sections/birth/chong.ts.
import { useState } from 'react'
import type { Branch } from '../../core/ganzhi/index.ts'
import { addDays } from '../../core/time/date.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { yearIn } from '../../i18n/dates.ts'
import { useWords } from '../../core/text/t.ts'
import { usePageArt } from '../../systems/pageTheme.ts'
import type { TabProps } from '../../sections/types.ts'
import type { Both } from '../../sections/content.types.ts'
import { CHONG_YEARS, animalOfYear, certificateYearOf, chineseClash, chineseList, chineseNewYear, chineseYearOf, clashByBirthYear, friendsOf, nextThaiClashes, springYearOf, startYear, thaiClash, thaiList, thaiYearOf } from '../../sections/birth/chong.ts'
import { CARE, CHINESE_CLASH, CHONG_TEMPLES, MERIT, TEMPLE_STEPS, THAI_CLASH } from '../../sections/birth/chongText.ts'
import { CHONG_SOURCES } from '../../sections/birth/sources.ts'
import { getLensState, lensCulture } from '../../shared/lens/lens.ts'
import { AdjustRow } from '../../shared/answer/AdjustRow.tsx'
import { Fold } from '../../shared/answer/Fold.tsx'
import { Lines, Part, ShelfIntro, Sources } from '../shelf/Shelf.tsx'
import { Ages } from './Ages.tsx'
import { HappyAges } from './Customs.tsx'
import { AnimalButtons, PlaceButton } from './Buttons.tsx'
import { animalName, longDate, todayYmd, useBirthPerson } from './helpers.ts'
import { BIRTH_WORDS } from './words.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import './birth.css'

export default function ChongPage({ go }: TabProps) {
  usePageArt(null)
  const [lang] = useLang()
  const words = useWords(BIRTH_WORDS)
  const w = words.chong
  const t = (x: Both) => pick(x, lang)
  const name = (b: Branch) => animalName(b, lang)
  const person = useBirthPerson()
  const [year, setYear] = useState(() => startYear(todayYmd()))
  const [picked, setPicked] = useState<Branch | null>(null)
  // Japan has the ages and no clash year of its own, so a Japanese choice opens on them.
  const [shelf, setShelf] = useState<'chong' | 'ages'>(() => (lensCulture(getLensState().lens) === 'japanese' ? 'ages' : 'chong'))
  // The person's animal by Chinese New Year, the day the Thai-Chinese custom goes by.
  const own = person && animalOfYear(chineseYearOf(person.birth))
  const animal = picked ?? own
  const yearAnimal = animalOfYear(year)
  const starts = chineseNewYear(year)
  const ends = addDays(chineseNewYear(year + 1), -1)

  const intro = (
    <ShelfIntro pose="lotus" cowAlt={w.cowAlt} title={w.title} notice={w.notice}>
      <p>{w.intro}</p>
    </ShelfIntro>
  )
  // The clash year, or the unlucky ages of Thailand and Japan (ROADMAP J44).
  const shelfSwitch = (
    <div className="btn-row shelf-switch" role="group" aria-label={w.title}>
      {(['chong', 'ages'] as const).map((s) => (
        <button key={s} type="button" className={`btn${shelf === s ? '' : ' secondary'}`} aria-pressed={shelf === s} onClick={() => setShelf(s)}>
          {s === 'chong' ? words.ages.toChong : words.ages.toAges}
        </button>
      ))}
    </div>
  )
  if (shelf === 'ages')
    return (
      <div className="shelf-page birth-page">
        <ShelfIntro pose="lotus" cowAlt={w.cowAlt} title={words.ages.title} notice={words.ages.calm}>
          <p>{words.ages.intro}</p>
        </ShelfIntro>
        {shelfSwitch}
        <Ages go={go} />
      </div>
    )
  const yearSwitch = (
    <div className="birth-year" role="group" data-no-ask>
      <button type="button" className="btn secondary" onClick={() => setYear(year - 1)} disabled={year <= CHONG_YEARS.from} aria-label={`${w.prev}: ${words.year(year - 1)}`}>
        ‹ {words.year(year - 1)}
      </button>
      <strong aria-live="polite">{words.year(year)}</strong>
      <button type="button" className="btn secondary" onClick={() => setYear(year + 1)} disabled={year >= CHONG_YEARS.to} aria-label={`${w.next}: ${words.year(year + 1)}`}>
        {words.year(year + 1)} ›
      </button>
    </div>
  )

  if (!animal)
    return (
      <div className="shelf-page birth-page">
        {intro}
        {shelfSwitch}
        <section className="card">
          <h3>{w.pickTitle}</h3>
          <p>{w.pickText}</p>
          <AnimalButtons value={null} onPick={setPicked} />
          <p>
            <button type="button" className="btn secondary" onClick={() => go('people')}>
              {words.addBirth}
            </button>
          </p>
        </section>
      </div>
    )

  const thai = thaiClash(animal, yearAnimal)
  const chinese = chineseClash(animal, yearAnimal)
  const mine = !!person && !picked
  const ask = mine ? 'person' : 'nobody'
  const head = w.head(thai ?? (chinese.length ? 'chinese' : null), words.year(year), name(animal))
  const onThai = thaiList(yearAnimal)
  const onChinese = chineseList(yearAnimal)
  const onlyThai = onThai.filter((x) => !onChinese.some((y) => y.animal === x.animal))
  const onlyChinese = onChinese.filter((x) => !onThai.some((y) => y.animal === x.animal))
  const names = (xs: { animal: Branch }[]) => xs.map((x) => name(x.animal)).join(lang === 'th' ? ' ' : ', ')
  const friends = friendsOf(animal)
  const grades = clashByBirthYear(year)
  const yearText = (y: number) => String(yearIn(y, lang))

  // Births near the turn of the year, where the three ways of counting part.
  const notes = mine ? birthNotes() : []
  function birthNotes() {
    const b = person!.birth
    const byNewYear = chineseYearOf(b)
    const out: { text: string; other?: Branch }[] = []
    if (byNewYear < b.year) out.push({ text: w.bornBefore(longDate(chineseNewYear(b.year), lang), name(animalOfYear(byNewYear))) })
    const spring = springYearOf(b)
    if (spring !== byNewYear) out.push({ text: w.spring(name(animalOfYear(spring))), other: animalOfYear(spring) })
    const chart = thaiYearOf(person!.thaiDay)
    if (chart !== byNewYear) out.push({ text: w.thaiChart(name(animalOfYear(chart))) })
    const paper = certificateYearOf(b)
    if (paper !== byNewYear) out.push({ text: w.certificate(name(animalOfYear(paper))) })
    return out
  }

  const lists = [
    <section key="thai" className="birth-list" aria-labelledby="chong-thai">
      <h4 id="chong-thai">{w.thaiList}</h4>
      <ul>
        {onThai.map((x) => (
          <li key={x.animal} className={x.animal === animal ? 'mine' : undefined}>
            <strong>{name(x.animal)}</strong>
            {x.animal === animal && mine && <span className="shelf-tag small">{w.you}</span>}
            <span>{t(THAI_CLASH[x.kind].name)}</span>
            <span className="small muted">{THAI_CLASH[x.kind].term}</span>
          </li>
        ))}
      </ul>
    </section>,
    <section key="chinese" className="birth-list" aria-labelledby="chong-chinese">
      <h4 id="chong-chinese">{w.chineseList}</h4>
      <ul>
        {onChinese.map((x) => (
          <li key={x.animal} className={x.animal === animal ? 'mine' : undefined}>
            <strong>{name(x.animal)}</strong>
            {x.animal === animal && mine && <span className="shelf-tag small">{w.you}</span>}
            <span>{x.kinds.map((k) => t(CHINESE_CLASH[k].name)).join(' · ')}</span>
            <span className="small muted">{x.kinds.map((k) => CHINESE_CLASH[k].term).join(' ')}</span>
          </li>
        ))}
      </ul>
    </section>,
  ]
  // The list of the culture chosen in the header comes first (ROADMAP J16).
  if (lensCulture(getLensState().lens) === 'chinese') lists.reverse()

  const whatPeopleDo = (
    <>
      <p>{w.when(longDate(starts, lang), longDate(addDays(starts, 14), lang))}</p>
      <Fold title={w.steps} eager>
        <ol>
          {TEMPLE_STEPS.map((s) => (
            <li key={s.en}>{t(s)}</li>
          ))}
        </ol>
      </Fold>
      <Fold title={w.merit} eager>
        <Lines items={MERIT.map(t)} />
      </Fold>
      <h4>{w.temples}</h4>
      <div className="birth-places">
        {CHONG_TEMPLES.map((id) => (
          <PlaceButton key={id} id={id} go={go} />
        ))}
      </div>
      <p className="small muted">{w.redThread}</p>
    </>
  )

  return (
    <div className="shelf-page birth-page" data-ask data-ask-in={`${w.title} · ${w.summary(name(animal), words.year(year))}`}>
      {intro}
      {shelfSwitch}
      <AdjustRow className="shelf-adjust" title={words.adjust} summary={w.summary(name(animal), words.year(year))}>
        <div className="adjust-choices">
          <span className="small muted">{words.animalPick}</span>
          {person && (
            <button type="button" className={`person-chip${picked ? '' : ' active'}`} aria-pressed={!picked} onClick={() => setPicked(null)}>
              {words.mine(person.name)}
            </button>
          )}
          <AnimalButtons value={picked} onPick={setPicked} />
        </div>
      </AdjustRow>
      {yearSwitch}

      <section className={`card birth-answer ${thai ?? 'clear'}`} data-ask>
        <h3>{head}</h3>
        <p>{thai ? t(THAI_CLASH[thai].means) : chinese.length ? w.chineseOnly : w.none}</p>
        {chinese.length > 0 && (
          <>
            <p className="birth-lead">{w.chineseSays}</p>
            <ul>
              {chinese.map((k) => (
                <li key={k}>
                  {t(CHINESE_CLASH[k].name)}: {t(CHINESE_CLASH[k].means)} <span className="small muted">{CHINESE_CLASH[k].term}</span>
                </li>
              ))}
            </ul>
          </>
        )}
        {thai && !chinese.length && <p>{w.chineseNothing}</p>}
        <p className="small muted">{w.span(longDate(starts, lang), longDate(ends, lang), name(yearAnimal))}</p>
        {notes.map((n) => (
          <p key={n.text} className="shelf-notice small">
            {n.text}{' '}
            {n.other && (
              <button type="button" className="btn secondary birth-inline" onClick={() => setPicked(n.other!)}>
                {w.showAs(name(n.other))}
              </button>
            )}
          </p>
        ))}
        <AskAi title={head} people={mine ? undefined : []} />
      </section>

      {thai && (
        <Part title={w.careTitle} tone="care" ask={ask}>
          <Lines items={CARE.map(t)} />
        </Part>
      )}

      <Part title={w.listsTitle} ask={ask}>
        <p>{w.listsIntro}</p>
        <div className="birth-lists">{lists}</div>
        {onlyThai.length > 0 && <p>{w.onlyThai(names(onlyThai))}</p>}
        {onlyChinese.length > 0 && <p>{w.onlyChinese(names(onlyChinese))}</p>}
        <p>{w.grades({ animal: name(grades.animal), strongest: grades.strongest.map(yearText), next: grades.next.map(yearText), rest: grades.rest.map(yearText) })}</p>
        <p className="small muted">{w.thaiNote}</p>
      </Part>

      {/* Advice for a clash year only for someone who has one (ROADMAP J47); for anyone else it is folded, for going with family. */}
      {thai ? (
        <Part title={w.doTitle} ask={ask}>{whatPeopleDo}</Part>
      ) : (
        <Fold title={w.doForOthers}>
          <div className="shelf-part card" data-ask>
            {whatPeopleDo}
            <AskAi title={w.doForOthers} people={[]} />
          </div>
        </Fold>
      )}

      <Part title={w.friendsTitle(name(animal))} ask={ask}>
        <dl className="birth-friends">
          <div>
            <dt>{w.partner}</dt>
            <dd>{name(friends.partner)}</dd>
          </div>
          <div>
            <dt>{w.goodFriends}</dt>
            <dd>{names(friends.friends.map((f) => ({ animal: f })))}</dd>
          </div>
          <div>
            <dt>{w.across}</dt>
            <dd>{name(friends.across)}</dd>
          </div>
          <div>
            <dt>{w.friction}</dt>
            <dd>{name(friends.friction)}</dd>
          </div>
        </dl>
        <p className="small muted">{w.frictionNote}</p>
      </Part>

      <Part title={w.laterTitle} ask={ask}>
        <ul>
          {nextThaiClashes(animal, year).map((x) => (
            <li key={x.year}>
              {words.year(x.year)} ({words.animalYear(name(animalOfYear(x.year)))}): {t(THAI_CLASH[x.kind].name)}
            </li>
          ))}
        </ul>
      </Part>

      <Fold title={w.whichTitle} eager>
        <Lines items={[...w.which]} />
      </Fold>
      <HappyAges born={mine ? person : null} go={go} />
      <AskAi whole="page" title={w.title} people={mine ? undefined : []} />
      <Fold title={words.sources}>
        <Sources sources={CHONG_SOURCES} />
      </Fold>
    </div>
  )
}
