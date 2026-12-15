import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import Section from '../components/Section'
import SectionHead from '../components/SectionHead'
import NumberedList from '../components/NumberedList'
import Testimonials from './Testimonials'
import { EMAIL, SOURCES, clients, categoryPages } from '../data/site'

/**
 * The category pages — /uniforms-dubai, /clothing-manufacturer-uae,
 * /uniform-suppliers-uae, /merchandise-printing-dubai. One page per thing
 * people search for, built from the same parts as /produce so each reads as
 * part of the site rather than a bolted-on landing page. Copy lives in
 * `categoryPages` in site.ts.
 */
export default function CategoryPage({ path }: { path: string }) {
  const page = categoryPages[path]
  /** Sources numbered in the order the notes first cite them. */
  const sourceKeys = page.notes ? [...new Set(page.notes.items.map(n => n.source))] : []
  return (
    <>
      {/* Lead */}
      <Section>
        <SectionHead label={page.label} meta={page.meta} />

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <h1 style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', lineHeight: 1.02, marginBottom: '2rem' }}>
                {page.heading}
              </h1>
              <p className="prose-body" style={{ fontSize: '1.0625rem', maxWidth: '58ch' }}>
                {page.paragraphs[0]}
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-4">
            <Reveal delay={0.1}>
              <p className="prose-body" style={{ fontSize: '0.9375rem', marginBottom: '1.5rem' }}>
                {page.paragraphs[1]}
              </p>
              <div className="flex flex-wrap" style={{ gap: '0.75rem' }}>
                <Link to="/inquiry" className="btn">Start a project</Link>
                <Link to={page.secondary.to} className="btn btn-outline">{page.secondary.text}</Link>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* What's included */}
      <Section tone="dim" pad="5rem">
        <SectionHead label={page.includedLabel} meta={`${page.included.length} commitments`} />
        <dl
          className="grid md:grid-cols-2 lg:grid-cols-3"
          style={{ margin: 0, gap: '2rem 3rem' }}
        >
          {page.included.map((item, i) => (
            <Reveal key={item.term} delay={(i % 3) * 0.05}>
              <dt className="mono" style={{ fontSize: '0.9375rem', letterSpacing: '-0.02em', marginBottom: '0.5rem' }}>
                {item.term}
              </dt>
              <dd className="prose-body" style={{ margin: 0, fontSize: '0.9375rem' }}>
                {item.value}
              </dd>
            </Reveal>
          ))}
        </dl>
      </Section>

      {/* Who we dress */}
      <Section tone="black">
        <SectionHead label={page.listLabel} meta={`${page.items.length} ${path === '/uniforms-dubai' ? 'sectors' : 'categories'}`} />

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-4">
            <div className="sticky-col">
              <Reveal>
                <h2 className="h-section" style={{ marginBottom: '1.5rem' }}>
                  {page.listHeading}
                </h2>
                <p className="prose-body" style={{ fontSize: '0.9375rem' }}>
                  Clients include {clients.slice(0, 4).map(c => c.short ?? c.name).join(', ')} —{' '}
                  <Link to="/work" className="prose-link">50+ companies</Link> in all.
                </p>
              </Reveal>
            </div>
          </div>

          <NumberedList
            items={page.items.map(s => ({
              num: s.num,
              title: s.title,
              body: (
                <p className="prose-body" style={{ fontSize: '0.9375rem' }}>
                  {s.body}
                  {s.link && (
                    <>
                      {' '}
                      <Link to={s.link.to} className="prose-link">{s.link.text}</Link>.
                    </>
                  )}
                </p>
              ),
            }))}
          />
        </div>
      </Section>

      {/* Clients' words */}
      <Testimonials />

      {/* Side-by-side comparison */}
      {page.compare && (
        <Section tone="dim" pad="5rem">
          <SectionHead label={page.compare.label} meta={`${page.compare.columns.length - 1} options compared`} />
          <Reveal>
            <h2 className="h-section" style={{ marginBottom: '2rem' }}>{page.compare.heading}</h2>
            <div className="compare-wrap">
              <table className={`compare compare-${page.compare.columns.length}`}>
                <thead>
                  <tr>
                    {page.compare.columns.map((c, i) =>
                      i === 0 ? <td key={i} /> : <th key={c} scope="col">{c}</th>,
                    )}
                  </tr>
                </thead>
                <tbody>
                  {page.compare.rows.map(([label, ...cells]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      {cells.map((c, i) => <td key={i}>{c}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </Section>
      )}

      {/* Frequently asked */}
      <Section>
        <SectionHead label="Frequently asked" meta={`${page.faqs.length} questions`} />

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-4">
            <Reveal>
              <h2 className="h-section">{page.faqHeading}</h2>
            </Reveal>
          </div>

          <dl className="lg:col-span-8" style={{ margin: 0 }}>
            {page.faqs.map((faq, i) => (
              <Reveal
                key={faq.q}
                delay={0.04}
                className={'rule-top' + (i === page.faqs.length - 1 ? ' rule-bottom' : '')}
                style={{ paddingBlock: '1.75rem' }}
              >
                <dt
                  className="mono"
                  style={{ fontSize: '0.9375rem', letterSpacing: '-0.02em', marginBottom: '0.75rem' }}
                >
                  {faq.q}
                </dt>
                <dd className="prose-body" style={{ margin: 0, fontSize: '0.9375rem', maxWidth: '64ch' }}>
                  {faq.a}
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </Section>

      {/* Worth knowing — outside facts, with their sources */}
      {page.notes && (
        <Section tone="dim" pad="5rem">
          <SectionHead label="Good to know" meta={`${sourceKeys.length} sources`} />
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
            <div className="lg:col-span-4">
              <Reveal>
                <h2 className="h-section">{page.notes.heading}</h2>
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                {page.notes.items.map((n, i) => (
                  <Reveal
                    key={n.source}
                    as="li"
                    delay={0.04}
                    className={'rule-top' + (i === page.notes!.items.length - 1 ? ' rule-bottom' : '')}
                    style={{ paddingBlock: '1.5rem' }}
                  >
                    <span className="prose-body" style={{ display: 'block', maxWidth: '64ch', fontSize: '0.9375rem' }}>
                      {n.text}{' '}
                      <a href={`#source-${n.source}`} className="prose-link" aria-label={`Source ${sourceKeys.indexOf(n.source) + 1}`}>
                        [{sourceKeys.indexOf(n.source) + 1}]
                      </a>
                    </span>
                  </Reveal>
                ))}
              </ul>
              <ol className="sources">
                {sourceKeys.map(k => (
                  <li key={k} id={`source-${k}`}>
                    {SOURCES[k].publisher},{' '}
                    <a href={SOURCES[k].url} target="_blank" rel="noopener" className="prose-link">
                      {SOURCES[k].title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Section>
      )}

      {/* Close */}
      <Section tone="black" pad="5rem">
        <Reveal>
          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-6">
              <h2 style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}>{page.close.heading}</h2>
            </div>
            <div className="lg:col-span-6 flex flex-wrap lg:justify-end items-center" style={{ gap: '1.5rem' }}>
              {page.close.links.map(l => (
                <Link key={l.to} to={l.to} className="link-underline">{l.text}</Link>
              ))}
              <a href={`mailto:${EMAIL}`} className="link-underline">{EMAIL}</a>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  )
}
