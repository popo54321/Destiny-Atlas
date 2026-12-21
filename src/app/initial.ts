// The letter in the person's avatar in the header (ROADMAP J17).

/** Thai vowels written before the consonant they follow in speech (เ แ โ ใ ไ). */
const LEADING_VOWEL = /^[\u0E40-\u0E44]$/

/** The letter (or Thai syllable start) shown in the avatar: "Po" gives "P", "เอ" gives "เอ"; empty for no name. */
export function initialOf(name: string): string {
  const text = name.trim()
  if (!text) return ''
  const parts =
    typeof Intl !== 'undefined' && 'Segmenter' in Intl
      ? [...new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(text)].map((s) => s.segment)
      : Array.from(text)
  const first = LEADING_VOWEL.test(parts[0]) && parts[1] ? parts[0] + parts[1] : parts[0]
  return first.toLocaleUpperCase()
}
