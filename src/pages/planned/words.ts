// The English words of the planned sections' pages and tiles. The Thai is in words.th.ts.
import type { PlannedWords } from './words.types.ts'
import { TH } from './words.th.ts'

const EN: PlannedWords = {
  planned: 'Planned',
  notStarted: 'Planned, not started yet. This page only shows what is coming.',
  willHold: 'What it will hold',
  cowAlt: 'The cow, waving from a page still to be built',
  sections: {
    names: {
      name: 'Lucky names and numbers',
      note: 'Check a name, a phone number or a car plate',
      about: 'Check or choose a name, a phone number or a car number plate. Much of the working already exists in the numerology and Thai arts in the Destiny section, so this page will gather it in one place.',
    },
    house: {
      name: 'Home',
      note: 'A feng shui compass, moving day, and where to put things',
      about: 'A feng shui compass that uses the phone to read which way the house faces, good days to move in, where to put the bed, the front door and the shrine, and plants for the home.',
    },
  },
}

export const PLANNED_WORDS = { en: EN, th: TH }
