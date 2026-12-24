// What the page tests share: drawing a page, taking it away again, the choice of what to see, and
// sample people. Importing this file takes the page away after every test; `afterEach(reset)` also
// empties the storage. A test that starts the app's modules anew (vi.resetModules) keeps its own set-up.
import { act, type ReactNode } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach } from 'vitest'
import { DEFAULT_FORM, type FormState } from '../chart/formState.ts'
import { KEYS, write, writeJson } from '../core/store/index.ts'
import { _resetPeopleCache } from '../people/people.ts'
import { _resetFollowed } from '../shared/lens/customs.ts'
import { _resetLensCache, type Lens } from '../shared/lens/lens.ts'
import type { OriginId } from '../systems/regions.ts'

let root: Root | null = null
/** Holds what `draw` drew. It is in the document. */
export let box: HTMLDivElement

/** Takes away what is drawn. */
export function clear(): void {
  act(() => root?.unmount())
  root = null
  box?.remove()
}
afterEach(clear)

function open(): Root {
  clear()
  box = document.createElement('div')
  document.body.append(box)
  return (root = createRoot(box))
}

/** Draws a page in place of the one before, and gives its box. */
export function draw(page: ReactNode): HTMLDivElement {
  const r = open()
  act(() => r.render(page))
  return box
}

/** Draws in the same place without starting anew, as when a page is given something else to show. The first time it is `draw`. */
export function redraw(page: ReactNode): void {
  const r = root ?? open()
  act(() => r.render(page))
}

/** `draw` for a page that loads a part of itself first. */
export async function drawLoaded(page: ReactNode): Promise<HTMLDivElement> {
  const r = open()
  await act(async () => r.render(page))
  return box
}

const forget = () => {
  _resetLensCache()
  _resetFollowed()
  _resetPeopleCache()
}

/** What the app finds saved: the language, what to see, and the peoples followed for their customs. */
export function choose(lens: Lens | string, lang = 'en', combine = false, followed: OriginId[] = []): void {
  write(KEYS.lang, lang)
  writeJson(KEYS.lens, { lens, combine, chosen: true })
  writeJson(KEYS.customs, followed)
  forget()
}

/** Saves people as p0, p1 and on, the first one active and "me". What a form leaves out is the app's own default. */
export function savePeople(...forms: Partial<FormState>[]): void {
  const people = forms.map((form, i) => ({ id: `p${i}`, form: { ...DEFAULT_FORM, ...form }, updated: '2026-12-01T00:00:00.000Z' }))
  writeJson(KEYS.people, { people, activeId: 'p0', meId: 'p0' })
  forget()
}

/** A man born in Bangkok on 15 April 1994 at 09:31, the first of the golden files' people. */
export const TEST_PERSON = { ...DEFAULT_FORM, name: 'Test', date: '1994-04-15', time: '09:31' }

/** Takes the page away and empties the storage, as on a new phone. */
export function reset(): void {
  clear()
  localStorage.clear()
  forget()
}
