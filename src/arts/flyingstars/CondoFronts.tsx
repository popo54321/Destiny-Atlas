// A condo read from its balcony and, beside it, from the building's entrance (J42, Po's decision):
// what both readings share comes first, then where they differ, then what a renter can change.
import { pick, useLang } from '../../i18n/lang.ts'
import { natalChart, norm, periodAt, type KuaProfile } from './flyingstars.ts'
import { NatalGrid } from './FsGrid.tsx'
import { readSectors, type Home } from './home.ts'
import { twoFronts } from './rooms.ts'
import { ROOM_WORDS } from './roomWords.ts'
import { chartSummary } from './reading.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'

export function CondoFronts({ home, kua, today }: { home: Home; kua: KuaProfile; today: Date }) {
  const [lang] = useLang()
  const w = pick(ROOM_WORDS, lang)
  const t = twoFronts(home, kua, today)
  if (!t)
    return (
      <p className="small">
        {w.condoFront} {w.addEntrance}
      </p>
    )
  const agree = w.agree(t)
  const other = natalChart(home.period, norm(home.entrance!))
  return (
    <section className="fs-fronts" aria-label={w.frontsTitle} data-ask>
      <h4>{w.frontsTitle}</h4>
      {t.same ? (
        <p>{w.same}</p>
      ) : (
        <>
          <p className="small">{w.frontsWhy}</p>
          <ul>{agree.length ? agree.map((x) => <li key={x}>{x}</li>) : <li>{w.noAgree}</li>}</ul>
          <table className="fs-two small">
            <thead>
              <tr>
                <td />
                <th scope="col">{w.byBalcony}</th>
                <th scope="col">{w.byBuilding}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">{w.sleepRow}</th>
                <td>{w.place(t.balcony.sleep)}</td>
                <td>{w.place(t.building.sleep)}</td>
              </tr>
              <tr>
                <th scope="row">{w.workRow}</th>
                <td>{w.place(t.balcony.work)}</td>
                <td>{w.place(t.building.work)}</td>
              </tr>
            </tbody>
          </table>
          <details className="fs-brings">
            <summary>{w.buildingChart}</summary>
            <NatalGrid chart={other} sectors={readSectors(other, periodAt(today), lang)} />
            <p className="fs-term">{chartSummary(other, lang)}</p>
          </details>
        </>
      )}
      <AskAi title={w.frontsTitle} />
    </section>
  )
}

export function RenterList() {
  const [lang] = useLang()
  const w = pick(ROOM_WORDS, lang)
  const r = w.renter
  return (
    <details className="fs-brings">
      <summary>{w.renterTitle}</summary>
      {([[r.can, r.canList], [r.ask, r.askList], [r.cannot, r.cannotList]] as const).map(([title, items]) => (
        <div key={title} className="small">
          <b>{title}</b>
          <ul>
            {items.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      ))}
    </details>
  )
}
