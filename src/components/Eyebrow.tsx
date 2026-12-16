import type { ReactNode } from 'react'

/**
 * The section marker: "01 — Why measure". The number is only passed on the
 * homepage, where sections run in sequence; standalone pages show the words.
 *
 * `as="span"` puts the marker inside a page's <h1> as a kicker, so the heading
 * search engines read says what the page is about ("FAQ · Uniforms & clothing
 * production in the UAE") while the big display line keeps its voice. It looks
 * the same either way — see `.site :is(h1, h2) > .eyebrow` in site.css.
 */
export default function Eyebrow({
  index,
  as: Tag = 'p',
  children,
}: {
  index?: string
  as?: 'p' | 'span'
  children: ReactNode
}) {
  return (
    <Tag className="eyebrow">
      {index ? `${index} — ` : ''}
      {children}
    </Tag>
  )
}
