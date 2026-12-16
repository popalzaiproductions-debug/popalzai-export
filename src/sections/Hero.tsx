import { Link } from 'react-router-dom'
import { PatternDraft } from '../components/PatternDraft'
import { glance } from '../data/site'

export default function Hero() {
  return (
    <>
      <section>
        <div className="container" style={{ paddingBlock: 'clamp(3rem, 6vw, 4.5rem) clamp(2.5rem, 5vw, 3.5rem)' }}>
          <div className="flex flex-wrap items-stretch" style={{ gap: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
            <div className="flex flex-col justify-between" style={{ flex: '1 1 520px', minWidth: 0, gap: '2.5rem' }}>
              <div>
                <p
                  className="rise rise-1 spec"
                  style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', fontSize: '0.75rem', letterSpacing: '0.12em' }}
                >
                  <span
                    aria-hidden="true"
                    style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent)', display: 'inline-block' }}
                  />
                  Cut to the person, not the chart.
                </p>

                {/* The headline says what we do and where, for people and for search.
                    The brand line it replaced now sits in the eyebrow above. */}
                <h1 className="rise rise-2 display-xl hero-h1" style={{ marginTop: '1.75rem' }}>
                  Uniforms and clothing production in Dubai, all in{' '}
                  <span
                    style={{
                      textDecoration: 'underline',
                      textDecorationColor: 'var(--accent)',
                      textDecorationThickness: '0.065em',
                      textUnderlineOffset: '0.08em',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    one place
                  </span>
                  .
                </h1>

                <p className="rise rise-3 prose-body lead" style={{ marginTop: '2rem', maxWidth: '46ch' }}>
                  Made-to-measure uniforms for teams and clothing lines for brands, with no minimum
                  order. Drafted, sampled and produced in the UAE — from one piece to runs of 10,000+
                  with our partner factories.
                </p>
              </div>

              <div className="rise rise-4 flex flex-wrap gap-3">
                <Link to="/inquiry" className="btn">
                  Start a project
                  <span className="arrow" aria-hidden="true">→</span>
                </Link>
                <Link to="/sample-maker" className="btn btn-outline">Try the sample maker</Link>
              </div>
            </div>

            <div className="rise rise-3 frame grid-paper flex flex-col" style={{ flex: '1 1 440px', minWidth: 0 }}>
              <div className="frame-bar" style={{ borderBottom: '1px solid var(--black)' }}>
                <span>Pattern 0417 · Front bodice</span>
                <span style={{ color: 'var(--accent)' }}>Size: yours</span>
              </div>
              <div className="flex items-center justify-center" style={{ flex: '1 1 auto', padding: '1.25rem 1.5rem' }}>
                <PatternDraft />
              </div>
              <div className="frame-bar" style={{ borderTop: '1px solid var(--black)' }}>
                <span>26 measurements</span>
                <span>No minimum</span>
                <span>Archived for life</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* At a glance */}
      <section aria-label="At a glance" style={{ borderTop: '1px solid var(--black)', borderBottom: '1px solid var(--black)' }}>
        <div className="container">
          <dl className="glance">
            {glance.map(g => (
              <div key={g.label}>
                <dt className="spec">{g.label}</dt>
                <dd className="display">{g.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  )
}
