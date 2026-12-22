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
import { ART_BASE, noneHas } from '../../arts/registry.ts'
import NoSlot from '../../shared/lens/NoSlot.tsx'
import { useLens } from '../../shared/lens/lens.ts'
import { useTradition } from '../../shared/tradition.ts'
import { useInSteps } from '../../shared/useInSteps.ts'
import '../../lucky/lucky.css'
import { answerOfOne, dayAnswer, dayAnswerWork, placeOfSaved, type DayAsk } from './dayAnswer.ts'
import { dayActs, dayHours, dayLucky, type Act } from './dayCard.ts'
import { artName, load } from './dayParts.ts'
import { hm } from '../../calendar/gooddays/types.ts'
import NextGoodDay from './NextGoodDay.tsx'
import NextHours from './NextHours.tsx'
import { SetOutLine } from './SetOut.tsx'
import { SET_OUT_WORDS } from './setOutWords.ts'
import { artDayLine } from './plainToday.ts'
import { todayAt } from '../../core/time/index.ts'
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
function HolyToday({ iso, lens }: { iso: string; lens: DayAsk['lens']['lens'] }) {
  const w = useWords(YOUR_DAY_WORDS)
  const [on, setOn] = useState<{ festivals: { id: string; name: { en: string; th?: string } }[]; wanPhra: boolean } | null>(null)
  useEffect(() => {
    let live = true
    const [year, month, day] = iso.split('-').map(Number)
    import('./holyToday.ts').then(
      (m) => live && setOn(m.holyToday({ year, month, day }, lens)),
      () => {}, // offline before it was ever loaded: the card does without it
    )
    return () => {
      live = false
    }
  }, [iso, lens])
  if (!on || (!on.festivals.length && !on.wanPhra)) return null
  return (
    <Row icon="🪷" label={w.todayIs}>
      {on.festivals.map((f) => (
        <a key={f.id} href="#festivals" className="yd-link">
          {tr(f.name)}
        </a>
      ))}
      {on.wanPhra && <span className="yd-line">{w.wanPhra}</span>}
    </Row>
  )
}

export default function YourDay() {
  const who = usePerson()
  const [lang] = useLang()
  const lens = useLens()
  const [own] = useTradition()
  const clock = useClock()
  const w = useWords(YOUR_DAY_WORDS)
  // Today's own choices (what for, whose hours, arts switched off): read once, as nothing on Home changes them.
  const [saved] = useState(load)
  const [homeArt, setHomeArt] = useState(() => readJson<ArtId | null>(KEYS.homeArt, null))
  const now = todayAt(placeOfSaved(saved, who).timeZone, clock)
  const { iso } = now
  const ask: DayAsk = { iso, saved, who, lens, own, lang }
  const ready = useInSteps(dayAnswerWork(ask))
  if (noneHas(lens.arts, 'goodDays')) return <NoSlot arts={lens.arts} slot="goodDays" lang={lang} />
  if (!ready) return <p className="moo-luck yd-working">{w.working}</p>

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
  // Several arts, each on its own: the card shows one of them, the person's pick or the first.
  const first = lang === 'th' && names.includes('thai') ? 'thai' : lens.arts.find((a) => names.includes(a))!
  const art = homeArt && names.includes(homeArt) ? homeArt : first
  const answer = each ? answerOfOne(whole, art, own) : whole
  const { ag, grade, ctx } = answer
  if (!ag || !grade) return null

  // Colours and directions: the person's own tradition first when the arts are combined.
  const luckArts = each ? [art] : [...lens.arts].sort((a, b) => +(ART_BASE[b].tradition === own) - +(ART_BASE[a].tradition === own))
  const lucky = dayLucky(answer, luckArts)
  const acts = dayActs(answer, answer.arts.length === 1 ? lucky.suits : undefined)!
  const hours = dayHours(answer, own, now.minute ?? -1)
  const aim = { en: ctx.purpose.en, th: ctx.purpose.th }
  const careful = grade === 'Avoid'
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
  /** Which art a colour or direction comes from, when several are read. */
  const from = (a: ArtId | null) => (a && answer.arts.length > 1 ? <span className="yd-from"> ({artName(a)})</span> : null)
  const pickArt = (a: ArtId) => {
    setHomeArt(a)
    writeJson(KEYS.homeArt, a)
  }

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
      <div className="moo-luck yd-head">
        <span className={`moo-grade ${grade.toLowerCase()}`}>{ag.head.solo || !ag.head.verdict ? tr(GRADE_WORD[grade], lang) : pick(AGREE_WORDS, lang).verdict[ag.head.verdict]}</span>{' '}
        <span>{ag.purpose ? tr(artDayLine(grade, aim), lang) : w.mood[acts.mood]}</span>
      </div>

      <dl className="yd-rows">
        <HolyToday iso={iso} lens={lens.lens} />
        <Row icon="⏰" label={careful ? w.saferHours : w.bestHours}>
          {!hours.read ? w.noHours : hours.good.length ? hours.good.map(({ slot, now: on }) => (on ? w.nowUntil(until(slot.to)) : w.stretch(hm(slot.from), until(slot.to)))).join(w.thenJoin) : <NextHours had={hours.had} ctx={ctx} arts={answer.arts.map((a) => a.art)} own={own} lang={lang} />}
        </Row>
        {answer.arts.some((a) => a.art === 'thai') && (
          <Row icon="🚪" label={pick(SET_OUT_WORDS, lang).row}>
            <SetOutLine clock={clock} art={answer.arts.length > 1 ? artName('thai') : undefined} />
          </Row>
        )}
        <Row icon="👍" label={careful ? w.stillFine : w.doIt}>
          {say(acts.doIt)}
        </Row>
        <Row icon="✋" label={w.leave} cls="yd-wide">
          <span className="yd-line">{acts.leave ? say(acts.leave, true) : w.waitNothing}</span>
          {acts.waitFor && <NextGoodDay ctx={ctx} purpose={acts.waitFor} arts={answer.arts.map((a) => a.art)} own={own} lang={lang} />}
        </Row>
        {lucky.wear.length > 0 && (
          <Row icon="🎨" label={w.wear}>
            {lucky.wear.map((r) => (
              <span key={r.occasion.en} className="yd-line luck-swatches">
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
          </Row>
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
          <summary>{w.everyArt}</summary>
          <p className="moo-luck">{pick(TODAY_PAGE_WORDS, lang).artsDiffer}</p>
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
      <AskAi title={`${pick(TODAY_PAGE_WORDS, lang).today}: ${longDate(iso, lang)}`} />
    </div>
  )
}
