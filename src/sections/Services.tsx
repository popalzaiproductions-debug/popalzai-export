import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import Eyebrow from '../components/Eyebrow'
import { services } from '../data/site'
import { leadTag, type HeadingLevel } from '../components/Heading'

type Props = {
  /** Show only the first N offerings, with a link through to the full page. */
  limit?: number
  level?: HeadingLevel
  /** Section number, on the homepage only. */
  index?: string
}

export default function Services({ limit, level = 2, index }: Props) {
  const H = leadTag(level)
  const shown = limit ? services.slice(0, limit) : services
  // The standalone page lists every feature; the homepage keeps to one spec line.
  const detailed = level === 1
  const CardH = level === 1 ? 'h2' : 'h3'

  return (
    <section id="services" style={{ borderTop: level === 1 ? undefined : '1px solid var(--black)' }}>
      <div className="container" style={{ paddingBlock: 'clamp(4.5rem, 8vw, 6rem)' }}>
        <div className="flex flex-wrap justify-between items-end" style={{ gap: '1.5rem 3rem' }}>
          <Reveal>
            {level === 1 ? null : <Eyebrow index={index}>Services</Eyebrow>}
            <H className={level === 1 ? 'display-page' : 'display-l'} style={{ maxWidth: '18ch' }}>
              {level === 1 && <><Eyebrow as="span">Services · Uniform &amp; clothing production in Dubai and the UAE</Eyebrow>{' '}</>}
              What we make, and how we make it available.
            </H>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="prose-body" style={{ fontSize: '1rem', maxWidth: '42ch' }}>
              From a single replacement garment to a 10,000-piece run, we take work of any scale —
              without minimums, and without compromising the fit at either end.
            </p>
          </Reveal>
        </div>

        <div
          className="grid md:grid-cols-2 lg:grid-cols-3"
          style={{ marginTop: '3rem', borderTop: '1px solid var(--black)', borderLeft: '1px solid var(--black)' }}
        >
          {shown.map((s, i) => (
            <Reveal key={s.num} delay={(i % 3) * 0.06}>
              <article
                className="flex flex-col"
                style={{
                  background: 'var(--card)',
                  padding: '1.75rem',
                  height: '100%',
                  gap: '0.875rem',
                  borderRight: '1px solid var(--black)',
                  borderBottom: '1px solid var(--black)',
                }}
              >
                <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--accent)' }}>{s.num}</span>
                <CardH className="card-title" style={{ fontSize: '1.625rem' }}>{s.title}</CardH>
                <p className="prose-body" style={{ fontSize: '1rem', flex: '1 1 auto' }}>{s.description}</p>
                {detailed && (
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', listStyle: 'none', margin: '0.25rem 0 0.5rem' }}>
                    {s.features.map(f => (
                      <li key={f} className="mono" style={{ fontSize: '0.75rem', color: 'var(--ink-70)', display: 'flex', gap: '0.625rem' }}>
                        <span aria-hidden="true" style={{ color: 'var(--accent)' }}>—</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                )}
                <span className="spec">{s.tag}</span>
              </article>
            </Reveal>
          ))}
        </div>

        {limit && (
          <Reveal delay={0.1}>
            <div className="mt-12">
              <Link to="/services" className="link-underline">
                All {services.length} services →
              </Link>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
