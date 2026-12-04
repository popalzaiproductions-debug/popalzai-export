/**
 * Structured data (JSON-LD), per route.
 *
 * scripts/prerender.mjs writes these into each page's HTML at build time, so
 * search engines and AI crawlers read them without running JavaScript. Built
 * from the same data the pages render, so an answer changed in site.ts
 * changes in the schema too.
 */
import {
  EMAIL, INSTAGRAM, LOCATION, CITY, AREA, PHONE, WHATSAPP, ONSITE_NAME, SITE_DOMAIN,
  faqs, services, onSiteFaqs, onSiteProvided, produceFaqs, dubaiFaqs, dubaiSectors,
} from './site'
import { ORIGIN, SITE } from './meta'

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
    'Uniform and clothing production based in Dubai, UAE: made-to-measure uniforms for hospitality groups, construction crews and other teams, and clothing production for brands — specification, sampling, fitting and production runs. Produced in-house.',
  url: `${ORIGIN}/`,
  email: EMAIL,
  ...(PHONE ? { telephone: PHONE } : {}),
  image: `${ORIGIN}/og.jpg`,
  logo: `${ORIGIN}/logo-full.png`,
  parentOrganization: { '@type': 'Organization', name: 'Wahat Al Zumord Clothes Trading' },
  address: {
    '@type': 'PostalAddress',
    ...(AREA ? { addressLocality: AREA } : CITY ? { addressLocality: CITY } : {}),
    ...(CITY ? { addressRegion: CITY } : {}),
    addressCountry: 'AE',
  },
  areaServed,
  knowsAbout: [
    'Made-to-measure uniforms',
    'Clothing production for brands',
    'Garment sampling and prototyping',
    'Hospitality uniforms',
    'Workwear',
    'Pattern drafting',
    'Small-batch clothing production',
    'Tailoring',
  ],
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
  sameAs: [INSTAGRAM],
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

const dubaiService: Json = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Made-to-measure uniforms in Dubai',
  serviceType: 'Uniform production',
  description:
    'Made-to-measure uniforms for ' +
    dubaiSectors.map(s => s.title.toLowerCase()).join(', ') +
    ' in Dubai. Measured at your property, produced in-house in the UAE, no minimum order, free alterations for life.',
  provider,
  areaServed: [{ '@type': 'City', name: 'Dubai' }, ...areaServed],
  url: `${ORIGIN}/uniforms-dubai`,
}

/** Every JSON-LD block for a route, business first. */
export function schemaFor(path: string): Json[] {
  switch (path) {
    case '/':         return [business, website, faqPage(faqs, '/')]
    case '/faq':      return [business, faqPage(faqs, '/faq')]
    case '/services': return [business, serviceList]
    case '/on-site':  return [business, onSiteService, faqPage(onSiteFaqs, '/on-site')]
    case '/produce':  return [business, faqPage(produceFaqs, '/produce')]
    case '/uniforms-dubai': return [business, dubaiService, faqPage(dubaiFaqs, '/uniforms-dubai')]
    default:          return [business]
  }
}
