// What a page remembers of its "rest of the world" folds (WorldFold.tsx, J100).
import { useState } from 'react'

/** Which folds a person has opened or closed on this visit to the page. */
export type Folds = [Readonly<Record<string, boolean>>, (id: string, open: boolean) => void]
export function useFolds(): Folds {
  const [folds, setFolds] = useState<Readonly<Record<string, boolean>>>({})
  return [folds, (id, open) => setFolds((f) => (!!f[id] === open && id in f ? f : { ...f, [id]: open }))]
}
