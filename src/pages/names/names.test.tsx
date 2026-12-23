// @vitest-environment happy-dom
// Lucky numbers on the page (ROADMAP J27): the parts, the list to compare, the link from Lucky home, and the one checker shared with the numerology reading.
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import NumberCheck from '../../arts/numerology/NumberCheck.tsx'
import { KEYS, readJson } from '../../core/store/index.ts'
import { NAMES_WORLD } from '../../sections/names/handle.ts'
import NamesPage from './NamesPage.tsx'
import { openNames } from './handoff.ts'
import { DEFAULT_FORM } from '../../chart/formState.ts'
import { addPerson } from '../../people/people.ts'
import { setLang } from '../../i18n/lang.ts'

let root: Root
let host: HTMLElement
const el = (sel: string) => host.querySelector<HTMLElement>(sel)!
const button = (text: string) => [...host.querySelectorAll('button')].find((b) => b.textContent?.includes(text))!
const click = (e: HTMLElement) => act(async () => e.click())
const type = (sel: string, text: string) =>
  act(async () => {
    const box = el(sel) as HTMLInputElement
    const proto = box instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype
    Object.getOwnPropertyDescriptor(proto, 'value')!.set!.call(box, text)
    box.dispatchEvent(new Event('input', { bubbles: true }))
  })
const show = (node: React.ReactNode) => act(async () => root.render(node))
const page = <NamesPage go={() => {}} tabs={[]} />

let id = ''
beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  localStorage.clear()
  window.scrollTo = () => {}
  setLang('en')
  id = addPerson({ ...DEFAULT_FORM, name: 'Tester', date: '1994-04-15', time: '09:31' })
  host = document.body.appendChild(document.createElement('div'))
  root = createRoot(host)
})
afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
})

describe('Lucky numbers', () => {
  it('says what a typed number means elsewhere in a closed line, and leaves the result as it is', async () => {
    await show(page)
    await act(async () => void (await NAMES_WORLD.load()))
    await click(button('House number'))
    await type('.names-field input', '13/5')
    const answer = el('.names-result').textContent
    expect(host.textContent).not.toContain('streets go from house 12 to 14')
    const folds = [...host.querySelectorAll<HTMLElement>('details.fold')]
    const numbers = folds.find((d) => d.textContent!.startsWith('What numbers mean elsewhere'))!
    await click(numbers.querySelector('summary')!)
    expect(numbers.querySelector('h4')!.textContent).toBe('About your number, 13/5')
    expect(numbers.textContent).toContain('This doesn’t change the Thai result above.')
    expect(el('.names-result').textContent).toBe(answer)
    await click(folds.find((d) => d.textContent!.startsWith('Colours of the week'))!.querySelector('summary')!)
    expect(host.querySelectorAll('.names-week > div')).toHaveLength(14)
  })

  it('keeps the list to compare and opens a line of it in the checker', async () => {
    await show(page)
    await click(button('Phone number'))
    await type('.names-compare textarea', '0651654565\n081 465 6545')
    const rows = [...host.querySelectorAll('.names-ranked b')].map((b) => b.textContent)
    expect(rows).toEqual(['1. 081 465 6545', '2. 0651654565'])
    await click(el('.names-ranked button'))
    expect((el('.names-field input') as HTMLInputElement).value).toBe('081 465 6545')
    expect(host.textContent).toContain('The only 8 is in the first digits, which belong to the network.')
    expect(readJson<Record<string, unknown>>(KEYS.numberLists, {})[id]).toEqual({ phone: '0651654565\n081 465 6545', updated: expect.any(String) })
  })

  it('never keeps a bank account number', async () => {
    await show(page)
    await click(button('Bank account'))
    await type('.names-field input', '987-6-54321-0')
    expect(host.textContent).toContain('The app does not save it')
    expect(host.querySelector('textarea')).toBeNull()
    expect(Object.values({ ...localStorage }).join(' ')).not.toContain('54321')
  })

  it('opens on the house number when Lucky home sends people there', async () => {
    openNames(() => {}, 'house')
    await show(page)
    expect(el('.shelf-switch [aria-pressed=true]').textContent).toBe('House number')
  })

  it('gives the numerology reading the same answer for the same number', async () => {
    await show(page)
    await click(button('Car plate'))
    await type('.names-field input', '4กข 5900')
    const onPage = el('.names-result').textContent
    await show(<NumberCheck birth={6} />)
    await act(async () => {
      const s = el('select') as HTMLSelectElement
      s.value = 'plate'
      s.dispatchEvent(new Event('change', { bubbles: true }))
    })
    await type('input', '4กข 5900')
    expect(el('.names-result').textContent).toBe(onPage)
  })

  it('no longer checks or finds names (Po, 22 December 2026)', async () => {
    await show(page)
    expect([...host.querySelectorAll('.shelf-switch button')].map((b) => b.textContent)).toEqual(['Phone number', 'Car plate', 'House number', 'Bank account'])
    expect(host.textContent).not.toMatch(/\bnames?\b/i)
  })
})
