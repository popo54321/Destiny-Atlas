// Every article on the About the arts page, in the order of the buttons (the
// registry's ORDER.articles). "How we combine the arts" comes last.
import { pick, type Lang } from '../../i18n/lang.ts'
import { ART_ARTICLES } from '../../arts/articles.ts'
import { ORDER } from '../../arts/base.ts'
import type { Article } from '../types.ts'
import { COMBINE_EN } from './combine.ts'
import { COMBINE_TH } from './combine.th.ts'

export const ARTICLES: Article[] = [...ORDER.articles.map((id) => ART_ARTICLES[id].en), COMBINE_EN]
export const ARTICLES_TH: Article[] = [...ORDER.articles.map((id) => ART_ARTICLES[id].th), COMBINE_TH]

/** The articles in the reader's language. */
export const articlesFor = (lang: Lang): Article[] => pick({ en: ARTICLES, th: ARTICLES_TH }, lang)
