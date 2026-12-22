// The words for what lands on your own star in a year or a month (hits.ts). The Thai is in hitWords.th.ts.
import type { Lang } from '../../i18n/lang.ts'
import { HIT_TH } from './hitWords.th.ts'
import type { HitWords } from './hitWords.types.ts'
import type { Hit } from './hits.ts'
import type { Star } from './ninestar.ts'

const VISIT: Record<Star, string> = {
  1: 'quiet talks and some waiting',
  2: 'steady work and requests for your help',
  3: 'news, a surprise or a push to get started',
  4: 'introductions and people putting their trust in you',
  5: 'ups and downs, so let the small things go',
  6: 'support from people above you, who also ask more of you',
  7: 'treats and invitations, and more reasons to spend',
  8: 'changes around you that move your own plans',
  9: 'attention and things coming out into the open',
}

const advice = (hits: Hit[]) =>
  !hits.includes('clash')
    ? 'Trouble is more likely to come from other people, so get promises in writing and don’t rest a big decision on someone else’s word.'
    : hits.includes('outside')
      ? 'Trouble may come from other people and plans may break off or move, so get promises in writing and keep a spare date.'
      : 'Plans may break off or move, so keep a spare date.'
const terms = (hits: Hit[], month: boolean) => hits.map((h) => (h === 'outside' ? '暗剣殺' : month ? '月破' : '歳破')).join(' and ')

export const HIT_EN: HitWords = {
  plain: (o) => `${advice(o.hits)} This lifts on ${o.end}.`,
  detail: (o) => `Your own star is under ${terms(o.hits, o.month)}. ${advice(o.hits)} This lifts on ${o.end}.`,
  brief: (hits) => (hits.includes('outside') ? `Get promises in writing${hits.includes('clash') ? ' and keep a spare date' : ''}.` : 'Plans may move, so keep a spare date.'),
  visit: (s) => `From other people, expect ${VISIT[s]}.`,
  visitDetail: (s, name) => `What comes to you from others is read from the star visiting your own star’s home square (被同会). In this year it is ${name}: ${VISIT[s]}.`,
}

export const HIT_WORDS: Record<Lang, HitWords> = { en: HIT_EN, th: HIT_TH }
