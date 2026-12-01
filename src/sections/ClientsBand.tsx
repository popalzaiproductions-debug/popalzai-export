import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { clients, CLIENT_LINE } from '../data/site'

/** Homepage proof line: the headline count and every client, by name. */
export default function ClientsBand() {
  return (
    <section aria-label="Clients">
      <div className="container" style={{ paddingBlock: '4rem' }}>
        <Reveal>
          <div className="flex flex-wrap justify-between items-end" style={{ gap: '1rem 2.5rem' }}>
            <h2 className="display" style={{ fontSize: 'clamp(2rem, 3.4vw, 2.5rem)', lineHeight: 1 }}>
              {CLIENT_LINE.lead} <span style={{ color: 'var(--accent)' }}>{CLIENT_LINE.close}</span>
            </h2>
            <p className="prose-body" style={{ fontSize: '1rem', maxWidth: '40ch' }}>
              Hotels, construction crews, barbershops, event companies and independent labels across
              the Emirates.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <ul
            className="client-strip flex flex-wrap"
            style={{
              listStyle: 'none',
              marginTop: '1.5rem',
              gap: '0 2.5rem',
              fontFamily: 'var(--sans)',
              fontStretch: '85%',
              fontWeight: 600,
              fontSize: 'clamp(1.125rem, 1.6vw, 1.375rem)',
              letterSpacing: '-0.01em',
            }}
          >
            {clients.map(c => (
              <li key={c.name}>
                <Link to="/work" style={{ textDecoration: 'none', color: 'inherit' }}>
                  {c.short ?? c.name}
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
