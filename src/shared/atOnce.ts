// For tests only: stands in for useInSteps.ts, so a page has its whole result as soon as it is drawn
// (vi.mock('…/shared/useInSteps.ts', () => import('…/shared/atOnce.ts'))). The steps have their own test.
import { useMemo } from 'react'
import { whole } from '../core/steps.ts'

export const useInSteps = <T>(work: (() => Generator<unknown, T>) | null): T | undefined => useMemo(() => (work ? whole(work()) : undefined), [work])
export const useProgress = <T>(work: (() => Generator<unknown, T>) | null): { value?: T } => ({ value: useInSteps(work) })
