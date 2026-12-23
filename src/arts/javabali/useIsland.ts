// Which island is open, kept for the visit, so Readings and the calendar open on the same one.
import { useState } from 'react'
import type { Island } from './birth.ts'

let last: Island = 'java'

export function useIsland(): [Island, (i: Island) => void] {
  const [island, set] = useState(last)
  return [island, (i) => { last = i; set(i) }]
}
