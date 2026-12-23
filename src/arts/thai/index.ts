// Thai astrology's entry in the art registry (arts/registry.ts): its light part, its
// All systems text and its code for each page. No React: the view and the calendar
// are read from arts/views.ts and arts/calendars.ts.
import { systemInfo } from '../../systems/systems.ts'
import { SYSTEMS_TH } from '../../systems/systems.th.ts'
import type { ArtModule } from '../types.ts'
import { thaiMethod } from './goodDaysMethod.ts'
import { thaiMatchNames } from './matchNames.ts'
import { thai as articleEn } from './article.ts'
import { thai as articleTh } from './article.th.ts'
import { thaiBase } from './base.ts'
import { thaiExport } from './export.ts'
import { thaiDaily } from './daily.ts'
import { thaiDay } from './goodDays.ts'
import { thaiLucky } from './lucky.ts'
import { thaiMatch } from './match.ts'
import { thaiTopics } from './topics.ts'
import { yearEvents } from './yearAhead.ts'

export const thai: ArtModule = {
  ...thaiBase,
  info: { en: systemInfo('thai'), th: SYSTEMS_TH.thai },
  goodDays: thaiDay,
  daily: thaiDaily,
  goodDaysMethod: thaiMethod,
  match: { names: thaiMatchNames, read: (a, b, purpose, { lang }) => thaiMatch(a, b, purpose, lang), skip: 'unread' },
  export: thaiExport,
  exportSize: { perDay: 420, profile: 1300, msPerDay: 0.08 },
  lucky: thaiLucky,
  // The months are read in yearahead/yearAhead.ts, which works the window out once.
  yearAhead: { keyDates: yearEvents, needsTime: true },
  topics: thaiTopics,
  article: { en: articleEn, th: articleTh },
}
