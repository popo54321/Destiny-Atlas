// The shape of the words for the rooms on the plan and a condo's two readings (J42).
import type { Palace } from './flyingstars.ts'
import type { HomeAdvice, RoomKind } from './home.types.ts'
import type { RoomFacts, RoomGrade, TwoFronts, VastuView } from './rooms.ts'

export interface RoomWords {
  // The plan
  title: string
  how: string
  /** How to tell which square a room belongs in. */
  where: string
  pick: string
  room: Record<RoomKind, string>
  grid: string
  /** A square for a screen reader: its name, what is in it and what pressing it does. */
  square: (o: { place: string; rooms: string[]; kind: RoomKind; has: boolean }) => string
  added: (kind: RoomKind, place: string) => string
  removed: (kind: RoomKind, place: string) => string
  empty: string
  adviceTitle: string
  /** "Bedroom, south". */
  roomAt: (kind: RoomKind, at: Palace) => string
  grade: Record<RoomGrade, string>
  remove: string
  removeRoom: (kind: RoomKind, place: string) => string
  /** What this part means for the room, in a sentence; empty when the grade beside it says it all. */
  says: (f: RoomFacts) => string
  /** What to do, all of it free, best first. */
  todo: (f: RoomFacts, thai: boolean) => string[]
  year: (f: RoomFacts) => string | null
  /** The traditional object, last and never needed. */
  metal: string
  vastuName: string
  vastu: (kind: RoomKind, view: VastuView) => string
  kimonName: string
  kimonTerm: Record<'NE' | 'SW', string>
  kimon: (kind: RoomKind, at: Palace, view: 'care' | 'fine') => string
  otherNote: string
  // The reading
  readingTitle: (name: string) => string
  readingIntro: string
  plain: (facts: RoomFacts[]) => string[]
  // A condo
  house: string
  condo: string
  homeType: string
  condoFacing: string
  entranceLabel: string
  entranceHelp: string
  condoFront: string
  addEntrance: string
  frontsTitle: string
  frontsWhy: (t: TwoFronts) => string
  same: string
  agree: (t: TwoFronts) => string[]
  noAgree: (t: TwoFronts) => string
  byBalcony: string
  byBuilding: string
  byDoor: string
  sleepRow: string
  workRow: string
  place: (p: HomeAdvice['sleep']) => string
  condoReading: (name: string) => string
  condoPlain: (t: TwoFronts) => string[]
  buildingChart: string
  renterTitle: string
  renter: { can: string; canList: string[]; ask: string; askList: string[]; cannot: string; cannotList: string[] }
}
