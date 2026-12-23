import { Link, useLocation } from 'react-router-dom'
import { nav, EMAIL, PLACE, PHONE, WHATSAPP, INSTAGRAM, INSTAGRAM_HANDLE } from '../data/site'

const year = new Date().getFullYear()

export default function Footer() {
  const place = PLACE
  // The inquiry page is the form itself — no need to tell people to start a project under it.
  const { pathname } = useLocation()
  const showCta = pathname.replace(/(.)\/$/, '$1') !== '/inquiry'

  return (
    <footer className="site">
      {/* Closing call to action */}
      {showCta && (
      <section className="on-black" style={{ background: 'var(--black)', color: 'var(--paper)', borderTop: '1px solid var(--rule-dark)' }}>
        <div className="container" style={{ paddingBlock: 'clamp(5rem, 9vw, 7rem) clamp(3.5rem, 6vw, 5rem)' }}>
          <h2 className="display-xxl">
            One piece.
            <br />
            <span style={{ color: 'var(--paper-45)' }}>Or ten thousand.</span>
          </h2>

          <div className="flex flex-wrap justify-between items-end" style={{ gap: '2rem', marginTop: '3.5rem' }}>
            <Link to="/inquiry" className="btn btn-invert" style={{ minHeight: '3.75rem', padding: '0 2.25rem', fontSize: '0.875rem' }}>
              Start a project
              <span className="arrow" aria-hidden="true">→</span>
            </Link>

            <address className="flex flex-wrap" style={{ gap: '0 2.5rem', fontStyle: 'normal' }}>
              <a href={`mailto:${EMAIL}`} className="footer-link">{EMAIL}</a>
              {PHONE && (
                <a href={WHATSAPP || `tel:${PHONE.replace(/\s/g, '')}`} className="footer-link">{PHONE}</a>
              )}
              <a href={INSTAGRAM} target="_blank" rel="noreferrer noopener" className="footer-link">
                {INSTAGRAM_HANDLE}
              </a>
              <span className="footer-link" style={{ color: 'var(--paper-70)' }}>{place}</span>
            </address>
          </div>
        </div>
      </section>
      )}

      <div style={{ background: 'var(--paper)', borderTop: '1px solid var(--black)' }}>
        <div className="container flex flex-wrap justify-between" style={{ gap: '2rem', paddingBlock: '3rem 2.5rem' }}>
          <div style={{ flex: '1 1 280px', minWidth: 0 }}>
            <img
              src="/logo-footer.png"
              alt="Popalzai — a division of Wahat Al Zumord Clothes Trading"
              width={562}
              height={200}
              style={{ height: '120px', width: 'auto', maxWidth: '100%', objectFit: 'contain', objectPosition: 'left', display: 'block' }}
            />
            <p className="prose-body" style={{ fontSize: '0.9375rem', maxWidth: '36ch', marginTop: '1.125rem' }}>
              Clothing manufacturing, uniforms and merch — from one sample to 10,000+ pieces, made
              in the UAE. Based in Sharjah.
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap content-start"
            style={{ gap: '0 2rem', flex: '1 1 360px', maxWidth: '34rem' }}
          >
            {nav.map(({ to, label }) => (
              <Link key={to} to={to} className="footer-link">
                {/* The header keeps the short label; here there is room to name the service. */}
                {to === '/produce' ? 'Clothing production' : label}
              </Link>
            ))}
            <Link to="/inquiry" className="footer-link">Contact</Link>
          </nav>
        </div>

        <div
          className="container flex flex-wrap justify-between"
          style={{ gap: '0.5rem 1.5rem', paddingBottom: '2rem' }}
        >
          <p className="spec">© {year} Popalzai Clothing Production</p>
          <p className="spec">Cut to the person · All seven emirates</p>
        </div>
      </div>
    </footer>
  )
}
