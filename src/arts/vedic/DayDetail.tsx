// One day of the Indian calendar, opened under the month.
import { useMemo } from 'react'
import { CAL_WORDS } from '../../calendar/plainDay.ts'
import Tech from '../../calendar/Tech.tsx'
import { fmtTime, type Place } from '../../core/time/index.ts'
import type { Grade } from '../../core/tone/index.ts'
import type { Lang } from '../../i18n/lang.ts'
import { DayHours, HourDetails } from './DayHours.tsx'
import { dayHours, generalOf, type MoonPerson } from './dayHours.ts'
import { DAY_PANEL } from './dayPanelWords.ts'
import { personalParts, purnimantaMonth, type Limb, type PanchangDay, type PersonalPart } from './panchang.ts'
import { VD_CAL, type VedicCalendarWords } from './plainCalendar.ts'
import { DaySpecials } from './SpecialDays.tsx'

/** What the Moon's sign means for the person, in everyday words. */
const moonLine = (w: VedicCalendarWords['moon'], cb: PersonalPart['cb']) => (cb.house === 8 ? w.eighth : cb.good ? w.good : cb.good === false ? w.bad : w.neutral)

/** The date of a moment at the calendar's place, for the hours that run past midnight. */
const localIso = (ms: number, tz: string) => new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(ms))

/** For the person, parts that begin after midnight are left out: most people sleep through them. */
export function DayDetail({ d, place, me, grade, lang }: { d: PanchangDay; place: Place; me: (MoonPerson & { name: string }) | null; grade?: Grade; lang: Lang }) {
  const tz = place.timeZone
  const vc = VD_CAL[lang]
  const w = DAY_PANEL[lang]
  const t = (ms: number) => w.time(fmtTime(ms, tz), localIso(ms, tz) !== d.iso)
  const span = ([a, b]: [number, number]) => `${t(a)}–${t(b)}`
  const move = (x: { at: number; sign: number } | null) => x && { sign: x.sign, at: t(x.at) }
  const parts = me ? personalParts(me.nak, me.moonSign, d) : []
  const general = generalOf(grade)
  const hours = useMemo(() => dayHours(d, place, me, lang), [d, place, me, lang])
  const purnimanta = purnimantaMonth(d)
  const month = w.month(d.weekday, d.amanta.month, d.amanta.adhika)
  const north = purnimanta === d.amanta.month ? null : w.north(purnimanta)
  const [moon, sun] = [w.moon(d.moonSign, move(d.moonSignChange)), w.sun(d.sunSign, move(d.sankranti))]
  const limb = (xs: Limb[], { name: [name, gloss], of }: { name: [string, string]; of: (i: number) => string }, after?: string) => (
    <li>
      <b>{name}</b>{gloss}:{' '}
      {xs.map((x, i) => (
        <span key={i}>{i ? w.then : ''}{of(x.index)}{x.ends ? w.until(t(x.ends)) : ''}</span>
      ))}
      {after && <span className="small muted"> ({after})</span>}
    </li>
  )
  return (
    <section className="detail">
      <h3>{w.heading(d.date, d.weekday)}</h3>
      {general === 'good' ? (
        <p className="good-text"><b>{CAL_WORDS[lang].inShort}</b> {w.good}</p>
      ) : general === 'avoid' || d.cautions.length > 0 ? (
        <p className="bad-text">
          <b>{CAL_WORDS[lang].inShort}</b> {general === 'avoid' ? w.avoid : w.mild} {d.cautions.length > 0 && <span className="cal-term">{w.cautions(d.cautions)}</span>}
        </p>
      ) : (
        <p><b>{CAL_WORDS[lang].inShort}</b> {vc.plain}</p>
      )}
      {d.special.map(w.special).map(([name, text]) => (
        <p key={name} className="good-text"><b>{name}</b>: {text}</p>
      ))}
      <DaySpecials d={d} t={t} lang={lang} />
      <DayHours d={d} hours={hours} t={t} lang={lang} />
      {me && parts.map((pd, i) => localIso(pd.from, tz) === d.iso && (
        <p key={pd.from} className={`personal v-${pd.feel === 'good' ? 'favourable' : pd.feel === 'bad' ? 'challenging' : 'mixed'}`}>
          <b>{vc.part(me.name, i ? t(pd.from) : undefined, i < parts.length - 1 ? t(pd.to) : undefined)}</b> {w.tara(pd.tara)} {moonLine(parts.length > 1 ? vc.moonPart : vc.moon, pd.cb)}{' '}
          <span className="cal-term">{w.term(pd)}</span>
        </p>
      ))}
      <Tech art={vc.art}>
        <p className="small">
          {month[0]}<b>{month[1]}</b>{month[2]}{north && <>{north[0]}<b>{north[1]}</b>{north[2]}</>}{w.monthEnd}
        </p>
        <p className="small">{w.others(span(d.yamaganda), span(d.gulika))}</p>
        <ul>
          {limb(d.tithis, w.tithi)}
          {limb(d.nakshatras, w.nakshatra)}
          {limb(d.yogas, w.yoga)}
          {limb(d.karanas, w.karana, w.karana.gloss(d.karanas[0].index))}
          <li>
            <b>{moon[0]}</b>{moon[1]} · <b>{sun[0]}</b>{sun[1]}
          </li>
        </ul>
        <HourDetails d={d} t={t} lang={lang} />
      </Tech>
    </section>
  )
}
