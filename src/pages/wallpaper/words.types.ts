import type { Pattern } from './draw.ts'

export interface WallpaperWords {
  title: string
  intro: string
  workedOutFor: (name: string) => string
  needsDetails: string
  toDetails: string
  noColours: string
  colours: string
  coloursHelp: string
  /** The two sorts of colours to choose from. */
  whose: string
  mine: string
  sets: string
  /** Over the two groups of colours that are nobody's own luck. */
  festivals: string
  week: string
  setsLabel: string
  /** For someone who sees Thai astrology: the colour of theirs to skip is in the picture. */
  clash: (colour: string) => string
  day: string
  /** Sunday first. */
  days: string[]
  today: (day: string) => string
  pattern: string
  patterns: Record<Pattern, string>
  /** Whose luck a pattern stands for, where it does. */
  patternNotes: Partial<Record<Pattern, string>>
  cow: string
  another: string
  size: (w: number, h: number, own: boolean) => string
  alt: (pattern: string, colours: string) => string
  howTitle: string
  how: string[]
  belief: string
}
