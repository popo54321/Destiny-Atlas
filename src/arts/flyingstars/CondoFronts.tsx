// A condo read from its balcony and, beside it, from the building's entrance (J42, Po's decision) and
// its own door (J86): what the readings share comes first, then where they differ, then what a renter
// can change and how one room can hold everything.
import { pick, useLang } from '../../i18n/lang.ts'
import { natalChart, norm, periodAt, type KuaProfile } from './flyingstars.ts'
import { NatalGrid } from './FsGrid.tsx'
import { readSectors, type Home } from './home.ts'
import { twoFronts } from './rooms.ts'
import { PLACE_WORDS } from './placeWords.ts'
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
        {home.shut ? PLACE_WORDS[lang].doorMissing : `${w.condoFront} ${w.addEntrance}`}
      </p>
    )
  const agree = w.agree(t)
  const other = home.entrance === undefined ? null : natalChart(home.period, norm(home.entrance))
  const rows = ([[w.byBalcony, t.balcony], [w.byBuilding, t.building], [w.byDoor, t.door]] as const).flatMap(([side, a]) => (a ? [{ side, a }] : []))
  return (
    <section className="fs-fronts" aria-label={w.frontsTitle} data-ask>
      <h4>{w.frontsTitle}</h4>
      {t.same ? (
        <p>{w.same}</p>
      ) : (
        <>
          <p className="small">{w.frontsWhy(t)}</p>
          <ul>{agree.length ? agree.map((x) => <li key={x}>{x}</li>) : <li>{w.noAgree(t)}</li>}</ul>
          <table className="fs-two small">
            <thead>
              <tr>
                <td />
                <th scope="col">{w.sleepRow}</th>
                <th scope="col">{w.workRow}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ side, a }) => (
                <tr key={side}>
                  <th scope="row">{side}</th>
                  <td>{w.place(a.sleep)}</td>
                  <td>{w.place(a.work)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {other && (
            <details className="fs-brings">
              <summary>{w.buildingChart}</summary>
              <NatalGrid chart={other} sectors={readSectors(other, periodAt(today), lang)} />
              <p className="fs-term">{chartSummary(other, lang)}</p>
            </details>
          )}
        </>
      )}
      {home.shut && t.by === 'balcony' && <p className="small">{PLACE_WORDS[lang].doorMissing}</p>}
      <AskAi title={w.frontsTitle} />
    </section>
  )
}

/** What a renter can change. Once the home is marked as rented, what needs the owner is left out. */
export function RenterList({ home }: { home: Home }) {
  const [lang] = useLang()
  const w = pick(ROOM_WORDS, lang)
  const r = w.renter
  return (
    <details className="fs-brings">
      <summary>{w.renterTitle}</summary>
      {([[r.can, r.canList], ...(home.rent ? [] : [[r.ask, r.askList] as const]), [r.cannot, r.cannotList]] as const).map(([title, items]) => (
        <div key={title} className="small">
          <b>{title}</b>
          <ul>
            {items.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      ))}
      {home.kind === 'condo' && <p className="small">{PLACE_WORDS[lang].roomNumber}</p>}
    </details>
  )
}

/** One room for everything: fixes that leave no mark. */
export function StudioList() {
  const [lang] = useLang()
  const w = PLACE_WORDS[lang]
  return (
    <details className="fs-brings">
      <summary>{w.studioTitle}</summary>
      <p className="small">{w.studioIntro}</p>
      <ul className="small">
        {w.studioList.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
    </details>
  )
}
