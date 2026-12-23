// The four pillars as the Bazi analysis takes them: the pillar's place and its stem and branch.
import { type Branch, type Stem } from '../../core/ganzhi/index.ts'

export type PillarKey = 'year' | 'month' | 'day' | 'hour'
export interface SimplePillar {
  key: PillarKey
  stem: Stem
  branch: Branch
}

/** A chart's pillars as the analysis takes them, without the chart's own extras. */
export const simplePillars = (chart: { pillars: readonly SimplePillar[] }): SimplePillar[] => chart.pillars.map(({ key, stem, branch }) => ({ key, stem, branch }))
