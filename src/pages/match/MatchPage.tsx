// The Compatibility page: two saved people compared in every art, for a couple, work, friends or family.
import { useLens } from '../../shared/lens/lens.ts'
import NoSlot from '../../shared/lens/NoSlot.tsx'
import { noneHas } from '../../arts/registry.ts'
import { EachOnItsOwn } from '../../shared/lens/LensSwitch.tsx'
import { useMemo, useState } from 'react'
import '../../calendar/calendar.css'
import './match.css'
import { isUnfilled, personLabel, type Person } from '../../people/people.ts'
import PersonSelect from '../../people/PersonSelect.tsx'
import { personFor, usePersonChart, type PersonView } from '../../people/usePerson.ts'
import { useNameEntry } from '../../arts/personData.ts'
import CopyText from '../../systems/CopyText.tsx'
import { pick, useLang, type Lang } from '../../i18n/lang.ts'
import { compare, countedArts, matchText, type Match } from '../../match/match.ts'
import { adviceText, matchAdvice } from '../../match/advice.ts'
import { tipsTold } from '../../match/card.ts'
import { todayIso } from '../../core/time/index.ts'
import { askGoodDays } from '../gooddays/handoff.ts'
import { MATCH_WORDS } from '../../match/words.ts'
import { isPurpose, PURPOSES, type MatchPerson, type Purpose } from '../../match/types.ts'
import { KEYS, readJson, writeJson } from '../../core/store/index.ts'
import { MATCH_PAGE_WORDS as W } from './words.ts'
import { useTradition } from '../../shared/tradition.ts'
import { AdjustRow } from '../../shared/answer/AdjustRow.tsx'
import { cardPerson } from '../../shared/picture/cardPerson.ts'
import { SharePicture } from '../../shared/picture/SharePicture.tsx'
import { BirthYearsPicker } from './BirthYears.tsx'
import { AnswerCard, WhyBlock } from './Answer.tsx'
import { ArtCard } from './ArtCard.tsx'
import { matchCard } from './shareCard.ts'
import { Fold } from '../../shared/answer/Fold.tsx'

type DayLink = { purpose: string; days: number; label: 'findWedding' | 'findMove' | 'findSign' | 'findOpen' | 'findStart' | 'findTrip' }
const TRIP: DayLink[] = [{ purpose: 'travel', days: 60, label: 'findTrip' }]
const DAYS_FOR: Record<Purpose, DayLink[]> = {
  love: [
    { purpose: 'wedding', days: 120, label: 'findWedding' },
    { purpose: 'move', days: 60, label: 'findMove' },
  ],
  business: [
    { purpose: 'contract', days: 60, label: 'findSign' },
    { purpose: 'business', days: 60, label: 'findOpen' },
  ],
  coworker: [{ purpose: 'project', days: 60, label: 'findStart' }],
  friend: TRIP,
  parent: TRIP,
  siblings: TRIP,
}

interface Saved {
  b?: string
  purpose?: Purpose
}
const loadSaved = (): Saved => readJson<Saved | null>(KEYS.match, null) ?? {}

function toMatchPerson(v: PersonView | null | undefined, names: MatchPerson['names']): MatchPerson | null {
  return v ? { ...v.views, names } : null
}

/** The answer in a sentence or two. With one art chosen: its own words and score, with no count of arts (ROADMAP J22). */
function summaryOf(m: Match, lang: Lang): string {
  const ui = pick(W, lang)
  // Arts whose answer is shown and not counted say so in their own cards.
  const counted = countedArts(m)
  const solo = m.arts.length === 1 ? m.arts[0] : counted.length === 1 ? counted[0] : null
  if (solo?.tie) return `${solo.headline}${lang === 'th' ? '' : '.'} ${solo.tieLine ?? ui.oneArtTie(solo.name)}`
  // Nothing here is counted: each art's own line, with no count and no average.
  if (!counted.length && m.arts.length) return m.arts.map((x) => `${x.name}: ${x.headline}`).join(' · ')
  return solo
    ? `${MATCH_WORDS[lang].headline[solo.tone][m.purpose]}${lang === 'th' ? '' : '.'} ${ui.oneArtGives(solo.name, solo.score)}`
    : `${ui.overall[m.tone][m.purpose]} ${ui.ofArtsSayGood(m.good, counted.length, m.hard, m.score)}`
}

/** Links to Good days with this pair already chosen: the days the two of them would look for, by bond. */
function FindDays({ purpose, withId, lang }: { purpose: Purpose; withId: string; lang: Lang }) {
  const ui = pick(W, lang)
  const from = todayIso()
  return (
    <div className="btn-row mt-days" data-no-ask>
      {DAYS_FOR[purpose].map((d) => (
        <a key={d.purpose} className="btn secondary" href="#gooddays" onClick={() => askGoodDays({ purpose: d.purpose, from, days: d.days, with: withId })}>
          {ui[d.label]}
        </a>
      ))}
    </div>
  )
}

/** What is missing, and a button to the birth details. */
function NeedsDetails({ text, button }: { text: string; button: string }) {
  return (
    <div className="card">
      <p>{text}</p>
      <a className="btn mt-link" href="#people">
        {button}
      </a>
    </div>
  )
}

export default function MatchPage() {
  const [lang] = useLang()
  const ui = pick(W, lang)
  const who = usePersonChart()
  const s = who.people
  const [own] = useTradition()
  const lens = useLens()
  const [saved, setSaved] = useState<Saved>(loadSaved)
  const update = (x: Saved) => {
    const next = { ...saved, ...x }
    setSaved(next)
    writeJson(KEYS.match, next) // storage full or blocked: skipped
  }
  const people = s.people
  const pa: Person | undefined = who.person
  const pb = people.find((p) => p.id === saved.b && p.id !== pa?.id) ?? people.find((p) => p.id !== pa?.id)
  const purpose: Purpose = isPurpose(saved.purpose) ? saved.purpose : 'love'
  const namesA = useNameEntry(pa?.id)
  const namesB = useNameEntry(pb?.id)
  const nA = JSON.stringify(namesA)
  const nB = JSON.stringify(namesB)
  // The first person comes from the header; the second is worked out the same way.
  const whoB = useMemo(() => (pb ? personFor(s, pb, lang) : null), [s, pb, lang])
  const result = useMemo(() => {
    const a = toMatchPerson(who.view, JSON.parse(nA))
    const b = toMatchPerson(whoB?.view, JSON.parse(nB))
    if (!a || !b) return null
    const m = compare(a, b, purpose, undefined, lang, own, lens.arts)
    // The text for an AI chat stays English, whatever the page shows, down to "Person 1" for someone with no name.
    const inEnglish = (x: MatchPerson, v: PersonView): MatchPerson => ({ ...x, name: personLabel(v.person, v.index, 'en') })
    const [aEn, bEn] = [inEnglish(a, who.view!), inEnglish(b, whoB!.view!)]
    const en = lang === 'en' ? m : compare(aEn, bEn, purpose, undefined, 'en', own, lens.arts)
    return { a, b, m, v: matchAdvice(m, a, b, lang), textEn: matchText(en, aEn, bEn, adviceText(matchAdvice(en, aEn, bEn, 'en'))) }
  }, [who.view, whoB, purpose, nA, nB, lang, own, lens.arts])
  const one = !!result && (lens.combined || result.m.arts.length === 1)
  const summary = one ? summaryOf(result.m, lang) : null
  // Each topic's advice is given once: in the summary when the arts are read together, otherwise in the first card that raises it.
  const told = result ? tipsTold(result.m.arts, one && result.m.arts.length > 1 ? result.v.watch.map((x) => x.topic) : []) : []

  return (
    <div className="calendar match-page">
      <h2>
        {ui.compatibility} <span className="muted">合婚</span>
      </h2>
      <p className="small muted">
        {ui.twoSavedPeopleCompared}
      </p>
      {people.length < 2 || !pa || !pb ? (
        <>
          <NeedsDetails text={!pa || isUnfilled(pa) ? ui.addTwoPeople : ui.compatibilityNeedsTwoPeople} button={ui.addAPerson} />
          {lens.has('thai') && <BirthYearsPicker lang={lang} />}
        </>
      ) : noneHas(lens.arts, 'match') ? (
        <NoSlot arts={lens.arts} slot="match" lang={lang} />
      ) : (
        <>
          <AdjustRow
            className="mt-adjust"
            title={ui.adjustTitle}
            summary={
              <>
                <b>{ui.pair(personLabel(pa, people.indexOf(pa), lang), personLabel(pb, people.indexOf(pb), lang))}</b> · {ui.purpose[purpose]}
              </>
            }
          >
            <p className="small">
              {ui.firstPerson} <b>{personLabel(pa, people.indexOf(pa), lang)}</b> <span className="muted">{ui.changeAtTheTop}</span>
            </p>
            <label>
              {ui.secondPerson} <PersonSelect value={pb.id} onChange={(b) => update({ b })} lang={lang} exclude={pa.id} showDate />
            </label>
            <label>
              {ui.matchFor}
              <select value={purpose} onChange={(e) => update({ purpose: e.target.value as Purpose })}>
                {PURPOSES.map((p) => (
                  <option key={p} value={p}>
                    {ui.purpose[p]}
                  </option>
                ))}
              </select>
            </label>
          </AdjustRow>
          {!result ? (
            <NeedsDetails text={ui.oneOfThesePeople} button={ui.toBirthDetails} />
          ) : (
            <>
              {result.m.arts.length > 1 && !lens.combined && <EachOnItsOwn lang={lang} />}
              <div data-ask data-ask-in={`${ui.pair(result.a.name, result.b.name)} · ${ui.purpose[purpose]}`}>
                <AnswerCard m={result.m} v={result.v} a={result.a.name} b={result.b.name} lang={lang} summary={summary} people={[pa, pb]} />
                <SharePicture
                  name="holy-moo-match"
                  card={() => matchCard(result.m, summary, lang)}
                  people={[pa, pb].map((p) => cardPerson(p, people.indexOf(p), lang))}
                  titled={([a, b]) => ui.pair(a, b)}
                />
                <FindDays purpose={purpose} withId={pb.id} lang={lang} />
                <Fold main eager className="mt-why" title={ui.why} note={ui.whyMore} openTitle={ui.hideWhy}>
                  <WhyBlock m={result.m} v={result.v} lang={lang} one={one} />
                  {result.m.arts.map((x, k) => (
                    <ArtCard key={x.art} m={x} purpose={purpose} lang={lang} tipAbove={told[k]} people={[pa, pb]} />
                  ))}
                  <CopyText text={result.textEn} label={ui.copyTheComparison} />
                </Fold>
              </div>
              <details className="small muted mt-how">
                <summary>{ui.howTheScoresWork}</summary>
                <ul>
                  <li>{ui.scoreHelp}</li>
                  {result.m.arts.filter((x) => x.tie).map((x) => (
                    <li key={x.art}>{ui.oneArtTie(x.name)}</li>
                  ))}
                  <li>{ui.inEachArtS}</li>
                  <li>
                    {ui.theHinduScoreAdds}{' '}
                    <span className="muted">{ui.ashtakootaOnDrikPanchang}</span>
                  </li>
                  <li>{ui.overallHelp}</li>
                  <li>{ui.ziweiNeedsTime}</li>
                  <li>{ui.forTwoMenTwo}</li>
                </ul>
              </details>
            </>
          )}
        </>
      )}
    </div>
  )
}
