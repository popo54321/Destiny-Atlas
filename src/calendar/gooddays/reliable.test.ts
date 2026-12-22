// "Good days you can rely on" (job J25): what each art rules out, what it only warns about, and that a
// day's best time, its hour table and the advice beside each hour say the same thing.
import { describe, expect, it } from 'vitest'
import type { ArtId } from '../../arts/ids.ts'
import { sajuChart } from '../../arts/saju/chart.ts'
import { sajuVerdict, seun } from '../../arts/saju/daeun.ts'
import { mainStarsAt } from '../../arts/ziwei/chart.ts'
import { flowDay, inPalace, monthStem } from '../../arts/ziwei/flow.ts'
import { yearMonth as ziweiYearMonth } from '../../arts/ziwei/yearAhead.ts'
import { dayScore, thaiMonth } from '../../arts/thai/thaiDays.ts'
import { QUARTER } from '../../arts/western/westernDays.ts'
import { BANGKOK, panchangMonth } from '../../arts/vedic/panchang.ts'
import { computeChart } from '../../chart/engine/chart.ts'
import { pad2 } from '../../core/time/index.ts'
import { purposeById } from '../purposes.ts'
import { YA_WORDS } from '../../yearahead/words.ts'
import { artDay } from './finder.ts'
import { gdPerson, type GdPerson } from './person.ts'
import type { ArtDay } from './types.ts'

const born = (year: number, month: number, day: number, hour: number, minute = 0, gender: 'male' | 'female' = 'male') =>
  gdPerson(computeChart({ date: { year, month, day }, time: { hour, minute }, timeZone: 'Asia/Bangkok', longitude: 100.5, latitude: 13.75, gender, useTrueSolarTime: false, ziHourRule: 'next-day' }), 'T')
const friday = born(1994, 4, 15, 9, 31)
const PEOPLE = [friday, born(1990, 1, 7, 10, 0, 'female'), born(1970, 6, 22, 3, 15), born(2001, 11, 28, 22, 40, 'female'), born(1983, 8, 3, 16, 5), born(1965, 2, 10, 13, 30, 'female')]

function day(art: ArtId, iso: string, purpose: string, person: GdPerson | null = friday, opts: { plain?: boolean; lang?: 'en' | 'th' } = {}): ArtDay {
  const [year, month, d] = iso.split('-').map(Number)
  return artDay(art, { date: { year, month, day: d }, iso, weekday: new Date(Date.UTC(year, month - 1, d)).getUTCDay(), purpose: purposeById(purpose)!, person, place: BANGKOK, daytimeOnly: true, plain: true, ...opts })!
}
/** Every `step`th day of 2027. */
const year2027 = (step = 1) =>
  Array.from({ length: Math.ceil(365 / step) }, (_, i) => {
    const t = new Date(Date.UTC(2027, 0, 1 + i * step))
    return `2027-${pad2(t.getUTCMonth() + 1)}-${pad2(t.getUTCDate())}`
  })
const said = (r: ArtDay) => [...r.reasons, ...r.warnings].join(' | ')
const banned = (r: ArtDay) => r.score === -99

/** The minutes named by "HH:MM–HH:MM" in a best-time line (Hindu lines go on to name the unlucky stretch they keep clear of). */
const ranges = (best = '') => [...best.split('clear of')[0].matchAll(/(\d\d):(\d\d)[–-](\d\d):(\d\d)/g)].map((m) => [+m[1] * 60 + +m[2], +m[3] * 60 + +m[4] || 1440])

describe('Chinese: days the almanac closes', () => {
  // 22 December 2026, 庚午 in the 子 month, officer 破. 宜 破屋 坏垣 治病 馀事勿取.
  it('rules a month-breaking day out, save for what the almanac allows', () => {
    for (const p of ['any', 'contract', 'wedding', 'move', 'business']) {
      const r = day('bazi', '2026-12-22', p, null)
      expect(banned(r), p).toBe(true)
      expect(r.bans!.join()).toMatch(/breaks with the month/)
    }
    for (const p of ['demolition', 'surgery', 'medical']) {
      const r = day('bazi', '2026-12-22', p, null)
      expect(r.grade, p).not.toBe('Avoid')
      expect(said(r)).toContain('one of the few things the almanac still allows')
    }
  })
  it('says the same in the words of a calendar file', () => {
    for (const lang of ['en', 'th'] as const) expect(day('bazi', '2026-12-22', 'contract', null, { plain: false, lang }).bans!.join()).toContain('月破')
  })
  it('keeps a "nothing else" day at Fair for what its list leaves out, and says why', () => {
    // 14 October 2027 lists funeral work only.
    for (const p of ['proposal', 'engagement', 'any']) {
      const r = day('bazi', '2027-10-14', p)
      expect(['Fair', 'Avoid'], p).toContain(r.grade)
      expect(r.warnings.join()).toContain('nothing else')
    }
    expect(day('bazi', '2027-10-14', 'burial', null).warnings.join()).not.toContain('nothing else')
  })
})

describe('Chinese: customs against a wedding', () => {
  const plainDays = year2027()
  const find = (re: RegExp) => plainDays.filter((iso) => re.test(day('bazi', iso, 'wedding', null).warnings.join()))
  it('warns on the day before an equinox, a solstice or a new season (四離, 四絕)', () => {
    // 2027 in China time: equinox 21 Mar, solstice 21 Jun, equinox 23 Sep, solstice 22 Dec; seasons 4 Feb, 6 May, 8 Aug, 7 Nov.
    expect(find(/equinox or solstice/)).toEqual(['2027-03-20', '2027-06-20', '2027-09-22', '2027-12-21'])
    expect(find(/new season/)).toEqual(['2027-02-03', '2027-05-05', '2027-08-07', '2027-11-06'])
  })
  it('warns on the days that clash the year: 丑 days in the 未 year 2027', () => {
    for (const iso of find(/clashes with the year itself/).filter((d) => d > '2027-02-04')) expect(day('bazi', iso, 'any', null, { plain: false }).reasons[0]).toContain('丑')
  })
  it('warns, and holds the day at Good, but never bans it for a custom alone', () => {
    let open = 0
    for (const iso of plainDays) {
      const r = day('bazi', iso, 'wedding', null)
      if (!/some families|custom avoids|Many families/.test(r.warnings.join())) continue
      expect(r.grade).not.toBe('Excellent')
      if (r.grade === 'Good') open++
    }
    expect(open).toBeGreaterThan(5)
    // The same day says nothing about weddings when something else is planned.
    expect(said(day('bazi', '2027-03-20', 'contract', null))).not.toMatch(/wedding/)
  })
})

describe('Zi Wei: a chart with an empty palace', () => {
  it('gives everyone good hours and a best time, whatever the matter', () => {
    // The first person's 命宮 is empty and never had one good hour in 2027.
    for (const person of PEOPLE)
      for (const p of ['any', 'money', 'job', 'wedding', 'surgery']) {
        const days = year2027(7).map((iso) => day('ziwei', iso, p, person))
        expect(days.filter((r) => r.slots!.some((s) => s.rating === 'good')).length, p).toBeGreaterThan(days.length / 2)
        expect(days.filter((r) => r.best).length, p).toBeGreaterThan(10)
      }
  })
  it('counts gain on the opposite palace’s main stars as the empty palace’s own', () => {
    const c = friday.ziwei!
    expect(mainStarsAt(c, c.ming)).toHaveLength(0)
    const opp = (c.ming + 6) % 12
    const star = mainStarsAt(c, opp)[0].name
    expect(inPalace(c, c.ming, { hua: '祿', star, pos: opp })).toBe(true)
    // A lender's minor star is not borrowed, and a palace with stars of its own borrows nothing.
    expect(inPalace(c, c.ming, { hua: '科', star: '文昌', pos: opp })).toBe(false)
    const full = c.palaces.find((x) => mainStarsAt(c, x.pos).length)!.pos
    expect(inPalace(c, full, { hua: '祿', star, pos: (full + 6) % 12 })).toBe(false)
  })
})

describe('Zi Wei: one verdict for the plain Calendar, its own calendar and the Year ahead', () => {
  it('grades "any important matter" as the Zi Wei calendar marks the day', () => {
    for (const person of PEOPLE)
      for (const iso of year2027(5)) {
        const [y, m, d] = iso.split('-').map(Number)
        const feel = flowDay(person.ziwei!, y, m, d).feel
        const g = day('ziwei', iso, 'any', person).grade
        expect(feel === 'good', iso).toBe(g === 'Good' || g === 'Excellent')
        expect(feel === 'caution', iso).toBe(g === 'Avoid')
      }
  })
  it('judges a month by its palace and stem on that same scale, so few people get a year of good months', () => {
    const tones = PEOPLE.flatMap((p) => Array.from({ length: 12 }, (_, i) => ziweiYearMonth(p, { year: 2027, month: i + 1 }, YA_WORDS.en)!))
    const good = tones.filter((t) => t.tone === 'good').length
    expect(good).toBeGreaterThan(0)
    expect(good).toBeLessThan(tones.length / 2)
    for (const t of tones) expect(t.text).not.toMatch(/undefined/)
  })
  it('gives the first month of a 丁 year the stem 壬 (五虎遁)', () => {
    expect(monthStem('丁', 1)).toBe('壬')
    expect(monthStem('甲', 1)).toBe('丙')
    expect(monthStem('丙', 11)).toBe('庚') // the 子 month of December 2026 is 庚子
  })
})

describe('numerology: a best Personal Day is a good day', () => {
  it('leaves nobody without a good day for months on end', () => {
    // Before: the first person, and anyone born on 22 June 1970, had no good day in ten months of 2027.
    for (const person of PEOPLE)
      for (const p of ['any', 'contract', 'job']) {
        const months = new Set(year2027().filter((iso) => ['Good', 'Excellent'].includes(day('numerology', iso, p, person).grade)).map((iso) => iso.slice(0, 7)))
        expect(months.size, p).toBeGreaterThanOrEqual(11)
      }
  })
  it('never says "the best number for this" of the person’s own day on a day graded below Good', () => {
    for (const person of PEOPLE)
      for (const iso of year2027(2)) {
        const r = day('numerology', iso, 'any', person)
        if (r.reasons.some((x) => /^Your number.*best number/.test(x))) expect(r.grade, iso).toMatch(/Good|Excellent/)
      }
  })
})

describe('Hindu: the hours are cut where the star, the lunar day or the Moon’s sign turns', () => {
  const FIERCE_SHARP = [1, 5, 8, 9, 10, 17, 18, 19, 24]
  it('stops the best time for a contract at 17:47 on 20 January 2027, when the Moon enters Ardra', () => {
    const r = day('vedic', '2027-01-20', 'contract')
    for (const [, to] of ranges(r.best)) expect(to).toBeLessThanOrEqual(17 * 60 + 48)
    const after = r.slots!.filter((s) => s.from >= 17 * 60 + 47)
    expect(after.length).toBeGreaterThan(0)
    for (const s of after) expect(s.rating).not.toBe('good')
  })
  it('calls no day good for a contract when it has no good hour', () => {
    for (const iso of year2027()) {
      const r = day('vedic', iso, 'contract', null)
      if (!r.best) expect(['Fair', 'Avoid'], iso).toContain(r.grade)
    }
    expect(day('vedic', '2027-08-15', 'contract', null).warnings.join()).toContain('none of its hours')
  })
  it('says when the Moon enters its hardest sign for the person, and offers nothing after', () => {
    const r = day('vedic', '2027-07-16', 'contract')
    expect(r.warnings.join()).toMatch(/From \d\d:\d\d the Moon is in its hardest place for you/)
    const [, h, m] = r.warnings.join().match(/From (\d\d):(\d\d) the Moon/)!
    for (const s of r.slots!.filter((x) => x.from >= +h * 60 + +m)) expect(s.rating).toBe('poor')
  })
  it('never offers a contract an hour under a fierce or sharp star, an empty or new-moon lunar day, or a Mahapata yoga', () => {
    for (let m = 1; m <= 12; m += 3)
      for (const d of panchangMonth(2027, m, BANGKOK)) {
        const r = day('vedic', d.iso, 'contract', null)
        for (const [from, to] of ranges(r.best)) {
          const mid = d.sunrise + (from + to) * 30_000 - minutesOf(d.sunrise) * 60_000
          const at = (ls: { index: number; ends: number | null }[]) => (ls.find((l) => !l.ends || l.ends > mid) ?? ls[ls.length - 1]).index
          expect(FIERCE_SHARP, d.iso).not.toContain(at(d.nakshatras))
          expect([4, 9, 14, 19, 24, 29, 30], d.iso).not.toContain(at(d.tithis))
          expect([16, 26], d.iso).not.toContain(at(d.yogas))
        }
      }
  })
})
/** Minutes after midnight in Bangkok. */
const minutesOf = (t: number) => Math.round(((t / 60_000) + 420) % 1440)

describe('Thai: when the books disagree, the bad side first', () => {
  // Every Monday of จ.ศ. 1388 (to 15 April 2027) is both วันธงชัย and วันโลกาวินาศ.
  it('says one thing about a weekday that is both best and worst', () => {
    const r = day('thai', '2027-01-11', 'business', null)
    expect(banned(r)).toBe(true)
    expect(r.warnings.join()).toContain('both lucky and unlucky')
    expect(r.reasons.join()).not.toContain('luckiest weekday')
    expect(day('thai', '2027-01-11', 'business', null, { lang: 'th' }).warnings.join()).toContain('วันนี้ตำราว่ามีทั้งดีและไม่ดี งดงานมงคล')
    const d = thaiMonth(2027, 1)[10]
    expect(d.rules.kala).toEqual(['thongchai', 'lokawinat'])
    expect(dayScore({ ...d, rules: { ...d.rules, good: [], bad: [], bans: [] } })).toBe(-3)
    // Monday 25 January 2027 has two good marks of its own, and is still a bad day.
    expect(dayScore(thaiMonth(2027, 1)[24])).toBeLessThanOrEqual(-2)
  })
  it('does not call ทลิทโทฤกษ์ harsh for a proposal, a loan or collecting a debt', () => {
    const harsh = (p: string) => year2027().filter((iso) => day('thai', iso, p, null).warnings.some((x) => x.includes('ทลิทโท')))
    const base = harsh('wedding')
    expect(base.length).toBeGreaterThan(20)
    for (const p of ['proposal', 'loan', 'collect', 'interview']) {
      expect(harsh(p), p).toEqual([])
      expect(day('thai', base[0], p, null).reasons.join(), p).toContain('ทลิทโท')
    }
  })
  it('warns Friday births of Wednesday night, and rates its watches poor', () => {
    // 6 January 2027 is a Wednesday.
    const r = day('thai', '2027-01-06', 'contract')
    expect(r.warnings.join()).toContain('From 18:00 tonight is your unlucky time')
    expect(r.slots!.filter((s) => s.from >= 1080).map((s) => s.rating)).toEqual(['poor', 'poor', 'poor', 'poor'])
    const thursday = day('thai', '2027-01-07', 'contract')
    expect(thursday.slots!.filter((s) => s.to <= 360).map((s) => s.rating)).toEqual(['poor', 'poor', 'poor', 'poor'])
    expect(day('thai', '2027-01-06', 'contract', null).warnings.join()).not.toContain('18:00')
  })
  it('calls the same night a good one for a Wednesday-daytime birth', () => {
    const wednesday = born(1994, 4, 13, 9)
    expect(day('thai', '2027-01-06', 'contract', wednesday).reasons.join()).toContain('From 18:00 tonight is a good time')
  })
})

describe('Korean: days and years that tell people apart', () => {
  it('calls a day good for the matter its officer names, whatever the officer’s own tone', () => {
    // 收 and 閉 both name money and neither is a "good officer": money never had a good day before.
    const good = year2027().filter((iso) => ['Excellent', 'Good'].includes(day('saju', iso, 'money', null).grade))
    expect(good.length).toBeGreaterThan(40)
    for (const iso of good) expect(day('saju', iso, 'money', null).reasons.join()).toContain('good for')
  })
  it('mentions the three careful years without taking anything off the day', () => {
    // Born in a Dog year (1994): 삼재 runs from 2028 to 2030.
    const r = day('saju', '2028-03-15', 'any')
    expect(r.warnings.join()).toContain('three careful years')
    const other = day('saju', '2028-03-15', 'any', null)
    expect(r.score).toBe(other.score)
  })
  it('judges a year by the elements it brings, with clashes only tipping it', () => {
    const y = { yongsin: 'Wood', huisin: 'Water', gisin: 'Metal', gusin: 'Earth', hansin: 'Fire' } as never
    expect(sajuVerdict(2.5, '甲', '寅', y)).toBe('favourable')
    expect(sajuVerdict(-2.5, '庚', '申', y)).toBe('challenging')
    // Neither harmful element in it: two clashes used to make this year hard on their own.
    expect(sajuVerdict(-3, '丙', '午', y)).toBe('mixed')
    // The branch helps and a combination backs it; a clash holds it back.
    expect(sajuVerdict(2, '丙', '子', y)).toBe('favourable')
    expect(sajuVerdict(0.5, '丙', '子', y)).toBe('mixed')
  })
  it('gives about as many good years as hard ones', () => {
    const seen = { favourable: 0, mixed: 0, challenging: 0 }
    for (let i = 0; i < 120; i++) {
      const c = sajuChart(computeChart({ date: { year: 1950 + (i * 7) % 60, month: 1 + (i * 5) % 12, day: 1 + (i * 11) % 28 }, time: { hour: (i * 13) % 24, minute: 0 }, timeZone: 'Asia/Bangkok', longitude: 100.5, latitude: 13.75, gender: i % 2 ? 'male' : 'female', useTrueSolarTime: false, ziHourRule: 'next-day' }))
      for (const s of seun(c, 2026, 12)) seen[s.verdict]++
    }
    expect(seen.challenging / seen.favourable).toBeLessThan(1.6)
    expect(seen.challenging / seen.favourable).toBeGreaterThan(0.6)
    expect(seen.mixed / 1440).toBeLessThan(0.6)
  })
})

describe('Western: surgery and the New Moon', () => {
  it('names the part of the body to leave alone, without marking the day down for it', () => {
    // 5 January 2027: the Moon is in Sagittarius all day in Bangkok.
    const r = day('western', '2027-01-05', 'surgery', null)
    expect(r.warnings.join()).toContain('the hips and thighs')
    expect(day('western', '2027-01-05', 'surgery', null, { lang: 'th' }).warnings.join()).toContain('ต้นขา')
    expect(day('western', '2027-01-05', 'contract', null).warnings.join()).not.toContain('thighs')
    for (const iso of year2027(5)) expect(day('western', iso, 'surgery', null).warnings.filter((x) => x.includes('the old rule leaves')).length, iso).toBe(1)
  })
  it('gives one piece of New Moon advice in the calendar and in Good days', () => {
    // New Moon on 8 January 2027.
    expect(day('western', '2027-01-08', 'business', null).warnings.join()).toMatch(/decide what you want.*crescent shows/)
    expect(QUARTER[0].text).toMatch(/decide what you want.*crescent shows/)
    expect(QUARTER[0].text).not.toMatch(/time to begin/)
  })
})

/** Advice that praises an hour, or damns it: neither may sit beside the opposite rating. */
const PRAISE = /^A lucky|(?<!not )good for|^The best kind|A lucky window|a good time to act|winning hour|luckiest/
const DAMN = /worst|put off anything|^An unlucky hour:|don’t start|avoid anything important/

function hoursAgree(art: ArtId, purposes: string[], step: number) {
  for (const person of PEOPLE)
    for (const p of purposes)
      for (const iso of year2027(step)) {
        const r = day(art, iso, p, person)
        const at = `${art} ${iso} ${p}`
        for (const s of r.slots!) {
          if (s.rating === 'poor') expect(s.use?.en ?? '', at).not.toMatch(PRAISE)
          else expect(s.use?.en ?? '', `${at} ${s.label} ${s.rating}`).not.toMatch(DAMN)
        }
        for (const [from, to] of ranges(r.best)) for (const s of r.slots!.filter((x) => x.from < to && x.to > from)) expect(s.rating, `${at}: ${r.best}`).toBe('good')
      }
}

describe('the best time, the hour table and the advice agree', () => {
  it('an hour held back by the clash with your birth year says so in its advice', () => {
    let held = 0
    for (const art of ['flyingstars', 'saju'] as const)
      for (const person of PEOPLE)
        for (const iso of year2027(9))
          for (const s of day(art, iso, 'any', person).slots!)
            if (s.rating === 'fair' && s.note?.includes('clashes') && s.note.includes('your birth year')) {
              held++
              expect(s.use!.en, `${art} ${iso} ${s.label}`).toContain('clashes with your birth year')
              expect(s.use!.th, `${art} ${iso} ${s.label}`).toContain('ชงกับปีเกิดของคุณ')
            }
    expect(held).toBeGreaterThan(5)
  })
  it('Chinese', () => hoursAgree('bazi', ['any', 'contract', 'wedding', 'surgery'], 9))
  it('Thai', () => hoursAgree('thai', ['any', 'contract', 'wedding', 'surgery'], 9))
  it('Korean', () => hoursAgree('saju', ['any', 'contract', 'wedding', 'surgery'], 9))
  it('Western', () => hoursAgree('western', ['any', 'contract', 'wedding', 'surgery'], 24))
  it('Hindu', () => hoursAgree('vedic', ['any', 'contract', 'wedding', 'surgery'], 24))
  it('Zi Wei', () => hoursAgree('ziwei', ['any', 'contract', 'wedding', 'surgery'], 9))
  it('names the early Rat hour as 00:00 to 01:00 and never the 23:00 half with it', () => {
    for (const iso of year2027(3)) {
      const [y, m, d] = iso.split('-').map(Number)
      const r = artDay('bazi', { date: { year: y, month: m, day: d }, iso, weekday: 0, purpose: purposeById('contract')!, person: friday, place: BANGKOK, daytimeOnly: false })!
      expect(r.best ?? '').not.toContain('23:00–01:00')
      for (const [from, to] of ranges(r.best)) for (const s of r.slots!.filter((x) => x.from < to && x.to > from)) expect(s.rating, `${iso} ${r.best}`).toBe('good')
    }
  })
})
