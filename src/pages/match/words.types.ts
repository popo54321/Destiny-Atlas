// The shape of the words in words.ts and words.th.ts, as a type only, so the two files
// need not import each other.

export interface MatchPageWords {
  partnerOrMarriage: string
  businessPartners: string
  coworkerOrBoss: string
  friends: string
  parentAndChild: string
  brothersAndSisters: string
  goodLove: string
  goodBusiness: string
  goodCoworker: string
  goodFriend: string
  goodParent: string
  goodSiblings: string
  mixedLove: string
  mixedBusiness: string
  mixedCoworker: string
  mixedFriend: string
  mixedParent: string
  mixedSiblings: string
  hardLove: string
  hardBusiness: string
  hardCoworker: string
  hardFriend: string
  hardParent: string
  hardSiblings: string
  of100: (score: string | number) => string
  helps: string
  strains: string
  note: string
  and: (a: string | number, b: string | number) => string
  ofArtsSayGood: (good: string | number, length: string | number, x: string | number, score: string | number, x2: string | number) => string
  scoreInEachArt: string
  scoreScale: string
  compatibility: string
  twoSavedPeopleCompared: string
  /** Nobody is saved yet. */
  addTwoPeople: string
  compatibilityNeedsTwoPeople: string
  firstPerson: string
  changeAtTheTop: string
  secondPerson: string
  matchFor: string
  oneOfThesePeople: string
  copyTheComparison: string
  howTheScoresWork: string
  scoreHelp: string
  inEachArtS: string
  theHinduScoreAdds: string
  ashtakootaOnDrikPanchang: string
  overallHelp: string
  ziweiNeedsTime: string
  forTwoMenTwo: string
  /** The heading of the Adjust panel (the second person and what the match is for). */
  adjustTitle: string
  /** The two names, for the line beside Adjust. */
  /** The title of the picture to share while the names are off. */
  twoPeople: string
  pair: (a: string, b: string) => string
  why: string
  whyMore: string
  /** One art chosen: its name and score. */
  oneArtGives: (art: string, score: number) => string
  /** An art that names a kind of tie and gives no score. */
  oneArtTie: (art: string) => string
  addAPerson: string
  toBirthDetails: string
  hideWhy: string
  /** The parts of an art's card (ROADMAP J38). */
  goesWell: string
  whereYouRub: string
  goodToKnow: string
  nothingGoes: string
  nothingRubs: string
  tipAbove: (topic: string) => string
  /** Links to Good days for the two of them. */
  findWedding: string
  findMove: string
  findSign: string
  findOpen: string
  findStart: string
  findTrip: string
}
