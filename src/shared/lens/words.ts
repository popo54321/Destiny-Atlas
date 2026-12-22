// The English words of the "What to see" choice. The Thai is in words.th.ts.
import type { LensWords } from './words.types.ts'
import { TH } from './words.th.ts'

const EN: LensWords = {
  whatToSee: 'What to see',
  panelHelp: 'Every page shows only what you pick here. Pick one tradition, a group of them, one art, or everything.',
  everything: 'Everything',
  everythingNote: 'All six traditions and all nine arts',
  mixNote: 'Both together',
  family: (name) => name,
  allOfFamily: (name) => `All of ${name}`,
  orOneArt: 'Or just one art:',
  combine: 'Combine the arts',
  combineHelp: 'Adds one overall answer that weighs every art you picked, such as “4 of 6 traditions agree”. Leave it off to see each art on its own.',
  done: 'Done',
  welcomeTitle: 'Which tradition do you follow?',
  welcomeBody: 'Holy Moo reads your fortune the way many cultures do. Pick the one you follow and every page shows only that. You can change it any time with the button at the top.',
  later: 'Show me everything for now',
  eachOnItsOwn: 'Each art gives its own answer below.',
  turnOnCombine: 'Combine them into one answer',
  allTogether: 'All of them together',
  otherTraditions: 'What other traditions say',
  onlyFrom: (name) => `Showing ${name} only, as you chose under “What to see”.`,
  showAll: 'Show all',
  noneYet: (name) => `There is nothing here from the ${name} tradition yet, so everything is shown.`,
}

export const LENS_WORDS = { en: EN, th: TH }
