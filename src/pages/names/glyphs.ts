/** A vowel or sign written above or below a letter, drawn on a dotted circle so it does not float alone. */
export const glyph = (ch: string) => (/[ัิ-ฺ็-๎]/.test(ch) ? `◌${ch}` : ch)

export const glyphs = (chs: readonly string[]) => chs.map(glyph).join(' ')
