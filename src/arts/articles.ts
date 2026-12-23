// Each art's article for About the arts, in English and Thai. Apart from the registry, so the long
// texts load with that page only and never with Home or the export worker.
import type { Article } from '../learn/types.ts'
import type { ArtId } from './ids.ts'
import { bazi as baziEn } from './bazi/article.ts'
import { bazi as baziTh } from './bazi/article.th.ts'
import { saju as sajuEn } from './saju/article.ts'
import { saju as sajuTh } from './saju/article.th.ts'
import { ziwei as ziweiEn } from './ziwei/article.ts'
import { ziwei as ziweiTh } from './ziwei/article.th.ts'
import { ninestar as ninestarEn } from './ninestar/article.ts'
import { ninestar as ninestarTh } from './ninestar/article.th.ts'
import { sukuyo as sukuyoEn } from './sukuyo/article.ts'
import { sukuyo as sukuyoTh } from './sukuyo/article.th.ts'
import { flyingstars as flyingstarsEn } from './flyingstars/article.ts'
import { flyingstars as flyingstarsTh } from './flyingstars/article.th.ts'
import { thai as thaiEn } from './thai/article.ts'
import { thai as thaiTh } from './thai/article.th.ts'
import { vedic as vedicEn } from './vedic/article.ts'
import { vedic as vedicTh } from './vedic/article.th.ts'
import { western as westernEn } from './western/article.ts'
import { western as westernTh } from './western/article.th.ts'
import { numerology as numerologyEn } from './numerology/article.ts'
import { numerology as numerologyTh } from './numerology/article.th.ts'
import { mahabote as mahaboteEn } from './mahabote/article.ts'
import { mahabote as mahaboteTh } from './mahabote/article.th.ts'
import { tibetan as tibetanEn } from './tibetan/article.ts'
import { tibetan as tibetanTh } from './tibetan/article.th.ts'
import { javabali as javabaliEn } from './javabali/article.ts'
import { javabali as javabaliTh } from './javabali/article.th.ts'

export const ART_ARTICLES: Record<ArtId, { en: Article; th: Article }> = {
  bazi: { en: baziEn, th: baziTh },
  saju: { en: sajuEn, th: sajuTh },
  ziwei: { en: ziweiEn, th: ziweiTh },
  ninestar: { en: ninestarEn, th: ninestarTh },
  sukuyo: { en: sukuyoEn, th: sukuyoTh },
  flyingstars: { en: flyingstarsEn, th: flyingstarsTh },
  thai: { en: thaiEn, th: thaiTh },
  vedic: { en: vedicEn, th: vedicTh },
  western: { en: westernEn, th: westernTh },
  numerology: { en: numerologyEn, th: numerologyTh },
  mahabote: { en: mahaboteEn, th: mahaboteTh },
  tibetan: { en: tibetanEn, th: tibetanTh },
  javabali: { en: javabaliEn, th: javabaliTh },
}
