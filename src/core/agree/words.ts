// The English words of how the arts are combined. The Thai is in words.th.ts.
import { andList as list } from '../text/list.ts'
import { sidesTaken } from './engine.ts'
import { CUT, SOLO_CUT } from './types.ts'
import type { AgreeWords } from './words.types.ts'
import { TH } from './words.th.ts'

/** "Signing a contract" inside a sentence: "signing a contract". Leaves names and capitals in the middle alone. */
const lower = (s: string) => (/^[A-Z][a-z]/.test(s) ? s[0].toLowerCase() + s.slice(1) : s)
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

const EN: AgreeWords = {
  verdict: { veryGood: 'Very good', good: 'Good', split: 'Split', mixed: 'Mixed', avoid: 'Needs care' },
  noView: 'No view',
  topic: { work: 'Work', money: 'Money', love: 'Love', health: 'Health', travel: 'Travel', study: 'Study', home: 'Home and family' },
  topicIn: { work: 'work', money: 'money', love: 'love', health: 'health', travel: 'travel', study: 'study', home: 'home and family' },
  match: { overall: 'Overall', talking: 'Talking', money: 'Money', family: 'Family', passion: 'Passion' },
  tradition: { chinese: 'Chinese', japanese: 'Japanese', korean: 'Korean', thaiIndian: 'Thai and Indian', western: 'Western', burmese: 'Burmese', tibetan: 'Tibetan', javabali: 'Java and Bali' },
  traditionNative: { chinese: '中華', japanese: '日本', korean: '한국', thaiIndian: 'ไทย · भारत', western: 'Western', burmese: 'မြန်မာ', tibetan: 'བོད', javabali: 'weton · dewasa' },
  agreeCount: (r) => {
    const total = r.traditions.length
    if (total === 1) return 'Only one tradition reads this.'
    const says = { good: 'good', mixed: 'neither', avoid: 'no' }
    return `${sidesTaken(r).map(({ side, n }, i) => `${n}${i ? '' : ` of ${total} traditions`} ${n === 1 ? 'says' : 'say'} ${says[side]}`).join(', ')}.`
  },
  forPurpose: (v, p) =>
    ({
      veryGood: `Very good for ${lower(p)}.`,
      good: `Good for ${lower(p)}.`,
      split: `The traditions disagree on ${lower(p)}.`,
      mixed: `Neither good nor bad for ${lower(p)}.`,
      avoid: `Better not for ${lower(p)}.`,
    })[v],
  noViewFor: (p) => `No tradition reads ${lower(p)} for this day.`,
  fromTopics: ({ good, split, avoid, mixed }) => {
    const parts = [good.length ? `good for ${list(good)}` : '', split.length ? `unclear for ${list(split)}` : '', avoid.length ? `not good for ${list(avoid)}` : ''].filter(Boolean)
    if (!parts.length) return mixed.length ? 'An ordinary day: nothing stands out.' : 'No tradition reads this day.'
    return `${cap(parts.join('; '))}.`
  },
  mostlySplit: 'The traditions disagree on most things.',
  splitLine: (yes, no) => `${list(yes)} ${yes.length > 1 ? 'say' : 'says'} yes; ${list(no)} ${no.length > 1 ? 'say' : 'says'} no.`,
  saysYes: (t, why) => `${t} says yes${why ? `: ${why}` : '.'}`,
  saysNo: (t, why) => `${t} says no${why ? `: ${why}` : '.'}`,
  settled: (own, others) => `Your tradition, ${own}, settles it.${others.length ? ` ${list(others)} ${others.length > 1 ? 'see' : 'sees'} it the other way.` : ''}`,
  follow: (t) => `Follow ${t}`,
  nearestDay: (d) => `The nearest good day that no tradition is against: ${d}.`,
  noNearestDay: (n) => `No good day in the next ${n} days that every tradition accepts.`,
  noNearestMonth: 'No later month in this view is good with every tradition accepting it.',
  nearestMonth: (m) => `The nearest good month that no tradition is against: ${m}.`,
  firmHead: 'A rule says no',
  firmNote: 'Two traditions (or the one you follow) have a firm rule against this, so the result stays at Mixed or below, whatever the others say.',
  firmSoft: 'Only one tradition has this rule. It counts as a strong no from that tradition, but does not hold the result down on its own.',
  firmBy: (art) => `${art} has a rule against it.`,
  whereHead: 'Where they agree, where they differ',
  whereHelp: '👍 says yes, 👎 says no, — neither. Tap a row to see each tradition and each art.',
  tradSays: (s) => (s >= CUT.strong ? 'strongly yes' : s >= CUT.good ? 'yes' : s <= -CUT.strong ? 'strongly no' : s <= CUT.avoid ? 'no' : 'neither yes nor no'),
  artSays: (s) => (s == null ? 'no view' : s >= SOLO_CUT.strong ? 'strongly yes' : s >= SOLO_CUT.yes ? 'yes' : s <= -SOLO_CUT.strong ? 'strongly no' : s <= -SOLO_CUT.yes ? 'no' : 'neither'),
  halfMood: 'counts half: one mood for the whole day',
  halfVoice: 'counts half: a single rule stands behind it',
  halfHour: 'counts half: your birth hour is not known',
  double: (why) => `counts double: ${why}`,
  forPurposeWhy: 'known for this purpose',
  ownWhy: 'your tradition',
  pickerLabel: 'Which tradition do you follow most?',
  pickerNone: 'None: weigh them all the same',
  pickerHelp: 'This only counts where the app adds the traditions into one answer. Yours counts double, and decides when the others are split. If yours has a strict rule against something, the answer is never better than “Mixed”. A strict rule in any tradition is always shown.',
  hideSplit: 'Hide split days',
  splitOn: (ts) => `Split on ${list(ts)}`,
  calendarKey: 'A two-colour corner marks a day the traditions disagree on.',
  monthSides: (topic, yes, no) => `${topic}: ${list(yes)} ${yes.length > 1 ? 'see' : 'sees'} a good month; ${list(no)} ${no.length > 1 ? 'say' : 'says'} it needs care.`,
  matchSplit: 'The traditions disagree here. Both sides are shown; your own tradition does not settle a match.',
  splitHour: 'split',
}

export const AGREE_WORDS = { en: EN, th: TH }
