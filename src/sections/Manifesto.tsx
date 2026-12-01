import Reveal from '../components/Reveal'
import Eyebrow from '../components/Eyebrow'

export default function Manifesto({ index }: { index?: string }) {
  return (
    <section style={{ borderTop: '1px solid var(--black)' }}>
      <div className="container" style={{ paddingBlock: 'clamp(4.5rem, 8vw, 6rem)' }}>
        <div className="flex flex-wrap" style={{ gap: '2.5rem 4.5rem' }}>
          <div style={{ flex: '1 1 420px', minWidth: 0 }}>
            <Reveal>
              <Eyebrow index={index}>Why measure</Eyebrow>
              <h2 className="display-l">Most people are wearing a size that was never measured.</h2>
            </Reveal>
          </div>

          <div style={{ flex: '1 1 420px', minWidth: 0, paddingTop: '2.125rem' }}>
            <Reveal delay={0.08}>
              <p className="prose-body" style={{ fontSize: '1.125rem', marginBottom: '1.25rem' }}>
                Standard sizing is a manufacturing convenience, not a fitting method. A size chart is
                graded from a single fit model and then stretched across thousands of bodies that
                share none of that model's posture, proportion, or range of movement.
              </p>
              <p className="prose-body" style={{ fontSize: '1.125rem' }}>
                We draft a pattern from twenty-six measurements taken off the individual wearing the
                garment. Nothing is graded. Nothing is approximated. The pattern is then archived, so
                the next garment — a replacement, a second colourway, a new hire two years from now —
                comes off the same block.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
