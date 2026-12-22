// The Lucky names and numbers page's working (ROADMAP J6 and J27).
import { describe, expect, it } from 'vitest'
import { THAI_PAIR_TH, THAI_TOTAL_TH } from '../../arts/numerology/thaiTexts.th.ts'
import { THAI_TOTAL } from '../../arts/numerology/thaiTexts.ts'
import { BIRTH_DAYS, compare, digitRoot, goodDigits, goodEndings, grade, kalakiniDigit, lettersByPlace, readBank, readFeel, readHouse, readName, readPhone, readPlate } from './check.ts'
import { FEEL } from './oneDigit.ts'
import { NUMBER_WORDS } from '../../shared/numbers/words.ts'
import { NAMES_WORDS } from '../../pages/names/words.ts'

describe('the birth day’s letters and digits', () => {
  it('gives the bad-luck digit of each birth day as Thairath lists it', () => {
    // Sunday 6, Monday 1, Tuesday 2, Wednesday 3, Wednesday night 5, Thursday 7, Friday 8, Saturday 4.
    expect(BIRTH_DAYS.map(kalakiniDigit)).toEqual([6, 1, 2, 3, 5, 7, 8, 4])
  })
  it('gives Sunday’s helpful digits: power 3, luck 4, support 8', () => {
    expect(goodDigits(1)).toEqual([3, 4, 8])
  })
  it('gives the bad-luck letters each naming list gives', () => {
    const bad = (d: Parameters<typeof lettersByPlace>[0]) => lettersByPlace(d).find((r) => r.place === 'กาลกิณี')!.letters.join('')
    expect(bad(1)).toBe('ศษสหฬฮ') // Sunday
    expect(bad(3)).toBe('กขฃคฅฆง') // Tuesday
    expect(bad(8)).toBe('บปผฝพฟภม') // Wednesday night
    expect(bad(5)).toBe('ดตถทธน') // Thursday
    expect(bad(6)).toBe('ยรลว') // Friday
    expect(bad(7)).toBe('ฎฏฐฑฒณ') // Saturday
  })
  it('adds digits down to one', () => {
    expect(digitRoot(46)).toBe(1)
    expect(digitRoot(9)).toBe(9)
    expect(digitRoot(99)).toBe(9)
  })
})

describe('a name', () => {
  it('finds the bad-luck letters for the birth day, each once', () => {
    const r = readName('สมศักดิ์ ศรีสุข', 1)! // Sunday: ศ ษ ส ห ฬ ฮ
    expect(r.bad).toEqual(['ส', 'ศ'])
  })
  it('counts the vowels as the Sun’s letters, so Monday-born names avoid them', () => {
    expect(readName('สมชาย', 2)!.bad).toEqual(['า'])
    expect(readName('สมชย', 2)!.bad).toEqual([])
    expect(readName('มานี', 2)!.bad).toEqual(['า', 'ี'])
  })
  it('takes the first consonant, past a leading vowel', () => {
    const r = readName('เกศ', 4)!
    expect(r.first?.ch).toBe('ก')
    expect(r.letters.map((l) => l.ch)).toEqual(['เ', 'ก', 'ศ'])
  })
  it('leaves tone marks out of the letters but keeps the name’s number', () => {
    const r = readName('น้ำ', 1)!
    expect(r.letters.map((l) => l.ch)).toEqual(['น', 'ำ'])
    expect(r.number?.total).toBe(5 + 2 + 1)
  })
  it('gives nothing for a name with no Thai letter', () => {
    expect(readName('Somchai', 1)).toBeNull()
  })
})

describe('the three numbers of a name (J27)', () => {
  it('leaves the title out of every sum, typed with or without a space', () => {
    for (const t of ['นาย สมชาย ใจดี', 'นายสมชาย ใจดี', 'ด.ช. สมชาย ใจดี', 'เด็กชายสมชาย ใจดี', 'Mr. สมชาย ใจดี', 'คุณ สมชาย ใจดี']) {
      const r = readName(t, 6)!
      expect([r.given.total, r.surname?.total, r.number!.total], t).toEqual([23, 20, 43])
      expect(r.title, t).not.toBe('')
    }
    expect(readName('นางสาวกมล ใจดี', 6)!.given.text).toBe('กมล')
  })
  it('does not take a title out of a name that only starts like one', () => {
    for (const t of ['คุณากร', 'นายิกา', 'นางเยาว์ ใจดี', 'นายก']) expect(readName(t, 6)!.title, t).toBe('')
  })
  it('gives no surname when one name is typed', () => {
    expect(readName('สมชาย', 6)!.surname).toBeNull()
  })
  it('works อายตนะ 6 as published', () => {
    // thaibabyname.com's own examples: ปิยปราชญ์ = 90 → 9 and วัจนะประสิทธิ์ = 126 → 9.
    expect(readFeel('ปิยปราชญ์')).toMatchObject({ sum: 90, digit: 9 })
    expect(readFeel('วัจนะประสิทธิ์')).toMatchObject({ sum: 126, digit: 9 })
    // Three results published on theluckyname.com, as the audit report lists them.
    expect([readFeel('กชกมล').digit, readFeel('ศรัณยพงศ์').digit, readFeel('สุวโรจน์').digit]).toEqual([6, 9, 3])
  })
  it('says what the other school gives when it counts every vowel', () => {
    // แ is not among the eight vowels thaibabyname.com counts: 15 + 21 = 36 → 9, with แ 42 → 6.
    expect(readFeel('แกส')).toMatchObject({ digit: 9, allVowels: 6 })
    expect(readFeel('กมล').allVowels).toBeNull()
  })
  it('likes 1, 2, 6, 7, 8 and 9, as Sanook says', () => {
    expect([1, 2, 3, 4, 5, 6, 7, 8, 9].filter((n) => FEEL.en[n].v === 'good')).toEqual([1, 2, 6, 7, 8, 9])
  })
  it('does not fail a Monday name for ◌ั alone', () => {
    const r = readName('ธันว', 2)!
    expect([r.bad, r.soft, r.grade === 'bad']).toEqual([[], true, false])
  })
  it('takes a bad-luck letter in the surname more lightly than one in the first name', () => {
    expect(readName('สมชาย ใจดี', 6)!.grade).toBe('bad')
    expect(readName('พิพัฒน์ ศรีสุข', 6)!).toMatchObject({ badGiven: [], bad: ['ร'], grade: 'mixed' })
    expect(readName('พิพัฒน์', 6)!.grade).toBe('good')
  })
})

describe('a phone number', () => {
  it('adds every digit and reads six pairs of the last seven', () => {
    const r = readPhone('081-234-5678', null)!
    expect(r.total).toBe(44)
    expect(r.pairs.map((p) => p.pair)).toEqual(['23', '34', '45', '56', '67', '78'])
    expect(r.counts.good + r.counts.mixed + r.counts.bad).toBe(6)
    expect(r.kalakini).toBeNull()
  })
  it('reads +66, 0066, a bare 66, spaces, dashes and Thai digits as the same number', () => {
    for (const t of ['0814656545', '081 465 6545', '081-465-6545', '+66 81 465 6545', '+66 (0)81-465-6545', '0066 81 465 6545', '66814656545', '๐๘๑-๔๖๕-๖๕๔๕'])
      expect(readPhone(t, 6), t).toMatchObject({ digits: '0814656545', total: 44 })
    expect(readPhone('+66 2 123 4567', null)!.digits).toBe('021234567')
    expect(readPhone('0661234567', null)!.digits).toBe('0661234567')
  })
  it('does not count the bad-luck digit in the network prefix, and says where it is', () => {
    // Friday: 8. Everyone born on a Friday used to fail with any 08 number.
    expect(readPhone('0814656545', 6)!).toMatchObject({ kalakini: { digit: 8, where: 'prefix' }, grade: 'good' })
    expect(readPhone('0958456545', 6)!.kalakini!.where).toBe('middle')
    expect(readPhone('0954656548', 6)!.kalakini!.where).toBe('last')
    expect(readPhone('0899999999', 1)!.kalakini!.where).toBeNull()
  })
  it('weighs the pairs above the total', () => {
    // Six good pairs and a weak total (43) used to read "weak on most checks".
    expect(readPhone('0651654565', null)!).toMatchObject({ total: 43, counts: { good: 6, mixed: 0, bad: 0 }, grade: 'mixed', weak: { part: 'total' } })
  })
  it('suggests endings that pass every check with the first digits kept', () => {
    for (const d of BIRTH_DAYS) {
      const ends = goodEndings('0651234567', d)
      expect(ends.length, String(d)).toBeGreaterThan(2)
      for (const e of ends) {
        expect(e).not.toContain(String(kalakiniDigit(d)))
        expect(goodDigits(d).some((g) => e.includes(String(g)))).toBe(true)
      }
    }
    for (const e of goodEndings('0954651234', 6)) expect(readPhone('095465' + e, 6)!.grade, e).toBe('good')
    // A number whose first digits spoil most endings still gets a full list.
    expect(goodEndings('0871370818', 6)).toHaveLength(5)
  })
})

describe('a car plate', () => {
  it('adds only the digits after the letters, as Wongnai does', () => {
    expect(readPlate('4กข 5900', null)!.digitTotal).toBe(14) // Wongnai's own example
    const r = readPlate('1กข 4567', 3)! // Tuesday: ก ข ค ฆ ง, digit 2
    expect(r.digitTotal).toBe(22)
    expect(r.total).toBe(26) // Wongnai's own example: 1 + ก 1 + ข 2 + 22
    expect(r.badLetters).toEqual(['ก', 'ข'])
  })
  it('leaves the province out wherever it is typed, and reads spaced letters and Thai digits', () => {
    for (const t of ['1กข 4567 กรุงเทพมหานคร', '1กข กรุงเทพมหานคร 4567', '1 ก ข 4567', '๑กข-๔๕๖๗', '1กข4567 กทม']) expect(readPlate(t, null)!, t).toMatchObject({ digitTotal: 22, total: 26 })
  })
  it('finds the pairs Wongnai keeps off a car', () => {
    expect(readPlate('กข 1335', null)!.carPairs.map((p) => p.pair)).toEqual(['13', '35'])
    expect(readPlate('4กข 5900', null)!.carPairs).toEqual([{ pair: '00', why: 'repairs' }])
  })
})

describe('a house and a bank account', () => {
  it('adds a house number down to one digit, as both sources do', () => {
    expect(readHouse('583/56', null)!.digit).toBe(9) // Wongnai's example
    expect(readHouse('123/4', null)!.digit).toBe(1) // Sanook's example
    expect(readHouse('๑๒๒/๑๙', null)!.digit).toBe(6)
    expect(readHouse('-', null)).toBeNull()
  })
  it('adds an account number down to one digit', () => {
    expect(readBank('123-4-56789-0')!.digit).toBe(9) // MuCraft's example
    expect(readBank('12')).toBeNull()
  })
})

describe('one grade from several checks', () => {
  it('is weak only when the weak ones weigh more than half', () => {
    expect(grade([['good', 1], ['good', 1]])).toBe('good')
    expect(grade([['good', 1], ['bad', 1]])).toBe('mixed')
    expect(grade([['bad', 2], ['good', 1]])).toBe('bad')
    expect(grade([['good', 2], ['mixed', 1]])).toBe('good')
  })
})

describe('several side by side', () => {
  it('puts the best first, drops repeats and names what it cannot read', () => {
    const { rows, unread } = compare('phone', '0651654565\n081 465 6545\nhello\n0837137071\n081 465 6545', 6)
    expect(rows.map((r) => r.text)).toEqual(['081 465 6545', '0651654565', '0837137071'])
    expect(unread).toEqual(['hello'])
  })
  it('compares names for a birth day, plates and houses', () => {
    expect(compare('name', 'สมชาย\nพิพัฒน์', 6).rows.map((r) => r.text)).toEqual(['พิพัฒน์', 'สมชาย'])
    expect(compare('plate', 'กข 1234\n9กด 9999', 6).rows[0].text).toBe('9กด 9999')
    expect(compare('house', '7, 122/19', null).rows.map((r) => r.text)).toEqual(['122/19', '7'])
  })
  it('takes ten at most', () => {
    expect(compare('house', Array.from({ length: 15 }, (_, i) => String(i + 1)).join('\n'), null).rows).toHaveLength(10)
  })
})

describe('real-looking numbers, worked by hand', () => {
  // The digit sums were added by hand; the grades follow the rules above.
  it.each([
    ['081 465 6545', 44], ['065 165 4565', 43], ['089 456 5924', 52], ['092 639 5146', 45], ['061 234 5678', 42],
    ['098 765 4321', 45], ['+66 86 111 2233', 27], ['0066 91 555 9999', 61], ['080 000 0000', 8], ['๐๙๕ ๓๒๔ ๑๕๔๖', 39],
  ])('phone %s totals %i', (n, total) => expect(readPhone(n, 1)!.total).toBe(total))
  it.each([
    ['1กข 4567', 22, 26], ['4กข 5900', 14, 21], ['กข 1234', 10, 13], ['9กด 9999', 36, 47], ['ศว 1212', 6, 19], ['ศศ 5959', 28, 42], ['3ขค 88 เชียงใหม่', 16, 25],
  ])('plate %s totals %i and %i', (n, digits, all) => expect(readPlate(n, 1)!).toMatchObject({ digitTotal: digits, total: all }))
  it.each([
    ['สมชาย ใจดี', 23, 20], ['นายพิพัฒน์ ใจดี', 41, 20], ['มิลิน ถิ่นไทใจดี', 24, 41], ['ปิยปราชญ์ วัจนะประสิทธิ์', 36, 64], ['กมล รักไทย', 12, 27],
  ])('name %s: %i and %i', (n, given, surname) => expect(readName(n, 1)!).toMatchObject({ given: { total: given }, surname: { total: surname } }))
  it.each([['99/9', 9], ['122/19', 6], ['1205', 8], ['88/4', 2]])('house %s comes to %i', (n, digit) => expect(readHouse(n, 1)!.digit).toBe(digit))
})

describe('the words', () => {
  it('has every total and pair meaning in Thai', () => {
    for (let i = 1; i <= 100; i++) expect(THAI_TOTAL_TH[i]).toBeDefined()
    expect(NUMBER_WORDS.th.pair).toBe(THAI_PAIR_TH)
  })
  it('grades every total the same in both languages, and 32 ends well as Sanook says', () => {
    for (let i = 1; i <= 100; i++) expect(THAI_TOTAL_TH[i].v, String(i)).toBe(THAI_TOTAL[i].v)
    // มักต้นร้ายปลายดี: a hard start and a good end. Both texts had it the other way round.
    expect(THAI_TOTAL[32].text).toMatch(/^hard start, better finish/)
    expect(THAI_TOTAL_TH[32].text).toMatch(/^ช่วงแรกลำบาก ช่วงหลังดีขึ้น/)
    // The entries Sanook opens with "not good" are all weak.
    for (const n of [35, 37, 48, 49, 58, 61, 62, 66, 68, 70, 71, 73, 76, 77, 78, 80, 81, 83, 84, 94]) expect(THAI_TOTAL[n].v, String(n)).toBe('bad')
  })
  it('names every birth day and place in both languages', () => {
    for (const lang of ['en', 'th'] as const) {
      const w = NAMES_WORDS[lang]
      for (const d of BIRTH_DAYS) expect(NUMBER_WORDS[lang].day[d]).toBeTruthy()
      for (const r of lettersByPlace(1)) expect(w.place[r.place].name && w.place[r.place].means).toBeTruthy()
    }
  })
  it('says "an 8" and "a 6"', () => {
    expect(NUMBER_WORDS.en.digitLast(8, 'Friday')).toContain('an 8')
    expect(NUMBER_WORDS.en.digitLast(6, 'Sunday')).toContain('a 6')
  })
})
