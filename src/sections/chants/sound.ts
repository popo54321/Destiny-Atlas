// How a Pali chant written in Thai letters sounds, in English letters: "นะโม" is "na-mo". Chants
// write out every vowel, so the reading follows fixed rules and is worked out here, not stored.
// The same spelling as the prayers of Your birthday (th, ph and kh are t, p and k with a puff of
// air). Chinese and Indian words don't follow the rules; those chants carry their own `sound`.

const FIRST: Record<string, string> = {
  ก: 'k', ข: 'kh', ค: 'kh', ฆ: 'kh', ง: 'ng', จ: 'j', ฉ: 'ch', ช: 'ch', ฌ: 'ch', ญ: 'y', ฏ: 't', ฐ: 'th', ฑ: 'th', ฒ: 'th', ณ: 'n', ต: 't', ถ: 'th',
  ท: 'th', ธ: 'th', น: 'n', ป: 'p', ผ: 'ph', พ: 'ph', ภ: 'ph', ม: 'm', ย: 'y', ร: 'r', ล: 'l', ว: 'w', ส: 's', ห: 'h', ฬ: 'l', อ: '',
}
const LAST: Record<string, string> = {
  ก: 'k', ข: 'k', ค: 'k', ฆ: 'k', จ: 't', ฉ: 't', ช: 't', ฌ: 't', ฏ: 't', ฐ: 't', ฑ: 't', ฒ: 't', ต: 't', ถ: 't', ท: 't', ธ: 't', ส: 't',
  ญ: 'n', ณ: 'n', น: 'n', ร: 'n', ล: 'n', ฬ: 'n', ป: 'p', ผ: 'p', พ: 'p', ภ: 'p', ง: 'ng', ม: 'm', ย: 'i', ว: 'o', ห: '',
}
const AFTER: Record<string, string> = { 'ะ': 'a', 'า': 'a', 'ิ': 'i', 'ี': 'i', 'ึ': 'ue', 'ุ': 'u', 'ู': 'u', 'ั': 'a' }
const BEFORE: Record<string, string> = { 'เ': 'e', 'โ': 'o', 'แ': 'ae', 'ไ': 'ai' }

/** Words read another way than they are written, or not written out in full. */
const SPECIAL: Record<string, string> = {
  พรัหมัง: 'phram-mang',
  พรัหมะ: 'phram-ma',
  ยมมะราชาโน: 'yom-ma-ra-cha-no',
  ท้าวเวสสุวรรณโณ: 'thao-wet-su-wan-no',
  ท้าวเวสสุวัณโณ: 'thao-wet-su-wan-no',
  มหาลาโภ: 'ma-ha-la-pho',
  อนีฆา: 'a-ni-kha',
  ตวัง: 'ta-wang',
}

function word(w: string): string {
  if (SPECIAL[w]) return SPECIAL[w]
  // ต๎วา is said ตะวา quickly; เนย in the monks' titles is said close to ไน.
  const s = w.replace(/([ตส])๎/g, '$1$1ะ').replace(/เนยโย/g, 'ไนโย')
  const out: string[] = []
  let i = 0
  while (i < s.length) {
    const pre = BEFORE[s[i]]
    if (pre) i++
    let start = FIRST[s[i]]
    if (start === undefined) return w
    i++
    let vowel = pre
    if (!pre) {
      if ('รลว'.includes(s[i] ?? '-') && AFTER[s[i + 1]]) start += FIRST[s[i++]]
      vowel = AFTER[s[i]]
      if (!vowel) return w
      i++
    } else if (s[i] === 'ะ') i++
    let end = ''
    if (LAST[s[i]] !== undefined && !AFTER[s[i + 1]]) end = LAST[s[i++]]
    // "เจยยะ": the closing ย after e is said "ey".
    out.push(start + vowel + (vowel === 'e' && end === 'i' ? 'y' : end))
  }
  return out.join('-')
}

/** The sound of a chant in English letters, with the same line breaks. */
export const chantSound = (text: string): string =>
  text
    .split('\n')
    .map((l) => l.split(' ').map(word).join(' '))
    .join('\n')
