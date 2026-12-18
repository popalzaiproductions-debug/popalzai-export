import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import Eyebrow from '../components/Eyebrow'
import { PatternBlock, pieceOrder, pieceLabel } from '../components/PatternDraft'
import { clients, type Client } from '../data/site'
import { leadTag, type HeadingLevel } from '../components/Heading'

type Props = { preview?: boolean; level?: HeadingLevel; index?: string }

/** "Dubai · Hospitality": where the work was for, then the sector, whichever are known. */
const specLine = (c: Client) => [c.location, c.sector].filter(Boolean).join(' · ')

/**
 * A featured client. With a photo it shows the photo; without one it shows
 * the client's pattern file — honest about what we have, and on brand.
 */
function ClientCard({ c, n, level }: { c: Client; n: number; level: HeadingLevel }) {
  const CardH = level === 1 ? 'h2' : 'h3'
  const piece = pieceOrder[(n - 1) % pieceOrder.length]
  return (
    <article className="flex flex-col" style={{ gap: '0.875rem', height: '100%' }}>
      {c.photo ? (
        <img
          src={c.photo}
          alt={c.photoAlt ?? `${c.name} — garments by Popalzai`}
          loading="lazy"
          style={{ width: '100%', aspectRatio: '4 / 5', objectFit: 'cover', display: 'block', border: '1px solid var(--black)' }}
        />
      ) : (
        <div className="frame grid-paper flex flex-col" style={{ aspectRatio: '4 / 5' }} aria-hidden="true">
          <div className="frame-bar" style={{ background: 'transparent' }}>
            <span>File {String(n).padStart(2, '0')} · {pieceLabel(piece)}</span>
            <span style={{ color: 'var(--accent)' }}>Archived</span>
          </div>
          <div className="flex items-center justify-center" style={{ flex: '1 1 auto', paddingBottom: '1rem' }}>
            <PatternBlock piece={piece} />
          </div>
        </div>
      )}

      {(c.location || c.sector || c.isNew) && (
        <div className="flex justify-between" style={{ gap: '0.75rem' }}>
          <span className="spec">{specLine(c)}</span>
          {c.isNew && <span className="spec" style={{ color: 'var(--accent)' }}>New</span>}
        </div>
      )}
      <CardH className="card-title" style={{ fontSize: '1.5rem' }}>{c.name}</CardH>
      {c.work && (
        <p className="prose-body" style={{ fontSize: '0.9375rem' }}>{c.work}</p>
      )}
    </article>
  )
}

export default function Work({ preview = false, level = 2, index }: Props) {
  const H = leadTag(level)
  const featured = clients.filter(c => c.featured)
  const rest = clients.filter(c => !c.featured)

  return (
    <section id="work">
      <div className="container" style={{ paddingBlock: 'clamp(4.5rem, 8vw, 6rem)' }}>
        <div className="flex flex-wrap justify-between items-end" style={{ gap: '1rem 2.5rem' }}>
          <Reveal>
            {level === 1 ? null : <Eyebrow index={index}>Work · 2025–2026</Eyebrow>}
            <H className={level === 1 ? 'display-page' : 'display-l'}>
              {level === 1 && <><Eyebrow as="span">Clients &amp; work · Uniforms made in Dubai and the UAE, 2025–2026</Eyebrow>{' '}</>}
              Garments in service, not on a hanger.
            </H>
          </Reveal>
          {preview ? (
            <Link to="/work" className="link-underline" style={{ paddingBlock: '0.75rem' }}>All work →</Link>
          ) : (
            <p className="prose-body" style={{ fontSize: '1rem', maxWidth: '40ch' }}>
              Current production for hotels, construction crews, barbershops, events companies and
              independent labels in Dubai, Abu Dhabi, Sharjah and across all seven emirates.
            </p>
          )}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4" style={{ gap: '1.5rem', marginTop: '3rem' }}>
          {featured.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.06}>
              <ClientCard c={c} n={i + 1} level={level} />
            </Reveal>
          ))}
        </div>

        {/* Client index — unnumbered on purpose: a numbered list reads as a ranking */}
        <ul style={{ listStyle: 'none', marginTop: '3.5rem', borderTop: '1px solid var(--black)' }}>
          {rest.map(c => (
            <Reveal key={c.name} as="li" delay={0.03}>
              <div
                className="flex flex-wrap justify-between items-baseline"
                style={{ gap: '0.25rem 1.5rem', paddingBlock: '1.125rem', borderBottom: '1px solid var(--rule)' }}
              >
                <p style={{ fontSize: 'clamp(1.125rem, 1.6vw, 1.25rem)', fontWeight: 600, letterSpacing: '-0.01em' }}>{c.name}</p>
                {(c.location || c.sector) && <p className="spec">{specLine(c)}</p>}
              </div>
            </Reveal>
          ))}
        </ul>

        {!preview && (
          <Reveal delay={0.1}>
            <div className="mt-14">
              <Link to="/inquiry" className="btn">
                Start a project
                <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
