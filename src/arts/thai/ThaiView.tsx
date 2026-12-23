import { SIGN_TH, lowerFirst } from '../../core/text/index.ts'
import { useMemo } from 'react'
import type { ChartResult } from '../../chart/engine/chart.ts'
import ChartPart from '../../reading/ChartPart.tsx'
import ReadingView from '../../reading/ReadingView.tsx'
import CopyText from '../../systems/CopyText.tsx'
import { DAY_PLANET_BODY, DAY_PLANET_EN, DAY_PLANET_TH, S, THAI_DIGIT, mahaNowNext, rasiSvg, thaiOf, SIGN_EN, lunarEn, type ThaiChart } from './thai.ts'
import { ANIMAL_TH, ANIMAL_YEAR_EN } from './animals.ts'
import { certificateYearOf } from '../../sections/birth/chong.ts'
import { THAI_VIEW } from './plainView.ts'
import { plainLed } from '../../systems/plainLed.ts'
import { Head, Note } from '../../systems/PlainTerm.tsx'
import { thaiReading, thaiText } from './reading.ts'
import { THAI_COLOUR } from './lucky.ts'
import { THAI_WORDS } from './words.ts'
import '../../chart/chart.css'
import { pick, useLang } from '../../i18n/lang.ts'
import './thai.css'
import { shortDate } from '../../i18n/dates.ts'
import { eraYear } from '../../i18n/years.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { AskPart } from '../../shared/askai/AskPart.tsx'
import { Fold } from '../../shared/answer/Fold.tsx'
import { STRENGTH, changeSoon, stretches } from './chapter.ts'
import { DEEPER_WORDS } from './deeperWords.ts'
import { OtherSites } from './OtherSites.tsx'
import { weigh } from './weigh.ts'

export default function ThaiView({ chart: base, name }: { chart: ChartResult; name?: string }) {
  const [lang] = useLang()
  const chart = thaiOf(base)
  return chart ? <ThaiFor chart={chart} base={base} name={name} /> : <p className="card">{THAI_VIEW[lang].outside}</p>
}

function ThaiFor({ chart, base, name }: { chart: ThaiChart; base: ChartResult; name?: string }) {
  const [lang] = useLang()
  const th = lang === 'th'
  const w = pick(THAI_WORDS, lang)
  const reading = useMemo(() => thaiReading(chart, lang), [chart, lang])
  // The animal a birth certificate can carry, one ahead of the chart's for about four months of the year.
  const paper = ANIMAL_TH[(certificateYearOf(chart.birth) + 8) % 12]
  const shown = useMemo(() => plainLed(reading), [reading])
  const svg = useMemo(() => rasiSvg(chart), [chart])
  const wd = w.weekday[chart.weekday.planet]
  /** The weekday's colour, beside its name: as the colour of the name itself some can't be read. */
  const dot = <span className="luck-dot" style={{ background: THAI_COLOUR[chart.weekday.planet].hex }} aria-hidden="true" />
  const v = THAI_VIEW[lang]
  const deeper = DEEPER_WORDS[lang]
  // With houses the column gives each planet's one conclusion; without a birth time, only how strong it is.
  const strength = chart.houses ? deeper.weigh.col : v.col.strength
  return (
    <>
      <ReadingView reading={shown} title={v.yourReading} chartBelow />
      <ChartPart system="thai">
        <section className="card thai-chart">
          <div className="western-top">
            {svg ? (
              <div className="rasi" role="img" aria-label={v.thaiBirthChartDrawing} dangerouslySetInnerHTML={{ __html: svg }} />
            ) : null}
            <div className="western-side">
              <h2>
                {v.title[0]} <Note>{v.title[1]}</Note>
              </h2>
              {th ? (
                <p>
                  เกิด{dot} <b>วัน{chart.weekday.dayTh}</b> · {chart.lunar.label} · ปี{chart.animal} · {eraYear(chart.birth.year, 'th')}
                </p>
              ) : (
                <p>
                  {v.born} {dot} <b>{wd.day}</b> <Note>({chart.weekday.dayTh})</Note> · {v.moonDate}: {lunarEn(chart.lunar)} <Note>({chart.lunar.label})</Note> · {v.animalYear} {chart.animalEn}{' '}
                  <Note>(ปี{chart.animal})</Note> · {v.buddhistYear} {chart.be}
                </p>
              )}
              {chart.lagna && (
                <p>
                  {v.rising[0]}: <b>{th ? w.sign(chart.lagna.sign) : SIGN_EN[chart.lagna.sign]}</b>{' '}
                  <Note>
                    {v.rising[1]} {th ? '' : SIGN_TH[chart.lagna.sign]} {chart.lagna.degree}°
                  </Note>
                </p>
              )}
              {chart.tanusesh ? (
                <p>
                  {v.wellPlanet[0]}: <b>{th ? `ดาว${DAY_PLANET_TH[chart.tanusesh]}` : DAY_PLANET_EN[chart.tanusesh]}</b>
                  {v.wellMeans}
                  {w.plainBody[DAY_PLANET_BODY[chart.tanusesh]].label}{' '}
                  <Note>
                    {v.wellPlanet[1]} {THAI_DIGIT[chart.tanusesh]} {th ? '' : DAY_PLANET_TH[chart.tanusesh]}
                  </Note>
                </p>
              ) : null}
              {paper !== chart.animal && <p className="small muted">{v.certificate(th ? paper : ANIMAL_YEAR_EN[ANIMAL_TH.indexOf(paper)])}</p>}
              {!chart.timeKnown && <p className="small muted">{v.noTime}</p>}
              {chart.timeKnown && !chart.lagna && <p className="small muted">{chart.lagnaPolar ? w.core.polar : v.noPlace}</p>}
              {chart.lagnaNear && <p className="small">{w.core.plainNear(chart.lagnaNear)}</p>}
              {chart.lagnaTimes === 'latitude' && <p className="small muted">{w.core.lagnaAbroad}</p>}
              {chart.lagnaFrom === 'bangkok' && <p className="small muted">{v.bangkok}</p>}
              <p className="small muted">{v.legend}</p>
              <details className="tech small">
                <summary>{v.details}</summary>
                {v.method}
              </details>
            </div>
          </div>
          <div className="table-wrap">
            <table className="planet-table thai-planets stack">
              <thead>
                <tr>
                  <th><Head l={v.col.planet} /></th>
                  <th><Head l={v.col.house} /></th>
                  <th><Head l={strength} /></th>
                  <th><Head l={v.col.star} /></th>
                </tr>
              </thead>
              <tbody>
                {chart.planets.map((p) => {
                  const verdict = weigh(p)
                  return (
                    <tr key={p.key}>
                      <td>
                        <b>{th ? `ดาว${p.th}` : p.en}</b> <Note>{THAI_DIGIT[p.num]}{th ? '' : ` ${p.th}`}</Note>
                        <div className="small">{w.plainBody[p.key].label}</div>
                        <div className="small">
                          {th ? `${v.inSign}${SIGN_TH[p.sign]}` : `${v.inSign} ${SIGN_EN[p.sign]}`}{' '}
                          <Note>
                            {th ? '' : `${SIGN_TH[p.sign]} `}
                            {p.degree}°{String(p.minute).padStart(2, '0')}′
                          </Note>
                        </div>
                        {p.retrograde ? <div className="small muted">{v.retro}</div> : null}
                      </td>
                      <td data-label={v.col.house[0]}>{p.house ? <>{w.plainArea[p.house - 1]} <Note>{v.houseTerm(p.house, S.HOUSE_TH[p.house - 1])}</Note></> : '–'}</td>
                      <td className="small" data-label={strength[0]}>
                        {verdict ? <div>{deeper.weigh.verdict[verdict]}</div> : null}
                        {p.dignities.length ? (
                          p.dignities.map((d) => (
                            <div key={d} className={verdict ? 'muted' : undefined}>
                              {v.dignity[d]} <Note>{S.DIGNITY_TH[d]}</Note>
                            </div>
                          ))
                        ) : verdict ? null : (
                          <span className="muted">{v.ordinary}</span>
                        )}
                      </td>
                      <td className="small" data-label={v.col.star[0]}>
                        {v.reuk[p.nakshatra.reuk]} <Note>{p.nakshatra.th}</Note>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <OtherSites base={base} chart={chart} />
          <AskPart title={v.taksaTitle[0]}>
            <h3>
              {v.taksaTitle[0]} <Note>{v.taksaTitle[1]}</Note>
            </h3>
            <p className="small">{v.taksaIntro}</p>
            <div className="taksa-grid">
              {(Object.keys(chart.taksa) as (keyof typeof chart.taksa)[]).map((k) => {
                const p = chart.taksa[k]
                const bad = k === 'กาลกิณี'
                return (
                  <div key={k} data-ask-as="line" className={`taksa-cell${bad ? ' bad' : ''}`} style={{ borderColor: THAI_COLOUR[p].hex }}>
                    <div className="taksa-place">{v.taksaPlace[k]}</div>
                    <div className="small muted">{k}</div>
                    <div className="small"><span className="swatch" style={{ background: THAI_COLOUR[p].hex }} /> <b>{th ? `สี${THAI_COLOUR[p].name.th}` : THAI_COLOUR[p].name.en}</b>{bad ? <span className="bad-text"> · {v.avoid}</span> : null}</div>
                    <div className="small muted">{th ? `ดาว${DAY_PLANET_TH[p]}` : DAY_PLANET_EN[p]} {THAI_DIGIT[p]}</div>
                  </div>
                )
              })}
            </div>
          </AskPart>
          <LifeChapter chart={chart} />
        </section>
      </ChartPart>
      <CopyText text={thaiText(chart, name)} />
    </>
  )
}

/** ดาวเสวยอายุ: the life chapter now, the years it covers, the shorter stretch (ดาวแทรก) inside it, the next one, and all eight on a bar. */
export function LifeChapter({ chart }: { chart: ThaiChart }) {
  const [lang] = useLang()
  const w = pick(THAI_WORDS, lang)
  const v = THAI_VIEW[lang].chapter
  const d = DEEPER_WORDS[lang].chapter
  const { main, sub } = stretches(chart)
  const soon = changeSoon(chart)
  const { index, now, next, ends } = mahaNowNext(chart)
  const date = (d: { year: number; month: number; day: number }) => shortDate(d, lang)
  if (!now) return null
  const name = (p: keyof typeof DAY_PLANET_TH) => (lang === 'th' ? `ดาว${DAY_PLANET_TH[p]}` : DAY_PLANET_EN[p])
  const place = (k: typeof main.place) => (lang === 'th' ? THAI_VIEW.th.taksaPlace[k] : lowerFirst(THAI_VIEW.en.taksaPlace[k]))
  const same = sub.planet === main.planet
  const act = (p: typeof main.planet) => ({ planet: name(p), n: STRENGTH[p] })
  const days = [main.planet, ...(same ? [] : [sub.planet])].map((p) => w.plainDay[p].name)
  return (
    <div className="thai-chapter" data-ask>
      <h3>
        {v.title[0]} <Note>{v.title[1]}</Note>
      </h3>
      <p className="small">{v.intro}</p>
      <p>
        <b>{v.now({ theme: w.plainMaha[now.lord].theme, from: date(now.start), to: date(now.end), ageFrom: now.startAge, ageTo: ends[index] })}</b>{' '}
        {w.plainMaha[now.lord].tip} {d.main[main.tone](place(main.place))} <Note>{v.term(name(now.lord), DAY_PLANET_TH[now.lord])}</Note>
      </p>
      <p>
        {same ? d.same(date(sub.end)) : d.sub(w.plainMaha[sub.planet].theme, date(sub.end))} {d.subTone[sub.tone]} <Note>{d.subTerm(name(sub.planet), sub.place)}</Note>
      </p>
      <p className="small">
        {soon ? <b>{d.soon(soon)} </b> : null}
        {next ? v.next({ theme: w.plainMaha[next.lord].theme, from: date(next.start), age: next.startAge }) : v.last}
        {next ? <Note>{v.term(name(next.lord), DAY_PLANET_TH[next.lord])}</Note> : null}
      </p>
      <div
        className="chapter-bar"
        role="img"
        aria-label={v.bar}
        data-ask-say={chart.mahaRound.map((r, i) => `${r.startAge}–${ends[i]}: ${w.plainMaha[r.lord].theme} (${name(r.lord)})`).join('\n')}
      >
        {chart.mahaRound.map((r, i) => (
          <div
            key={r.lord}
            className={`chapter-seg${i === index ? ' now' : ''}`}
            style={{ flexGrow: ends[i] - r.startAge, background: THAI_COLOUR[r.lord].hex }}
            title={`${name(r.lord)} · ${date(r.start)} – ${date(r.end)}`}
          >
            <span>{THAI_DIGIT[r.lord]}</span>
          </div>
        ))}
      </div>
      <div className="chapter-ages small muted" aria-hidden="true">
        {chart.mahaRound.map((r, i) => (
          <span key={r.lord} style={{ flexGrow: ends[i] - r.startAge }} className={i === index ? 'now' : ''}>
            {r.startAge}
          </span>
        ))}
      </div>
      <p className="small muted">{v.bar}</p>
      <Fold title={d.doTitle}>
        {d.doLines(act(main.planet), same ? null : act(sub.planet)).map((x) => (
          <p key={x}>{x}</p>
        ))}
        <p>
          <a href="#birthday">{d.doLink(days)}</a>
        </p>
      </Fold>
      <AskAi title={v.title[0]} />
    </div>
  )
}
