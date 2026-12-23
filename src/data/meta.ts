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
  /**
   * The link-preview card (og:image), as a site path. Pages
   * without one share the brand card, /og.jpg. Cards are 1200×630.
   */
  image?: string
}

/** The brand card every page falls back to. */
export const DEFAULT_IMAGE = '/og.jpg'

/** Alt text for the link-preview card. */
export const IMAGE_ALT = 'Popalzai Clothing Production — uniforms and clothing production in Dubai and the UAE'

export const routeMeta: Record<string, RouteMeta> = {
  '/': {
    title: SITE,
    titleTag: 'Popalzai | Uniforms & Clothing Production in Dubai, UAE',
    description:
      'Made-to-measure uniforms for teams and clothing production for brands in Dubai and across the UAE. No minimum order, from one piece to runs of 10,000+.',
  },
  '/about': {
    title: 'About',
    titleTag: 'About Popalzai | Clothing & Uniform Production in the UAE',
    description:
      'Popalzai makes made-to-measure uniforms and clothing for Dubai and the UAE, with no minimum order: from one piece to private-label and bulk runs of 10,000+.',
  },
  '/services': {
    title: 'Uniform & Garment Production Services in Dubai, UAE',
    titleTag: 'Uniform & Garment Production in Dubai, UAE | Popalzai',
    description:
      'Made-to-measure uniforms, private-label production, merch with embroidery and printing, and lifetime alterations. Dubai and the UAE, no minimum order.',
  },
  '/on-site': {
    title: 'Popalzai On-Site',
    titleTag: 'On-Site Tailor for Hotels in Dubai & the UAE | Popalzai',
    description:
      'A master tailor on your property in Dubai or anywhere in the UAE, by the month. We bring them in, handle the visa, supply machine and materials.',
  },
  '/sample-maker': {
    title: 'Sample maker',
    titleTag: 'Custom T-Shirt, Hoodie & Cap Sample Maker | Popalzai',
    description:
      'Pick a garment, upload your artwork, place it and send us the spec. T-shirts, tanks, long sleeves, polos, shirts, hoodies and caps, printed or stitched.',
  },
  '/work': {
    title: 'Clients & Work',
    titleTag: 'Clients & Work: Uniforms Made in Dubai & the UAE | Popalzai',
    image: '/og/work.jpg',
    description:
      'Recent uniforms and production for clients in Dubai, Abu Dhabi, Sharjah and across the UAE: VICC, Radisson, The Karak, Internaut and more.',
  },
  '/process': {
    title: 'How Made-to-Measure Uniforms Are Made',
    titleTag: 'How Made-to-Measure Uniforms Are Made | Popalzai',
    description:
      'Five steps from consultation to delivery: 26-point measurement, hand-drafted patterns, sampling, three-stage QC and fitting across all seven emirates.',
  },
  '/produce': {
    title: produceMeta.title,
    // Not `${produceMeta.title} | Popalzai`: at 63 characters Google cut it short.
    titleTag: 'How to Produce a Clothing Line in Dubai & UAE | Popalzai',
    description: produceMeta.description,
  },
  '/choose-clothing-manufacturer-uae': {
    title: 'How to Choose a Clothing Manufacturer in the UAE',
    titleTag: 'How to Choose a Clothing Manufacturer in the UAE | Popalzai',
    description:
      'Eight red flags to check before you order from a clothing manufacturer in Dubai or the UAE: samples, fabric, sizing, minimums, quality checks and payment.',
  },
  '/faq': {
    title: 'FAQ — Minimums, Order Sizes, Lead Times',
    titleTag: 'FAQ: Minimums, Order Sizes, Lead Times | Popalzai',
    description:
      'No minimum order, runs of 10,000+, standard sizes or made to measure, embroidery and printing, lead times, and coverage of all seven emirates.',
  },
  '/inquiry': {
    title: 'Start a project',
    titleTag: 'Get a Quote: Uniforms & Clothing Production | Popalzai',
    description:
      'Tell us about your team, timeline, and requirements. We reply within 24 hours to schedule a consultation in Dubai or anywhere in the UAE.',
  },
  '/uniforms-dubai': {
    title: 'Made-to-Measure Uniforms in Dubai',
    titleTag: 'Uniforms Dubai: Measured On Site, No Minimum | Popalzai',
    image: '/og/uniforms-dubai.jpg',
    description:
      'Staff uniforms in Dubai for hotels, restaurants, offices and crews. We measure your team on site, deliver in 2–3 weeks and alter free for life. Free quote.',
  },
  '/clothing-manufacturer-uae': {
    title: 'Clothing Manufacturer in Dubai & the UAE',
    titleTag: 'Clothing Manufacturer in Dubai & UAE, No Minimum | Popalzai',
    image: '/og/clothing-manufacturer-uae.jpg',
    description:
      'Clothing manufacturer in Dubai for brands: private label, small batch and bulk runs of 10,000+. No minimum order, with every step in one place.',
  },
  '/uniform-suppliers-uae': {
    title: 'Uniform Supplier in Dubai & the UAE',
    titleTag: 'Uniform Supplier in Dubai & the UAE | Popalzai',
    image: '/og/uniform-suppliers-uae.jpg',
    description:
      'Uniform supplier in Dubai for hotels, restaurants, offices, clinics and site crews: hospitality, office wear, scrubs and coveralls. No minimum order.',
  },
  '/merchandise-printing-dubai': {
    title: 'Custom Merch, Embroidery & Printing in Dubai',
    titleTag: 'Custom Merch, Embroidery & Printing in Dubai | Popalzai',
    image: '/og/merchandise-printing-dubai.jpg',
    description:
      'Branded t-shirts, hoodies, polos, totes and caps in Dubai with logo embroidery, screen or DTF printing. No minimum, runs of 10,000+, all seven emirates.',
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

/** The absolute URL of a route's link-preview card. */
export const imageFor = (m?: RouteMeta) => ORIGIN + (m?.image ?? DEFAULT_IMAGE)

/** The complete <title> for a bare title, used by pages outside the table. */
export const fullTitle = (title: string) => (title === SITE ? title : `${title} — ${SITE}`)
