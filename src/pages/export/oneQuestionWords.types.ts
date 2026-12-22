/** The times to ask about. */
export type TimeId = 'today' | 'month' | 'year'

export interface OneQuestionWords {
  heading: string
  intro: string
  subject: string
  when: string
  time: Record<TimeId, string>
  addName: string
  addBirth: string
  /** Under the two boxes. */
  local: string
  see: (characters: string) => string
  working: string
  needsBirth: string
  addBirthLink: string
  // In the copied text:
  title: (subject: string, time: string) => string
  answer: string
  chart: (subject: string) => string
  inChart: (line: string) => string
  inTime: (time: string, line: string) => string
  artSays: (art: string, line: string) => string
  /** `term` is empty when the reason already names it. */
  because: (term: string, why: string) => string
  range: (from: string, to: string) => string
  noView: string
  usual: Record<TimeId, (subject: string) => string>
  /** How the AI should answer. */
  manner: string[]
  /** The person, when the name is left out. */
  owner: string
  onlyName: (name: string) => string
}
