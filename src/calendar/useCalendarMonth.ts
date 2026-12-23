import { useState } from 'react'
import { useMonthState, type StorageKey } from '../core/store/index.ts'
import type { YearMonth } from '../core/time/index.ts'

/** The month shown, saved under `key`, and the tapped day as "2026-12-22". Another month closes the day. */
export function useCalendarMonth(key: StorageKey) {
  const [ym, setYm] = useMonthState(key)
  const [selected, select] = useState<string>()
  const setMonth = (p: Partial<YearMonth>) => {
    setYm(p)
    select(undefined)
  }
  return { ym, setMonth, selected, select }
}
