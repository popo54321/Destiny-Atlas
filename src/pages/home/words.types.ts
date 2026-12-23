// The shape of the words in words.ts and words.th.ts, as a type only, so the two files
// need not import each other.

import type { DayView } from '../today/DayTabs.tsx'

export interface HomePageWords {
  /** The greeting, with the chosen person's name when there is one. */
  hello: (name: string) => string
  /** The heading over today's luck, with the person's name when there is one. */
  /** The heading over the card, for the day it shows. */
  luck: Record<DayView, (name: string) => string>
  generalReading: string
  seeToday: string
  enterBirthDetails: string
  entertainmentOnly: string
  pickTopic: string
  byCulture: string
  /** A culture button's spoken label. */
  cultureReadings: (name: string) => string
  comingLater: string
  laterNote: string
  /** The tag on a planned section's tile. */
  placeholder: string
  more: string
  cowHello: string
}
