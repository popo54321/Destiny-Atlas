// The Readings page by subject (ROADMAP J37): love, work, money, health or family, answer first. With
// "Combine the arts" on (or one art chosen) one answer stands at the top; otherwise each art answers
// on its own. The sentences come from src/systems/subjects.ts, with each art's reasons behind "Why".
import { yearsFor } from '../../i18n/yearText.ts'
import { useEffect, useMemo, useState } from 'react'
import type { ChartResult } from '../../chart/engine/chart.ts'
import type { ArtId } from '../../arts/ids.ts'
import type { GdPerson } from '../../calendar/gooddays/person.ts'
import { purposeById } from '../../calendar/purposes.ts'
import { useNameEntry } from '../../arts/personData.ts'
import { andList } from '../../core/text/index.ts'
import { monthYear } from '../../i18n/dates.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { thaiList } from '../../i18n/thai.ts'
import { Fold } from '../../shared/answer/Fold.tsx'
import { EachOnItsOwn } from '../../shared/lens/LensSwitch.tsx'
import { useLens } from '../../shared/lens/lens.ts'
import { useTradition } from '../../shared/tradition.ts'
import { combineSubject, subjectHead, subjectMonths, subjectReader, SUBJECT_PURPOSE, SUBJECTS, type ArtSaid, type SubjectId, type SubjectMonths } from '../../systems/subjects.ts'
import { SUBJECT_WORDS, type SubjectWords } from '../../systems/subjectWords.ts'
import { systemText } from '../../systems/systems.ts'
import { themeStyle } from '../../systems/themes.ts'
import { filterYear, yearAhead, type YearAhead } from '../../yearahead/yearAhead.ts'
import { askGoodDays } from '../gooddays/handoff.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import './subjects.css'

export interface SubjectViewProps {
  chart: ChartResult
  person: GdPerson | null
  arts: readonly ArtId[]
  name?: string
  personId: string
  /** Back to the readings art by art. */
  onArts: () => void
}

export default function SubjectView({ chart, person, arts: given, name, personId, onArts }: SubjectViewProps) {
  const artKey = given.join(',')
  const arts = useMemo(() => artKey.split(',') as ArtId[], [artKey])
  const [lang] = useLang()
  const w = pick(SUBJECT_WORDS, lang)
  const [subject, setSubject] = useState<SubjectId>('love')
  const [today] = useState(() => new Date())
  const lens = useLens()
  const [own] = useTradition()
  const { birth = name, current, thai, y } = useNameEntry(personId)
  const read = useMemo(() => subjectReader(chart, { today, personId, names: { birth, current, thai, y } }, lang), [chart, today, personId, birth, current, thai, y, lang])
  const said = useMemo(() => read(subject, arts), [read, subject, arts])
  // One answer when the arts are combined, or when there is only one to ask.
  const alone = said.arts.length === 1
  const one = lens.combined || lens.arts.length === 1 || alone
  const ya = useMonths(person, arts, lang, own)
  const head = said.arts.length ? subjectHead(combineSubject(said.arts, own)) : null
  const names = (ids: ArtId[]) => {
    const list = ids.map((id) => systemText(id, lang).name)
    return lang === 'th' ? thaiList(list) : andList(list)
  }
  const needTime = said.silent.filter((s) => s.needsTime).map((s) => s.art)
  // An art with no answer of its own may still have a line to add; then it isn't called silent.
  const extra = (id: ArtId) => (said.arts.some((a) => a.art === id) ? null : said.also?.[id])
  const none = said.silent.filter((s) => !s.needsTime && !extra(s.art)).map((s) => s.art)
  const purpose = purposeById(SUBJECT_PURPOSE[subject])!
  const from = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`

  const answer = (
    <section className="card subject-answer" aria-live="polite" data-ask>
      <h2>{one || !said.arts.length ? w.name[subject] : w.page.when}</h2>
      {one && said.arts.length > 0 && (
        <>
          {(head || !alone) && <p className="subject-head">{head ? w.head[subject][head] : w.page.unrated}</p>}
          {!alone && head && (
            <p>
              <b>{w.page.toDo}:</b> {w.todo[subject][head === 'split' ? 'mixed' : head]}
            </p>
          )}
        </>
      )}
      {said.arts.length === 0 && !said.also && <p>{w.page.nothing}</p>}
      {one && said.arts.length > 0 && (
        <>
          <h3>{w.page.when}</h3>
          {ya ? <Months months={subjectMonths(ya, subject)} w={w} empty /> : <p className="muted">{w.page.working}</p>}
        </>
      )}
      <p className="subject-links" data-no-ask>
        <a className="btn secondary" href="#year">
          {w.page.year}
        </a>
        <a className="btn secondary" href="#gooddays" onClick={() => askGoodDays({ purpose: purpose.id, from, days: 30 })}>
          {subject === 'love' ? w.page.loveDays : w.page.days(pick(purpose, lang))}
        </a>
      </p>
      {subject === 'health' && <p className="small subject-doctor">{w.page.doctor}</p>}
      {one && said.arts.length > 0 && <AskAi title={w.name[subject]} />}
    </section>
  )

  return (
    <div className="subject-view" data-ask data-ask-in={w.name[subject]}>
      <div className="adjust-options subject-chips" role="group" aria-label={w.page.pick}>
        {SUBJECTS.map((s) => (
          <button key={s} type="button" className={`person-chip${s === subject ? ' active' : ''}`} aria-pressed={s === subject} onClick={() => setSubject(s)}>
            {w.name[s]}
          </button>
        ))}
      </div>

      {!one && <EachOnItsOwn lang={lang} />}

      {/* On their own, the arts answer first and the ways to find a time follow. */}
      {one && answer}

      {said.meet.length > 0 && (
        <Fold title={w.page.meet} startOpen={one} key={`meet-${subject}-${one}`}>
          <ul className="card subject-meet">
            {said.meet.map((m) => (
              <li key={m.text}>{m.text}</li>
            ))}
          </ul>
        </Fold>
      )}

      {said.arts.length > 1 && <h3>{w.page.each}</h3>}
      {said.arts.map((a) => (
        <ArtCard key={`${subject}-${a.art}`} said={a} w={w} also={said.also?.[a.art]} months={!one && ya ? subjectMonths(ya, subject, a.art) : null} />
      ))}
      {said.silent.map(({ art }) => {
        const lines = extra(art)
        return lines && <AlsoCard key={`${subject}-${art}-also`} art={art} lines={lines} />
      })}

      {!one && answer}
      {needTime.length > 0 && <p className="small muted">{w.page.needsTime(names(needTime), needTime.length === 1)}</p>}
      {none.length > 0 && <p className="small muted">{w.page.silent(names(none), none.length === 1)}</p>}
      {said.arts.length > 1 && <AskAi title={`${w.name[subject]}: ${w.page.each}`} />}
      <button type="button" className="btn secondary subject-full" onClick={onArts}>
        {w.page.fullReadings}
      </button>
    </div>
  )
}

/** The next twelve months, worked out just after the answer is on screen (about half a second of sums). */
function useMonths(person: GdPerson | null, arts: readonly ArtId[], lang: 'en' | 'th', own: Parameters<typeof yearAhead>[4]): YearAhead | null {
  const [full, setFull] = useState<{ key: unknown[]; ya: YearAhead } | null>(null)
  useEffect(() => {
    if (!person) return
    const id = setTimeout(() => {
      const now = new Date()
      setFull({ key: [person, lang, own], ya: yearsFor(yearAhead(person, { year: now.getFullYear(), month: now.getMonth() + 1 }, 12, lang, own), lang) })
    }, 30)
    return () => clearTimeout(id)
  }, [person, lang, own])
  const ya = full && full.key[0] === person && full.key[1] === lang && full.key[2] === own ? full.ya : null
  return useMemo(() => {
    if (!ya) return null
    const out = [...new Set(ya.months.flatMap((m) => m.arts.map((a) => a.art)))].filter((a) => !arts.includes(a))
    return filterYear(ya, out)
  }, [ya, arts])
}

function Months({ months, w, empty }: { months: SubjectMonths; w: SubjectWords; empty?: boolean }) {
  const [lang] = useLang()
  const list = (ms: SubjectMonths['better']) => ms.map((m) => monthYear(m.year, m.month, lang)).join(lang === 'th' ? ' · ' : ', ')
  if (!months.better.length && !months.careful.length) return empty ? <p className="muted">{months.rated ? w.page.noMonths : w.page.noRatings}</p> : null
  return (
    <ul className="subject-months">
      {months.better.length > 0 && (
        <li>
          <b>{w.page.better}:</b> {list(months.better)}
        </li>
      )}
      {months.careful.length > 0 && (
        <li>
          <b>{w.page.careful}:</b> {list(months.careful)}
        </li>
      )}
    </ul>
  )
}

/** An art with no answer on the subject, only a line or two beside it. */
function AlsoCard({ art, lines }: { art: ArtId; lines: string[] }) {
  const [lang] = useLang()
  const name = systemText(art, lang).name
  return (
    <article className="card art-theme subject-art" data-art={art} style={themeStyle(art)} data-ask>
      <h4>{name}</h4>
      <p>{lines.join(' ')}</p>
      <AskAi title={name} />
    </article>
  )
}

function ArtCard({ said: words, w, also, months }: { said: ArtSaid; w: SubjectWords; also?: string[]; months: SubjectMonths | null }) {
  const [lang] = useLang()
  const said = yearsFor(words, lang)
  return (
    <article className="card art-theme subject-art" data-art={said.art} style={themeStyle(said.art)} data-ask>
      <h4>
        {said.name}
        {said.ease && <span className={`subject-ease ease-${said.ease}`}>{w.ease[said.ease]}</span>}
      </h4>
      <p>{said.say.join(' ')}</p>
      {also && <p>{also.join(' ')}</p>}
      {said.todo && (
        <p>
          <b>{w.page.toDo}:</b> {said.todo}
        </p>
      )}
      {months && <Months months={months} w={w} />}
      <Fold title={w.page.why(said.name)} className="subject-why" eager>
        <p className="native">{said.term}</p>
        <ul>
          {said.why.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </Fold>
      <AskAi title={said.name} />
    </article>
  )
}
