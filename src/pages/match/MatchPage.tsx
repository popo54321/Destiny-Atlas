// The Compatibility page: two saved people compared in every art, for a couple, work, friends or family.
import { useLens } from '../../shared/lens/lens.ts'
import NoSlot from '../../shared/lens/NoSlot.tsx'
import { ARTS, noneHas } from '../../arts/registry.ts'
import { comparedFor } from '../../match/names.ts'
import { EachOnItsOwn } from '../../shared/lens/LensSwitch.tsx'
import { useMemo, useState } from 'react'
import '../../calendar/calendar.css'
import './match.css'
import { isUnfilled, personLabel, type Person } from '../../people/people.ts'
import PersonSelect from '../../people/PersonSelect.tsx'
import { personFor, usePersonChart, type PersonView } from '../../people/usePerson.ts'
import { useNameEntry } from '../../arts/personData.ts'
import { usePageArt } from '../../systems/pageTheme.ts'
import CopyText from '../../systems/CopyText.tsx'
import { tr, useLang, type Lang, pick } from '../../i18n/lang.ts'
import { thaiList } from '../../i18n/thai.ts'
import { compare, countedArts, MATCH_ROWS, matchText, type Match } from '../../match/match.ts'
import { adviceText, matchAdvice, type Advice } from '../../match/advice.ts'
import { artCard, tipsTold } from '../../match/card.ts'
import { today } from '../../calendar/gooddays/choices.ts'
import { askGoodDays } from '../gooddays/handoff.ts'
import { ADVICE_WORDS } from '../../match/advice.words.ts'
import { MATCH_PLAIN } from '../../match/plainView.ts'
import { MATCH_WORDS } from '../../match/words.ts'
import { bondOf, isPurpose, PURPOSES, type ArtMatch, type MatchNow, type MatchPerson, type MatchPoint, type MatchTone, type Purpose, type Topic } from '../../match/types.ts'
import { KEYS, readJson, writeJson } from '../../core/store/index.ts'
import { MATCH_TONE_WORD } from '../../core/tone/index.ts'
import { MATCH_PAGE_WORDS as W } from './words.ts'
import { AGREE_WORDS } from '../../core/agree/index.ts'
import { AgreeRows } from '../../shared/agree/AgreeBlock.tsx'
import { matchRows } from '../../shared/agree/rows.ts'
import { useTradition } from '../../shared/tradition.ts'
import { AdjustRow } from '../../shared/answer/AdjustRow.tsx'
import { cardPerson } from '../../shared/picture/cardPerson.ts'
import { SharePicture } from '../../shared/picture/SharePicture.tsx'
import { BirthYearsPart, BirthYearsPicker } from './BirthYears.tsx'
import { TwoLives } from './TwoLives.tsx'
import { matchCard } from './shareCard.ts'
import { Fold } from '../../shared/answer/Fold.tsx'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { Native } from '../../shared/Native.tsx'

const PURPOSE_LABEL: Record<Purpose, { en: string; th: string }> = {
  love: { en: W.en.partnerOrMarriage, th: W.th.partnerOrMarriage },
  business: { en: W.en.businessPartners, th: W.th.businessPartners },
  coworker: { en: W.en.coworkerOrBoss, th: W.th.coworkerOrBoss },
  friend: { en: W.en.friends, th: W.th.friends },
  parent: { en: W.en.parentAndChild, th: W.th.parentAndChild },
  siblings: { en: W.en.brothersAndSisters, th: W.th.brothersAndSisters },
}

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
  a?: string
  b?: string
  purpose?: Purpose
}
const loadSaved = (): Saved => {
  return readJson<Saved | null>(KEYS.match, {}) ?? {}
}

const OVERALL: Record<MatchTone, Record<Purpose, { en: string; th: string }>> = {
  good: {
    love: { en: W.en.goodLove, th: W.th.goodLove },
    business: { en: W.en.goodBusiness, th: W.th.goodBusiness },
    coworker: { en: W.en.goodCoworker, th: W.th.goodCoworker },
    friend: { en: W.en.goodFriend, th: W.th.goodFriend },
    parent: { en: W.en.goodParent, th: W.th.goodParent },
    siblings: { en: W.en.goodSiblings, th: W.th.goodSiblings },
  },
  mixed: {
    love: { en: W.en.mixedLove, th: W.th.mixedLove },
    business: { en: W.en.mixedBusiness, th: W.th.mixedBusiness },
    coworker: { en: W.en.mixedCoworker, th: W.th.mixedCoworker },
    friend: { en: W.en.mixedFriend, th: W.th.mixedFriend },
    parent: { en: W.en.mixedParent, th: W.th.mixedParent },
    siblings: { en: W.en.mixedSiblings, th: W.th.mixedSiblings },
  },
  hard: {
    love: { en: W.en.hardLove, th: W.th.hardLove },
    business: { en: W.en.hardBusiness, th: W.th.hardBusiness },
    coworker: { en: W.en.hardCoworker, th: W.th.hardCoworker },
    friend: { en: W.en.hardFriend, th: W.th.hardFriend },
    parent: { en: W.en.hardParent, th: W.th.hardParent },
    siblings: { en: W.en.hardSiblings, th: W.th.hardSiblings },
  },
}

function toMatchPerson(v: PersonView | null | undefined, names: MatchPerson['names']): MatchPerson | null {
  return v ? { ...v.views, names } : null
}

/** Points of one kind, in everyday words, with the art's own term small under each. */
function Points({ points, lang }: { points: MatchPoint[]; lang: Lang }) {
  const ui = pick(W, lang)
  const mark = (p: MatchPoint) => (p.tone === 'good' ? ui.helps : p.tone === 'hard' ? ui.strains : ui.note)
  return (
    <ul className="mt-points">
      {points.map((p, k) => (
        <li key={k} className={p.tone}>
          <span className="mt-mark" aria-label={mark(p)} data-ask-say={`${mark(p)}:`}>
            {p.tone === 'good' ? '+' : p.tone === 'hard' ? '−' : '·'}
          </span>
          <span className="small">
            {p.plain ?? p.text}
            {p.term && <span className="muted mt-term">{p.term}</span>}
          </span>
        </li>
      ))}
    </ul>
  )
}

/**
 * One art: what goes well and how to use it, where the two will rub and what to do, then what is
 * good to know (ROADMAP J38). `tipAbove` holds the topics whose advice an earlier card already gave.
 */
function ArtCard({ m, purpose, lang, tipAbove, people }: { m: ArtMatch; purpose: Purpose; lang: Lang; tipAbove: ReadonlySet<Topic>; people: readonly Person[] }) {
  const c = artCard(m)
  const aw = ADVICE_WORDS[lang === 'th' ? 'th' : 'en']
  const pw = MATCH_PLAIN[lang === 'th' ? 'th' : 'en']
  const ui = pick(W, lang)
  // Everyday words first: the usual verdict for this bond, and what the art looks at. The art's own
  // headline (the Hindu "15 of 36 gunas") and method follow in small grey type and under Details.
  // An art that names a kind of tie (Sukuyō) leads with it and has no score.
  const head = m.tie ? m.headline : MATCH_WORDS[lang === 'th' ? 'th' : 'en'].headline[m.tone][purpose]
  const bond = bondOf(purpose)
  const names = ARTS[m.art].match!.names
  return (
    <div className={`card mt-art mt-${m.tone}`} data-ask>
      <h3>
        {m.name} <Native of={m.native} name={m.name} className="muted" /> {!m.noMark && <span className={`mt-tone ${m.tone}`}>{tr(MATCH_TONE_WORD[m.tone], lang)}</span>}
        {!m.tie && <span className="mt-score small muted"> {ui.of100(m.score)}</span>}
      </h3>
      <p className="mt-headline">
        <b>
          {head}
          {lang === 'th' ? '' : '.'}
        </b>
        {head !== m.headline && <span className="small muted"> {lang === 'th' ? m.headline : `${m.headline}.`}</span>} <span className="small muted mt-looks">{pw.looksAt(tr(comparedFor(names, bond).looksAt, lang))}</span>
      </p>
      {(!m.noMark || c.goes.length > 0) && <section>
        <h4 className="mt-sub">{ui.goesWell}</h4>
        {c.goes.length ? <Points points={c.goes} lang={lang} /> : <p className="small">{ui.nothingGoes}</p>}
        {c.use && (
          <p className="small mt-tip">
            <b>{aw.useHead}</b> {aw.use[c.use][bond]}
          </p>
        )}
      </section>}
      {(!m.noMark || c.rubs.length > 0) && <section>
        <h4 className="mt-sub">{ui.whereYouRub}</h4>
        {c.rubs.length === 0 && <p className="small">{ui.nothingRubs}</p>}
        {c.rubs.map((r) => (
          <div key={r.topic ?? 'other'} className="mt-rub">
            {r.topic && <p className="small mt-rub-title">{aw.topic[r.topic]}</p>}
            <Points points={r.points} lang={lang} />
            {r.topic && (
              <p className="small mt-tip">
                <b>{aw.whatToDo}</b> {/* Copied on its own, the card has no "above" to point to. */}
                <span data-ask-say={aw.tip[r.topic][bond]}>{tipAbove.has(r.topic) ? ui.tipAbove(aw.topic[r.topic]) : aw.tip[r.topic][bond]}</span>
              </p>
            )}
          </div>
        ))}
      </section>}
      {m.years && <BirthYearsPart y={m.years} />}
      {m.now && <NowPart now={m.now} />}
      {m.lives && <TwoLives v={m.lives} />}
      {c.notes.length > 0 && (
        <section>
          <h4 className="mt-sub">{ui.goodToKnow}</h4>
          <Points points={c.notes} lang={lang} />
        </section>
      )}
      <details className="small muted mt-tech">
        <summary>{pw.details(m.name)}</summary>
        <p>{pw.compared(m.method)}</p>
        <ul>
          {m.points.map((p, k) => (
            <li key={k}>{p.text}</li>
          ))}
        </ul>
      </details>
      <AskAi title={m.name} people={people} />
    </div>
  )
}

const TONE_CLASS = { favourable: 'good', mixed: 'mixed', challenging: 'hard' } as const
/** What the year, or the years ahead, hold for the two of them, in the art's own card (Nine Star Ki, ROADMAP J91; Bazi, J83). */
function NowPart({ now }: { now: MatchNow }) {
  return (
    <section>
      <h4 className="mt-sub">{now.title}</h4>
      {now.first && <p className="small">{now.first}</p>}
      {now.parts.map((p) => (
        <div key={p.head} className="mt-now">
          <b className="small">{p.head}</b>
          {p.lines.map((t) => (
            <p key={t} className="small">
              {t}
            </p>
          ))}
        </div>
      ))}
      {now.table && (
        <details className="small mt-tech">
          <summary>{now.table.title}</summary>
          <table className="table mt-years-two">
            <thead>
              <tr>
                {now.table.head.map((h, i) => (
                  <th key={i} scope="col">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {now.table.rows.map((r) => (
                <tr key={r.year}>
                  <th scope="row">{r.year}</th>
                  {r.marks.map((x, i) => (
                    <td key={i}>
                      <span className={`mt-tone ${TONE_CLASS[x.tone]}`}>{x.text}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      )}
      <p className="small muted">
        {now.basis} ({now.term})
      </p>
    </section>
  )
}

function AdviceBlock({ v, lang, full }: { v: Advice; lang: Lang; full: boolean }) {
  const w = ADVICE_WORDS[lang === 'th' ? 'th' : 'en']
  const roles = v.roles.flatMap((r) => r.roles.map((x) => ({ name: r.name, ...x })))
  return (
    <>
      {full && v.works.length > 0 && (
        <>
          <p className="mt-sub">{w.works}</p>
          <ul className="small">
            {v.works.map((p, k) => (
              <li key={k}>
                <b>{p.art}:</b> {p.plain ?? p.text}
              </li>
            ))}
          </ul>
        </>
      )}
      {full && v.watch.length > 0 && (
        <>
          <p className="mt-sub">{w.watch}</p>
          <ul className="small mt-watch">
            {v.watch.map((x) => (
              <li key={x.topic}>
                <b>{x.title}</b> <span className="muted">({x.arts.join(', ')})</span>
                <span className="mt-tip">
                  <b>{w.whatToDo}</b> {x.tip}
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
      {(roles.length > 0 || v.roleNotes.length > 0) && (
        <>
          <p className="mt-sub">{w.roles}</p>
          <ul className="small">
            {roles.map((x, k) => (
              <li key={k}>
                <b>{x.name}</b> {x.text} <span className="muted">({x.arts.join(', ')})</span>
              </li>
            ))}
            {v.roleNotes.map((n, k) => (
              <li key={`n${k}`}>{n}</li>
            ))}
          </ul>
        </>
      )}
    </>
  )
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
    ? `${MATCH_WORDS[lang === 'th' ? 'th' : 'en'].headline[solo.tone][m.purpose]}${lang === 'th' ? '' : '.'} ${ui.oneArtGives(solo.name, solo.score)}`
    : `${tr(OVERALL[m.tone][m.purpose], lang)} ${ui.ofArtsSayGood(m.good, counted.length, m.hard ? `, ${m.hard} ${m.hard === 1 ? 'says' : 'say'} it needs care` : '', m.score, m.hard ? ` บอกว่าต้องระวัง ${m.hard} ศาสตร์` : '')}`
}

/** The answer card: the overall verdict (when there is one answer), each art's score and the first thing to do. */
function AnswerCard({ m, v, a, b, lang, one, people }: { m: Match; v: Advice; a: string; b: string; lang: Lang; one: boolean; people: readonly Person[] }) {
  const ui = pick(W, lang)
  const aw = ADVICE_WORDS[lang === 'th' ? 'th' : 'en']
  const first = v.watch[0]
  return (
    <div className={`card mt-summary${one ? ` mt-${m.tone}` : ''}`}>
      <h3>
        {ui.and(a, b)} {one && countedArts(m).some((x) => !x.noMark) && <span className={`mt-tone ${m.tone}`}>{tr(MATCH_TONE_WORD[m.tone], lang)}</span>}
      </h3>
      {one && <p>{summaryOf(m, lang)}</p>}
      <div className="mt-bars" aria-label={ui.scoreInEachArt}>
        {m.arts.map((x) => (
          <div key={x.art} className="mt-bar-row" data-ask-as="line">
            <span className="small">{x.name}</span>
            {x.tie ? (
              <span className="small mt-tie">{x.tie}</span>
            ) : (
              <>
                <span className="mt-bar">
                  <span className={`mt-fill ${x.tone}`} style={{ width: `${x.score}%` }} />
                </span>
                <span className="small mt-num">{x.score}</span>
              </>
            )}
          </div>
        ))}
      </div>
      {m.arts.some((x) => !x.tie) && <p className="small muted">{ui.scoreScale}</p>}
      {/* An art's standing words, after the results they are about. */}
      {m.arts.filter((x) => x.always?.length).map((x) => (
        <p key={x.art} className="small">
          <b>{x.name}:</b> {x.always!.join(' ')}
        </p>
      ))}
      {first && (
        <p className="small mt-first">
          <b>
            {aw.watch}: {first.title}
          </b> <span className="muted">({first.arts.join(', ')})</span>
          <span className="mt-tip">
            <b>{aw.whatToDo}</b> {first.tip}
          </span>
        </p>
      )}
      {/* The whole comparison, with each art's card. */}
      <AskAi whole="all" title={ui.compatibility} people={people} />
    </div>
  )
}

/** Under "Why?": where the arts agree (combined), what works, what to watch, the roles and what was left out. */
function WhyBlock({ m, v, lang, one }: { m: Match; v: Advice; lang: Lang; one: boolean }) {
  const rows = matchRows(m.together, MATCH_ROWS, lang)
  // Read together, the arts' points are drawn up here once. One art, or each art on its own, says them in its card.
  const together = one && m.arts.length > 1
  if (!together && !v.roleNotes.length && !v.roles.some((r) => r.roles.length) && !m.skipped.length) return null
  return (
    <div className="card mt-why-card">
      {together && <AgreeRows rows={rows} lang={lang} follow={false} note={rows.some((r) => r.result.verdict === 'split') ? <p className="small agree-split-note">{pick(AGREE_WORDS, lang).matchSplit}</p> : null} />}
      <AdviceBlock v={v} lang={lang} full={together} />
      {m.skipped.length > 0 && (
        <p className="small muted">
          {lang === 'th' ? `ไม่ได้นำมาคิด: ${thaiList(m.skipped.map((s) => `${s.name} (${s.why})`))}` : `Left out: ${m.skipped.map((s) => `${s.name} (${s.why})`).join('; ')}.`}
        </p>
      )}
    </div>
  )
}

/** Links to Good days with this pair already chosen: the days the two of them would look for, by bond. */
function FindDays({ purpose, withId, lang }: { purpose: Purpose; withId: string; lang: Lang }) {
  const ui = pick(W, lang)
  const from = today()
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
  usePageArt(null)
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
                <b>{ui.pair(personLabel(pa, people.indexOf(pa), lang), personLabel(pb, people.indexOf(pb), lang))}</b> · {tr(PURPOSE_LABEL[purpose], lang)}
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
                    {tr(PURPOSE_LABEL[p], lang)}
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
              <div data-ask data-ask-in={`${ui.pair(result.a.name, result.b.name)} · ${tr(PURPOSE_LABEL[purpose], lang)}`}>
                <AnswerCard m={result.m} v={result.v} a={result.a.name} b={result.b.name} lang={lang} one={one} people={[pa, pb]} />
                <SharePicture
                  name="holy-moo-match"
                  card={() => matchCard(result.m, PURPOSE_LABEL[purpose], one ? summaryOf(result.m, lang) : null, lang)}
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
