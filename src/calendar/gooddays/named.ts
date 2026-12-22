// A day read for one of two people (ROADMAP J38). The arts write their reasons to the reader
// ("clashes with your birth day"); with two people on the page that would not say whose, so the
// reasons, hours and notes are turned to name the person. Works on the arts' finished text, English
// and Thai, plain words and terms alike. named.test.ts runs every art and purpose through it.
import type { Lang, Tr } from '../../i18n/lang.ts'
import type { ArtDay } from './types.ts'
import { TERM } from './term.ts'

/** Stands in for the name while the text is worked on, so a name that holds "you" is left alone. */
const N = '\uE000'

/** Phrases where the plain swap would read badly, or where "you" means anyone. */
const EN_FIRST: [RegExp, string][] = [
  [/\bif you can choose\b/g, 'if there is a choice'],
  [/\bthe hours you can use\b/g, 'the daytime hours'],
  [/\bdecide what you want today\b/g, 'decide what to do today'],
  [/\bunless your doctor\b/g, 'unless the doctor'],
  [/\bguard your money\b/g, 'guard money'],
  [/\bwatch your things\b/g, 'watch belongings'],
  [/\bwhat you start\b/g, 'what is started'],
  [/\banything important of your own\b/g, `anything important of ${N}'s own`],
  [/\bYou are in your three\b/g, `${N} is in the three`],
  [/\bfeels like your own\b/g, `feels like ${N}'s own`],
  [/\bAll your\b/g, `All of ${N}'s`],
  [/\byou are\b/gi, `${N} is`],
  [/\byou were\b/gi, `${N} was`],
  [/\byou have\b/gi, `${N} has`],
]
const TH_FIRST: [RegExp, string][] = [[/ช่วงที่คุณใช้ได้/g, 'ช่วงที่ใช้ได้']]

/** After the name has come once: "their" and "them", so a line does not repeat it over and over. */
function english(s: string): string {
  let t = s
  for (const [re, to] of EN_FIRST) t = t.replace(re, to)
  let named = false
  return t.replace(/\uE000|\byours\b|\byourself\b|\byour\b|\byou\b/gi, (m) => {
    if (m === N) {
      named = true
      return N
    }
    const first = !named
    named = true
    const w = m.toLowerCase()
    if (w === 'you') return first ? N : 'them'
    if (w === 'yours') return first ? `${N}'s` : 'theirs'
    if (w === 'yourself') return first ? N : 'themselves'
    return first ? `${N}'s` : 'their'
  })
}

/** "คุณ" as "you", not inside words such as ขอบคุณ, คุณธรรม or คุณภาพ. */
const YOU_TH = /(?<!ขอบ|พระ|บุญ)คุณ(?!ธรรม|ภาพ|สมบัติ|ค่า|ประโยชน์)/g

/** Thai names stand between spaces, except beside a bracket, a comma or the end of the line. */
function thai(s: string): string {
  let t = s
  for (const [re, to] of TH_FIRST) t = t.replace(re, to)
  return t
    .replace(YOU_TH, ` ${N} `)
    .replace(/ *\uE000 */g, ` ${N} `)
    .replace(/([(“"]) \uE000/g, `$1${N}`)
    .replace(/\uE000 (?=[),:;.”"])/g, N)
    .trim()
}

/** One line of a reading, told about `name` rather than to the reader. */
export function nameIn(s: string, name: string, lang: Lang): string {
  const turn = lang === 'th' ? thai : english
  return s.split(TERM).map(turn).join(TERM).replaceAll(N, () => name)
}

/** One art's day told about `name`: its reasons, warnings, best time and every hour. */
export function nameDay(a: ArtDay, name: string, lang: Lang): ArtDay {
  const say = (s: string) => nameIn(s, name, lang)
  const tr = (x: Tr): Tr => ({ ...x, en: nameIn(x.en, name, 'en'), ...(x.th && { th: nameIn(x.th, name, 'th') }) })
  return {
    ...a,
    reasons: a.reasons.map(say),
    warnings: a.warnings.map(say),
    ...(a.bans && { bans: a.bans.map(say) }),
    ...(a.best && { best: say(a.best) }),
    ...(a.slotsNote && { slotsNote: say(a.slotsNote) }),
    ...(a.slots && { slots: a.slots.map((x) => ({ ...x, label: say(x.label), ...(x.note && { note: say(x.note) }), ...(x.use && { use: tr(x.use) }) })) }),
  }
}

/** Whether a line speaks to the reader about their own chart, so it would need a name. */
export const isPersonal = (s: string, lang: Lang): boolean => (lang === 'th' ? thai(s) : english(s)).includes(N)
