// Sukuyō's entry in the art registry. It loads on its own (arts/lateArts.ts). No React: the view and the
// calendar are in parts.ts.
import { systemInfo } from '../../systems/systems.ts'
import { SYSTEMS_TH } from '../../systems/systems.th.ts'
import type { ArtModule } from '../types.ts'
import { sukuyo as articleEn } from './article.ts'
import { sukuyo as articleTh } from './article.th.ts'
import { sukuyoBase } from './base.ts'
import { sukuyoExport } from './export.ts'
import { sukuyoDay } from './goodDays.ts'
import { sukuyoMethod } from './goodDaysMethod.ts'
import { sukuyoMatch } from './match.ts'
import { sukuyoMatchNames } from './matchNames.ts'
import { sukuyoTopics } from './topics.ts'

export const sukuyo: ArtModule = {
  ...sukuyoBase,
  info: { en: systemInfo('sukuyo'), th: SYSTEMS_TH.sukuyo },
  goodDays: sukuyoDay,
  goodDaysMethod: sukuyoMethod,
  match: { names: sukuyoMatchNames, read: (a, b, purpose, { lang }) => sukuyoMatch(a, b, purpose, lang), skip: 'unread' },
  export: sukuyoExport,
  exportSize: { perDay: 150, profile: 1700, msPerDay: 0.05 },
  topics: sukuyoTopics,
  article: { en: articleEn, th: articleTh },
}
