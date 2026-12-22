import { describe, expect, it } from 'vitest'
import { BIRTH_DAYS, readName } from './check.ts'
import { FIRST_NAMES, NICKNAMES, ROOTS } from './firstNames.ts'
import { cleanSurname, findNames, lettersLeft, NO_CHOICE, wishPlace, WISHES, withSurname, wordsOf, type Length } from './finder.ts'

// Names of kings, queens and other royals, and names still tied to one famous person (politicians, a singer).
const KEPT_OUT =
  'ภูมิพล สิริกิติ์ สิรินธร วชิราลงกรณ์ วชิราวุธ จุฬาภรณ์ จุฬาลงกรณ์ อุบลรัตน์ โสมสวลี ศรีรัศมิ์ สุทิดา สุธิดา พัชรกิติยาภา ทีปังกร สิริวัณณวรี กัลยาณี กัลยาณิวัฒนา อานันท์ อานันทมหิดล อาภากร รังสิต ดำรง จักรพงษ์ มหิดล รพี อาทิตยา อทิตยาทร สุริโยทัย นเรศวร สว่างวัฒนา มงกุฎ ประชาธิปก ทักษิณ ยิ่งลักษณ์ แพทองธาร ประยุทธ์ อนุทิน พิธา ธนาธร เศรษฐา อภิสิทธิ์ ปรีดี เปรม ชวน บรรหาร ลลิษา ภูริทัต สุดารัตน์ ศรีนครินทร์ สังวาลย์ สินีนาฏ สิริภา สิริภาจุฑาภรณ์ เสาวภา รำไพพรรณี สุวัทนา เพชรรัตน เพชรรัตน์ พลอยไพลิน จักรี ตากสิน นวมินทร์ อดุลยเดช'.split(' ')

describe('the names', () => {
  it('has more than 300 first names and 50 nicknames, each once', () => {
    expect(FIRST_NAMES.length).toBeGreaterThan(300)
    expect(NICKNAMES.length).toBeGreaterThan(50)
    for (const list of [FIRST_NAMES, NICKNAMES]) expect(new Set(list.map((n) => n.name)).size).toBe(list.length)
  })

  it('gives every name a reading in both scripts, a meaning in both languages and words with a meaning', () => {
    for (const n of [...FIRST_NAMES, ...NICKNAMES]) {
      expect(n.name, n.name).toMatch(/^[ก-๎]+$/)
      expect(n.reading.th, n.name).toMatch(/^[ก-๎]+(-[ก-๎]+)*$/)
      expect(n.reading.en, n.name).toMatch(/^[a-z]+(-[a-z]+)*$/)
      expect(n.reading.en.split('-').length, n.name).toBe(n.reading.th.split('-').length)
      expect(n.meaning.en && n.meaning.th, n.name).toBeTruthy()
      expect(n.meaning.en, n.name).not.toMatch(/[ก-๙]/)
      expect(n.meaning.th, n.name).not.toMatch(/[A-Za-z]/)
    }
    for (const n of FIRST_NAMES) for (const w of n.words) expect(ROOTS[w], `${n.name}: ${w}`).toBeDefined()
    const used = new Set(FIRST_NAMES.flatMap((n) => n.words))
    expect(Object.keys(ROOTS).filter((r) => !used.has(r))).toEqual([])
  })

  it('never praises the colour of someone’s skin', () => {
    for (const n of [...FIRST_NAMES, ...NICKNAMES]) {
      expect(n.meaning.en, n.name).not.toMatch(/\bskin\b|\bfair\b|complexion/)
      expect(n.meaning.th, n.name).not.toContain('ผิว')
    }
  })

  it('leaves out royal names and names tied to one famous person', () => {
    expect([...FIRST_NAMES, ...NICKNAMES].filter((n) => KEPT_OUT.includes(n.name)).map((n) => n.name)).toEqual([])
  })
})

describe('findNames', () => {
  it('puts names more usual among grandparents lower for a baby, and never hides them', () => {
    const at = (baby: boolean) => findNames(7, { ...NO_CHOICE, baby }).map((f) => f.entry)
    const [forBaby, forGrown] = [at(true), at(false)]
    expect(forBaby.slice(0, 40).filter((e) => e.older)).toEqual([])
    expect(forBaby.length).toBe(forGrown.length)
    expect(forBaby.findIndex((e) => e.name === 'สมพร')).toBeGreaterThan(forGrown.findIndex((e) => e.name === 'สมพร'))
    expect(FIRST_NAMES.filter((e) => e.older).length).toBe(63)
  })

  it('never offers a name with a bad-luck letter, and has names for everyone', () => {
    for (const birth of BIRTH_DAYS) {
      for (const usual of ['a', 'f', 'm'] as const) {
        const found = findNames(birth, { ...NO_CHOICE, usual })
        expect(found.length, `${birth} ${usual}`).toBeGreaterThan(45)
        for (const f of found) expect(readName(f.entry.name, birth)!.badGiven).toEqual([])
      }
      expect(findNames(birth, { ...NO_CHOICE, kind: 'nick' }).length, `${birth} nick`).toBeGreaterThan(5)
    }
  })

  it('puts names whose first letter and meaning suit the wish first, on every birth day', () => {
    for (const birth of BIRTH_DAYS)
      for (const wish of WISHES) {
        const found = findNames(birth, { ...NO_CHOICE, wish })
        const [top] = found
        // Two wishes have no name to start: the letters ฎ to ณ start only names with a vowel, which
        // is bad luck on Monday, or with a letter from ด to น, which is bad luck on Thursday.
        if ((birth === 2 && wish === 'honour') || (birth === 5 && wish === 'support')) {
          expect(found.some((f) => f.letterFits)).toBe(false)
          expect(top.meaningFits).toBe(true)
          continue
        }
        expect(top.letterFits, `${birth} ${wish}`).toBe(true)
        if (wish !== 'any') expect(top.read.first!.place).toBe(wishPlace(wish))
      }
    // Born on Friday (6), luck and money: ศรี holds the letters จ to ญ.
    expect('จฉชซฌญ').toContain(findNames(6, { ...NO_CHOICE, wish: 'money' })[0].read.first!.ch)
  })

  it('keeps to the letter, the length and who it is for', () => {
    const found = findNames(6, { ...NO_CHOICE, letter: 'ก', length: 2, usual: 'f' })
    expect(found.length).toBeGreaterThan(0)
    for (const { entry, read } of found) {
      expect(read.first!.ch).toBe('ก')
      expect(entry.syllables).toBe(2)
      expect(entry.usual).not.toBe('m')
    }
    expect(findNames(6, { ...NO_CHOICE, length: 4 as Length }).every((f) => f.entry.syllables >= 4)).toBe(true)
  })

  it('offers only letters that lead to a name, whatever letter is chosen now', () => {
    for (const birth of BIRTH_DAYS)
      for (const letter of lettersLeft(birth, { ...NO_CHOICE, letter: 'ก' })) expect(findNames(birth, { ...NO_CHOICE, letter }).length, `${birth} ${letter}`).toBeGreaterThan(0)
  })

  it('adds the surname to the totals, and a bad-luck letter in it hides nothing', () => {
    const alone = findNames(6, NO_CHOICE)
    const both = findNames(6, { ...NO_CHOICE, surname: ' ใจดี (x) ' })
    expect(both.length).toBe(alone.length)
    expect(both[0].read.surname!.text).toBe('ใจดี')
    // ยอดรัก holds ย and ร, the bad-luck letters of Friday.
    const hard = findNames(6, { ...NO_CHOICE, surname: 'ยอดรัก' })
    expect(hard.length).toBe(alone.length)
    expect(hard[0].read.bad).toEqual(['ย', 'ร'])
  })
})

describe('the small helpers', () => {
  it('cleans a surname and leaves it off a nickname', () => {
    expect(cleanSurname('  ณ  อยุธยา! ')).toBe('ณ อยุธยา')
    expect(withSurname('กมล', { kind: 'first', surname: 'ใจดี' })).toBe('กมล ใจดี')
    expect(withSurname('ฟ้า', { kind: 'nick', surname: 'ใจดี' })).toBe('ฟ้า')
  })
  it('gives the words of a name made of two, and none for a single word', () => {
    expect(wordsOf(FIRST_NAMES.find((n) => n.name === 'กิตติพงศ์')!).map((w) => w.word)).toEqual(['กิตติ', 'พงศ์'])
    expect(wordsOf(FIRST_NAMES.find((n) => n.name === 'กมล')!)).toEqual([])
  })
})
