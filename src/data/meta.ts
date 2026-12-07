import { produceMeta } from './site'

/**
 * Per-route title and description.
 *
 * These live here rather than inline in each page wrapper because two things
 * need them: the <Meta> component at runtime, and scripts/prerender.mjs at
 * build time, which bakes them into a real HTML file per route. Google was
 * being served the homepage's title, description and — worse — a canonical
 * pointing at "/" for every route, because those tags only existed after
 * React ran.
 *
 * Keep every routed path in here. A path missing from this table gets no
 * prerendered HTML file and falls back to the SPA shell, which is the bug
 * this table exists to prevent.
 */

export const SITE = 'Popalzai Clothing Production'
export const ORIGIN = 'https://www.popalzaiproduction.com'

export type RouteMeta = {
  title: string
  description: string
  /**
   * The complete <title>, when it should not simply be `title — SITE`. The
   * homepage's is the one Google has already indexed, so it keeps its
   * keyword tail rather than collapsing to the bare brand name.
   */
  titleTag?: string
}

export const routeMeta: Record<string, RouteMeta> = {
  '/': {
    title: SITE,
    titleTag: 'Popalzai | Clothing Manufacturer & Uniform Supplier in Sharjah & Dubai',
    description:
      'Clothing manufacturer and uniform supplier in Sharjah, serving Dubai and the UAE: private label, bulk runs of 10,000+ pieces, corporate and industrial uniforms, merch and made-to-measure. No minimum order.',
  },
  '/about': {
    title: 'About',
    description:
      'Popalzai is a Sharjah-based clothing manufacturer and uniform maker serving Dubai and all seven emirates — made to measure at its core, with private-label and bulk production of 10,000+ pieces for brands and businesses.',
  },
  '/services': {
    title: 'Uniform & Garment Production Services in Dubai, UAE',
    titleTag: 'Uniform & Garment Production in Dubai, UAE | Popalzai',
    description:
      'Uniform programmes, private-label and bulk production, merch with embroidery and printing, private tailoring, new hire onboarding and lifetime alterations. Based in Sharjah, no minimum order.',
  },
  '/on-site': {
    title: 'Popalzai On-Site',
    description:
      'A master tailor on your property in Dubai or anywhere in the UAE, by the month. We bring them in, handle the visa, supply machine and materials.',
  },
  '/sample-maker': {
    title: 'Sample maker',
    description:
      'Pick a garment, upload your artwork, size and place it, and send us the specification. Print or stitched name — t-shirts, tanks, long sleeves, polos, shirts, hoodies and caps, front and back.',
  },
  '/work': {
    title: 'Clients & Work',
    description:
      'Recent production in Dubai and across the UAE — Radisson Hotel, VICC (Venco Imtiaz Contracting), The Karak, Internaut, barbershops and labels.',
  },
  '/process': {
    title: 'How Made-to-Measure Uniforms Are Made',
    titleTag: 'How Made-to-Measure Uniforms Are Made | Popalzai',
    description:
      'Five steps from consultation to delivery: 26-point measurement, hand-drafted patterns, sampling, three-stage QC and on-site fitting in Dubai and all seven emirates.',
  },
  '/produce': {
    title: produceMeta.title,
    titleTag: `${produceMeta.title} | Popalzai`,
    description: produceMeta.description,
  },
  '/faq': {
    title: 'FAQ — Minimums, Order Sizes, Lead Times',
    titleTag: 'FAQ: Minimums, Order Sizes, Lead Times | Popalzai',
    description:
      'No minimum order, runs of 10,000+ pieces, standard sizes or made to measure, uniform types, embroidery and printing, lead times, and coverage of all seven emirates.',
  },
  '/inquiry': {
    title: 'Start a project',
    description:
      'Tell us about your team, timeline, and requirements. We reply within 24 hours to schedule a consultation in Dubai or anywhere in the UAE.',
  },
  '/uniforms-dubai': {
    title: 'Made-to-Measure Uniforms in Dubai',
    titleTag: 'Uniforms in Dubai — Made to Measure, No Minimum | Popalzai',
    description:
      'Uniform maker in Dubai for hotels, restaurants, offices, clinics, construction crews and events. Made to measure or in standard sizes, no minimum order, up to 10,000+ pieces.',
  },
  '/clothing-manufacturer-uae': {
    title: 'Clothing Manufacturer in Dubai & the UAE',
    titleTag: 'Clothing Manufacturer in Dubai & UAE — Sample to 10,000+ Pieces | Popalzai',
    description:
      'Clothing manufacturer in Dubai for brands and businesses: private label, small batch and bulk runs of 10,000+ pieces. No minimum order. Made in the UAE and through partner factories.',
  },
  '/uniform-suppliers-uae': {
    title: 'Uniform Supplier in Dubai & the UAE',
    titleTag: 'Uniform Supplier in Dubai & UAE — Corporate, Medical, Industrial | Popalzai',
    description:
      'Uniform supplier in Dubai for hotels, restaurants, offices, clinics and construction crews: hospitality uniforms, office wear, scrubs, workwear and coveralls. No minimum, 10,000+ pieces.',
  },
  '/merchandise-printing-dubai': {
    title: 'Custom Merch, Embroidery & Printing in Dubai',
    titleTag: 'Custom Merch, Embroidery & Printing in Dubai | Popalzai',
    description:
      'Branded t-shirts, hoodies, polos, totes and caps in Dubai, with logo embroidery, screen or DTF printing. No minimum order, runs of 10,000+ pieces, all seven emirates.',
  },
}

/**
 * The markdown copy of a route, for AI agents (see scripts/agent-files.mjs).
 * Follows the llms.txt convention: append `.md`, and use `index.md` where the
 * URL has no file name.
 */
export const mdPathFor = (path: string) => (path === '/' ? '/index.md' : `${path}.md`)

/** The complete <title> for a route. */
export const titleFor = (m: RouteMeta) =>
  m.titleTag ?? (m.title === SITE ? m.title : `${m.title} — ${SITE}`)

/** The complete <title> for a bare title, used by pages outside the table. */
export const fullTitle = (title: string) => (title === SITE ? title : `${title} — ${SITE}`)
