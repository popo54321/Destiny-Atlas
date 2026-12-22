// Whether the box about ดวงไทย (ThaiDiffers.tsx) has been closed.
import { useState } from 'react'
import { KEYS, read, write } from '../../core/store/index.ts'

export function useThaiDiffers() {
  const [seen, setSeen] = useState(() => read(KEYS.vedicVsThai) !== null)
  return {
    seen,
    close: () => {
      write(KEYS.vedicVsThai, 'seen')
      setSeen(true)
    },
  }
}
