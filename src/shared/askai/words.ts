import type { AskAiWords } from './words.types.ts'
import { TH } from './words.th.ts'

const EN: AskAiWords = {
  button: 'Ask AI',
  buttonWhole: { page: 'Ask AI about the whole page', all: 'Ask AI about all of this' },
  about: (title) => `Ask AI about: ${title}`,
  title: 'Ask AI about this',
  close: 'Close',
  intro: (title) => `This takes only this part of the page: “${title}”. Copy it, paste it into the AI you use, such as Claude, ChatGPT or Gemini, and send it.`,
  addPeople: (many) => (many ? 'Add both people’s names and birth details' : 'Add the name and birth details'),
  addPeopleNote: 'This text stays on this device until you paste or share it yourself. The reading may still mention a name.',
  question: 'Your question',
  usualQuestion: 'Explain this in simple words, and tell me what I should do about it.',
  copy: 'Copy',
  copied: 'Copied. Now paste it into the AI chat.',
  copyFailed: 'Copying did not work. Open “See what will be copied” below and copy it from there.',
  share: 'Send to another app',
  save: 'Save as a file',
  see: 'See what will be copied',
  from: 'This comes from Holy Moo, a fortune app. It works out the charts, dates and times by each tradition’s own rules, so please use them as they are and don’t work them out again.',
  copiedOn: (day) => `Copied on ${day}`,
  within: (places) => `Part of: ${places}`,
  born: (name, date, time, place, gender) => `${name}: born ${date} (AD), ${time}${place ? `, ${place}` : ''}, ${gender}`,
  assumed: { both: 'Birthplace and sex not given; the app counted Bangkok and male.', place: 'Birthplace not given; the app counted Bangkok.', sex: 'Sex not given; the app counted male.' },
  timeUnknown: 'birth time unknown',
  yearsNote: 'Years from 2400 to 2599, or marked BE, are Thai Buddhist years: take away 543 for AD.',
}

export const ASK_AI_WORDS = { en: EN, th: TH }
