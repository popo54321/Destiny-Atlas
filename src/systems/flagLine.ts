// How a phrase of an art's texts becomes a flag: its first sentence, with a capital and no full stop.
export function flagText(text: string): string {
  const first = text.split(/; |\. /)[0].trim().replace(/\.$/, '')
  return first.charAt(0).toUpperCase() + first.slice(1)
}
