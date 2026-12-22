// Sukuyō, topic by topic: the sutra names what each station's day and each of your own days is for. It
// has nothing on health that the app would show, so there it has no view (goodDays.ts, noView).
import { DAY_TOPIC_PURPOSE } from '../../core/agree/purposes.ts'
import type { ArtTopics } from '../types.ts'

export const sukuyoTopics: ArtTopics = {
  day: DAY_TOPIC_PURPOSE,
  why: 'The sutra’s own uses for each station and each of the nine places, per purpose; silent on health.',
}
