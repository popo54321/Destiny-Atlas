// The chants (ROADMAP J35): shapes, sources, links to real places, the sounds, and no text kept twice.
import { describe, expect, it } from 'vitest'
import { DAY_BUDDHAS, itipisoColumn, type BirthDay } from '../birth/birthday.ts'
import { PLACES } from '../pray/data.ts'
import { CHANTS, LINKED_CHANTS, chantById, chantsForPlace } from './data.ts'
import { NAMO } from './everyday.ts'
import { OTHER_CHANTS, OTHER_VOWS } from './others.ts'
import WORLD from './world.ts'
import { GANESHA_LINE, LAKSHMI_LINE, UMA_LINE } from './lines.ts'
import { chantSound } from './sound.ts'
import { CHANT_GROUPS } from './types.ts'

const THAI = /[฀-๿]/
/** Text with the spaces and closing marks taken out, to compare chants that break lines differently. */
const bare = (t: string) => t.replace(/[\sฯ]/g, '')
const FILES = import.meta.glob<string>(['../pray/*.ts', '../birth/*.ts', '../../pages/**/*.{ts,tsx}', '!../../**/*.test.*'], { query: '?raw', import: 'default', eager: true })

function pairs(v: unknown, out: { en: string; th: string }[] = []): { en: string; th: string }[] {
  if (Array.isArray(v)) for (const x of v) pairs(x, out)
  else if (v && typeof v === 'object') {
    const o = v as Record<string, unknown>
    if (typeof o.en === 'string' && 'th' in o) out.push(o as { en: string; th: string })
    for (const x of Object.values(o)) pairs(x, out)
  }
  return out
}

describe('the chants', () => {
  it('have an id of their own, a group, sources that can be opened, and everything in both languages', () => {
    expect(new Set(CHANTS.map((c) => c.id)).size).toBe(CHANTS.length)
    for (const c of CHANTS) {
      expect(c.id).toMatch(/^[a-z0-9-]+$/)
      expect(CHANT_GROUPS).toContain(c.group)
      expect(c.sources.length, c.id).toBeGreaterThan(0)
      for (const s of c.sources) expect(s.url, c.id).toMatch(/^https:\/\//)
      for (const p of pairs(c)) {
        expect(p.en.trim(), c.id).toBeTruthy()
        expect(p.th, `${c.id}: ${p.en}`).toMatch(THAI)
        expect(p.th, c.id).not.toMatch(/[A-Za-z]|—|ๆ[ก-๙]/)
      }
    }
    for (const g of CHANT_GROUPS) expect(CHANTS.some((c) => c.group === g), g).toBe(true)
  })

  it('holds the ones Thai people use most', () => {
    for (const id of ['namo', 'itipiso', 'chinabanchon', 'pahung', 'metta', 'wessuwan', 'ganesha', 'lakshmi', 'guanyin', 'rahu']) expect(chantById(id), id).toBeTruthy()
    expect(chantById('pahung')!.parts.filter((p) => p.title?.en.startsWith('Verse'))).toHaveLength(8)
    expect(chantById('chinabanchon')!.parts.filter((p) => p.title?.en.startsWith('Verse'))).toHaveLength(15)
  })

  it('writes the words in Thai letters and sounds every one of them out in English letters', () => {
    for (const c of CHANTS)
      for (const p of c.parts) {
        expect(p.text, c.id).toMatch(/^[฀-๿ \n]+$/)
        const sound = p.sound ?? chantSound(p.text)
        expect(sound, c.id).not.toMatch(THAI)
        expect(sound.split('\n'), c.id).toHaveLength(p.text.split('\n').length)
      }
  })

  it('reads the letters as Your birthday’s prayers do', () => {
    expect(chantSound('นะโม ตัสสะ')).toBe('na-mo tat-sa')
    expect(chantSound('สุต๎วา')).toBe('sut-ta-wa')
    expect(chantSound('วิญญูหีติ อาหุเนยโย พรัหมัง')).toBe('win-yu-hi-ti a-hu-nai-yo phram-mang')
    for (const d of Object.values(DAY_BUDDHAS)) {
      expect(chantSound(d.full.text), d.name.en).toBe(d.full.sound)
      expect(chantSound(d.short.text), d.name.en).toBe(d.short.sound.replaceAll(' · ', ' '))
    }
  })

  it('gives the same praise of the Buddha as the daily columns are read from', () => {
    const cols = ([2, 3, 4, 7, 5, 8, 6, 1] as BirthDay[]).map((d) => itipisoColumn(d).split(' '))
    const woven = Array.from({ length: 56 }, (_, i) => cols[i % 8][Math.floor(i / 8)]).join('')
    // The column text spells ปุริสะธัมมะ with ธ; the pages of the full chant print ท (ปุริสะทัมมะ), as Pali purisadamma.
    expect(bare(chantById('itipiso')!.parts[0].text)).toBe(woven.replace('ปุริสะธัมมะ', 'ปุริสะทัมมะ'))
  })
})

describe('the prayers and vows of other peoples (J106)', () => {
  const chants = [...OTHER_CHANTS, ...WORLD.chants]
  const vows = [...OTHER_VOWS, ...WORLD.vows]
  it('says whose each prayer is and who may say it, in Thai letters with a sound, and never starts with the Namo', () => {
    expect(chants.length).toBeGreaterThanOrEqual(7)
    for (const c of chants) {
      expect(c.group, c.id).toBe('world')
      expect(c.origins?.length, c.id).toBeGreaterThan(0)
      expect(c.welcome?.en, c.id).toMatch(/^Yes\./)
      expect(c.namo, c.id).toBe(false)
      for (const p of c.parts) {
        expect(p.text, c.id).toMatch(/^[฀-๿ \n]+$/)
        const sound = p.sound ?? chantSound(p.text)
        expect(sound, c.id).not.toMatch(THAI)
        expect(sound.split('\n'), c.id).toHaveLength(p.text.split('\n').length)
      }
    }
    expect(chantById('navkar')).toBeTruthy()
  })
  it('has sources, both languages and no English letters in the Thai', () => {
    const all = [...chants, ...vows]
    expect(new Set(all.map((x) => x.id)).size).toBe(all.length)
    for (const x of all) {
      for (const s of x.sources) expect(s.url, x.id).toMatch(/^https:\/\//)
      for (const p of pairs(x)) {
        expect(p.en.trim(), x.id).toBeTruthy()
        expect(p.th, x.id).toMatch(THAI)
        expect(p.th, x.id).not.toMatch(/[A-Za-z]|—|ๆ[ก-๙]/)
      }
    }
  })
  it('promises nothing and frightens nobody', () => {
    for (const p of [...chants, ...vows].flatMap((x) => pairs(x))) {
      expect(p.en).not.toMatch(/bad luck|punish|curse|die\b|death|illness|sick|\bsins?\b|will come true/i)
      expect(p.th).not.toMatch(/โชคร้าย|ลงโทษ|สาปแช่ง|ความตาย|เสียชีวิต|ป่วย|โรค|บาป|เคราะห์/)
    }
  })
  it('points only at places in Places to pray', () => {
    const ids = PLACES.map((p) => p.id)
    for (const v of vows) if (v.place) expect(ids, v.id).toContain(v.place)
  })
})

describe('no chant is stored twice', () => {
  it('keeps the words out of the other pages and sections', () => {
    expect(Object.keys(FILES).length).toBeGreaterThan(40)
    for (const line of [NAMO.text, GANESHA_LINE.text, LAKSHMI_LINE.text, UMA_LINE.text])
      for (const [file, text] of Object.entries(FILES)) expect(bare(text).includes(bare(line)), `${file}: ${line}`).toBe(false)
  })
  it('repeats no chant inside the list', () => {
    const texts = CHANTS.flatMap((c) => c.parts.map((p) => bare(p.text)))
    expect(new Set(texts).size).toBe(texts.length)
  })
})

describe('chants and places', () => {
  it('points only at places in Places to pray', () => {
    const ids = PLACES.map((p) => p.id)
    for (const c of [...CHANTS, ...LINKED_CHANTS]) for (const id of c.places) expect(ids, `${c.id}: ${id}`).toContain(id)
  })
  const at = (id: string) => chantsForPlace(PLACES.find((p) => p.id === id)!)
  it('gives a place its own chant, a Thai temple the everyday ones, and other places none', () => {
    expect(at('wat-chulamani').chants.map((c) => c.id)).toEqual(['wessuwan'])
    expect(at('wat-khaek-silom').chants.map((c) => c.id)).toEqual(['ganesha', 'uma'])
    expect(at('ai-khai-wat-chedi')).toMatchObject({ chants: [], linked: [{ id: 'ai-khai' }] })
    expect(at('wat-pho').chants.map((c) => c.id)).toEqual(['namo', 'itipiso'])
    expect(at('naritasan-shinshoji').chants).toEqual([])
  })
})
