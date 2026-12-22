// Japanese day choosing (日取り): 六曜 (大安 best, 仏滅 avoid, 友引 for weddings but never funerals),
// the special almanac days (天赦日, 一粒万倍日, 不成就日, 三隣亡, 甲子の日, 鬼宿日, 寅の日, 巳の日), the
// spells when digging is put off, the day officers (十二直) for building and moving, and Nine Star Ki
// for the person: the day star against their main star, and lucky directions for travel and moving.
import { ROKUYO_USE } from '../../calendar/gooddays/hourUse.ts'
import { STARS, boardsOn, dayDirections, dayInfo, monthPeriod, relation, yearPeriod, type DirectionInfo, type Palace, type Rokuyo } from './ninestar.ts'
import type { Lang } from '../../i18n/lang.ts'
import { Tally, type ArtDay, type DayCtx, type SlotRating, type TimeSlot } from '../../calendar/gooddays/types.ts'
import { gdWords } from '../../calendar/gooddays/wordSet.ts'
import type { JapanMark, KokuPart } from './goodDaysWords.ts'
import { ruleId } from '../../calendar/purposes.ts'

const STARTS = new Set(['any', 'wedding', 'engagement', 'business', 'contract', 'money', 'move', 'property', 'renovation', 'travel', 'job', 'launch', 'study', 'planting', 'pets'])
const CELEBRATION = new Set(['wedding', 'engagement'])
const MONEY = new Set(['business', 'money', 'launch', 'contract', 'property'])

/** Work that turns the earth, which the no-digging spells are about. */
const DIGGING = new Set(['groundbreaking', 'well', 'firstpillar'])
/**
 * The day officers (十二直) for building work, for digging and for moving, from the table at
 * koyomi8.com/sub/rekicyuu_doc01.html. They are read for these alone: the National Diet Library notes
 * that they are hardly used now except for building and moving house.
 */
const CHOKU_FOR = {
  building: { good: '建満平執成収開', bad: '定破危閉' },
  digging: { good: '満平成開', bad: '建除定破危閉' },
  move: { good: '満平定成', bad: '破危' },
}

/**
 * The traditional good and bad times of each 六曜, as clock hours (hour from, hour to, rating); the reason for each is in words.ts, in the same order.
 * National Diet Library, 日本の暦 (ndl.go.jp/koyomi/chapter3/s3.html): 先勝 午前は吉、午後は凶; 友引 朝夕は吉、正午は凶;
 * 先負 午前は凶、午後は吉; 仏滅 万事凶; 大安 万事大吉; 赤口 正午は吉、朝夕は凶. Noon is the 午の刻, 11:00–13:00.
 * Many almanacs narrow 先勝's bad afternoon to 14:00–18:00 and start 先負's good afternoon at 14:00, so 12:00–14:00
 * is fair on both; 友引's early afternoon (13:00–17:00), between noon and evening, is fair.
 */
const ROKUYO_HOURS: Record<Rokuyo, [number, number, SlotRating][]> = {
  大安: [[0, 24, 'good']],
  先勝: [
    [0, 12, 'good'],
    [12, 14, 'fair'],
    [14, 18, 'poor'],
    [18, 24, 'fair'],
  ],
  友引: [
    [0, 11, 'good'],
    [11, 13, 'poor'],
    [13, 17, 'fair'],
    [17, 24, 'good'],
  ],
  先負: [
    [0, 12, 'poor'],
    [12, 14, 'fair'],
    [14, 24, 'good'],
  ],
  仏滅: [[0, 24, 'poor']],
  赤口: [
    [0, 11, 'poor'],
    [11, 13, 'good'],
    [13, 24, 'poor'],
  ],
}

/** The day's 刻, split where the 六曜's good and bad times change, each rated for the purpose. */
export function rokuyoSlots(r: Rokuyo, pid: string, lang?: Lang, plain = false): TimeSlot[] {
  const w = gdWords(lang, plain).japanese
  // Each stretch carries a key for its reason (its place in the list, or a fixed key) so stretches merge alike in every language.
  const parts = ROKUYO_HOURS[r].map(([a, b, rating], i): [number, number, SlotRating, string, string] => {
    if (r === '友引' && pid === 'funeral') return [a, b, 'poor', 'funeral', w.tomobikiFuneralHour]
    if (r === '仏滅' && (pid === 'funeral' || pid === 'prayer')) return [a, b, 'fair', 'rites', w.butsumetsuRitesHour]
    return [a, b, rating, `${i}`, w.rokuyoHours[r][i]]
  })
  const cuts = new Set([0, 24, ...Array.from({ length: 12 }, (_, i) => 2 * i + 1), ...parts.map((p) => p[0])])
  const marks = [...cuts].sort((x, y) => x - y)
  const out: { slot: TimeSlot; k: number; part: KokuPart; key: string }[] = []
  for (let i = 0; i + 1 < marks.length; i++) {
    const a = marks[i]
    const b = marks[i + 1]
    const k = Math.floor(((a + 1) % 24) / 2)
    const p = parts.find((x) => x[0] <= a && a < x[1])!
    const last = out[out.length - 1]
    const kokuStart = (2 * k + 23) % 24
    if (last && last.k === k && last.slot.rating === p[2] && last.key === p[3] && a !== 0) {
      last.slot.to = b * 60
      continue
    }
    let part: KokuPart = null
    if (k === 0) part = a === 0 ? 'night' : 'on'
    else if (a !== kokuStart || b !== (kokuStart + 2) % 24) part = a === kokuStart ? 'first' : 'second'
    out.push({ slot: { from: a * 60, to: b * 60, rating: p[2], label: '', note: p[4], use: ROKUYO_USE[p[2]] }, k, part, key: p[3] })
  }
  // A 刻 cut in two by a change in rating names its two parts; one left whole does not.
  return out.map(({ slot, k, part }) => ({ ...slot, label: w.kokuLabel(k, (part === 'first' || part === 'second') && slot.to - slot.from === 120 ? null : part) }))
}

export function japaneseDay(ctx: DayCtx): ArtDay {
  const pid = ruleId(ctx.purpose)
  const w = gdWords(ctx.lang, ctx.plain).japanese
  const t = new Tally()
  const info = dayInfo(ctx.date)
  const r = info.rokuyo
  const mark = (x: JapanMark) => w.mark[x]

  // 六曜.
  if (r === '大安') t.good(3, w.taian(r))
  else if (r === '友引') {
    if (pid === 'funeral') t.block(w.tomobikiFuneral(r))
    else if (CELEBRATION.has(pid)) t.good(2, w.tomobikiCelebration(r))
    else t.good(1, w.tomobiki(r))
  } else if (r === '先勝') t.good(1, w.sensho(r))
  else if (r === '先負') t.good(0, w.senbu(r))
  else if (r === '赤口') t.bad(1, w.shakko(r))
  else if (r === '仏滅') {
    if (CELEBRATION.has(pid)) t.block(w.butsumetsuCelebration(r))
    else if (pid === 'funeral' || pid === 'prayer') t.good(0, w.butsumetsuRites(r))
    else t.bad(3, w.butsumetsu(r))
  }

  // Special almanac days.
  const m = info.marks
  if (m.includes('天赦日')) t.good(4, mark('tensha'))
  if (m.includes('一粒万倍日')) {
    if (ctx.purpose.id === 'loan') t.bad(3, mark('ichiryuLoan'))
    else if (STARTS.has(pid)) t.good(MONEY.has(pid) ? 3 : 2, mark('ichiryu'))
    else if (pid === 'funeral') t.bad(1, mark('ichiryuFuneral'))
  }
  if (m.includes('不成就日')) {
    if (STARTS.has(pid) || CELEBRATION.has(pid)) t.block(mark('fujoju'))
    else t.bad(1, mark('fujojuPlain'))
  }
  if (m.includes('三隣亡')) {
    if (pid === 'renovation') t.block(mark('sanrinbo'))
    else if (pid === 'move' || pid === 'property') t.bad(2, mark('sanrinboMove'))
  }
  if (m.includes('寅の日')) {
    if (pid === 'travel' || pid === 'money' || pid === 'business') t.good(2, mark('tora'))
    else if (pid === 'wedding' || pid === 'funeral') t.bad(2, mark(pid === 'wedding' ? 'toraWedding' : 'toraFuneral'))
  }
  if (m.some((x) => x.startsWith('己巳') || x === '巳の日')) {
    const strong = m.includes('己巳の日')
    if (MONEY.has(pid)) t.good(strong ? 2 : 1, w.mi(strong))
    else if (pid === 'wedding') t.bad(1, mark('miWedding'))
  }
  if (m.includes('甲子の日') && (STARTS.has(pid) || pid === 'prayer')) t.good(MONEY.has(pid) ? 2 : 1, mark('kinoene'))
  if (m.includes('鬼宿日')) {
    if (CELEBRATION.has(pid)) t.bad(1, mark('kishukuWedding'))
    else if (STARTS.has(pid) || pid === 'prayer') t.good(2, mark('kishuku'))
  }

  // The spells when the earth is left alone (犯土, 土用).
  const digs = DIGGING.has(ctx.purpose.id)
  const tsuchi = info.spells.some((s) => s === '大犯土' || s === '小犯土')
  if (tsuchi && (pid === 'renovation' || pid === 'planting')) t.bad(digs ? 2 : pid === 'planting' ? 1 : 0.5, mark(digs || pid === 'planting' ? 'tsuchi' : 'tsuchiMild'))
  if (info.spells.includes('土用') && pid === 'renovation') t.bad(digs ? 2 : 0.5, mark(digs ? 'doyo' : 'doyoMild'))

  // The day officer, for building and moving.
  if (pid === 'renovation' || pid === 'move') {
    const list = CHOKU_FOR[pid === 'move' ? 'move' : digs ? 'digging' : 'building']
    if (list.good.includes(info.choku)) t.good(1, w.choku(info.choku, true, pid === 'move'))
    else if (list.bad.includes(info.choku)) t.bad(1, w.choku(info.choku, false, pid === 'move'))
  }

  // Nine Star Ki for the person.
  const c = ctx.person?.nineStar
  let heads: Palace[] | null = null
  let closed = false
  if (c) {
    const rel = relation(c.honmei, info.star)
    const star = STARS[info.star].ja
    if (rel === 'supports-you') t.good(1.5, w.starSupports(star, STARS[c.honmei].ja))
    else if (rel === 'same') t.good(1, w.starSame(star))
    else if (rel === 'controls-you') t.bad(1, w.starControls(star, STARS[c.honmei].ja))
    if (pid === 'travel' || pid === 'move' || pid === 'property') {
      const good = (ds: DirectionInfo[]) => new Set(ds.filter((x) => x.status === 'best' || x.status === 'good').map((x) => x.palace))
      const day = good(dayDirections(c, info))
      const sy = boardsOn(ctx.date)
      const year = yearPeriod(c, sy.year).dirs
      const month = monthPeriod(c, sy.year, sy.month).dirs
      let set = day
      if (pid !== 'travel' || ctx.purpose.id === 'emigrate') {
        // Moving (abroad too) and buying a home read the year and month boards first; the day only fine-tunes.
        const y = good(year)
        const mo = good(month)
        set = new Set([...y].filter((p) => mo.has(p) && day.has(p)))
        const ym = [...y].filter((p) => mo.has(p))
        if (!ym.length) {
          closed = true
          t.bad(2, w.noDirection)
        } else if (set.size) t.good(1.5, w.moveDirections([...set]))
        else t.good(0.5, w.yearMonthDirections(ym))
      } else {
        // The day board is for a day trip; nights away go by the month board and longer stays by the
        // year's (yakumoin.info/about/distance_and_span). So a direction with a bad mark on either, a lighter one too, is not
        // offered as today's direction, and is named with a warning instead.
        const badOn = (ds: DirectionInfo[], p: Palace) => ds.some((x) => x.palace === p && (x.status === 'bad' || x.status === 'mild'))
        const bad = [...day].filter((p) => badOn(year, p) || badOn(month, p))
        set = new Set([...day].filter((p) => !bad.includes(p)))
        if (set.size) t.good(1, w.travelDirections([...set]))
        if (bad.length) t.bad(0, w.travelDayOnly(bad.map((p) => ({ p, month: badOn(month, p), year: badOn(year, p) }))))
      }
      heads = set.size ? [...set] : null
    }
  }
  // 天一天上 lifts only the old direction god's bar, so it is left unsaid when the person's own stars close every direction.
  if (info.spells.includes('天一天上') && !closed && (pid === 'travel' || pid === 'move')) t.good(1, mark('tenichi'))

  // On a 赤口 day that is lucky for a stronger reason, noon is a preference and no longer the only hour.
  const best = r === '赤口' && !t.blocked && t.score >= 3 ? w.bestNoon(r, heads) : w.rokuyoTime[r] ? w.best(r, heads) : undefined
  t.heaviestFirst()
  return t.done('ninestar', [5, 3, -1.5], {
    best,
    slots: rokuyoSlots(r, pid, ctx.lang, ctx.plain),
    slotsNote: w.slotsNote(r),
  })
}
