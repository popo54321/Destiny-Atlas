// Every word of the Bazi reading and the Bazi chart display, kept apart from
// the rules in reading.ts. English is here; Thai is in words.th.ts
// with the same shape. The code picks one set with pick(BAZI_WORDS, lang).
// The English tables stay in texts.ts, plain.ts, strength.ts and stars.ts,
// and EN points at them, so other code that imports them keeps working.
import type { Lang } from '../../i18n/lang.ts'
import { LIFE_STAGE_EN } from '../../chart/engine/chart.ts'
import { BRANCH_INFO, TEN_GOD_EN, type Branch, type Element, type TenGod } from '../../core/ganzhi/index.ts'
import { STAR_INFO } from './stars.ts'
import { STRENGTH_NOTE } from './strength.ts'
import type { PillarKey } from './pillars.ts'
import { DAY_MASTER, ELEMENT_LIFE, PATTERN_TEXT, TEN_GOD_THEME, VERDICT_TEXT } from './texts.ts'
import {
  AREA_PLAIN, AREA_SHORT, ELEMENT_PLAIN, MISSING_HELPS_PLAIN, MISSING_ROLE_PLAIN, PATTERN_COSTS, PATTERN_PLAIN, POLARITY_PLAIN, ROLE_PLAIN, STAR_PLAIN, PALACE_PLAIN, STEM_TIP, VERDICT_PLAIN, WORK_COSTS, WORK_PLAIN,
  alsoList, cap, flatList, selfNature,
} from './plain.ts'
import { andList as list } from '../../core/text/index.ts'
import { TH } from './words.th.ts'
import type { SeasonState, BaziWords, WayPicked, YearTurn } from './words.types.ts'

export type { StrengthFacts, PatternFacts, RelFacts, FlowNoteFacts, LoveStep, BaziWords, WayPicked } from './words.types.ts'

const semi = (xs: string[]) => xs.join('; ')
/** The solar year turns in early February, so January names the day the running year ends. */
const turn = (t?: YearTurn) => (t ? ` (${t.kind} ${t.day} February)` : '')
const firstItems = (s: string, n: number) => list(s.split(/, | and /).slice(0, n))
/** Why each element needs warmth in winter, or water in summer. */
const SEASON_NEED: Record<'cold' | 'hot', Record<Element, string>> = {
  cold: { Wood: 'Wood needs sun to grow', Fire: 'A small fire goes out in the cold', Earth: 'Cold ground needs sun before anything grows', Metal: 'Cold metal needs a fire to shape it', Water: 'Frozen water needs warmth to flow' },
  hot: { Wood: 'A tree in summer needs water', Fire: 'A summer fire needs water to keep it in check', Earth: 'Dry ground needs rain', Metal: 'Hot metal needs water to cool it', Water: 'Water dries up in the heat and needs more' },
}
const PICKED = { weak: 'builds you up', strong: 'gives your strong side somewhere to go', follow: 'goes along with the strongest part of your chart', self: 'goes along with your own strength' }
const elx = (e: Element) => `${e} (${ELEMENT_PLAIN[e].means})`
const god = (g: TenGod) => `${TEN_GOD_EN[g]} (${g})`
const PILLAR_LIFE: Record<PillarKey, string> = {
  year: 'ancestors, early childhood and how the wider world sees you',
  month: 'parents, siblings, career setting and your twenties to thirties',
  day: 'yourself and your spouse',
  hour: 'children, students, your ideas and later life',
}
const SEASON_STATE: Record<SeasonState, string> = { 旺: 'in command', 相: 'being fed', 休: 'resting', 囚: 'held back', 死: 'at its weakest' }
const id = <K extends string>(ks: readonly K[]) => Object.fromEntries(ks.map((k) => [k, k])) as Record<K, K>

const period = (g: TenGod, female: boolean) =>
  female ? TEN_GOD_THEME[g].period.replace(/ For men,[^.]*\./g, '') : TEN_GOD_THEME[g].period.replace(/ For women,[^.]*\./g, '')

export const EN: BaziWords = {
  element: id(['Wood', 'Fire', 'Earth', 'Metal', 'Water'] as const),
  polarity: id(['Yang', 'Yin'] as const),
  tenGod: TEN_GOD_EN,
  god,
  animal: Object.fromEntries(Object.entries(BRANCH_INFO).map(([b, i]) => [b, i.animal])) as Record<Branch, string>,
  lifeStage: LIFE_STAGE_EN,
  structure: id(['Companion', 'Output', 'Wealth', 'Influence', 'Resource'] as const),
  pillarCap: { year: 'Year', month: 'Month', day: 'Day', hour: 'Hour' },
  strength: id(['Very strong', 'Strong', 'Balanced', 'Weak', 'Very weak'] as const),
  verdict: { favourable: 'good', mixed: 'mixed', challenging: 'needs care' },
  polEl: (p, e) => `${p} ${e}`,
  direction: (d) => d,
  guaGroup: { East: 'East', West: 'West' },
  starName: (zh) => STAR_INFO[zh]?.en ?? zh,
  starMeaning: (zh) => STAR_INFO[zh]?.meaning ?? '',
  relName: (_zh, en) => en,
  relDetail: (r) => r.detail,
  palaceName: (_zh, en) => en,
  palaceMeaning: (_zh, meaning) => meaning,
  patternName: (_g, en) => en,
  patternDetail: (p) =>
    p.kind === 'own'
      ? `The month branch ${p.branch} holds the Day Master's own element, so the pattern is ${p.zh}.`
      : p.kind === 'revealed'
        ? `${p.stem} in the month branch ${p.branch} is revealed as a stem, so the chart takes the ${TEN_GOD_EN[p.god]} pattern (${p.zh}).`
        : `No month-branch stem is revealed, so the main qi ${p.stem} gives the ${TEN_GOD_EN[p.god]} pattern (${p.zh}).`,
  reasoning: (f) => {
    const out = [
      `Supporting points (Companion and Resource) are ${f.supportPercent}% of the chart.`,
      `The month branch ${f.branch} is ${f.seasonEl}, so the Day Master is ${f.state} in its season${f.supports ? ' (supported)' : ' (not supported)'}.`,
    ]
    if (f.settledBy !== 'points') {
      const at = [
        f.roots.strong.length ? `strong in the ${list(f.roots.strong)}` : '',
        f.roots.light.length ? `light in the ${list(f.roots.light)}` : '',
        f.roots.friends ? `${f.roots.friends} of its own kind in the stems` : '',
      ].filter(Boolean)
      out.push(`The points are close, so roots (通根) come next: ${at.length ? at.join(', ') : 'none'}, a weight of ${f.roots.points}${f.state === '相' ? ', and a birth month that feeds you' : ''}. ${f.settledBy === 'season' ? `That is in between, so the season decides: ${f.strong ? 'strong' : 'weak'}.` : `That makes the Day Master ${f.strong ? 'strong' : 'weak'}.`}`)
    }
    const c = f.why
    if (f.chart === 'follow') out.push(`Nothing in the chart supports the Day Master, so it follows its strongest side (從格): ${f.favourable[0]} first, then ${f.favourable[1]}.`)
    else if (f.chart === 'self') out.push(`Nearly the whole chart supports the Day Master, so it goes with its own strength (從旺): ${list(f.favourable)}.`)
    else if (c.kind === 'resource') out.push(`Resource (${c.resource}) is the main source of strength, so ${c.wealth} (Wealth) to control it comes first, then ${c.output} (Output) to release it. ${c.influence} would feed the ${c.resource}, so it counts against.`)
    else if (c.kind === 'companion') out.push(`Companions (${c.dmEl}) are the main source of strength, so ${c.influence} (Influence) to discipline them comes first, then ${c.output} and ${c.wealth}.`)
    else if (c.kind === 'wealthDrain') out.push(`Wealth (${c.wealth}) is the heaviest drain, so Companions (${c.dmEl}) to share the load come first, then ${c.resource}.`)
    else out.push(`${c.drain} is the heaviest drain, so Resource (${c.resource}) to support the Day Master comes first, then ${c.dmEl}.`)
    const z = f.season
    out.push(`The old climate table 窮通寶鑑, which looks at heat and cold, names ${list(f.climate.map((x) => `${x.stem} (${x.element})`))}${f.climate.length > 1 ? ', in that order,' : ''} for this birth month. ${
      z?.state === 'first'
        ? `You were born in ${z.season === 'cold' ? 'winter' : 'summer'} with little ${z.element} in the chart, so ${z.element} goes ahead of everything else (調候).`
        : z
          ? `Your chart already holds enough ${z.element}, so it helps you without going first.`
          : 'It leads only when it asks for warmth in winter or water in summer. Here strength decides, and the table is a second view.'
    }`)
    if (f.other) out.push(`${{ follow: 'A second way: read it as a Follow chart (從格)', self: 'A second way: let it go with its own strength (從旺)', transform: `A second way: the Day Master pairs with its neighbour and turns into ${f.other.element} (化氣)`, support: 'A second way: support or restrain the Day Master as in an ordinary chart (扶抑)' }[f.other.kind]}, which makes ${list(f.other.favourable)} the useful elements.`)
    return out
  },
  flowNotes: (f) => [
    ...(f.stem ? [`Stem ${f.stem.el} is ${f.stem.tone === 'good' ? 'favourable' : 'unfavourable'}`] : []),
    ...(f.branch ? [`Branch ${f.branch.el} is ${f.branch.tone === 'good' ? 'favourable' : 'unfavourable'}`] : []),
    ...f.clashes.map((c) => `clashes your ${c.with.join(' and ')} branch (${c.rel.detail})`),
  ],

  dayMaster: DAY_MASTER,
  nature: selfNature,
  patternText: PATTERN_TEXT,
  stemTip: STEM_TIP,
  polarityPlain: POLARITY_PLAIN,
  patternPlain: PATTERN_PLAIN,
  patternCosts: PATTERN_COSTS,
  rolePlain: ROLE_PLAIN,
  missingRole: MISSING_ROLE_PLAIN,
  missingHelps: MISSING_HELPS_PLAIN,
  areaShort: AREA_SHORT,
  starPhrase: (zh, meaning) => STAR_PLAIN[zh] ?? meaning.replace(/[.\s]+$/, '').toLowerCase(),
  palacePhrase: (zh, fallback) => PALACE_PLAIN[zh] ?? fallback.toLowerCase(),

  self: {
    title: 'Who you are',
    plainTitle: 'Your core nature',
    p1: (o) => `Your Day Master is ${o.stem} ${o.pinyin}, ${o.polarity} ${o.element} (${o.cn}), the image of ${o.image}. ${o.nature}`,
    p2: (strengths, cautions) => `Strengths: ${strengths} Watch for: ${cautions}`,
    p3: (o) => `You sit on ${o.branch} (${o.animal}), in the "${o.stageName}" stage (${o.stage}). The day branch is your spouse palace and your inner self; its hidden stems, ${list(o.hidden)}, show what you keep close.`,
    plain1: (n) => `At heart you are like ${n.image}: ${n.trait}.${n.rest ? ` ${n.rest}` : ''}`,
    plain2: (polarity, gifts) => `${polarity} Your gifts are ${gifts}.`,
  },
  balance: {
    title: 'Balance and useful elements',
    plainTitle: 'What gives you energy',
    p1: (o) => `Your Day Master is ${o.label.toLowerCase()}: ${o.pct}% of the chart supports it. Born in ${o.branch} month, ${o.element} is ${SEASON_STATE[o.state]} (${o.state}).`,
    useful: (fav, unfav) => `Useful elements: ${list(fav)}. Elements to go easy on: ${list(unfav)}.`,
    mix: (o) =>
      `Element mix: ${o.mix.map((e) => `${e.e} ${e.pct}%`).join(', ')}.${o.excess.length ? ` ${list(o.excess)} dominates.` : ''}${o.missing.length ? ` ${list(o.missing)} is absent, so it arrives only through luck pillars and years, and those times bring its themes in strongly.` : ''}`,
    plain1: (side, sup) =>
      `${side === 'strong' ? 'You have plenty of your own energy and drive.' : side === 'weak' ? 'Your own energy runs on the lighter side.' : 'Your energy is fairly even.'} ${sup ? 'You were also born at a time of year that backs you up.' : 'You were also born at a time of year that asks more of you.'}`,
    plain2: (fav, unfav) => `What helps you most: ${list(fav.map(elx))}. Go lighter on ${elx(unfav)}.`,
    plain3: (side, missing) =>
      [
        side === 'strong'
          ? 'So give that energy somewhere to go: work, challenges and people to help.'
          : side === 'weak'
            ? 'So lean on backup: good people, rest, and learning before big pushes.'
            : 'So keep a steady rhythm and avoid extremes.',
        missing.length ? `You have no ${list(missing.map(elx))} at all, so years that bring it can feel like big new chapters.` : '',
      ].filter(Boolean).join(' '),
    plainSeason: (o) =>
      `By the Chinese calendar you were born in the ${o.season === 'cold' ? 'cold of winter' : 'heat of summer'}. ${SEASON_NEED[o.season][o.own]}, so ${elx(o.help)} helps you most${o.gentle ? ', though too much of it tires you' : ''}. ${o.then ? `After that comes ${elx(o.then)}, and go lighter on ${elx(o.unfav)}.` : `Go lighter on ${elx(o.unfav)}.`}`,
    plainFollow: {
      follow: 'Almost nothing in your chart holds you in place, so you do best by joining what is already strong around you.',
      self: 'Almost everything in your chart backs you, so you do best by going your own way.',
    },
    plainTwoWays: (picked: WayPicked, other) =>
      `${typeof picked === 'string' ? 'Almost everything in your chart leans one way, and old books read a chart like that in two ways' : `Your own element forms a pair that can turn into ${elx(picked.turnsInto)}, so old books read your chart in two ways`}. This app picks the one that ${typeof picked === 'string' ? PICKED[picked] : 'keeps your own element'}. If the colours and years here do not match your life, try the other way: ${list(other.map(elx))}.`,
  },
  pattern: {
    title: 'Chart structure',
    plainTitle: 'How your life tends to work',
    p1: (name, detail) => `${name}. ${detail}`,
    plainNone: 'Your life does not follow one fixed shape, so you can adapt to many kinds of path.',
  },
  tenGods: {
    title: 'Your Ten Gods profile',
    plainTitle: 'What drives you',
    intro: 'The Ten Gods describe the roles in your life: friends, output, money, authority and support. The strongest ones shape your character most.',
    absent: (xs, helps) =>
      `Absent in your chart: ${list(xs)}. ${xs.includes('Wealth') ? helps.Wealth ? 'Wealth is not in the chart but its element is useful to you, so the years and luck pillars that bring it count most. ' : 'Wealth that is not in the chart is earned through effort and timing rather than coming easily. ' : ''}${xs.includes('Influence') ? helps.Influence ? 'Without Influence, you prefer freedom to hierarchy, but its element is useful to you, so a role with clear duties does you good. ' : 'Without Influence, you prefer freedom to hierarchy and must build your own discipline. ' : ''}${xs.includes('Output') ? 'Without Output, put ideas into concrete form on purpose. ' : ''}${xs.includes('Resource') ? 'Without Resource, you learn by doing and rely on yourself more than on mentors. ' : ''}${xs.includes('Companion') ? 'Without Companions, you work best with a few trusted partners. ' : ''}`.trim(),
    bullet: (g, pct) => `${god(g)}, ${pct}%: ${TEN_GOD_THEME[g].natal}`,
  },
  career: {
    title: 'Career and wealth',
    plainTitle: 'Work and money',
    line: {
      Influence: 'Strong Influence: structured organisations, management, public service and roles with clear rank suit you.',
      Output: 'Strong Output: creative, technical, teaching or performing work where your skills are visible.',
      Wealth: 'Strong Wealth: business, sales, finance and anything with clear targets and rewards.',
      Resource: 'Strong Resource: education, advisory, research, health care and work backed by credentials.',
      Companion: 'Strong Companion: partnerships, self-employment and peer networks, though shared money needs clear rules.',
    },
    industries: (es) => `Industries that carry your useful elements: ${es.map((e) => `${e}: ${ELEMENT_LIFE[e].work}`).join('. ')}.`,
    lineCosts: (k) => `Strong ${k}, but its element is one to go easy on. ${WORK_COSTS[k]}`,
    money: (dm, wealth, helps) =>
      `Money is ${dm} controlling ${wealth}. ${
        helps.money && helps.rank
          ? 'Wealth and Influence (rank) are both useful elements for you, so money and position both suit you.'
          : helps.money
            ? 'Wealth is a useful element for you and Influence (rank) is not, so your own work, such as sales, trade or a skill people pay for, suits you better than a title.'
            : helps.rank
              ? 'Influence (rank) is a useful element for you and Wealth is not, so a clear position suits you better than chasing deals.'
              : 'Wealth is not your useful element, so build skills and support first and let money follow; do not over-reach.'
      }`,
    plainWork: (ks) => `Work that suits you: ${alsoList(ks.map((k) => WORK_PLAIN[k]), ', or ')}.`,
    plainWorkCosts: WORK_COSTS,
    plainNone: 'No single kind of work dominates your chart, so you can choose by interest.',
    plainFields: (a, b) => `Fields that carry the energy you need include ${firstItems(ELEMENT_LIFE[a].work, 3)}${b ? `, or ${firstItems(ELEMENT_LIFE[b].work, 2)}` : ''}.`,
    plainMoney: (helps) =>
      helps.money && helps.rank
        ? 'Money and position both suit you, so take the bigger role when it comes.'
        : helps.money
          ? 'Money comes best from your own work: sales, trade or a skill people pay for. A title with many rules may tire you more than it pays.'
          : helps.rank
            ? 'A clear position suits you better than chasing deals, so let your pay grow with the job.'
            : 'Money comes best as a result of skill, so build your skills and support first and let the pay follow.',
  },
  love: {
    title: 'Love and relationships',
    plainTitle: 'Love and partners',
    spouse: (gods, pct, step) =>
      `Your spouse star is ${list(gods.map(god))}, which makes up ${Math.round(pct)}% of the chart. ${step === 'none' ? 'It is hidden from view, so relationships often come through timing: watch the years and luck pillars that bring it.' : step === 'strong' ? 'It is prominent, so partners play a big part in your life and you may meet several strong candidates.' : step === 'faint' ? 'It is faint, so relationships show most in the years and luck pillars that bring it.' : step === 'costs' ? 'It is present in moderate amounts, but its element is one to go easy on, so choose a partner who supports you in return.' : 'It is present in moderate amounts, which suits a steady partnership.'}`,
    palace: (o) =>
      `Your spouse palace is ${o.branch} ${o.animal}, ${o.element}. ${o.tone === 'good' ? 'Its element is useful to you, a sign of a supportive partner.' : o.tone === 'bad' ? 'Its element is not one of your useful elements, so give and take in the relationship matters.' : ''}`,
    dayRels: (items, tension) =>
      `Your day branch is involved in: ${list(items)}. ${tension ? 'Tension on the spouse palace asks for patience and clear communication at home.' : 'Harmony on the spouse palace is a good sign for partnership.'}`,
    star: (o) => `${STAR_INFO[o.zh].en} ${o.zh} in the ${o.pillar} pillar: ${STAR_INFO[o.zh].meaning}`,
    plainSpouse: (step) =>
      step === 'none'
        ? 'Love often comes with the right timing, so stay open in the years that bring it.'
        : step === 'strong'
          ? 'Partners play a big part in your life, and you may meet several strong matches.'
          : step === 'faint'
            ? 'Love runs quietly through your chart and shows most in the years that bring it.'
            : step === 'costs'
              ? 'Love takes a lot of your energy, so choose someone who supports you in return.'
              : 'Your chart suits a steady, settled partnership.',
    plainPalace: (tone) => (tone === 'good' ? 'Your closest relationship tends to back you up.' : tone === 'bad' ? 'Your closest relationship works best with real give and take.' : ''),
    plainHome: (tension) => (tension ? 'Home life asks for patience and clear, calm talk.' : 'There is natural harmony at home.'),
    plainCharm: 'You also have natural charm, which draws people to you.',
    plainSpace: 'You value your own space, so closeness takes some conscious effort.',
  },
  health: {
    title: 'Health tendencies',
    plainTitle: 'Looking after yourself',
    intro: 'Traditional Chinese medicine links each element to organs. Elements that are very strong or very weak in the chart point to systems to look after. This is tradition, not medical advice.',
    strong: (e, c) => `${e} is very strong: look after the ${ELEMENT_LIFE[e].organs}, and also the organs of ${c}, which ${e} presses on (${ELEMENT_LIFE[c].organs}).`,
    weak: (e) => `${e} is weak: support the ${ELEMENT_LIFE[e].organs}.`,
    plainStrong: (es) => {
      const label = (e: Element) => (es.length > 1 ? `${e} (${ELEMENT_PLAIN[e].short})` : elx(e))
      return `Your chart leans heavily on ${list(es.map(label))}. Tradition links this to your ${list(es.map((e) => firstItems(ELEMENT_LIFE[e].organs, es.length > 1 ? 1 : 2)))}, so give them some care.`
    },
    plainWeak: (es) => {
      const label = (e: Element) => (es.length > 1 ? `${e} (${ELEMENT_PLAIN[e].short})` : elx(e))
      return `${cap(list(es.map(label)))} ${es.length > 1 ? 'are' : 'is'} thin in your chart, so tradition suggests extra care for your ${list(es.map((e) => firstItems(ELEMENT_LIFE[e].organs, es.length > 1 ? 1 : 2)))}.`
    },
    plainEven: 'Your chart is fairly even, so no part of the body stands out.',
    plainNote: 'This is tradition, not medical advice. Steady habits and regular check-ups matter most.',
  },
  family: {
    title: 'Family and the stages of life',
    plainTitle: 'Family and the stages of life',
    intro: 'Each pillar stands for a part of life. The Ten God on each pillar colours that area.',
    life: PILLAR_LIFE,
    bullet: (o) => {
      const short = TEN_GOD_THEME[o.god].short
      return `${o.key[0].toUpperCase() + o.key.slice(1)} pillar ${o.stem}${o.branch}, ${PILLAR_LIFE[o.key]}: ${god(o.god)}${o.fromBranch ? ' (from the branch)' : ''}, ${{ supportive: 'good', demanding: 'needs care', neutral: 'neutral' }[o.tone]}. ${short[0].toUpperCase() + short.slice(1)} mark this area.`
    },
    plainSplit: (areas) => `Your reading splits life into ${areas.length} parts: ${list(areas.map((k) => AREA_PLAIN[k]))}.`,
    plainSupportive: (areas) => (areas.length ? `The most supportive: ${list(areas.map((k) => AREA_PLAIN[k]))}.` : 'None of these parts is a free ride, but steady effort pays off in each.'),
    plainDemanding: (areas) =>
      areas.length ? `${cap(list(areas.map((k) => AREA_PLAIN[k])))} ${areas.length > 1 ? 'ask' : 'asks'} more of you, and that is where you grow most.` : 'None of them is especially hard going.',
  },
  stars: {
    title: 'Symbolic stars',
    plainTitle: 'Lucky signs and things to watch',
    count: (good, bad) => `You have ${good} helpful stars and ${bad} to handle with care. Stars add detail; they never outweigh the balance of elements.`,
    void: (hits) => `Void (空亡) falls on your ${list(hits.map((h) => `${h.pillar} pillar (${h.branch})`))}. What that pillar stands for can feel empty or delayed until a year or luck pillar fills it.`,
    noVoid: (byDay) => `No natal pillar falls in the Void (空亡 ${byDay}).`,
    bullet: (o) => `${STAR_INFO[o.zh].en} ${o.zh}, ${o.pillar} pillar (${o.branch}): ${STAR_INFO[o.zh].meaning}`,
    plainGood: (phrases) =>
      phrases.length
        ? `The best signs in your chart point to ${alsoList(phrases, ', plus ')}. They add detail, but they never outweigh the big picture.`
        : 'No helpful sign stands out in your chart, but signs like these only add detail. The big picture counts for more.',
    plainWatch: (phrase) => `One thing to watch: ${phrase}.`,
    plainVoid: (areas) => `${cap(list(areas))} may feel slow or empty for a while, until the right year fills the gap.`,
  },
  interactions: {
    title: 'Combinations and clashes in your chart',
    plainTitle: 'Where life flows and where it rubs',
    intro: 'These show built-in harmony and friction between areas of life.',
    bullet: (o) =>
      `${o.en} ${o.zh}, ${list(o.pillars.map((k) => `${k}`))} pillars: ${o.rel.detail}. ${o.tone === 'harmony' ? 'Cooperation between these areas.' : o.tone === 'tension' ? 'Friction or change between these areas.' : 'Mixed effects.'}`,
    areas: (ks) => list(ks.map((k) => AREA_SHORT[k])),
    plainHarmony: (a, b) => `${cap(a)} pull together nicely.${b ? ` So do ${b}.` : ''}`,
    plainTension: (a, b) => `There is some friction between ${a}, so expect change there and stay flexible.${b ? ` The same goes for ${b}.` : ''}`,
    plainBoth: 'Lean on the easy parts when the rough ones flare up.',
    plainTensionOnly: 'Friction is not bad luck. It is where things move and grow.',
    plainHarmonyOnly: 'Make the most of the parts of your life that work well together.',
  },
  luck: {
    title: 'Ten-year luck',
    plainTitle: 'Your current ten-year chapter',
    run: (forward, year) => `Your luck pillars run ${forward ? 'forwards' : 'backwards'} in ten-year steps from ${year}.`,
    now: (a, b) => `Now, ${a} to ${b}, the luck pillar`,
    next: (a, b) => `Next, ${a} to ${b},`,
    flow: (o) => {
      const rel = o.rels.length ? ` Interactions: ${semi(o.rels.map((r) => `${r.rel.detail} (your ${r.with.join(' and ')} pillar)`))}.` : ''
      return `${o.label} ${o.stem}${o.branch} (${o.sEl} over ${o.bEl}) ${VERDICT_TEXT[o.verdict]}${rel} Themes: ${o.themes.join(' ')}`
    },
    theme: (g, female) => `${god(g)}: ${period(g, female)}`,
    range: (a, b, gz) => `${a} to ${b}${gz ? ` (${gz})` : ''}`,
    best: (ranges) => `Your strongest decades: ${list(ranges)}.`,
    plainThemes: (gods, romance) => {
      const themes = alsoList(gods.map((g) => ROLE_PLAIN[g].theme))
      return romance ? `${themes}, and perhaps romance` : themes
    },
    plainNow: (o) => `From ${o.start} to ${o.end} you are in ${VERDICT_PLAIN[o.verdict].stretch}. It brings ${o.themes}. ${VERDICT_PLAIN[o.verdict].tip}`,
    plainNext: (o) => `${o.first ? 'Your first ten-year stretch' : 'The next stretch'}, from ${o.start}, ${VERDICT_PLAIN[o.verdict].looks}, with ${o.themes}.`,
    plainBest: (ranges) => `Your strongest stretches: ${list(ranges)}.`,
    plainNone: 'No single decade stands out as easy, so steady effort counts most.',
  },
  years: {
    title: 'The years ahead',
    plainTitle: 'The next three years',
    label: (y, t) => `${y}${turn(t)}, the year`,
    plain: (o) => `${o.y}${turn(o.turns)} looks like ${VERDICT_PLAIN[o.verdict].year}. Expect ${o.themes}. ${o.tip}`,
    turns: 'Plans may change direction, so leave some room in them.',
    repeats: 'It repeats the theme of your present ten years, so old matters may come up again.',
    nextGood: (y) => `After these three, your next good year is ${y}.`,
    weighed: 'Each year is read together with the ten-year stretch it falls in: seven parts the year, three parts the stretch.',
  },
  advice: {
    title: 'Practical advice',
    plainTitle: 'Small things that help',
    intro: 'Bring more of your useful elements into daily life, and less of the others.',
    colours: (es) => `Colours: ${semi(es.map((e) => ELEMENT_LIFE[e].colours))}.`,
    directions: (es, g) =>
      `Directions to face or travel: ${list(es.map((e) => ELEMENT_LIFE[e].direction))}${g ? `. Your Ming Gua is ${g.number} ${g.trigram} (${g.group} group): your best direction is ${g.best}` : ''}.`,
    numbers: (es) => `Numbers: ${semi(es.map((e) => ELEMENT_LIFE[e].numbers))}.`,
    habits: (es) => `Habits: ${semi(es.map((e) => ELEMENT_LIFE[e].habits))}.`,
    avoid: (es) => `Go easy on these as main colours: ${semi(es.map((e) => ELEMENT_LIFE[e].colours))}.`,
    people: (es) => `Helpful people: those whose Day Master or birth year element is ${list(es)}.`,
    plainColours: (fav, unfav) => `Colours that suit you: ${fav.map((e) => ELEMENT_LIFE[e].colours).join(', or ')}. Go easy on ${ELEMENT_LIFE[unfav].colours} as your main colours.`,
    plainHabits: (fav) => `Habits that help: ${ELEMENT_LIFE[fav[0]].habits}${fav[1] ? `, plus ${ELEMENT_LIFE[fav[1]].habits}` : ''}.`,
    plainLucky: (fav) => `Lucky directions: ${flatList(fav.map((e) => ELEMENT_LIFE[e].direction))}. Lucky numbers: ${flatList(fav.map((e) => ELEMENT_LIFE[e].numbers))}.`,
  },
  palaces: {
    title: 'Hidden palaces',
    plainTitle: 'Deeper layers',
    intro: 'These secondary pillars add detail to the main chart.',
    bullet: (o) => `${o.en} ${o.zh} ${o.pillar} (${o.naYin}): ${o.meaning}`,
    plainIntro: (phrases) => `A few extra layers add detail to the main reading, such as ${list(phrases)}.`,
    plainGood: (phrases) => `Sources of strength: ${list(phrases)}.`,
    plainCare: (phrases) => `Treat gently: ${list(phrases)}.`,
  },
  strengthNote: STRENGTH_NOTE,
  engineNote: (n) => n,
  headline: (o) => `${o.stem} ${o.element} Day Master, ${o.label.toLowerCase()}, ${o.pattern}. Useful elements: ${list(o.fav)}.`,
  plainHeadline: (n, fav) => `Like ${n.image}, you are ${n.trait}, and life goes best with more ${list(fav.map((e) => ELEMENT_PLAIN[e].short))} in it.`,
}

export const BAZI_WORDS: Record<Lang, BaziWords> = { en: EN, th: TH }
