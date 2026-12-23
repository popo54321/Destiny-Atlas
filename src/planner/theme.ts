import { PLAIN_LUCK } from '../arts/bazi/plainLuck.ts'
import { pick, type Lang } from '../i18n/lang.ts'
import type { PlanDay } from './month.ts'
import { PLANNER_WORDS } from './words.ts'

/** What the day brings the person: "Theme of the day: new ideas". */
export const themeOf = (d: PlanDay, lang: Lang): string => pick(PLANNER_WORDS, lang).brings(PLAIN_LUCK[lang].godShort[d.god])
