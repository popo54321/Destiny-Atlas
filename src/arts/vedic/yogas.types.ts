// The shapes of the yogas, doshas and Saturn phases in yogas.ts, as types only, so the plain
// texts can name them without an import loop through the words.
import type { Graha } from './vedic.ts'

export interface Yoga {
  id: string
  name: string
  /** Sanskrit name with a plain gloss. */
  gloss: string
  /** Who forms it, in plain words. */
  formedBy: string
  /** Notes on strength or cancellation. */
  notes: string[]
  kind: 'raja' | 'dhana' | 'mahapurusha' | 'lunar' | 'solar' | 'cancellation'
  strong: boolean
  /** The planets that form it; it shows most in their chapters of life. */
  planets: Graha[]
}

/** The one planet that rules both a kendra and a trikona for this rising sign, when there is one. */
export interface Yogakaraka {
  planet: Graha
  houses: number[]
  strong: boolean
  text: string
}

export interface Dosha {
  id: 'kemadruma' | 'kuja' | 'kaalsarp'
  name: string
  gloss: string
  status: 'present' | 'cancelled' | 'absent'
  detail: string
  cancellations: string[]
}

/** Mars dosha (Kuja), with where it was counted from. */
export type KujaDosha = Dosha & { fromLagna: boolean | null; fromMoon: boolean; fromVenus: boolean }

/** Kaal Sarp dosha, with its type and direction when present. */
export type KaalSarp = Dosha & { type?: string; direction?: 'rahu-first' | 'ketu-first' }

export interface SaturnPhase {
  kind: 'sade-sati' | 'ashtama' | 'kantaka'
  start: number
  end: number
  /** Sub-phases of Sade Sati: rising (12th from Moon), peak (over the Moon), setting (2nd from Moon). */
  parts: { house: 12 | 1 | 2 | 8 | 4; start: number; end: number }[]
  /** Stretches inside it when Saturn steps back out of the signs for a while. */
  breaks: { start: number; end: number }[]
}
