// @vitest-environment happy-dom
// Two windows and the birth form (J125 with J117): a date half typed in one window stays while the
// other changes the same person, and what comes in from there is not lost when the date is finished.
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { afterEach, expect, it, vi } from 'vitest'
import { NEW_FORM } from '../chart/formState.ts'
import { KEYS } from '../core/store/index.ts'
import ProfilePage from './ProfilePage.tsx'
import { _resetPeopleCache, activePerson, getPeople } from './people.ts'

const Ann = { id: 'a', form: { ...NEW_FORM, name: 'Ann', date: '1994-04-15' }, updated: '2026-12-01T00:00:00.000Z' }
afterEach(() => vi.unstubAllGlobals())

it('a half-typed date survives a change from the other window', () => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  localStorage.setItem(KEYS.people, JSON.stringify({ people: [Ann], activeId: 'a', meId: 'a' }))
  _resetPeopleCache()
  const box = document.body.appendChild(document.createElement('div'))
  const root = createRoot(box)
  act(() => root.render(<ProfilePage onRead={() => {}} />))
  const year = () => box.querySelector<HTMLInputElement>('.date-field input')!
  const type = (v: string) =>
    act(() => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(year(), v)
      year().dispatchEvent(new Event('input', { bubbles: true }))
    })
  type('19')
  expect(activePerson().form.date).toBe('1994-04-15')
  // The other window gives a birth time and adds somebody.
  localStorage.setItem(KEYS.people, JSON.stringify({ people: [{ ...Ann, form: { ...Ann.form, time: '09:31', timeUnknown: false }, updated: '2026-12-02T00:00:00.000Z' }, { ...Ann, id: 'b' }], activeId: 'b', meId: 'a' }))
  act(() => void window.dispatchEvent(Object.assign(new Event('storage'), { key: KEYS.people })))
  expect(year().value).toBe('19')
  expect(box.querySelector<HTMLInputElement>('input[type=time]')!.value).toBe('09:31')
  type('1995')
  expect(activePerson()).toMatchObject({ id: 'a', form: { date: '1995-04-15', time: '09:31' } })
  expect(getPeople().people).toHaveLength(2)
  act(() => root.unmount())
})
