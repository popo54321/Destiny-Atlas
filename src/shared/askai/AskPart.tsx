// A part inside a card that someone may ask about on its own, with its own "Ask AI" at the end.
import type { ReactNode } from 'react'
import { AskAi } from './AskAi.tsx'

export function AskPart({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="ask-part" data-ask>
      {children}
      <AskAi title={title} />
    </div>
  )
}
