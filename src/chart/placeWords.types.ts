// The shape of the words in placeWords.ts and placeWords.th.ts, as a type only, so the two files
// need not import each other.

export interface PlaceWords {
  /** For a screen reader: how many towns the list has, and which one was picked. */
  found: (n: number) => string
  picked: (town: string) => string
  searching: string
  /** The service could not be reached. */
  offline: string
  notFound: string
  /** After it, when the page already has a town. */
  stillUsing: (town: string) => string
}
