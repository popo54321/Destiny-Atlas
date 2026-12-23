// The weekday names the Good days words use, Sunday first (index = Date.getDay()).
// A leaf file, so the shared word files and each art's word files can both import it.
import { DAYS_EN, DAYS_TH } from '../../i18n/dates.ts'

export const DAY_NAME: readonly string[] = DAYS_EN
export const DAY_TH = DAYS_TH.map((d) => `วัน${d}`)
