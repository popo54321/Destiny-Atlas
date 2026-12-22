// Po's rule (22 December 2026, docs/world-expansion.md): the app has nothing from Christianity,
// Judaism, Islam or the faiths that grew from them. This reads the text of every section and page
// file, without comments, for the words that give such content away. The history of an art, in
// src/arts/, is not read: a book title there is a fact about the art.
import { describe, expect, it } from 'vitest'

const EN = /\b(christ\w*|jesus|church(es)?|cathedrals?|bible|biblical|gospels?|saints?|st\.? (nicholas|john|christopher|george|brigid)|angels?|the devil|satan|popes?|bishops?|virgin mary|miriam|fatima|hamsa|muslims?|islam\w*|mosques?|qur.?an\w*|koran|allah|muhammad|prophets?|hadith|jew(s|ish)?|judaism|talmud|torah|kabbalah|hebrew|rabbis?|synagogues?|judas|last supper|easter|halloween|valentine\w*|christmas|candlemas|all (souls|saints)|god bless you|ramadan|eid|passover|hanukkah|baha.?i)\b/gi
const TH = /คริสต์(?!ศตวรรษ|ศักราช)|คริสต์มาส|เยซู|นักบุญ|ไบเบิล|พระสันตะปาปา|บาทหลวง|ขอพระเจ้าคุ้มครอง|มุสลิม|อิสลาม|มัสยิด|กุรอาน|อัลลอฮ์|นบี|ชาวยิว|ฮีบรู|ทัลมุด|ยูดาส|ฮัมซา|อีสเตอร์|วาเลนไทน์|ฮาโลวีน|ซานตา/g

/** Where a word may stay, and why. */
const KEPT: Record<string, string[]> = {
  // Samhain says which day it is the older feast behind; the other two are ids of days taken out.
  'festivals/western.ts': ['halloween', 'ฮาโลวีน'],
  'festivals/sources.ts': ['halloween'],
  'festivals/data.ts': ['halloween', 'candlemas', 'christmas', 'easter', 'valentine'],
  // The dream's id, which never changes, and its search words: นางฟ้า is “angel” in English.
  'dreams/more/things.ts': ['angel', 'angels'],
  'dreams/near.ts': ['angels'],
  // Titles of pages the app cites.
  'signs/animals.ts': ['halloween'],
  'pray/sources.ts': ['วาเลนไทน์'],
}

const FILES = import.meta.glob<string>(['./**/*.{ts,tsx}', '../pages/**/*.{ts,tsx}', '!../**/*.{test,fixture}.*'], { query: '?raw', import: 'default', eager: true })

describe('no Abrahamic religions', () => {
  it('has none of their words in a section or a page', () => {
    expect(Object.keys(FILES).length).toBeGreaterThan(100)
    const found: string[] = []
    for (const [path, source] of Object.entries(FILES)) {
      const name = path.replace(/^\.\/|^\.\.\/pages\//, '')
      const text = source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|\s)\/\/.*$/gm, '')
      for (const m of [...text.matchAll(EN), ...text.matchAll(TH)]) if (!KEPT[name]?.includes(m[0].toLowerCase())) found.push(`${name}: ${m[0]}`)
    }
    expect(found).toEqual([])
  })
})
