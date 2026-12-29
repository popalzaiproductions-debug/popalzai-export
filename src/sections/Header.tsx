import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { nav } from '../data/site'

export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  // Close the drawer on navigation.
  useEffect(() => { setOpen(false) }, [pathname])

  // Lock background scroll while the drawer is open, and close on Escape.
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div className="site fixed top-0 w-full z-50" style={{ height: 'var(--header-h)' }}>
      <header
        style={{
          background: 'var(--paper)',
          borderBottom: '1px solid var(--black)',
          height: 'var(--nav-h)',
        }}
      >
        <div className="container flex items-center justify-between h-full gap-6">
          <Link to="/" aria-label="Popalzai Clothing Production — home" className="shrink-0 flex items-center" style={{ minHeight: 44 }}>
            <img
              src="/logo-header.png"
              alt="Popalzai, a division of Wahat Al Zumord Clothes Trading"
              width={405}
              height={144}
              className="logo-head"
            />
          </Link>

          <nav className="hidden xl:flex items-center gap-7" aria-label="Primary">
            {nav.filter(n => n.header).map(({ to, label }) => (
              <NavLink key={to} to={to} className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Link to="/inquiry" className="btn btn-sm hidden sm:inline-flex">
              Start a project
            </Link>

            <button
              type="button"
              className="xl:hidden flex flex-col items-center justify-center gap-[5px] -mr-3"
              style={{ minWidth: 44, minHeight: 44 }}
              onClick={() => setOpen(o => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              <span
                className="block w-6 h-px transition-transform duration-300"
                style={{ background: 'var(--black)', transform: open ? 'translateY(3px) rotate(45deg)' : 'none' }}
              />
              <span
                className="block w-6 h-px transition-transform duration-300"
                style={{ background: 'var(--black)', transform: open ? 'translateY(-3px) rotate(-45deg)' : 'none' }}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        className="xl:hidden"
        style={{
          position: 'fixed',
          inset: 'var(--header-h) 0 0 0',
          background: 'var(--paper)',
          transform: open ? 'translateY(0)' : 'translateY(-100%)',
          opacity: open ? 1 : 0,
          visibility: open ? 'visible' : 'hidden',
          // visibility flips instantly on open, but waits for the slide-out to
          // finish on close — transitioning it over a duration just makes the
          // panel un-hittable while it is still on screen.
          transition: open
            ? 'transform 0.35s cubic-bezier(0.22,0.61,0.36,1), opacity 0.25s ease, visibility 0s'
            : 'transform 0.35s cubic-bezier(0.22,0.61,0.36,1), opacity 0.25s ease, visibility 0s linear 0.35s',
          overflowY: 'auto',
        }}
      >
        <div className="container py-10 flex flex-col gap-1">
          {nav.filter(n => n.menu === 'main').map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className="display"
              style={({ isActive }) => ({
                fontSize: '2.25rem',
                textDecoration: 'none',
                color: isActive ? 'var(--accent)' : 'var(--black)',
                borderTop: '1px solid var(--rule)',
                padding: '1rem 0',
              })}
            >
              {label}
            </NavLink>
          ))}

          <div
            className="flex flex-wrap"
            style={{ gap: '0 2rem', borderTop: '1px solid var(--rule)', paddingTop: '0.75rem' }}
          >
            {nav.filter(n => n.menu === 'more').map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className="inline-flex items-center"
                style={({ isActive }) => ({
                  minHeight: 44,
                  fontSize: '1rem',
                  textDecoration: 'none',
                  color: isActive ? 'var(--accent)' : 'var(--black)',
                })}
              >
                {label}
              </NavLink>
            ))}
          </div>

          <Link
            to="/inquiry"
            className="btn mt-6 self-start"
          >
            Start a project
            <span className="arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
