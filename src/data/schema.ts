/**
 * Structured data (JSON-LD), per route.
 *
 * scripts/prerender.mjs writes these into each page's HTML at build time, so
 * search engines and AI crawlers read them without running JavaScript. Built
 * from the same data the pages render, so an answer changed in site.ts
 * changes in the schema too.
 */
import {
  EMAIL, INSTAGRAM, GOOGLE_PROFILE, HOURS, LOCATION, CITY, PHONE, WHATSAPP, ONSITE_NAME, SITE_DOMAIN,
  faqs, services, onSiteFaqs, onSiteProvided, produceFaqs, processFaqs, categoryPages,
} from './site'
import { ORIGIN, SITE, routeMeta, imageFor } from './meta'
import { GUIDE_PATH, GUIDE_PUBLISHED, guideLead } from './guide'

type Json = Record<string, unknown>

const BUSINESS_ID = `${ORIGIN}/#business`
const WEBSITE_ID = `${ORIGIN}/#website`

/**
 * The site says "all seven emirates" throughout. Naming them gives search
 * engines the place names people actually type ("uniforms Dubai", "tailor Abu
 * Dhabi") instead of only the country.
 */
export const EMIRATES = [
  'Abu Dhabi',
  'Dubai',
  'Sharjah',
  'Ajman',
  'Umm Al Quwain',
  'Ras Al Khaimah',
  'Fujairah',
]

const areaServed = [
  { '@type': 'Country', name: LOCATION },
  ...EMIRATES.map(name => ({ '@type': 'AdministrativeArea', name: `${name}, ${LOCATION}` })),
]

const business: Json = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': BUSINESS_ID,
  name: SITE,
  alternateName: 'Popalzai',
  slogan: 'Cut to the person, not the chart.',
  description:
    'Made-to-measure uniforms and clothing production for Dubai and all seven emirates, with no minimum order. Based in Sharjah, UAE. Private-label, small-batch and bulk clothing production with no minimum order and single orders of 10,000+ pieces; hospitality, corporate, medical and industrial uniforms, including workwear and coveralls; branded merchandise with embroidery, screen and DTF printing; and made-to-measure tailoring. Every order is cut, sewn and finished in the UAE by Popalzai’s own tailors, from a single sample to runs of 10,000+ pieces. Every step in one place, with one point of contact: specification, patterns, fabric, samples and fitting, production, embroidery and printing, packaging and delivery.',
  url: `${ORIGIN}/`,
  email: EMAIL,
  ...(PHONE ? { telephone: PHONE } : {}),
  image: `${ORIGIN}/og.jpg`,
  logo: `${ORIGIN}/logo-full.png`,
  parentOrganization: { '@type': 'Organization', name: 'Wahat Al Zumord Clothes Trading' },
  address: {
    '@type': 'PostalAddress',
    // City only. The licence district (AREA) is not where the business works from, and
    // the Google Business Profile hides the street address, so the schema names no
    // district: nothing here can contradict the profile or a directory listing.
    ...(CITY ? { addressLocality: CITY } : {}),
    ...(CITY ? { addressRegion: CITY } : {}),
    addressCountry: 'AE',
  },
  areaServed,
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: HOURS.days.map(d => `https://schema.org/${d}`),
      opens: HOURS.opens,
      closes: HOURS.closes,
    },
  ],
  knowsAbout: [
    'Clothing manufacturing',
    'Private label clothing',
    'Bulk garment production',
    'Small-batch clothing production',
    'Garment sampling and prototyping',
    'Corporate uniforms',
    'Hospitality uniforms',
    'Medical scrubs',
    'Industrial workwear',
    'Coveralls',
    'Made-to-measure uniforms',
    'Embroidery',
    'Screen printing',
    'DTF printing',
    'Corporate merchandise',
    'Pattern drafting',
    'Tailoring',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'What Popalzai makes',
    itemListElement: Object.values(categoryPages)
      .filter(p => p.path !== '/uniforms-dubai')
      .map(p => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: p.service.name,
          serviceType: p.service.serviceType,
          url: ORIGIN + p.path,
        },
      })),
  },
  ...(PHONE
    ? {
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'sales',
          telephone: PHONE,
          email: EMAIL,
          areaServed: 'AE',
          availableLanguage: 'English',
          ...(WHATSAPP ? { url: WHATSAPP } : {}),
        },
      }
    : {}),
  hasMap: GOOGLE_PROFILE,
  sameAs: [INSTAGRAM, GOOGLE_PROFILE],
}

/**
 * Google takes the name it shows above a result ("site name") from WebSite
 * structured data on the homepage. Without it, it guesses from the title.
 */
const website: Json = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: 'Popalzai',
  alternateName: [SITE, 'Popalzai Production', SITE_DOMAIN],
  url: `${ORIGIN}/`,
  inLanguage: 'en',
  publisher: { '@id': BUSINESS_ID },
}

const faqPage = (items: { q: string; a: string }[], path: string): Json => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  url: ORIGIN + path,
  mainEntity: items.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
})

const provider = { '@id': BUSINESS_ID }
const area = areaServed

const serviceList: Json = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Popalzai services',
  itemListElement: services.map((s, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'Service',
      name: s.title,
      description: `${s.description} ${s.features.join('. ')}.`,
      serviceType: s.title,
      provider,
      areaServed: area,
    },
  })),
}

const onSiteService: Json = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: ONSITE_NAME,
  serviceType: 'Resident tailor subscription',
  description:
    'A master tailor brought into the UAE, sponsored, equipped and placed full time inside your property on a monthly subscription. Covers: ' +
    onSiteProvided.map(p => p.term.toLowerCase()).join(', ') +
    '. The property provides a workspace and accommodation.',
  provider,
  areaServed: area,
}

/** The Service block for a category page (/uniforms-dubai and the like). */
const categoryService = (path: string): Json => {
  const p = categoryPages[path]
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: p.service.name,
    serviceType: p.service.serviceType,
    description: p.service.description,
    provider,
    areaServed: [{ '@type': 'City', name: 'Dubai' }, ...areaServed],
    url: ORIGIN + path,
  }
}

/** The buyer's guide, as an article published by the business. */
const guideArticle: Json = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: guideLead.heading,
  description: routeMeta[GUIDE_PATH].description,
  image: imageFor(routeMeta[GUIDE_PATH]),
  datePublished: GUIDE_PUBLISHED,
  inLanguage: 'en',
  author: provider,
  publisher: provider,
  mainEntityOfPage: ORIGIN + GUIDE_PATH,
}

/** Clothing production for brands, described on /produce. */
const productionService: Json = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Clothing production in the UAE',
  serviceType: 'Clothing production',
  description:
    'Clothing production in the UAE for brands: samples, private label, small batch and bulk runs of 10,000+ pieces, with no minimum order. Cut, sewn and finished in the UAE by our own tailors.',
  provider,
  areaServed: area,
  url: `${ORIGIN}/produce`,
}

/** Every JSON-LD block for a route, business first. */
export function schemaFor(path: string): Json[] {
  switch (path) {
    case '/':         return [business, website, faqPage(faqs, '/')]
    case '/faq':      return [business, faqPage(faqs, '/faq')]
    case '/services': return [business, serviceList]
    case '/on-site':  return [business, onSiteService, faqPage(onSiteFaqs, '/on-site')]
    case '/produce':  return [business, productionService, faqPage(produceFaqs, '/produce')]
    case '/process':  return [business, faqPage(processFaqs, '/process')]
    case GUIDE_PATH:  return [business, guideArticle]
    default:
      if (categoryPages[path]) {
        return [business, categoryService(path), faqPage(categoryPages[path].faqs, path)]
      }
      return [business]
  }
}
