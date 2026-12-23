import { ELEMENT_CN, type Element } from '../../core/ganzhi/index.ts'
import { STRUCTURE_ZH } from './strength.ts'
import type { ChartAnalysis } from './analysis.ts'
import { simplePillars, type PillarKey } from './pillars.ts'
import type { ChartResult } from '../../chart/engine/chart.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { andList, cap } from '../../core/text/index.ts'
import { thaiList } from '../../i18n/thai.ts'
import { BAZI_WORDS } from './words.ts'
import { patternKey } from './pattern.ts'
import { patternFacts, relFacts, strengthFacts, wayPicked } from './reading.ts'
import { PLAIN_CHART } from './plainChart.ts'
import { PLAIN_LUCK } from './plainLuck.ts'
import { PLAIN_ANALYSIS } from './plainAnalysis.ts'
import { BAZI_VIEW_WORDS as W } from './viewWords.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { termLang } from '../../i18n/termLang.ts'

/** A grey note after the plain words: the art's own term. */
function Term({ children }: { children: React.ReactNode }) {
  const [lang] = useLang()
  return <span className="small muted term-note" lang={termLang(children, lang)}>{children}</span>
}

function ElChip({ e, name, means }: { e: Element; name: string; means: string }) {
  return (
    <span className={`chip el-${e}`} title={means}>
      {name} <span className="muted">· {means}</span> <span className="cn muted">{ELEMENT_CN[e]}</span>
    </span>
  )
}

function Bars({ rows }: { rows: { label: React.ReactNode; percent: number; cls?: string; extra?: string }[] }) {
  const max = Math.max(...rows.map((r) => r.percent), 1)
  return (
    <div className="elements">
      {rows.map((r, i) => (
        <div key={i} className="el-row" data-ask-as="line">
          <span className="el-name">{r.label}</span>
          <div className="bar">
            <div className={`fill ${r.cls ?? 'bg-accent'}`} style={{ width: `${(r.percent / max) * 100}%` }} />
          </div>
          <span className="small">
            {r.percent}% {r.extra && <span className="muted">{r.extra}</span>}
          </span>
        </div>
      ))}
    </div>
  )
}

export default function ChartAnalysisView({ chart }: { chart: ChartResult }) {
  const a: ChartAnalysis = chart.analysis
  const s = a.help
  const picked = wayPicked(s)
  const [lang] = useLang()
  const w = pick(BAZI_WORDS, lang)
  const ui = pick(W, lang)
  const th = lang === 'th'
  const pa = PLAIN_ANALYSIS[lang]
  const pc = PLAIN_CHART[lang]
  const pl = PLAIN_LUCK[lang]
  const PILLAR = (k: PillarKey) => (th ? `เสา${w.pillarCap[k]}` : w.pillarCap[k])
  const areas = (ks: PillarKey[]) => {
    const xs = ks.map((k) => w.areaShort[k])
    const joined = th ? thaiList(xs) : andList(xs)
    return th ? joined : cap(joined)
  }
  const pf = patternFacts(a, simplePillars(chart))
  const patternGod = patternKey(a.pattern)
  return (
    <>
      <section className="card" data-ask>
        <h2>
          {pa.strengthTitle} <Term>身強弱 · 喜用神</Term>
        </h2>
        <p className="verdict">
          {pa.strength(s.label, s.supportPercent, s.chart)} <Term>{w.strength[s.label]}</Term>
        </p>
        <p>
          <b>{pa.patternLead}:</b> {patternGod ? w.patternPlain[patternGod][0] : w.patternName(patternGod, a.pattern.en)}{' '}
          <Term>
            <span className="cn">{a.pattern.zh}</span> {w.patternName(patternGod, a.pattern.en)}
          </Term>
        </p>
        <div className="chips-row" data-ask-as="line">
          <span className="small">
            <b>{pa.helps}</b> <Term>喜用</Term>
          </span>
          {s.favourable.map((e) => (
            <ElChip key={e} e={e} name={w.element[e]} means={pa.elementMeans[e]} />
          ))}
        </div>
        <div className="chips-row" data-ask-as="line">
          <span className="small">
            <b>{pa.goEasy}</b> <Term>忌</Term>
          </span>
          {s.unfavourable.map((e) => (
            <ElChip key={e} e={e} name={w.element[e]} means={pa.elementMeans[e]} />
          ))}
        </div>
        {picked && s.other && <p className="small">{w.balance.plainTwoWays(picked, s.other.favourable.slice(0, 2))}</p>}
        <details className="tech">
          <summary>{pa.details}</summary>
          <ul className="small">
            {w.reasoning(strengthFacts(s, chart.dayMaster.stem)).map((r) => (
              <li key={r}>{r}</li>
            ))}
            <li>{pf ? w.patternDetail(pf) : a.pattern.detail}</li>
          </ul>
          <p className="small muted">{w.strengthNote}</p>
        </details>
        <AskAi title={pa.strengthTitle} />
      </section>

      <section className="card two-col">
        <div data-ask>
          <h3>
            {w.tenGods.plainTitle} <Term>十神</Term>
          </h3>
          <Bars
            rows={a.tenGods.map((g) => ({
              label: (
                <>
                  {pl.godShort[g.key]}{' '}
                  <Term>
                    <span className="cn">{g.key}</span> {w.tenGod[g.key]}
                  </Term>
                </>
              ),
              percent: g.percent,
              extra: pa.points(g.points),
            }))}
          />
          <AskAi title={w.tenGods.plainTitle} />
        </div>
        <div data-ask>
          <h3>
            {pa.structuresTitle} <Term>五行結構</Term>
          </h3>
          <Bars
            rows={a.structures.map((x) => ({
              label: (
                <>
                  {pa.structure[x.key]}{' '}
                  <Term>
                    <span className="cn">{STRUCTURE_ZH[x.key]}</span> {w.structure[x.key]}
                  </Term>
                </>
              ),
              percent: x.percent,
              extra: pa.points(x.points),
            }))}
          />
          <AskAi title={pa.structuresTitle} />
        </div>
      </section>

      <section className="card" data-ask>
        <h2>
          {w.stars.plainTitle} <Term>神煞</Term>
        </h2>
        {a.stars.length === 0 ? (
          <p className="small muted">{ui.noCommonSymbolicStars}</p>
        ) : (
          <table className="table small">
            <thead>
              <tr>
                {pa.starCols.map((c) => (
                  <th key={c}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {a.stars.map((st, i) => (
                <tr key={i}>
                  <td>
                    {w.starName(st.zh)} <Term><span className="cn">{st.zh}</span></Term>
                  </td>
                  <td>
                    {pc.column[st.pillar]}{' '}
                    <Term>
                      {PILLAR(st.pillar)} <span className="cn">{st.branch}</span> · {pa.countedFrom(st.from.map((k) => w.pillarCap[k]))}
                    </Term>
                  </td>
                  <td>{w.starMeaning(st.zh)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <p className="small">{a.kongWang.hits.length > 0 ? pa.void(areas([...new Set(a.kongWang.hits.map((h) => h.pillar))])) : pa.noVoid}</p>
        <details className="tech">
          <summary>{pa.details}</summary>
          {th ? (
            <p className="small muted">
              กิ่งช่องว่าง 空亡: นับจากเสาวัน <span className="cn">{a.kongWang.byDay.join('')}</span> นับจากเสาปี{' '}
              <span className="cn">{a.kongWang.byYear.join('')}</span>
              {a.kongWang.hits.length > 0 &&
                ` ช่องว่างในดวงของคุณ: ${thaiList(a.kongWang.hits.map((h) => `${PILLAR(h.pillar)} ${h.branch} (นับจากเสา${w.pillarCap[h.by]})`))} เรื่องของเสาที่ตกช่องว่างมักมาช้า จนกว่าจะมีการชงหรือการประสานมาเติม`}
            </p>
          ) : (
            <p className="small muted">
              Void branches 空亡: by day pillar <span className="cn">{a.kongWang.byDay.join('')}</span>, by year pillar{' '}
              <span className="cn">{a.kongWang.byYear.join('')}</span>.
              {a.kongWang.hits.length > 0 &&
                ` Void in your chart: ${a.kongWang.hits.map((h) => `${PILLAR(h.pillar)} ${h.branch} (by ${h.by})`).join(', ')}. A void pillar's promise tends to feel empty until a clash or combination fills it.`}
            </p>
          )}
        </details>
        <AskAi title={w.stars.plainTitle} />
      </section>

      <section className="card" data-ask>
        <h2>
          {w.interactions.plainTitle} <Term>刑沖合害</Term>
        </h2>
        {a.interactions.length === 0 ? (
          <p className="small muted">{ui.noCombinationsOrClashes}</p>
        ) : (
          <ul className="small">
            {a.interactions.map((r, i) => {
              const where = areas(r.pillars as PillarKey[])
              return (
                <li key={i} className={`tone-${r.tone}`}>
                  {r.tone === 'harmony' ? pa.together(where) : r.tone === 'tension' ? pa.rub(where) : pa.mixed(where)}{' '}
                  <Term>
                    <span className="cn">{r.zh}</span> {w.relName(r.zh, r.en)}: {w.relDetail(relFacts(r))}
                  </Term>
                </li>
              )
            })}
          </ul>
        )}
        <AskAi title={w.interactions.plainTitle} />
      </section>

      <section className="card" data-ask>
        <h2>
          {w.palaces.plainTitle} <Term>宮位 · 命卦</Term>
        </h2>
        <table className="table small">
          <tbody>
            {chart.palaces.map((p) => (
              <tr key={p.zh}>
                <td>
                  {pa.palace[p.zh] ?? w.palaceName(p.zh, p.en)}{' '}
                  <Term>
                    <span className="cn">{p.zh}</span> {w.palaceName(p.zh, p.en)}
                  </Term>
                </td>
                <td>
                  {pc.naYin[p.naYin] ?? p.naYin}{' '}
                  <Term>
                    <span className="cn">
                      {p.pillar} {p.naYin}
                    </span>
                  </Term>
                </td>
                <td>{w.palaceMeaning(p.zh, p.meaning)}</td>
              </tr>
            ))}
            {a.mingGua && (
              <tr>
                <td>
                  {pa.gua}{' '}
                  <Term>
                    <span className="cn">命卦</span> {ui.mingGua}
                  </Term>
                </td>
                <td>
                  {w.direction(a.mingGua.bestDirection)}{' '}
                  <Term>
                    {a.mingGua.number} <span className="cn">{th ? a.mingGua.trigram.split(' ')[0] : a.mingGua.trigram}</span>
                  </Term>
                </td>
                {th ? (
                  <td>
                    กลุ่ม{w.guaGroup[a.mingGua.group]} ทิศประจำตัวคือทิศ{w.direction(a.mingGua.direction)} ทิศที่ดีที่สุดสำหรับเงินและสุขภาพ (生氣) คือทิศ
                    {w.direction(a.mingGua.bestDirection)}
                  </td>
                ) : (
                  <td>
                    Your best direction for money and health is {a.mingGua.bestDirection}, and your home direction is {a.mingGua.direction}.{' '}
                    <Term>
                      {a.mingGua.group} group, <span className="cn">生氣</span>
                    </Term>
                  </td>
                )}
              </tr>
            )}
          </tbody>
        </table>
        <AskAi title={w.palaces.plainTitle} />
      </section>
    </>
  )
}
