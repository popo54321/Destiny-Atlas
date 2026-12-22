// The words of the chants page, the vows page and the vows card on Today. Both languages.
import type { ChantGroup } from '../../sections/chants/types.ts'

export interface ChantWords {
  title: string
  intro: string
  notice: string
  cowAlt: string
  group: Record<ChantGroup, string>
  /** For someone who didn't choose Thai: whose chants these are, and where the others stand. */
  thaiFirst: string
  welcome: string
  otherTitle: string
  otherText: string
  readAt: (by: string) => string
  birthdayTitle: string
  birthdayText: string
  birthdayButton: string
  toVows: string
  before: string
  when: string
  rounds: string
  prepare: string
  steps: string
  theChant: string
  first: string
  then: string
  size: string
  sizes: Record<'medium' | 'large' | 'larger' | 'largest', string>
  sounds: string
  soundKey: string
  means: string
  meansEach: string
  notes: string
  where: string
  atPlaceTitle: string
  open: (chant: string) => string
  addVowHere: string
}

export interface VowWords {
  title: string
  intro: string
  notice: string
  cowAlt: string
  whose: (name: string) => string
  add: string
  none: string
  formTitle: string
  editTitle: string
  to: string
  toHint: string
  where: string
  whereHint: string
  asked: string
  askedHint: string
  promised: string
  promisedHint: string
  made: string
  due: string
  dueNote: string
  save: string
  cancel: string
  needOne: string
  noName: string
  date: (iso: string) => string
  dueIn: (date: string, days: number) => string
  dueToday: string
  duePassed: (date: string) => string
  noDue: string
  madeOn: (date: string) => string
  markDone: string
  notDone: string
  doneOn: (date: string) => string
  doneTitle: (n: number) => string
  edit: string
  remove: string
  removeAsk: (to: string) => string
  findDay: string
  howTitle: string
  how: string[]
  lateTitle: string
  late: string[]
  /** How other peoples keep a promise (J106). */
  elsewhereTitle: string
  elsewhereIntro: string
  thanksWith: string
  ifNot: string
  undo: string
  takeBack: string
  toChants: string
  toPlaces: string
  sources: string
  todayTitle: string
  todayButton: string
}
