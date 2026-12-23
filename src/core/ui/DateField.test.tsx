// @vitest-environment happy-dom
// The date boxes: a year typed in either count gives the same day, and nothing half typed gets out.
import { act, useState } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, expect, test } from 'vitest'
import { KEYS, remove } from '../store/index.ts'
import { setLang } from '../../i18n/lang.ts'
import { setYears } from '../../i18n/years.ts'
import DateField from './DateField.tsx'

let box: HTMLDivElement
let root: Root
let said: string[]
beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  box = document.body.appendChild(document.createElement('div'))
  root = createRoot(box)
  said = []
})
afterEach(() => {
  act(() => root.unmount())
  box.remove()
  remove(KEYS.years)
  setLang('en')
})

function Host({ start }: { start: string }) {
  const [v, setV] = useState(start)
  return (
    <>
      <DateField label="Birth date" value={v} max="2100-12-31" onChange={(x) => { said.push(x); setV(x) }} />
      <button type="button" onClick={() => setV('2000-02-29')} />
    </>
  )
}
const show = (start: string) => act(() => root.render(<Host start={start} />))
const year = () => box.querySelector('input')!
const type = (text: string) =>
  act(() => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(year(), text)
    year().dispatchEvent(new Event('input', { bubbles: true }))
  })
const pickDay = (n: number, v: string) =>
  act(() => {
    const el = box.querySelectorAll('select')[n]
    el.value = v
    el.dispatchEvent(new Event('change', { bubbles: true }))
  })

for (const lang of ['th', 'en'] as const)
  for (const years of ['be', 'ad'] as const)
    test(`${lang} with ${years}: the same day is kept, whichever count is typed`, () => {
      setLang(lang)
      setYears(years)
      show('1994-04-15')
      expect(year().value).toBe(years === 'be' ? '2537' : '1994')
      expect(box.textContent).toContain({ 'th be': 'ตรงกับ ค.ศ. 1994', 'th ad': 'ตรงกับ พ.ศ. 2537', 'en be': 'Same as AD 1994', 'en ad': 'Same as BE 2537' }[`${lang} ${years}`])
      type('2538')
      expect(said.at(-1)).toBe('1995-04-15')
      type('1996')
      expect(said.at(-1)).toBe('1996-04-15')
    })

test('half a year or a day that does not exist gives no date', () => {
  show('1994-04-15')
  type('199')
  expect(said).toEqual([''])
  expect(year().value).toBe('199')
  type('1995')
  pickDay(0, '31')
  expect(said.at(-1)).toBe('')
  expect(box.querySelector('[role=alert]')!.textContent).toBe('That month has no such day.')
  pickDay(0, '30')
  expect(said.at(-1)).toBe('1995-04-30')
  type('2150')
  expect(said.at(-1)).toBe('')
  expect(box.querySelector('[role=alert]')!.textContent).toContain('outside')
})

test('a date set from outside fills the boxes', () => {
  show('')
  act(() => box.querySelector('button')!.click())
  expect([...box.querySelectorAll('select')].map((s) => s.value).concat(year().value)).toEqual(['29', '02', '2000'])
})

// J68: a พ.ศ. year before 2484 with a month from January to March may be copied from an old certificate.
function Birth({ start }: { start: string }) {
  const [v, setV] = useState(start)
  const [asked, setAsked] = useState(false)
  return <DateField label="Birth date" value={v} onChange={(x) => { said.push(x); setV(x) }} onOldYear={asked ? undefined : (x) => { said.push(x); setV(x); setAsked(true) }} />
}
const birth = (start: string) => act(() => root.render(<Birth start={start} />))
const answers = () => [...box.querySelectorAll<HTMLButtonElement>('.old-year button')]

test('asks about an old Thai year, and changes nothing until it is answered', () => {
  setLang('th')
  birth('1990-02-10')
  expect(answers()).toHaveLength(0)
  type('2480')
  expect(said.at(-1)).toBe('1937-02-10')
  expect(answers().map((b) => b.textContent)).toEqual(['ใช่ นับเป็น พ.ศ. 2481 (ค.ศ. 1938)', 'ไม่ใช่ ปีนี้นับแบบปัจจุบันแล้ว'])
  act(() => answers()[0].click())
  expect([said.at(-1), year().value, answers().length]).toEqual(['1938-02-10', '2481', 0])
})

test('a saved date stays as it is, and "no" keeps it', () => {
  setLang('th')
  birth('1937-02-10')
  expect(said).toEqual([])
  act(() => answers()[1].click())
  expect([said, answers().length]).toEqual([['1937-02-10'], 0])
})

test('does not ask about a year typed the Western way, a later month, or where it is no birth date', () => {
  setLang('en')
  birth('1937-02-10')
  expect(answers()).toHaveLength(0) // English shows AD, so the year was read as AD
  type('2480')
  expect(answers()).toHaveLength(2)
  type('1937')
  expect(answers()).toHaveLength(0)
  type('2480')
  pickDay(1, '05')
  expect(answers()).toHaveLength(0)
  show('1937-02-10')
  setLang('th')
  expect(answers()).toHaveLength(0)
})

test('29 February goes with the year that has one', () => {
  setLang('th')
  birth('2000-02-29')
  type('2482') // 1939 has no such day, 1940 has
  expect(answers()).toHaveLength(1)
  act(() => answers()[0].click())
  expect(said.at(-1)).toBe('1940-02-29')
})

// J117: nothing typed is dropped in silence.
const note = () => box.querySelector('[role=alert]')?.textContent
test('a short year is a quiet hint while it is typed, and a plain message once the box is left', () => {
  setLang('th')
  show('')
  act(() => year().focus())
  type('37')
  expect(note()).toBeUndefined()
  expect(box.textContent).toContain('ใส่ปีให้ครบ 4 ตัว เช่น 2537')
  act(() => year().blur())
  expect(note()).toBe('ใส่ปีให้ครบ 4 ตัว เช่น 2537')
})

test('Thai digits count as figures', () => {
  setLang('th')
  show('1994-04-15')
  type('๒๕๓๘')
  expect([year().value, said.at(-1)]).toEqual(['2538', '1995-04-15'])
})

test('a year before the first one, or a day still to come, says so', () => {
  const on = (min?: string, past?: boolean) => act(() => root.render(<DateField label="x" value="" min={min} past={past} onChange={(x) => said.push(x)} />))
  on('1900-01-01', true)
  type('1885')
  expect(note()).toBe('The app goes back to AD 1900.')
  type('9999')
  expect(note()).toContain('outside')
  type('2199')
  expect(note()).toBe('That day hasn’t come yet. Check the year.')
  type('1994')
  expect(note()).toBeUndefined()
  expect(said).toEqual([])
})

test('a form is not sent with half a date', () => {
  const sent: string[] = []
  function Form() {
    const [v, setV] = useState('')
    return (
      <form onSubmit={(e) => (e.preventDefault(), sent.push(v))}>
        <DateField label="x" value={v} onChange={setV} />
        <button type="submit" />
      </form>
    )
  }
  act(() => root.render(<Form />))
  const send = () => act(() => box.querySelector('button')!.click())
  send()
  expect(sent).toEqual(['']) // left empty is fine
  pickDay(0, '15')
  expect(note()).toBeUndefined()
  send()
  expect(note()).toBe('Fill in the day, the month and the year.')
  pickDay(1, '01')
  type('70')
  send()
  expect(note()).toBe('Type all four figures of the year, such as 1994.')
  expect(sent).toHaveLength(1)
  type('2027')
  send()
  expect(sent).toEqual(['', '2027-01-15'])
})
