import { shortDate, yearIn } from '../../i18n/dates.ts'
import { useMemo, useState } from 'react'
import { BRANCH_INFO, ELEMENT_CN, STEM_INFO, type TenGod } from '../../core/ganzhi/index.ts'
import { assessPillar, flowYears } from './flow.ts'
import { lifeStage, type ChartResult } from '../../chart/engine/chart.ts'
import ChartAnalysisView from './ChartAnalysisView.tsx'
import { pick, useLang } from '../../i18n/lang.ts'
import { BAZI_WORDS, type BaziWords } from './words.ts'
import { flowNoteFacts, relFacts } from './reading.ts'
import { stretchIndex } from './luckNow.ts'
import PeriodCards from '../../core/ui/PeriodCards.tsx'
import { usePickedInView } from '../../core/ui/pickedInView.ts'
import { pad2 } from '../../core/time/index.ts'
import { PLAIN_LUCK, plainFacts } from './plainLuck.ts'
import { PLAIN_CHART } from './plainChart.ts'
import { BAZI_VIEW_WORDS as W } from './viewWords.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'


function God({ g, w, plain }: { g: TenGod; w: BaziWords; plain: string }) {
  return (
    <span className="god" title={w.tenGod[g]}>
      <b>{plain}</b>{' '}
      <span className="small muted">
        <span className="cn">{g}</span> {w.tenGod[g]}
      </span>
    </span>
  )
}

/** A grid row heading: the plain words, with the term underneath. */
function RowHead({ label }: { label: [string, string] }) {
  return (
    <div className="rowhead">
      {label[0]}
      <span className="term">{label[1]}</span>
    </div>
  )
}

export default function ChartView({ chart, currentYear }: { chart: ChartResult; currentYear: number }) {
  const [today] = useState(() => new Date())
  const nowIdx = stretchIndex(chart.luck, today)
  // Traditional layout reads right to left: Hour, Day, Month, Year.
  const cols = [...chart.pillars].reverse()
  const dm = chart.dayMaster
  const u = chart.usedLocalTime
  const a = chart.analysis
  const simple = useMemo(() => chart.pillars.map((p) => ({ key: p.key, stem: p.stem, branch: p.branch })), [chart])
  const luckAssess = useMemo(
    () => chart.luck.pillars.map((l) => assessPillar(l.stem, l.branch, simple, a.strength)),
    [chart, simple, a.strength],
  )
  const [picked, setPicked] = useState<number | null>(null)
  const yearsRef = usePickedInView<HTMLHeadingElement>(picked)
  const [lang] = useLang()
  const w = pick(BAZI_WORDS, lang)
  const ui = pick(W, lang)
  const pl = PLAIN_LUCK[lang]
  const pc = PLAIN_CHART[lang]

  return (
    <>
      <section className="card" data-ask>
        <h2>{ui.fourPillars}</h2>
        <p className="small muted">
          {ui.dayMaster}{' '}
          <b className={`cn el-${dm.element}`}>
            {dm.stem} {STEM_INFO[dm.stem].pinyin}
          </b>{' '}
          · {w.polEl(dm.polarity, dm.element)}
          {ui.dayAndHourPillars}
          {chart.input.useTrueSolarTime ? ui.trueSolarTime : ui.clockTime}{' '}
          {shortDate(u, lang)}
          {chart.input.time && ` ${pad2(u.hour)}:${pad2(u.minute)}`}
          {chart.solarCorrectionMinutes !== 0 &&
            (pick(W, lang).minFromClock(chart.solarCorrectionMinutes > 0 ? '+' : '', chart.solarCorrectionMinutes))}
          {lang === 'th' ? '' : '.'}
        </p>
        <p className="small">{pc.intro}</p>
        <p className="small">
          <b>{w.polEl(dm.polarity, dm.element)}</b>: {w.dayMaster[dm.stem].image}
        </p>
        <div className="pillars" data-ask-cols={cols.length + 1} style={{ gridTemplateColumns: `8rem repeat(${cols.length}, minmax(0, 1fr))` }}>
          <div className="rowhead" />
          {cols.map((p) => (
            <div key={p.key} className="colhead">
              {lang === 'th' ? `เสา${w.pillarCap[p.key]}` : w.pillarCap[p.key]}
              <span className="term">{pc.column[p.key]}</span>
            </div>
          ))}

          <RowHead label={pc.row.god} />
          {cols.map((p) => (
            <div key={p.key}>
              {p.stemTenGod ? (
                <God g={p.stemTenGod} w={w} plain={pl.godShort[p.stemTenGod]} />
              ) : (
                <span className="dm-tag">
                  <b>{pc.you}</b> <span className="small muted">{ui.dayMaster}</span>
                </span>
              )}
            </div>
          ))}

          <RowHead label={pc.row.stem} />
          {cols.map((p) => (
            <div key={p.key} className={`char el-${p.stemElement}`}>
              <span className="cn big">{p.stem}</span>
              <span className="small">
                {STEM_INFO[p.stem].pinyin} · {w.polEl(STEM_INFO[p.stem].polarity, p.stemElement)}
              </span>
            </div>
          ))}

          <RowHead label={pc.row.branch} />
          {cols.map((p) => (
            <div key={p.key} className={`char el-${p.branchElement}`}>
              <span className="cn big">{p.branch}</span>
              <span className="small">
                {BRANCH_INFO[p.branch].pinyin} · {w.animal[p.branch]} · {w.element[p.branchElement]}
              </span>
            </div>
          ))}

          <RowHead label={pc.row.hidden} />
          {cols.map((p) => (
            <div key={p.key} className="hidden-stems">
              {p.hidden.map((h) => (
                <div key={h.stem} className={h.role}>
                  <span className={`cn el-${h.element}`}>{h.stem}</span> <God g={h.tenGod} w={w} plain={pl.godShort[h.tenGod]} />
                </div>
              ))}
            </div>
          ))}

          <RowHead label={pc.row.naYin} />
          {cols.map((p) => (
            <div key={p.key} className="small">
              {pc.naYin[p.naYin] ?? p.naYin} <span className="cn muted">{p.naYin}</span>
            </div>
          ))}

          <RowHead label={pc.row.stage} />
          {cols.map((p) => (
            <div key={p.key} className="small">
              {pl.phase[p.lifeStage] ?? p.lifeStage}{' '}
              <span className="muted">
                <span className="cn">{p.lifeStage}</span> {w.lifeStage[p.lifeStage]}
              </span>
            </div>
          ))}

          <RowHead label={pc.row.selfSitting} />
          {cols.map((p) => {
            const st = a.selfSitting.find((x) => x.pillar === p.key)?.stage ?? ''
            return (
              <div key={p.key} className="small">
                {pl.phase[st] ?? st}{' '}
                <span className="muted">
                  <span className="cn">{st}</span> {w.lifeStage[st]}
                </span>
              </div>
            )
          })}

          <RowHead label={pc.row.stars} />
          {cols.map((p) => {
            const here = a.stars.filter((s) => s.pillar === p.key)
            const voids = a.kongWang.hits.filter((h) => h.pillar === p.key)
            return (
              <div key={p.key} className="small">
                {here.map((s, i) => (
                  <div key={i} title={w.starMeaning(s.zh)}>
                    {w.starName(s.zh)} <span className="cn muted">{s.zh}</span>
                  </div>
                ))}
                {voids.length > 0 && (
                  <div className="void">
                    {ui.emptySpot} <span className="cn">空亡</span>
                  </div>
                )}
                {here.length === 0 && voids.length === 0 && <span className="muted">{ui.none}</span>}
              </div>
            )
          })}
        </div>
        <AskAi title={ui.fourPillars} />
      </section>

      <ChartAnalysisView chart={chart} />

      <section className="card" data-ask>
        <h2>{ui.fiveElementBalance}</h2>
        <div className="elements">
          {chart.elements.map((e) => (
            <div key={e.element} className="el-row" data-ask-as="line">
              <span className={`el-name el-${e.element}`}>
                {w.element[e.element]} <span className="cn muted">{ELEMENT_CN[e.element]}</span>
              </span>
              <div className="bar">
                <div className={`fill bg-${e.element}`} style={{ width: `${e.percent}%` }} />
              </div>
              <span className="small">
                {e.percent}% <span className="muted">({pick(W, lang).visible(e.count)})</span>
              </span>
            </div>
          ))}
        </div>
        {lang === 'th' ? (
          <details className="tech">
            <summary>{ui.detailsForBaziReaders}</summary>
            <p className="small muted">{ui.visibleStemsAndBranches}</p>
          </details>
        ) : (
          <p className="small muted">{ui.visibleStemsAndBranches}</p>
        )}
        <AskAi title={ui.fiveElementBalance} />
      </section>

      {(
        <section className="card" data-ask>
          <h2>{ui.yourLifeInTen}</h2>
          {lang === 'th' ? (
            <p className="small muted">
              ช่วงสิบปีแรกของคุณเริ่มหลังเกิด {chart.luck.startAfter.years} ปี {chart.luck.startAfter.months} เดือน{' '}
              {chart.luck.startAfter.days} วัน ราววันที่ {shortDate(chart.luck.startDate, lang)} แล้วเปลี่ยนช่วงใหม่ทุกสิบปี
              (วัยจรของคุณ{chart.luck.forward ? 'เดินหน้า' : 'เดินถอยหลัง'})
            </p>
          ) : (
            <p className="small muted">
              Your first ten-year period starts {chart.luck.startAfter.years} years{' '}
              {chart.luck.startAfter.months} months {chart.luck.startAfter.days} days after birth, around{' '}
              {shortDate(chart.luck.startDate, lang)}, and each new one starts ten years later.
              (The periods run {chart.luck.forward ? 'forward' : 'backward'} through the cycle.)
            </p>
          )}
          <PeriodCards
            count={chart.luck.pillars.length}
            now={currentYear > 0 ? nowIdx : -1}
            nowLabel={ui.now}
            picked={picked}
            onPick={setPicked}
            hint={ui.showTheTenYears}
            tone={(i) => `v-${luckAssess[i]?.verdict}`}
          >
            {(i) => {
              const l = chart.luck.pillars[i]
              const stage = lifeStage(chart.dayMaster.stem, l.branch)
              return (
                <>
                  <span className="period-note muted">
                    {yearIn(l.startYear, lang)}–{yearIn(l.endYear + 1, lang)}
                  </span>
                  <span>
                    {ui.age} {l.startAge}
                  </span>
                  <span title={w.tenGod[l.stemTenGod]}>{pl.godShort[l.stemTenGod]}</span>
                  <span className="gz" data-ask-say={l.stem + l.branch}>
                    <span className={`el-${STEM_INFO[l.stem].element}`}>{l.stem}</span>
                    <span className={`el-${BRANCH_INFO[l.branch].element}`}>{l.branch}</span>
                  </span>
                  <span title={w.tenGod[l.branchTenGod]}>{pl.godShort[l.branchTenGod]}</span>
                  {luckAssess[i] && <span className={`verdict-tag ${luckAssess[i].verdict}`}>{w.verdict[luckAssess[i].verdict]}</span>}
                  <span className="period-note muted" title={stage}>{pl.phase[stage]}</span>
                </>
              )
            }}
          </PeriodCards>
          <p className="small muted" data-no-ask>
            {ui.periodTapHelp}
          </p>
          {(() => {
            const idx = picked ?? nowIdx
            const l = chart.luck.pillars[idx]
            if (!l) return null
            const years = flowYears(l.startYear, l.endYear, chart.input.date.year, simple, a.strength)
            return (
              <>
                <h3 ref={yearsRef} className="period-years">
                  {ui.yearByYear(yearIn(l.startYear, lang), yearIn(l.endYear, lang))}{' '}
                  <span className="small muted">
                    ({ui.yearlyPillarsIn} <span className="cn">{l.stem + l.branch}</span>)
                  </span>
                </h3>
                {luckAssess[idx] && (
                  <p className="plain-period">{pl.period(plainFacts(luckAssess[idx], a.strength), { from: yearIn(l.startYear, lang), to: yearIn(l.endYear + 1, lang), mid: yearIn(l.startYear + 5, lang) })}</p>
                )}
                <table className="table small luck-years">
                  <thead>
                    <tr>
                      <th>{ui.year}</th>
                      <th>{ui.overall}</th>
                      <th>{ui.whatToExpect}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {years.map((y) => (
                      <tr key={y.year} className={y.year === currentYear ? 'this-year' : ''}>
                        <td>
                          {yearIn(y.year, lang)}{' '}
                          <span className="muted">
                            {ui.age} {y.age}
                          </span>
                        </td>
                        <td>
                          <span className={`verdict-tag ${y.verdict}`}>{w.verdict[y.verdict]}</span>
                        </td>
                        <td>
                          {pl.year(plainFacts(y, a.strength))}
                          <details className="tech">
                            <summary>{ui.detailsForBaziReaders}</summary>
                            <span className="cn" data-ask-say={y.stem + y.branch}>
                              <span className={`el-${y.stemElement}`}>{y.stem}</span>
                              <span className={`el-${y.branchElement}`}>{y.branch}</span>
                            </span>{' '}
                            · {w.tenGod[y.stemTenGod]} / {w.tenGod[y.branchTenGod]} ·{' '}
                            {[...w.flowNotes(flowNoteFacts(y, a.strength)), ...y.relations.filter((r) => r.type !== 'clash').map((r) => `${r.zh} ${w.relDetail(relFacts(r))}`)].join(
                              lang === 'th' ? ' / ' : '; ',
                            )}
                          </details>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            )
          })()}
          <AskAi title={ui.yourLifeInTen} />
        </section>
      )}

      {chart.notes.length > 0 && (
        <section className="card notes">
          <h3>{ui.notes}</h3>
          <ul className="small">
            {chart.notes.map((n) => (
              <li key={n}>{w.engineNote(n)}</li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}
