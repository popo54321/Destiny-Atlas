// The first letter of a text up or down, for words that move between the start and the middle of a sentence.

export const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1)
export const lowerFirst = (s: string): string => s.charAt(0).toLowerCase() + s.slice(1)
