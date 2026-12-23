// Java and Bali's entry in the art registry. It loads on its own (arts/lateArts.ts). No React: the view and the
// calendar are in parts.ts. Left out because no rule was found: Year ahead, lucky colours and numbers, life periods.
import { systemInfo } from '../../systems/systems.ts'
import { SYSTEMS_TH } from '../../systems/systems.th.ts'
import type { ArtModule } from '../types.ts'
import { javabali as articleEn } from './article.ts'
import { javabali as articleTh } from './article.th.ts'
import { javabaliBase } from './base.ts'
import { javabaliDaily } from './daily.ts'
import { javabaliExport } from './export.ts'
import { javabaliDay } from './goodDays.ts'
import { javabaliMethod } from './goodDaysMethod.ts'
import { javabaliMatch } from './match.ts'
import { javabaliMatchNames } from './matchNames.ts'
import { javabaliTopics } from './topics.ts'

export const javabali: ArtModule = {
  ...javabaliBase,
  info: { en: systemInfo('javabali'), th: SYSTEMS_TH.javabali },
  goodDays: javabaliDay,
  daily: javabaliDaily,
  goodDaysMethod: javabaliMethod,
  match: { names: javabaliMatchNames, read: (a, b, purpose, { lang }) => javabaliMatch(a, b, purpose, lang), skip: 'unread' },
  export: javabaliExport,
  exportSize: { perDay: 150, profile: 1500, msPerDay: 0.02 },
  topics: javabaliTopics,
  article: { en: articleEn, th: articleTh },
}
