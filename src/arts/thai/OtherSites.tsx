// Why another site may show another chart (ROADMAP J78): one line on the chart saying what would
// differ, and behind a tap the same birth by the Indian calculation (ลาหิรี) next to the app's own.
import { useMemo } from 'react'
import type { ChartResult } from '../../chart/engine/chart.ts'
import { SIGN_TH } from '../../core/text/index.ts'
import { useLang } from '../../i18n/lang.ts'
import { Fold } from '../../shared/answer/Fold.tsx'
import { HOUSE_PART } from './dailyTexts.ts'
import { DEEPER_WORDS } from './deeperWords.ts'
import { otherSites, type SignPair } from './otherSites.ts'
import { BODY_EN, S, SIGN_EN, type ThaiChart } from './thai.ts'
import { TWO_WAYS } from './twoWays.ts'
import { THAI_WORDS } from './words.ts'

export function OtherSites({ base, chart }: { base: ChartResult; chart: ThaiChart }) {
  const [lang] = useLang()
  const th = lang === 'th'
  const w = DEEPER_WORDS[lang].sites
  const t = THAI_WORDS[lang]
  const x = useMemo(() => otherSites(base, chart), [base, chart])
  const sign = (s: number) => (th ? `ราศี${SIGN_TH[s]}` : SIGN_EN[s])
  const name = (k: SignPair['key']) => (k === 'ascendant' ? w.rising : th ? `ดาว${S.BODY_TH[k]}` : BODY_EN[k])
  const lagna = x.differ.find((r) => r.key === 'ascendant')
  const cell = (s: number, house?: number) => (
    <>
      {sign(s)}
      {house ? <div className="small muted">{HOUSE_PART[house - 1][lang]}</div> : null}
    </>
  )
  return (
    <div className="thai-sites">
      <p className="small">{x.differ.length ? w.differ(x.differ.map((r) => name(r.key))) : w.same}</p>
      <Fold title={w.title}>
        {lagna && w.risingTwo(sign(lagna.ours), t.signText[lagna.ours].lagna, sign(lagna.theirs), t.signText[lagna.theirs].lagna).map((x) => <p key={x}>{x}</p>)}
        <p>
          {TWO_WAYS[lang].ours} {TWO_WAYS[lang].indian} {TWO_WAYS[lang].stay}
        </p>
        <table className="thai-both">
          <thead>
            <tr>
              {w.col.map((c) => (
                <th key={c} scope="col">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {x.rows.map((r) => (
              <tr key={r.key} className={r.ours === r.theirs ? undefined : 'differs'}>
                <th scope="row" className="name">
                  {name(r.key)}
                  {r.ours === r.theirs ? null : <div className="small bad-text">{w.other}</div>}
                </th>
                <td>{cell(r.ours, r.ourHouse)}</td>
                <td>{cell(r.theirs, r.theirHouse)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="small muted">{w.left}</p>
        <p>{w.kept}</p>
        {x.sixRising !== undefined && <p>{w.six(sign(x.sixRising))}</p>}
      </Fold>
    </div>
  )
}
