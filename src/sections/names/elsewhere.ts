// What Japan and China make of some numbers, and how a typed number meets a note (J106,
// docs/world-2026/sections/numbers-colours.md). A note is something to know: it never touches the Thai
// grade, the score or what to change. Peoples beyond the first six stand in ./world/.
import { toArabic } from '../../arts/numerology/thaiNumbers.ts'
import type { Both } from '../content.types.ts'
import { readPlate } from './check.ts'
import type { NumberElsewhere } from './elsewhereTypes.ts'

const b = (en: string, th: string): Both => ({ en, th })

export const OTHER_NUMBERS: readonly NumberElsewhere[] = [
  {
    id: 'japan-42-49',
    origins: ['japanese'],
    numbers: '42 · 49',
    text: b('In Japan, car plates ending in 42 or 49 aren’t given out unless the owner asks, because the numbers sound like unhappy words. Outside Japan it doesn’t matter.', 'ที่ญี่ปุ่น ทะเบียนรถที่ลงท้ายด้วย 42 หรือ 49 จะไม่ออกให้ถ้าเจ้าของไม่ได้ขอ เพราะเสียงคล้ายคำไม่ดี อยู่นอกญี่ปุ่นไม่ต้องกังวล'),
    match: { plateEnd: ['42', '49'] },
    sources: [{ title: 'ナンバープレート下2桁に「42や49」が発行されないって本当？', by: 'くるまのニュース', url: 'https://kuruma-news.jp/post/716315' }],
  },
  {
    id: 'china-520-1314',
    origins: ['chinese'],
    numbers: '520 · 1314',
    text: b('In Chinese, 520 sounds like “I love you” and 1314 like “for a whole lifetime”. Couples send them in messages.', 'ในภาษาจีน 520 ออกเสียงคล้าย “ฉันรักเธอ” และ 1314 คล้าย “ตลอดชีวิต” คู่รักจึงชอบส่งในข้อความ'),
    match: { plate: ['520', '1314'], phoneEnd: ['520', '1314'] },
    sources: [
      { title: 'Explainer: Chinese Numbers That Speak Romance', by: 'That’s', url: 'https://www.thatsmags.com/gba/post/38639/explainer-chinese-numbers-that-speak-romance' },
      { title: 'Chinese numbers', by: 'CLI, Guilin', url: 'https://studycli.org/learn-chinese/chinese-numbers' },
    ],
  },
]

/** Whether a number as typed is one an entry speaks of. A bank account never is. */
export function meets(kind: 'phone' | 'plate' | 'house' | 'bank', typed: string, m: NumberElsewhere['match']): boolean {
  if (!m || kind === 'bank') return false
  const text = toArabic(typed)
  if (kind === 'house') return !!m.house && text.split('/').some((side) => m.house!.includes(side.trim()))
  if (kind === 'phone') {
    const digits = text.replace(/\D/g, '')
    return digits.length >= 9 && !!m.phoneEnd?.some((e) => digits.endsWith(e))
  }
  // The digits after the letters, as the checker reads them: 13 in 1กก 13.
  const tail = readPlate(typed, null)?.tail ?? ''
  return !!m.plate?.includes(tail) || (tail.length >= 2 && !!m.plateEnd?.some((e) => tail.endsWith(e)))
}

/**
 * The one note for a typed number: a chosen or followed people's (`near`) first, else the first of the rest. Null
 * when none speaks of it.
 */
export function noteFor(kind: 'phone' | 'plate' | 'house' | 'bank', typed: string, near: readonly NumberElsewhere[], rest: readonly NumberElsewhere[]): NumberElsewhere | null {
  const hit = (x: NumberElsewhere) => meets(kind, typed, x.match)
  return near.find(hit) ?? rest.find((x) => !x.onlyNear && hit(x)) ?? null
}
