// The ten-year periods of a life as cards to tap, used by the Chinese and the Korean reading.
// Every card is on the screen at once, youngest first, wrapping onto new rows on a phone (Po,
// 22 December 2026: a strip that showed only three made people ask where the other years were).
// Tapping a card opens its years below, and the page moves down to them.
import type { ReactNode } from 'react'

interface Props {
  count: number
  /** The period running now, or -1. */
  now: number
  nowLabel: string
  picked: number | null
  onPick: (i: number | null) => void
  /** What tapping does, for a mouse or a screen reader. */
  hint: string
  /** A card's own class, such as its good-or-hard colour. */
  tone: (i: number) => string
  /** What a card says. Only spans inside: each card is a button. */
  children: (i: number) => ReactNode
}

export default function PeriodCards({ count, now, nowLabel, picked, onPick, hint, tone, children }: Props) {
  return (
    <div className="periods">
      {Array.from({ length: count }, (_, i) => (
        <button
          type="button"
          key={i}
          data-ask-as="line"
          className={`period ${tone(i)}${i === now ? ' now' : ''}${i === picked ? ' selected' : ''}`}
          aria-pressed={i === picked}
          title={hint}
          onClick={() => onPick(i === picked ? null : i)}
        >
          {i === now && <span className="now-tag">{nowLabel}</span>}
          {children(i)}
        </button>
      ))}
    </div>
  )
}
