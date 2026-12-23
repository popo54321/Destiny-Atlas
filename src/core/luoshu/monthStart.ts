// About when each solar month starts, for text that names the months of a year in advance. The exact
// moment moves by a day or so from year to year: solarYearMonth (solar.ts) has it.

/** Day and calendar month of each start, from the 寅 month at 立春 (4 February) to the 丑 month in January. */
export const SOLAR_MONTH_START: readonly (readonly [day: number, month: number])[] = [
  [4, 2], [6, 3], [5, 4], [5, 5], [6, 6], [7, 7], [7, 8], [8, 9], [8, 10], [7, 11], [7, 12], [6, 1],
]
