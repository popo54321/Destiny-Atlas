// "Your day" on the home page (ROADMAP J30): today for the person in the header, in one card for
// someone who knows nothing about the arts. How today is, the best hours, one thing to do, one to
// leave for another day, and the lucky colour, direction and number. The answer is the Today
// page's own (dayAnswer.ts), so the two can never disagree, and it follows "What to see" and
// "Combine the arts". The arts are read after the page has drawn, a little at a time.
import { useEffect, useState, type ReactNode } from 'react'
import type { Grade } from '../../calendar/gooddays/types.ts'
import { AGREE_WORDS } from '../../core/agree/index.ts'
import { directionWord } from '../../core/almanac/almanac.ts'
import { KEYS, readJson, writeJson } from '../../core/store/index.ts'
import { useWords } from '../../core/text/t.ts'
import { GRADE_WORD } from '../../core/tone/index.ts'
import { pick, tr, useLang } from '../../i18n/lang.ts'
import { thaiList } from '../../i18n/thai.ts'
import type { ArtId } from '../../arts/types.ts'
import { usePerson } from '../../people/usePerson.ts'
import { noneHas } from '../../arts/registry.ts'
import NoSlot from '../../shared/lens/NoSlot.tsx'
import { useFollowed } from '../../shared/lens/customs.ts'
import { useLens } from '../../shared/lens/lens.ts'
import { useTradition } from '../../shared/tradition.ts'
import { useInSteps } from '../../shared/useInSteps.ts'
import { LuckList } from '../../lucky/LuckView.tsx'
import { tableCard } from '../../lucky/tableCard.ts'
import { LUCK_VIEW_WORDS } from '../../lucky/viewWords.ts'
import { SharePicture } from '../../shared/picture/SharePicture.tsx'
import '../../lucky/lucky.css'
import { answerOfOne, dayAnswer, dayAnswerWork, placeOfSaved, type DayAsk } from './dayAnswer.ts'
import { artShown, dayActs, dayHours, dayLucky, luckOrder, type Act } from './dayCard.ts'
import { artName, load } from './dayParts.ts'
import { dayWord, hm, noViewLine } from '../../calendar/gooddays/types.ts'
import { dailyOf } from './daily.ts'
import { DAILY_WORDS } from './dailyWords.ts'
import DayOwn from './DayOwn.tsx'
import DayTabs, { type DayView } from './DayTabs.tsx'
import WeekView from './WeekView.tsx'
import NextGoodDay from './NextGoodDay.tsx'
import NextHours from './NextHours.tsx'
import { SetOutLine } from './SetOut.tsx'
import { SET_OUT_WORDS } from './setOutWords.ts'
import { artDayLine } from './plainToday.ts'
import { addDays, isoOf, todayAt } from '../../core/time/index.ts'
import { hasPurpose } from '../../core/agree/index.ts'
import { sayOn, type When } from '../../i18n/thatDay.ts'
import { useClock } from './useClock.ts'
import { TODAY_PAGE_WORDS } from './words.ts'
import { YOUR_DAY_WORDS } from './yourDayWords.ts'
import './yourday.css'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { longDate } from '../../i18n/dates.ts'

const GRADES: readonly Grade[] = ['Excellent', 'Good', 'Fair', 'Avoid']

function Row({ icon, label, children, cls }: { icon: string; label: string; children: ReactNode; cls?: string }) {
  return (
    <div className={`yd-row${cls ? ` ${cls}` : ''}`}>
      <dt>
        <span aria-hidden="true">{icon}</span> {label}
      </dt>
      <dd>{children}</dd>
    </div>
  )
}

/** A stretch's end, empty for midnight. */
const until = (m: number) => (m >= 1440 ? '' : hm(m))

/** Today's festival or holy day, for the cultures in the choice; its data loads after the card. */
function HolyToday({ iso, when, lens }: { iso: string; when: When; lens: DayAsk['lens']['lens'] }) {
  const w = useWords(YOUR_DAY_WORDS)
  const followed = useFollowed()
  const [on, setOn] = useState<{ festivals: { id: string; name: { en: string; th?: string } }[]; wanPhra: boolean } | null>(null)
  useEffect(() => {
    let live = true
    const [year, month, day] = iso.split('-').map(Number)
    import('./holyToday.ts').then((m) => m.holyTodayWhenReady({ year, month, day }, lens)).then(
      (is) => live && setOn(is),
      () => {}, // offline before it was ever loaded: the card does without it
    )
    return () => {
      live = false
    }
  }, [iso, lens, followed])
  if (!on || (!on.festivals.length && !on.wanPhra)) return null
  return (
    <Row icon="🪷" label={sayOn(when, w.todayIs)}>
      {on.festivals.map((f) => (
        <a key={f.id} href="#festivals" className="yd-link">
          {tr(f.name)}
        </a>
      ))}
      {on.wanPhra && <span className="yd-line">{w.wanPhra}</span>}
    </Row>
  )
}

/** From this hour of the reader's own clock, today's card also shows tomorrow's colours. */
const EVENING = 18

/** Today, tomorrow or the week (ROADMAP J75). */
export default function YourDay({ onView }: { /** Which of the three is open, for the heading over the card. */ onView?: (view: DayView) => void }) {
  const [view, setDay] = useState<DayView>('today')
  const setView = (v: DayView) => {
    setDay(v)
    onView?.(v)
  }
  const who = usePerson()
  const [lang] = useLang()
  const lens = useLens()
  const [own] = useTradition()
  const clock = useClock()
  // Today's own choices (what for, whose hours, arts switched off): read once, as nothing on Home changes them.
  const [saved] = useState(load)
  const [homeArt, setHomeArt] = useState(() => readJson<ArtId | null>(KEYS.homeArt, null))
  const now = todayAt(placeOfSaved(saved, who).timeZone, clock)
  if (noneHas(lens.arts, 'goodDays')) return <NoSlot arts={lens.arts} slot="goodDays" lang={lang} />
  // Several arts, each on its own: the card shows one of them, the person's pick or the first.
  const artOf = (names: readonly ArtId[]): ArtId => artShown(names, lens.arts, lang, homeArt)
  const pickArt = (a: ArtId) => {
    setHomeArt(a)
    writeJson(KEYS.homeArt, a)
  }
  const ask = { saved, who, lens, own, lang }
  const tomorrow = view === 'tomorrow'
  return (
    <>
      <DayTabs view={view} setView={setView} />
      {view === 'week' ? (
        <WeekView from={now.iso} ask={{ ...ask, art: artOf }} />
      ) : (
        <DayCard key={view} ask={{ ...ask, iso: tomorrow ? isoOf(addDays(now.date, 1)) : now.iso }} when={view} minute={tomorrow ? -1 : (now.minute ?? -1)} clock={clock} artOf={artOf} pickArt={pickArt} seeTomorrow={!tomorrow && clock.getHours() >= EVENING ? () => setView('tomorrow') : undefined} />
      )}
    </>
  )
}

interface CardProps {
  ask: DayAsk
  when: When
  /** The minute of the day now; -1 when it isn't today, so every hour is still to come. */
  minute: number
  clock: Date
  artOf: (names: readonly ArtId[]) => ArtId
  pickArt: (a: ArtId) => void
  /** In the evening: opens tomorrow. */
  seeTomorrow?: () => void
}

function DayCard({ ask, when, minute, clock, artOf, pickArt, seeTomorrow }: CardProps) {
  const { iso, who, lens, own, lang } = ask
  const w = useWords(YOUR_DAY_WORDS)
  const d = useWords(DAILY_WORDS)
  const ready = useInSteps(dayAnswerWork(ask))
  const [allColours, setAllColours] = useState(false)
  /** The words speak of today; on tomorrow's card they speak of tomorrow. */
  const on = <T,>(s: T): T => sayOn(when, s)
  if (!ready) return <p className="moo-luck yd-working">{on(w.working)}</p>

  // Quick now: every reading it needs is kept from the steps above.
  const whole = dayAnswer(ask)
  if (!whole.arts.length)
    return (
      <p className="your-day moo-luck">
        {whole.allArts.length ? pick(TODAY_PAGE_WORDS, lang).noArtIsChosen : who ? w.needsTime : w.needsBirth}{' '}
        {!whole.allArts.length && who && <a className="yd-link" href="#people">{pick(TODAY_PAGE_WORDS, lang).addBirthDetails}</a>}
      </p>
    )
  const names = whole.arts.map((a) => a.art)
  const each = !whole.oneAnswer
  const art = artOf(names)
  const answer = each ? answerOfOne(whole, art, own) : whole
  const { ag, grade, ctx } = answer
  if (!ag || !grade) return null

  // Colours and directions: the person's own tradition first when the arts are combined.
  const luckArts = each ? [art] : luckOrder(lens.arts, own)
  const lucky = dayLucky(answer, luckArts)
  const acts = dayActs(answer, answer.arts.length === 1 ? lucky.suits : undefined)!
  const hours = dayHours(answer, own, minute)
  const aim = { en: ctx.purpose.en, th: ctx.purpose.th }
  const careful = grade === 'Avoid'
  const daily = dailyOf(answer)
  const solo = answer.arts.length === 1
  // The art's own best use of the day stands in for our general one, unless a purpose was picked on Today.
  const ownBest = solo && !!daily?.own?.best && !hasPurpose(ctx.purpose)
  const variant = ctx.date.day % 2
  const say = (a: Act, wait = false): string => {
    switch (a.kind) {
      case 'topic':
        return wait ? w.wait[a.topic] : w.act[a.topic][variant]
      case 'purpose':
        return wait ? tr(aim, lang) : w.actPurpose(tr(aim, lang))
      case 'suits':
        return wait ? w.notFor(tr(a.what, lang)) : w.suits(tr(a.what, lang))
      case 'any':
        return wait ? w.waitAny : w.actAny
      case 'everyday':
        return w.actEveryday
    }
  }
  const evening = seeTomorrow ? (dayLucky({ ...answer, ctx: { ...ctx, date: addDays(ctx.date, 1), weekday: (ctx.weekday + 1) % 7 } }, luckArts).wear[0]?.colours ?? []) : []
  /** Which art a colour or direction comes from, when several are read. */
  const from = (a: ArtId | null) => (a && answer.arts.length > 1 ? <span className="yd-from"> ({artName(a)})</span> : null)

  return (
    <div className={`your-day grade-${grade.toLowerCase()}`} data-ask data-ask-in={[longDate(iso, lang), each && artName(art)].filter(Boolean).join(' · ')}>
      {each && (
        <label className="yd-by" data-no-ask>
          <span>{w.readBy}</span>{' '}
          <select value={art} onChange={(e) => pickArt(e.target.value as ArtId)}>
            {names.map((a) => (
              <option key={a} value={a}>
                {artName(a)}
              </option>
            ))}
          </select>
        </label>
      )}
      {when === 'tomorrow' && <p className="yd-date">{longDate(iso, lang)}</p>}
      <div className="moo-luck yd-head">
        <span className={`moo-grade ${grade.toLowerCase()}`}>{ag.head.solo || !ag.head.verdict ? answer.arts.length === 1 ? dayWord(answer.arts[0], lang) : tr(GRADE_WORD[grade], lang) : pick(AGREE_WORDS, lang).verdict[ag.head.verdict]}</span>{' '}
        <span>{on(noViewLine(answer.arts) ?? (ag.purpose ? tr(artDayLine(grade, aim), lang) : w.mood[acts.mood]))}</span>
      </div>
      {daily && <DayOwn daily={daily} iso={iso} when={when} lang={lang} named={!solo} best={ownBest} />}

      <dl className="yd-rows">
        <HolyToday iso={iso} when={when} lens={lens.lens} />
        {lucky.wear.length > 0 && (
          <Row icon="🎨" label={w.wear}>
            {lucky.wear.map((r) => (
              <span key={r.occasion.en} className="yd-line luck-swatches yd-colour">
                {r.colours.map((c) => (
                  <span key={c.hex + c.name.en} className="luck-swatch">
                    <span className="luck-dot" style={{ background: c.hex }} aria-hidden="true" />
                    {tr(c.name, lang)}
                  </span>
                ))}
                {lucky.wear.length > 1 ? <span className="yd-from">{tr(r.occasion, lang)}</span> : from(lucky.art)}
              </span>
            ))}
            {lucky.wear.length > 1 && from(lucky.art)}
            {lucky.all && (
              <button type="button" className="btn secondary yd-colours-btn" aria-expanded={allColours} onClick={() => setAllColours(!allColours)} data-no-ask>
                {allColours ? w.fewerColours : w.allColours}
              </button>
            )}
          </Row>
        )}
        {/* Every matter's colour, opened here and not on another page: it is what many Thai readers come for (Po, 23 December 2026). */}
        {lucky.all && allColours && (
          <div className="yd-wide yd-colours">
            <dt>{w.allColours}</dt>
            <dd>
              <LuckList list={[on(lucky.all)]} />
              {lucky.all.table && <SharePicture name="holy-moo-colours" label={pick(LUCK_VIEW_WORDS, lang).share} card={() => tableCard(lucky.all!.table!.rows, ctx.date, lang)} />}
            </dd>
          </div>
        )}
        {lucky.skip.length > 0 && (
          <Row icon="🚫" label={w.skip}>
            <span className="luck-swatches">
              {lucky.skip.map((c) => (
                <span key={c.hex + c.name.en} className="luck-swatch">
                  <span className="luck-dot" style={{ background: c.hex }} aria-hidden="true" />
                  {tr(c.name, lang)}
                </span>
              ))}
            </span>
          </Row>
        )}
        <Row icon="⏰" label={careful ? w.saferHours : w.bestHours}>
          {!hours.read ? w.noHours : hours.good.length ? hours.good.map(({ slot, now: on }) => (on ? w.nowUntil(until(slot.to)) : w.stretch(hm(slot.from), until(slot.to)))).join(w.thenJoin) : when === 'tomorrow' ? on(w.hoursNone) : <NextHours had={hours.had} ctx={ctx} arts={answer.arts.map((a) => a.art)} own={own} lang={lang} />}
        </Row>
        {when === 'today' && answer.arts.some((a) => a.art === 'thai') && (
          <Row icon="🚪" label={pick(SET_OUT_WORDS, lang).row}>
            <SetOutLine clock={clock} art={answer.arts.length > 1 ? artName('thai') : undefined} />
          </Row>
        )}
        {!ownBest && (
          <Row icon="👍" label={on(careful ? w.stillFine : w.doIt)}>
            {on(say(acts.doIt))}
          </Row>
        )}
        {(acts.leave || !ownBest) && <Row icon="✋" label={w.leave} cls="yd-wide">
          <span className="yd-line">{on(acts.leave ? say(acts.leave, true) : w.waitNothing)}</span>
          {acts.waitFor && <NextGoodDay ctx={ctx} purpose={acts.waitFor} arts={answer.arts.map((a) => a.art)} own={own} lang={lang} />}
        </Row>}
        {lucky.dir && (
          <Row icon="🧭" label={w.direction}>
            {lang === 'th' ? thaiList(lucky.dir.dir.to.map((d) => directionWord(d, 'th'))) : lucky.dir.dir.to.map((d) => directionWord(d).toLowerCase()).join(', ')} <span className="yd-from">{tr(lucky.dir.dir.use, lang)}</span>
            {from(lucky.dir.art)}
          </Row>
        )}
        {lucky.numbers.length > 0 && (
          <Row icon="🔢" label={lucky.numbers.length > 1 ? w.numbers : w.number}>
            {lucky.numbers.join(lang === 'th' ? ' ' : ', ')}
            {from(lucky.art)}
          </Row>
        )}
      </dl>

      {seeTomorrow && (
        <div className="day-evening" data-no-ask>
          {evening.length > 0 && (
            <span>
              🎨 {d.eveningWear}: {evening.map((c) => tr(c.name, lang)).join(lang === 'th' ? ' ' : ', ')}
            </span>
          )}
          <button className="btn secondary" onClick={seeTomorrow}>
            {d.eveningSee}
          </button>
        </div>
      )}

      {careful && (
        <p className="small yd-ease" data-no-ask>
          {w.ease}{' '}
          <a className="yd-link" href="#pray">
            {w.pray}
          </a>{' '}
          <a className="yd-link" href="#signs">
            {w.undo}
          </a>
        </p>
      )}

      {each && (
        <details className="yd-every">
          <summary>{on(w.everyArt)}</summary>
          <p className="moo-luck">{on(pick(TODAY_PAGE_WORDS, lang).artsDiffer)}</p>
          <ul className="moo-luck-arts">
            {GRADES.map((g) => ({ g, says: whole.arts.filter((a) => a.grade === g).map((a) => artName(a.art)) }))
              .filter((x) => x.says.length)
              .map(({ g, says }) => (
                <li key={g}>
                  <span className={`moo-grade ${g.toLowerCase()}`}>{tr(GRADE_WORD[g], lang)}</span> {lang === 'th' ? thaiList(says) : says.join(', ')}
                </li>
              ))}
          </ul>
        </details>
      )}
      <AskAi title={`${on(pick(TODAY_PAGE_WORDS, lang).today)}: ${longDate(iso, lang)}`} />
    </div>
  )
}
