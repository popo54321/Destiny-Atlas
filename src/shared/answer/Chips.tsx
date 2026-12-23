import type { ReactNode } from 'react'

/** Buttons to choose one from. The row around them, with its class and its name for a screen reader, is the page's own. `big`: full buttons, for the parts of a page. */
export function Chips<T extends string | number | boolean | null>({ options, value, onChange, big }: { options: readonly { id: T; label: ReactNode }[]; value: T | null; onChange: (id: T) => void; big?: boolean }) {
  return options.map((o) => (
    <button key={String(o.id)} type="button" className={big ? `btn${o.id === value ? '' : ' secondary'}` : `person-chip${o.id === value ? ' active' : ''}`} aria-pressed={o.id === value} onClick={() => onChange(o.id)}>
      {o.label}
    </button>
  ))
}
