// The one checker for phone numbers, car plates, house numbers and bank accounts (ROADMAP J27).
// The Lucky numbers page and the numerology reading's "Check a number" both show this,
// so the same number always reads the same. The working is in src/sections/names/check.ts.
import type { ReactNode } from 'react'
import { useWords } from '../../core/text/t.ts'
import { CAR_TOTALS, goodDigits, goodEndings, goodTotals, pairKey, readBank, readHouse, readPhone, readPlate, type DayPlanet, type DigitCheck, type PhoneRead, type PlateRead, type ThaiMeaning, type Verdict } from '../../sections/names/check.ts'
import { NUMBER_WORDS } from './words.ts'
import type { NumberKind, NumberWords } from './words.types.ts'
import { AskAi } from '../askai/AskAi.tsx'
import type { Person } from '../../people/people.ts'
import './numbers.css'

/** A small grade tag: good, mixed or weak. */
export function Grade({ v }: { v: Verdict }) {
  return <span className={`names-v ${v}`}>{useWords(NUMBER_WORDS).verdict[v]}</span>
}

/** A meaning with its grade; the line about the end of the list when there is none. */
export function Meaning({ m }: { m: ThaiMeaning | undefined }) {
  const w = useWords(NUMBER_WORDS)
  if (!m) return <p className="small muted">{w.beyondList}</p>
  return (
    <p>
      <Grade v={m.v} /> <b>{m.title}</b>: {m.text}
    </p>
  )
}

export function NumPart({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="card num-part">
      <h3>{title}</h3>
      {children}
    </section>
  )
}

/** The answer on top: the grade, then what to change (one weak part, one thing to do). */
export function VerdictCard({ v, text, children }: { v: Verdict; text: string; children: ReactNode }) {
  const w = useWords(NUMBER_WORDS)
  return (
    <section className={`names-result card ${v}`} aria-live="polite">
      <p className="names-headline">
        <Grade v={v} /> {text}
      </p>
      <div className="names-change">
        <b>{w.change}</b>
        {children}
      </div>
    </section>
  )
}

/** 0814656545 as 081 465 6545. */
const spaced = (d: string) => (d.length === 10 ? `${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6)}` : d)

function PhoneChange({ r, birth, day }: { r: PhoneRead; birth: DayPlanet | null; day: string }) {
  const w = useWords(NUMBER_WORDS)
  const { weak, kalakini: k } = r
  if (!weak) return <p>{w.changeNothing}</p>
  const why =
    weak.part === 'pair' ? w.weakPair(weak.pair, w.pair[pairKey(weak.pair)].text)
    : weak.part === 'total' ? w.weakTotal(r.total)
    : weak.part === 'root' ? w.weakRoot(k!.digit, day)
    : (k!.where === 'last' ? w.weakDigitLast : w.weakDigitMiddle)(k!.digit, day)
  return (
    <>
      <p>
        {r.grade === 'good' && `${w.changeKeep} `}
        {why}
      </p>
      {r.grade !== 'good' && (
        <>
          <p>{w.askEndings}</p>
          <ul className="names-endings">
            {goodEndings(r.digits, birth).map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        </>
      )}
    </>
  )
}

function PlateChange({ r, birth, day }: { r: PlateRead; birth: DayPlanet | null; day: string }) {
  const w = useWords(NUMBER_WORDS)
  if (!r.weak) return <p>{w.changeNothing}</p>
  const why = {
    digit: () => w.plateWeakDigit(r.kalakini!.digit, day),
    letters: () => w.plateWeakLetters(r.badLetters.join(' '), day),
    pair: () => w.plateWeakPair(r.carPairs[0].pair),
    total: () => w.plateWeakTotal(r.weakTotal),
    root: () => w.weakRoot(r.kalakini!.digit, day),
  }[r.weak]()
  const avoid = r.weak === 'digit' ? String(r.kalakini!.digit) : r.weak === 'letters' ? r.badLetters.join(' ') : r.weak === 'pair' ? r.carPairs.map((p) => p.pair).join(', ') : ''
  return (
    <>
      <p>
        {r.grade === 'good' && `${w.changeKeep} `}
        {why}
      </p>
      {r.grade !== 'good' && <p>{avoid ? w.plateWithout(avoid) : w.plateAsk(goodTotals(10, 36, birth).join(', '))}</p>}
    </>
  )
}

/** The bad-luck digit of the birth day. */
function DigitPart({ k, birth, day, kind, children }: { k: DigitCheck | null; birth: DayPlanet | null; day: string; kind: 'phone' | 'plate' | 'house'; children?: ReactNode }) {
  const w = useWords(NUMBER_WORDS)
  if (!k || !birth) return <p className="small muted">{w.pickDay}</p>
  const found = kind !== 'phone' ? w.digitInNumber : k.where === 'last' ? w.digitLast : k.where === 'middle' ? w.digitMiddle : w.digitPrefix
  return (
    <NumPart title={kind === 'plate' ? w.digitLettersTitle : w.digitTitle}>
      <p>{(k.where ? found : w.digitClear)(k.digit, day)}</p>
      {k.root && <p>{w.digitRoot(k.digit, day)}</p>}
      {children}
      <p>{w.goodDigits(goodDigits(birth).join(', '), day)}</p>
      <p className="small muted">
        {w.digitMethod}
        {kind === 'house' && ` ${w.digitHouse}`}
      </p>
    </NumPart>
  )
}

function Phone({ value, birth, day }: { value: string; birth: DayPlanet | null; day: string }) {
  const w = useWords(NUMBER_WORDS)
  const r = readPhone(value, birth)
  if (!r) return <p className="muted">{w.empty.phone}</p>
  const pairLine = (p: PhoneRead['pairs'][number], i: number) => (
    <li key={i}>
      <b>{p.pair}</b> <Grade v={p.v} /> {w.pair[pairKey(p.pair)].text}
    </li>
  )
  return (
    <>
      {r.fromAbroad && <p className="small muted">{w.readAs(spaced(r.digits))}</p>}
      <VerdictCard v={r.grade} text={w.overall[r.grade]}>
        <PhoneChange r={r} birth={birth} day={day} />
      </VerdictCard>
      {r.digits.length !== 10 && <p className="small muted">{w.notTen}</p>}
      <NumPart title={w.pairsTitle}>
        <p>{w.pairsCount(r.counts.good, r.counts.mixed, r.counts.bad)}</p>
        <ul className="names-pairs">{r.pairs.slice(0, 3).map(pairLine)}</ul>
        <p className="small muted names-last">{w.lastFour}</p>
        <ul className="names-pairs">{r.pairs.slice(3).map(pairLine)}</ul>
        <p className="small muted">{w.pairsMethod}</p>
      </NumPart>
      <NumPart title={w.sumTitle}>
        <p>{w.sumIs(r.total)}</p>
        <Meaning m={w.total[r.total]} />
        <p className="small muted">{w.sumMethod}</p>
      </NumPart>
      <DigitPart k={r.kalakini} birth={birth} day={day} kind="phone" />
      <p className="small muted">{w.howCommon}</p>
    </>
  )
}

function Plate({ value, birth, day }: { value: string; birth: DayPlanet | null; day: string }) {
  const w = useWords(NUMBER_WORDS)
  const r = readPlate(value, birth)
  if (!r) return <p className="muted">{w.empty.plate}</p>
  const sum = [...r.letters.map((l) => `${l.ch} ${l.value}`), ...r.digits].join(' + ')
  const lead = r.digits.slice(0, r.digits.length - r.tail.length)
  const pairsOf = (why: 'temper' | 'repairs') => r.carPairs.filter((p) => p.why === why).map((p) => p.pair).join(', ')
  const total = (n: number) => (
    <>
      <Meaning m={w.total[n]} />
      {CAR_TOTALS.includes(n) && <p>{w.plateAvoidTotal(n)}</p>}
    </>
  )
  return (
    <>
      <VerdictCard v={r.grade} text={w.overall[r.grade]}>
        <PlateChange r={r} birth={birth} day={day} />
      </VerdictCard>
      {r.tail && (
        <NumPart title={w.plateDigits}>
          <p>
            {w.plateDigitsIs(r.digitTotal)}
            {lead && ` ${w.plateLead(lead)}`}
          </p>
          {total(r.digitTotal)}
        </NumPart>
      )}
      {r.letters.length > 0 && (
        <NumPart title={w.plateAll}>
          <p>{w.plateAllIs(sum, r.total)}</p>
          {total(r.total)}
          <p className="small muted">{w.plateMethod}</p>
        </NumPart>
      )}
      <NumPart title={w.platePairs}>
        {pairsOf('temper') && <p>{w.plateTemper(pairsOf('temper'))}</p>}
        {pairsOf('repairs') && <p>{w.plateRepairs(pairsOf('repairs'))}</p>}
        {!r.carPairs.length && <p>{w.platePairsClear}</p>}
        <p className="small muted">{w.platePairsMethod}</p>
      </NumPart>
      <DigitPart k={r.kalakini} birth={birth} day={day} kind="plate">
        {r.letters.length > 0 && <p>{r.badLetters.length ? w.plateLettersBad(r.badLetters.join(' '), day) : w.plateLettersClear(day)}</p>}
      </DigitPart>
    </>
  )
}

function OneDigit({ kind, value, birth, day }: { kind: 'house' | 'bank'; value: string; birth: DayPlanet | null; day: string }) {
  const w = useWords(NUMBER_WORDS)
  const r = kind === 'house' ? readHouse(value, birth) : readBank(value)
  const priv = kind === 'bank' && <p className="small muted" data-no-ask>{w.bankPrivate}</p>
  if (!r)
    return (
      <>
        <p className="muted">{w.empty[kind]}</p>
        {priv}
      </>
    )
  const m = w[kind][r.digit]
  return (
    <>
      <VerdictCard v={m.v} text={`${m.title}: ${m.text}`}>
        <p>{m.v !== 'bad' ? w.changeNothing : kind === 'house' ? w.houseFix : w.bankFix}</p>
      </VerdictCard>
      <NumPart title={w.oneTitle}>
        {/* The sum spells out the whole number, so a bank account's stays out of what "Ask AI" copies. */}
        <p data-no-ask={kind === 'bank' ? '' : undefined}>{w.oneIs([...r.digits].join(' + '), r.total, r.digit)}</p>
        <p className="small muted">{kind === 'house' ? w.houseMethod : w.bankMethod}</p>
      </NumPart>
      {kind === 'house' && <DigitPart k={r.kalakini} birth={birth} day={day} kind="house" />}
      {priv}
    </>
  )
}

/** The box for one kind of number and its reading. `birth` is the owner's birth day, when known. */
export default function NumberChecker({ kind, value, onChange, birth, people }: { kind: NumberKind; value: string; onChange: (v: string) => void; birth: DayPlanet | null; /** For "Ask AI": none when the birth day was picked by hand. */ people?: readonly Person[] }) {
  const w: NumberWords = useWords(NUMBER_WORDS)
  const day = birth ? w.day[birth] : ''
  const readable = kind === 'phone' ? readPhone(value, birth) : kind === 'plate' ? readPlate(value, birth) : kind === 'house' ? readHouse(value, birth) : readBank(value)
  const title = kind === 'bank' ? w.kinds.bank : `${w.kinds[kind]} ${value.trim()}`
  return (
    <div className="num-check" data-ask>
      <label className="names-field" data-no-ask>
        <span className="small muted">{w.label[kind]}</span>
        <input
          lang={kind === 'plate' ? 'th' : undefined}
          inputMode={kind === 'phone' || kind === 'bank' ? 'tel' : undefined}
          autoComplete="off"
          value={value}
          placeholder={w.placeholder[kind]}
          onChange={(e) => onChange(e.target.value)}
        />
      </label>
      {kind === 'phone' ? <Phone value={value} birth={birth} day={day} /> : kind === 'plate' ? <Plate value={value} birth={birth} day={day} /> : <OneDigit kind={kind} value={value} birth={birth} day={day} />}
      {readable && <AskAi title={title} people={birth && kind !== 'bank' ? people : []} />}
    </div>
  )
}
