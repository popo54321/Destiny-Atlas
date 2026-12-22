// What a search result and a shared link show (ROADMAP J96): Thai, complete and the same everywhere.
import { describe, expect, it } from 'vitest'
import html from '../../index.html?raw'

const SITE = 'https://popo54321.github.io/Destiny-Atlas/'
const meta = (name: string) => html.match(new RegExp(`<meta (?:name|property)="${name}" content="([^"]*)" />`))?.[1]
const title = html.match(/<title>(.*)<\/title>/)![1]

describe('the page’s own description', () => {
  it('is in Thai, with the words people type', () => {
    expect(html).toContain('<html lang="th">')
    for (const word of ['ดูดวงฟรี', 'ดูดวงวันนี้', 'สีมงคล', 'หาฤกษ์', 'ปาจื่อ', 'ซาจู']) expect(meta('description')).toContain(word)
    expect(title).toMatch(/^Holy Moo .*ดูดวง/)
    // Longer ones are cut off in the list of results.
    expect(meta('description')!.length).toBeLessThanOrEqual(160)
  })
  it('says the same in a chat, with full addresses, which a chat app needs', () => {
    expect(meta('og:title')).toBe(title)
    expect(meta('og:description')).toBe(meta('description'))
    expect(meta('og:url')).toBe(SITE)
    expect(html).toContain(`<link rel="canonical" href="${SITE}" />`)
    expect(meta('og:image')).toBe(`${SITE}icons/icon-512.png`)
  })
})
