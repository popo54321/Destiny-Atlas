// The English words of the readings by subject (ROADMAP J37). The Thai is in subjectWords.th.ts.
// Only what the arts' own readings do not already say: the combined answer, one thing to do, and
// short lines for the arts that have a rule for a subject but had no words for it.
import type { Ease, SubjectId } from './subjects.types.ts'
import type { SubjectWords } from './subjectWords.types.ts'
import { TH } from './subjectWords.th.ts'

export type { SubjectWords } from './subjectWords.types.ts'

const NAME: Record<SubjectId, string> = { love: 'Love', work: 'Work', money: 'Money', health: 'Health', family: 'Family' }
const PART: Record<SubjectId, string> = { love: 'love and partnership', work: 'work and reputation', money: 'money', health: 'your body and energy', family: 'home and family' }
const rate = (part: string, e: Ease) =>
  e === 'easy' ? `This chart gives good support to ${part}.` : e === 'care' ? `This chart asks for care and time with ${part}.` : `This chart is even on ${part}: what you put in is what you get back.`
const pillar = (who: string, e: Ease, theme: string) =>
  e === 'mixed'
    ? `The part of the chart for ${who} is neither easy nor hard. Its theme is ${theme}.`
    : `The part of the chart for ${who} ${e === 'easy' ? 'backs you up' : 'asks a lot of you'} when it comes to ${theme}.`

const EN: SubjectWords = {
  name: NAME,
  sentence: (t) => `${t.charAt(0).toUpperCase()}${t.slice(1)}.`,
  head: {
    love: { easy: 'Love tends to come easily to you.', mixed: 'Love has easy sides and hard sides for you.', care: 'Love needs time and care from you.', split: 'The arts disagree about love. Some say it comes easily, others say it needs care.' },
    work: { easy: 'Work tends to go well for you.', mixed: 'Work has easy sides and hard sides for you.', care: 'Work goes well for you when you are patient.', split: 'The arts disagree about work. Some say it goes well, others say it needs patience.' },
    money: { easy: 'Money tends to come to you without a struggle.', mixed: 'Money comes and goes for you, so habits count.', care: 'Money needs a careful hand from you.', split: 'The arts disagree about money. Some say it comes easily, others say to be careful.' },
    health: { easy: 'Your charts point to good basic energy.', mixed: 'Your charts point to fair energy that good habits keep steady.', care: 'Your charts ask you to look after your energy.', split: 'The arts disagree about health. Some see good energy, others ask you to rest more.' },
    family: { easy: 'Family tends to back you up.', mixed: 'Family has easy sides and hard sides for you.', care: 'Family needs patience from you.', split: 'The arts disagree about family. Some say it backs you up, others say it needs patience.' },
  },
  todo: {
    love: { easy: 'Say thank you for the small things.', mixed: 'Talk about one small problem this week, before it grows.', care: 'Go slowly, listen first, and keep big decisions for a calm day.' },
    work: { easy: 'Ask for the bigger task.', mixed: 'Pick one skill and get better at it this year.', care: 'Finish one thing at a time, and put agreements in writing.' },
    money: { easy: 'Save a fixed share of every payment you get.', mixed: 'Write down what you spend for a month, then set yourself one limit.', care: 'Build up some savings before you lend or invest.' },
    health: { easy: 'Keep the habits that already work: sleep, regular meals and movement.', mixed: 'Go to bed at the same time every night for a week and see how you feel.', care: 'Rest before you are worn out, and go for a regular check-up.' },
    family: { easy: 'Plan a meal together this month.', mixed: 'Call someone in the family you have not talked to for a while.', care: 'Keep talks short and kind, and leave old arguments alone.' },
  },
  ease: { easy: 'Goes well', mixed: 'Easy and hard sides', care: 'Needs care' },
  house: (s, e) => rate(PART[s], e),
  planet: (s, e) => rate(PART[s], e),
  tied: (area) => `It is tied to ${area}, so the two go hand in hand.`,
  sits: (label, gift) => `Your ${label} has a say in it too, and at its best brings ${gift}.`,
  lean: (gift) => `Lean on ${gift}.`,
  watch: (risk) => `Watch out for ${risk}.`,
  habits: (h) => `Make room for ${h}.`,
  askDay: (day) => `${day} is a good day to ask for money or a favour.`,
  dealDay: (day) => `Try to hold negotiations on a ${day}.`,
  parents: (e, t) => pillar('parents, brothers and sisters', e, t),
  children: (e, t) => pillar('children', e, t),
  baziDo: {
    love: { easy: 'Plan something together that takes months, such as a trip or a savings goal.', care: 'Raise one problem at a time, when you are both rested.' },
    family: { easy: 'Ask your family for help sooner. They are more willing than you think.', care: 'Decide how much you can give your family, and tell them early.' },
  },
  sajuDo: {
    love: 'Keep one small thing you do together every day, such as a meal or a walk.',
    family: { easy: 'Ask your parents or an older relative for advice on your next big step.', care: 'Visit often and keep it short.' },
  },
  ziweiDo: {
    love: 'Ask your partner, or someone you like, what would make this month easier for them.',
    work: 'Volunteer for the tasks that use what you are best at.',
    money: 'Keep the money you live on and the money you take risks with in separate accounts.',
    health: 'Choose one healthy habit and keep it for a month.',
    family: 'Thank the person at home who helps you most.',
  },
  westernMoney: (gift) => `Money tends to come to you through ${gift}.`,
  westernFamily: (gift) => `Your family sees a side of you that others may miss: ${gift}.`,
  face: {
    love: (d) => `In bed, point the top of your head towards ${d} for harmony with a partner.`,
    work: (d) => `Sit facing ${d} when you work or go to a meeting.`,
    money: (d) => `Sit facing ${d} when you deal with money.`,
    health: (d) => `In bed, point the top of your head towards ${d} for good rest.`,
  },
  familyFace: (d) => `Choose the ${d} side of the living room for the seats where the family gathers.`,
  why: {
    house: (n, sign) => `House ${n} begins in ${sign}.`,
    empty: 'No planet sits in this house, so it is read from its sign.',
    pillar: (gz, term, el, e) => `${gz}, ${term}. Its element is ${el}, which ${e === 'easy' ? 'helps your chart' : e === 'care' ? 'your chart has too much of or is hurt by' : 'neither helps nor harms your chart'}.`,
    taksa: (place, planet) => `${place} in your ทักษา wheel is ${planet}.`,
    mansion: (term, dir) => `${term}: ${dir}.`,
  },
  theme: {
    teach: 'teaching and learning', write: 'writing and media', care: 'helping and looking after people', lead: 'leading and managing', analyse: 'research and technical work', trade: 'trade and sales', create: 'design and the arts',
    talk: 'talking things through', patience: 'patience', room: 'giving each other space', loyal: 'loyalty',
    save: 'steady saving', property: 'property', uneven: 'income that goes up and down', skill: 'your own skills',
    rest: 'rest', stomach: 'your stomach and digestion', lungs: 'your lungs and breathing', heart: 'your heart and circulation', kidneys: 'your kidneys', overwork: 'not overworking',
    duty: 'responsibility', support: 'support from others',
  },
  allEasy: (s, arts) => `${arts} agree that ${s.toLowerCase()} goes well.`,
  allMixed: (s, arts) => `${arts} agree that ${s.toLowerCase()} has easy and hard sides.`,
  allCare: (s, arts) => `${arts} agree that ${s.toLowerCase()} needs care.`,
  differ: (o) => {
    const parts = [o.easy && `it goes well: ${o.easy}`, o.mixed && `it has easy and hard sides: ${o.mixed}`, o.care && `it needs care: ${o.care}`].filter(Boolean)
    return `Who says what: ${parts.join('; ')}.`
  },
  share: (theme, arts) => `${arts} all mention ${theme}.`.replace(/^([^,]+ and [^,]+) all /, '$1 both '),
  page: {
    how: 'How to read',
    byArt: 'By art',
    bySubject: 'By subject',
    pick: 'Subject',
    unrated: 'These arts describe this subject without calling it easy or hard.',
    toDo: 'What to do',
    meet: 'Where the arts agree and differ',
    each: 'What each art says',
    why: (art) => `Why ${art} says this`,
    fullReadings: 'See the full readings, art by art',
    silent: (arts, one) => `${arts} ${one ? 'has' : 'have'} nothing on this subject.`,
    needsTime: (arts, one) => `${arts} ${one ? 'needs' : 'need'} a birth time for this subject.`,
    nothing: 'Try another subject, or choose more arts under "What to see".',
    when: 'When, in the next 12 months',
    better: 'Better months',
    careful: 'Months to take slowly',
    noRatings: 'The arts you chose do not rate the months for this subject.',
    noMonths: 'No month stands out for this subject.',
    working: 'Working out your months…',
    year: 'Open Year ahead',
    days: (p) => `Find a good day: ${p.toLowerCase()}`,
    loveDays: 'For couples: find a good day to get engaged',
    doctor: 'This is tradition, and it cannot tell you if you are ill. If something feels wrong, see a doctor.',
  },
}

export const SUBJECT_WORDS = { en: EN, th: TH }
