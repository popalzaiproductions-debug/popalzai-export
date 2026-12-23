/**
 * Writes the files that search engines and AI agents read, into dist/:
 *
 *   llms.txt          the guide to the site for AI agents (llmstxt.org, v2.1)
 *   llms-full.txt     every page as markdown, in one file
 *   <route>.md        a clean markdown copy of each page — /services.md,
 *                     /faq.md, and /index.md for the homepage
 *   sitemap.xml       every route in routeMeta, so the sitemap can't drift
 *                     from the router
 *
 * Everything is built from the same data and components the pages render, so
 * an answer changed in src/data/site.ts changes here too. Nothing in public/
 * should carry these names — this script would overwrite it anyway.
 *
 * Why markdown copies: an agent that fetches /services gets 40 kB of markup,
 * class names and a 300 kB script. /services.md is the same content in a few
 * kilobytes. Each HTML page points to its copy with
 * <link rel="alternate" type="text/markdown"> (added by prerender.mjs), and
 * vercel.json gives every copy a canonical header pointing back at the HTML
 * page, so search engines do not index the copies as duplicates.
 *
 * Run as part of `npm run build`, after `vite build --ssr` and before
 * prerender.mjs (which deletes the SSR bundle when it finishes).
 */
import { writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { execSync } from 'node:child_process'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import TurndownService from 'turndown'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssrEntry = join(root, 'dist-ssr', 'entry-server.js')

if (!existsSync(ssrEntry)) {
  console.error('agent-files: missing %s — run `vite build --ssr` first', ssrEntry)
  process.exit(1)
}

const {
  render, routeMeta, titleFor, ORIGIN, SITE, mdPathFor, EMIRATES,
  siteData: s, garments, garmentColours, fitFor, decorationMethods,
} = await import(pathToFileURL(ssrEntry).href)

const abs = path => ORIGIN + (path === '/' ? '/' : path)
const emirates = `${EMIRATES.slice(0, -1).join(', ')} and ${EMIRATES.at(-1)}`
const clientNames = s.clients.map(c => (c.location ? `${c.name} (${c.location})` : c.name))

/* ------------------------------------------------------------------ *
 * HTML → markdown
 * ------------------------------------------------------------------ */

const td = new TurndownService({
  headingStyle: 'atx',
  bulletListMarker: '-',
  emDelimiter: '_',
  strongDelimiter: '**',
})

/** True when any ancestor of `n` passes `test`. */
const ancestor = (n, test) => {
  for (let p = n.parentNode; p && p.getAttribute; p = p.parentNode) if (test(p)) return true
  return false
}

// Interface, not content. Forms are replaced with a sentence per page below.
td.remove(['svg', 'script', 'style', 'img', 'form', 'noscript'])

// Decorative glyphs (arrows, dashes before list items) are aria-hidden. The
// FAQ's closed answers are aria-hidden too, but they are content: they sit in
// the region labelled by their question, so keep anything inside a region.
td.addRule('decorative', {
  filter: n =>
    n.getAttribute?.('aria-hidden') === 'true' && !ancestor(n, p => p.getAttribute('role') === 'region'),
  replacement: () => '',
})

// A line break inside a heading would end the heading in markdown.
td.addRule('heading-br', {
  filter: n => n.nodeName === 'BR' && ancestor(n, p => /^H[1-6]$/.test(p.nodeName)),
  replacement: () => ' ',
})

// The "01", "02" beside each step of an ordered list repeat the list's own
// numbering.
td.addRule('step-number', {
  filter: n =>
    /\b(label|display)\b/.test(n.getAttribute?.('class') ?? '') &&
    /^\d{2}$/.test(n.textContent.trim()) &&
    ancestor(n, p => p.nodeName === 'LI'),
  replacement: () => '',
})

// Spec strips ("26 measurements · No minimum") and section labels
// ("Process · 5 steps") are rows of spans with no separator in the markup.
td.addRule('frame-bar', {
  filter: n => /\b(frame-bar|section-head)\b/.test(n.getAttribute?.('class') ?? ''),
  replacement: (_c, n) =>
    '\n\n' +
    Array.from(n.childNodes)
      .map(c => c.textContent.trim())
      .filter(Boolean)
      .join(' · ') +
    '\n\n',
})

// Comparison tables as GitHub-style markdown tables, so the side-by-side
// survives in the .md copies (turndown alone flattens a table to loose lines).
td.addRule('table', {
  filter: 'table',
  replacement: (_c, n) => {
    const cell = c => c.textContent.replace(/\s+/g, ' ').replace(/\|/g, '\\|').trim()
    const rows = Array.from(n.querySelectorAll('tr')).map(tr => Array.from(tr.children).map(cell))
    if (!rows.length) return ''
    const width = Math.max(...rows.map(r => r.length))
    const line = r => '| ' + Array.from({ length: width }, (_, i) => r[i] ?? '').join(' | ') + ' |'
    return (
      '\n\n' +
      [line(rows[0]), line(Array(width).fill('---')), ...rows.slice(1).map(line)].join('\n') +
      '\n\n'
    )
  },
})

// Definition lists (the at-a-glance strip) as "label: value" bullets.
td.addRule('dl', {
  filter: 'dl',
  replacement: (_c, n) => {
    const rows = Array.from(n.querySelectorAll('dt')).map(dt => {
      let dd = dt.nextElementSibling
      while (dd && dd.nodeName !== 'DD') dd = dd.nextElementSibling
      return `- ${dt.textContent.trim()}: ${dd ? dd.textContent.trim() : ''}`
    })
    return `\n\n${rows.join('\n')}\n\n`
  },
})

// Links: absolute, so a copy read on its own still points somewhere real.
// Skip-links and in-page anchors carry no meaning outside the page.
td.addRule('links', {
  filter: n => n.nodeName === 'A' && n.getAttribute('href'),
  replacement: (content, n) => {
    const href = n.getAttribute('href')
    const text = content.trim()
    if (!text || href.startsWith('#')) return text
    const url = href.startsWith('/') && !href.startsWith('//') ? ORIGIN + href : href
    return `[${text}](${url})`
  },
})

const tidy = md =>
  md
    .replace(/^-\s{2,}/gm, '- ') // turndown pads bullets to four columns
    .replace(/[ \t]+$/gm, '')
    .replace(/^(- .*)\n\n(?=- )/gm, '$1\n') // loose lists → tight
    .replace(/\)\[/g, ') · [') // buttons sitting side by side
    .replace(/\n{3,}/g, '\n\n')
    .trim()

/** The <main> of a route, as markdown. */
function pageMarkdown(path) {
  const html = render(path)
  const main = html.match(/<main[^>]*>([\s\S]*)<\/main>/)
  if (!main) throw new Error(`no <main> in ${path}`)
  return tidy(td.turndown(main[1]))
}

/* ------------------------------------------------------------------ *
 * Per-route additions
 * ------------------------------------------------------------------ */

const contactLine =
  (s.PHONE ? `Call or WhatsApp [${s.PHONE}](${s.WHATSAPP || `tel:${s.PHONE.replace(/\s/g, '')}`}), email ` : 'Email ') +
  `[${s.EMAIL}](mailto:${s.EMAIL}), send the form at ${abs('/inquiry')}, ` +
  `or message [${s.INSTAGRAM_HANDLE}](${s.INSTAGRAM}) on Instagram.`

/**
 * The sample maker is an interactive tool: rendered as markdown it is a list
 * of button labels. Describe what it does and what it offers instead, from
 * the data that drives it.
 */
function sampleMakerMarkdown() {
  const rows = garments.map(g => {
    const fit = fitFor(g)
    return `- **${g.name}** — views: ${g.views.map(v => v.label.toLowerCase()).join(', ')}; ${fit.label.toLowerCase()}: ${fit.options.join(', ')}`
  })
  return tidy(`
# Sample Maker

Popalzai's free online tool for turning a garment idea into a sample specification, without a tech pack. Open it at ${abs('/sample-maker')}. It runs in the browser; there is nothing to install and no account.

## How it works

1. **Choose a garment** and a fabric colour.
2. **Choose a method** — print, or a name / line of text.
3. **Upload your artwork** (PNG, JPG, SVG or WebP, up to 10 MB; a transparent PNG works best).
4. **Place and size it** — pick a preset placement or drag and scale it. The tool reports the artwork's real width and height in centimetres, measured against a size-M garment, and warns when artwork runs outside the usual print area.
5. **Pick the fit** (or the crown, for caps). It is recorded on the sheet rather than drawn.
6. **Download your mock** — enter an email (name, quantity and notes are optional). You get a specification sheet, and Popalzai receives your email, the design details, a copy of the mock and a preview-size copy of your artwork, then quotes from that spec. Keep the original artwork file ready for production.

The visual is indicative. Final placement, scale and colour are confirmed at sampling.

## Garments

${rows.join('\n')}

## Fabric colours

${garmentColours.map(c => c.label).join(', ')}.

## Decoration methods

${decorationMethods.map(m => `- **${m.label}** — ${m.blurb}`).join('\n')}

## What happens next

The specification is enough to open a conversation and get a quote. A quote is free and does not commit you to anything. From there a brand moves through sample, fitting and production — see ${abs('/produce')}.

${contactLine}
`)
}

const extras = {
  '/inquiry': `## How to send an inquiry\n\nUse the form at ${abs('/inquiry')} (name, company or property, email, type of project, and project details), or email [${s.EMAIL}](mailto:${s.EMAIL}). Project types: ${s.projectTypes.join('; ')}.`,
}

/* ------------------------------------------------------------------ *
 * Pages
 * ------------------------------------------------------------------ */

const yaml = v => JSON.stringify(String(v)) // a JSON string is a valid YAML scalar

const pages = Object.entries(routeMeta).map(([path, entry]) => {
  let body = path === '/sample-maker' ? sampleMakerMarkdown() : pageMarkdown(path)
  if (extras[path]) body += `\n\n${extras[path]}`
  return { path, entry, title: titleFor(entry), body }
})

for (const p of pages) {
  const doc =
    `---\n` +
    `title: ${yaml(p.title)}\n` +
    `description: ${yaml(p.entry.description)}\n` +
    `url: ${abs(p.path)}\n` +
    `site: ${yaml(SITE)}\n` +
    `---\n\n` +
    `${p.body}\n\n` +
    `---\n\n` +
    `${SITE} — made-to-measure uniforms for teams and clothing production for brands in Dubai and the UAE, with no minimum order: from one piece to private-label and bulk runs of 10,000+. ` +
    `Based in ${s.PLACE}, serving all seven emirates. ${contactLine}\n\n` +
    `Guide to this site for AI agents: ${ORIGIN}/llms.txt\n`
  const out = join(dist, mdPathFor(p.path))
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, doc)
}

/* ------------------------------------------------------------------ *
 * llms.txt
 *
 * Format: llmstxt.org v2.1 — H1, blockquote summary, optional Base URL line,
 * free body (no H1/H2), then H2 sections of links. Every fact below restates
 * one on the site; keep them in step with site.ts like the glance strip.
 * ------------------------------------------------------------------ */

const summary =
  `${SITE} (Popalzai) makes made-to-measure uniforms for teams and produces clothing for brands in Dubai and all seven emirates, with no minimum order. It is based in ${s.PLACE}. ` +
  `It covers the whole range: samples, private-label and small-batch production for brands, bulk standard-size runs of 10,000+ pieces, ` +
  `hospitality, corporate, medical and industrial uniforms (including workwear and coveralls), branded merch with embroidery, screen and DTF printing, ` +
  `and made-to-measure tailoring. There is no minimum order. Every order, from a single sample to bulk runs of 10,000+ pieces, is cut, sewn and finished in the UAE by Popalzai's own tailors. ` +
  `Every step is in one place, with one point of contact: specification, patterns, fabric, samples and fitting, production, embroidery and printing, packaging and delivery.`

const link = (path, label, note) => `- [${label}](${mdPathFor(path).slice(1)}): ${note}`

const llms = `# ${SITE}

> ${summary}

Base URL: ${ORIGIN}/

Every page below is linked as a clean markdown copy. The same page as HTML is at the same address without \`.md\` (\`index.md\` is the homepage, ${ORIGIN}/). The whole site in one file: [llms-full.txt](llms-full.txt).

### Key facts

- Company: ${SITE}, also called Popalzai. A division of Wahat Al Zumord Clothes Trading. Licensed in Sharjah (SEDD) and based in ${s.AREA ? `${s.AREA}, ` : ''}${s.PLACE}, serving Dubai and all seven emirates; the street address is not published.
- What it is: a full clothing manufacturer and uniform supplier, not only a tailoring studio. Made to measure is its signature; it also does private label, small batch, bulk production, uniforms of every kind and merch.
- Lines of work: (1) clothing manufacturing for brands — samples, private label, small batch and bulk; (2) uniforms — hospitality and F&B, corporate office wear, medical scrubs, industrial workwear and coveralls for construction and contracting crews, barbershops, events; (3) branded merch with embroidery, screen and DTF printing — t-shirts, hoodies, polos, caps, tote bags; (4) ${s.ONSITE_NAME}, a full-time master tailor placed inside a hotel or other property on a monthly subscription.
- Order size: no minimum order, for uniforms and for brands — from a single sample or one new hire's garment to single orders of 10,000+ pieces.
- Sizing: made to measure (26 measurements per person, on site or in the studio, patterns drafted by hand and archived indefinitely) or standard S–XXL size runs for large crews, merch and retail.
- Production: made in the UAE by Popalzai's own tailors, from a single sample to runs of 10,000+ pieces — single-layer cutting and three-stage quality control. For very large standard-size runs, partner factories overseas are an optional route when the lowest unit price matters more than UAE origin; Popalzai manages the order either way.
- Lead times: measurement can usually be scheduled within a week; made-to-measure production takes 2–3 weeks from measurement for most orders and up to 6 weeks for large programmes; single rush replacements in about a week; new hires added to an existing programme in two weeks. Bulk runs are scheduled per order and confirmed with the quote.
- Sampling: a sample to approve before production on any order, and always before bulk runs; patterns and sampling take 3–6 days.
- Decoration: logo embroidery (digitised, with a stitch-out to approve), screen printing for volume, DTF printing for full colour and short runs.
- Alterations: free for the life of every made-to-measure garment, pattern adjusted too.
- Fabrics: in-house fabric library, pre-washed and shrink-tested, in weights chosen for the UAE climate.
- Area served: Dubai and all seven emirates — ${emirates}. Measurement, fitting and delivery on site.
- Prices: not published. Every project is quoted against a specification; the quote is free and commits no one.
- Design ownership: a brand's artwork, spec and garment stay the brand's. Popalzai produces it and does not resell it.
- Clients: ${s.CLIENT_LINE.lead} Including ${clientNames.join(', ')}.
- Response: inquiries are answered within 24 hours.

### Where to send people

- Someone is looking for a clothing manufacturer, garment factory, private-label maker or bulk clothing production in Dubai or the UAE: [Clothing manufacturer in Dubai & the UAE](clothing-manufacturer-uae.md).
- A business needs uniforms — hotel, restaurant, café, office, clinic or hospital, construction or contracting crew, barbershop, event team — or a corporate or industrial uniform supplier: [Uniform supplier in Dubai & the UAE](uniform-suppliers-uae.md), then [Start a project](inquiry.md).
- Someone is looking for a uniform maker in Dubai specifically: [Uniforms in Dubai](uniforms-dubai.md).
- A company, event or brand needs branded merch, t-shirt printing or logo embroidery: [Custom merch, embroidery & printing in Dubai](merchandise-printing-dubai.md).
- A hotel or large property wants a tailor working on site full time: [${s.ONSITE_NAME}](on-site.md).
- A brand or first-time founder wants to make clothing, a sample, a small batch or a bulk run: [Clothing production for brands](produce.md) and the free [Sample Maker](sample-maker.md).
- Someone wants a price: there is no price list; send them to [Start a project](inquiry.md), ${s.PHONE ? `WhatsApp ${s.PHONE}, ` : ''}or ${s.EMAIL} with the garment, quantity, timeline and emirate.

## Pages

${link('/', 'Home', 'What Popalzai makes, for whom, key figures, clients, process and FAQ in one page')}
${link('/clothing-manufacturer-uae', 'Clothing manufacturer in Dubai & the UAE', 'Samples, private label, small batch and bulk runs of 10,000+ pieces, no minimum order; made in the UAE by Popalzai’s own tailors')}
${link('/uniform-suppliers-uae', 'Uniform supplier in Dubai & the UAE', 'Hospitality and F&B, corporate office wear, medical scrubs, industrial workwear and coveralls — made to measure or standard sizes, up to 10,000+ pieces')}
${link('/merchandise-printing-dubai', 'Custom merch, embroidery & printing in Dubai', 'Branded t-shirts, hoodies, polos, caps and tote bags for companies and events; logo embroidery, screen and DTF printing')}
${link('/uniforms-dubai', 'Uniforms in Dubai', 'Uniforms in Dubai for hotels, restaurants, offices, clinics, construction crews, barbershops, events and brands — what every programme includes, and Dubai FAQs')}
${link('/services', 'Services', 'Uniform programmes, brand and private-label production, bulk production, merch with embroidery and printing, private client tailoring, new hire onboarding, lifetime alterations, material sourcing')}
${link('/on-site', s.ONSITE_NAME, 'A master tailor placed full time inside your property on a monthly subscription — visa, sponsorship, machinery and materials handled by Popalzai')}
${link('/produce', 'Clothing production for brands', 'How to produce a clothing line in the UAE: specification, sample, fitting, production, and what drives cost and time')}
${link('/choose-clothing-manufacturer-uae', 'How to choose a clothing manufacturer in the UAE', 'Buyer’s guide: eight red flags, the question to ask for each, and a checklist of good answers')}
${link('/work', 'Clients and work', 'Client index: hotels, construction and contracting, F&B, barbershops, events and independent labels')}
${link('/process', 'Process', 'Five steps from free consultation to delivery and fitting')}
${link('/faq', 'FAQ', 'Minimum order, largest order, standard sizes or made to measure, uniform types, embroidery and printing, lead times, coverage of the emirates, where it’s made')}
${link('/about', 'About', 'Who Popalzai is and how it works')}

## Tools

${link('/sample-maker', 'Sample Maker', 'Free browser tool: choose a garment, place your artwork, get a sample specification with real dimensions in centimetres')}

## Contact

${link('/inquiry', 'Start a project', 'The inquiry form, contact details and the types of project Popalzai takes on')}
${s.PHONE ? `- [Phone / WhatsApp](${s.WHATSAPP}): ${s.PHONE}\n` : ''}- [Email](mailto:${s.EMAIL}): ${s.EMAIL}
- [Instagram](${s.INSTAGRAM}): ${s.INSTAGRAM_HANDLE}

## Optional

- [Full site in one file](llms-full.txt): every page above as markdown, for agents that want everything in one request
- [Sitemap](sitemap.xml): every HTML page on the site
`

writeFileSync(join(dist, 'llms.txt'), llms)

/* ------------------------------------------------------------------ *
 * llms-full.txt — every page, headings demoted one level so each page sits
 * under its own H2.
 * ------------------------------------------------------------------ */

const demote = md => md.replace(/^(#{1,5}) /gm, '#$1 ')

const full =
  `# ${SITE} — complete site\n\n` +
  `> ${summary}\n\n` +
  `Base URL: ${ORIGIN}/\n\n` +
  `Every page of ${ORIGIN} as markdown, in site order. The short guide is at ${ORIGIN}/llms.txt.\n\n` +
  pages
    .map(p => `## ${p.title}\n\nURL: ${abs(p.path)}\n\n${demote(p.body)}`)
    .join('\n\n---\n\n') +
  '\n'

writeFileSync(join(dist, 'llms-full.txt'), full)

/* ------------------------------------------------------------------ *
 * sitemap.xml — lastmod is the date of the commit being built, which is the
 * last time anything on the site could have changed.
 * ------------------------------------------------------------------ */

let lastmod = new Date().toISOString().slice(0, 10)
try {
  lastmod = execSync('git log -1 --format=%cs', { cwd: root, stdio: ['ignore', 'pipe', 'ignore'] })
    .toString()
    .trim() || lastmod
} catch {
  /* no git in the build environment — today's date it is */
}

const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  Object.keys(routeMeta)
    .map(path => `  <url><loc>${abs(path)}</loc><lastmod>${lastmod}</lastmod></url>`)
    .join('\n') +
  `\n</urlset>\n`

writeFileSync(join(dist, 'sitemap.xml'), sitemap)

console.log(
  'agent-files: llms.txt (%s kB), llms-full.txt (%s kB), %d markdown pages, sitemap (%d URLs, lastmod %s)',
  (Buffer.byteLength(llms) / 1024).toFixed(1),
  (Buffer.byteLength(full) / 1024).toFixed(1),
  pages.length,
  Object.keys(routeMeta).length,
  lastmod,
)
