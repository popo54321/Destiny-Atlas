// Every article on the About the arts page, in the order of the buttons (the
// registry's ORDER.articles). Each art's article is in the registry. The Thai
// articles sit beside the English ones, in the same shape; articlesFor picks the
// reader's language. (The I Ching article went with fortune telling, which was
// taken out on Po's request, 16 December 2026.) "How we combine the arts" comes last.
import { pick, type Lang } from '../../i18n/lang.ts'
import { ARTS, ORDER } from '../../arts/registry.ts'
import { isLoaded } from '../../arts/load.ts'
import type { Article } from '../types.ts'
import { COMBINE_EN } from './combine.ts'
import { COMBINE_TH } from './combine.th.ts'

/** The arts here now: the first nine, and any that load on their own and have loaded. */
const here = () => ORDER.articles.filter(isLoaded)
const inEnglish = (ids: ReturnType<typeof here>): Article[] => [...ids.map((id) => ARTS[id].article.en), COMBINE_EN]
const inThai = (ids: ReturnType<typeof here>): Article[] => [...ids.map((id) => ARTS[id].article.th), COMBINE_TH]

const AT_START = here()
/** The articles that load with the app. */
export const ARTICLES = inEnglish(AT_START)
export const ARTICLES_TH = inThai(AT_START)

/** The articles in the reader's language. */
export function articlesFor(lang: Lang): Article[] {
  const ids = here()
  if (ids.length === AT_START.length) return pick({ en: ARTICLES, th: ARTICLES_TH }, lang)
  return lang === 'th' ? inThai(ids) : inEnglish(ids)
}
