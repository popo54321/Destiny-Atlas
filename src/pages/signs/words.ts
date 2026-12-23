// The English words of the Signs and everyday beliefs page. The Thai is in words.th.ts.
import type { SignsWords } from './words.types.ts'
import { TH } from './words.th.ts'
import { ORIGIN_NAMES } from '../../systems/regions.ts'

const EN: SignsWords = {
  title: 'Signs and everyday beliefs',
  intro: 'What does it mean when your eye twitches, a house lizard calls, or a black cat crosses your path? Type it or pick a sign, and see what Thai, Chinese, Japanese, Korean, Indian and Western beliefs say about it, side by side, with more from the rest of the world. There are also the everyday don’ts people keep, and what they do to undo a bad sign.',
  notice: 'These are beliefs, not predictions. A sign cannot tell what will happen, so there is no need to worry over one. If something in your body keeps going, such as a twitch that lasts for weeks, see a doctor.',
  cowAlt: 'The cow with a little house lizard on its hoof',
  signs: 'Signs',
  undoWays: 'Ways to undo bad luck',
  moles: 'Moles',
  search: 'What happened?',
  searchHint: 'For example: right eye twitching',
  topicsTitle: 'What kind of sign?',
  topic: { body: 'Your body', animals: 'Animals', home: 'At home and things', taboos: 'Things not to do' },
  topicNote: {
    body: 'A twitching eye, an itchy palm, burning ears, a sneeze',
    animals: 'House lizards, crows, black cats, owls, spiders',
    home: 'A broken mirror, spilt salt, gifts to avoid, unlucky numbers',
    taboos: 'No haircut on a Wednesday, no cutting nails at night, no whistling after dark',
  },
  count: (n) => (n === 1 ? '1 sign' : `${n} signs`),
  tradition: 'Tradition',
  traditions: ORIGIN_NAMES.en,
  tone: { good: 'Good sign', bad: 'Warning', mixed: 'Good or bad', neutral: 'Neither good nor bad' },
  taboo: 'Bad luck if you do it',
  whatTheySay: 'What each tradition says',
  undo: 'How people undo it',
  known: 'What we know',
  beliefNote: 'This is what people believe and say. A sign cannot foretell anything.',
  undoIntro: 'Each tradition has its own ways to brush off a bad sign or a run of bad luck. People do them to feel at ease again; none of them is needed, and none can promise anything.',
  howItIsDone: 'How it is done',
  mole: {
    intro: 'Where is the mole? Tap the drawing or choose the place below, and see what Thai and Chinese belief say about it.',
    toMoles: 'Do you have a mole?',
    toMolesNote: 'Show where it is on a drawing, and see what Thai and Chinese belief say about it.',
    tap: 'Tap the spot nearest your mole',
    face: 'Face',
    body: 'Body',
    drawing: (part) => `Drawing of the ${part.toLowerCase()}, to tap where the mole is`,
    head: (place) => `A mole here: ${place.toLowerCase()}`,
    pick: 'Choose the place',
    thai: 'Thai belief',
    chinese: 'Old Chinese book',
    tone: { good: 'Good sign', care: 'Take a little care', mixed: 'Good or bad' },
    harsh: 'The old Chinese book’s words for this place don’t suit people today, so they are left out. There is nothing to worry about.',
    silent: 'We found nothing on this place in the texts we read.',
    oldText: 'The old line',
    doctorTitle: 'When to see a doctor',
    apart: 'Thai lists learned a lot from Chinese face reading, but the two don’t always agree, so they are kept apart.',
  },
}

export const SIGNS_WORDS = { en: EN, th: TH }
