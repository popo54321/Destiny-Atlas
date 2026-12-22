// English words for birth, ten years and year read together, and for the year's own areas (layers.ts).
// The Thai is in layerWords.th.ts.
import { kindTerm as kind } from './layers.ts'
import type { PalaceName } from './chart.ts'
import type { Rating } from './layers.ts'
import type { LayerWords } from './layerWords.types.ts'
import { PLAIN_AREA } from './plainTexts.ts'
import { PALACE_TEXT } from './texts.ts'

const area = (p: PalaceName) => (p === '命宮' ? 'your own plans' : PLAIN_AREA[p].area)
const lc = (x: string) => x.charAt(0).toLowerCase() + x.slice(1)
const IN: Partial<Record<PalaceName, string>> = { 夫妻: 'In love', 官祿: 'At work', 財帛: 'With money' }

const careDo: Record<PalaceName, string> = {
  命宮: 'Give yourself a break before you push on.',
  兄弟: 'Settle who pays for what before you start anything together.',
  夫妻: 'Say what you need early, and listen to the answer.',
  子女: 'Show the way, then let them choose.',
  財帛: 'Keep some savings aside and leave risky bets alone.',
  疾厄: 'Rest enough and keep regular hours.',
  遷移: 'Plan trips early and check the details twice.',
  交友: 'Lend only what you can afford to lose.',
  官祿: 'Take on one big thing at a time.',
  田宅: 'Read the papers twice and do small repairs early.',
  福德: 'Make time every week for something that calms you.',
  父母: 'Be patient with older people, and check each document before you sign.',
}

export const LAYER_EN: LayerWords = {
  word: {
    great: 'It is a good year, so push ahead with your plans.',
    good: 'On the whole it is a good year.',
    better: 'It is a good year, and an easier one than you may be used to.',
    fair: 'It is a fairly good year.',
    even: 'It is an ordinary year, with some things easy and some slow.',
    little: 'It goes well enough if you take a little care.',
    careful: 'It is a year to go carefully and look after what you have.',
    help: 'It is a year to go carefully and let people help you.',
  },
  wordShort: { great: 'Good, push ahead', good: 'Good', better: 'Good', fair: 'Fairly good', even: 'Ordinary', little: 'A little care', careful: 'Go carefully', help: 'Go carefully, and get help' },
  careDo,
  meet: (id, p, ten) => {
    switch (id) {
      case 'doubleLu':
        return `The same good luck comes twice in ${area(p)}, from the year and from the ten years around it, so put your effort there.`
      case 'doubleJi':
        return `The same snag comes twice in ${area(p)}, so deal with it early: ${lc(careDo[p])}`
      case 'jiOnLu':
        return `You are usually lucky with ${area(p)}, but ${ten ? 'in these years' : 'this time'} it may be held up, so leave some slack.`
      case 'jiOnJi':
        return `An old worry about ${area(p)} comes up again${ten ? ' in these years' : ''}: ${lc(careDo[p])}`
    }
  },
  luHeld: (p) => `Good luck comes twice in ${area(p)}, but something may hold it up, so start early.`,
  both: (p) => `The year’s luck and its snag are both in ${area(p)}: ${lc(careDo[p])}`,
  lu: (p) => `The year’s good luck comes through ${area(p)}.`,
  ji: (p) => `Go carefully with ${area(p)}: ${lc(careDo[p])}`,
  how: (o) => {
    const say = (r: Rating) => (r === 'good' ? 'good' : 'hard')
    return `Birth, ten years and year read together: the birth chart is ${say(o.birth)}, ${o.ten ? `the ten-year period (大限) is ${say(o.ten)}` : 'there is no ten-year period yet'} and the year (流年) is ${say(o.year)}.${kind(o.term) ? ` The old name for that is ${o.term}.` : ''}`
  },
  meetTerm: (id, label) => ({
    doubleLu: `The ten-year 化祿 and the year’s 化祿 both fall in your ${label} (雙祿).`,
    doubleJi: `The ten-year 化忌 and the year’s 化忌 both fall in your ${label} (雙忌).`,
    jiOnLu: `化忌 falls in or opposite your ${label}, where an earlier 化祿 sits.`,
    jiOnJi: `A later 化忌 falls in your ${label}, on the 化忌 of your birth year.`,
  })[id],
  moving: (gz, items) => `The moving stars of the ${gz} year, by the birth palace they pass through: ${items.join('; ')}.`,
  movingItem: (s, p) => `${s} (${MOVING[s]}) in ${p}`,
  half: { ten: (first, y) => (first ? `Most of this shows in the first five years, to about ${y}.` : `Most of this shows in the last five years, from about ${y}.`) },
  areasTitle: 'The year’s own twelve palaces',
  areasPlainTitle: 'Love, work and money this year and next',
  areaTerm: (p, b, mark, stars) => `流年 ${p} ${PALACE_TEXT[p].en} palace of the year, in ${b}: ${mark}${stars.length ? ` (${stars.join(' ')})` : ''}`,
  mark: { good: 'Good', fairly: 'Fairly good', mixed: 'Ups and downs', slow: 'A little slow', care: 'Take care', quiet: 'Quiet' },
  lead: { good: 'goes well', fairly: 'goes fairly well', mixed: 'has its ups and downs', slow: 'is a little slow', care: 'asks for care', quiet: 'is quiet' },
  fact: {
    lu: 'luck comes easily', luNear: 'what goes well elsewhere helps here too', power: 'you can take the lead', fame: 'people notice your efforts',
    helpers: 'people are ready to help', income: 'money or a favour may come your way', senior: 'someone older or senior may back you',
    study: 'study and exams go well', trip: 'a trip or a move is likely', romance: 'romance comes more easily', party: 'there may be something to celebrate',
    ji: 'something may get stuck', jiNear: 'trouble elsewhere can slow things down', rough: 'not everything will run smoothly',
    sharp: 'haste and sharp words can cause trouble', delay: 'you may have to wait', rest: 'rest and regular hours help most',
  },
  quiet: 'nothing much stands out, so carry on as you are',
  join: (a, b, but) => `${a}, ${but ? 'but' : 'and'} ${b}`,
  twoYears: (p, now, next) => `${IN[p] ?? area(p)}, this year ${now.lead}: ${now.facts}. Next year ${next.lead}: ${next.facts}.`,
}


const MOVING: Record<string, string> = {
  流祿: 'income or a favour', 流羊: 'haste and sharp words', 流陀: 'delay', 流魁: 'help from a senior', 流鉞: 'help from a senior', 流昌: 'study and exams', 流曲: 'study and exams',
  流馬: 'a move or a trip', 流鸞: 'romance', 流喜: 'celebration', 龍德: 'help arrives', 天德: 'help arrives', 小耗: 'small spending',
}
