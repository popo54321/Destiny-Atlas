// Sukuyō's green and red flags (systems/flags.ts): the birth station. Some stations name nothing to watch.
import { pick } from '../../i18n/lang.ts'
import { flagText } from '../../systems/flagLine.ts'
import type { FlagLine, ReadFlags } from '../../systems/flags.types.ts'
import { stationName } from './reading.ts'
import { stationOf } from './sukuyo.ts'
import { SUKUYO_WORDS } from './words.ts'

export const sukuyoFlags: ReadFlags = (x) => {
  const { i } = stationOf(x.base)
  const me = pick(SUKUYO_WORDS, x.lang).stations[i]
  const line = (text: string): FlagLine => ({ text: flagText(text), from: 'star', term: stationName(i, x.lang) })
  return { good: [line(me.is)], care: me.watch ? [line(me.watch)] : [] }
}
