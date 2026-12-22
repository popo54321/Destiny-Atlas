// Sukuyō on the card of main results (systems/together.ts): its headline and its facts.
import { todayYmd } from '../../core/time/today.ts'
import type { ArtResult, Context } from '../../systems/context.ts'
import { sukuyoReading, stationLabel } from './reading.ts'
import { kindOf, placeOf, stationOf, stationOn } from './sukuyo.ts'
import { SUKUYO_WORDS } from './words.ts'
import { pick } from '../../i18n/lang.ts'

export function sukuyoResult(x: Context): ArtResult {
  const w = pick(SUKUYO_WORDS, x.lang)
  const me = stationOf(x.base)
  const now = stationOn(todayYmd(x.today))
  return {
    headline: sukuyoReading(me, x.today, x.lang).plainHeadline!,
    facts: [
      { label: w.together.station, value: `${stationLabel(me.i, x.lang)} (${w.stations[me.i].indian})` },
      { label: w.together.kind, value: w.kind[kindOf(me.i)].name },
      { label: w.together.today, value: w.day[placeOf(me.i, now.i)].word },
    ],
  }
}
