import { useEffect, useMemo, useState } from 'react'
import NumberInput from '../../shared/NumberInput.tsx'
import type { ChartResult } from '../../chart/engine/chart.ts'
import { activePerson, isUnfilled, personLabel, usePeople, type PeopleState } from '../../people/people.ts'
import { chartFor } from '../../people/personChart.ts'
import ChartPart from '../../reading/ChartPart.tsx'
import ReadingView from '../../reading/ReadingView.tsx'
import CopyText from '../../systems/CopyText.tsx'
import { typedYear, yearIn } from '../../i18n/years.ts'
import { solarYearMonth } from '../../core/luoshu/index.ts'
import {
  BAD_MANSIONS,
  GOOD_MANSIONS,
  kuaProfile,
  monthOverlay,
  isPastFormation,
  mountainAt,
  mountainLabel,
  natalChart,
  norm,
  periodAt,
  periodOfYear,
  periodStart,
  ROWS,
  timely,
  yearOverlay,
  type KuaProfile,
  type MansionStar,
  type Palace,
  type Star,
} from './flyingstars.ts'
import { MountainRing, NatalGrid } from './FsGrid.tsx'
import { VisitList } from './VisitList.tsx'
import { CondoFronts, RenterList, StudioList } from './CondoFronts.tsx'
import { Outside } from './Outside.tsx'
import type { BedMate } from './home.types.ts'
import { restingLuck } from './place.ts'
import { PLACE_WORDS } from './placeWords.ts'
import { RoomPlan } from './RoomPlan.tsx'
import { ROOM_WORDS } from './roomWords.ts'
import { ChoiceList } from '../../shared/answer/AdjustRow.tsx'
import { chartYears, freshBeds, homeAdvice, homeChart, homeFront, loadHomes, newHomeId, readSectors, saveHomes, visitKinds, type Home, type Sector } from './home.ts'
import { chartSummary, flyingStarsReading, flyingStarsText } from './reading.ts'
import { PALACE_ZH } from './texts.ts'
import { FLYINGSTARS_WORDS } from './words.ts'
import { PLAIN_FS_VIEW, cellKind } from './plainView.ts'
import { pick, useLang, type Lang } from '../../i18n/lang.ts'
import './flyingstars.css'
import { FLYINGSTARS_VIEW_WORDS as W } from './viewWords.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'

const PERIODS = [1, 2, 3, 4, 5, 6, 7, 8, 9] as Star[]

/** The other saved people, each with their direction number, for a bed two people share. */
function bedMates(people: PeopleState, me: string, lang: Lang): BedMate[] {
  return people.people.flatMap((p, i) => {
    const c = p.id === me || isUnfilled(p) ? undefined : chartFor(p.form).chart
    return c ? [{ id: p.id, name: personLabel(p, i, lang), kua: kuaProfile(solarYearMonth(c.utcMillis).year, c.input.gender).kua }] : []
  })
}

export default function FlyingStarsView({ chart: base, name }: { chart: ChartResult; name?: string }) {
  const [lang] = useLang()
  const people = usePeople()
  const personId = activePerson(people).id
  const [today] = useState(() => new Date())
  const solarYear = useMemo(() => solarYearMonth(base.utcMillis).year, [base])
  const gender = base.input.gender
  const kua = useMemo(() => kuaProfile(solarYear, gender), [solarYear, gender])

  const [homesState, setHomesState] = useState<{ id: string; homes: Home[] }>(() => ({ id: personId, homes: loadHomes(personId) }))
  const others = useMemo(() => bedMates(people, personId, lang), [people, personId, lang])
  const stored = homesState.id === personId ? homesState.homes : loadHomes(personId)
  const homes = useMemo(() => freshBeds(stored, others), [stored, others])
  if (homesState.id !== personId) setHomesState({ id: personId, homes: stored })
  // The reading and the AI export read the saved homes, so a corrected bed is saved too.
  useEffect(() => {
    if (JSON.stringify(homes) !== JSON.stringify(stored)) saveHomes(personId, homes)
  }, [homes, stored, personId])
  const setHomes = (hs: Home[]) => {
    setHomesState({ id: personId, homes: hs })
    saveHomes(personId, hs)
  }
  const [editing, setEditing] = useState<Home | null>(null)
  const [openId, setOpenId] = useState<string | null>(null)
  const open = homes.find((h) => h.id === openId) ?? homes[0]

  const reading = useMemo(() => flyingStarsReading({ kua, homes, today }, lang), [kua, homes, today, lang])
  const text = useMemo(() => flyingStarsText({ kua, homes, today }, name), [kua, homes, today, name])

  return (
    <>
      <ReadingView reading={reading} title={pick(W).profileReading} chartBelow />
      <ChartPart system="flyingstars">
        <section className="card fs-chart" data-ask>
          <h2>
            {pick(W).fengShuiFlyingStars} <span className="cn small muted">玄空飛星</span>
          </h2>
          <p className="small">{PLAIN_FS_VIEW[lang].intro}</p>
          <div className="fs-kua">
            <KuaBody kua={kua} />
          </div>
          <AskAi title={pick(W).fengShuiFlyingStars} />
        </section>

        <section className="card fs-homes">
          <h3>{pick(W).yourHomes}</h3>
          <p className="small muted">{pick(W).saveThePlacesYou}</p>
          <div className="fs-home-tabs">
            {homes.map((h) => (
              <button key={h.id} className={`person-chip${open?.id === h.id ? ' active' : ''}`} onClick={() => setOpenId(h.id)}>
                {h.name}
              </button>
            ))}
            <button className="person-chip" onClick={() => setEditing({ id: newHomeId(), name: homes.length ? pick(W).office : pick(W).home, facing: 180, period: periodOfYear(solarYearMonth(today.getTime()).year) })}>
              + {pick(W).addAHome}
            </button>
          </div>
          {editing && (
            <HomeForm
              key={editing.id}
              home={editing}
              onCancel={() => setEditing(null)}
              onSave={(h) => {
                const exists = homes.some((x) => x.id === h.id)
                setHomes(exists ? homes.map((x) => (x.id === h.id ? h : x)) : [...homes, h])
                setOpenId(h.id)
                setEditing(null)
              }}
            />
          )}
          {open && !editing && (
            <HomeChart
              key={open.id}
              home={open}
              kua={kua}
              today={today}
              onEdit={() => setEditing(open)}
              others={others}
              onHome={(h) => setHomes(homes.map((x) => (x.id === h.id ? h : x)))}
              onDelete={() => {
                if (!confirm(pick(W).removeConfirm(open.name))) return
                setHomes(homes.filter((h) => h.id !== open.id))
                setOpenId(null)
              }}
            />
          )}
        </section>
      </ChartPart>
      <CopyText text={text} />
    </>
  )
}

function KuaBody({ kua }: { kua: KuaProfile }) {
  const [lang] = useLang()
  const w = pick(FLYINGSTARS_WORDS, lang)
  const pv = PLAIN_FS_VIEW[lang]
  const th = lang === 'th'
  const at = (p: Palace): MansionStar | undefined => (Object.entries(kua.dirs).find(([, v]) => v === p)?.[0] as MansionStar | undefined)
  const item = (m: MansionStar, cls: string) => (
    <li key={m} className={cls}>
      <b>{w.palace[kua.dirs[m]]}</b>: {pv.mansion[m]}{' '}
      <span className="muted">
        <span className="cn">{w.mansion[m].zh}</span> {w.mansion[m].en}
      </span>
    </li>
  )
  return (
    <div className="fs-kua-body">
      <div>
        <p className="fs-big">
          {pv.number[0]} <b>{kua.kua}</b>
          <span className="fs-term">
            {pv.number[1]} · <span className="cn">{w.kua[kua.kua].trigram}</span> · {th ? `กลุ่ม${w.group[kua.group]}` : `${kua.group} group`} {kua.group === 'East' ? '東四命' : '西四命'}
          </span>
        </p>
        <p className="small">
          {pv.how({ year: kua.solarYear, male: kua.gender === 'male', tie: kua.raw === 5 })} {pv.group(kua.group === 'East')}
        </p>
        <ul className="small fs-mansions">
          {GOOD_MANSIONS.map((m) => item(m, 'good-text'))}
          {BAD_MANSIONS.map((m) => item(m, 'bad-text'))}
        </ul>
      </div>
      <div className="fs-sgrid fs-kgrid" data-no-ask aria-label={pick(W).yourDirections}>
        {ROWS.flat().map((p) => {
          const m = at(p)
          const good = m && GOOD_MANSIONS.includes(m)
          return (
            <div key={p} className={`fs-scell${m ? (good ? ' good' : ' bad') : ''}`} title={m ? `${w.palace[p]}: ${pv.mansion[m]}` : undefined}>
              <span className="fs-dir">{p === 'C' ? '' : w.palace[p]}</span>
              {m ? (
                <>
                  <b className="fs-kword">{pv.mansionShort[m]}</b>
                  <span className="cn fs-kzh">{w.mansion[m].zh}</span>
                </>
              ) : (
                <>
                  <b>{kua.kua}</b>
                  <span className="fs-kzh">{pv.yourNumber}</span>
                </>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

/** Typed degrees as a bearing, or nothing when the box is empty or can't be read. */
const degrees = (t: string) => (t.trim() !== '' && Number.isFinite(Number(t)) ? norm(Number(t)) : undefined)

function HomeForm({ home, onSave, onCancel }: { home: Home; onSave: (h: Home) => void; onCancel: () => void }) {
  const [lang] = useLang()
  const w = pick(FLYINGSTARS_WORDS, lang)
  const pv = PLAIN_FS_VIEW[lang]
  const th = lang === 'th'
  const [h, setH] = useState<Home>(home)
  const [yearText, setYearText] = useState(home.year ? String(yearIn(home.year, lang)) : '')
  const facing = norm(Number.isFinite(h.facing) ? h.facing : 0)
  const rw = ROOM_WORDS[lang]
  const [entranceText, setEntranceText] = useState(home.entrance === undefined ? '' : String(home.entrance))
  const pw = PLACE_WORDS[lang]
  const [doorText, setDoorText] = useState(home.door === undefined ? '' : String(home.door))
  const save = () => {
    const { kind, entrance: _, door: _door, shut, ...rest } = h
    const entrance = degrees(entranceText)
    const door = degrees(doorText)
    onSave({ ...rest, name: h.name.trim() || pick(W).home, facing, ...(kind === 'condo' ? { kind, ...(entrance === undefined ? {} : { entrance }), ...(door === undefined ? {} : { door }), ...(shut ? { shut } : {}) } : {}) })
  }
  // A condo whose balcony stays shut shows the chart by its own door, as the page will read it.
  const front = homeFront({ ...h, facing, door: degrees(doorText) })
  const c = natalChart(h.period, front)
  const fm = mountainAt(front)
  const off = Math.abs(Math.round(c.offset * 10) / 10)
  const label = (m: typeof fm) => (th ? `${w.palace[m.palace]} ${(m.index % 3) + 1}` : `${m.pinyin}, ${mountainLabel(m)}`)
  return (
    <div className="fs-form" data-no-ask>
      <ChoiceList label={rw.homeType} options={[{ id: 'house', label: rw.house }, { id: 'condo', label: rw.condo }]} value={h.kind ?? 'house'} onChange={(v) => setH({ ...h, kind: v === 'condo' ? 'condo' : undefined })} />
      <ChoiceList label={pw.studioLabel} options={[{ id: 'rooms', label: pw.studio.rooms }, { id: 'one', label: pw.studio.one }]} value={h.studio ? 'one' : 'rooms'} onChange={(v) => setH({ ...h, studio: v === 'one' ? true : undefined })} />
      <ChoiceList label={pw.rentLabel} options={[{ id: 'own', label: pw.rent.own }, { id: 'rent', label: pw.rent.rent }]} value={h.rent ? 'rent' : 'own'} onChange={(v) => setH({ ...h, rent: v === 'rent' ? true : undefined })} />
      {h.kind === 'condo' && <ChoiceList label={pw.shutLabel} options={[{ id: 'open', label: pw.shut.open }, { id: 'shut', label: pw.shut.shut }]} value={h.shut ? 'shut' : 'open'} onChange={(v) => setH({ ...h, shut: v === 'shut' ? true : undefined })} />}
      <div className="controls">
        <label>
          {pick(W).name}
          <input value={h.name} onChange={(e) => setH({ ...h, name: e.target.value })} />
        </label>
        <label>
          {h.kind === 'condo' ? rw.condoFacing : pv.facingLabel}
          <NumberInput min={0} max={359.9} step={0.5} size={6} value={h.facing} onValue={(facing) => setH({ ...h, facing })} />
        </label>
        <label className="wide">
          &nbsp;
          <input type="range" min={0} max={359.5} step={0.5} value={facing} onChange={(e) => setH({ ...h, facing: Number(e.target.value) })} aria-label={pick(W).facingDegrees} />
        </label>
        {h.kind === 'condo' && (
          <label>
            {rw.entranceLabel}
            <input type="text" inputMode="decimal" size={6} value={entranceText} onChange={(e) => setEntranceText(e.target.value.replace(/[^\d.]/g, '').slice(0, 5))} />
            <span className="small muted">{rw.entranceHelp}</span>
          </label>
        )}
        {h.kind === 'condo' && (
          <label>
            {pw.doorLabel}
            <input type="text" inputMode="decimal" size={6} value={doorText} onChange={(e) => setDoorText(e.target.value.replace(/[^\d.]/g, '').slice(0, 5))} />
            <span className="small muted">{pw.doorHelp}</span>
          </label>
        )}
        <label>
          {pick(W).yearBuiltOrMoved}
          <input
            type="text"
            inputMode="numeric"
            placeholder={pick(W).yearExample}
            value={yearText}
            onChange={(e) => {
              const t = e.target.value.replace(/\D/g, '').slice(0, 4)
              setYearText(t)
              const y = typedYear(t)
              if (y) setH({ ...h, year: y, period: periodOfYear(y) })
            }}
          />
        </label>
        <label>
          {pv.periodLabel} <span className="cn muted">元運</span>
          <select value={h.period} onChange={(e) => setH({ ...h, period: Number(e.target.value) as Star })}>
            {PERIODS.map((p) => {
              const s = periodStart(p, h.year ?? 2030)
              return (
                <option key={p} value={p}>
                  {pv.periodOption(s, s + 19, p)}
                </option>
              )
            })}
          </select>
        </label>
      </div>
      <div className="fs-form-body">
        <MountainRing facing={front} />
        <div className="small">
          <p>
            <b>{pv.faces(w.palace[fm.palace], `${Math.round(front * 10) / 10}°`)}</b>{' '}
            {c.method === 'replacement' ? pv.adjusted(off) : pv.usual}
            {c.voidLine && ` ${pv.onLine}`}
          </p>
          <p className="muted">
            {th ? (
              <>
                ทิศย่อย <span className="cn">{fm.zh}</span> ({label(fm)}) หลังบ้านอยู่ที่ <span className="cn">{c.sitting.zh}</span> ({label(c.sitting)}) คือ <span className="cn">{c.sitting.zh}山{c.facing.zh}向</span>{' '}
                {c.method === 'replacement' ? `เอียงไปทาง ${c.leansTo.zh} ใช้ผังแทนดาว (替卦)` : 'ใช้ผังปกติ (下卦)'}
                {c.voidLine && ` (${c.voidLine === 'major' ? '大空亡' : '小空亡'})`}
              </>
            ) : (
              <>
                Mountain <span className="cn">{fm.zh}</span> ({label(fm)}); the back sits in <span className="cn">{c.sitting.zh}</span> ({label(c.sitting)}): <span className="cn">{c.sitting.zh}山{c.facing.zh}向</span>,{' '}
                {c.method === 'replacement' ? `leaning to ${c.leansTo.zh}, replacement chart 替卦` : 'normal chart 下卦'}
                {c.voidLine && ` (${c.voidLine === 'major' ? '大空亡' : '小空亡'})`}.
              </>
            )}
          </p>
          <p className="muted">{pv.measure}</p>
          {h.kind === 'condo' && <p className="muted">{pw.condoMeasure}</p>}
        </div>
      </div>
      <div className="fs-form-buttons">
        <button className="btn" onClick={save}>{pick(W).save}</button>{' '}
        <button className="btn secondary" onClick={onCancel}>{pick(W).cancel}</button>
      </div>
    </div>
  )
}

const withBed = (home: Home, at: Palace, mate: BedMate | undefined): Home => {
  const { [at]: _, ...rest } = home.beds ?? {}
  return { ...home, beds: mate ? { ...rest, [at]: mate } : rest }
}

function HomeChart({ home, kua, today, onEdit, onDelete, onHome, others }: { home: Home; kua: KuaProfile; today: Date; others: BedMate[]; onEdit: () => void; onDelete: () => void; onHome: (h: Home) => void }) {
  const [lang] = useLang()
  const w = pick(FLYINGSTARS_WORDS, lang)
  const pv = PLAIN_FS_VIEW[lang]
  const th = lang === 'th'
  const c = useMemo(() => homeChart(home), [home])
  const running = periodAt(today)
  const sectors = useMemo(() => readSectors(c, running, lang), [c, running, lang])
  const now = solarYearMonth(today.getTime())
  const yo = yearOverlay(now.year)
  const mo = monthOverlay(now.year, now.month)
  const [showYear, setShowYear] = useState(true)
  const [showMonth, setShowMonth] = useState(false)
  const [sel, setSel] = useState<Palace>(c.facing.palace)
  const s = sectors.find((x) => x.palace === sel)!
  const mansion = Object.entries(kua.dirs).find(([, v]) => v === sel)?.[0] as MansionStar | undefined
  const said = (st: Star, state: Sector['mountainState']) => (timely(state) ? w.starFs[st].timely : w.starFs[st].untimely)
  const visits = (b: Star, a: typeof yo.afflictions, kind: 'year' | 'month') => {
    const notes = visitKinds(c, sel, b, running, a, kind).map((k) => pv.visit[k](kind))
    return th ? notes.join(' · ') : notes.join('; ')
  }
  const dot = th ? '' : '.'
  const cell = pv.cellSentence[cellKind(s, sel)]
  const years = chartYears(c, running, home.year ?? today.getFullYear())
  const nowFrom = periodStart(running, now.year)
  const advice = homeAdvice(sectors, kua, yo.afflictions, running)
  return (
    <div className="fs-home" data-ask data-ask-in={home.name}>
      <p>
        <b>{pv.summary({ back: w.palace[c.sitting.palace], front: w.palace[c.facing.palace], from: years.from, to: years.to })}</b>{' '}
        <span data-no-ask>
          <button className="link" onClick={onEdit}>{pick(W).edit}</button> · <button className="link" onClick={onDelete}>{pick(W).remove}</button>
        </span>
        <span className="fs-term">{chartSummary(c, lang)}</span>
      </p>
      <ul className="fs-three">
        <li>{w.now.sleep(advice)}</li>
        <li>{w.now.work(advice)}</li>
        <li>{w.now.leave(advice, now.year)}</li>
        {restingLuck(c, running, now.year).map((r) => (
          <li key={r.kind}>{PLACE_WORDS[lang].resting(r)}</li>
        ))}
      </ul>
      <p className="small muted">
        {w.now.note} {pv.readNow(nowFrom, nowFrom + 19)}
      </p>
      <AskAi title={home.name} />
      {home.kind === 'condo' && <CondoFronts home={home} kua={kua} today={today} />}
      <RoomPlan home={home} chart={c} kua={kua} today={today} others={others} onChange={(rooms) => onHome({ ...home, rooms })} onBed={(at, mate) => onHome(withBed(home, at, mate))} />
      <Outside home={home} chart={c} today={today} onChange={(outside) => onHome({ ...home, outside })} />
      {home.studio && <StudioList />}
      {(home.kind === 'condo' || home.rent) && <RenterList home={home} />}
      {c.formations.length > 0 && (
        <p className="fs-forms">
          {c.formations.map((f) => {
            const past = isPastFormation(f, c.period, running)
            return (
            <span key={f} className={`fs-form-tag ${past ? 'past' : w.formation[f].good === false ? 'bad' : 'good'}`} title={past ? w.pastFormation(f, years.from, years.to) : w.plainFormation[f]}>
              {past ? pv.past(pv.formation[f], years.from, years.to) : pv.formation[f]} <span className="cn fs-tag-zh">{w.formation[f].zh}</span>
            </span>
            )
          })}
        </p>
      )}
      <div className="fs-home-body">
        <div>
          <NatalGrid chart={c} sectors={sectors} year={showYear ? yo.board : undefined} month={showMonth ? mo.board : undefined} selected={sel} onPick={setSel} />
          <p className="small" data-no-ask>
            <label><input type="checkbox" checked={showYear} onChange={(e) => setShowYear(e.target.checked)} /> {pv.showYear(now.year)}</label>{' '}
            <label><input type="checkbox" checked={showMonth} onChange={(e) => setShowMonth(e.target.checked)} /> {pv.showMonth}</label>
          </p>
        </div>
        <div className="fs-sector small" data-ask>
          <h4>
            {sel === 'C' ? pv.centre : w.palace[sel]}
            {sel === c.facing.palace ? ` · ${pv.front}` : sel === c.sitting.palace ? ` · ${pv.back}` : ''} <span className="cn muted">{PALACE_ZH[sel]}</span>
          </h4>
          <p>
            <b>{cell}</b>
          </p>
          <p>{pick(W).peopleAndHealth}: {said(s.mountain, s.mountainState)}{dot}</p>
          <p>{pick(W).moneyAndActivity}: {said(s.facing, s.facingState)}{dot}</p>
          {s.suits.length > 0 && <p><b>{pick(W).suits}</b> {th ? w.list(s.suits) : `${s.suits.join('; ')}.`}</p>}
          {s.cures.map((x) => <p key={x}><b>{pv.balance}:</b> {x}</p>)}
          {mansion && (
            <p>
              <b>{pv.forYou}:</b> {w.mansion[mansion].text}{dot}{' '}
              <span className="muted">
                (<span className="cn">八宅 {w.mansion[mansion].zh}</span> {w.mansion[mansion].en})
              </span>
            </p>
          )}
          {sel !== 'C' && (
            <>
              <p>
                <b>{pv.thisYear}:</b> {visits(yo.board[sel], yo.afflictions, 'year')}{dot} <span className="muted">({pv.yearStar(yo.board[sel])})</span>
              </p>
              <p>
                <b>{pv.thisMonth}:</b> {visits(mo.board[sel], mo.afflictions, 'month')}{dot} <span className="muted">({pv.monthStar(mo.board[sel])})</span>
              </p>
            </>
          )}
          <details className="fs-tech">
            <summary>{pv.details}</summary>
            <p>
              {pv.stars({ m: `${s.mountain} (${w.starFs[s.mountain].zh}, ${w.timeliness[s.mountainState].zh} ${w.timeliness[s.mountainState].en})`, f: `${s.facing} (${w.starFs[s.facing].zh}, ${w.timeliness[s.facingState].zh} ${w.timeliness[s.facingState].en})`, base: s.base })}
            </p>
            <p>{s.pair}{dot}</p>
          </details>
          <AskAi title={sel === 'C' ? pv.centre : w.palace[sel]} />
        </div>
      </div>
      <p className="small muted">{pv.gridNote}</p>
      <details className="fs-brings" data-ask>
        <summary>{pv.bringsYear(now.year)}</summary>
        <VisitList overlay={yo} now={running} chart={c} />
        <AskAi title={pv.bringsYear(now.year)} />
      </details>
      <details className="fs-brings" data-ask>
        <summary>{pv.bringsMonth}</summary>
        <VisitList overlay={mo} now={running} chart={c} />
        <AskAi title={pv.bringsMonth} />
      </details>
    </div>
  )
}
