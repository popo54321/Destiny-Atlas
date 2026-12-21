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
  monthIntro: (name: string, smallDate: string) => string
  legend: string
  dotsFrom: (art: string) => string
  dotsAll: string
  clashMark: string
  legendClash: string
  today: string
  datesTitle: string
  festivalsTitle: string
  festivalUntil: (date: string) => string
  festivalMore: string
  noGood: string
}
