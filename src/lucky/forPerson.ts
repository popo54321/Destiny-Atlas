// Gathers each art's lucky colours and numbers for one person, and for one day,
// in the registry's lucky order (ORDER.lucky). Each art's rule is in its own lucky.ts (src/arts/<id>/).
import type { ChartResult } from '../chart/engine/chart.ts'
import { gdPerson, type GdPerson } from '../calendar/gooddays/person.ts'
import { ARTS, ORDER, firstNine } from '../arts/registry.ts'
import type { ArtId } from '../arts/ids.ts'
import { safeOr } from '../core/text/index.ts'
import type { ArtLuck } from './lucky.ts'
import type { DayDirection } from './direction.ts'

/** The arts that give lucky colours or numbers, out of a list (the choice of what to see, ROADMAP J22). */
export const luckyArts = (arts: readonly ArtId[]): ArtId[] => ORDER.lucky.filter((id) => arts.includes(id))

/** The arts out of a list whose own rules give a lucky direction for this day, in the order given. */
export const dayDirections = (date: { year: number; month: number; day: number }, person: GdPerson | null, arts: readonly ArtId[]): { art: ArtId; dir: DayDirection }[] =>
  arts.flatMap((art) => {
    const dir = safeOr(() => ARTS[art].dayDirection?.(date, person) ?? null, null)
    return dir ? [{ art, dir }] : []
  })

/** The person's lifelong colours and numbers, from the arts given (all of them by default). */
export function personLuck(chart: ChartResult, arts: readonly ArtId[] = firstNine(ORDER.lucky)): ArtLuck[] {
  const p = gdPerson(chart)
  return luckyArts(arts).map((id) => ARTS[id].lucky?.person?.(p) ?? null).filter((x): x is ArtLuck => !!x)
}

/**
 * Today’s colours. With a person, every art is counted for them: their own ทักษา against today’s
 * planet, today’s Chinese element against their chart, today’s Hindu planet against their houses,
 * and their personal day number. With no one chosen, the general colours of the day are shown.
 * Only the arts given are read (all of them by default).
 */
export function dayLuck(date: { year: number; month: number; day: number }, weekday: number, person: GdPerson | null, arts: readonly ArtId[] = firstNine(ORDER.lucky)): ArtLuck[] {
  return luckyArts(arts).map((id) => ARTS[id].lucky?.day?.(date, weekday, person) ?? null).filter((x): x is ArtLuck => !!x)
}
