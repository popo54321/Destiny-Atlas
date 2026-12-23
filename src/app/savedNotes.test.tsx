// @vitest-environment happy-dom
// The app says when saved people couldn't be read, and when it can't keep what is typed in (J125).
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { KEYS, dropUnread } from '../core/store/index.ts'
import { _resetPeopleCache, activePerson, updatePerson } from '../people/people.ts'
import SavedNotes from './SavedNotes.tsx'

let box: HTMLElement
let root: Root
beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  localStorage.clear()
  _resetPeopleCache()
  dropUnread()
  box = document.createElement('div')
  root = createRoot(box)
})
afterEach(() => {
  act(() => root.unmount())
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})
const draw = (tab: string) => act(async () => root.render(<SavedNotes tab={tab} />))

it('says nothing on a healthy device', async () => {
  await draw('people')
  expect(box.textContent).toBe('')
})

it('says so when saved people could not be read, until the copy is deleted', async () => {
  localStorage.setItem(KEYS.people, '{"people":[{"id"')
  await draw('today')
  expect(box.textContent).toContain('could not be read')
  vi.stubGlobal('confirm', () => true)
  act(() => [...box.querySelectorAll('button')].find((b) => b.textContent === 'Delete the copy')!.click())
  expect(box.textContent).toBe('')
  expect(localStorage.getItem(KEYS.unread)).toBeNull()
})

it('says so when the device has no room, once there is something to lose', async () => {
  await draw('people')
  const real = globalThis.localStorage
  vi.stubGlobal('localStorage', { getItem: (k: string) => real.getItem(k), setItem: () => { throw new Error('full') }, removeItem: () => {} })
  await act(async () => updatePerson(activePerson().id, { ...activePerson().form, name: 'Bee' }))
  expect(box.textContent).toContain('storage is full or blocked')
  await draw('festivals')
  expect(box.textContent).toBe('')
})
