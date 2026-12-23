// @vitest-environment happy-dom
// Long work in short steps: the page gets a turn after each, every step runs once and in order, and
// leaving the page stops it.
import { afterEach, expect, it, vi } from 'vitest'
import { act } from 'react'
import { clear, draw } from '../testing/page.tsx'
import { useProgress } from './useInSteps.ts'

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
  draw(<Page />)
  expect(steps).toEqual([]) // nothing runs inside the render itself
  await wait()
  expect(steps).toEqual([0, 1, 2, 3, 4])
  expect(seen).toEqual([undefined, 2, 4, 'all'])
  clear()
  steps.length = 0
  draw(<Page />)
  clear()
  await wait()
  expect(steps).toEqual([])
})
