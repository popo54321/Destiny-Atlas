import { shortDate } from '../../i18n/dates.ts'
import { useMemo, useState } from 'react'
import type { ChartResult } from '../../chart/engine/chart.ts'
import { BRANCHES } from '../../core/ganzhi/index.ts'
import ChartPart from '../../reading/ChartPart.tsx'
import ReadingView from '../../reading/ReadingView.tsx'
import CopyText from '../../systems/CopyText.tsx'
import Board from './Board.tsx'
import Borders from './Borders.tsx'
import { palaceParagraph, ziweiReading, ziweiText } from './reading.ts'
import { reachText, readArea } from './areas.ts'
import { YearList, YearSteps, type YearMonth } from './YearSteps.tsx'
import { fixedMonth, lunarOf, ziweiChart, type ZiweiChart } from './chart.ts'
import type { MainStar } from './stars.ts'
import { monthPalace, periodFor } from './flow.ts'
import { pick, tr, useLang } from '../../i18n/lang.ts'
import { ZIWEI_WORDS } from './words.ts'
import { brightWord, starFull, starPlain, stagePlain, ZIWEI_VIEW } from './plainView.ts'
import './ziwei.css'
import { ZIWEI_VIEW_WORDS as W } from './viewWords.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'

export default function ZiweiView({ chart: base, name, personId }: { chart: ChartResult; name?: string; personId?: string }) {
  const chart = useMemo(() => ziweiChart(base), [base])
  const [lang] = useLang()
  const w = pick(ZIWEI_WORDS, lang)
  const [nowMs] = useState(() => Date.now())
  const today = useMemo(() => new Date(nowMs), [nowMs])
  const reading = useMemo(() => (chart ? ziweiReading(chart, today, lang) : null), [chart, today, lang])
  const now = useMemo((): YearMonth => {
    const l = lunarOf(today.getFullYear(), today.getMonth() + 1, today.getDate())
    return { year: l.year, month: fixedMonth(l.month, l.isLeap, l.day) }
  }, [today])
  const per = useMemo(() => (chart ? periodFor(chart, now.year) : null), [chart, now])
  // The year and month on the board. A new chart starts at today again.
  const [moved, setMoved] = useState<{ chart: ZiweiChart | null; at: YearMonth }>()
  const at = moved && moved.chart === chart ? moved.at : now
  const shown = useMemo(() => (chart ? periodFor(chart, at.year) : null), [chart, at])
  const [sel, setSel] = useState<number>()

  if (!chart || !reading || !per || !shown) {
    return (
      <section className="card">
        <h2>紫微斗數 · {pick(W).ziWeiDouShu}</h2>
        <p>
          {pick(W).needsBirthTime}
        </p>
      </section>
    )
  }
  const ming = chart.palaces[chart.ming]
  const selP = sel !== undefined ? chart.palaces[sel] : undefined
  const areaRead = selP && readArea(chart, selP, w)
  const v = ZIWEI_VIEW[lang]
  const yang = BRANCHES.indexOf(chart.input.yearBranch) % 2 === 0
  const body = chart.palaces[chart.body]
  const centre = (
    <>
      <div className="zw-c-title">
        {v.centreTitle}
        {name ? ` · ${name}` : ''} <span className="zw-cn">紫微斗數</span>
      </div>
      <div>
        {chart.birth && shortDate(chart.birth.solar, lang)} {lang === 'th' && chart.birth ? `${chart.birth.time}${chart.birth.sunTime ? ` (เวลาสุริยะ ${chart.birth.sunTime})` : ''}` : chart.birth?.clock}
      </div>
      <div className="muted">
        {lang === 'th'
          ? `จันทรคติ ${w.lunarText({ yearStem: chart.input.yearStem, yearBranch: chart.input.yearBranch, month: chart.input.lunarMonth, day: chart.input.lunarDay, isLeap: chart.input.isLeap })} ยาม ${chart.input.hourBranch}`
          : `Lunar ${chart.birth?.lunarText}, ${chart.input.hourBranch} hour`}
      </div>
      <div>
        {tr(chart.input.gender === 'male' ? { en: W.en.male, th: W.th.male } : { en: W.en.female, th: W.th.female })}
        {' · '}
        {v.direction(chart.forward)} <span className="small muted">({v.yinYang(yang)})</span>
      </div>
      <div>
        {v.bureau}: <b>{w.bureau[chart.bureau.n]}</b> <span className="zw-cn">{chart.bureau.name}</span>
      </div>
      <div>
        {v.body}: <b>{v.box[body.name]}</b>{' '}
        <span className="zw-cn">
          命宮 {ming.stem}
          {ming.branch} · 身宮 {body.branch}
        </span>
      </div>
      <div>
        {v.guides}: {starFull(chart.mingZhu, w)}{pick(W, lang).and}{starFull(chart.shenZhu, w)}{' '}
        <span className="zw-cn">
          命主 {chart.mingZhu} · 身主 {chart.shenZhu}
        </span>
      </div>
      <div className="zw-c-now">
        {v.now(per.age)} <span className="zw-cn">{per.yearStem}{per.yearBranch}</span>
      </div>
    </>
  )
  return (
    <>
      {personId && <Borders key={personId} base={base} personId={personId} today={today} />}
      <ReadingView reading={reading} title={pick(W).profileReading} chartBelow />
      <ChartPart system="ziwei">
        <section className="card zw-chart">
          <h2>
            {v.title} <span className="small muted">紫微斗數</span>
          </h2>
          <p className="small muted">
            {v.intro} {!v.key && <span className="zw-cn">{v.introTerms}</span>}
          </p>
          {v.key && (
            <details className="tech">
              <summary>วิธีอ่านสีและเครื่องหมาย</summary>
              <p className="small muted">
                {v.key} <span className="zw-cn">{v.introTerms}</span>
              </p>
            </details>
          )}
          <YearSteps chart={chart} at={at} now={now} onChange={(to) => setMoved({ chart, at: to })} />
          <Board chart={chart} marks={{ decade: shown.decade?.pos, year: shown.year, minor: shown.minor, month: monthPalace(chart, shown.yearBranch, at.month), yearHua: Object.fromEntries(shown.yearHua.map((h) => [h.star, h.hua])) }} selected={sel} onSelect={(p) => setSel(p === sel ? undefined : p)} centre={centre} />
          {selP && (
            <div className="zw-detail" data-ask>
              <h3>
                {w.plainArea[selP.name].short} <span className="zw-cn">{selP.name}</span>
              </h3>
              <p>{areaRead!.like}{areaRead!.lent ? ` ${w.areas.softly}` : ''}</p>
              {areaRead!.weigh && <p>{areaRead!.weigh}</p>}
              <p>{areaRead!.todo}</p>
              <details className="tech">
              <summary>{w.areas.more}</summary>
              <p>{palaceParagraph(chart, selP, w)}</p>
              <p>{reachText(chart, selP, w)}</p>
              <ul className="small">
                {selP.stars.map((s) => (
                  <li key={s.name}>
                    <b>{starPlain(s.name, w, v, lang)}</b> <span className="zw-cn">{s.name}</span>
                    {': '}
                    {s.kind === 'main' ? w.mainStar[s.name as MainStar].gloss : s.kind === 'minor' ? w.minor[s.name] : w.aux[s.name].text}
                    {s.brightness && (
                      <>
                        {' · '}
                        {brightWord(s, v)} <span className="zw-cn">{s.brightness}</span>
                      </>
                    )}
                    {s.hua && (
                      <>
                        {' · '}
                        {v.hua[s.hua]} <span className="zw-cn">化{s.hua}</span>
                      </>
                    )}
                  </li>
                ))}
                {selP.changsheng && (
                  <li>
                    {v.cycle}: {stagePlain(selP.changsheng, lang)}{' '}
                    <span className="zw-cn">
                      長生 {selP.changsheng} · 博士 {selP.boshi}
                    </span>
                  </li>
                )}
              </ul>
              </details>
              <AskAi title={w.plainArea[selP.name].short} />
            </div>
          )}
          <YearList chart={chart} per={shown} month={at.month} />
          <details className="tech">
            <summary>{v.details}</summary>
            <p className="small muted">{w.schoolNote}</p>
          </details>
        </section>
      </ChartPart>
      <CopyText text={ziweiText(chart, name, today)} />
    </>
  )
}
