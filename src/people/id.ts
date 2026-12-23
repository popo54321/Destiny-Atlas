/** An id for a new person, vow or diary entry. */
export const newId = (): string => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4)
