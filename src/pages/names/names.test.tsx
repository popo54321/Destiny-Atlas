// @vitest-environment happy-dom
// Lucky names and numbers on the page (ROADMAP J27): the parts, saving a name to the person, the
// list to compare, the link from Lucky home, and the one checker shared with the numerology reading.
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import NumberCheck from '../../arts/numerology/NumberCheck.tsx'
import { KEYS, readJson } from '../../core/store/index.ts'
import { setNameEntry } from '../../arts/personData.ts'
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

describe('Lucky names and numbers', () => {
  it('saves a typed name to the person, where numerology keeps names', async () => {
    await show(page)
    await type('.names-field input', 'นายพิพัฒน์ ใจดี')
    expect(host.textContent).toContain('The title นาย is left out')
    await click(button('Save this name'))
    expect(readJson<Record<string, { thai?: string }>>(KEYS.numerologyNames, {})[id].thai).toBe('นายพิพัฒน์ ใจดี')
    expect(host.textContent).toContain('Saved for Tester')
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
    expect(readJson<Record<string, unknown>>(KEYS.numberLists, {})[id]).toEqual({ phone: '0651654565\n081 465 6545' })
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

  const pickOption = (nth: number, value: string) =>
    act(async () => {
      const s = host.querySelectorAll<HTMLSelectElement>('.names-choices select')[nth]
      s.value = value
      s.dispatchEvent(new Event('change', { bubbles: true }))
    })

  it('finds names for a wish, saves one with the surname, and opens it in the check and back', async () => {
    await show(page)
    await click(button('Find names that suit this birth day'))
    expect(el('.shelf-switch [aria-pressed=true]').textContent).toBe('Find a name')
    // Born on Friday: luck and money is จ to ญ.
    await pickOption(0, 'money')
    await type('.names-field input', 'ใจดี')
    const first = el('.names-found')
    expect(first.querySelector('.fits')!.textContent).toMatch(/^First letter [จฉชซฌญ]: Luck and money$/)
    expect(first.textContent).toContain('With the surname:')
    const name = `${first.querySelector('h3 [lang=th]')!.textContent} ใจดี`
    await click(first.querySelector<HTMLElement>('.names-found-do button')!)
    expect(readJson<Record<string, unknown>>(KEYS.numberLists, {})[id]).toEqual({ name })
    expect(el('.names-found-do button').getAttribute('aria-pressed')).toBe('true')
    expect(el('.names-ranked b').textContent).toBe(`1. ${name}`)
    await click(host.querySelectorAll<HTMLElement>('.names-found-do button')[1])
    expect((el('.names-field input') as HTMLInputElement).value).toBe(name)
    // The choices are still there on the way back, and the name can be taken out of the list.
    await click(button('Find a name'))
    expect((el('.names-field input') as HTMLInputElement).value).toBe('ใจดี')
    await click(el('.names-found-do button'))
    expect(readJson<Record<string, unknown>>(KEYS.numberLists, {})[id]).toBeUndefined()
  })

  it('starts with the person’s own surname and leaves it off nicknames', async () => {
    setNameEntry(id, { thai: 'นายพิพัฒน์ ใจดี' })
    await show(page)
    await click(button('Find a name'))
    expect((el('.names-field input') as HTMLInputElement).value).toBe('ใจดี')
    await pickOption(2, 'nick')
    expect(host.querySelector('.names-page > .names-field input')).toBeNull()
    expect(host.textContent).not.toContain('With the surname:')
  })
})
