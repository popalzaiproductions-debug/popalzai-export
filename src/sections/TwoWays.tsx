import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import Eyebrow from '../components/Eyebrow'

/**
 * The three lines of the business, given equal weight straight after the
 * hero: uniforms for teams, clothing production for brands, and merch. Every
 * line restates something said elsewhere on the site — keep them in step.
 */
const ways = [
  {
    kicker: 'For teams',
    title: 'Uniforms',
    body:
      'For hotels, restaurants, offices, clinics, construction crews and event teams — made to measure or in standard sizes, from one new hire to 10,000+ pieces.',
    points: [
      'Hospitality, corporate, medical, industrial',
      'Made to measure or S–XXL',
      'No minimum order',
      'Resident tailors with Popalzai On-Site',
    ],
    primary: { to: '/uniform-suppliers-uae', label: 'Uniform supply' },
    secondary: { to: '/on-site', label: 'Popalzai On-Site' },
  },
  {
    kicker: 'For brands',
    title: 'Clothing production',
    body:
      'From one sample to a 10,000-piece run, for independent labels, retailers and first-time founders. Small runs made in the UAE; bulk through our partner factories overseas.',
    points: [
      'Start without a tech pack',
      'No minimum order',
      'Private label and bulk runs',
      'Your design stays yours',
    ],
    primary: { to: '/clothing-manufacturer-uae', label: 'Manufacturing' },
    secondary: { to: '/sample-maker', label: 'Try the sample maker' },
  },
  {
    kicker: 'For companies & events',
    title: 'Merch & printing',
    body:
      'Branded tees, hoodies, totes and caps for teams, launches and events — logos embroidered or printed, delivered across the UAE.',
    points: [
      'Embroidery, screen and DTF print',
      'Event and corporate merch',
      'No minimum, up to 10,000+',
      'A sample to approve first',
    ],
    primary: { to: '/merchandise-printing-dubai', label: 'Merch & printing' },
    secondary: { to: '/inquiry', label: 'Start a project' },
  },
]

export default function TwoWays() {
  return (
    <section aria-label="What we make">
      <div className="container" style={{ paddingBlock: 'clamp(3.5rem, 7vw, 5rem)' }}>
        <Reveal>
          <Eyebrow>Three ways to work with us</Eyebrow>
        </Reveal>
        <div className="grid md:grid-cols-2 xl:grid-cols-3" style={{ borderTop: '1px solid var(--black)', borderLeft: '1px solid var(--black)' }}>
          {ways.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.08} style={{ height: '100%' }}>
              <article
                className="flex flex-col"
                style={{
                  height: '100%',
                  gap: '1.25rem',
                  padding: 'clamp(1.75rem, 3vw, 2.5rem)',
                  background: i === 1 ? '#fafaf7' : 'var(--card)',
                  borderRight: '1px solid var(--black)',
                  borderBottom: '1px solid var(--black)',
                }}
              >
                <span className="spec" style={{ color: 'var(--accent)' }}>{w.kicker}</span>
                <h2 className="display" style={{ fontSize: 'clamp(2.25rem, 3.6vw, 3.25rem)', lineHeight: 0.92 }}>
                  {w.title}
                </h2>
                <p className="prose-body" style={{ fontSize: '1.0625rem', maxWidth: '44ch' }}>{w.body}</p>
                <ul style={{ listStyle: 'none', flex: '1 1 auto', borderTop: '1px solid var(--rule)' }}>
                  {w.points.map(pt => (
                    <li
                      key={pt}
                      className="flex"
                      style={{ gap: '0.75rem', paddingBlock: '0.75rem', borderBottom: '1px solid var(--rule)', fontSize: '1rem' }}
                    >
                      <span aria-hidden="true" className="mono" style={{ color: 'var(--accent)' }}>—</span>
                      {pt}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap" style={{ gap: '0.75rem', marginTop: '0.5rem' }}>
                  <Link to={w.primary.to} className="btn">
                    {w.primary.label}
                    <span className="arrow" aria-hidden="true">→</span>
                  </Link>
                  <Link to={w.secondary.to} className="btn btn-outline">{w.secondary.label}</Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
