// The English words of "One question" on the Export page (ROADMAP J96). The Thai is in oneQuestionWords.th.ts.
import type { OneQuestionWords } from './oneQuestionWords.types.ts'
import { TH } from './oneQuestionWords.th.ts'

const EN: OneQuestionWords = {
  heading: 'Ask AI one question',
  intro: 'Pick what you want to know and when. You get a short text about that only, to paste into the AI you use, such as Claude, ChatGPT or Gemini.',
  subject: 'About',
  when: 'When',
  time: { today: 'Today', month: 'This month', year: 'The next 12 months' },
  addName: 'Add the name',
  addBirth: 'Add the birth details',
  local: 'The app makes this text on your device and does not send it to any AI. It leaves only when you paste or share it.',
  see: (n) => `What will be copied (${n} characters)`,
  working: 'Writing the text…',
  needsBirth: 'Add a birth date first, so the text can be about you.',
  addBirthLink: 'Add birth details',
  title: (s, t) => `${s}: ${t.charAt(0).toLowerCase()}${t.slice(1)}`,
  answer: 'What the app says',
  chart: (s) => `What the birth chart says about ${s.toLowerCase()}`,
  inChart: (l) => `In general: ${l}`,
  inTime: (t, l) => `${t}: ${l}`,
  artSays: (a, l) => `${a}: ${l}`,
  because: (term, why) => `Why${term && ` (${term})`}: ${why}`,
  range: (a, b) => `${a} to ${b}`,
  noView: 'The arts chosen say nothing in particular about this time.',
  usual: {
    today: (s) => `What does this mean for my ${s.toLowerCase()} today, and what should I do?`,
    month: (s) => `What does this mean for my ${s.toLowerCase()} this month, and what should I do?`,
    year: (s) => `What does this mean for my ${s.toLowerCase()} over the next 12 months? When is it easier, and what should I do?`,
  },
  manner: [
    'Please answer calmly, in simple words.',
    'Treat this as belief that may help me think, and don’t present it as certain.',
    'Don’t predict death or illness, and don’t tell me to pay for a rite or buy anything.',
  ],
  owner: 'The person asking',
  onlyName: (n) => `Name: ${n}`,
}

export const ONE_QUESTION_WORDS = { en: EN, th: TH }
