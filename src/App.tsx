import { useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import Header from './sections/Header'
import Footer from './sections/Footer'
import Home from './pages/Home'
import AboutPage from './pages/AboutPage'
import ServicesPage from './pages/ServicesPage'
import OnSitePage from './pages/OnSitePage'
import SampleMakerPage from './pages/SampleMakerPage'
import WorkPage from './pages/WorkPage'
import ProcessPage from './pages/ProcessPage'
import ProducePage from './pages/ProducePage'
import FAQPage from './pages/FAQPage'
import InquiryPage from './pages/InquiryPage'
import CategoryRoute from './pages/CategoryRoute'
import GuidePage from './pages/GuidePage'
import NotFound from './pages/NotFound'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

/**
 * The redesign's styles are scoped under `.site` (see src/site.css). The
 * sample maker's own content is left out of that scope on purpose so it keeps
 * its original look; it still gets the new header and footer.
 */
const UNSCOPED = new Set(['/sample-maker'])

export default function App() {
  const { pathname } = useLocation()
  const scoped = !UNSCOPED.has(pathname.replace(/(.)\/$/, '$1'))

  return (
    <div className="min-h-screen flex flex-col">
      <a href="#main" className="skip-link">Skip to content</a>
      <ScrollToTop />
      <Header />

      {/* Spacer for the fixed header */}
      <div style={{ height: 'var(--header-h)' }} aria-hidden="true" />

      <main id="main" className={scoped ? 'site flex-1' : 'flex-1'}>
        <Routes>
          <Route path="/"         element={<Home />} />
          <Route path="/about"    element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/on-site"  element={<OnSitePage />} />
          <Route path="/sample-maker" element={<SampleMakerPage />} />
          <Route path="/work"     element={<WorkPage />} />
          <Route path="/process"  element={<ProcessPage />} />
          <Route path="/produce"  element={<ProducePage />} />
          <Route path="/faq"      element={<FAQPage />} />
          <Route path="/inquiry"  element={<InquiryPage />} />
          {['/uniforms-dubai', '/clothing-manufacturer-uae', '/uniform-suppliers-uae', '/merchandise-printing-dubai'].map(p => (
            <Route key={p} path={p} element={<CategoryRoute path={p} />} />
          ))}
          <Route path="/choose-clothing-manufacturer-uae" element={<GuidePage />} />
          {/* /contact used to be a second, competing form — one funnel now */}
          <Route path="/contact"  element={<Navigate to="/inquiry" replace />} />
          <Route path="/studio"   element={<Navigate to="/about" replace />} />
          <Route path="*"         element={<NotFound />} />
        </Routes>
      </main>

      <Footer />

      {/* Vercel Web Analytics: renders nothing, loads the tracking script once
          the page is live and counts every route change as a page view. */}
      <Analytics />
    </div>
  )
}
