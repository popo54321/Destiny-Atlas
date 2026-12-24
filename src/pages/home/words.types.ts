// The shape of the words in words.ts and words.th.ts, as a type only, so the two files
// need not import each other.

import type { DayView } from '../today/DayTabs.tsx'

/** What someone opens the app with. */
export type HomeNeed = 'bigDay' | 'worry' | 'dream' | 'two' | 'year'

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
  /** Over the tiles by need, and each tile. */
  needTitle: string
  need: Record<HomeNeed, { label: string; note: string }>
  /** Over the list of every page. */
  pickTopic: string
  byCulture: string
  /** A culture button's spoken label. */
  cultureReadings: (name: string) => string
  more: string
  /** The button that opens the app and updates card on Settings. */
  appAndUpdates: string
  cowHello: string
}
