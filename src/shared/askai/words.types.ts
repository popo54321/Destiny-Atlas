export interface AskAiWords {
  button: string
  /** For a button that takes several parts at once, each with a button of its own: the whole page, or everything in a list. */
  buttonWhole: { page: string; all: string }
  /** For screen readers: which part of the page the button is about. */
  about: (title: string) => string
  title: string
  close: string
  intro: (title: string) => string
  addPeople: (many: boolean) => string
  addPeopleNote: string
  question: string
  usualQuestion: string
  copy: string
  copied: string
  copyFailed: string
  share: string
  save: string
  see: string
  // In the copied text:
  from: string
  copiedOn: (day: string) => string
  /** Where on the page it sits, such as the art. */
  within: (places: string) => string
  born: (name: string, date: string, time: string, place: string, gender: string) => string
  /** For someone who gave only their birth date. */
  bornDateOnly: (name: string, date: string) => string
  timeUnknown: string
  yearsNote: string
}
