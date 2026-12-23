// @vitest-environment happy-dom
// Long work in short steps: the page gets a turn after each, every step runs once and in order, and
// leaving the page stops it.
import { afterEach, beforeAll, expect, it, vi } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { useProgress } from './useInSteps.ts'

let root: Root
beforeAll(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})
afterEach(() => vi.restoreAllMocks())

let now = 0
const steps: number[] = []
function* work() {
  for (let i = 0; i < 5; i++) {
    steps.push(i)
    now += 8
    yield i + 1
  }
  return 'all'
}
const seen: unknown[] = []
function Page() {
  const { value, soFar } = useProgress(work)
  seen.push(value ?? soFar)
  return null
}
/** One turn at a time, as a browser draws. */
const wait = async () => {
  for (let i = 0; i < 10; i++) await act(() => new Promise((r) => setTimeout(r)))
}

it('lets the page draw after each step, tells how far it is, and stops when told', async () => {
  vi.spyOn(performance, 'now').mockImplementation(() => now)
  root = createRoot(document.createElement('div'))
  act(() => root.render(<Page />))
  expect(steps).toEqual([]) // nothing runs inside the render itself
  await wait()
  expect(steps).toEqual([0, 1, 2, 3, 4])
  expect(seen).toEqual([undefined, 2, 4, 'all'])
  act(() => root.unmount())
  steps.length = 0
  root = createRoot(document.createElement('div'))
  act(() => root.render(<Page />))
  act(() => root.unmount())
  await wait()
  expect(steps).toEqual([])
})
