// The Tibetan art's entry in the art registry. It loads on its own (arts/lateArts.ts). No React: the view and
// the calendar are in parts.ts.
import { systemInfo } from '../../systems/systems.ts'
import { SYSTEMS_TH } from '../../systems/systems.th.ts'
import type { ArtModule } from '../types.ts'
import { tibetan as articleEn } from './article.ts'
import { tibetan as articleTh } from './article.th.ts'
import { tibetanBase } from './base.ts'
import { tibetanExport } from './export.ts'
import { tibetanGoodDay } from './goodDays.ts'
import { tibetanMethod } from './goodDaysMethod.ts'
import { tibetanMatch } from './match.ts'
import { tibetanMatchNames } from './matchNames.ts'
import { tibetanTopics } from './topics.ts'
import { tibetanDates, tibetanYears } from './yearAhead.ts'

export const tibetan: ArtModule = {
  ...tibetanBase,
  info: { en: systemInfo('tibetan'), th: SYSTEMS_TH.tibetan },
  goodDays: tibetanGoodDay,
  goodDaysMethod: tibetanMethod,
  match: { names: tibetanMatchNames, read: (a, b, purpose, { lang }) => tibetanMatch(a, b, purpose, lang), skip: 'unread' },
  export: tibetanExport,
  exportSize: { perDay: 110, profile: 1800, msPerDay: 0.02 },
  yearAhead: { year: tibetanYears, keyDates: tibetanDates },
  topics: tibetanTopics,
  article: { en: articleEn, th: articleTh },
}
