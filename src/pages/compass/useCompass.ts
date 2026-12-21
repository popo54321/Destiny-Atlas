// The compass page's hold on the phone's compass: `start` (call it from a tap), the status, and
// the latest heading, smoothed so the needle doesn't shake. The page redraws at most once a frame.
import { useCallback, useEffect, useRef, useState } from 'react'
import { smoothHeading } from '../../sections/compass/heading.ts'
import { startCompass, type CompassFix, type CompassStatus, type CompassWindow } from '../../sections/compass/sensor.ts'

export type CompassState = 'idle' | CompassStatus

export interface Compass {
  status: CompassState
  /** Degrees clockwise from north that the top of the phone points, or null before a reading. */
  heading: number | null
  flat: boolean
  calibrate: boolean
  start: () => void
  stop: () => void
}

export function useCompass(win?: CompassWindow): Compass {
  const [status, setStatus] = useState<CompassState>('idle')
  const [fix, setFix] = useState<CompassFix | null>(null)
  const stopRef = useRef<(() => void) | null>(null)
  const last = useRef<number | null>(null)
  const pending = useRef<CompassFix | null>(null)
  const frame = useRef<number | null>(null)

  const stop = useCallback(() => {
    stopRef.current?.()
    stopRef.current = null
    if (frame.current !== null && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(frame.current)
    frame.current = null
  }, [])

  const start = useCallback(() => {
    stop()
    last.current = null
    setFix(null)
    stopRef.current = startCompass({
      win,
      onStatus: setStatus,
      onFix: (f) => {
        last.current = smoothHeading(last.current, f.heading)
        pending.current = { ...f, heading: last.current }
        if (typeof requestAnimationFrame !== 'function') {
          setFix(pending.current)
          return
        }
        if (frame.current !== null) return
        frame.current = requestAnimationFrame(() => {
          frame.current = null
          setFix(pending.current)
        })
      },
    })
  }, [stop, win])

  useEffect(() => stop, [stop])

  return { status, heading: fix?.heading ?? null, flat: fix?.flat ?? true, calibrate: fix?.calibrate ?? false, start, stop }
}
