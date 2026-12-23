/**
 * What a list shows of a search. A filter left on must not hide the one entry somebody typed the
 * name of: when nothing found passes the filter (`matching`), everything found shows, and `outside`
 * says so.
 */
export function keepTyped<T>(found: readonly T[], matching: readonly T[], query: string): { shown: readonly T[]; outside: boolean } {
  const outside = !matching.length && found.length > 0 && !!query.trim()
  return { shown: outside ? found : matching, outside }
}
