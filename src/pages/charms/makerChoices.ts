// What the person chose in the bracelet maker, kept by the page (CharmsPage.tsx) so that opening a
// stone and coming back loses none of it (ROADMAP J33).
import { WRIST_START, type BeadSize, type Fit } from '../../sections/charms/braceletGuide.ts'
import type { CharmWish } from '../../sections/charms/types.ts'

export interface MakerChoices {
  wish: CharmWish | null
  wrist: number
  beadMm: BeadSize
  fit: Fit
  /** The stones the person put in, by place. They hold for one person, choice of what to see and purpose (`key`). */
  swaps: { key: string; by: Record<number, string> }
}

export const MAKER_START: MakerChoices = { wish: null, wrist: WRIST_START, beadMm: 8, fit: 'close', swaps: { key: '', by: {} } }
