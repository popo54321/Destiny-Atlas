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
