// A page's own culture filter as state. It starts on the choice of what to see, and starts again
// when that choice or the followed peoples change while the page is open, so the page never keeps the old tradition.
import { useState } from 'react'
import { useFollowed } from './customs.ts'
import { startFilter, useLens, type CultureFilter, type Lens } from './lens.ts'

export function useCultureFilter<T extends string>(options: readonly T[]): [CultureFilter<T>, (f: CultureFilter<T>) => void] {
  const { lens } = useLens()
  const followed = useFollowed()
  const [picked, setPicked] = useState<{ lens: Lens; followed: readonly string[]; filter: CultureFilter<T> } | null>(null)
  const filter = picked && picked.lens === lens && picked.followed === followed ? picked.filter : startFilter(options, lens)
  return [filter, (f) => setPicked({ lens, followed, filter: f })]
}
