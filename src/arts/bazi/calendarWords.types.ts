// The shape of the words in calendarWords.ts and calendarWords.th.ts, as a type only, so the two files
// need not import each other.

export interface BaziCalendarWords {
  /** The day, the month and the year have the same animal. */
  sameAnimal: (animal: string) => string
  enterAtLeastYear: string
  forYou: (v: string | number, x: string | number) => string
  harmony: string
  tension: string
  lunarDayDayPillar: (lunar: string | number, pillarText: string | number) => string
  /** Before a small date in an extra month: "leap 6.5". */
  leapShort: string
  defaultsChartCleared: (x: string | number) => string
  defaultsRestored: string
  copiedAsMarkdownPaste: (x: string | number, x2: string | number) => string
  baziCalendar: string
  year: string
  month: string
  timeZoneUtcHours: string
  chartToCompareYear: string
  useMyChart: string
  resetToDefaults: string
  undo: string
  yearOutOfRange: (MIN_YEAR: string | number, MAX_YEAR: string | number) => string
  copyMonthForClaude: string
  copyYearForClaude: string
  downloadYearAsCsv: string
  solarTerms: (year: string | number) => string
  startsMonth: (monthBranch: string | undefined) => string
}
