// A page's own culture filter as state. It starts on the choice of what to see, and starts again
// when that choice changes while the page is open, so the page never keeps the old tradition.
import { useState } from 'react'
import { startFilter, useLens, type CultureFilter, type Lens } from './lens.ts'

export function useCultureFilter<T extends string>(options: readonly T[]): [CultureFilter<T>, (f: CultureFilter<T>) => void] {
  const { lens } = useLens()
  const [picked, setPicked] = useState<{ lens: Lens; filter: CultureFilter<T> } | null>(null)
  const filter = picked && picked.lens === lens ? picked.filter : startFilter(options, lens)
  return [filter, (f) => setPicked({ lens, filter: f })]
}
