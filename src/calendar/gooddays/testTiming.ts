// For the speed tests only. A busy test machine can make any one run slow, so the time that
// counts is the quickest of three. Each run gets its own year, so nothing kept from the run
// before can make the next one look quicker than it is.
export function quickestOf3(run: (year: number) => void): number {
  return Math.min(
    ...[2027, 2028, 2029].map((year) => {
      const t0 = performance.now()
      run(year)
      return performance.now() - t0
    }),
  )
}
