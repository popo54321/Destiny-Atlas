// Whose belief each stone comes from (ROADMAP J22), so the list can show just the stones of the
// chosen tradition. A stone has a tradition only when its own entry says so: `thai` for the Thai
// nine gems, birthday-gem guides and lucky-stone lists; `indian` for the Indian nine gems (navaratna,
// in the entries' sources); `chinese` where the entry gives a Chinese belief; `western` for crystal
// sellers and healers, and for the ancient Greek, Roman and Egyptian beliefs they repeat. The app
// has no Japanese or Korean stones yet.
import { originsIn, type OriginId } from '../../systems/regions.ts'

export const STONE_TRADITIONS: Record<string, readonly OriginId[]> = {
  ruby: ['thai', 'indian', 'western'],
  moonstone: ['thai', 'western'],
  garnet: ['thai', 'indian', 'western'],
  emerald: ['thai', 'indian', 'western'],
  'yellow-sapphire': ['thai', 'indian', 'western'],
  diamond: ['thai', 'indian'],
  'blue-sapphire': ['thai', 'indian', 'western'],
  zircon: ['thai', 'western'],
  'cats-eye': ['thai', 'indian'],
  'rose-quartz': ['thai', 'western'],
  amethyst: ['thai', 'western'],
  citrine: ['thai', 'western'],
  'clear-quartz': ['thai', 'western'],
  'smoky-quartz': ['thai', 'western'],
  'black-tourmaline': ['western'],
  'lapis-lazuli': ['thai', 'western'],
  turquoise: ['thai', 'western'],
  'green-aventurine': ['thai', 'western'],
  carnelian: ['thai', 'western'],
  labradorite: ['western'],
  malachite: ['thai', 'western'],
  hematite: ['western'],
  pearl: ['thai', 'indian', 'western'],
  amber: ['thai', 'western'],
  aquamarine: ['thai', 'western'],
  peridot: ['thai', 'western'],
  pyrite: ['thai', 'western'],
  fluorite: ['thai', 'western'],
  jade: ['thai', 'chinese'],
  'rutilated-quartz': ['thai', 'chinese', 'western'],
  'black-obsidian': ['thai', 'western'],
  'tigers-eye': ['thai', 'western'],
  'black-onyx': ['thai', 'western'],
  'red-coral': ['thai', 'indian'],
}

export const traditionsOf = (stoneId: string): readonly OriginId[] => STONE_TRADITIONS[stoneId] ?? []

/** Whose beliefs the stones come from, in the table's order. */
export const STONE_ORIGINS = originsIn(Object.values(STONE_TRADITIONS).flat())
