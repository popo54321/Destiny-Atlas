import { afterEach } from 'vitest'
import { hearHiddenErrors } from './core/text/safe.ts'

// Runs before every test file (vite.config.ts, test.setupFiles). happy-dom opens a window
// 1024 px wide, which is the computer layout since J21 (src/app/layout.ts). The tests were
// written for the phone layout, so a happy-dom window starts at an iPhone 13's size; the
// tests for the computer layout widen it themselves (src/app/layout.test.tsx).
const dom = (globalThis as { happyDOM?: { setViewport: (v: { width: number; height: number }) => void } }).happyDOM
dom?.setViewport({ width: 390, height: 844 })
// Page tests wrap what they do in React's act().
Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })

// Tests without a window get an empty storage of their own, as a browser has.
const saved = new Map<string, string>()
globalThis.localStorage ??= {
  getItem: (k) => saved.get(k) ?? null,
  setItem: (k, v) => void saved.set(k, String(v)),
  removeItem: (k) => void saved.delete(k),
  clear: () => saved.clear(),
  key: (i) => [...saved.keys()][i] ?? null,
  get length() {
    return saved.size
  },
}

// The app hides an art's error and shows the page without that art (core/text/safe.ts). A test fails on it.
const hidden: unknown[] = []
hearHiddenErrors((error) => hidden.push(error))
afterEach(() => {
  const [first] = hidden.splice(0)
  if (first) throw first
})
