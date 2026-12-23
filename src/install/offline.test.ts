// @vitest-environment happy-dom
// The page's side of storing the app (sw.test.ts has the worker's): when it asks, and asks again.
import { afterEach, beforeEach, expect, it, vi } from 'vitest'

let asked: { keep: { build: string; opened: string[]; all: boolean } }[]
let worker: EventTarget
let updates: number
const answer = (stored: object) => worker.dispatchEvent(new MessageEvent('message', { data: { stored } }))

beforeEach(async () => {
  vi.useFakeTimers()
  asked = []
  updates = 0
  worker = Object.assign(new EventTarget(), { ready: Promise.resolve({ update: async () => void updates++, active: { postMessage: (m: (typeof asked)[number]) => void asked.push(m) } }) })
  Object.defineProperty(navigator, 'serviceWorker', { value: worker, configurable: true })
  vi.resetModules()
  ;(await import('./offline.ts')).setUpOffline()
  await vi.advanceTimersByTimeAsync(3000)
})
afterEach(() => void vi.useRealTimers())

it('asks once the first screen has settled, again when a newer worker takes over, and after a try that was cut off', async () => {
  expect(asked).toHaveLength(1)
  expect(asked[0].keep.all).toBe(true)
  worker.dispatchEvent(new Event('controllerchange'))
  await vi.advanceTimersByTimeAsync(0)
  expect(asked).toHaveLength(2)
  // Until a worker answers it asks again, and has the browser look for a newer worker each time.
  expect(updates).toBe(2)
  await vi.advanceTimersByTimeAsync(20_000)
  expect([asked.length, updates]).toEqual([3, 3])
  asked = asked.slice(0, 1)
  // One that waits for its turn is asked in place of the older one.
  const toWaiting: unknown[] = []
  Object.assign(await (worker as unknown as { ready: Promise<object> }).ready, { waiting: { postMessage: (m: unknown) => void toWaiting.push(m) } })
  window.dispatchEvent(new Event('online'))
  await vi.advanceTimersByTimeAsync(0)
  expect([toWaiting.length, asked.length]).toEqual([1, 1])
  Object.assign(await (worker as unknown as { ready: Promise<object> }).ready, { waiting: null })
  // After a try that was cut off it asks again by itself, waiting longer each time, until everything is in.
  answer({ all: true, resting: true, cut: true }) // the older version is whole, the new one isn't
  await vi.advanceTimersByTimeAsync(40_000)
  expect(asked).toHaveLength(2)
  answer({ all: true, resting: true, cut: true })
  await vi.advanceTimersByTimeAsync(79_000)
  expect(asked).toHaveLength(2)
  window.dispatchEvent(new Event('online'))
  await vi.advanceTimersByTimeAsync(0)
  expect(asked).toHaveLength(3)
  answer({ all: true, resting: true, cut: false })
  window.dispatchEvent(new Event('online'))
  await vi.advanceTimersByTimeAsync(600_000)
  expect(asked).toHaveLength(3)
})
