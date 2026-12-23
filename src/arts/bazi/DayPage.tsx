// One day of the Chinese calendar in full, the way a Thai-Chinese tear-off calendar prints it (J82,
// docs/world-2026/core/bazi.md, job 8): how the day is and whose birth years it clashes with, what to do and
// leave, the hours in three grades, directions with a use, the stars that help, the next season marker and
// the Thai calendar's word on the day. The facts are in dayPage.ts, the art's own terms under Details.
import { TEN_GOD_EN, interact, pillarText, stemElement, type CalendarDay, type NatalChart, type Stem } from '../../core/almanac/index.ts'
import { OFFICER_ORDER } from '../../core/almanac/officers.ts'
import { OFFICER_TH, activityWord, almanacFor, directionWord } from '../../core/almanac/almanac.ts'
import type { Relation } from '../../core/ganzhi/index.ts'
import { SOLAR_TERM_TH } from '../../calendar/words.th.ts'
import { CN_DAY, SHA_DIRECTION } from '../../calendar/plainDay.ts'
import Tech from '../../calendar/Tech.tsx'
import { hhmm } from '../../core/time/index.ts'
import { longDate, shortDate, yearIn } from '../../i18n/dates.ts'
import { pick, tr, type Lang } from '../../i18n/lang.ts'
import { thaiList } from '../../i18n/thai.ts'
import { OFFICERS } from '../saju/almanac.ts'
import { OFFICER_TH as OFFICER_TH_KO } from '../saju/almanac.th.ts'
import { BAZI_CALENDAR_WORDS as W } from './calendarWords.ts'
import { STAR_TERM, dayHours, dayStars, dayTone, nextTerm, personDay, thaiSide, type Personal } from './dayPage.ts'
import { DAY_PAGE_WORDS, strengthOf } from './dayPageWords.ts'
import type { meetPillar } from './flow.ts'
import { hourUse } from './goodDays.ts'
import type { PillarKey } from './pillars.ts'
import { PLAIN_CHART } from './plainChart.ts'
import { PLAIN_LUCK, plainFacts } from './plainLuck.ts'
import type { StrengthResult } from './strength.ts'
import { BAZI_WORDS } from './words.ts'
import { TEN_GOD as TEN_GOD_TH, TH as BAZI_TH } from './words.th.ts'
import { clashYears } from './yearClash.ts'

/** The Thai wording of a relation between the day and a natal pillar. */
const relTh = (r: Relation) =>
  BAZI_TH.relDetail({
    kind: r.type,
    chars: r.chars ?? '',
    element: r.type === 'punishment' ? undefined : r.note,
    sub: r.type === 'punishment' ? r.note : undefined,
    outside: true,
    detail: r.detail,
  })
const pillarsTh = (ks: string[]) => thaiList(ks.map((k) => `เสา${BAZI_TH.pillarCap[k as keyof typeof BAZI_TH.pillarCap]}`))

/** Why a day suits the person or not, in Thai, from the same facts as the English notes in shared/flow. */
function flowNotesTh(f: ReturnType<typeof meetPillar>, strength: StrengthResult): string[] {
  const out: string[] = []
  const weigh = (el: typeof f.stemElement, what: string) => {
    if (strength.favourable.includes(el)) out.push(`${what}ธาตุ${BAZI_TH.element[el]}เป็นคุณ`)
    else if (strength.unfavourable.includes(el)) out.push(`${what}ธาตุ${BAZI_TH.element[el]}เป็นโทษ`)
  }
  weigh(f.stemElement, 'ก้านฟ้า')
  weigh(f.branchElement, 'กิ่งดิน')
  for (const r of f.relations) if (r.type === 'clash') out.push(`ชงกิ่งดินของ${pillarsTh(r.with)}ของคุณ (${relTh(r)})`)
  return out
}

const el = (s: Stem) => `el-${stemElement(s).toLowerCase()}`

const DAY_NAMES_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const DAY_NAMES_TH = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์']

/** Activities shown before "See the whole list". */
const FIRST = 3
const NOTHING_ELSE = '馀事勿取'

/** Whose birth years a day clashes with, as the tear-off calendar prints it. */
export function ClashWho({ day, year, lang }: { day: { stem: Stem; branch: CalendarDay['day']['branch'] }; year: number; lang: Lang }) {
  const w = pick(DAY_PAGE_WORDS, lang)
  const c = clashYears(day, year)
  const years = (xs: number[]) => xs.map((y) => String(yearIn(y, lang)))
  return (
    <>
      {w.notFor(BAZI_WORDS[lang].animal[c.animal], years(c.years))} {c.strongest.length > 0 && <>{w.strongest(years(c.strongest))} </>}
      <span className="small muted">{w.earlyBirth}</span>
    </>
  )
}

export function DayDetail({ d, chart, personal, lang, utcOffset = 7, title = true }: { d: CalendarDay; chart?: NatalChart; personal?: Personal; lang: Lang; /** The clock the season markers are given in. */ utcOffset?: number; /** Off where the date already stands above. */ title?: boolean }) {
  const i = chart ? interact(d.day, chart) : undefined
  const [y, m, dd] = d.date.split('-').map(Number)
  const a = almanacFor(y, m, dd)
  const mine = personal ? personDay(d.day, personal) : undefined
  const f = mine?.flow
  const th = lang === 'th'
  const w = CN_DAY[lang]
  const pw = pick(DAY_PAGE_WORDS, lang)
  const join = (xs: string[]) => (th ? thaiList(xs) : xs.join(', '))
  const acts = (xs: string[]) => (xs.length ? join(xs.map((x) => activityWord(x, lang))) : w.none)
  const lead = (xs: string[]) => {
    const real = xs.filter((x) => x !== NOTHING_ELSE)
    if (!real.length) return acts(xs)
    const rest = xs.includes(NOTHING_ELSE) ? `${th ? ' ' : ', '}${pw.nothingElse}` : ''
    return `${acts(real.slice(0, FIRST))}${rest}`
  }
  const cut = [a.yi, a.ji].some((xs) => xs.filter((x) => x !== NOTHING_ELSE).length > FIRST)
  const dir = (en: string) => (th ? directionWord(en, 'th') : en.toLowerCase())
  const area = (ks: string[]) => join(ks.map((k) => PLAIN_LUCK[lang].area[k as PillarKey]))
  const ko = OFFICERS[OFFICER_ORDER.indexOf(d.officer)]
  const officer = ko && (th ? { g: OFFICER_TH_KO[ko.ko].goodFor, a: OFFICER_TH_KO[ko.ko].avoid } : { g: ko.goodFor, a: ko.avoid })
  const sha = SHA_DIRECTION[a.shaDirection]
  const pf = f && personal ? plainFacts(f, personal.strength) : undefined
  const tone = dayTone(a, d.day)
  const stars = dayStars(a)
  const next = nextTerm(d.date, utcOffset)
  const thai = thaiSide(d.date)
  const weekday = th ? DAY_NAMES_TH[new Date(Date.UTC(y, m - 1, dd)).getUTCDay()] : DAY_NAMES_EN[new Date(Date.UTC(y, m - 1, dd)).getUTCDay()]
  const termName = (t: { zh: string; en: string }) => (th ? (SOLAR_TERM_TH[t.zh] ?? t.en) : t.en)
  return (
    <section className="detail">
      {title && <h3>{longDate(d.date, lang)}</h3>}
      <p>
        <b className={tone === 'hard' ? 'bad-word' : tone === 'plain' ? undefined : 'good-word'}>{pw.tone[tone]}</b> <ClashWho day={d.day} year={y} lang={lang} />
      </p>
      {mine && f && pf && (
        <p className={`personal v-${mine.verdict}`}>
          <b>{w.you[mine.verdict]}</b>{' '}
          {mine.byYear || mine.byDay
            ? [mine.byYear && pw.clashYear[strengthOf(mine.byYear)], mine.byDay && !(mine.byYear && mine.byYear !== 'animal') && pw.clashDay].filter(Boolean).join(' ')
            : `${w.theme(BAZI_WORDS[lang].rolePlain[f.stemTenGod].theme, pf.stemTone)} ${PLAIN_LUCK[lang].events(pf)}`}
        </p>
      )}
      <p>
        <b>{pw.goodFor}</b> {lead(a.yi)}
      </p>
      <p>
        <b>{pw.avoid}</b> {lead(a.ji)}
      </p>
      {cut && (
        <details className="day-all">
          <summary>{pw.more}</summary>
          <p>
            <b>{pw.allGood}</b> {acts(a.yi)}
          </p>
          <p>
            <b>{pw.allAvoid}</b> {acts(a.ji)}
          </p>
        </details>
      )}
      <h4>{w.hours}</h4>
      <p className="small muted">{pw.hoursHelp}</p>
      <div className="hours">
        {dayHours(a, personal).map(({ hour: h, late, verdict: v }) => {
          const use = hourUse(h, v)
          return (
            <span key={h.range} title={use ? tr(use, lang) : undefined}>
              {h.range} <b className={v.rating === 'good' ? 'lucky' : v.rating === 'poor' ? 'bad-word' : 'muted'}>{pw.hour[v.rating]}</b> <small className="cal-term">{h.stem}{h.branch} {h.lucky ? '黃道' : '黑道'}</small>
              {late && <small>{w.nextDay}</small>}
            </span>
          )
        })}
      </div>
      <h4>{pw.ways}</h4>
      <ul className="day-ways">
        <li>{pw.money(dir(a.directions.wealth))} <span className="cal-term">財神</span></li>
        <li>{pw.joy(dir(a.directions.joy))} <span className="cal-term">喜神</span></li>
        <li>{pw.help(dir(a.directions.nobleman))} <span className="cal-term">貴神</span></li>
      </ul>
      <p className="small">
        {pw.carTip(dir(a.directions.joy))}
        {sha && <> {pw.dig(dir(sha))}</>}
      </p>
      {stars.length > 0 && (
        <>
          <h4>{pw.strong}</h4>
          <ul>
            {stars.map((s) => (
              <li key={s} className="harmony">
                {pw.star[s]} <span className="cal-term">{STAR_TERM[s]}</span>
              </li>
            ))}
          </ul>
        </>
      )}
      {d.day.branch === d.month.branch && d.month.branch === d.year.branch && <p>{pick(W, lang).sameAnimal(BAZI_WORDS[lang].animal[d.day.branch])}</p>}
      {thai && (
        <p>
          <b>{pw.thaiTitle}</b>{' '}
          {thai.keys.map((k, n) => (
            <span key={k.key}>
              {n > 0 && (th ? ' ' : '; ')}
              {pw.thai[k.key](weekday)} <span className="cal-term">{k.term}</span>
            </span>
          ))}
          {th ? ' ' : '. '}
          {((thai.good && tone === 'hard') || (!thai.good && tone === 'good')) && pw.differ}
        </p>
      )}
      {d.terms.map((t) => (
        <p key={t.zh}>
          {w.season(termName(t), t.time, t.kind === 'jie')} <span className="cal-term">{t.zh}</span>
        </p>
      ))}
      <p className="small">
        {pw.next(termName(next), shortDate(next.at, lang), hhmm(next.at.hour * 60 + next.at.minute))} <span className="cal-term">{next.zh}</span> {next.zh === '立春' ? pw.change.year : next.kind === 'jie' ? pw.change.month : pw.change.middle}
      </p>
      {i && (
        <details className="day-all">
          <summary>{pw.meets}</summary>
          {i.relations.length ? (
            <ul>
              {i.relations.map((r, k) => (
                <li key={k} className={r.tone}>
                  {w.rel[r.tone](area(r.with))} <span className="cal-term">{r.zh} · {th ? relTh(r) : r.detail}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p>{w.noRel}</p>
          )}
        </details>
      )}
      <Tech art={w.art}>
        <p>
          {w.tech.pillars}: {th ? 'ปี' : 'year'} {pillarText(d.year)} · {th ? 'เดือน' : 'month'} {pillarText(d.month)}
          {d.monthChange && (
            <> → {pillarText(d.monthChange.month)} {th ? 'ตั้งแต่' : 'from'} {d.monthChange.at}{pillarText(d.monthChange.year) !== pillarText(d.year) && <> ({th ? 'ปี' : 'year'} → {pillarText(d.monthChange.year)})</>}</>
          )}{' '}
          · {th ? 'วัน' : 'day'} <span className={el(d.day.stem)}>{pillarText(d.day)}</span>
        </p>
        {officer && <p>{w.officerLine(officer.g, officer.a)}</p>}
        <p>
          {w.tech.lunar}: {d.lunar.leap ? '闰' : ''}{d.lunar.month}月{d.lunar.day} · {w.tech.officer}: {d.officer} {th ? (OFFICER_TH[d.officer] ?? '') : a.officerEn} · {w.tech.clash}: {d.clash}
        </p>
        <p>
          {w.tech.naYin}: {d.naYin} ({PLAIN_CHART[lang].naYin[d.naYin] ?? d.naYin}) · {w.tech.god}: {a.god} ({a.yellowPath ? '黃道' : '黑道'}) · {w.tech.mansion(a.mansionLucky)}: {a.mansion} · 煞 {a.shaDirection}
        </p>
        <p>{w.tech.spirits(a.goodSpirits.join(' '), a.badSpirits.join(' '))}</p>
        <p>
          {w.tech.pengZu}: {a.pengZu.join(' ')}
        </p>
        <p>
          {w.tech.lists}: {a.yi.join(' ')} / {a.ji.join(' ')}
        </p>
        {i && (
          <p>
            {w.tech.tenGods} ({th ? 'ธาตุประจำตัว' : 'Day Master'} {i.dayMaster}): {i.stemTenGod} {th ? TEN_GOD_TH[i.stemTenGod] : TEN_GOD_EN[i.stemTenGod]} · {th ? 'ก้านแฝง' : 'hidden'}{' '}
            {join(i.branchTenGods.map((b) => `${b.stem} ${b.tenGod} ${th ? TEN_GOD_TH[b.tenGod] : TEN_GOD_EN[b.tenGod]}`))}
          </p>
        )}
        {f && personal && <p>{th ? flowNotesTh(f, personal.strength).join(' ') : `${f.notes.join('; ')}.`}</p>}
      </Tech>
    </section>
  )
}
