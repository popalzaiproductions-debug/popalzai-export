import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import Eyebrow from '../components/Eyebrow'

/**
 * The two halves of the business, given equal weight straight after the hero:
 * uniforms for teams, and clothing production for brands. Every line restates
 * something said elsewhere on the site — keep them in step.
 */
const ways = [
  {
    kicker: 'For teams',
    title: 'Uniforms',
    body:
      'Made-to-measure uniforms for hotels, construction crews, barbershops and event teams. Every person measured, every pattern archived, every garment altered free for life.',
    points: [
      '26 measurements per person',
      'No minimum order',
      'New hires added in two weeks',
      'Resident tailors with Popalzai On-Site',
    ],
    primary: { to: '/services', label: 'Uniform services' },
    secondary: { to: '/on-site', label: 'Popalzai On-Site' },
  },
  {
    kicker: 'For brands',
    title: 'Clothing production',
    body:
      'From one sample to a production run, for independent labels and first-time founders. Specification, sample, fitting and production — under one roof in the UAE.',
    points: [
      'Start without a tech pack',
      'Pattern drafting and sampling',
      'Fitting on real bodies, not a size chart',
      'Your design stays yours',
    ],
    primary: { to: '/produce', label: 'How production works' },
    secondary: { to: '/sample-maker', label: 'Try the sample maker' },
  },
]

export default function TwoWays() {
  return (
    <section aria-label="What we make">
      <div className="container" style={{ paddingBlock: 'clamp(3.5rem, 7vw, 5rem)' }}>
        <Reveal>
          <Eyebrow>Two ways to work with us</Eyebrow>
        </Reveal>
        <div className="grid md:grid-cols-2" style={{ borderTop: '1px solid var(--black)', borderLeft: '1px solid var(--black)' }}>
          {ways.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.08} style={{ height: '100%' }}>
              <article
                className="flex flex-col"
                style={{
                  height: '100%',
                  gap: '1.25rem',
                  padding: 'clamp(1.75rem, 3vw, 2.5rem)',
                  background: i === 0 ? 'var(--card)' : '#fafaf7',
                  borderRight: '1px solid var(--black)',
                  borderBottom: '1px solid var(--black)',
                }}
              >
                <span className="spec" style={{ color: 'var(--accent)' }}>{w.kicker}</span>
                <h2 className="display" style={{ fontSize: 'clamp(2.5rem, 4.4vw, 3.75rem)', lineHeight: 0.92 }}>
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
