// The shape of the words in words.ts and words.th.ts, as a type only, so the two files
// need not import each other.

export interface CalendarPageWords {
  calendarOf: string
  sunday: string
  monday: string
  tuesday: string
  wednesday: string
  thursday: string
  friday: string
  saturday: string
  showYourDay: (when: string | number) => string
  yourDayWhen: (when: string | number) => string
  yourDay: string
  close: string
  /** The month grid (ROADMAP J19). */
  datesFrom: string
  /** Whose month it is when no birth details are filled in. */
  everyone: string
  monthIntro: (name: string, smallDate: string) => string
  /** `own`: the dots are read for somebody. With no birth details in they are everyone's. */
  legend: (own: boolean) => string
  /** Added when several arts are combined, so a dot can be split. */
  legendSplit: string
  dotsFrom: (art: string, own: boolean) => string
  dotsAll: string
  clashMark: string
  legendClash: string
  today: string
  datesTitle: string
  festivalsTitle: string
  festivalUntil: (date: string) => string
  festivalMore: string
  noGood: (own: boolean) => string
  /** On a computer (ROADMAP J21): the intro with the keys, and the line beside the month when no day is open. */
  monthIntroWide: (name: string, smallDate: string) => string
  pickADay: string
}
