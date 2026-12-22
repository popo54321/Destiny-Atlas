import { describe, expect, it } from 'vitest'
import { addDays, isoOf, type YMD } from '../../core/time/date.ts'
import { AZTEC_GROUPS, AZTEC_SIGNS, aztecDay, aztecReading } from './aztec.ts'

const ymd = (iso: string): YMD => {
  const [year, month, day] = iso.split('-').map(Number)
  return { year, month, day }
}
const name = (d: { number: number; sign: number }) => `${d.number} ${AZTEC_SIGNS[d.sign].name.en}`
/** A date with a given day of the count. */
function dateOf(day: string): YMD {
  let d = ymd('2026-01-01')
  while (name(aztecDay(d)) !== day) d = addDays(d, 1)
  return d
}
const better = (day: string) => {
  const b = aztecReading(dateOf(day)).better
  return b && name(b.day)
}

describe('the Aztec day count', () => {
  it('follows Caso’s match, as Tonalama prints it', () => {
    expect(name(aztecDay(ymd('1990-05-15')))).toBe('3 Cuetzpalin')
    expect(name(aztecDay(ymd('2026-12-22')))).toBe('9 Ocelotl')
    // 13 August 1521 in the old calendar is 23 August in ours.
    expect(name(aztecDay(ymd('1521-08-23')))).toBe('1 Coatl')
  })
  it('has the twenty groups in the order of the count, and their 260 verdicts', () => {
    let sign = 0
    for (const g of AZTEC_GROUPS) {
      expect(g.sign).toBe(sign)
      expect(g.days).toMatch(/^[GPM?-]{13}$/)
      sign = (sign + 13) % 20
    }
    const all = AZTEC_GROUPS.map((g) => g.days).join('')
    const n = (c: string) => all.split(c).length - 1
    expect([n('G'), n('P'), n('M'), n('?'), n('-')]).toEqual([127, 91, 23, 10, 9])
  })
  it('moves the naming to the day the book itself names', () => {
    // Published in Book 4 of the Florentine Codex: the birth day, then the day of the bath.
    const book: [string, string][] = [
      ['1 Acatl', '7 Quiahuitl'], ['4 Atl', '7 Malinalli'], ['5 Itzcuintli', '7 Malinalli'], ['6 Ozomatli', '7 Malinalli'], ['8 Acatl', '10 Cuauhtli'], ['9 Ocelotl', '10 Cuauhtli'],
      ['1 Quiahuitl', '3 Cipactli'], ['4 Ehecatl', '7 Coatl'], ['5 Calli', '7 Coatl'], ['6 Cuetzpalin', '7 Coatl'], ['8 Miquiztli', '10 Tochtli'], ['9 Mazatl', '10 Tochtli'],
      ['1 Malinalli', '3 Ocelotl'], ['4 Cuauhtli', '7 Tecpatl'], ['6 Itzcuintli', '7 Ozomatli'], ['11 Cuauhtli', '13 Ollin'], ['12 Cozcacuauhtli', '13 Ollin'], ['1 Calli', '3 Coatl'], ['1 Atl', '3 Ozomatli'],
    ]
    for (const [born, bathed] of book) expect(`${born} > ${better(born)}`).toBe(`${born} > ${bathed}`)
  })
  it('gives a lucky day no better one, and says so where a group has none left', () => {
    expect(aztecReading(dateOf('1 Cipactli'))).toMatchObject({ luck: 'good', better: null })
    expect(aztecReading(dateOf('1 Ocelotl'))).toMatchObject({ luck: 'wait', better: null })
    const r = aztecReading(ymd('2026-12-22'))
    expect([r.luck, isoOf(r.better!.date)]).toEqual(['wait', '2026-12-23'])
  })
  it('leaves out death, illness, theft, sorcery and readings by sex', () => {
    for (const { says } of AZTEC_GROUPS) {
      expect(says.en).not.toMatch(/\b(death|dies?|dead|ill|illness|sick|thie\w*|steal|sorcer\w*|witch\w*|slaves?|women|woman|drunk\w*)\b/i)
      expect(says.th).not.toMatch(/ตาย|ป่วย|โรค|ขโมย|เวทมนตร์|ทาส|ผู้หญิง|เมา|[A-Za-z]/)
    }
  })
})
