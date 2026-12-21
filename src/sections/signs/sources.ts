// A small helper for the signs' sources: each one was opened while writing (J5,
// 17 December 2026), and the text says only what the page says.
import type { Source } from '../content.types.ts'

/** A source: its title as the page gives it, who published it, the year if given, and its address. */
export const src = (title: string, by: string, url: string, year?: number): Source => (year ? { title, by, year, url } : { title, by, url })
