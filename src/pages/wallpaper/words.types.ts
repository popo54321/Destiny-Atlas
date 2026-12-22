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
  pattern: string
  patterns: Record<Pattern, string>
  cow: string
  another: string
  size: (w: number, h: number, own: boolean) => string
  alt: (pattern: string, colours: string) => string
  howTitle: string
  how: string[]
  belief: string
}
