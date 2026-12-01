import type { ReactNode } from 'react'

/**
 * The section marker: "01 — Why measure". The number is only passed on the
 * homepage, where sections run in sequence; standalone pages show the words.
 */
export default function Eyebrow({ index, children }: { index?: string; children: ReactNode }) {
  return (
    <p className="eyebrow">
      {index ? `${index} — ` : ''}
      {children}
    </p>
  )
}
