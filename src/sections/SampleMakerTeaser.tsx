import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import Eyebrow from '../components/Eyebrow'
import { TeeBlank } from '../components/PatternDraft'

/**
 * Homepage pointer to /sample-maker. This is only a preview card: the tool
 * itself lives in sections/SampleMaker.tsx and is deliberately left alone.
 */
const garments = ['T-shirt', 'Tank', 'Polo', 'Shirt', 'Hoodie', 'Cap']

export default function SampleMakerTeaser({ index }: { index?: string }) {
  return (
    <section aria-label="Sample Maker" style={{ borderTop: '1px solid var(--black)' }}>
      <div className="container" style={{ paddingBlock: 'clamp(4.5rem, 8vw, 6rem)' }}>
        <div className="flex flex-wrap items-center" style={{ gap: '3rem 4.5rem' }}>
          <div style={{ flex: '1 1 440px', minWidth: 0 }}>
            <Reveal>
              <Eyebrow index={index}>Sample Maker</Eyebrow>
              <h2 className="display-l">Put your mark on the blank.</h2>
              <p className="prose-body" style={{ fontSize: '1.125rem', maxWidth: '44ch', marginTop: '1.5rem', marginBottom: '2rem' }}>
                Pick a garment, upload your artwork, place it, and download a spec sheet we can quote
                from. No tech pack needed.
              </p>
              <Link to="/sample-maker" className="btn">
                Open the Sample Maker
                <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </Reveal>
          </div>

          <div style={{ flex: '1 1 440px', minWidth: 0 }}>
            <Reveal delay={0.1}>
              <div className="frame" style={{ background: '#fafaf7' }}>
                <div className="flex flex-wrap" style={{ gap: '0.5rem', padding: '1rem', borderBottom: '1px solid var(--black)' }}>
                  {garments.map((g, i) => (
                    <Link
                      key={g}
                      to="/sample-maker"
                      className="mono"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        minHeight: '2.25rem',
                        padding: '0 0.875rem',
                        fontSize: '0.6875rem',
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        textDecoration: 'none',
                        border: '1px solid var(--black)',
                        background: i === 0 ? 'var(--black)' : 'transparent',
                        color: i === 0 ? 'var(--paper)' : 'var(--black)',
                      }}
                    >
                      {g}
                    </Link>
                  ))}
                </div>
                <div className="flex justify-center" style={{ padding: '1.75rem' }}>
                  <TeeBlank />
                </div>
                <div className="frame-bar" style={{ borderTop: '1px solid var(--black)' }}>
                  <span>Print or stitched name</span>
                  <span>Download your mock</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
