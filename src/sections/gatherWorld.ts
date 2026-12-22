// Puts a topic's world files together (J100). A leaf file: each topic's world.ts calls it.

/** Joins the lists of every file, in the order of the files' names. A file may leave a list out. */
export function gatherWorld<T extends object>(files: Record<string, Partial<T>>, empty: T): T {
  const out = { ...empty } as Record<string, readonly unknown[]>
  for (const name of Object.keys(files).sort())
    for (const [list, entries] of Object.entries(files[name]) as [string, readonly unknown[]][]) out[list] = [...(out[list] ?? []), ...entries]
  return out as T
}
