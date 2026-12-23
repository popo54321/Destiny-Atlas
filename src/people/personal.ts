// What is saved for a person besides birth details, promises and the diary: names (numerology), phone
// numbers, plates and house numbers, and homes. Each is a list of its own by person id; here they are
// put in the people file, joined from one, and taken away with the person.
import { cleanHomes, homes } from '../arts/flyingstars/homes.ts'
import { cleanNames, names } from '../arts/numerology/names.ts'
import { cleanNumbers, numbers } from './numberLists.ts'

type ByPerson<T> = Record<string, T>

const only = <T>(all: ByPerson<T>, ids: readonly string[]): ByPerson<T> => Object.fromEntries(Object.entries(all).filter(([id]) => ids.includes(id)))
/** The later of two copies. One from before times were kept is older than any, and of two such the one here stays. */
const later = <T extends { updated?: string }>(here: T | undefined, file: T): T => (here && (here.updated ?? '') >= (file.updated ?? '') ? here : file)
const joined = <T>(all: ByPerson<T>, file: ByPerson<T>, one: (here: T | undefined, file: T) => T): ByPerson<T> => ({ ...all, ...Object.fromEntries(Object.entries(file).map(([id, x]) => [id, one(all[id], x)])) })

/** For the file: only the parts that hold something. */
export function personalOf(ids: readonly string[]): Record<string, unknown> {
  const parts = { names: only(names.get(), ids), numbers: only(numbers.get(), ids), homes: only(homes.get(), ids) }
  return Object.fromEntries(Object.entries(parts).filter(([, x]) => Object.keys(x).length > 0))
}

/** Joins these parts of a file, for the people who are here. The later copy wins, home by home. False when the browser couldn't keep it all. */
export function joinPersonal(file: Record<string, unknown>, ids: readonly string[]): boolean {
  const n = only(cleanNames(file.names), ids)
  const u = only(cleanNumbers(file.numbers), ids)
  const h = only(cleanHomes(file.homes), ids)
  const has = (x: object) => Object.keys(x).length > 0
  return [
    !has(n) || names.change((all) => joined(all, n, later)),
    !has(u) || numbers.change((all) => joined(all, u, later)),
    !has(h) || homes.change((all) => joined(all, h, (here = [], file) => [...here.map((x) => { const y = file.find((f) => f.id === x.id); return y ? later(x, y) : x }), ...file.filter((f) => !here.some((x) => x.id === f.id))])),
  ].every(Boolean)
}

/** Whether any of this is saved for a person. */
export const hasPersonal = (id: string): boolean => [names, numbers, homes].some((s) => Object.hasOwn(s.get(), id))

/** Takes it all away, with the person's place in the beds of other people's homes. */
export function removePersonal(id: string): void {
  names.change((all) => without(all, id))
  numbers.change((all) => without(all, id))
  homes.change((all) =>
    Object.fromEntries(Object.entries(without(all, id)).map(([who, list]) => [who, list.map((h) => (h.beds ? { ...h, beds: Object.fromEntries(Object.entries(h.beds).filter(([, b]) => b.id !== id)) } : h))])),
  )
}
const without = <T>(all: ByPerson<T>, id: string): ByPerson<T> => Object.fromEntries(Object.entries(all).filter(([k]) => k !== id))
