import { afterEach } from 'vitest'
import { hearHiddenErrors } from './core/text/safe.ts'

// Runs before every test file (vite.config.ts, test.setupFiles). happy-dom opens a window
// 1024 px wide, which is the computer layout since J21 (src/app/layout.ts). The tests were
// written for the phone layout, so a happy-dom window starts at an iPhone 13's size; the
// tests for the computer layout widen it themselves (src/app/layout.test.tsx).
const dom = (globalThis as { happyDOM?: { setViewport: (v: { width: number; height: number }) => void } }).happyDOM
dom?.setViewport({ width: 390, height: 844 })

// The app hides an art's error and shows the page without that art (core/text/safe.ts). A test fails on it.
const hidden: unknown[] = []
hearHiddenErrors((error) => hidden.push(error))
afterEach(() => {
  const [first] = hidden.splice(0)
  if (first) throw first
})
