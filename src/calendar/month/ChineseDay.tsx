// The Chinese almanac's words for the person on one day (ROADMAP J15's day cell), shown in the
// Calendar's day panel when Bazi is in the choice of what to see (J19), with the day's full page folded under them (J82).
import { pick, tr, useLang } from '../../i18n/lang.ts'
import { officerTone, officerWord } from '../plainDay.ts'
import { directionWord } from '../../core/almanac/almanac.ts'
import { PLAIN_LUCK } from '../../arts/bazi/plainLuck.ts'
import { DayDetail } from '../../arts/bazi/DayPage.tsx'
import { DAY_PAGE_WORDS } from '../../arts/bazi/dayPageWords.ts'
import { getCalendar } from '../../core/almanac/index.ts'
import { parseChart } from '../../core/ganzhi/index.ts'
import { usePerson } from '../../people/usePerson.ts'
import { deviceOffset, type PlanDay } from '../../planner/month.ts'
import { Fold } from '../../shared/answer/Fold.tsx'
import { PLANNER_WORDS } from '../../planner/words.ts'
import { MONTH_GRID_WORDS } from './words.ts'

/** Everything a Thai-Chinese tear-off calendar prints for the day, drawn only when the fold is opened. */
function FullDay({ iso }: { iso: string }) {
  const [lang] = useLang()
  const me = usePerson()?.views
  const [year, month] = iso.split('-').map(Number)
  const utcOffset = deviceOffset(year, month)
  const d = getCalendar(year, { utcOffset, month }).find((x) => x.date === iso)
  if (!d) return null
  const chart = me && parseChart(Object.fromEntries(me.pillars.map((p) => [p.key, `${p.stem}${p.branch}`])))
  return <DayDetail d={d} chart={chart} personal={me && { pillars: me.pillars, strength: me.strength }} lang={lang} utcOffset={utcOffset} title={false} />
}

/** The Chinese almanac's words for the person on the day (J15's day cell, now in the panel). */
export default function ChineseDay({ d }: { d: PlanDay }) {
  const [lang] = useLang()
  const w = { ...pick(PLANNER_WORDS, lang), chineseTitle: pick(MONTH_GRID_WORDS, lang).chineseTitle }
  const tone = officerTone(d.officer)
  return (
    <section className={`mg-sheet-part mg-cn v-${d.verdict}`}>
      <h4>{w.chineseTitle}</h4>
      <p>
        <b className={`plan-kind ${tone ?? ''}`}>{officerWord(d.officer, lang)}</b> {w.tip[d.officer]}
      </p>
      <p className="plan-brings">
        {w.brings(PLAIN_LUCK[lang].godShort[d.god])}
        {d.verdict !== 'mixed' && <b className={d.verdict === 'favourable' ? 'good' : 'bad'}> · {d.verdict === 'favourable' ? w.you.good : w.you.bad}</b>}
      </p>
      {d.links.length > 0 && (
        <p className="plan-links">
          {d.links.map((l) => (
            <span key={l.kind + l.with} className={`plan-link ${l.kind}`}>{w[l.kind][l.with]}</span>
          ))}
        </p>
      )}
      <p className="plan-foot">
        <span>{w.direction(directionWord(d.direction, lang))}</span>
        <span className="plan-colours" title={d.colours.map((c) => tr(c.name, lang)).join(', ')}>
          {w.wear}
          {d.colours.map((c) => (
            <span key={c.hex} className="plan-dot" style={{ background: c.hex }} aria-hidden="true" />
          ))}
          {d.colours.map((c) => tr(c.name, lang)).join(lang === 'th' ? ' ' : ', ')}
        </span>
      </p>
      <p className="plan-term">
        {d.officer} · {d.pillar}
        {d.terms.length > 0 && ` · ${d.terms.join(' ')}`}
      </p>
      <Fold title={pick(DAY_PAGE_WORDS, lang).full}>
        <FullDay iso={d.iso} />
      </Fold>
    </section>
  )
}
