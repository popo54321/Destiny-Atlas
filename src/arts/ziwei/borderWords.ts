// The English words for two charts of one birth (Borders.tsx). The Thai is in borderWords.th.ts.
import type { BorderWords } from './borderWords.types.ts'
import { TH } from './borderWords.th.ts'
import { pad2 } from '../../core/time/index.ts'

const EN: BorderWords = {
  title: {
    hour: 'Your birth is close to a change of hour',
    night: 'You were born just before midnight',
    leap: 'You were born in an extra month of the Chinese calendar',
  },
  compare: 'Compare your two charts',
  chose: (label) => `You chose: ${label}`,
  change: 'See both charts again',
  slot: (from, to) => `${pad2(from)}:00 to ${pad2(to)}:00`,
  night: { same: 'The day that was ending', next: 'The day that was starting' },
  month: (m) => `Chinese month ${m}`,
  why: {
    near: ({ minutes, bySun, earlier }) =>
      `Zi Wei has a different chart for every two hours. ${bySun ? 'By the sun at your birth place' : 'By the clock'}, you were born ${minutes === 0 ? 'right at a change' : `${minutes} ${minutes === 1 ? 'minute' : 'minutes'} ${earlier ? 'after' : 'before'} a change`}, so a clock a few minutes out would give you the other chart.`,
    sun: 'Zi Wei has a different chart for every two hours. Your birth is in one slot by the sun at your birth place and in another by the clock. The app follows the sun, but some teachers follow the clock.',
    night: 'For a birth from 23:00 to midnight, some teachers count the day that was ending and others the day that was starting. The app counts the day that was starting.',
    leap: 'The Chinese calendar adds an extra month every few years. Some teachers count it as the month it repeats, and others as the month after. The app goes by the day: up to day 15 it is the first, and from day 16 the second.',
  },
  ask: (clock) => `If someone in your family remembers your birth, ask whether it was before or after ${clock} by the clock. Before means the first chart, and after means the second.`,
  rows: { like: 'What you are like', later: 'As you get older', now: 'The ten years you are in' },
  same: 'The same in both charts.',
  laterSame: 'You stay much the same all through life.',
  shown: 'shown now',
  question: 'Which one sounds more like you? Go by what you know from your own life, even if the other one sounds luckier. If you can’t tell, leave it as it is.',
  use: (label) => `Use ${label.replace(/^The /, 'the ')}`,
  keep: (label) => `Keep ${label.replace(/^The /, 'the ')}`,
  follows: 'Everything the app reads from Zi Wei follows your choice. The other arts count your birth as before.',
  undo: 'Go back to the app’s own count',
}

export const BORDER_WORDS = { en: EN, th: TH }
