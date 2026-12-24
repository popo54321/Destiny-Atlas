// Green flags and red flags on Readings: a person's best points and what to watch, in short lines. The
// lines are the arts' own, from the same tables as their readings (src/arts/<id>/flags.ts). This file
// only puts them in order. Nothing here is scored.
import { ART_ANSWERS } from '../arts/answers.ts'
import type { ArtId } from '../arts/ids.ts'
import type { ChartResult } from '../chart/engine/chart.ts'
import { safeOr } from '../core/text/index.ts'
import type { Lang } from '../i18n/lang.ts'
import { Context, type TogetherOptions } from './context.ts'
import type { ArtFlags, FlagLine, Flags, SaidFlag } from './flags.types.ts'

/** How many of each stand on the card and on the picture. */
export const FLAGS_SHOWN = 3

/** Each art's own flags, for the arts that describe a person's nature. In steps, an art at a time. */
export function* flagsInSteps(chart: ChartResult, arts: readonly ArtId[], opts: TogetherOptions, lang: Lang): Generator<void, ArtFlags[]> {
  const x = new Context(chart, opts.today ?? new Date(), opts, lang)
  const out: ArtFlags[] = []
  for (const art of arts) {
    const said = safeOr(() => ART_ANSWERS[art]?.flags?.(x) ?? null, null)
    if (said) out.push({ art, ...said })
    yield
  }
  return out
}

/** One line from each art in turn, then each art's second, so no art fills the card. */
function inTurn(arts: readonly ArtFlags[], side: 'good' | 'care'): SaidFlag[] {
  const seen = new Set<string>()
  const most = Math.max(0, ...arts.map((a) => a[side].length))
  return Array.from({ length: most }, (_, i) => i).flatMap((i) =>
    arts.flatMap((a) => {
      const line: FlagLine | undefined = a[side][i]
      const key = line && (line.same ?? line.text)
      if (!key || seen.has(key)) return []
      seen.add(key)
      return [{ ...line, art: a.art }]
    }),
  )
}

/** Every flag of the arts given, the ones to show first at the top. */
export const flagsOf = (arts: readonly ArtFlags[]): Flags => ({ good: inTurn(arts, 'good'), care: inTurn(arts, 'care') })
