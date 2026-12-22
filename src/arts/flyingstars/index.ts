// Flying Stars feng shui's entry in the art registry (arts/registry.ts): its light part, its
// All systems text and its code for each page. No React: the view and the calendar are read
// from arts/views.ts and arts/calendars.ts.
import { systemInfo } from '../../systems/systems.ts'
import { SYSTEMS_TH } from '../../systems/systems.th.ts'
import type { ArtModule } from '../types.ts'
import { flyingstarsMethod } from './goodDaysMethod.ts'
import { flyingstarsMatchNames } from './matchNames.ts'
import { flyingstars as articleEn } from './article.ts'
import { flyingstars as articleTh } from './article.th.ts'
import { flyingstarsBase } from './base.ts'
import { fengShuiDirection } from './direction.ts'
import { flyingStarsExport } from './export.ts'
import { flyingStarsDay } from './goodDays.ts'
import { fengShuiMatch } from './match.ts'
import { flyingstarsTopics } from './topics.ts'
import { yearEvents, yearMonth } from './yearAhead.ts'

export const flyingstars: ArtModule = {
  ...flyingstarsBase,
  info: { en: systemInfo('flyingstars'), th: SYSTEMS_TH.flyingstars },
  goodDays: flyingStarsDay,
  goodDaysMethod: flyingstarsMethod,
  match: { names: flyingstarsMatchNames, read: (a, b, purpose, { lang }) => fengShuiMatch(a, b, purpose, lang), skip: 'unread' },
  export: flyingStarsExport,
  exportSize: { perDay: 150, profile: 500, msPerDay: 2 },
  dayDirection: fengShuiDirection,
  yearAhead: { month: yearMonth, keyDates: yearEvents },
  topics: flyingstarsTopics,
  article: { en: articleEn, th: articleTh },
}
