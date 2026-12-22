/// <reference types="node" />
// For the speed tests only. Counts the processor time this test's own process used, in
// milliseconds, not the time on the clock: other tests running beside it on a busy machine make
// the clock time longer without the code being any slower. The time that counts is the quickest
// of three. Each run gets its own year, so nothing kept from the run before can make the next one
// look quicker than it is.
export function quickestOf3(run: (year: number) => void): number {
  return Math.min(
    ...[2027, 2028, 2029].map((year) => {
      const before = process.cpuUsage()
      run(year)
      const used = process.cpuUsage(before)
      return (used.user + used.system) / 1000
    }),
  )
}
