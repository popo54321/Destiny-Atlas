// English words for an area of life read with the boxes that reach it (areas.ts), and the two-star texts
// for love, work and money. They join what the app already says of each star on its own (texts.ts), so
// that two stars give one answer. The Thai is in areaWords.th.ts.
import { andList } from '../../core/text/index.ts'
import type { AreaWords, PairArea, PairAreas } from './areaWords.types.ts'

const PAIR_AREA: PairAreas = {
  紫微天府: { 夫妻: 'You want a capable partner with standing and a home that feels secure, so share the big decisions.', 官祿: 'You suit management, above all where you look after both people and money.', 財帛: 'You earn through your position and keep money well, so your savings can grow over the years.' },
  紫微貪狼: { 夫妻: 'You are drawn to impressive, attractive people, so settle early what being faithful means to you both.', 官祿: 'You suit leading roles that deal with people, such as business, sales, entertainment or public relations.', 財帛: 'You can earn well through people and deals, but you like nice things, so set a limit for treats.' },
  紫微天相: { 夫妻: 'You look for a fair partner you can respect, perhaps someone you meet through work.', 官祿: 'You suit management or administration, with a clear title and colleagues you trust.', 財帛: 'Money comes through a respected position and good management, a little at a time.' },
  紫微七殺: { 夫妻: 'You are drawn to strong people who like to lead, so make the big decisions together.', 官祿: 'You suit leading roles that take nerve, such as running a business, the forces or starting something up.', 財帛: 'You earn by leading and by bold moves, so keep some savings aside before each one.' },
  紫微破軍: { 夫妻: 'You like a partner with a will of their own, so talk before either of you makes a big move.', 官祿: 'You suit leading change, such as new projects, start-ups or a team that needs rebuilding.', 財帛: 'You earn through change and new projects, and income comes in waves, so save in the good months.' },
  天機太陰: { 夫妻: 'A clever, gentle partner suits you, and telling each other small things every day keeps you close.', 官祿: 'You suit planning, design, property or finance, often behind the scenes.', 財帛: 'Money comes from skill and ideas, and it grows when you put a little away each month.' },
  天機巨門: { 夫妻: 'You need a partner you can talk to about everything, and any misunderstanding is best cleared up the same day.', 官祿: 'You suit research, teaching, consulting or media, where thinking and speaking go together.', 財帛: 'You earn by thinking and speaking, so put agreements about pay in writing.' },
  天機天梁: { 夫妻: 'A wise or more mature partner suits you, one you can talk to for hours.', 官祿: 'You suit advising, planning, teaching or insurance, where people come to you for sound advice.', 財帛: 'Money comes from giving good advice, and plain, respectable work pays you best.' },
  太陽太陰: { 夫妻: 'One of you tends to be outgoing and the other quiet, so plan time for both.', 官祿: 'You suit work with a public side and a quiet side, such as teaching, care work or property.', 財帛: 'Money comes through your good name and grows through saving, but some months are leaner than others.' },
  太陽巨門: { 夫妻: 'A warm, talkative partner suits you, as long as you both listen as much as you speak.', 官祿: 'You suit work where you speak to people, such as teaching, law, media or public service.', 財帛: 'You earn through your name and your words, so put agreements in writing and mind what you give away.' },
  太陽天梁: { 夫妻: 'A warm, mature partner suits you, often someone who likes to look after people.', 官祿: 'You suit public service, medicine, teaching or law.', 財帛: 'Money comes through a good name and respectable work, and you tend to be generous with it.' },
  武曲天府: { 夫妻: 'A capable, practical partner suits you, and being sensible with money together keeps you close.', 官祿: 'You suit finance, banking or management, where money has to be handled carefully.', 財帛: 'Money is a strong side of yours, as you earn well and look after it.' },
  武曲貪狼: { 夫妻: 'You are drawn to lively, ambitious people, and a later marriage often suits you better than an early one.', 官祿: 'You suit business and sales with clear targets, and your career often grows after your thirties.', 財帛: 'You are good at earning, and more of it tends to come after your thirties, so don’t chase quick gains.' },
  武曲天相: { 夫妻: 'A practical, fair-minded partner suits you, and plain speaking goes down best when it is gentle.', 官祿: 'You suit finance or administration, where people value fairness and clear figures.', 財帛: 'You earn well through regular work and good management.' },
  武曲七殺: { 夫妻: 'You are drawn to capable, strong-minded people, so agree early who decides what.', 官祿: 'You suit hard, decisive work, such as business, engineering, the forces or sport.', 財帛: 'You earn by hard work and quick decisions, so keep some savings you never take risks with.' },
  武曲破軍: { 夫妻: 'You both like to do things your own way, so give love time and talk before any big change.', 官祿: 'You suit technical or start-up work, where things are taken apart and built again.', 財帛: 'You are good at earning, but money goes out just as fast, so save first and spend after.' },
  天同太陰: { 夫妻: 'A gentle, affectionate partner suits you, and the bond grows through small kindnesses.', 官祿: 'You suit care, design, hospitality or property, in a calm place with pleasant colleagues.', 財帛: 'Money builds slowly through regular work and saving.' },
  天同巨門: { 夫妻: 'You want a gentle relationship, and it stays gentle when you say early what is bothering you.', 官祿: 'You suit service, teaching or advice, where you help people by listening and talking.', 財帛: 'Money comes through helping and talking to people, and it grows slowly, so give it time.' },
  天同天梁: { 夫妻: 'A kind, mature partner suits you, and you are likely to look after each other well.', 官祿: 'You suit caring and advisory work, such as health, teaching or social work.', 財帛: 'Money comes from regular, helpful work, and older people may lend a hand.' },
  廉貞天府: { 夫妻: 'You feel deeply, and a steady, capable partner makes you feel safe.', 官祿: 'You suit management, finance or a profession with clear rules.', 財帛: 'You earn through disciplined work and look after money carefully.' },
  廉貞貪狼: { 夫妻: 'Love is passionate and lively for you, so take your time before you promise anything.', 官祿: 'You suit work with people and style, such as public relations, the arts, hospitality or business.', 財帛: 'Money can come quickly through deals and people and go just as quickly, so keep clear accounts.' },
  廉貞天相: { 夫妻: 'You take promises seriously, so a fair partner who keeps theirs suits you.', 官祿: 'You suit law, administration or a profession where rules and fairness count.', 財帛: 'Money comes through work with clear rules and good management.' },
  廉貞七殺: { 夫妻: 'Feelings run strong on both sides, so wait until you are calm before you talk about a quarrel.', 官祿: 'You suit demanding work with clear rules, such as law, engineering, the forces or running a business.', 財帛: 'You earn through great effort, with ups and downs, so keep some money in reserve.' },
  廉貞破軍: { 夫妻: 'Love can start fast and change fast, so give it time before you make big plans.', 官祿: 'You suit technical work, start-ups or any job that rebuilds how things are done.', 財帛: 'Money comes and goes in waves, so keep some in reserve and think twice before a big risk.' },
}

/** What each two-star text says of its area, for the marks by subject. Work only names fields. */
export const PAIR_TONE: Record<string, Partial<Record<PairArea, 'easy' | 'care'>>> = {
  紫微天府: { 財帛: 'easy' },
  紫微貪狼: { 夫妻: 'care', 財帛: 'care' },
  紫微天相: { 財帛: 'easy' },
  紫微七殺: { 夫妻: 'care', 財帛: 'care' },
  紫微破軍: { 夫妻: 'care', 財帛: 'care' },
  天機太陰: {},
  天機巨門: { 夫妻: 'care' },
  天機天梁: {},
  太陽太陰: { 財帛: 'care' },
  太陽巨門: { 財帛: 'care' },
  太陽天梁: {},
  武曲天府: { 財帛: 'easy' },
  武曲貪狼: {},
  武曲天相: { 財帛: 'easy' },
  武曲七殺: { 夫妻: 'care', 財帛: 'care' },
  武曲破軍: { 夫妻: 'care', 財帛: 'care' },
  天同太陰: { 夫妻: 'easy', 財帛: 'easy' },
  天同巨門: { 財帛: 'care' },
  天同天梁: { 夫妻: 'easy' },
  廉貞天府: { 夫妻: 'easy', 財帛: 'easy' },
  廉貞貪狼: { 夫妻: 'care', 財帛: 'care' },
  廉貞天相: {},
  廉貞七殺: { 夫妻: 'care', 財帛: 'care' },
  廉貞破軍: { 夫妻: 'care', 財帛: 'care' },
}

export const AREA_EN: AreaWords = {
  pair: PAIR_AREA,
  softly: 'This shows in a softer way than for most people.',
  help: {
    lu: 'your natural luck there', luNear: 'luck elsewhere in your life', power: 'your readiness to take charge', fame: 'your good name', friends: 'friends who step in',
    study: 'a way with words', seniors: 'backing from older people', saving: 'careful saving',
  },
  snag: {
    ji: 'thinking about it too much', jiNear: 'worry about other things', 擎羊: 'sharp words', 陀羅: 'delay', 火星: 'haste', 鈴星: 'keeping things to yourself', 地空: 'holding on too tightly', 地劫: 'sudden costs',
  },
  weigh: (h, s) => (h.length && s.length ? `What helps is ${andList(h)}; what can get in the way is ${andList(s)}.` : h.length ? `What helps is ${andList(h)}.` : s.length ? `What can get in the way is ${andList(s)}.` : ''),
  todo: {
    jiNear: 'Deal with one worry at a time.', 擎羊: 'Wait until you are calm before you answer.', 陀羅: 'Leave more time than you think you need.', 火星: 'Sleep on it before you decide.',
    鈴星: 'Tell someone early when something is bothering you.', 地空: 'Have a second plan ready.', 地劫: 'Keep a little money and time in reserve.',
  },
  todoFree: 'Put time into it, because it tends to pay you back.',
  title: 'Areas of life with the palaces that reach them',
  plainTitle: 'Your love, work and money',
  reach: (label, items) => `${label}, read with its three partners (三方四正): ${items.map((x) => `${x.p} (${x.stars.join(' ') || 'nothing that counts here'})`).join(', ')}.`,
  more: 'More on this box',
}
