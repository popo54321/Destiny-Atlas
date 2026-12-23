import { describe, expect, it } from 'vitest'
import { PRIVACY_NOTE } from './privacyNote.ts'
import { PROFILE_WORDS } from './profileWords.ts'

const texts = import.meta.glob<string>('../**/*.{ts,tsx}', { query: '?raw', import: 'default', eager: true })

describe('the privacy note', () => {
  it('stands at the foot of Birth details; welcome.test.tsx holds it to the birth time', () => {
    for (const l of ['en', 'th'] as const) expect(PROFILE_WORDS[l].storageNote).toContain(PRIVACY_NOTE[l])
  })
  it('is not outdone anywhere: the town search does send the town, so nothing may say that nothing is ever sent', () => {
    const more = Object.entries(texts)
      .filter(([f]) => !/\.test\.tsx?$|changelog\.ts$/.test(f))
      .flatMap(([f, text]) => (text.match(/nothing (?:is|ever|leaves)[^.']*(?:sent|device)|ไม่ส่งข้อมูลไปไหน|ข้อมูลทั้งหมด[^']*ไม่ได้ส่งไปไหน/gi) ?? []).map((m) => `${f}: ${m}`))
    expect(more).toEqual([])
  })
})
