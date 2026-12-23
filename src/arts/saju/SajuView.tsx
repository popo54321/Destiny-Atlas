import { yearIn } from '../../i18n/dates.ts'
import { useMemo, useState } from 'react'
import type { ChartResult } from '../../chart/engine/chart.ts'
import ChartPart from '../../reading/ChartPart.tsx'
import ReadingView from '../../reading/ReadingView.tsx'
import { hhmm } from '../../core/time/index.ts'
import { BRANCH_INFO, STEM_INFO, type Element } from '../../core/ganzhi/index.ts'
import CopyText from '../../systems/CopyText.tsx'
import { BRANCH_KO, ELEMENT_HANJA, ELEMENT_KO, STAGE_KO, STEM_KO, TEN_GOD_KO, elKo, gzKo } from './korean.ts'
import { sajuReading, sajuText, sajuYearOf } from './reading.ts'
import { PILLAR_KO, sajuChart, type SajuChart } from './chart.ts'
import { seun, type SeunYear } from './daeun.ts'
import PeriodCards from '../../core/ui/PeriodCards.tsx'
import { usePickedInView } from '../../core/ui/pickedInView.ts'
import { pick, useLang, type Lang } from '../../i18n/lang.ts'
import { SAJU_WORDS } from './words.ts'
import { TWIN } from './twin.ts'
import { SAJU_VIEW } from './plainView.ts'
import { stretchIndex } from '../bazi/luckNow.ts'
import { PLAIN_LUCK } from '../bazi/plainLuck.ts'
import { PLAIN_CHART } from '../bazi/plainChart.ts'
import './saju.css'
import { SAJU_VIEW_WORDS as W } from './viewWords.ts'
import { AskPart } from '../../shared/askai/AskPart.tsx'
import { termLang } from '../../i18n/termLang.ts'

const EL_CLASS: Record<Element, string> = { Wood: 'wood', Fire: 'fire', Earth: 'earth', Metal: 'metal', Water: 'water' }

/** A grey note after the plain words: the Korean term. */
function Term({ children }: { children: React.ReactNode }) {
  const [lang] = useLang()
  return <span className="small muted term-note" lang={termLang(children, lang, 'ko')}>{children}</span>
}

/** A row heading: plain words, with the Korean term under them. */
function Head({ row }: { row: [string, string] }) {
  const [lang] = useLang()
  return (
    <th>
      {row[0]}
      <span className="saju-term" lang={termLang(row[1], lang, 'ko')}>{row[1]}</span>
    </th>
  )
}

function SajuChartCard({ c, years, now, yNow, lang }: { c: SajuChart; years: SeunYear[]; now: Date; yNow: number; lang: Lang }) {
  const w = pick(SAJU_WORDS, lang)
  const ui = pick(W, lang)
  const cols = [...c.pillars].reverse() // Korean charts read 시 일 월 년 from left to right
  const y = c.yongsin
  const k = c.time
  const counted = k && hhmm(k.time.hour * 60 + k.time.minute)
  const v = SAJU_VIEW[lang]
  const pl = PLAIN_LUCK[lang]
  const pc = PLAIN_CHART[lang]
  const el = (e: Element) => w.elementPlain[e].word
  // A tapped ten-year card shows its own ten years in the table below; with none tapped, the next five.
  const [picked, setPicked] = useState<number | null>(null)
  const yearsRef = usePickedInView<HTMLHeadingElement>(picked)
  const open = picked === null ? undefined : c.daeun.pillars[picked]
  const shown = open ? seun(c, open.startYear, open.endYear - open.startYear + 1) : years
  const koOnly = (x: string) => x.split(' ')[0]
  return (
      <section className="card saju-chart">
        <h2>
          {v.title} <Term>사주팔자</Term>
        </h2>
        <p>
          <b className={`el-${EL_CLASS[STEM_INFO[c.dm].element]}`}>{v.dayMaster(el(STEM_INFO[c.dm].element), w.stemPlain[c.dm].image)}</b> {v.strength[c.strength.ko]}{' '}
          {v.balance(el(y.yongsin), el(y.huisin), el(y.gisin))}{' '}
          <Term>
            일간 {STEM_KO[c.dm]} {c.dm} · {c.strength.ko} ({c.strength.hanja}) · 용신 {elKo(y.yongsin)} ({y.method}) · 희신 {elKo(y.huisin)} · 기신 {elKo(y.gisin)}
          </Term>
        </p>
        <table className="saju-table">
          <thead>
            <tr>
              <td />
              {cols.map((p) => (
                <th key={p.key}>
                  {w.pillarName[p.key]}
                  <span className="saju-term">{pc.column[p.key]}</span>
                  <span className="saju-term">
                    {PILLAR_KO[p.key].ko} {PILLAR_KO[p.key].hanja}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="small">
              <Head row={v.rows.god} />
              {cols.map((p) => (
                <td key={p.key}>
                  <b>{p.stemGod ? pl.godShort[p.stemGod] : v.you}</b>
                  <span className="saju-term">{p.stemGod ? TEN_GOD_KO[p.stemGod].ko : '일간'}</span>
                </td>
              ))}
            </tr>
            <tr className="saju-char">
              <Head row={v.rows.stem} />
              {cols.map((p) => (
                <td key={p.key} className={`el-${EL_CLASS[STEM_INFO[p.stem].element]}`}>
                  <span className="hanja">{p.stem}</span>
                  <span className="hangul">{el(STEM_INFO[p.stem].element)}</span>
                  <span className="saju-term">
                    {STEM_KO[p.stem]}
                    {ELEMENT_KO[STEM_INFO[p.stem].element]}
                  </span>
                </td>
              ))}
            </tr>
            <tr className="saju-char">
              <Head row={v.rows.branch} />
              {cols.map((p) => (
                <td key={p.key} className={`el-${EL_CLASS[BRANCH_INFO[p.branch].element]}`}>
                  <span className="hanja">{p.branch}</span>
                  <span className="hangul">
                    {w.animal[p.branch]} · {el(BRANCH_INFO[p.branch].element)}
                  </span>
                  <span className="saju-term">
                    {BRANCH_KO[p.branch]}
                    {ELEMENT_KO[BRANCH_INFO[p.branch].element]}
                  </span>
                </td>
              ))}
            </tr>
            <tr className="small">
              <Head row={v.rows.branchGod} />
              {cols.map((p) => (
                <td key={p.key}>
                  <b>{pl.godShort[p.branchGod]}</b>
                  <span className="saju-term">{TEN_GOD_KO[p.branchGod].ko}</span>
                </td>
              ))}
            </tr>
            <tr className="small">
              <Head row={v.rows.hidden} />
              {cols.map((p) => (
                <td key={p.key}>
                  {p.hidden.map((h) => (
                    <div key={h.role} title={`${v.hiddenRole[h.role]}, ${v.days(h.days)}`}>
                      {pl.godShort[h.god]}
                      <span className="saju-term">
                        {h.role} {STEM_KO[h.stem]}
                        {h.stem}
                      </span>
                    </div>
                  ))}
                </td>
              ))}
            </tr>
            <tr className="small">
              <Head row={v.rows.stage} />
              {cols.map((p) => (
                <td key={p.key}>
                  <b>{pl.phase[p.stage]}</b>
                  <span className="saju-term">{STAGE_KO[p.stage].ko}</span>
                  <div>
                    {v.own}: {pl.phase[p.selfStage]} <span className="saju-term">자좌 {STAGE_KO[p.selfStage].ko}</span>
                  </div>
                </td>
              ))}
            </tr>
            <tr className="small">
              <Head row={v.rows.shinsal} />
              {cols.map((p) => (
                <td key={p.key}>
                  <div>
                    {v.shinsal[p.byYear]} <span className="saju-term">{v.byYear} · {p.byYear}</span>
                  </div>
                  <div>
                    {v.shinsal[p.byDay]} <span className="saju-term">{v.byDay} · {p.byDay}</span>
                  </div>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
        <p className="small muted">{v.tableNote}</p>
        <details className="tech">
          <summary>{v.details}</summary>
          <p className="small muted">
            {ui.koreanChartsRunRight}
            {c.saryeong && (
              <>
                {' '}
                {pick(W, lang).atBirthTheRuling(STEM_KO[c.saryeong.stem], c.saryeong.stem, c.saryeong.role, c.saryeong.day, c.saryeong.term)}
              </>
            )}
          </p>
        </details>

        <AskPart title={v.elementsTitle}>
          <h3>
            {v.elementsTitle} <Term>오행</Term>
          </h3>
          <div className="saju-elements">
            {c.elements.map((e) => (
              <div key={e.element} className="saju-el" data-ask-as="line">
                <span className={`el-${EL_CLASS[e.element]}`}>
                  {el(e.element)} <span className="term-note small muted">{ELEMENT_KO[e.element]} {ELEMENT_HANJA[e.element]}</span>
                </span>
                <span className="bar"><span className={`fill bg-${EL_CLASS[e.element]}`} style={{ width: `${Math.min(100, e.percent * 2)}%` }} /></span>
                <span className="small">{v.seen(e.count)} · {e.percent}%</span>
              </div>
            ))}
          </div>
          <p className="small">
            {v.tests.season}: {c.strength.deukryeong ? v.tests.yes : v.tests.no} · {v.tests.seat}: {c.strength.deukji ? v.tests.yes : v.tests.no} · {v.tests.numbers}:{' '}
            {c.strength.deukse.yes ? v.tests.yes : v.tests.no}
            {c.strength.deuksi !== null && <> · {v.tests.hour}: {c.strength.deuksi ? v.tests.yes : v.tests.no}</>} · {v.support(c.strength.supportPercent)}
            {v.stop} {v.johu}: {v.list(Array.from(new Set(y.johu.map((s) => el(STEM_INFO[s].element)))))}
            {v.stop}{' '}
            <Term>
              득령 {c.strength.deukryeong ? '○' : '×'} · 득지 {c.strength.deukji ? '○' : '×'} · 득세 {c.strength.deukse.yes ? '○' : '×'}
              {c.strength.deuksi !== null && <> · 득시 {c.strength.deuksi ? '○' : '×'}</>} → {c.strength.ko} · 조후 {y.johu.map((s) => `${STEM_KO[s]}${s}`).join(' ')}
            </Term>
          </p>
        </AskPart>
        <AskPart title={v.daeunTitle}>
          <h3>
            {v.daeunTitle} <Term>대운</Term>
          </h3>
          <PeriodCards
            count={c.daeun.pillars.length}
            now={stretchIndex(c.daeun, now)}
            nowLabel={v.now}
            picked={picked}
            onPick={setPicked}
            hint={v.showYears}
            tone={(i) => `v-${c.daeun.pillars[i].verdict}`}
          >
            {(i) => {
              const p = c.daeun.pillars[i]
              return (
                <>
                  <span className="period-note muted">
                    {yearIn(p.startYear, lang)}–{yearIn(p.endYear + 1, lang)}
                  </span>
                  <span>{v.age(p.ageMan)}</span>
                  <span className="period-note muted">만 {p.ageMan} · 세는 {p.ageKorean}</span>
                  <span title={TEN_GOD_KO[p.stemGod].ko}>{pl.godShort[p.stemGod]}</span>
                  <span className="gz" data-ask-say={p.stem + p.branch}>
                    <span className={`el-${EL_CLASS[STEM_INFO[p.stem].element]}`}>{p.stem}</span>
                    <span className={`el-${EL_CLASS[BRANCH_INFO[p.branch].element]}`}>{p.branch}</span>
                  </span>
                  <span className="period-note muted">{STEM_KO[p.stem]}{BRANCH_KO[p.branch]}</span>
                  <span title={TEN_GOD_KO[p.branchGod].ko}>{pl.godShort[p.branchGod]}</span>
                  <span className={`verdict-tag ${p.verdict}`}>{w.verdictPlain[p.verdict]}</span>
                  <span className="period-note muted" title={STAGE_KO[p.stage].ko}>{pl.phase[p.stage]}</span>
                </>
              )
            }}
          </PeriodCards>
          <p className="small muted">
            {v.daeunNote}{' '}
            {lang === 'th'
              ? `(대운 ${c.daeun.forward ? '순행 เดินหน้า' : '역행 ถอยหลัง'} 대운수 ${c.daeun.daeunsu})`
              : `(대운 ${c.daeun.forward ? '순행, forwards' : '역행, backwards'}; 대운수 ${c.daeun.daeunsu}.)`}
          </p>

          <h3 ref={yearsRef} className="period-years">
            {open ? v.yearByYear(yearIn(open.startYear, lang), yearIn(open.endYear, lang)) : v.seunTitle} <Term>세운</Term>
          </h3>
          <table className="saju-years">
            <thead>
              <tr className="small">
                {v.seunCols.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {shown.map((s) => (
                <tr key={s.year} className={`v-${s.verdict}${s.year === yNow ? ' this-year' : ''}`}>
                  <td>{yearIn(s.year, lang)}</td>
                  <td>
                    {v.sign(el(STEM_INFO[s.stem].element), w.animal[s.branch])} <span className="saju-term">{gzKo(s.stem, s.branch)}</span>
                  </td>
                  <td className="small">
                    {v.then(pl.godShort[s.stemGod], pl.godShort[s.branchGod])} · {pl.phase[s.stage]} · {v.shinsal[s.byYear]}
                    {s.samjae && <div>{v.samjae[s.samjae]}</div>}
                    <span className="saju-term">
                      {TEN_GOD_KO[s.stemGod].ko} / {TEN_GOD_KO[s.branchGod].ko} · {STAGE_KO[s.stage].ko} · {s.byYear}
                      {s.samjae ? ` · ${s.samjae}` : ''}
                    </span>
                  </td>
                  <td className="small">
                    {w.verdictPlain[s.verdict]} <span className="saju-term">{koOnly(w.verdictKo[s.verdict])}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </AskPart>
        <p className="small muted">
          {lang === 'th' ? (
            <>
              <b>เวลา:</b> นาฬิกาเกาหลีตั้งตามเส้นแวง 135°E แต่โซลอยู่ราว 127°E ดวงอาทิตย์ที่โซลจึงช้ากว่านาฬิกาประมาณครึ่งชั่วโมง หมอดูและแอป 만세력 ของเกาหลีจึงหักออก 30 นาที แต่ละยามเลยเริ่มที่ 23:30 น. 01:30 น. ไปเรื่อยๆ แอปนี้นับแบบเดียวกัน ถ้าเกิดนอกเกาหลีจะปรับตามลองจิจูดของที่เกิด{' '}
              {k ? <>ดวงนี้นับเวลาเกิดเป็น {counted} น.{k.minutes ? ` (ห่างจากนาฬิกา ${k.minutes > 0 ? '+' : ''}${k.minutes} นาที)` : ''}</> : <>ดวงนี้ยังไม่รู้เวลาเกิด</>}
            </>
          ) : (
            <>
              <b>Time:</b> Korea's clocks follow 135°E, but Seoul lies near 127°E, so the sun in Seoul runs about half an hour behind the clock. Korean readers and 만세력 apps take off 30 minutes, so the hours change at 23:30, 01:30 and so on. This app does the same, and for a birth outside Korea it goes by the longitude of the birth place.{' '}
              {k ? <>This chart counts the birth time as {counted}{k.minutes ? ` (${k.minutes > 0 ? '+' : ''}${k.minutes} min from the clock)` : ''}.</> : <>The birth time of this chart is not known.</>}
            </>
          )}
        </p>
        <details className="tech">
          <summary>{v.details}</summary>
        <p className="small muted">
          {lang === 'th' ? (
            <>
              <b>ตำราที่ใช้:</b> แอปนี้ใช้ตำรา 자평 (子平) ซึ่งเป็นตำราหลักของเกาหลี คือ 양순음역 (ก้านหยินเดินช่วงชีวิตถอยหลัง) ก้านแฝงแบบ 월률분야 หา 용신 ด้วย 억부 (ชั่งกำลัง) ก่อน จะให้ 조후 (ปรับร้อนหนาว) นำก็ต่อเมื่อเกิดหน้าหนาวแล้วแทบไม่มีไฟ หรือเกิดหน้าร้อนแล้วแทบไม่มีน้ำ และแสดง 12신살 ทั้งจากกิ่งปีและกิ่งวัน
            </>
          ) : (
            <>
              <b>School choices:</b> this follows the mainstream Korean 자평 (子平) school: 양순음역 (yin stems run their life stages backwards), 월률분야 hidden stems, 용신 by 억부 (strength), with 조후 (climate) leading only when a winter chart has almost no fire or a summer chart almost no water, and 12신살 shown from both year and day branch.
            </>
          )}
        </p>
        </details>
      </section>
  )
}

export default function SajuView({ chart: base, name }: { chart: ChartResult; name?: string }) {
  const c = useMemo(() => sajuChart(base), [base])
  const [now] = useState(() => new Date())
  const [lang] = useLang()
  const reading = useMemo(() => sajuReading(c, now, lang), [c, now, lang])
  const yNow = sajuYearOf(now)
  const years = useMemo(() => seun(c, yNow, 5), [c, yNow])
  return (
    <>
      <ReadingView reading={reading} title={pick(W).profileReading} about={TWIN[lang]} chartBelow />
      <ChartPart system="saju">
        <SajuChartCard c={c} years={years} now={now} yNow={yNow} lang={lang} />
      </ChartPart>
      <CopyText text={sajuText(c, name, now)} />
    </>
  )
}
