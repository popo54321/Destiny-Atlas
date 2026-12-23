import { useEffect, useState } from 'react'
import type { NativeUpdateState } from './androidUpdate.ts'
import { isNative } from './native.ts'

/** How the Android app's own update stands. Nothing on the web. */
export function useNativeUpdate(): { state: NativeUpdateState; percent: number } {
  const [v, setV] = useState<{ state: NativeUpdateState; percent: number }>({ state: 'none', percent: 0 })
  useEffect(() => {
    if (!isNative()) return
    let off = () => {}
    let gone = false
    void import('./androidUpdate.ts').then((m) => {
      if (gone) return
      const read = () => {
        const { state, progress } = m.nativeUpdateState()
        setV({ state, percent: progress ? Math.round((100 * progress.done) / progress.total) : 0 })
      }
      read()
      off = m.onNativeUpdate(read)
    })
    return () => {
      gone = true
      off()
    }
  }, [])
  return v
}
