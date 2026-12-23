// Mahabote's entry in the art registry. It loads on its own (arts/lateArts.ts). No React: the view and the
// calendar are in parts.ts.
import { systemInfo } from '../../systems/systems.ts'
import { SYSTEMS_TH } from '../../systems/systems.th.ts'
import type { ArtModule } from '../types.ts'
import { mahabote as articleEn } from './article.ts'
import { mahabote as articleTh } from './article.th.ts'
import { mahaboteBase } from './base.ts'
import { mahaboteExport } from './export.ts'
import { mahaboteDay } from './goodDays.ts'
import { mahaboteMethod } from './goodDaysMethod.ts'
import { mahaboteMatch } from './match.ts'
import { mahaboteMatchNames } from './matchNames.ts'
import { mahaboteTopics } from './topics.ts'
import { mahaboteDates, mahaboteYears } from './yearAhead.ts'

export const mahabote: ArtModule = {
  ...mahaboteBase,
  info: { en: systemInfo('mahabote'), th: SYSTEMS_TH.mahabote },
  goodDays: mahaboteDay,
  goodDaysMethod: mahaboteMethod,
  match: { names: mahaboteMatchNames, read: (a, b, purpose, { lang }) => mahaboteMatch(a, b, purpose, lang), skip: 'unread' },
  export: mahaboteExport,
  exportSize: { perDay: 90, profile: 1500, msPerDay: 0.02 },
  yearAhead: { year: mahaboteYears, keyDates: mahaboteDates },
  topics: mahaboteTopics,
  article: { en: articleEn, th: articleTh },
}
