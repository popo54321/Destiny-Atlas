// The shape of Sukuyō's words (words.ts in English, words.th.ts in Thai).
import type { Kind, Pair, Place } from './sukuyo.ts'

export interface Station {
  /** The name as it is said, without 宿. Several share one, so the character always follows. */
  name: string
  /** The Indian star it matches, by name. */
  indian: string
  /** What the old text says of someone born under it, softened: a sentence with no "you" in Thai. */
  is: string
  /** What to watch for, where the text gives something. */
  watch?: string
}

export interface SukuyoWords {
  /** In the order of STATIONS (sukuyo.ts). */
  stations: readonly Station[]
  kind: Record<Kind, { name: string; text: string }>
  /** Your own day: one or two words for a calendar square, then what to do. "Today" is swapped for another day by the pages. */
  day: Record<Place, { word: string; text: string }>
  /** What each kind of tie means for two people. */
  pair: Record<Pair, { label: string; headline: string; helps: string; strains?: string; todo: string }>
  distance: Record<'near' | 'middle' | 'far', string>
  /** The Good days purposes DAY_LINES speaks of. */
  purpose: Record<string, string>
  list: (xs: string[]) => string
  spell: { short: string; text: string; more: (from: string, to: string) => string }
  reading: {
    system: string
    headline: (name: string, kind: string) => string
    count: { title: string; plain: string[]; detail: (station: string, indian: string) => string[] }
    station: { title: string; plainTitle: string; watch: string; from: string }
    kindTitle: string
    today: { title: string; plainTitle: string; station: (name: string) => string }
    other: { title: string; text: (a: string, b: string) => string }
  }
  view: {
    title: string
    chart: string
    intro: string
    station: string
    old: string
    oldDate: (month: number, day: number, leap: boolean) => string
    indian: string
    kind: string
    next: string
    nextNote: string
  }
  goodDays: {
    /** A station day that helps, or not, the matter asked about. */
    lineGood: (purpose: string) => string
    lineBad: (purpose: string) => string
    noLine: string
    wholeDay: string
  }
  match: {
    todo: (text: string) => string
    born: (a: string, sa: string, b: string, sb: string) => string
    /** Both, one or neither side is on the old text's list of good company. */
    sides: { both: string; one: (a: string) => string; none: string }
    notAlone: string
    other: (name: string) => string
  }
  calendar: {
    title: string
    help: string
    helpFor: (name: string) => string
    noPerson: string
    year: string
    month: string
    range: string
    station: string
    goodFor: string
    notFor: string
    forYou: string
    spell: string
    twenty8: string
    you: string
    art: string
  }
  together: { station: string; kind: string; today: string }
}
